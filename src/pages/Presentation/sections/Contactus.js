import React from "react";
import { Container, Typography, Grid, TextField } from "@mui/material";
import MKButton from "components/MKButton";

const ContactUs = () => {
  // Handle form submission
  const handleSubmit = async () => {
    const name = document.querySelector("#name").value;
    const email = document.querySelector("#email").value;
    const phone = document.querySelector("#phone").value;
    const message = document.querySelector("#message").value;

    const emailSubject = `Message from  ${name}`;
    const emailBody = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`;
    const recipientEmail = "sstools2008@gmail.com";

    // Using mailto for sending an email
    window.location.href = `mailto:${recipientEmail}?subject=${encodeURIComponent(
      emailSubject
    )}&body=${encodeURIComponent(emailBody)}`;
  };

  return (
    <Container maxWidth="md">
      <Typography variant="h4" gutterBottom>
        Contact Us
      </Typography>
      <Typography variant="body1" mb={3}>
        Feel free to reach out to us with any questions or inquiries.
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <TextField id="name" fullWidth label="Name" variant="outlined" margin="normal" />
        </Grid>
        <Grid item xs={12}>
          <TextField
            id="email"
            fullWidth
            label={
              <span>
                <span style={{ color: "red" }}>*</span>Email
              </span>
            }
            type="email"
            variant="outlined"
            margin="normal"
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            id="phone"
            fullWidth
            label="Phone no"
            type="phoneno"
            variant="outlined"
            margin="normal"
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            id="message"
            fullWidth
            label="Message"
            multiline
            rows={4}
            variant="outlined"
            margin="normal"
          />
        </Grid>
        {/* Center the button */}
        <Grid item xs={12} textAlign="center">
          <MKButton variant="gradient" color="info" onClick={handleSubmit}>
            Send Message
          </MKButton>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ContactUs;
