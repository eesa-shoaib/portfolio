import type { ContactLink } from "./types";

/** Single source for the Contact page, the Home links row, and the JSON-LD. */
export const contactLinks: ContactLink[] = [
  { id: "location", label: "Location", value: "Lahore, Pakistan" },
  {
    id: "email",
    label: "Email",
    value: "eesa.shoaib@gmail.com",
    href: "mailto:eesa.shoaib@gmail.com",
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/eesa-shoaib",
    href: "https://github.com/eesa-shoaib",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/eesa-shoaib",
    href: "https://linkedin.com/in/eesa-shoaib",
  },
];
