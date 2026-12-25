import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import { Box, Check, Heading, Part, Ruled } from "@/components/form";
import { CONTACT } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: "About AlphaNets Solutions – HASH LLC | Software Company",
  description:
    "Meet AlphaNets Solutions – HASH LLC: a US-registered software and healthcare technology company, 11+ years of experience, and the team behind Aquila EHR/PMS.",
  path: "/about",
});

const EXPERTISE = [
  "Healthcare Software & EHR/PM Solutions",
  "EHR/PM Deployment, Customization & Re-branding",
  "Cloud & DevOps Services",
  "API & System Integration",
  "AI & Workflow Automation",
  "UI/UX Design & Product Modernization",
  "Branding & Logo Design",
  "Software Support & Maintenance",
  "End-to-End Revenue Cycle Management (RCM)",
];

const WHY = [
  {
    t: "Experienced Team",
    d: "Our team of skilled professionals brings years of industry experience, ensuring that you receive the best solutions tailored to your needs.",
  },
  {
    t: "Customer-Centric Approach",
    d: "We prioritize your satisfaction and work closely with you throughout the development process, ensuring your vision is realized.",
  },
  {
    t: "Cutting-Edge Technology",
    d: "We stay updated with the latest technologies and trends to provide you with modern, efficient solutions.",
  },
];

/** Team categories, in the order shown on the page (after Board & Executive Leadership). */
const GROUPS = [
  "Technology & Engineering",
  "Product",
  "Operations",
  "Finance & Investment",
  "Legal & Human Resources",
  "Sales & Marketing",
] as const;
type Group = (typeof GROUPS)[number];

/**
 * Order within each group follows the list below. Set hidden to true to hide a member without deleting them.
 * Set tbd to true to show "TBD" instead of the member's name and photo (role and bio stay); remove it to unhide.
 */
