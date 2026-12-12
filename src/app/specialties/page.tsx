import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Box, Heading, Part, Ruled } from "@/components/form";
import Link from "next/link";
import { SPECIALTIES, specialtyHref } from "@/content/specialties";

export const metadata: Metadata = pageMeta({
  title: "Specialty EHR & Billing Software for US Practices | Aquila EHR",
  description:
    "Aquila EHR/PMS for wound care, behavioral health, urgent care, family and internal medicine, podiatry, psychiatry, neurology, pain management and dermatology practices.",
  path: "/specialties",
});

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 mb-0 list-disc space-y-2 pl-5 text-[15px] leading-[1.6] text-graphite">
      {items.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  );
}

export default function SpecialtiesPage() {
  return (
    <main className="claim">
      <section className="px-gutter pt-6 pb-16 sm:pt-8">
        <div className="sheet lg:px-14">
          <Ruled className="border-t-2">
            <Box caption="Specialties" className="bg-form-tint">
              <h1 className="m-0 mt-3 max-w-[16ch] text-[clamp(44px,6.6vw,100px)] leading-[.9] font-black tracking-[-.02em] text-ink uppercase stretch-display">
                Specialties
              </h1>
            </Box>
            <Box caption="EHR and Billing">
              <p className="mt-3 mb-0 max-w-[72ch] text-[clamp(16px,1.4vw,19px)] leading-[1.7] text-graphite">
                Every specialty documents and bills differently. Aquila EHR/PM is set up for each specialty&apos;s
                clinical workflows, coding rules and payer requirements, so providers chart faster and claims get paid
                the first time.
              </p>
            </Box>
          </Ruled>
          <nav aria-label="Specialties" className="mt-6 flex flex-wrap gap-2">
            {SPECIALTIES.map((s) => (
              <Link key={s.id} href={specialtyHref(s)} className="border border-form px-3 py-1.5 text-[14px] font-semibold text-form hover:bg-form-tint">
                {s.name}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {SPECIALTIES.map((s) => (
        <Part key={s.id} id={s.id} label={s.name} className="pb-16">
          <Heading as="h2">
            <Link href={specialtyHref(s)} className="hover:underline underline-offset-4">
              {s.name}
            </Link>
          </Heading>
          <p className="mt-3 mb-0 max-w-[72ch] text-[16px] leading-[1.7] text-graphite">{s.intro}</p>
          <Ruled className="mt-6 md:grid-cols-2">
            <Box caption="EHR">
              <List items={s.ehr} />
            </Box>
            <Box caption="Billing">
              <List items={s.billing} />
            </Box>
          </Ruled>
        </Part>
      ))}
    </main>
  );
}
