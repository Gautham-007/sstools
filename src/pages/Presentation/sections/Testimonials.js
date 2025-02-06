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
import Divider from "@mui/material/Divider";

// Material Kit 2 React components
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";

// import DefaultReviewCard from "examples/Cards/ReviewCards/DefaultReviewCard";

// Images
import dewaltLogo from "assets/images/logos/logo-dewalt.svg";
import makitaLogo from "assets/images/logos/logo-Makita.svg";
import hikokiLogo from "assets/images/logos/logo-Hikoki.svg";
import ibellLogo from "assets/images/logos/logo-iBell.svg";
import boschLogo from "assets/images/logos/logo-Bosch.svg";
import powertexLogo from "assets/images/logos/logo-Powertex.svg";
import karcherLogo from "assets/images/logos/logo-karcher.svg";

import globalPowerLogo from "assets/images/logos/logo-globalpower.svg";
import tapariaLogo from "assets/images/logos/logo-taparia.svg";
import addisonLogo from "assets/images/logos/logo-addision.svg";
import stanleyLogo from "assets/images/logos/logo-stanly.svg";
import endicoLogo from "assets/images/logos/logo-endico.svg";
import mallLogo from "assets/images/logos/logo-mall.svg";
import saiLogo from "assets/images/logos/logo-sai.svg";
import donchengLogo from "assets/images/logos/logo-doncheng.svg";
import vormirLogo from "assets/images/logos/logo-vormir.svg";
import surieLogo from "assets/images/logos/logo-surie.svg";

import ReviewPage from "./ReivewPage";

function Information() {
  return (
    <MKBox component="section" py={12}>
      <Container>
        <Grid
          container
          item
          xs={12}
          lg={6}
          justifyContent="center"
          sx={{ mx: "auto", textAlign: "center" }}
        >
          <MKTypography variant="h2">Trusted by over</MKTypography>
          <MKTypography variant="h2" color="info" textGradient mb={2}>
            10,000 + Craftsman
          </MKTypography>
          <MKTypography variant="body1" color="text" mb={2}>
            Many Fortune 50 companies trust in us.
          </MKTypography>
        </Grid>

        <ReviewPage />

        <Divider sx={{ my: 6 }} />
        <Grid container spacing={3} justifyContent="center">
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={dewaltLogo} alt="Dewalt" width="100%" opacity={0.6} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={makitaLogo} alt="Makita" width="100%" opacity={0.6} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={hikokiLogo} alt="Hikoki" width="100%" opacity={0.6} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={ibellLogo} alt="Ibell" width="100%" opacity={0.6} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={boschLogo} alt="Bosch" width="100%" opacity={0.6} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={powertexLogo} alt="Powertex" width="100%" opacity={0.6} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={karcherLogo} alt="Karcher" width="100%" opacity={0.6} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox
              component="img"
              src={globalPowerLogo}
              alt="Global Power"
              width="100%"
              opacity={0.6}
            />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={tapariaLogo} alt="Taparia" width="100%" opacity={0.6} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={addisonLogo} alt="Addison" width="100%" opacity={0.6} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={stanleyLogo} alt="Stanley" width="100%" opacity={0.6} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={endicoLogo} alt="Endico" width="100%" opacity={0.6} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={mallLogo} alt="Mall" width="100%" opacity={0.6} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={saiLogo} alt="Sai" width="100%" opacity={0.6} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={donchengLogo} alt="Doncheng" width="100%" opacity={0.6} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={vormirLogo} alt="Vormir" width="100%" opacity={0.6} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={surieLogo} alt="Surie" width="100%" opacity={0.6} />
          </Grid>
        </Grid>
      </Container>
    </MKBox>
  );
}

export default Information;
