import React from "react";
import { Box, Typography } from "@mui/material";
import PropTypes from "prop-types";
import DefaultReviewCard from "examples/Cards/ReviewCards/DefaultReviewCard";

const ReviewList = ({ reviews }) => {
  return (
    <Box sx={{ mt: 8, overflowX: "auto", paddingBottom: 2 }}>
      {reviews.length === 0 ? (
        <Typography variant="body1" align="center" color="textSecondary" sx={{ mt: 4 }}>
          No reviews yet. Be the first to share your experience!
        </Typography>
      ) : (
        <Box sx={{ display: "flex", flexWrap: "nowrap", gap: 3, px: 2 }}>
          {reviews.map((review, index) => (
            <Box key={index} sx={{ flexShrink: 0, minWidth: 300 }}>
              <DefaultReviewCard
                name={review.name}
                date={review.date}
                review={review.review}
                rating={review.rating}
                color={index % 2 === 0 ? "transparent" : "secondary"} // Alternating colors
              />
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
};

// PropTypes for type-checking the reviews prop
ReviewList.propTypes = {
  reviews: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      review: PropTypes.string.isRequired,
      rating: PropTypes.number.isRequired,
      date: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default ReviewList;
