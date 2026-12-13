"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import { PRODUCTS, PRODUCT_INK, PRODUCT_LINKS, PRODUCT_LOGO } from "@/content/products";
import { RCM_HREF, serviceSlug } from "@/content/home";
import { TECHNOLOGIES } from "@/content/technologies";
import { AlphaNetWordmark, anBtnNavy } from "./an";
import { btnInk } from "./form";
import { NavIcon } from "./NavIcon";

type NavKey = "home" | "products" | "specialties" | "integrations" | "partners" | "about" | "contact" | "none";

function activeKey(path: string): NavKey {
  if (path === "/") return "home";
  if (path.startsWith("/products")) return "products";
  if (path.startsWith("/specialties")) return "specialties";
  if (path.startsWith("/integrations")) return "integrations";
  if (path.startsWith("/channel-partners")) return "partners";
  if (path.startsWith("/about")) return "about";
  if (path.startsWith("/contact")) return "contact";
  return "none";
}

const NAV_PRODUCTS = PRODUCT_LINKS.map((l) => ({ ...l, name: PRODUCTS[l.key].name, ink: PRODUCT_INK[l.key].ink, logo: PRODUCT_LOGO[l.key] }));

const svc = (name: string) => `/#services-${serviceSlug(name)}`;

const NAV_SERVICE_GROUPS = [
  {
    title: "Software Services",
    items: [
      { name: "Custom Software Development", icon: "code", href: svc("Custom Software Development") },
      { name: "Mobile App Development", icon: "mobile", href: svc("Web & Mobile Application Development") },
      { name: "Web App Development", icon: "web", href: svc("Web & Mobile Application Development") },
      { name: "API & System Integration", icon: "api", href: svc("API & System Integration") },
      { name: "UI/UX Design & Product Modernization", icon: "uiux", href: svc("UI/UX Design & Product Modernization") },
      { name: "Software Support & Maintenance", icon: "support", href: svc("Software Support & Maintenance") },
      { name: "Cloud & DevOps Services", icon: "cloud", href: svc("Cloud & DevOps Services") },
      { name: "AI & Workflow Automation", icon: "ai", href: svc("AI & Workflow Automation") },
      { name: "Branding & Logo Design", icon: "branding", href: svc("Branding & Logo Design") },
    ],
  },
  {
    title: "HealthCare Services",
    items: [
      { name: "HealthCare Software Solution (EHR/PM)", icon: "health", href: svc("Healthcare Software & EHR/PM Solutions") },
      { name: "Credentialing Management Software Solution (CMS)", icon: "cred", href: "/products/credentialing" },
      { name: "End-To-End Revenue Cycle Management (RCM)", icon: "rcm", href: RCM_HREF },
    ],
  },
];

const NAV_TECH = TECHNOLOGIES.map((x) => ({ name: x.name, icon: x.icon, tag: x.items.join(", "), href: `/#technologies-${x.slug}` }));

type Menu = "products" | "services" | "tech" | null;

/** Aquila EHR/PMS keeps the claim-form look; every other page wears the AlphaNet theme. */
const AQUILA_PATH = "/products/aquila-ehr";

