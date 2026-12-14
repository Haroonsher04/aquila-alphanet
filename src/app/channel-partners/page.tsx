import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import { Box, Part, Ruled } from "@/components/form";
import { PARTNERS } from "@/content/partners";

export const metadata: Metadata = pageMeta({
  title: "Channel Partners | Aquila EHR/PMS by AlphaNets Solutions",
  description:
    "Our channel partners help US medical practices adopt Aquila EHR/PMS, the AI-powered EHR and practice management platform. Meet Evolution Medical and partner with us.",
  path: "/channel-partners",
});

export default function ChannelPartnersPage() {
  return (
    <main className="claim">
      <section className="px-gutter pt-6 pb-16 sm:pt-8">
        <div className="sheet lg:px-14">
          <Ruled className="border-t-2">
            <Box caption="Channel Partners" className="bg-form-tint">
              <h1 className="m-0 mt-3 max-w-[16ch] text-[clamp(44px,6.6vw,100px)] leading-[.9] font-black tracking-[-.02em] text-ink uppercase stretch-display">
                Channel Partners
              </h1>
            </Box>
          </Ruled>
        </div>
      </section>

      <Part label="Our Partners" className="pb-16">
        {PARTNERS.map((p, i) => (
          <Ruled key={p.name} className={`lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] ${i > 0 ? "!border-t-0" : ""}`}>
            <div className="p-4 sm:p-5">
              {p.photo && (
                <div className="relative mt-3 aspect-square w-full max-w-[340px] overflow-hidden border-2 border-form bg-form-tint">
                  <Image src={p.photo} alt={p.name} fill sizes="(min-width: 1024px) 340px, 90vw" className="object-cover" />
                </div>
              )}
            </div>
            <Box caption={p.role}>
              <h2 className="m-0 mt-3 text-[clamp(34px,4vw,56px)] leading-[.95] font-black text-ink uppercase stretch-display">{p.name}</h2>
              {(p.title || p.company) && (
                <p className="mt-3 mb-0 text-[17px] font-bold text-form stretch-head">
                  {[p.title, p.company].filter(Boolean).join(" · ")}
                </p>
              )}
              {p.bio.map((para, j) => (
                <p key={j} className={`${j === 0 ? "mt-5" : "mt-4"} mb-0 max-w-[66ch] text-[16px] leading-[1.7] text-graphite`}>
                  {para}
                </p>
              ))}
            </Box>
          </Ruled>
        ))}
      </Part>
    </main>
  );
}
