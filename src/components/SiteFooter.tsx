"use client";

import Image from "next/image";
import Link from "next/link";
import { PRODUCTS, PRODUCT_LINKS } from "@/content/products";
import { CONTACT, FOOTER_SERVICES, USEFUL_LINKS } from "@/content/site";
import { usePathname } from "next/navigation";
import { useMountainTime } from "@/lib/useMountainTime";
import { Wrap } from "./an";
import { Box, Ruled, Typed } from "./form";

const link = "text-ink underline-offset-4 hover:text-form hover:underline";
const social =
  "grid h-10 w-10 place-items-center border border-form text-ink hover:bg-form-tint focus-visible:outline-2";

/** Aquila EHR/PMS keeps the claim-form footer; every other page uses the AlphaNet footer. */
export function SiteFooter() {
  const pathname = usePathname();
  return pathname.startsWith("/products/aquila-ehr") ? <ClaimFooter /> : <AlphaNetFooter />;
}

const anLink = "text-an-slate hover:text-an-blue";
const anSocial =
  "grid h-10 w-10 place-items-center rounded-[10px] border border-an-line bg-an-surface text-an-navy shadow-[0_4px_0_var(--color-an-ledge)] hover:text-an-blue";

function AlphaNetFooter() {
  const mtTime = useMountainTime();
  return (
    <footer className="border-t border-an-line bg-an-ice">
      <Wrap className="grid gap-10 pt-16 pb-10 md:grid-cols-2 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,3fr)_minmax(0,3fr)]">
        <div className="flex flex-col gap-4">
          <div className="font-display text-[15px] font-bold text-an-navy">AlphaNet Solutions – HASH LLC</div>
          <p className="m-0 text-[14.5px] leading-[1.65] text-an-slate">
            AlphaNet Solutions is a software and healthcare technology company specializing in custom software
            development, EHR/PM solutions, Revenue Cycle Management (RCM), cloud and DevOps services, API integrations,
            AI automation, and product modernization. We help businesses build, deploy, customize, integrate, and scale
            secure digital solutions while providing ongoing technical support and maintenance.
          </p>
          <Image
            src="/brand/alphanet-logo.png"
            alt="AlphaNet Solutions – HASH LLC: Ideas, Technology, Impact"
            width={900}
            height={729}
            className="h-auto w-[170px] rounded-[14px] bg-white/95 p-3"
          />
        </div>
        <div className="flex flex-col gap-2 text-[14.5px]">
          <div className="font-display text-[15px] font-bold text-an-navy">Contact</div>
          <div className="flex items-center gap-2 text-an-slate">
            <span className="h-2 w-2 rounded-full bg-an-cyan" aria-hidden="true" />
            Kalispell, MT · {mtTime || "—"} local
          </div>
          <div className="leading-[1.6] text-an-slate">Address: {CONTACT.address}</div>
          <div className="text-an-slate">
            Email:{" "}
            <a className="font-medium text-an-blue hover:underline" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
          </div>
          <div className="text-an-slate">
            Phone:{" "}
            <a className="font-medium text-an-blue hover:underline" href={CONTACT.phoneHref}>
              {CONTACT.phone}
            </a>{" "}
            · Fax: {CONTACT.fax}
          </div>
          <div className="mt-6 font-display text-[15px] font-bold text-an-navy">Our Services</div>
          {FOOTER_SERVICES.map((g) => (
            <div key={g.title} className="flex flex-col gap-2">
              <div className="mt-2 text-[12px] font-bold tracking-[.14em] text-an-blue uppercase">{g.title}</div>
              {g.links.map((l) => (
                <Link key={l.label} href={l.href} className={anLink}>
                  {l.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2 text-[14.5px]">
          <div className="font-display text-[15px] font-bold text-an-navy">Our Product</div>
          {PRODUCT_LINKS.map((l) => (
            <Link key={l.key} href={l.href} className={anLink}>
              {PRODUCTS[l.key].name}
            </Link>
          ))}
        </div>
        <div className="flex flex-col gap-2 text-[14.5px]">
          <div className="font-display text-[15px] font-bold text-an-navy">Useful Links</div>
          {USEFUL_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={anLink}>
              {l.label}
            </Link>
          ))}
          <div className="mt-4 flex gap-2">
            <a href={CONTACT.linkedin} aria-label="LinkedIn" className={`${anSocial} text-[14px] font-bold`}>
              in
            </a>
            <a href={CONTACT.instagram} aria-label="Instagram" className={anSocial}>
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="1.5" y="1.5" width="13" height="13" rx="3.5" />
                <circle cx="8" cy="8" r="3" />
              </svg>
            </a>
            <a href={CONTACT.website} aria-label="Website" className={anSocial}>
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="8" cy="8" r="6.5" />
                <path d="M1.5 8h13M8 1.5c2 2 2 11 0 13M8 1.5c-2 2-2 11 0 13" />
              </svg>
            </a>
          </div>
        </div>
      </Wrap>
      <Wrap className="flex flex-wrap justify-between gap-2 border-t border-an-line py-6 text-[13px] text-an-slate">
        <span>Alphanets Solutions 2014 – 2026 · Copyright Alphanets Solutions. All Rights Reserved.</span>
        <span>Created by Fourasol</span>
      </Wrap>
    </footer>
  );
}

function ClaimFooter() {
  const mtTime = useMountainTime();

  return (
    <footer className="claim mt-24 border-t-2 border-form bg-paper px-gutter pt-10 pb-8">
      <div className="sheet lg:px-14">
        <Ruled className="lg:grid-cols-12">
          <Box caption="AlphaNet Solutions – HASH LLC" className="lg:col-span-7">
            <div className="mt-4 flex flex-col-reverse gap-5 sm:flex-row sm:items-center sm:gap-8">
              <p className="m-0 min-w-0 flex-1 text-[15px] leading-[1.65] text-graphite">
                AlphaNet Solutions is a software and healthcare technology company specializing in custom software
                development, EHR/PM solutions, Revenue Cycle Management (RCM), cloud and DevOps services, API integrations,
                AI automation, and product modernization. We help businesses build, deploy, customize, integrate, and scale
                secure digital solutions while providing ongoing technical support and maintenance.
              </p>
              <Image
                src="/brand/alphanet-logo.png"
                alt="AlphaNet Solutions – HASH LLC: Ideas, Technology, Impact"
                width={900}
                height={729}
                className="h-auto w-[160px] flex-none"
              />
            </div>
          </Box>
          <Box caption="Billing provider info & ph #" className="lg:col-span-5">
            <div className="mt-3 flex items-center gap-2 text-[14px] text-graphite">
              <span className="h-2 w-2 bg-paid" aria-hidden="true" />
              Kalispell, MT · <Typed className="text-[14px]">{mtTime || "—"}</Typed> local
            </div>
            <div className="mt-3 space-y-1 font-mono text-[13.5px] leading-[1.6] text-ink">
              <div>Address: {CONTACT.address}</div>
              <div>
                Email:{" "}
                <a className={link} href={`mailto:${CONTACT.email}`}>
                  {CONTACT.email}
                </a>
              </div>
              <div>
                Phone:{" "}
                <a className={link} href={CONTACT.phoneHref}>
                  {CONTACT.phone}
                </a>{" "}
                · Fax: {CONTACT.fax}
              </div>
            </div>
          </Box>

          <Box caption="Our Services" className="lg:col-span-5">
            <div className="mt-3 grid gap-x-6 gap-y-4 text-[14.5px] sm:grid-cols-2">
              {FOOTER_SERVICES.map((g) => (
                <div key={g.title} className="flex flex-col gap-2">
                  <div className="caption">{g.title}</div>
                  {g.links.map((l) => (
                    <Link key={l.label} href={l.href} className={link}>
                      {l.label}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </Box>
          <Box caption="Our Product" className="lg:col-span-4">
            <div className="mt-3 flex flex-col gap-2 text-[14.5px]">
              {PRODUCT_LINKS.map((l) => (
                <Link key={l.key} href={l.href} className={link}>
                  {PRODUCTS[l.key].name}
                </Link>
              ))}
            </div>
          </Box>
          <Box caption="Useful Links" className="lg:col-span-3">
            <div className="mt-3 flex flex-col gap-2 text-[14.5px]">
              {USEFUL_LINKS.map((l) => (
                <Link key={l.href} href={l.href} className={link}>
                  {l.label}
                </Link>
              ))}
            </div>
            <div className="mt-5 flex gap-2">
              <a href={CONTACT.linkedin} aria-label="LinkedIn" className={`${social} text-[14px] font-bold`}>
                in
              </a>
              <a href={CONTACT.instagram} aria-label="Instagram" className={social}>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="1.5" y="1.5" width="13" height="13" rx="3.5" />
                  <circle cx="8" cy="8" r="3" />
                </svg>
              </a>
              <a href={CONTACT.website} aria-label="Website" className={social}>
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="8" cy="8" r="6.5" />
                  <path d="M1.5 8h13M8 1.5c2 2 2 11 0 13M8 1.5c-2 2-2 11 0 13" />
                </svg>
              </a>
            </div>
          </Box>
        </Ruled>
        <div className="caption mt-2 flex flex-wrap justify-between gap-2 text-[12px]">
          <span>Alphanets Solutions 2014 – 2026 · Copyright Alphanets Solutions. All Rights Reserved.</span>
          <span>Created by Fourasol</span>
        </div>
      </div>
    </footer>
  );
}