const TEAM: {
  i: string;
  name: string;
  role: string;
  group: Group;
  hidden?: boolean;
  tbd?: boolean;
  bio?: (string | string[])[];
  photo?: string;
}[] = [
  {
    i: "RB",
    name: "Raeesa Babar",
    group: "Operations",
    role: "Chief Operating Officer",
    photo: "/team/raeesa-babar.jpg",
    bio: [
      "Raeesa Babar is an accomplished healthcare operations and Revenue Cycle Management (RCM) professional with a career spanning over two decades in the healthcare industry. She brings extensive expertise in medical billing, operational management, revenue optimization, medical coding oversight, provider credentialing, and client relationship management.",
      "Throughout her professional journey, she has held key leadership and operational roles at renowned healthcare organizations, including DocsMedicalBilling, Physicians Revenue Group, BellMedEX, iMark Consulting, and Medical Transcription and Billing Corporation (MTBC).",
      "Her expertise encompasses end-to-end revenue cycle management, insurance verification, payment posting, accounts receivable management, denial and rejection management, financial analysis, regulatory compliance, and operational excellence. She also possesses specialized experience in Personal Injury Protection (PIP), Workers’ Compensation (WC), litigation, and arbitration-related billing matters.",
      "With hands-on experience across leading healthcare technology platforms, including Epic, AdvancedMD, eClinicalWorks, Athenahealth, Kareo, and Practice Fusion, she combines operational expertise with a strong understanding of healthcare technology.",
      "Holding a Master’s degree in English Literature from the University of the Punjab, Raeesa brings exceptional communication, strategic leadership, and organizational management skills. Her professional approach is focused on empowering healthcare providers, improving financial performance, building high-performing teams, and delivering sustainable operational excellence.",
    ],
  },
  {
    i: "AS",
    name: "Abdullah Sher",
    group: "Finance & Investment",
    role: "Chief Financial Officer",
    photo: "/team/abdullah-sher.jpg",
    bio: [
      "US tax specialist and IRS Enrolled Agent with 8+ years across Big Four and boutique practice, currently a Senior Tax Advisor at EY London. Focused on US–UK cross-border compliance and advisory: federal and multi-state returns for corporations, partnerships, S-corps and trusts, alongside the full international reporting suite (5471/5472, 8865, 8858, 8621, FBAR/FATCA) and treaty analysis. Combines technical depth with hands-on accounting delivery — US GAAP reporting, entity structuring, and IRS controversy — for clients in real estate, healthcare and digital services.",
    ],
  },
  {
    i: "AS",
    name: "Asadullah Sher",
    group: "Finance & Investment",
    role: "Chief Investment Officer",
    photo: "/team/asadullah-sher.jpg",
    bio: [
      "Asad brings over six years of capital markets and investment banking experience to the role. He currently leads Capital Markets product strategy at Jazz, Pakistan's largest digital payments provider, where he owns the roadmap for its suite of digital investment products. Before moving into fintech, he spent his career in corporate and investment banking and debt capital markets at HBL, UBL, Meezan Bank, and Askari Bank, advising and structuring across sectors including energy, power, telecom, cement, and fertilizer. That blend of traditional banking rigor and frontier digital-assets work is what he brings to the investment function here.",
      "He holds the CFA Level II designation and an MS in Financial Management from LUMS, alongside certifications including FMVA, Moody's CICC, and EDHEC. He earned his bachelor's in Accounting and Finance from NUST Business School. Asad combines disciplined financial analysis with a sharp read on where markets and technology are converging; exactly the perspective needed to steer investment strategy for a company building something new.",
    ],
  },
  {
    i: "AJ",
    name: "Ahmed Jehanzaib",
    group: "Technology & Engineering",
    role: "Chief Technology Officer",
    bio: [
      "A highly skilled Senior Software Engineer with 13+ years of experience and extensive expertise in designing, developing, and delivering scalable, secure, and high-performance software solutions. His technical proficiency spans full-stack development, backend engineering, distributed systems, cloud infrastructure, and modern software architecture.",
      "With a strong understanding of the end-to-end software development lifecycle, he specializes in transforming complex business requirements into reliable, maintainable, and innovative technology solutions.",
      "His expertise includes leveraging AI-powered development tools to accelerate software engineering, optimize development workflows, and enhance productivity while maintaining high standards of code quality and system reliability.",
      "Core Technical Expertise",
      [
        "Frontend Development: React, React Native, TypeScript, JavaScript",
        "Backend Development: Node.js, ASP.NET, Java, Spring Boot, Express.js",
        "Database Technologies: PostgreSQL, DynamoDB, MongoDB, MySQL, Redis",
        "Cloud & Infrastructure: AWS, Azure, Digital Ocean and Docker",
        "Software Architecture: Microservices, Distributed Systems, Kafka",
        "AI-Native Engineering: AI-Assisted Development, OpenAI Codex, Claude",
        "Product Engineering: End-to-End Software Development, Technical Architecture, Performance Optimization",
      ],
      "Driven by innovation, technical excellence, and continuous learning, he is committed to building future-ready digital products that solve complex business challenges, enhance operational efficiency, and deliver sustainable business value.",
    ],
  },
  {
    i: "FA",
    name: "Faizan Ahmad",
    group: "Technology & Engineering",
    role: "Chief AI Officer",
    photo: "/team/faizan-ahmad.jpg",
    bio: [
      "A Senior Software Engineer and AI Engineering specialist with 9+ years of experience delivering scalable, production-grade solutions across the US, Europe, and South Africa. His expertise spans full-stack development, AI-powered applications, LLM integration, RAG, real-time data processing, and distributed system architecture. He specializes in TypeScript, Node.js, PostgreSQL, React, Next.js, Kafka, and Redis. As a technical leader at Aquila EHR/PM, he drives system architecture, engineering innovation, and the development of scalable, multi-tenant healthcare solutions for US medical practices. Passionate about AI innovation and engineering excellence, he focuses on building intelligent, secure, and high-performance software solutions that deliver measurable business value.",
    ],
  },
  {
    i: "BR",
    name: "Bilal Rashid",
    tbd: true,
    group: "Technology & Engineering",
    role: "Chief Innovation Officer",
    photo: "/team/bilal-rashid.jpg",
    bio: [
      "A Software Engineer with 8+ years of experience in React.js, Next.js, Vue.js, .NET Core, and Microsoft Power Platform. Specialized in full-stack development, EHR systems, SaaS applications, and enterprise solutions.",
    ],
  },
  {
    i: "UM",
    name: "Umer Masood",
    tbd: true,
    group: "Product",
    role: "Chief Product Officer",
    photo: "/team/umer-masood.jpg",
    bio: [
      "Meet our CPO, who owns the product vision with 12+ years of diversified product leadership across EHR/EMR, PMS, Provider Credentialing, AI, ERP, NEMT, and Fintech.",
      "He leads product strategy, design, and execution — building secure, connected, and intelligent platforms that simplify healthcare operations, streamline financial workflows, and deliver better experiences for providers, businesses, and patients.",
      "From clinical systems and AI-powered automation to payments and financial infrastructure, his focus is simple: build products that are scalable, compliant, and built to perform.",
    ],
  },
  {
    i: "MA",
    name: "Muhammad Asif",
    tbd: true,
    group: "Technology & Engineering",
    role: "Chief Information Officer",
    bio: ["Oversees IT infrastructure, cybersecurity, data protection and information security."],
  },
  {
    i: "UB",
    name: "Umer Bashir",
    tbd: true,
    group: "Technology & Engineering",
    role: "Senior Software Engineer",
    photo: "/team/umer-bashir.jpg",
    bio: [
      "A passionate Software Engineer and .NET Developer with over 4 years of experience in building modern, scalable software solutions. He specializes in .NET Core, C#, Web APIs, SQL Server, and healthcare technology, with strong expertise in backend development and system architecture. He brings technical knowledge, problem-solving skills, and a commitment to delivering reliable solutions that create real business value.",
    ],
  },
  {
    i: "UH",
    name: "Usama Hassan",
    tbd: true,
    group: "Technology & Engineering",
    role: "Full Stack Developer",
    photo: "/team/usama-hassan.jpg",
    bio: [
      "A Full Stack Developer based in Pakistan, specializing in the MERN stack — React, React Native, Node.js, Express, and MongoDB — with strong TypeScript and Redux Toolkit experience across web and mobile. Over the past 3+ years, he's shipped production applications spanning healthcare platforms, e-commerce portals, real estate listings, and business management systems, currently building healthcare products at BellMedex.",
      "He works end-to-end — from pixel-perfect UI and Micro Frontend architecture to REST API design, authentication, and backend logic — and is also familiar with Git, PHP, Python, and MySQL. He's actively expanding into AWS, Docker, GraphQL, and distributed system design, and uses AI-assisted tools like GitHub Copilot, ChatGPT, and Claude as part of his daily workflow.",
      "Outside of client and employer work, he's built and shipped several independent full-stack projects, including a luxury transportation booking platform, a real-time chat app, and a Firebase-authenticated real estate marketplace.",
    ],
  },
  {
    i: "JI",
    name: "Javed Iqbal",
    tbd: true,
    group: "Legal & Human Resources",
    role: "Chief Legal Officer",
    bio: ["Oversees contracts and agreements, legal risk, regulatory compliance (including HIPAA) and corporate legal matters."],
  },
  {
    i: "TBD",
    name: "TBD",
    group: "Legal & Human Resources",
    role: "Chief Human Resources Officer (CHRO)",
    bio: ["Oversees recruitment, HR policies, performance management and employee relations."],
  },
  {
    i: "TBD",
    name: "TBD",
    group: "Sales & Marketing",
    role: "Chief Marketing/Sales Officer (CMSO)",
    bio: ["Oversees marketing strategy, brand promotion, SEO, campaigns and lead generation."],
  },
  {
    i: "TBD",
    name: "TBD",
    group: "Sales & Marketing",
    role: "Chief Revenue Officer (CRO)",
    bio: ["Oversees the sales team, sales targets, customer acquisition, pricing and revenue growth."],
  },
];

