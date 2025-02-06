import React from "react";
import { Box, Typography } from "@mui/material";
import ProductCard from "../components/ProductCard";

const ToolsSection = () => {
  const tools = [
    {
      id: 1,
      name: "Hammer",
      description: "Durable steel hammer",
      price: "$25",
      image: "https://via.placeholder.com/150?text=Hammer",
    },
    {
      id: 2,
      name: "Screwdriver",
      description: "Precision screwdriver set",
      price: "$15",
      image: "https://via.placeholder.com/150?text=Screwdriver",
    },
    {
      id: 3,
      name: "Wrench",
      description: "Adjustable wrench",
      price: "$20",
      image: "https://via.placeholder.com/150?text=Wrench",
    },
    {
      id: 4,
      name: "Pliers",
      description: "Multipurpose pliers",
      price: "$18",
      image: "https://via.placeholder.com/150?text=Pliers",
    },
  ];

  return (
    <Box sx={{ mt: 4, px: 2 }}>
      <Typography variant="h4" gutterBottom>
        Tools
      </Typography>
      <Box
        sx={{
          display: "flex",
          overflowX: "auto",
          gap: 2,
          padding: 1,
        }}
      >
        {tools.map((tool) => (
          <Box key={tool.id} sx={{ flex: "0 0 auto", minWidth: "300px" }}>
            <ProductCard product={tool} />
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default ToolsSection;
