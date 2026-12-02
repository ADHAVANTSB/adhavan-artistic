import { type Transition } from "motion/react";
import { type Project } from "@/types/portfolio-types";

export const MY_PROJECTS: Project[] = [
  {
    id: 1,
    title: "Dial Care / Carrington",
    category: "Healthcare · Appointment Booking",
    description:
      "Patient appointment booking platform spanning secure .NET APIs, Angular screens and Azure integrations.",
    subDescription: [
      "Build ASP.NET Core Web APIs for appointment booking and patient management.",
      "Develop responsive Angular interfaces with TypeScript and Angular Material.",
      "Work with SQL Server and Entity Framework Core for data access.",
      "Implement JWT authentication and integrate Azure Functions and Blob Storage.",
    ],
    href: "",
    logo: "",
    image: "",
    accent: "from-aqua/40 to-royal/10",
    tags: [
      { id: 1, name: "Angular", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "C# / .NET", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "SQL Server", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "Azure", path: "/assets/logos/react.svg" },
    ],
  },
  {
    id: 2,
    title: "Aval AI Assistant",
    category: "AI · Voice Assistant",
    description:
      "A Tamil and English voice assistant that listens to spoken requests and responds naturally.",
    subDescription: [
      "Built a bilingual voice interface for Tamil and English conversations.",
      "Implemented speech capture and spoken-response flows in the browser.",
      "Designed a responsive interface with React and TypeScript.",
      "Shipped a modern Vite and Tailwind front end.",
    ],
    href: "https://github.com/ADHAVANTSB/aval-speak-listen-do",
    logo: "",
    image: "",
    accent: "from-royal/40 to-lavender/10",
    tags: [
      { id: 1, name: "React", path: "/assets/logos/react.svg" },
      { id: 2, name: "TypeScript", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "TailwindCSS", path: "/assets/logos/tailwindcss.svg" },
      { id: 4, name: "Voice AI", path: "/assets/logos/javascript.svg" },
    ],
  },
  {
    id: 3,
    title: "Document Extraction API",
    category: "Azure AI · Document Processing",
    description:
      "FastAPI service that extracts structured information from documents using Azure Form Recognizer.",
    subDescription: [
      "Built a document extraction API with Python and FastAPI.",
      "Integrated Azure Form Recognizer to read and return document data.",
      "Worked with Azure AI services on a practical document-processing workflow.",
    ],
    href: "",
    logo: "",
    image: "",
    accent: "from-fuchsia/40 to-royal/10",
    tags: [
      { id: 1, name: "Python", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "FastAPI", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "Azure AI", path: "/assets/logos/react.svg" },
      { id: 4, name: "REST APIs", path: "/assets/logos/javascript.svg" },
    ],
  },
  {
    id: 4,
    title: "Nakshatra",
    category: "Angular · Digital Platform",
    description:
      "An interactive digital platform built with Angular, TypeScript and a component-based architecture.",
    subDescription: [
      "Built the application with Angular and TypeScript.",
      "Developed reusable, component-based interfaces.",
      "Configured routing and a production-ready Angular build.",
    ],
    href: "https://github.com/ADHAVANTSB/nakshatra-app",
    logo: "",
    image: "",
    accent: "from-sand/40 to-coral/10",
    tags: [
      { id: 1, name: "Angular", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "TypeScript", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "RxJS", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "HTML5 / CSS3", path: "/assets/logos/tailwindcss.svg" },
    ],
  },
  {
    id: 5,
    title: "AI Chocolate Shop",
    category: "E-commerce · AI Chatbot",
    description:
      "An AI-powered chocolate shop chatbot that answers product questions and helps customers purchase.",
    subDescription: [
      "Trained an intent-based chatbot with Python, NLTK and NumPy.",
      "Handled product and purchase questions through a conversational flow.",
      "Defined intents and responses in a structured training dataset.",
      "Built a simple chat entry point for customers to interact with.",
    ],
    href: "https://github.com/ADHAVANTSB/AI_chocolate_shop_chat_bot",
    logo: "",
    image: "",
    accent: "from-aqua/40 to-royal/10",
    tags: [
      { id: 1, name: "Python", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "NLTK", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "NumPy", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "Chatbot", path: "/assets/logos/react.svg" },
    ],
  },
  {
    id: 6,
    title: "ADF to Microsoft Fabric",
    category: "Data Engineering · Migration",
    description:
      "Migration of Azure Data Factory pipelines to Microsoft Fabric for unified data engineering and reporting.",
    subDescription: [
      "Migrated Azure Data Factory pipelines into Microsoft Fabric.",
      "Rebuilt data orchestration and transformations in the Fabric workspace.",
      "Supported reliable data movement for downstream reporting.",
    ],
    href: "",
    logo: "",
    image: "",
    accent: "from-lavender/40 to-sand/10",
    tags: [
      { id: 1, name: "Azure Data Factory", path: "/assets/logos/react.svg" },
      { id: 2, name: "Microsoft Fabric", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "SQL", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "Data Engineering", path: "/assets/logos/javascript.svg" },
    ],
  },
];

export const TILT_SPRING: Transition = { stiffness: 200, damping: 18 };

export const TILT_RANGE: { x: [number, number]; y: [number, number] } = {
  x: [10, -10],
  y: [-14, 14],
};

export const TRACK_SPRING: Transition = { stiffness: 60, damping: 20 };

export const PREVIEW_WINDOW = 1;
