import React from "react";
import PropTypes from "prop-types";
import { Card, CardMedia, CardContent, Typography, CardActions, Button } from "@mui/material";

import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/product-details/`);
  };

  return (
    <Card>
      <CardMedia component="img" height="140" image={product.image} />
      <CardContent sx={{ display: "flex", flexDirection: "column" }}>
        <Typography variant="h6" gutterBottom>
          {product.name}
        </Typography>
        <Typography variant="body2" color="text.secondary" noWrap>
          {product.description}
        </Typography>
        <Typography variant="subtitle1" color="text.primary">
          {product.price}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" color="primary" onClick={handleViewDetails}>
          View Details
        </Button>
        <Button size="small" color="secondary">
          Add to Cart
        </Button>
      </CardActions>
    </Card>
  );
};

ProductCard.propTypes = {
  product: PropTypes.shape({
    image: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    price: PropTypes.string.isRequired,
  }).isRequired,
};

export default ProductCard;
