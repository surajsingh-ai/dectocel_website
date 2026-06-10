import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpenCheck,
  Building2,
  CheckCircle2,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import { Eyebrow, Section } from "@/components/site/shared";

const publicationUrl = "https://www.nature.com/articles/s41598-024-71346-x";

export const Route = createFileRoute("/evidence")({
  head: () => ({
    meta: [
      { title: "Evidence - Clinical Validation & Regulatory Standards | DecXpert" },
      {
        name: "description",
        content:
          "Scientific validation, healthcare compliance, data privacy, and research credibility behind DecXpert AI solutions.",
      },
      { property: "og:title", content: "Evidence - DecXpert" },
      {
        property: "og:description",
        content: "Clinical evidence, regulatory standards, and research credibility.",
      },
    ],
    links: [{ rel: "canonical", href: "/evidence" }],
  }),
  component: EvidencePage,
});

const evidenceItems = [
  {
    label: "CDSCO",
    title: "CDSCO Aligned",
    description:
      "Designed in accordance with healthcare technology and medical device regulatory requirements in India.",
    icon: Building2,
    logo: "CDSCO",
  },
  {
    label: "HIPAA",
    title: "HIPAA Compliant",
    description:
      "Built with secure healthcare data handling practices to support patient privacy and information security.",
    icon: ShieldCheck,
    logo: "HIPAA",
  },
  {
    label: "Academic Research",
    title: "Research Driven",
    description:
      "Developed using evidence-based AI methodologies, machine learning research, and clinical validation studies.",
    icon: GraduationCap,
    logo: "Research",
  },
  {
    label: "Nature Scientific Reports",
    title: "Published Research",
    description:
      "Research associated with DecXpert's AI and healthcare innovations has been published in Nature Scientific Reports.",
    icon: BookOpenCheck,
    logo: "Scientific Reports",
    href: publicationUrl,
  },
];

const stats = [
  "Research-Based AI Models",
  "Privacy & Security Focused",
  "Clinical Workflow Ready",
  "Enterprise Deployment Support",
];

function EvidenceSectionDecor() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden>
      <div className="absolute -left-32 top-12 size-[28rem] rounded-full bg-cyan-200/25 blur-3xl" />
      <div className="absolute -right-28 top-28 size-[30rem] rounded-full bg-teal-200/22 blur-3xl" />
      <div className="absolute left-[44%] top-20 size-[22rem] rounded-full bg-amber-100/28 blur-3xl" />
    </div>
  );
}

function EvidencePage() {
  return (
    <main className="bg-background text-foreground">
      <Section className="isolate min-h-screen overflow-hidden bg-[linear-gradient(135deg,#edfafa_0%,#fff8ed_48%,#f4fbff_100%)] pb-24 pt-40 md:pt-48">
        <div className="pointer-events-none absolute inset-0 z-0 bg-grid opacity-35 [mask-image:radial-gradient(ellipse_at_center,black,transparent_76%)]" />
        <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_18%_18%,rgba(34,211,238,0.15),transparent_32%),radial-gradient(circle_at_82%_18%,rgba(16,185,129,0.12),transparent_30%),radial-gradient(circle_at_50%_88%,rgba(59,130,246,0.10),transparent_34%),radial-gradient(circle_at_62%_5%,rgba(251,191,36,0.16),transparent_26%)]" />
        <EvidenceSectionDecor />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto max-w-4xl text-center"
        >
          <Eyebrow>Evidence</Eyebrow>
          <h1 className="mt-6 font-display text-4xl font-bold leading-tight md:text-6xl">
            Built on Clinical Evidence and Regulatory Standards
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">
            DecXpert AI solutions are developed with a strong focus on scientific research,
            regulatory compliance, data privacy, and clinical validation.
          </p>
        </motion.div>

        <div className="relative z-10 mt-16 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {evidenceItems.map((item, index) => (
            <EvidenceCard key={item.title} item={item} index={index} />
          ))}
        </div>

        <div className="relative z-10 mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.05, duration: 0.45 }}
              className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/75 px-5 py-4 text-sm font-semibold text-slate-800 shadow-[0_18px_60px_-44px_rgba(8,145,178,0.55)] backdrop-blur-xl"
            >
              <CheckCircle2 className="size-5 shrink-0 text-cyan-700" />
              {stat}
            </motion.div>
          ))}
        </div>
      </Section>
    </main>
  );
}

function EvidenceCard({ item, index }: { item: (typeof evidenceItems)[number]; index: number }) {
  const Icon = item.icon;
  const content = (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, scale: 1.012 }}
      className="group relative flex h-full min-h-[24rem] flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white/75 p-6 shadow-[0_24px_80px_-52px_rgba(8,145,178,0.55)] backdrop-blur-2xl transition-colors duration-500 hover:border-cyan-300/70 hover:bg-white/90"
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.80),rgba(255,255,255,0.46)),radial-gradient(circle_at_72%_0%,rgba(34,211,238,0.12),transparent_36%)]" />
      <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex h-28 items-center justify-center rounded-xl border border-white/80 bg-white/70 text-slate-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] transition-colors duration-500 group-hover:text-cyan-800">
        <Icon className="absolute left-4 top-4 size-5 text-cyan-700/70 transition-colors duration-500 group-hover:text-cyan-800" />
        <div className="text-center">
          <div className="font-display text-2xl font-bold tracking-wide grayscale transition-all duration-500 group-hover:grayscale-0">
            {item.logo}
          </div>
          <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500 transition-colors duration-500 group-hover:text-cyan-700">
            {item.label}
          </div>
        </div>
      </div>

      <div className="relative mt-6 flex flex-1 flex-col">
        <h2 className="text-xl font-semibold text-foreground">{item.title}</h2>
        <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{item.description}</p>
        {item.href && (
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-700">
            Read Publication
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        )}
      </div>
    </motion.article>
  );

  if (!item.href) return content;

  return (
    <a href={item.href} target="_blank" rel="noreferrer" className="block h-full">
      {content}
    </a>
  );
}
