import React from "react";
import { Card, CardMedia, CardContent, Typography, Button, Box } from "@mui/material";

const ProductDetailsSection = () => {
  // Sample product data (Replace with dynamic data)
  const product = {
    name: "Product 1",
    description:
      "This is a detailed description of the product. It contains more information to explain the features, benefits, and usage of the product. This description can be expanded further with more details about the product's functionality and specifications.",
    price: "$100",
    image: "https://via.placeholder.com/150?text=Product+Image",
  };

  return (
    <Card sx={{ margin: "auto", boxShadow: 3, borderRadius: 2 }}>
      <CardMedia
        component="img"
        height="400"
        image={product.image}
        alt={product.name}
        sx={{ objectFit: "cover", borderTopLeftRadius: 2, borderTopRightRadius: 2 }}
      />
      <CardContent>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: "bold" }}>
          {product.name}
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          paragraph
          sx={{
            fontSize: "1.25rem", // Larger font size for description
            lineHeight: 1.8, // Improve readability
            marginBottom: 3, // Add margin at the bottom
          }}
        >
          {product.description}
        </Typography>
        <Typography variant="h6" color="text.primary" paragraph>
          Price: <span style={{ fontWeight: "bold", fontSize: "1.5rem" }}>{product.price}</span>
        </Typography>

        <Box sx={{ display: "flex", gap: 2, justifyContent: "space-between" }}>
          <Button size="large" color="primary">
            Buy Now
          </Button>
          <Button size="large" color="secondary">
            Add to Cart
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ProductDetailsSection;
