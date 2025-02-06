import React from "react";
import { CardContent, Grid } from "@mui/material";
import ToolsSection from "./sections/ToolsSection";
import MachinesSection from "./sections/MachinesSection";
import ServicesSection from "./sections/ServicesSection";

import MKTypography from "components/MKTypography";

// Routes
import routes from "routes";
import footerRoutes from "footer.routes";

// Material Kit 2 React examples
import DefaultNavbar from "examples/Navbars/DefaultNavbar";
import DefaultFooter from "examples/Footers/DefaultFooter";

// Material Kit 2 React components
import MKBox from "components/MKBox";

const ProductsPage = () => {
  return (
    <>
      <DefaultNavbar routes={routes} />

      <MKBox
        minHeight="20vh"
        width="100%"
        sx={{
          display: "grid",
          placeItems: "end",
        }}
      >
        <Grid container item xs={12} lg={7} justifyContent="center" mx="auto">
          <MKTypography variant="h1" color="black">
            Our Products
          </MKTypography>
        </Grid>
      </MKBox>

      <CardContent
        sx={{
          backgroundColor: "#dedfe3",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <ToolsSection />
        <MachinesSection />
        <ServicesSection />
      </CardContent>

      {/* Footer */}
      <MKBox pt={6} px={1} mt={6}>
        <DefaultFooter content={footerRoutes} />
      </MKBox>
    </>
  );
};

export default ProductsPage;