const link = "underline underline-offset-4 decoration-form hover:text-form";

export default function AboutPage() {
  return (
    <main className="claim">
      <section className="px-gutter pt-6 pb-16 sm:pt-8">
        <div className="sheet lg:px-14">
          <Ruled className="border-t-2">
            <Box caption="About Us" className="bg-form-tint">
              <h1 className="m-0 mt-3 max-w-[14ch] text-[clamp(44px,6.6vw,100px)] leading-[.9] font-black tracking-[-.02em] text-ink uppercase stretch-display">
                Welcome to AlphaNet Solutions!
              </h1>
            </Box>
            <Box caption="Description">
              <p className="mt-3 mb-0 max-w-[72ch] text-[clamp(16px,1.4vw,19px)] leading-[1.7] text-graphite">
                AlphaNet Solutions is a software and healthcare technology company specializing in custom software
                development, EHR/PM solutions, Revenue Cycle Management (RCM), cloud and DevOps services, API
                integrations, AI automation, and product modernization. We help businesses build, deploy, customize,
                integrate, and scale secure digital solutions while providing ongoing technical support and maintenance.
              </p>
            </Box>
          </Ruled>
        </div>
      </section>

      <Part label="Expertise" className="pb-16">
        <Heading as="h2">Our expertise encompasses</Heading>
        <Ruled className="mt-6 sm:grid-cols-2 lg:grid-cols-3">
          {EXPERTISE.map((e) => (
            <div key={e} className="flex items-start gap-3 p-4">
              <Check on className="mt-1" />
              <span className="text-[16.5px] leading-[1.3] font-bold text-ink stretch-head">{e}</span>
            </div>
          ))}
        </Ruled>
      </Part>

      <Part label="Mission and vision" className="pb-16">
        <Ruled className="md:grid-cols-2">
          <Box caption="Our Mission" className="sm:!p-8">
            <p className="mt-3 mb-0 text-[clamp(18px,1.8vw,23px)] leading-[1.45] font-semibold text-ink stretch-head">
              Our mission is to empower businesses through technology. We strive to deliver high-quality solutions that
              not only meet your requirements but also exceed your expectations. We understand that each project is
              unique, and we approach every challenge with creativity, dedication, and a commitment to excellence.
            </p>
          </Box>
          <Box caption="Our Vision" className="sm:!p-8">
            <p className="mt-3 mb-0 text-[clamp(18px,1.8vw,23px)] leading-[1.45] font-semibold text-ink stretch-head">
              At AlphaNet Solutions, our vision is to be a trusted partner for businesses seeking innovative software
              solutions. We aim to foster long-lasting relationships built on transparency, collaboration, and mutual
              success.
            </p>
          </Box>
        </Ruled>
      </Part>

      <Part label="Why Choose Us?" className="pb-16">
        <Heading>Why Choose Us?</Heading>
        <Ruled className="mt-6 md:grid-cols-3">
          {WHY.map((w) => (
            <Box key={w.t}>
              <Heading as="h3">{w.t}</Heading>
              <p className="mt-3 mb-0 text-[15px] leading-[1.65] text-graphite">{w.d}</p>
            </Box>
          ))}
        </Ruled>
      </Part>

      <Part label="Our Team" className="pb-16">
        <Heading>Our Team</Heading>
        <h3 className="m-0 mt-8 text-[22px] font-extrabold text-ink stretch-head">Board &amp; Executive Leadership</h3>
        <Ruled className="mt-4 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <div className="p-4 sm:p-5">
            <div className="relative mt-3 aspect-square w-full max-w-[340px] overflow-hidden border-2 border-form bg-form-tint">
              <Image
                src="/team/haroon-sher.jpg"
                alt="Haroon Sher, Owner & CEO of AlphaNet Solutions"
                fill
                sizes="(min-width: 1024px) 340px, 90vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
          <Box caption="Owner & CEO">
            <h3 className="m-0 mt-3 text-[clamp(34px,4vw,56px)] leading-[.95] font-black text-ink uppercase stretch-display">Haroon Sher</h3>
            <p className="mt-5 mb-0 max-w-[66ch] text-[16px] leading-[1.7] text-graphite">
              Haroon Sher is the Owner and CEO of AlphaNets Solutions and the founder behind Aquila EHR/PM. With more
              than 11 years in software and IT, and over a decade of hands-on work in healthcare technology, he has
              built, implemented and certified Electronic Health Record (EHR) and Practice Management systems used by
              healthcare providers across the United States.
            </p>
            <p className="mt-4 mb-0 max-w-[66ch] text-[16px] leading-[1.7] text-graphite">
              Aquila EHR/PM is his visionary dream project: an AI-powered platform shaped by everything he learned in
              real clinics, billing teams and implementation rooms over those years, and now brought to life to make
              care documentation, practice management and revenue cycle simpler for every practice.
            </p>
            <p className="mt-4 mb-0 max-w-[66ch] text-[16px] leading-[1.7] text-graphite">
              Under his leadership, AlphaNets Solutions combines deep healthcare expertise with modern engineering to
              deliver innovative, reliable software for clients worldwide. His commitment to client success and
              excellence has made him a trusted technology partner for businesses and healthcare organizations alike.
            </p>
          </Box>
        </Ruled>
        {GROUPS.map((g) => {
          const members = TEAM.filter((m) => m.group === g && !m.hidden);
          if (!members.length) return null;
          return (
            <div key={g}>
              <h3 className="m-0 mt-10 text-[22px] font-extrabold text-ink stretch-head">{g}</h3>
              <Ruled
                className={`mt-4 ${members.length === 1 ? "" : members.length === 2 || members.length === 4 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"}`}
              >
                {members.map((m) => {
                  const name = m.tbd ? "TBD" : m.name;
                  const photo = m.tbd ? undefined : m.photo;
                  return (
            <div key={`${m.name}-${m.role}`} className="p-4 sm:p-5">
              <div className="flex items-center gap-4">
                {photo ? (
                  <span className="relative h-24 w-24 flex-none overflow-hidden border-2 border-form">
                    <Image src={photo} alt={name} fill sizes="96px" className="object-cover" />
                  </span>
                ) : (
                  <span className="grid h-14 w-14 flex-none place-items-center border-2 border-form font-mono text-[18px] font-semibold text-ink">{m.tbd ? "TBD" : m.i}</span>
                )}
                <div>
                  <div className="text-[20px] leading-tight font-extrabold text-ink stretch-head">{name}</div>
                  <div className="mt-1 font-mono text-[13px] text-muted">{m.role}</div>
                </div>
              </div>
              {m.bio?.map((para, idx) =>
                Array.isArray(para) ? (
                  <ul key={idx} className="mt-2 mb-0 list-disc space-y-1 pl-5 text-[14px] leading-[1.6] text-graphite">
                    {para.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                ) : (
                  <p key={idx} className="mt-3 mb-0 max-w-[80ch] text-[14px] leading-[1.65] text-graphite">
                    {para}
                  </p>
                ),
              )}
            </div>
                  );
                })}
              </Ruled>
            </div>
          );
        })}
      </Part>

      <Part label="Company Info">
        <Heading>AlphaNet Solutions – HASH LLC</Heading>
        <Ruled className="mt-6 lg:grid-cols-2">
          <Box caption="USA Address">
            <p className="mt-3 mb-0 text-[19px] leading-[1.35] font-bold text-ink stretch-head">{CONTACT.address}</p>
            <div className="mt-4 space-y-1 font-mono text-[14px] text-ink">
              <div>
                Contact #{" "}
                <a className={link} href="tel:+19148989007">
                  +19148989007
                </a>
              </div>
              <div>Fax # +19148989216</div>
            </div>
          </Box>
          <Box caption="Online">
            <div className="mt-3 space-y-1.5 font-mono text-[14px] leading-[1.6] text-ink">
              <div>
                Email: <a className={link} href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </div>
              <div>
                Website: <a className={link} href={CONTACT.website}>alphanetssolutions.com</a>
              </div>
              <div>
                LinkedIn: <a className={link} href={CONTACT.linkedin}>company/aplhanetsolutions</a>
              </div>
              <div>
                Instagram: <a className={link} href={CONTACT.instagram}>@alphanet_solutions</a>
              </div>
            </div>
          </Box>
        </Ruled>
      </Part>
    </main>
  );
}
