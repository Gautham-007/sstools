import React from "react";
import { Box, Typography, Grid } from "@mui/material";
import ProductCard from "../components/ProductCard";

const ProductsSection = () => {
  const products = [
    {
      id: 1,
      name: "product1",
      description: "descrition is nothing",
      price: "$120",
      image: "https://via.placeholder.com/300x200?text=Drill+Machine",
    },
    {
      id: 2,
      name: "product2",
      description: "descrition is nothing",
      price: "$500",
      image: "https://via.placeholder.com/300x200?text=Lathe+Machine",
    },
    {
      id: 3,
      name: "product3 ",
      description: "descrition is nothing",
      price: "$300",
      image: "https://via.placeholder.com/300x200?text=Cutting+Machine",
    },
    {
      id: 4,
      name: "product4",
      description: "descrition is nothing",
      price: "$400",
      image: "https://via.placeholder.com/300x200?text=Welding+Machine",
    },
    {
      id: 5,
      name: "product5",
      description: "descrition is nothing",
      price: "$600",
      image: "https://via.placeholder.com/300x200?text=Milling+Machine",
    },
  ];

  return (
    <Box sx={{ mt: 4, px: 2 }}>
      <Typography variant="h4" gutterBottom>
        Products
      </Typography>
      <Grid container spacing={3}>
        {products.map((product) => (
          <Grid key={product.id} item xs={12} sm={6} md={4}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ProductsSection;
