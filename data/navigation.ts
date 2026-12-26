export type ActivePage =
  | "home"
  | "about"
  | "products"
  | "industries"
  | "case-studies"
  | "resources"
  | "contact";

export const navigationLinks: {
  href: string;
  label: string;
  page: ActivePage;
}[] = [
  { href: "/", label: "Home", page: "home" },
  { href: "/about", label: "About", page: "about" },
  { href: "/products", label: "Solutions", page: "products" },
  { href: "/industries", label: "Industries", page: "industries" },
  { href: "/case-studies", label: "Case Studies", page: "case-studies" },
  { href: "/resources", label: "Resources", page: "resources" },
  { href: "/contact", label: "Contact", page: "contact" },
];
