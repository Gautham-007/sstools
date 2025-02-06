import React from "react";
import { Box, Grid, Typography } from "@mui/material";
import ProductCard from "../components/ProductCard";

const ServicesSection = () => {
  const services = [
    {
      id: 1,
      name: "Tool Maintenance",
      description: "Professional maintenance services",
      price: "$50/hr",
    },
    {
      id: 2,
      name: "Machine Installation",
      description: "Expert installation services",
      price: "$200",
    },
  ];

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Services
      </Typography>
      <Grid container spacing={3}>
        {services.map((service) => (
          <Grid item xs={12} sm={6} md={4} key={service.id}>
            <ProductCard product={service} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ServicesSection;
