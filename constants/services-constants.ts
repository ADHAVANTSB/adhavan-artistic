import { type Service } from "@/types/portfolio-types";

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Enterprise Web Applications",
    description:
      "Angular and TypeScript front ends backed by secure, scalable .NET services for enterprise workflows.",
    icon: "/assets/logos/react.svg",
    bullets: [
      "Angular SPAs & dashboards",
      "Responsive, accessible interfaces",
      "Enterprise workflow UI",
    ],
  },
  {
    id: 2,
    title: ".NET APIs & Microservices",
    description:
      "ASP.NET Core and .NET 8 APIs built with clean architecture, Entity Framework Core and SQL Server.",
    icon: "/assets/logos/react.svg",
    bullets: [
      "REST API design & integration",
      "Microservices & authentication",
      "Entity Framework Core data access",
    ],
  },
  {
    id: 3,
    title: "Azure Cloud & AI",
    description:
      "Cloud integrations and AI-powered document workflows built on Microsoft Azure services.",
    icon: "/assets/logos/tailwindcss.svg",
    bullets: [
      "Azure Functions & Blob Storage",
      "Azure SQL & App Services",
      "Azure Form Recognizer",
    ],
  },
  {
    id: 4,
    title: "Data & Reporting",
    description:
      "Reliable data pipelines and reporting with Microsoft Fabric, Power BI and SQL Server.",
    icon: "/assets/logos/javascript.svg",
    bullets: [
      "ADF to Microsoft Fabric migration",
      "Power BI reporting dashboards",
      "SQL Server data modelling",
    ],
  },
];
