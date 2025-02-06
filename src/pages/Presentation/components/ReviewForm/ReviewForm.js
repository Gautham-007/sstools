import React, { useState } from "react";
import { TextField, Box, Rating, Grid } from "@mui/material";
import PropTypes from "prop-types";
import MKButton from "components/MKButton";

const ReviewForm = ({ onSubmit }) => {
  const [name, setName] = useState("");
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(5);

  const handleSubmit = (event) => {
    event.preventDefault();
    const newReview = {
      name,
      review,
      rating,
      date: new Date().toLocaleString(),
    };
    onSubmit(newReview);
    setName("");
    setReview("");
    setRating(5);
  };

  return (
    <Box component="form" textAlign="center" onSubmit={handleSubmit} sx={{ mb: 4 }}>
      <Grid container spacing={2} alignItems="center" justifyContent="center">
        <Grid item xs={12} md={8}>
          <TextField
            label="Your Name"
            fullWidth
            value={name}
            onChange={(e) => setName(e.target.value)}
            sx={{ mb: 2 }}
            required
          />
        </Grid>
      </Grid>

      <Grid container spacing={2} alignItems="center" justifyContent="center">
        <Grid item xs={12} md={8}>
          <TextField
            label="Your Review"
            fullWidth
            multiline
            rows={4}
            value={review}
            onChange={(e) => setReview(e.target.value)}
            sx={{ mb: 2 }}
            required
          />
        </Grid>
      </Grid>

      <Rating value={rating} onChange={(_, newValue) => setRating(newValue)} sx={{ mb: 2 }} />
      <Box textAlign="center">
        <MKButton variant="gradient" color="info" type="submit">
          Submit
        </MKButton>
      </Box>
    </Box>
  );
};

ReviewForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
};

export default ReviewForm;
