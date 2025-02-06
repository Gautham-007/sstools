import React, { useState } from "react";
import ReviewForm from "../components/ReviewForm/ReviewForm";
import ReviewList from "../components/ReviewForm/ReviewList";
import { Container, Box, Typography } from "@mui/material";

const ReviewPage = () => {
  // State to store the list of reviews
  const [reviews, setReviews] = useState([]);

  // Handle form submission
  const handleReviewSubmit = (newReview) => {
    setReviews((prevReviews) => [...prevReviews, newReview]);
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 5 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Reviews
        </Typography>

        {/* Review Form */}
        <ReviewForm onSubmit={handleReviewSubmit} />

        {/* Divider */}
        <Box sx={{ my: 4 }}>
          <Typography variant="gradient" color="info" align="center" gutterBottom>
            Submitted Reviews
          </Typography>
        </Box>

        {/* Review List */}
        <ReviewList reviews={reviews} />
      </Box>
    </Container>
  );
};

export default ReviewPage;
