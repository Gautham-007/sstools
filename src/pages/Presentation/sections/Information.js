/*
=========================================================
* Material Kit 2 React - v2.1.0
=========================================================

* Product Page: https://www.creative-tim.com/product/material-kit-react
* Copyright 2023 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

// @mui material components
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";

// Material Kit 2 React components
import MKBox from "components/MKBox";

// Material Kit 2 React examples
import RotatingCard from "examples/Cards/RotatingCard";
import RotatingCardFront from "examples/Cards/RotatingCard/RotatingCardFront";
import RotatingCardBack from "examples/Cards/RotatingCard/RotatingCardBack";
import DefaultInfoCard from "examples/Cards/InfoCards/DefaultInfoCard";

// Images
import bgFront from "assets/images/rotatingcard-bg-front.jpg";
import bgBack from "assets/images/rotatingcard-bg-back.jpg";

function Information() {
  return (
    <MKBox component="section" py={6} my={6}>
      <Container>
        <Grid container spacing={3}>
          <Grid item xs={12} lg={4} sx={{ mx: "auto" }}>
            <RotatingCard>
              <RotatingCardFront
                image={bgFront}
                icon="settings"
                title="Unleash Your Inner Craftsman"
                description="Discover the power of precision with our high-quality tools."
              />
              <RotatingCardBack
                image={bgBack}
                title="Explore Our Collection"
                description="We offer a wide range of power tools, including drills, saws, sanders, and more. Find the perfect tool for every project."
                action={{
                  type: "internal",
                  route: "/products-page",
                  label: "Shop Now",
                }}
              />
            </RotatingCard>
          </Grid>

          <Grid item xs={12} lg={7} sx={{ ml: "auto" }}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <DefaultInfoCard
                  icon="speed"
                  title="Unleash Your Inner Craftsman"
                  description="Conquer any project with ease and efficiency."
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <DefaultInfoCard
                  icon="work"
                  title="Built to Last, Designed to Empower"
                  description="Durable and reliable tools that deliver professional results."
                />
              </Grid>
            </Grid>
            <Grid container spacing={3} sx={{ mt: { xs: 0, md: 6 } }}>
              <Grid item xs={12} md={6}>
                <DefaultInfoCard
                  icon="local_offer"
                  title="Power Tools That Perform"
                  description="Experience the difference of high-performance tools at competitive prices."
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <DefaultInfoCard
                  icon="handyman"
                  title="Your Project, Your Way"
                  description="Find the perfect tool for every task, from small DIY projects to large-scale renovations."
                />
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </MKBox>
  );
}

export default Information;
