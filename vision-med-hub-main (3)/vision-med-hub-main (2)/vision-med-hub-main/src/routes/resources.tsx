import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { FileText, Video, Newspaper, GraduationCap, ArrowRight } from "lucide-react";
import { Section, PageHero, Eyebrow } from "@/components/site/shared";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Resources - Guides, Whitepapers & Webinars | Dectrocel" },
      {
        name: "description",
        content:
          "Whitepapers, customer stories, webinars, and clinical guides on deploying medical imaging AI in real-world workflows.",
      },
      { property: "og:title", content: "Dectrocel Resources" },
      { property: "og:description", content: "Guides and research for healthcare AI adoption." },
    ],
    links: [{ rel: "canonical", href: "/resources" }],
  }),
  component: ResourcesPage,
});

const categories = [
  {
    icon: FileText,
    title: "Whitepapers",
    desc: "Deep dives into AI model design, validation methodology, and deployment.",
  },
  {
    icon: Newspaper,
    title: "Customer Stories",
    desc: "How hospitals and diagnostic networks operationalize Dectrocel at scale.",
  },
  {
    icon: Video,
    title: "Webinars",
    desc: "On-demand sessions with radiologists, CIOs, and our clinical team.",
  },
  {
    icon: GraduationCap,
    title: "Clinical Guides",
    desc: "Playbooks for integrating AI triage into chest, CT, and MSK workflows.",
  },
];

const articles = [
  {
    tag: "Whitepaper",
    title: "Designing AI triage for high-volume chest imaging",
    read: "12 min read",
  },
  {
    tag: "Case Study",
    title: "Reducing report turnaround by 38% at a tertiary hospital",
    read: "8 min read",
  },
  {
    tag: "Webinar",
    title: "From PACS to AI: a teleradiology integration blueprint",
    read: "45 min",
  },
  {
    tag: "Guide",
    title: "Validating medical AI across vendors and demographics",
    read: "10 min read",
  },
  {
    tag: "Research",
    title: "Detecting subtle pneumothorax: a multi-site study",
    read: "Journal article",
  },
  {
    tag: "Case Study",
    title: "National TB screening with AI-assisted radiography",
    read: "9 min read",
  },
];

function ResourcesBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#edfafa_0%,#fff8ed_48%,#f4fbff_100%)]" />
      <div className="absolute inset-0 bg-grid opacity-35 [mask-image:radial-gradient(ellipse_at_center,black,transparent_76%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(34,211,238,0.15),transparent_32%),radial-gradient(circle_at_82%_18%,rgba(16,185,129,0.12),transparent_30%),radial-gradient(circle_at_50%_88%,rgba(59,130,246,0.10),transparent_34%),radial-gradient(circle_at_62%_5%,rgba(251,191,36,0.16),transparent_26%)]" />
    </div>
  );
}

function ResourcesPage() {
  return (
    <main className="relative isolate overflow-hidden bg-background text-foreground">
      <ResourcesBackground />
      <PageHero
        eyebrow="Resources"
        title={
          <>
            Guidance for <span className="text-gradient">healthcare AI</span> teams
          </>
        }
        subtitle="Practical research, customer stories, and clinical playbooks for radiologists, administrators, and IT leaders deploying medical imaging AI."
      />
      <Section className="relative z-10 !pt-4">
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {categories.map((c) => (
            <div key={c.title} className="rounded-2xl glass p-6">
              <c.icon className="size-6 text-cyan-glow" />
              <h3 className="mt-4 font-semibold">{c.title}</h3>
              <p className="mt-2 text-xs text-muted-foreground md:text-sm">{c.desc}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section className="relative z-10 !pt-0">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <Eyebrow>Featured</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">Latest publications</h2>
          </div>
          <Link
            to="/contact"
            className="hidden text-sm font-semibold text-cyan-glow md:inline-flex"
          >
            Subscribe to updates &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <article
              key={a.title}
              className="group flex flex-col rounded-2xl glass p-6 transition-all hover:-translate-y-1"
            >
              <div className="text-xs font-semibold uppercase tracking-wider text-cyan-glow">
                {a.tag}
              </div>
              <h3 className="mt-3 text-lg font-semibold leading-snug">{a.title}</h3>
              <div className="mt-auto flex items-center justify-between pt-6 text-sm text-muted-foreground">
                <span>{a.read}</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </div>
            </article>
          ))}
        </div>
      </Section>
    </main>
  );
}
