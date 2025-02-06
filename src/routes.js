// @mui material components
import HomeIcon from "@mui/icons-material/Home";
import InfoIcon from "@mui/icons-material/Info";

// Pages
import AboutUs from "layouts/pages/landing-pages/about-us";
import Presentation from "layouts/pages/presentation";

import ProductsPage from "layouts/pages/products-page";

const routes = [
  {
    name: "home",
    icon: <HomeIcon />,
    route: "/presentation",
    component: <Presentation />,
  },
  {
    name: "about us",
    icon: <InfoIcon />,
    route: "/about-us",
    component: <AboutUs />,
  },
  {
    name: "products page",
    icon: <InfoIcon />,
    route: "/products-page",
    component: <ProductsPage />,
  },
];

export default routes;
