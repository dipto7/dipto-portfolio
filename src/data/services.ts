/** `icon` picks one of the line icons in src/components/Icon.astro. */
export type Service = {
  title: string;
  text: string;
  deliverables: string[];
  icon: "pen" | "layout" | "code" | "cursor" | "search";
};

export const services: Service[] = [
  {
    title: "UX Research & Audit",
    text: "Find where people struggle and what to fix first.",
    deliverables: ["UX audit report", "User research", "Journey & funnel analysis", "Usability testing"],
    icon: "search",
  },
  {
    title: "Product & UI Design",
    text: "Clear, modern interfaces for web and mobile products.",
    deliverables: ["User flows & wireframes", "High-fidelity UI", "Responsive design"],
    icon: "cursor",
  },
  {
    title: "Design Systems",
    text: "Consistent components that speed up design and development.",
    deliverables: ["Reusable components", "Type, colour & spacing", "Usage guidelines", "Developer hand-off"],
    icon: "layout",
  },
  {
    title: "Prototyping",
    text: "Try the idea before anyone writes code.",
    deliverables: ["Interactive prototypes", "Interaction design", "Iteration from feedback"],
    icon: "pen",
  },
  {
    title: "Front-End Developer",
    text: "Responsive websites, scalable SaaS apps and MVPs built with React.",
    deliverables: ["Landing pages", "E-commerce pages", "HTML, CSS & JavaScript", "React & Next.js"],
    icon: "code",
  },
];
