import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Box, Heading, Part, Ruled } from "@/components/form";
import { HHAEXCHANGE, INTEGRATIONS, type Integration } from "@/content/integrations";

export const metadata: Metadata = pageMeta({
  title: "Aquila EHR Integrations | Clearinghouse, eRx, eFax, AI, Payments",
  description:
    "Aquila EHR/PMS integrates with Office Ally, Waystar, Stedi and Apex EDI clearinghouses, MDToolbox EPCS e-prescribing, Humble Fax, Sully AI agents, Stripe payments and HHAeXchange.",
  path: "/integrations",
});

function Card({ item }: { item: Integration }) {
  return (
    <Box>
      <h3 className="m-0 text-[22px] leading-tight font-extrabold text-ink stretch-head">{item.name}</h3>
      <p className="mt-3 mb-0 text-[15px] leading-[1.65] text-graphite">{item.body}</p>
      {item.url && (
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block text-[14px] font-bold text-form underline-offset-4 hover:underline"
        >
          {item.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")} ↗
        </a>
      )}
    </Box>
  );
}

function HhaExchange() {
  const h = HHAEXCHANGE;
  return (
    <Part id={h.id} label={h.label} className="pb-16">
      <Heading as="h2">{h.title}</Heading>
      <p className="mt-2 mb-0 text-[18px] font-bold text-form stretch-head">{h.subtitle}</p>
      {h.intro.map((t) => (
        <p key={t} className="mt-3 mb-0 max-w-[72ch] text-[16px] leading-[1.7] text-graphite">
          {t}
        </p>
      ))}

      <h3 className="m-0 mt-8 text-[22px] font-extrabold text-ink stretch-head">Integration Capabilities</h3>
      <Ruled className="mt-4 sm:grid-cols-2 lg:grid-cols-4">
        {h.capabilities.map((c) => (
          <Box key={c.name}>
            <h4 className="m-0 text-[17px] leading-tight font-extrabold text-ink">{c.name}</h4>
            <p className="mt-2 mb-0 text-[14.5px] leading-[1.6] text-graphite">{c.body}</p>
          </Box>
        ))}
      </Ruled>

      <h3 className="m-0 mt-10 text-[22px] font-extrabold text-ink stretch-head">Connected Healthcare Workflow</h3>
      <div className="mt-4 flex flex-col items-stretch gap-3 md:flex-row md:items-center">
        {h.flow.map((f, i) => (
          <div key={f.name} className="contents">
            {i > 0 && (
              <span aria-hidden="true" className="self-center text-[22px] font-bold text-form md:px-1">
                <span className="md:hidden">↓</span>
                <span className="hidden md:inline">⇄</span>
              </span>
            )}
            <div className={`flex-1 border-2 px-5 py-4 text-center ${i === 1 ? "border-form bg-form-tint" : "border-form/40"}`}>
              <div className="text-[17px] font-extrabold text-ink">{f.name}</div>
              <div className="mt-1 text-[14px] text-graphite">{f.body}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {h.stakeholders.map((x) => (
          <span key={x} className="border border-form px-3 py-1.5 text-[14px] font-semibold text-form">
            {x}
          </span>
        ))}
      </div>

      <h3 className="m-0 mt-10 text-[22px] font-extrabold text-ink stretch-head">Transforming Healthcare Through Interoperability</h3>
      <ul className="mt-4 mb-0 grid list-disc gap-x-8 gap-y-2 pl-5 text-[15px] leading-[1.6] text-graphite sm:grid-cols-2">
        {h.benefits.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>

      <Ruled className="mt-10 border-t-2">
        <Box caption={h.closingKicker} className="bg-form-tint">
          <h3 className="m-0 mt-2 text-[26px] font-black text-ink stretch-head">{h.closingTitle}</h3>
          <p className="mt-3 mb-0 max-w-[72ch] text-[16px] leading-[1.7] text-graphite">{h.closing}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 border-2 border-form px-3 py-1.5 text-[14px] font-bold text-ink">
              <span aria-hidden="true" className="inline-block h-2.5 w-2.5 animate-pulse rounded-full bg-amber-500" />
              HHAeXchange — Integration Status: {h.status}
            </span>
            <a
              href={h.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14px] font-bold text-form underline-offset-4 hover:underline"
            >
              hhaexchange.com ↗
            </a>
          </div>
        </Box>
      </Ruled>
    </Part>
  );
}

export default function IntegrationsPage() {
  return (
    <main className="claim">
      <section className="px-gutter pt-6 pb-16 sm:pt-8">
        <div className="sheet lg:px-14">
          <Ruled className="border-t-2">
            <Box caption="Integrations" className="bg-form-tint">
              <h1 className="m-0 mt-3 max-w-[16ch] text-[clamp(44px,6.6vw,100px)] leading-[.9] font-black tracking-[-.02em] text-ink uppercase stretch-display">
                Integrations
              </h1>
            </Box>
          </Ruled>
        </div>
      </section>

      {INTEGRATIONS.map((g) => (
        <Part key={g.id} id={g.id} label={g.title} className="pb-16">
          <Heading as="h2">{g.title}</Heading>
          <p className="mt-3 mb-0 max-w-[72ch] text-[16px] leading-[1.7] text-graphite">{g.intro}</p>
          <Ruled className={`mt-6 ${g.items.length > 1 ? "md:grid-cols-2" : ""}`}>
            {g.items.map((item) => (
              <Card key={item.name} item={item} />
            ))}
          </Ruled>
          {g.agents && (
            <Ruled className="!border-t-0 md:grid-cols-2 lg:grid-cols-3">
              {g.agents.map((a) => (
                <Card key={a.name} item={a} />
              ))}
            </Ruled>
          )}
        </Part>
      ))}

      <HhaExchange />
    </main>
  );
}
