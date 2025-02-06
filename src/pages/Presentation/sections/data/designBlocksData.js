import toolImage from "assets/images/tool.jpg";
import powertoolImage from "assets/images/powertool.jpg";
import serviceImage from "assets/images/service.jpg";

export default [
  {
    title: "Tools",
    description: "Essential building blocks for your digital creations.",
    items: [
      {
        image: toolImage,
        name: "Drill",
        count: 10,
        route: "/product-page",
      },
      {
        image: toolImage,
        name: "Features",
        count: 14,
        route: "/product-page",
      },
      {
        image: toolImage,
        name: "Pricing",
        count: 8,
        route: "/product-page",
      },
      // More items...
    ],
  },
  {
    title: "Machines",
    description: "Powering efficiency and innovation.",
    items: [
      {
        image: powertoolImage,
        name: "Navbars",
        count: 4,
        route: "/product-page",
      },
      {
        image: powertoolImage,
        name: "Nav Tabs",
        count: 2,
        route: "/product-page",
      },
      // More items...
    ],
  },
  {
    title: "Services",
    description: "Expert support to streamline your workflow.",
    items: [
      {
        image: serviceImage,
        name: "Buttons",
        count: 6,
        route: "/product-page",
      },
      {
        image: serviceImage,
        name: "Avatars",
        count: 2,
        route: "/product-page",
      },
      // More items...
    ],
  },
];
