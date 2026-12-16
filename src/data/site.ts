/**
 * YOUR DETAILS — edit this file first.
 * Used across the whole site (header, footer, contact, SEO tags).
 */

// GitHub Pages and Vercel fill in the live address while building.
// For your own domain, change the last value.
const vercelHost = typeof process !== "undefined" ? process.env.VERCEL_PROJECT_PRODUCTION_URL : undefined;

const pagesUrl = typeof process !== "undefined" ? process.env.PAGES_URL : undefined;

export const site = {
  name: "Nahidul Islam",
  tagline: "UI/UX Designer, Web Designer & Front-End Developer",
  url: pagesUrl ?? (vercelHost ? `https://${vercelHost}` : "https://dipto7.github.io/dipto-portfolio"),
  description:
    "Nahidul Islam is a UI/UX Designer, Web Designer and Front-End Developer in Dhaka, building web and mobile products with React and Next.js.",

  email: "nahidulislamdipto1971@gmail.com",

  /** WhatsApp number in international format: digits only. */
  whatsapp: "8801716294372",
  whatsappMessage: "Hi Nahidul, I saw your portfolio and would like to talk.",
  phoneLabel: "+880 1716-294372",

  city: "Mirpur, Dhaka",
  country: "Bangladesh",

  /**
   * Optional: a free key from https://web3forms.com makes the form send directly.
   * While empty, the form opens the visitor's email app with the message filled in.
   */
  web3formsKey: "",

  social: [
    { label: "Behance", href: "https://www.behance.net/nahidulislam_17" },
    { label: "Dribbble", href: "https://dribbble.com/nahidulislam17" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nahidulislam17" },
  ],
} as const;

export const whatsappLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`;
export const emailLink = `mailto:${site.email}`;

/** Header links. `href` must match a section id on the page. */
export const nav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
