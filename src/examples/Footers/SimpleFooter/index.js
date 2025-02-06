// @mui material components
import Container from "@mui/material/Container";

// Material Kit 2 React components
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";

function SimpleFooter() {
  const date = new Date().getFullYear();

  return (
    <Container>
      <MKBox width="100%" bottom={0} display="flex" justifyContent="center" alignItems="center">
        <MKTypography variant="button" fontWeight="regular" color="white">
          All rights reserved. Copyright &copy; {date} SS Tools.
        </MKTypography>
      </MKBox>
    </Container>
  );
}

export default SimpleFooter;
