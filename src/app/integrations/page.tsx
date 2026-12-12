import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Box, Heading, Part, Ruled } from "@/components/form";
import { INTEGRATIONS, type Integration } from "@/content/integrations";

export const metadata: Metadata = pageMeta({
  title: "Aquila EHR Integrations | Clearinghouse, eRx, eFax, AI, Payments",
  description:
    "Aquila EHR/PMS integrates with Office Ally, Waystar, Stedi and Apex EDI clearinghouses, MDToolbox EPCS e-prescribing, Humble Fax, Sully AI agents and Stripe payments.",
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
    </main>
  );
}
