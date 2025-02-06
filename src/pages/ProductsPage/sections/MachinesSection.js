import React from "react";
import { Box, Typography } from "@mui/material";
import ProductCard from "../components/ProductCard";

const MachinesSection = () => {
  const machines = [
    {
      id: 1,
      name: "Drill Machine",
      description: "High-speed drill machine",
      price: "$120",
      image: "https://via.placeholder.com/300x200?text=Drill+Machine",
    },
    {
      id: 2,
      name: "Lathe Machine",
      description: "Precision lathe for machining",
      price: "$500",
      image: "https://via.placeholder.com/300x200?text=Lathe+Machine",
    },
    {
      id: 3,
      name: "Cutting Machine",
      description: "Efficient cutting tool",
      price: "$300",
      image: "https://via.placeholder.com/300x200?text=Cutting+Machine",
    },
    {
      id: 4,
      name: "Welding Machine",
      description: "Advanced welding machine",
      price: "$400",
      image: "https://via.placeholder.com/300x200?text=Welding+Machine",
    },
    {
      id: 5,
      name: "Milling Machine",
      description: "Accurate milling for parts",
      price: "$600",
      image: "https://via.placeholder.com/300x200?text=Milling+Machine",
    },
  ];

  return (
    <Box sx={{ mt: 4, px: 2 }}>
      <Typography variant="h4" gutterBottom>
        Machines
      </Typography>
      <Box
        sx={{
          display: "flex",
          overflowX: "auto",
          gap: 2,
          padding: 1,
        }}
      >
        {machines.map((machine) => (
          <Box key={machine.id} sx={{ flex: "0 0 auto", minWidth: "300px" }}>
            <ProductCard product={machine} />
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default MachinesSection;
