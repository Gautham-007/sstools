// @mui icons
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InsragramIcon from "@mui/icons-material/Instagram";

// Material Kit 2 React components
import MKTypography from "components/MKTypography";

// Images
import logoCT from "assets/images/logo-ct-dark.png";

const date = new Date().getFullYear();

export default {
  brand: {
    name: "SS TOOLS",
    image: logoCT,
    route: "/",
  },
  socials: [
    {
      icon: <FacebookIcon />,

      link: "https://www.facebook.com/joe.john.547389/",
    },
    {
      icon: <TwitterIcon />,
      link: "https://twitter.com/",
    },
    {
      icon: <InsragramIcon />,
      link: "https://www.instagram.com/__joe.jxn__/",
    },
  ],
  menus: [
    {
      name: "products",
      items: [
        { name: "power tools", href: "/product-page" },
        { name: "hand tools", href: "/product-page" },
        { name: "accessories", href: "/product-page" },
        { name: "tool sets", href: "/product-page" },
        { name: "brands", href: "/coming-soon" },
      ],
    },
    {
      name: "support & resources",
      items: [
        { name: "customer support", href: "/coming-soon" },
        { name: "product guides", href: "/coming-soon" },
        { name: "installation services", href: "/coming-soon" },
        { name: "tool reviews", href: "/coming-soon" },
      ],
    },
    {
      name: "offers",
      items: [
        { name: "deals of the day", href: "/coming-soon" },
        { name: "clearance sales", href: "/coming-soon" },
        { name: "bundle offers", href: "/coming-soon" },
        { name: "loyalty program", href: "/coming-soon" },
      ],
    },
    {
      name: "about us",
      items: [
        { name: "our story", href: "/about-us" },
        { name: "careers", href: "/coming-soon" },
        { name: "store locations", href: "/coming-soon" },
      ],
    },
  ],
  copyright: (
    <MKTypography variant="button" fontWeight="regular">
      All rights reserved. Copyright &copy; {date} SS Tools .
    </MKTypography>
  ),
};
