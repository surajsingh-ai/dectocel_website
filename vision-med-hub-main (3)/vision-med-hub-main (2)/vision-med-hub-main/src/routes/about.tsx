import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Section, Eyebrow, PageHero } from "@/components/site/shared";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About - Dectrocel" },
      {
        name: "description",
        content:
          "Dectrocel is on a mission to make accurate medical imaging diagnostics accessible everywhere.",
      },
      { property: "og:title", content: "About Dectrocel" },
      {
        property: "og:description",
        content: "Our mission: AI-powered diagnostics, accessible everywhere.",
      },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const tests = [
  {
    name: "Dr. Aarav Mehta",
    role: "Chief Radiologist, MedCore Hospital",
    quote:
      "Dectrocel cut our turnaround time in half while raising confidence in chest X-ray reads.",
    initials: "AM",
  },
  {
    name: "Dr. Sara Lin",
    role: "Director, BioScan Diagnostics",
    quote: "Seamless PACS integration and the most accurate nodule detection we've evaluated.",
    initials: "SL",
  },
  {
    name: "Rohan Verma",
    role: "COO, NovaCare Network",
    quote: "Scaling teleradiology across regions became viable thanks to Dectrocel's AI triage.",
    initials: "RV",
  },
];

const technicalTeam = [
  { initials: "SS", name: "Saumya Shukla", role: "CEO, Dectrocel" },
  { initials: "AS", name: "Dr. Ankit Shukla", role: "Technical Director, Dectrocel" },
  { initials: "NM", name: "Nikhil Mishra", role: "CTO, Dectrocel" },
];

const clinicalTeam = [
  { initials: "RG", name: "Dr. Randeep Guleria", role: "Ex. Director, AIIMS New Delhi" },
  {
    initials: "AN",
    name: "Dr. Alok Nath",
    role: "Professor & Head of Department, SGPGI Hospital, Lucknow",
  },
  { initials: "ZH", name: "Dr. Zia Hashim", role: "Professor, SGPGI Hospital, Lucknow" },
  { initials: "AK", name: "Dr. Ajmal Khan", role: "Professor, SGPGI Hospital, Lucknow" },
  {
    initials: "PA",
    name: "Dr. Prasanth Areekkara Poduvattil",
    role: "Assistant Professor, SGPGI Hospital, Lucknow",
  },
];

const implementationHighlights = [
  "Successfully implemented and operational under TB Mukt Bharat Abhiyan - National Tuberculosis Elimination Programme (NTEP).",
  "Routinely used for AI-assisted chest X-ray analysis supporting detection and assessment of 19 pulmonary conditions.",
  "Integrated into the diagnostic workflow with reported ease of use, processing efficiency, image interpretation, and report generation.",
  "Recognized as an effective clinical decision-support tool for active TB and potential latent TB identification.",
];

function CompanyBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#edfafa_0%,#fff8ed_45%,#f4fbff_100%)]" />
      <div className="absolute inset-0 bg-grid opacity-35 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_20%,rgba(34,211,238,0.16),transparent_30%),radial-gradient(circle_at_86%_22%,rgba(20,184,166,0.14),transparent_30%),radial-gradient(circle_at_50%_62%,rgba(59,130,246,0.10),transparent_34%),radial-gradient(circle_at_64%_8%,rgba(251,191,36,0.16),transparent_26%)]" />
    </div>
  );
}

