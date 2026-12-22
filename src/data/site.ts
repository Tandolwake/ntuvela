export const EMAIL = "bookings@ntuvela.com";
export const WHATSAPP = {
  href: "https://wa.me/27736534134",
  label: "+27 73 653 4134",
};
export const TAGLINE = "The human touch in travel";

export interface NavItem {
  label: string;
  href: string;
}

export const CREATE: NavItem = {
  label: "Create My Journey",
  href: "/create-my-journey",
};

/** Header menu and footer. */
export const MAIN_NAV: NavItem[] = [
  { label: "The Collection", href: "/#collection" },
  { label: "Destinations", href: "/destinations" },
  { label: "The NtuVela Touch", href: "/the-ntuvela-touch" },
  { label: "Our Story", href: "/our-story" },
];

export const MORE_NAV: NavItem[] = [
  { label: "FAQ", href: "/the-ntuvela-touch#questions" },
  { label: "Contact us", href: "/create-my-journey#contact" },
];

export const LEGAL_NAV: NavItem[] = [
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "Cookie policy", href: "/cookie-policy" },
  { label: "Booking terms", href: "/booking-terms" },
  { label: "Website terms", href: "/website-terms" },
  { label: "PAIA manual", href: "/paia-manual" },
  { label: "Accessibility", href: "/accessibility" },
];
