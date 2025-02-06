import { Box, Typography, Container } from "@mui/material";
import DefaultNavbar from "examples/Navbars/DefaultNavbar";
import SimpleFooter from "examples/Footers/SimpleFooter";
import MKBox from "components/MKBox";
import routes from "routes"; // Ensure routes are correctly configured

export default function ComingSoonPage() {
  return (
    <>
      <DefaultNavbar
        routes={routes}
        action={{
          type: "external",
          route: "/presentation",
          label: "sign in",
          color: "info",
        }}
      />
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "calc(100vh - 64px - 80px)",
          textAlign: "center",
        }}
      >
        <Container>
          <Typography variant="h2" gutterBottom>
            Coming Soon
          </Typography>
          <Typography variant="body1" color="text.secondary">
            We&apos;re working hard to launch this page. Stay tuned for updates!
          </Typography>
        </Container>
      </Box>
      <MKBox width="100%" position="absolute" zIndex={2} bottom="1.625rem">
        <SimpleFooter light />
      </MKBox>
    </>
  );
}