function AboutPage() {
  return (
    <main className="relative isolate overflow-hidden bg-background text-foreground">
      <CompanyBackground />
      <PageHero
        eyebrow="Our Mission"
        title={
          <>
            Making <span className="text-gradient">accurate diagnostics</span> accessible everywhere
          </>
        }
        subtitle="Dectrocel was founded by clinicians and engineers to bring trustworthy medical AI into every imaging workflow - from leading academic hospitals to rural screening programs."
      />
      <Section className="relative z-10 !pt-4">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              title: "Clinician-led",
              desc: "Built with radiologists at every step - from dataset curation to UI design.",
            },
            {
              title: "Globally validated",
              desc: "Models tested across continents, ethnicities, scanner vendors, and care settings.",
            },
            {
              title: "Responsibly deployed",
              desc: "Transparent performance reports, continuous monitoring, and human-in-the-loop.",
            },
          ].map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border border-white/70 bg-white/72 p-8 shadow-[0_22px_70px_-44px_rgba(8,145,178,0.55)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-200/80 hover:shadow-[0_28px_80px_-42px_rgba(8,145,178,0.78)]"
            >
              <h3 className="text-xl font-semibold">{c.title}</h3>
              <p className="mt-3 text-muted-foreground">{c.desc}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section className="relative z-10 !pt-0">
        <div className="mb-12 text-center">
          <Eyebrow>Company</Eyebrow>
          <h2 className="mt-5 text-4xl font-bold md:text-5xl">Our Technical Team</h2>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {technicalTeam.map((member) => (
            <TeamCard key={member.name} {...member} />
          ))}
        </div>
      </Section>
      <Section className="relative z-10 !pt-0">
        <div className="mb-12 text-center">
          <Eyebrow>Clinical leadership</Eyebrow>
          <h2 className="mt-5 text-4xl font-bold md:text-5xl">Our Clinical Team</h2>
          <p className="mx-auto mt-4 max-w-3xl text-muted-foreground">
            Clinical validation of Dectrocel is held in SGPGIMS Lucknow, with specialist guidance
            from experienced clinical leaders.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-4">
          {clinicalTeam.slice(0, 4).map((member) => (
            <TeamCard key={member.name} {...member} />
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-md">
          <TeamCard {...clinicalTeam[4]} />
        </div>
      </Section>
      <Section className="relative z-10">
        <div className="mb-14 max-w-2xl">
          <Eyebrow>Voices from the field</Eyebrow>
          <h2 className="mt-5 text-4xl font-bold md:text-5xl">
            Trusted by clinicians and operators
          </h2>
        </div>
        <div className="mb-8 overflow-hidden rounded-3xl border border-cyan-100/80 bg-white/78 p-7 shadow-[0_26px_85px_-48px_rgba(8,145,178,0.68)] backdrop-blur-2xl md:p-9">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <Eyebrow>Implementation Certificate</Eyebrow>
              <h3 className="mt-4 text-2xl font-bold md:text-3xl">
                Certified successful implementation in public health workflow
              </h3>
              <p className="mt-4 text-sm leading-7 text-muted-foreground md:text-base">
                The Office of the Chief Medical Officer, Bilaspur, District Bilaspur (HP) certified
                that DecXpert AI Software, developed by Dectrocel Healthcare and Research Pvt. Ltd.,
                has been successfully implemented and is currently operational.
              </p>
              <div className="mt-5 grid gap-3 text-sm text-foreground/80 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/70 bg-white/70 p-4">
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-glow">
                    Issued by
                  </div>
                  <div className="mt-2 font-semibold">Chief Medical Officer, Bilaspur</div>
                </div>
                <div className="rounded-2xl border border-white/70 bg-white/70 p-4">
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-glow">
                    Date
                  </div>
                  <div className="mt-2 font-semibold">24 Apr 2026</div>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-cyan-100/80 bg-cyan-50/55 p-5">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-glow">
                Certificate Highlights
              </div>
              <div className="mt-5 grid gap-3">
                {implementationHighlights.map((item) => (
                  <div
                    key={item}
                    className="flex gap-3 rounded-xl bg-white/72 p-4 text-sm leading-6"
                  >
                    <span className="mt-2 size-2 shrink-0 rounded-full bg-cyan-glow" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-sm leading-6 text-muted-foreground">
                Certificate reference: HFW-BLP/NTEP (DTC) 2025-7850.
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {tests.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl border border-white/70 bg-white/72 p-7 shadow-[0_22px_70px_-44px_rgba(8,145,178,0.55)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-200/80 hover:shadow-[0_28px_80px_-42px_rgba(8,145,178,0.78)]"
            >
              <div className="flex gap-1 text-cyan-glow">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <p className="mt-5 text-foreground/90">"{t.quote}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-blue-glow to-cyan-glow font-semibold text-background">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </main>
  );
}

function TeamCard({ initials, name, role }: { initials: string; name: string; role: string }) {
  return (
    <div className="relative mt-10 rounded-2xl border border-white/70 bg-white/74 px-6 pb-8 pt-16 text-center shadow-[0_24px_75px_-46px_rgba(8,145,178,0.58)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-200/80 hover:shadow-[0_30px_85px_-42px_rgba(8,145,178,0.82)]">
      <div className="absolute left-1/2 top-0 grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-blue-glow to-cyan-glow text-3xl font-bold text-white shadow-lg shadow-cyan-glow/20 ring-4 ring-cyan-glow/30">
        {initials}
      </div>
      <h3 className="text-xl font-bold">{name}</h3>
      <p className="mt-3 text-sm font-medium text-foreground/80 md:text-base">{role}</p>
    </div>
  );
}