const THEMES = {
  alphanet: {
    header: "sticky top-0 z-50 border-b border-an-line bg-[rgb(4_7_15/0.78)] backdrop-blur-[10px]",
    navItem: (on: boolean) =>
      `relative rounded-[10px] px-3 py-2 text-[15px] font-medium hover:text-an-blue ${on ? "text-an-blue" : "text-an-navy"}`,
    cta: `${anBtnNavy} ml-3 !px-5 !py-2.5`,
    panel: "an-card overflow-hidden !rounded-[18px] shadow-[0_18px_40px_rgba(11,31,75,.14)]",
    panelHead: "border-b border-an-line px-4 py-2.5 text-[12px] font-bold tracking-[.14em] text-an-blue uppercase",
    panelItem: "border-an-line hover:bg-an-ice",
    itemName: "block font-display text-[15px] font-bold text-an-navy",
    itemTag: "mt-1 block text-[13px] leading-[1.45] text-an-slate",
    burger: "grid h-11 w-11 place-items-center rounded-[12px] border border-an-line",
    burgerInk: "#0B1F4B",
    mobile: "border-t border-an-line bg-[#060b17] px-5 pt-2 pb-6 sm:px-8",
    mobileLink: "block border-b border-an-line py-3 text-[18px] font-semibold text-an-navy",
    mobileCaption: "pt-4 pb-1 text-[12px] font-bold tracking-[.14em] text-an-blue uppercase",
    mobileCta: `${anBtnNavy} mt-4 w-full`,
    wrap: "mx-auto flex w-full max-w-[1240px] flex-wrap items-center justify-between gap-x-5 px-5 py-3 sm:px-8",
  },
  claim: {
    header: "claim sticky top-0 z-50 border-b-2 border-form bg-paper/95 backdrop-blur-[6px]",
    navItem: (on: boolean) =>
      `relative px-3 py-2 text-[15px] font-semibold stretch-head text-ink hover:text-form ${
        on ? "after:absolute after:inset-x-3 after:-bottom-[1px] after:h-[2px] after:bg-form" : ""
      }`,
    cta: `${btnInk} ml-3 !px-5 !py-2.5 !text-[15px]`,
    panel: "border-2 border-form bg-paper shadow-[0_18px_40px_rgba(23,35,63,.14)]",
    panelHead: "caption border-b border-form px-4 py-2",
    panelItem: "border-form hover:bg-form-tint",
    itemName: "block text-[16px] font-bold text-ink stretch-head",
    itemTag: "mt-1 block text-[13.5px] leading-[1.45] text-muted",
    burger: "grid h-11 w-11 place-items-center border-2 border-form",
    burgerInk: "#17233F",
    mobile: "claim border-t border-form bg-paper px-gutter pt-2 pb-6",
    mobileLink: "block border-b border-dashed border-form py-3 text-[18px] font-bold text-ink stretch-head",
    mobileCaption: "caption pt-4 pb-1",
    mobileCta: `${btnInk} mt-4 w-full`,
    wrap: "sheet flex flex-wrap items-center justify-between gap-x-5 px-gutter py-3 lg:px-14",
  },
};

function Caret({ on }: { on: boolean }) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" className={`transition-transform ${on ? "rotate-180" : ""}`}>
      <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

