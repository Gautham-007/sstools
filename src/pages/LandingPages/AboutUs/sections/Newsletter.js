import React, { useState } from "react";
// @mui material components
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";

// Material Kit 2 React components
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";
import MKInput from "components/MKInput";
import MKButton from "components/MKButton";

// Images
import searchtool from "assets/images/searchtool.jpg";

function Newsletter() {
  // State to store the email value
  const [email, setEmail] = useState("");

  // Handle email input change
  const handleEmailChange = (event) => {
    setEmail(event.target.value);
  };

  // Handle form submission
  const handleSubscribe = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email && emailRegex.test(email)) {
      console.log("Subscribed with email:", email);
      alert("You have successfully subscribed!");
      setEmail("");
    } else {
      alert("Please enter a valid email address.");
    }
  };

  return (
    <MKBox component="section" pt={6} my={6}>
      <Container>
        <Grid container alignItems="center">
          <Grid item md={6} sx={{ ml: { xs: 0, lg: 3 }, mb: { xs: 12, md: 0 } }}>
            <MKTypography variant="h4">Be the first to see the news</MKTypography>
            <MKTypography variant="body2" color="text" mb={3}>
              The Future of Power Tools is Here.
            </MKTypography>
            <Grid container spacing={1}>
              <Grid item xs={8}>
                {/* Controlled input field */}
                <MKInput
                  type="email"
                  label="Email Here..."
                  fullWidth
                  value={email} // Bind the value to the state
                  onChange={handleEmailChange} // Update the state when input changes
                />
              </Grid>
              <Grid item xs={4}>
                {/* Subscribe button */}
                <MKButton
                  variant="gradient"
                  color="info"
                  sx={{ height: "100%" }}
                  onClick={handleSubscribe} // Call the handleSubscribe function on click
                >
                  Subscribe
                </MKButton>
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={12} md={5} sx={{ ml: "auto" }}>
            <MKBox position="relative">
              <MKBox component="img" src={searchtool} alt="searchtool" width="100%" />
            </MKBox>
          </Grid>
        </Grid>
      </Container>
    </MKBox>
  );
}

export default Newsletter;
