import React, { useState, useRef } from 'react';
import { useReactToPrint } from 'react-to-print';

// --- Import Material Kit Components ---
import MKBox from "components/MKBox";
import MKInput from "components/MKInput";
import MKButton from "components/MKButton";
import MKTypography from "components/MKTypography";
import { Card, Grid, Divider } from "@mui/material";
import PrintableInvoice from './PrintableInvoice'; // Import the new component

function BillingForm() {
  const [customer, setCustomer] = useState({ name: '', phone: '', email: '', address: '' });
  const [items, setItems] = useState([]);
  const [currentItem, setCurrentItem] = useState({ name: '', quantity: 1, price: 0 });
  const [lastInvoice, setLastInvoice] = useState(null); // To hold the created invoice
  const componentRef = useRef();

  const handleItemChange = (e) => {
    const { name, value } = e.target;
    setCurrentItem({ ...currentItem, [name]: value });
  };

  const handleCustomerChange = (e) => {
    const { name, value } = e.target;
    setCustomer({ ...customer, [name]: value });
  };

  const handleAddItem = () => {
    if (!currentItem.name || currentItem.quantity <= 0 || currentItem.price < 0) {
      alert('Please fill out all item fields correctly.');
      return;
    }
    setItems([...items, currentItem]);
    setCurrentItem({ name: '', quantity: 1, price: 0 });
  };

  const handleRemoveItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const totalAmount = items.reduce((total, item) => total + (item.quantity * item.price), 0);

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
  });

  const handleSubmitBill = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (items.length === 0) {
      alert('Please add at least one item to the bill.');
      return;
    }
    try {
      const response = await fetch('http://localhost:3001/api/bills', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ customer, items, totalAmount }),
      });
      if (!response.ok) throw new Error('Failed to create the bill.');
      const result = await response.json();
      
      // Store the created invoice details in state to show the preview
      setLastInvoice({ customer, items, totalAmount, invoiceId: result.invoiceId });
      
      // Clear the form fields
      setCustomer({ name: '', phone: '', email: '', address: '' });
      setItems([]);
    } catch (error) {
      alert(error.message);
    }
  };
  
  // If an invoice was just created, show the print preview
  if (lastInvoice) {
    return (
      <Card sx={{ p: 3, mt: 4 }}>
        <MKTypography variant="h4" color="success">Bill Created Successfully!</MKTypography>
        <div id="printable-area">
          <PrintableInvoice ref={componentRef} invoice={lastInvoice} />
        </div>
        <MKBox display="flex" justifyContent="space-between" mt={2}>
          <MKButton variant="gradient" color="dark" onClick={() => setLastInvoice(null)}>
            Create New Bill
          </MKButton>
          <MKButton variant="gradient" color="info" onClick={handlePrint}>
            Print Bill
          </MKButton>
        </MKBox>
      </Card>
    );
  }

  // Otherwise, show the bill creation form
  return (
    <Card sx={{ p: 3, mt: 4 }}>
      <MKBox component="form" role="form" onSubmit={handleSubmitBill}>
        <MKTypography variant="h4" mb={3}>Create a Bill</MKTypography>

        {/* Customer Details Section */}
        <MKBox mb={3}>
          <MKTypography variant="h6" fontWeight="bold" mb={1}>Customer Details</MKTypography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}><MKInput name="name" label="Customer Name *" value={customer.name} onChange={handleCustomerChange} fullWidth required /></Grid>
            <Grid item xs={12} md={6}><MKInput name="phone" label="Phone Number *" value={customer.phone} onChange={handleCustomerChange} fullWidth required /></Grid>
            <Grid item xs={12} md={6}><MKInput name="email" type="email" label="Email" value={customer.email} onChange={handleCustomerChange} fullWidth /></Grid>
            <Grid item xs={12} md={6}><MKInput name="address" label="Address" value={customer.address} onChange={handleCustomerChange} fullWidth /></Grid>
          </Grid>
        </MKBox>
        <Divider sx={{ my: 3 }} />

        {/* Add Product Section */}
        <MKBox mb={3}>
          <MKTypography variant="h6" fontWeight="bold" mb={1}>Add Product</MKTypography>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} sm={6} md={5}><MKInput name="name" label="Product Name" value={currentItem.name} onChange={handleItemChange} fullWidth /></Grid>
            <Grid item xs={6} sm={3} md={2}><MKInput type="number" name="quantity" label="Qty" value={currentItem.quantity} onChange={handleItemChange} fullWidth /></Grid>
            <Grid item xs={6} sm={3} md={2}><MKInput type="number" name="price" label="Price" value={currentItem.price} onChange={handleItemChange} fullWidth /></Grid>
            <Grid item xs={12} sm={12} md={3}><MKButton variant="gradient" color="dark" onClick={handleAddItem} fullWidth>Add Product</MKButton></Grid>
          </Grid>
        </MKBox>
        <Divider sx={{ my: 3 }} />

        {/* Items List Section */}
        <MKBox mb={3}>
          <MKTypography variant="h5" fontWeight="bold" mb={2}>Current Bill</MKTypography>
          {items.length === 0 ? (
            <MKTypography variant="body2" color="text">No items added yet.</MKTypography>
          ) : (
            <MKBox component="ul" sx={{ listStyle: 'none', p: 0 }}>
              {items.map((item, index) => (
                <MKBox key={index} component="li" display="flex" justifyContent="space-between" alignItems="center" py={1}>
                  <MKTypography variant="body1">{item.quantity} x {item.name} @ ₹{item.price}</MKTypography>
                  <MKTypography variant="body1" fontWeight="bold">₹{(item.quantity * item.price).toFixed(2)}</MKTypography>
                  <MKButton size="small" variant="text" color="error" onClick={() => handleRemoveItem(index)}>Remove</MKButton>
                </MKBox>
              ))}
            </MKBox>
          )}
          <Divider sx={{ my: 2 }} />
          <MKBox display="flex" justifyContent="space-between" alignItems="center" pt={2}>
            <MKTypography variant="h6" fontWeight="bold">Total Amount:</MKTypography>
            <MKTypography variant="h6" fontWeight="bold">₹{totalAmount.toFixed(2)}</MKTypography>
          </MKBox>
        </MKBox>

        <MKBox mt={4}>
          <MKButton type="submit" variant="gradient" color="info" size="large" fullWidth>Create Final Bill</MKButton>
        </MKBox>
      </MKBox>
    </Card>
  );
}

export default BillingForm;