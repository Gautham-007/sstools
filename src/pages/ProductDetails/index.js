import React from "react";
import { CardContent } from "@mui/material";
import ProductDetailsSection from "./sections/ProductDetailsSection";

// Routes
import routes from "routes";
import footerRoutes from "footer.routes";

// Material Kit 2 React examples
import DefaultNavbar from "examples/Navbars/DefaultNavbar";
import DefaultFooter from "examples/Footers/DefaultFooter";

// Material Kit 2 React components
import MKBox from "components/MKBox";

const ProductDetailsPage = () => {
  return (
    <>
      <DefaultNavbar routes={routes} />

      <MKBox minHeight="10vh" width="100%"></MKBox>

      <CardContent
        sx={{
          backgroundColor: "#dedfe3",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <ProductDetailsSection />
      </CardContent>

      <MKBox pt={6} px={1} mt={6}>
        <DefaultFooter content={footerRoutes} />
      </MKBox>
    </>
  );
};

export default ProductDetailsPage;
