import { HERO_LOCATION, HERO_NAME, HERO_ROLE } from "./hero-constants";
import { CONTACT_EMAIL, MY_SOCIALS } from "./social-constants";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://adhavan-artistic.vercel.app"
).replace(/\/$/, "");

export const absoluteUrl = (path: string) =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export const SITE_NAME = `${HERO_NAME} | ${HERO_ROLE}`;

export const SITE_TITLE = `${HERO_NAME} | ${HERO_ROLE}`;

export const SITE_DESCRIPTION =
  "Software Engineer with 2+ years of experience building enterprise web applications with Angular, C#, ASP.NET Core, .NET 8, SQL Server and Microsoft Azure.";

export const SITE_TAGLINE =
  "Enterprise web applications built with Angular, .NET and Microsoft Azure.";

export const OG_IMAGE = "/og.jpg";
export const OG_IMAGE_ALT = `${HERO_NAME}, ${HERO_ROLE} portfolio`;
export const OG_LOCALE = "en_US";

export const OG_IMAGES = [
  {
    url: OG_IMAGE,
    width: 1200,
    height: 630,
    alt: OG_IMAGE_ALT,
  },
];

export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "";

export const SITE_KEYWORDS = [
  HERO_NAME,
  "Software Engineer",
  ".NET Full Stack Developer",
  "Angular Developer",
  "C# Developer",
  "ASP.NET Core",
  ".NET 8",
  "Azure Developer",
  "Microservices",
  "SQL Server",
  "Full Stack Developer",
  "Web Developer Portfolio",
  "Hire Software Engineer",
  HERO_LOCATION,
  "Chennai",
  "India",
  "Remote Developer",
];

export const HOME_TITLE = `${HERO_NAME} | Software Engineer & .NET Full Stack Developer`;

export const HOME_DESCRIPTION =
  "Software Engineer in Chennai building enterprise web applications with Angular, C#, ASP.NET Core, .NET 8, SQL Server and Microsoft Azure.";

export const ADMIN_TITLE = "Contact submissions";

export const ADMIN_DESCRIPTION =
  "Private dashboard for contact form submissions. Not part of the public site.";

export const ADMIN_LOGIN_TITLE = "Sign in";

export const ADMIN_LOGIN_DESCRIPTION =
  "Sign in to the private contact submissions dashboard.";

export const SITE_SECTIONS = [
  {
    name: "Home",
    hash: "#home",
    description: `${HERO_NAME}, ${HERO_ROLE} building enterprise web applications.`,
  },
  {
    name: "About",
    hash: "#about",
    description: `Background, stack and working style of ${HERO_NAME}, a ${HERO_ROLE} based in ${HERO_LOCATION}.`,
  },
  {
    name: "Services",
    hash: "#services",
    description:
      "Enterprise web applications, .NET APIs, Azure cloud integrations and data reporting.",
  },
  {
    name: "Work",
    hash: "#work",
    description:
      "Selected projects built with Angular, C#, ASP.NET Core, Azure and Python.",
  },
  {
    name: "Testimonials",
    hash: "#testimonials",
    description: `What clients and teammates say about working with ${HERO_NAME}.`,
  },
  {
    name: "Contact",
    hash: "#contact",
    description: `Get in touch with ${HERO_NAME} about software engineering roles and projects.`,
  },
] as const;

export const SOCIAL_PROFILES = MY_SOCIALS.map((social) => social.href);

export const CONTACT_POINT_EMAIL = CONTACT_EMAIL;
