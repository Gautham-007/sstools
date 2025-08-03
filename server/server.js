require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const port = 3001; // Port for the backend server

// Middleware
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // Enable parsing of JSON body

// Create a PostgreSQL connection pool
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

// Test DB connection
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('Error connecting to the database', err.stack);
  } else {
    console.log('Database connected successfully:', res.rows[0].now);
  }
});

// Middleware to verify JWT token
const verifyToken = (req, res, next) => {
  // Get the token from the Authorization header
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Format: "Bearer <TOKEN>"

  if (token == null) {
    return res.sendStatus(401); // Unauthorized if no token
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.sendStatus(403); // Forbidden if token is invalid
    }
    req.user = user; // Add the decoded user payload to the request
    next(); // Proceed to the route handler
  });
};

// --- API Endpoints ---

// Example: an endpoint to get all products
app.get('/api/products', async (req, res) => {
  try {
    const allProducts = await pool.query('SELECT * FROM products');
    res.json(allProducts.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// REGISTER A NEW ADMIN
app.post('/api/register', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ msg: 'Please enter all fields' });
  }

  try {
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    const newAdmin = await pool.query(
      'INSERT INTO admins (username, password_hash) VALUES ($1, $2) RETURNING id, username',
      [username, password_hash]
    );

    res.status(201).json({
      msg: 'Admin registered successfully!',
      admin: newAdmin.rows[0],
    });
  } catch (err) {
    console.error(err.message);
    if (err.code === '23505') { 
        return res.status(400).json({ msg: 'Username already exists.' });
    }
    res.status(500).send('Server Error');
  }
});

// LOGIN AN ADMIN
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    const result = await pool.query('SELECT * FROM admins WHERE username = $1', [username]);
    const admin = result.rows[0];

    if (!admin) {
      return res.status(400).json({ msg: 'Invalid Credentials' });
    }

    const isMatch = await bcrypt.compare(password, admin.password_hash);
    if (!isMatch) {
      return res.status(400).json({ msg: 'Invalid Credentials' });
    }

    const payload = {
      admin: {
        id: admin.id,
        username: admin.username
      },
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '1h' },
      (err, token) => {
        if (err) throw err;
        res.json({ token });
      }
    );
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// CREATE A NEW BILL (Protected Route)
app.post('/api/bills', verifyToken, async (req, res) => {
  const { customer, items, totalAmount } = req.body;

  if (!customer || !items || !totalAmount || items.length === 0) {
    return res.status(400).json({ msg: 'Missing required bill information.' });
  }

  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    let customerResult = await client.query('SELECT id FROM customers WHERE phone = $1', [customer.phone]);
    let customerId;

    if (customerResult.rows.length > 0) {
      customerId = customerResult.rows[0].id;
      // If customer exists, update their details as well
      await client.query(
        'UPDATE customers SET name = $1, email = $2, address = $3 WHERE id = $4',
        [customer.name, customer.email, customer.address, customerId]
      );
    } else {
      const newCustomer = await client.query(
        'INSERT INTO customers (name, phone, email, address) VALUES ($1, $2, $3, $4) RETURNING id',
        [customer.name, customer.phone, customer.email, customer.address]
      );
      customerId = newCustomer.rows[0].id;
    }

    const invoiceResult = await client.query(
      'INSERT INTO invoices (customer_id, total_amount) VALUES ($1, $2) RETURNING id',
      [customerId, totalAmount]
    );
    const invoiceId = invoiceResult.rows[0].id;

    for (const item of items) {
      await client.query(
        'INSERT INTO invoice_items (invoice_id, product_name, quantity, price_per_unit) VALUES ($1, $2, $3, $4)',
        [invoiceId, item.name, item.quantity, item.price]
      );
    }

    await client.query('COMMIT');
    res.status(201).json({ msg: 'Bill created successfully!', invoiceId: invoiceId });

  } catch (err) {
    await client.query('ROLLBACK');
    console.error(err.message);
    res.status(500).send('Server Error');
  } finally {
    client.release();
  }
});
app.get('/api/customers', verifyToken, async (req, res) => {
  try {
    const allCustomers = await pool.query('SELECT id, name, phone, email, address FROM customers ORDER BY id DESC');
    res.json(allCustomers.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});
app.listen(port, () => {
  console.log(`Backend server running on http://localhost:${port}`);
});