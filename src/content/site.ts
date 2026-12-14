import { RCM_HREF, SERVICES, SERVICE_GROUPS, serviceHref } from "@/content/home";

export const CONTACT = {
  address: "1001 S Main ST STE 600, KALISPELL, MT 59901",
  email: "sales@alphanetssolutions.com",
  phone: "(914)898-9007",
  phoneHref: "tel:+19148989007",
  fax: "(914)898-9216",
  mapsUrl: "https://maps.google.com/?q=1001+S+Main+St+Ste+600+Kalispell+MT+59901",
  linkedin: "https://www.linkedin.com/company/aplhanetsolutions",
  instagram: "https://www.instagram.com/alphanet_solutions/",
  website: "https://alphanetssolutions.com/",
};

/** Footer services, in the same groups and order as the header menu and home page. */
export const FOOTER_SERVICES: { title: string; links: { label: string; href: string }[] }[] = SERVICE_GROUPS.map((g) => ({
  title: g,
  links: SERVICES.filter((x) => x.group === g).map((x) => ({
    label: x.title,
    href: x.icon === "rcm" ? RCM_HREF : serviceHref(x.title),
  })),
}));

export const USEFUL_LINKS = [
  { label: "Specialties", href: "/specialties" },
  { label: "Integrations", href: "/integrations" },
  { label: "Pricing", href: "/pricing" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-conditions" },
];
