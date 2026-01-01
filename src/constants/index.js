import {
  mobile,
  
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Frontend Developer",
    icon: web,
  },
   {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "React Native Developer",
    icon: mobile,
  },
 
   {
    title: "UI/UX Developer",
    icon: creator,
  },
 
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "Junior Fullstack Developer",
    company_name: "Tenachin Tele Health Center",
    icon: backend,
    iconBg: "#383E56",
    date: "01/2025 - Present | 6kiilo, Addis Ababa",
    points: [
      "Integrated APIs with Axios and Fetch to deliver dynamic data, reducing manual refreshes and improving data accuracy by over 90%.",
      "Optimized web performance by reducing average page load time by 30%, improving Lighthouse scores from 70 to 95, resulting in faster user experiences.",
    ],
  },
  {
    title: "Junior Frontend Developer",
    company_name: "Icog Labs",
    icon: web,
    iconBg: "#E6DEDD",
    date: "2024 - 2025 | Bole, Addis Ababa",
    points: [
      "Built user interfaces using HTML, CSS, JavaScript, and frameworks like React or Vue.js.",
      "Implemented designs from Figma or Photoshop into responsive web pages using Tailwind CSS or Bootstrap.",
      "Fixed bugs and improved UX in web apps, often working with React Router, Redux, or Vuex for state management.",
    ],
  },
  {
    title: "Next.js Developer",
    company_name: "Merab",
    icon: reactjs,
    iconBg: "#383E56",
    date: "2024 - 2025 | Gerji, Addis Ababa",
    points: [
      "Optimized web performance by reducing average page load time by 25-30%, raising Lighthouse scores from 70 to 92, resulting in smoother and faster user experiences.",
      "Developed dynamic routes and APIs using Next.js routing and API endpoints, streamlining data flow and reducing manual configuration by 20%.",
      "Enhanced performance with Next.js built-in features such as image optimization, code splitting, and caching, improving mobile load times by 15% and lowering bandwidth usage.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "Working with this developer was exceptional. Their API integration work significantly improved our data accuracy and reduced manual work by over 90%. The performance optimizations they implemented boosted our Lighthouse scores from 70 to 95, making our telehealth platform much faster and more reliable.",
    name: "Dr. Alemayehu Tekle",
    designation: "Technical Lead",
    company: "Tenachin Tele Health",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    testimonial:
      "A talented frontend developer who consistently delivers high-quality work. Their ability to transform Figma designs into responsive, pixel-perfect React applications using Tailwind CSS is impressive. They're always proactive in fixing bugs and improving user experience.",
    name: "Meron Bekele",
    designation: "Senior Developer",
    company: "Icog Labs",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    testimonial:
      "Outstanding Next.js developer who optimized our web performance dramatically. They reduced page load times by 25-30% and improved our Lighthouse scores from 70 to 92. Their expertise in dynamic routing, API endpoints, and Next.js optimization features significantly enhanced our application's performance and user experience.",
    name: "Yonas Tadesse",
    designation: "Project Manager",
    company: "Merab",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
  },
];

const projects = [
  {
    name: "SikeBank",
    description:
      "siket Bank is a full-stack banking application developed as part of my software engineering journey,demonstrates my ability to build secure financial systems",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://sike-bank-dcd31x2r4-euab-addises-projects.vercel.app/",
  },
  {
    name: "Job IT",
    description:
      "Web application that enables users to search for job openings, view estimated salary ranges for positions, and locate available jobs based on their current location.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "scss",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://brainwave-2hoen06u2-euab-addises-projects.vercel.app",
  },
  {
    name: "gasp cocktail",
    description:
      "A modern cocktail website built with React and TailwindCSS, featuring smooth GSAP animations such as SplitText reveals, scroll-triggered effects, parallax scrolling, and a custom carousel.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "supabase",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image:carrent ,
    source_code_link: "https://gsap-cocktails-git-main-euab-addises-projects.vercel.app",
  },
];

export { services, technologies, experiences, testimonials, projects };
