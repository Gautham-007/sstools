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
import DefaultCounterCard from "examples/Cards/CounterCards/DefaultCounterCard";

// Images
import dewalt from "assets/images/logos/logo-dewalt.svg";
import Makita from "assets/images/logos/logo-Makita.svg";
import Ibell from "assets/images/logos/logo-iBell.svg";
import Bosch from "assets/images/logos/logo-Bosch.svg";
import Powertex from "assets/images/logos/logo-Powertex.svg";
import karcher from "assets/images/logos/logo-karcher.svg";

import globalpower from "assets/images/logos/logo-globalpower.svg";
import taparia from "assets/images/logos/logo-taparia.svg";
import addision from "assets/images/logos/logo-addision.svg";
import stanly from "assets/images/logos/logo-stanly.svg";
import endico from "assets/images/logos/logo-endico.svg";
import mall from "assets/images/logos/logo-mall.svg";

import sai from "assets/images/logos/logo-sai.svg";
import doncheng from "assets/images/logos/logo-doncheng.svg";
import vormir from "assets/images/logos/logo-vormir.svg";
import surie from "assets/images/logos/logo-surie.svg";

function Featuring() {
  return (
    <MKBox component="section" pt={3} pb={8}>
      <Container>
        <Grid container spacing={3} sx={{ mb: 12 }}>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={dewalt} alt="dewalt" width="100%" opacity={0.7} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={Makita} alt="Makita" width="100%" opacity={0.7} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={Ibell} alt="ibell" width="100%" opacity={0.7} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={Bosch} alt="Bosch" width="100%" opacity={0.7} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={Powertex} alt="Powertex" width="100%" opacity={0.7} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={karcher} alt="karcher" width="100%" opacity={0.7} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={taparia} alt="taparia" width="100%" opacity={0.7} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={globalpower} alt="globalpower" width="100%" opacity={0.7} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={addision} alt="addision" width="100%" opacity={0.7} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={stanly} alt="stanly" width="100%" opacity={0.7} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={endico} alt="endico" width="100%" opacity={0.7} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={mall} alt="mall" width="100%" opacity={0.7} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={sai} alt="sai" width="100%" opacity={0.7} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={doncheng} alt="doncheng" width="100%" opacity={0.7} />
          </Grid>{" "}
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={sai} alt="sai" width="100%" opacity={0.7} />
          </Grid>{" "}
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={vormir} alt="vormir" width="100%" opacity={0.7} />
          </Grid>
          <Grid item xs={6} md={4} lg={2}>
            <MKBox component="img" src={surie} alt="surie" width="100%" opacity={0.7} />
          </Grid>
        </Grid>

        <Grid container justifyContent="center" sx={{ textAlign: "center" }}>
          <Grid item xs={12} md={3}>
            <DefaultCounterCard
              count={100}
              separator="+"
              title="Tools"
              description="Explore our extensive range of high-quality power tools."
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <DefaultCounterCard
              count={50}
              separator="+"
              title="Brands"
              description="Partnering with leading brands in the industry."
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <DefaultCounterCard
              count={24}
              suffix="/7"
              title="Support"
              description="Actively engage and delivers on time"
            />
          </Grid>
        </Grid>
      </Container>
    </MKBox>
  );
}

export default Featuring;