/** Aquila's own wordmark for its claim-form product page. */
function AquilaWordmark() {
  return (
    <span className="flex items-center gap-2.5">
      <Image src="/brand/aquila-mark.png" alt="" width={480} height={444} priority className="h-10 w-auto" />
      <span className="leading-none">
        <span className="block text-[20px] font-extrabold tracking-[-.01em] text-ink stretch-head">Aquila EHR/PMS</span>
        <span className="mt-1 block text-[12px] text-form">by AlphaNet Solutions</span>
      </span>
    </span>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const active = activeKey(pathname);
  const isAquila = pathname.startsWith(AQUILA_PATH);
  const t = isAquila ? THEMES.claim : THEMES.alphanet;
  const navItem = t.navItem;
  const mobileLink = t.mobileLink;
  const iconInk = isAquila ? "text-form" : "text-an-blue";
  const [open, setOpen] = useState<Menu>(null);
  const [mobile, setMobile] = useState(false);
  const [sub, setSub] = useState<Menu>(null);
  const closeT = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    setOpen(null);
    setMobile(false);
    setSub(null);
  }, [pathname]);
  useEffect(() => () => clearTimeout(closeT.current), []);

  // Home always lands at the top of the home page, even when already on it.
  const goHome = (e: MouseEvent) => {
    setMobile(false);
    if (pathname === "/") {
      e.preventDefault();
      if (window.location.hash) history.replaceState(null, "", "/");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const hover = (key: Exclude<Menu, null>) => ({
    className: "relative",
    onMouseEnter: () => {
      clearTimeout(closeT.current);
      setOpen(key);
    },
    onMouseLeave: () => {
      closeT.current = setTimeout(() => setOpen(null), 140);
    },
  });

  return (
    <header className={t.header}>
      <div className={t.wrap}>
        {isAquila ? (
          <Link href={AQUILA_PATH} aria-label="Aquila EHR/PMS">
            <AquilaWordmark />
          </Link>
        ) : (
          <Link href="/" aria-label="AlphaNet Solutions home">
            <AlphaNetWordmark />
          </Link>
        )}

        <Link href="/contact" className={`${t.cta} !ml-auto hidden min-[1080px]:inline-flex`}>
          Request Demo
        </Link>

        {/* The menu sits on its own row under the logo, centred on the page. */}
        <nav className="order-last hidden w-full basis-full items-center justify-center gap-0.5 pt-2 min-[1080px]:flex" aria-label="Main">
          <Link href="/" onClick={goHome} className={navItem(active === "home")}>
            Home
          </Link>
          <div {...hover("products")}>
            <button
              type="button"
              aria-expanded={open === "products"}
              aria-haspopup="true"
              onClick={() => setOpen((o) => (o === "products" ? null : "products"))}
              className={`flex items-center gap-1.5 ${navItem(active === "products")}`}
            >
              Products
              <Caret on={open === "products"} />
            </button>
            {open === "products" && (
              <div className="absolute top-full left-0 z-50 w-[min(640px,92vw)] pt-3">
                <div className={t.panel}>
                  <div className={t.panelHead}>Products</div>
                  <div className="grid sm:grid-cols-2">
                    {NAV_PRODUCTS.map((p, i) => (
                      <Link
                        key={p.key}
                        href={p.href}
                        className={`flex gap-3 p-4 ${t.panelItem} ${i % 2 === 0 ? "sm:border-r" : ""} ${i < NAV_PRODUCTS.length - 1 ? "border-b" : ""}`}
                      >
                        {p.logo ? (
                          <Image src={p.logo} alt="" width={24} height={22} className="mt-0.5 h-[22px] w-6 flex-none object-contain" />
                        ) : (
                          <span className="mt-1 h-3 w-3 flex-none" style={{ background: p.ink }} />
                        )}
                        <span>
                          <span className={t.itemName}>{p.name}</span>
                          <span className={t.itemTag}>{p.tag}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
          <Link href="/specialties" className={navItem(active === "specialties")}>
            Specialties
          </Link>
          <div {...hover("services")}>
            <button
              type="button"
              aria-expanded={open === "services"}
              aria-haspopup="true"
              onClick={() => setOpen((o) => (o === "services" ? null : "services"))}
              className={`flex items-center gap-1.5 ${navItem(false)}`}
            >
              Services
              <Caret on={open === "services"} />
            </button>
            {open === "services" && (
              <div className={`absolute top-full z-50 w-[min(720px,94vw)] pt-3 left-1/2 -translate-x-1/2`}>
                <div className={t.panel}>
                  <div className="grid sm:grid-cols-2">
                    {NAV_SERVICE_GROUPS.map((g, gi) => (
                      <div key={g.title} className={gi === 0 ? `border-b sm:border-b-0 sm:border-r ${t.panelItem.split(" ")[0]}` : ""}>
                        <div className={t.panelHead}>{g.title}</div>
                        {g.items.map((sv, i) => (
                          <a
                            key={sv.name}
                            href={sv.href}
                            onClick={() => setOpen(null)}
                            className={`flex items-center gap-3 px-4 py-2.5 ${t.panelItem} ${i < g.items.length - 1 ? "border-b" : ""}`}
                          >
                            <NavIcon name={sv.icon} className={iconInk} />
                            <span className={t.itemName}>{sv.name}</span>
                          </a>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
          <div {...hover("tech")}>
            <button
              type="button"
              aria-expanded={open === "tech"}
              aria-haspopup="true"
              onClick={() => setOpen((o) => (o === "tech" ? null : "tech"))}
              className={`flex items-center gap-1.5 ${navItem(false)}`}
            >
              Technologies
              <Caret on={open === "tech"} />
            </button>
            {open === "tech" && (
              <div className={`absolute top-full z-50 w-[min(560px,92vw)] pt-3 left-1/2 -translate-x-1/2`}>
                <div className={t.panel}>
                  <div className={t.panelHead}>Technologies</div>
                  <div className="grid sm:grid-cols-2">
                    {NAV_TECH.map((tc, i) => (
                      <a
                        key={tc.name}
                        href={tc.href}
                        onClick={() => setOpen(null)}
                        className={`flex gap-3 p-4 ${t.panelItem} ${i % 2 === 0 ? "sm:border-r" : ""} ${i < NAV_TECH.length - 1 ? "border-b" : ""}`}
                      >
                        <NavIcon name={tc.icon} className={`mt-0.5 ${iconInk}`} />
                        <span>
                          <span className={t.itemName}>{tc.name}</span>
                          <span className={t.itemTag}>{tc.tag}</span>
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
          <Link href="/integrations" className={navItem(active === "integrations")}>
            Integrations
          </Link>
          <Link href="/channel-partners" className={navItem(active === "partners")}>
            Channel Partners
          </Link>
          <Link href="/about" className={navItem(active === "about")}>
            About Us
          </Link>
          <Link href="/contact" className={navItem(active === "contact")}>
            Contact Us
          </Link>
        </nav>

        <button
          type="button"
          aria-label="Menu"
          aria-expanded={mobile}
          onClick={() => setMobile((m) => !m)}
          className={`${t.burger} min-[1080px]:hidden`}
        >
          <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true">
            <path d={mobile ? "M3 1l14 12M17 1L3 13" : "M0 1h20M0 7h20M0 13h13"} stroke={t.burgerInk} strokeWidth="2" />
          </svg>
        </button>
      </div>

      {mobile && (
        <nav aria-label="Main" className={`${t.mobile} min-[1080px]:hidden`}>
          <Link href="/" onClick={goHome} className={mobileLink}>
            Home
          </Link>
          <button
            type="button"
            aria-expanded={sub === "products"}
            onClick={() => setSub((v) => (v === "products" ? null : "products"))}
            className={`flex w-full items-center justify-between text-left ${mobileLink}`}
          >
            Products
            <Caret on={sub === "products"} />
          </button>
          <div className={`border-b pb-2 ${isAquila ? "border-dashed border-form" : "border-an-line"} ${sub === "products" ? "" : "hidden"}`}>
            {NAV_PRODUCTS.map((p) => (
              <Link key={p.key} href={p.href} className={`flex items-center gap-3 py-2.5 text-[16px] font-semibold ${isAquila ? "text-ink" : "text-an-navy"}`}>
                {p.logo ? (
                  <Image src={p.logo} alt="" width={20} height={18} className="h-[18px] w-5 object-contain" />
                ) : (
                  <span className="h-2.5 w-2.5" style={{ background: p.ink }} />
                )}
                {p.name}
              </Link>
            ))}
          </div>
          <Link href="/specialties" className={mobileLink}>
            Specialties
          </Link>
          <button
            type="button"
            aria-expanded={sub === "services"}
            onClick={() => setSub((v) => (v === "services" ? null : "services"))}
            className={`flex w-full items-center justify-between text-left ${mobileLink}`}
          >
            Services
            <Caret on={sub === "services"} />
          </button>
          <div className={`border-b pb-2 ${isAquila ? "border-dashed border-form" : "border-an-line"} ${sub === "services" ? "" : "hidden"}`}>
            {NAV_SERVICE_GROUPS.map((g) => (
              <div key={g.title}>
                <div className={t.mobileCaption}>{g.title}</div>
                {g.items.map((sv) => (
                  <a key={sv.name} href={sv.href} onClick={() => setMobile(false)} className={`flex items-center gap-3 py-2.5 text-[16px] font-semibold ${isAquila ? "text-ink" : "text-an-navy"}`}>
                    <NavIcon name={sv.icon} className={iconInk} />
                    {sv.name}
                  </a>
                ))}
              </div>
            ))}
          </div>
          <button
            type="button"
            aria-expanded={sub === "tech"}
            onClick={() => setSub((v) => (v === "tech" ? null : "tech"))}
            className={`flex w-full items-center justify-between text-left ${mobileLink}`}
          >
            Technologies
            <Caret on={sub === "tech"} />
          </button>
          <div className={`border-b pb-2 ${isAquila ? "border-dashed border-form" : "border-an-line"} ${sub === "tech" ? "" : "hidden"}`}>
            {NAV_TECH.map((tc) => (
              <a key={tc.name} href={tc.href} onClick={() => setMobile(false)} className="flex gap-3 py-2.5">
                <NavIcon name={tc.icon} className={`mt-0.5 ${iconInk}`} />
                <span>
                  <span className={`block text-[16px] font-semibold ${isAquila ? "text-ink" : "text-an-navy"}`}>{tc.name}</span>
                  <span className={`mt-0.5 block text-[13px] ${isAquila ? "text-muted" : "text-an-slate"}`}>{tc.tag}</span>
                </span>
              </a>
            ))}
          </div>
          <Link href="/integrations" className={mobileLink}>
            Integrations
          </Link>
          <Link href="/channel-partners" className={mobileLink}>
            Channel Partners
          </Link>
          <Link href="/about" className={mobileLink}>
            About Us
          </Link>
          <Link href="/contact" className={mobileLink}>
            Contact Us
          </Link>
          <Link href="/contact" className={t.mobileCta}>
            Request Demo
          </Link>
        </nav>
      )}
    </header>
  );
}
