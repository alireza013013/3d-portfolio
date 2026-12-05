import javascript from "../assets/tech/javascript.png"
import typescript from "../assets/tech/typescript.png"
import html from "../assets/tech/html.png"
import css from "../assets/tech/css.png"
import reactjs from "../assets/tech/reactjs.png"
import tailwind from "../assets/tech/tailwind.png"
// import git from "../assets/tech/git.png"
// import figma from "../assets/tech/figma.png"
import threejs from "../assets/tech/threejs.svg"
import vue from "../assets/tech/vue.png"
import vuetify from "../assets/tech/vuetify.png"
// import pinia from "../assets/tech/pinia.png"
import net from "../assets/tech/net.png"
import postgres from "../assets/tech/postgresql.png"
import nuxt from "../assets/tech/nuxt.svg"


import rentHome from "../assets/projects/rentHome.png";
import spgtel from "../assets/projects/spgtel.png";
import herbal from "../assets/projects/herbal.png";
import gamatrain from "../assets/projects/gamatrain.jpg";

import carRacing from "../assets/projects/carRacing.jpg";
import nova from "../assets/projects/nova.jpg";
import portal from "../assets/projects/portal.jpg";
import nightRoad from "../assets/projects/nightRoad.jpg";


export const technologies = [
    {
        name: "HTML 5",
        icon: html,
        color: "#ff6d00"
    },
    {
        name: "CSS 3",
        icon: css,
        color: "#0292db"
    },
    {
        name: "JavaScript",
        icon: javascript,
        color: "#ffd600"
    },
    {
        name: "TypeScript",
        icon: typescript,
        color: "white"
    },
    {
        name: "React JS",
        icon: reactjs,
        color: "rgb(147 187 197)"
    },
    {
        name: "Vue",
        icon: vue,
        color: "rgb(49 71 94)"
    },
    {
        name: "nuxt",
        icon: nuxt,
        color: "rgb(115 199 165)"
    },
    {
        name: "Tailwind CSS",
        icon: tailwind,
        color: "rgb(137 195 205)"
    },
    // {
    //     name: "Pinia",
    //     icon: pinia,
    //     color: "#ffce44"
    // },
    {
        name: "Postgresql",
        icon: postgres,
        color: "#2f6792"
    },
    {
        name: "Three JS",
        icon: threejs,
        color: "#51525c"
    },
    // {
    //     name: "git",
    //     icon: git,
    //     color: "rgb(233 178 161)"
    // },
    // {
    //     name: "figma",
    //     icon: figma,
    //     color: "white"
    // },
    {
        name: "vuetify",
        icon: vuetify,
        color: "rgb(113 145 181)"
    },
    {
        name: ".net",
        icon: net,
        color: "#5027d5"
    },
];


export const webProjects = [
  {
    id: "gamatrain",
    imgSrc: gamatrain,
    name: "Gamatrain Platform",
    description:
      "A complete Nuxt 4 application with two dedicated panels and a full end-to-end product experience.",
    url: "https://gamatrain.com/",
  },
  {
    id: "spgtel",
    imgSrc: spgtel,
    name: "Sensor Monitoring",
    description:
      "A monitoring dashboard for registering sensors and presenting their data through tables and charts.",
    url: "https://drive.google.com/file/d/1-4Gn9HqEMI2oezHH4VV61EP2OAwxq56z/view",
  },
  {
    id: "herbal",
    imgSrc: herbal,
    name: "Sporting Goods Store",
    description:
      "A fast, SEO-focused e-commerce experience for discovering and purchasing sports products.",
    url: "https://drive.google.com/file/d/1PhNETcrTL81CPggsREkFBN2dxJmPagOp/view?usp=sharing",
  },
  {
    id: "rentHome",
    imgSrc: rentHome,
    name: "Rent Home",
    description:
      "A real-estate platform for exploring homes available to rent or buy.",
    url: "https://drive.google.com/file/d/1dBw7oM07d2wWWP4Id6nuC_DqQoPXL4nz/view?usp=sharing",
  },
];

export const motionProjects = [
  {
    id: "carRacing",
    imgSrc: carRacing,
    name: "3D Car Racing",
    description:
      "An educational 3D racing game for children, built with Three.js.",
    url: "https://gamatrain.com/game/car-racing",
  },
  {
    id: "nova",
    imgSrc: nova,
    name: "Nova Landing Page",
    description:
      "A motion-rich landing page featuring complex, carefully sequenced GSAP animations.",
    url: "https://nova-landing-gsap.netlify.app",
  },
  {
    id: "portal",
    imgSrc: portal,
    name: "Three.js Portal",
    description:
      "A Blender-crafted 3D portal scene brought to the browser with Three.js.",
    url: "https://portal-threejs-v1.netlify.app/",
  },
  {
    id: "nightRoad",
    imgSrc: nightRoad,
    name: "Night Road",
    description:
      "A visual Three.js experiment recreating the atmosphere and lighting of a highway at night.",
    url: "https://threejs-night-road.netlify.app/#debug",
  },
];
