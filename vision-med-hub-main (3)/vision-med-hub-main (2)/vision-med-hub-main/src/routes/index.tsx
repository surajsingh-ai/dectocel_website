import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Upload,
  Cpu,
  Search,
  UserCheck,
  FileText,
  ShieldCheck,
  Cloud,
  Code2,
  Zap,
  Database,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import heroImg from "@/assets/hero-dashboard.jpg";
import ctAbdomenImg from "@/assets/CT_abdomen.png";
import ctPetImg from "@/assets/CT_pet.png";
import ctScanImg from "@/assets/CT_Scan.png";
import chestImg from "@/assets/chest.png";
import boneImg from "@/assets/disease-bone.jpg";
import cdscoLogo from "@/assets/CDSCO.png";
import hipaaLogo from "@/assets/HIPAA.png";
import mammographyImg from "@/assets/memmography.png";
import mriScanImg from "@/assets/MRI_scan.png";
import sgpgiLogo from "@/assets/SGPGI.png";
import { Particles } from "@/components/Particles";
import { MedicalBackdrop } from "@/components/site/MedicalDecor";
import { Section, Eyebrow, Counter, fadeUp } from "@/components/site/shared";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dectrocel - Complete AI Radiology Platform" },
      {
        name: "description",
        content:
          "Dectrocel is a complete AI radiology platform for CT, MRI, skeletal imaging, mammography, PET-CT, X-ray workflows, and clinical decision support.",
      },
      { property: "og:title", content: "Dectrocel - Complete AI Radiology Platform" },
      {
        property: "og:description",
        content:
          "AI-powered diagnostic support across CT, MRI, skeletal imaging, mammography, PET-CT, and X-ray workflows.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Landing,
});

function Hero() {
  const heroModalities = [
    { label: "CT Abdomen", src: ctAbdomenImg },
    { label: "Brain MRI", src: mriScanImg },
    { label: "Chest X-Ray", src: chestImg },
    { label: "Mammography", src: mammographyImg },
  ];

  return (
    <section className="relative overflow-hidden pb-20 pt-36 md:pt-44">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#f5fbff_0%,#eef7ff_46%,#f9fbff_100%)]" />
      <div className="absolute inset-0 bg-grid opacity-25 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
      <div className="absolute left-[8%] top-24 size-52 rounded-full bg-sky-200/55 blur-3xl" />
      <div className="absolute right-[10%] top-36 size-64 rounded-full bg-pink-100/50 blur-3xl" />
      <div className="absolute inset-0 opacity-55">
        <MedicalBackdrop variant="hero" />
      </div>
      <Particles count={34} />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 lg:order-2 lg:col-span-6"
        >
          <div className="relative">
            <div className="absolute -left-10 -top-10 size-40 rounded-full bg-sky-200/70 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/90 bg-white/72 p-3 shadow-[0_34px_100px_-48px_rgba(47,156,244,0.45)] backdrop-blur-2xl">
              <div className="grid aspect-[4/3] grid-cols-2 gap-3 rounded-[1.45rem] bg-slate-950/5 p-3">
                {heroModalities.map((item) => (
                  <div
                    key={item.label}
                    className="group relative overflow-hidden rounded-2xl border border-white/70 bg-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)]"
                  >
                    <img
                      src={item.src}
                      alt=""
                      aria-hidden
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover brightness-110 contrast-125 saturate-110 transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.02),rgba(2,6,23,0.34)),radial-gradient(circle_at_80%_12%,rgba(34,211,238,0.20),transparent_38%)]" />
                    <span className="absolute bottom-3 left-3 rounded-full border border-white/60 bg-white/78 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-cyan-900 shadow-sm backdrop-blur">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute bottom-6 left-6 rounded-2xl border border-sky-100 bg-white/86 p-4 shadow-[0_20px_55px_-28px_rgba(47,156,244,0.55)] backdrop-blur-xl"
              >
                <div className="text-xs text-muted-foreground">Confidence</div>
                <div className="mt-1 font-display text-2xl font-semibold text-cyan-glow">98.4%</div>
              </motion.div>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="order-1 lg:order-1 lg:col-span-6"
        >
          <Eyebrow>Complete AI Radiology Platform</Eyebrow>
          <h1 className="mt-6 font-display text-5xl font-extrabold uppercase leading-[1.08] text-foreground md:text-6xl lg:text-7xl">
            Dectrocel <span className="text-cyan-glow">Complete AI Radiology Platform</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
            AI support for CT thorax and abdomen, MRI brain, skeletal imaging, mammography, PET-CT,
            X-ray workflows, and clinical decision support.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-[linear-gradient(135deg,#2f9cf4,#f33db6)] px-6 py-3 text-sm font-semibold text-white shadow-[0_22px_50px_-28px_rgba(243,61,182,0.75)] transition-transform hover:scale-[1.03]"
            >
              Request Demo{" "}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-xl border border-sky-100 bg-white/70 px-6 py-3 text-sm font-semibold text-foreground shadow-sm backdrop-blur transition-colors hover:bg-white"
            >
              Explore Products
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-6 text-sm text-muted-foreground">
            {["CT and MRI", "Skeletal AI", "Mammography and PET-CT"].map((x) => (
              <div key={x} className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-cyan-glow" />
                {x}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Trust() {
  const stats = [
    { v: 40, suffix: "M+", label: "Medical Images Processed" },
    { v: 50, suffix: "+", label: "Healthcare Partners" },
    { v: 99.9, suffix: "%", label: "Platform Uptime" },
    { v: 30, suffix: "s", label: "Avg AI Result Time" },
  ];
  return (
    <Section className="!py-16 overflow-hidden bg-[radial-gradient(circle_at_12%_20%,rgba(34,211,238,0.12),transparent_28%),radial-gradient(circle_at_88%_72%,rgba(20,184,166,0.10),transparent_30%),linear-gradient(180deg,rgba(248,251,249,0.96)_0%,rgba(247,243,234,0.96)_100%)]">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(180deg,rgba(148,163,184,0.08)_1px,transparent_1px)] bg-[size:72px_72px] opacity-35" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(247,243,234,0.78)_0%,rgba(255,255,255,0.56)_24%,rgba(255,255,255,0.56)_76%,rgba(236,253,245,0.76)_100%)]" />
      </div>
      <motion.div
        whileHover={{ y: -6, scale: 1.006 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
        className="group relative overflow-hidden rounded-[1.75rem] border border-cyan-100/80 bg-white/88 p-8 shadow-[0_18px_35px_-22px_rgba(15,23,42,0.42),0_38px_100px_-52px_rgba(8,145,178,0.58),inset_0_1px_0_rgba(255,255,255,0.96)] ring-1 ring-white/90 backdrop-blur-2xl transition-all duration-500 before:absolute before:inset-x-10 before:bottom-[-18px] before:h-10 before:rounded-full before:bg-cyan-300/18 before:blur-2xl hover:border-cyan-200 hover:bg-white/94 hover:shadow-[0_22px_44px_-20px_rgba(15,23,42,0.44),0_46px_120px_-48px_rgba(8,145,178,0.70),inset_0_1px_0_rgba(255,255,255,1)] md:p-12"
      >
        <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] border border-white/70" />
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,rgba(34,211,238,0.10),transparent_32%),radial-gradient(circle_at_92%_28%,rgba(20,184,166,0.10),transparent_26%)] opacity-80" />
        <div className="absolute right-10 top-8 h-32 w-52 rounded-2xl border border-cyan-glow/10 bg-cyan-glow/5 blur-[1px] transition-opacity duration-500 group-hover:opacity-80" />
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="relative text-center">
              <div className="font-display text-4xl font-bold text-gradient md:text-5xl">
                {s.v % 1 === 0 ? (
                  <Counter to={s.v} suffix={s.suffix} />
                ) : (
                  <>
                    <span>{s.v}</span>
                    {s.suffix}
                  </>
                )}
              </div>
              <div className="mt-2 text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}

const evidenceMarks = [
  {
    label: "CDSCO",
    logo: cdscoLogo,
    className: "h-20 w-auto max-w-[8.5rem] md:h-24 md:max-w-[10rem]",
  },
  {
    label: "HIPAA Compliant",
    logo: hipaaLogo,
    className: "h-20 w-auto max-w-[9.5rem] md:h-24 md:max-w-[11rem]",
  },
  {
    label: "Clinical Validation",
    logo: sgpgiLogo,
    className: "h-20 w-auto max-w-[8rem] md:h-24 md:max-w-[9.5rem]",
  },
  {
    label: "Nature Scientific Reports",
    href: "https://www.nature.com/articles/s41598-024-71346-x",
    mark: (
      <div className="text-left text-slate-500/70 transition-all duration-300 group-hover:text-slate-700">
        <div className="font-serif text-4xl font-bold leading-none tracking-tight md:text-5xl">
          nature
        </div>
        <div className="font-display text-xl font-semibold leading-none md:text-2xl">
          scientific <span className="font-normal">reports</span>
        </div>
      </div>
    ),
  },
];

function EvidenceStripe() {
  return (
    <section className="relative overflow-hidden px-4 py-8 md:py-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_15%,rgba(34,211,238,0.10),transparent_28%),radial-gradient(circle_at_82%_70%,rgba(14,116,144,0.07),transparent_30%)]" />
      <motion.div
        whileHover={{ y: -6, scale: 1.006 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
        className="group relative mx-auto max-w-7xl overflow-hidden rounded-[1.75rem] border border-cyan-100/80 bg-[#edf6fb]/92 shadow-[0_18px_35px_-22px_rgba(15,23,42,0.42),0_38px_100px_-52px_rgba(8,145,178,0.58),inset_0_1px_0_rgba(255,255,255,0.96)] ring-1 ring-white/90 backdrop-blur-2xl transition-all duration-500 before:absolute before:inset-x-10 before:bottom-[-18px] before:h-10 before:rounded-full before:bg-cyan-300/18 before:blur-2xl hover:border-cyan-200 hover:bg-[#f2f9fc]/96 hover:shadow-[0_22px_44px_-20px_rgba(15,23,42,0.44),0_46px_120px_-48px_rgba(8,145,178,0.70),inset_0_1px_0_rgba(255,255,255,1)]"
      >
        <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] border border-white/70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(34,211,238,0.10),transparent_28%),radial-gradient(circle_at_82%_65%,rgba(14,116,144,0.08),transparent_30%)]" />
        <div className="relative grid grid-cols-2 items-center divide-x divide-y divide-slate-300/45 md:h-36 md:grid-cols-4 md:divide-y-0">
          {evidenceMarks.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="group flex h-32 min-w-0 items-center justify-center overflow-hidden px-5 text-slate-500/70 transition-all duration-300 hover:bg-white/38 hover:text-slate-700 md:h-36"
              aria-label={item.label}
            >
              <div className="flex h-full w-full items-center justify-center transition-all duration-300 group-hover:drop-shadow-[0_14px_28px_rgba(8,145,178,0.18)]">
                {"logo" in item ? (
                  <img
                    src={item.logo}
                    alt={item.label}
                    loading="lazy"
                    decoding="async"
                    className={`${item.className} object-contain opacity-48 grayscale contrast-125 mix-blend-multiply transition-all duration-300 group-hover:opacity-75`}
                  />
                ) : "href" in item ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Read Nature Scientific Reports publication"
                  >
                    {item.mark}
                  </a>
                ) : (
                  item.mark
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

const steps = [
  {
    icon: Upload,
    title: "Upload Medical Scan",
    desc: "DICOM, JPEG, PNG via PACS, API, or drag-and-drop.",
  },
  { icon: Cpu, title: "AI Processing", desc: "Deep learning models analyze the study in seconds." },
  {
    icon: Search,
    title: "Disease Detection",
    desc: "Findings, localizations, and confidence scores generated.",
  },
  {
    icon: UserCheck,
    title: "Radiologist Review",
    desc: "Augmented worklist with AI-assisted prioritization.",
  },
  {
    icon: FileText,
    title: "Clinical Report",
    desc: "Structured report delivered into your reporting system.",
  },
];
function How() {
  return (
    <Section className="overflow-hidden">
      <div className="mb-14 max-w-2xl">
        <Eyebrow>How it works</Eyebrow>
        <h2 className="mt-5 text-4xl font-bold md:text-5xl">
          From scan to clinical report in seconds
        </h2>
      </div>
      <div className="relative grid grid-cols-1 gap-6 md:grid-cols-5">
        <div className="pointer-events-none absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-cyan-glow/40 to-transparent md:block" />
        {steps.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="relative rounded-2xl glass p-6"
          >
            <div className="grid size-12 place-items-center rounded-full bg-gradient-to-br from-blue-glow to-cyan-glow text-background glow">
              <s.icon className="size-5" />
            </div>
            <div className="mt-4 text-xs font-semibold uppercase tracking-wider text-cyan-glow">
              Step {i + 1}
            </div>
            <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

const diseases = [
  {
    name: "CT Thorax",
    confidence: 97,
    img: ctScanImg,
    blurb: "Thoracic AI support for lung, pleural, and mediastinal findings.",
  },
  {
    name: "CT Abdomen",
    confidence: 95,
    img: ctAbdomenImg,
    blurb: "Abdominal organ analysis, segmentation, and structured reporting support.",
  },
  {
    name: "Brain MRI",
    confidence: 94,
    img: mriScanImg,
    blurb: "Neuroimaging workflows for lesion review and tissue characterization.",
  },
  {
    name: "Skeletal AI",
    confidence: 96,
    img: boneImg,
    blurb: "Skeletal pathology and fracture-focused analysis for MSK studies.",
  },
  {
    name: "PET-CT Fusion",
    confidence: 93,
    img: ctPetImg,
    blurb: "Oncology-focused fusion imaging support for metabolic assessment.",
  },
  {
    name: "Mammography AI",
    confidence: 0,
    img: mammographyImg,
    blurb: "Upcoming breast imaging AI for screening and structured review workflows.",
    status: "Upcoming",
  },
  {
    name: "X-Ray Suite",
    confidence: 98,
    img: ctScanImg,
    blurb: "Current X-ray AI suite covering chest and skeletal analysis.",
  },
  {
    name: "Workflow AI",
    confidence: 96,
    img: heroImg,
    blurb: "PACS, API, and reporting workflows for enterprise deployment.",
  },
];
function Diseases() {
  return (
    <Section>
      <div className="mb-14 max-w-2xl">
        <Eyebrow>Detection Showcase</Eyebrow>
        <h2 className="mt-5 text-4xl font-bold md:text-5xl">
          262 detectable conditions, validated for clinical use
        </h2>
        <p className="mt-4 text-muted-foreground">
          Clinical validation of Dectrocel is held in SGPGIMS Lucknow.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
        {diseases.map((d) => (
          <div key={d.name} className="group relative overflow-hidden rounded-2xl glass">
            <div className="relative aspect-square overflow-hidden">
              <img
                src={d.img}
                alt={d.name}
                loading="lazy"
                className="size-full object-cover contrast-125 saturate-125 transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/88 via-slate-950/38 to-transparent" />
              <div className="absolute inset-0 bg-cyan-glow/0 mix-blend-soft-light transition-all group-hover:bg-cyan-glow/10" />
              <div className="absolute right-3 top-3 rounded-full bg-slate-950/80 px-2.5 py-1 text-xs font-semibold text-cyan-200 ring-1 ring-white/20 backdrop-blur">
                {"status" in d ? d.status : `${d.confidence}%`}
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-4">
              <div className="font-semibold text-white drop-shadow">{d.name}</div>
              <div className="mt-1 max-h-0 overflow-hidden text-xs text-slate-200 transition-all duration-500 group-hover:max-h-20">
                {d.blurb}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Analysis",
    desc: "Advanced deep learning trained on millions of studies.",
    img: mriScanImg,
    metric: "98.4% confidence",
    label: "Model inference",
  },
  {
    icon: Database,
    title: "DICOM Compatible",
    desc: "Drop-in integration with existing PACS and RIS systems.",
    img: ctScanImg,
    metric: "PACS native",
    label: "Study routing",
  },
  {
    icon: Cloud,
    title: "Cloud and On-Premise",
    desc: "Flexible deployment models for any IT environment.",
    img: heroImg,
    metric: "Hybrid ready",
    label: "Deployment",
  },
  {
    icon: Code2,
    title: "API Integration",
    desc: "Modern REST and FHIR APIs with developer-first docs.",
    img: ctAbdomenImg,
    metric: "FHIR + REST",
    label: "Interoperability",
  },
  {
    icon: ShieldCheck,
    title: "Secure and Compliant",
    desc: "HIPAA-ready architecture with end-to-end encryption.",
    img: boneImg,
    metric: "Encrypted",
    label: "Security layer",
  },
  {
    icon: Zap,
    title: "Fast Processing",
    desc: "Sub-second inference for time-critical workflows.",
    img: ctPetImg,
    metric: "0.8s result",
    label: "Critical triage",
  },
];
function Features() {
  return (
    <Section className="overflow-hidden bg-[linear-gradient(180deg,#f7fbff_0%,#eef7ff_100%)]">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(56,189,248,0.18),transparent_32%),radial-gradient(circle_at_82%_70%,rgba(244,114,182,0.12),transparent_34%)]" />
        <div className="absolute inset-0 bg-grid opacity-25" />
      </div>
      <div className="relative mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <Eyebrow>Platform</Eyebrow>
          <h2 className="mt-5 text-4xl font-bold md:text-5xl">Built for clinical scale</h2>
          <p className="mt-5 max-w-xl text-muted-foreground">
            Enterprise-grade imaging AI with secure deployment, modality-aware routing, and
            radiologist-first workflows.
          </p>
        </div>
        <div className="hidden rounded-2xl border border-sky-100 bg-white/78 px-5 py-4 shadow-[0_24px_70px_-48px_rgba(47,156,244,0.5)] backdrop-blur-xl md:block">
          <div className="text-xs uppercase tracking-[0.18em] text-cyan-glow">Live studies</div>
          <div className="mt-2 font-display text-3xl font-semibold text-foreground">12,480</div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-sky-100">
            <div className="h-full w-3/4 rounded-full bg-[linear-gradient(135deg,#2f9cf4,#f33db6)]" />
          </div>
        </div>
      </div>
      <div className="relative grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.06 }}
            className="group relative min-h-72 overflow-hidden rounded-[1.5rem] border border-white/90 bg-white/78 p-6 shadow-[0_24px_80px_-52px_rgba(47,156,244,0.48)] backdrop-blur-2xl transition-all hover:-translate-y-1 hover:border-sky-200 hover:bg-white/92 hover:shadow-[0_30px_90px_-48px_rgba(47,156,244,0.62)]"
          >
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.72),rgba(255,255,255,0.94)),radial-gradient(circle_at_82%_16%,rgba(56,189,248,0.14),transparent_34%)]" />
            <div className="absolute right-5 top-5 rounded-full border border-sky-200 bg-white/76 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-cyan-800 shadow-sm backdrop-blur">
              {f.metric}
            </div>
            <div className="relative mt-14">
              <div className="grid size-12 place-items-center rounded-xl bg-sky-50 ring-1 ring-sky-100 shadow-[0_16px_45px_-28px_rgba(47,156,244,0.55)]">
                <f.icon className="size-5 text-cyan-glow" />
              </div>
              <div className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-glow">
                {f.label}
              </div>
              <h3 className="mt-2 text-xl font-semibold text-foreground">{f.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{f.desc}</p>
            </div>
            <div className="absolute bottom-5 left-6 right-6 h-px bg-gradient-to-r from-cyan-200/0 via-cyan-300/50 to-cyan-200/0" />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function CTA() {
  return (
    <Section>
      <div className="relative overflow-hidden rounded-3xl p-10 text-center md:p-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-glow/30 via-background to-cyan-glow/30" />
        <div className="absolute inset-0 -z-10 bg-grid opacity-40" />
        <Particles count={30} />
        <h2 className="mx-auto max-w-3xl text-4xl font-bold md:text-6xl">
          Bring <span className="text-gradient">AI-Powered Diagnostics</span> to Your Organization
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
          Talk to our team about deploying Dectrocel in your hospital, diagnostic center, or
          screening program.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/contact"
            className="rounded-xl bg-[linear-gradient(135deg,#2f9cf4,#f33db6)] px-6 py-3 text-sm font-semibold text-white shadow-[0_22px_50px_-28px_rgba(243,61,182,0.75)] transition-transform hover:scale-[1.03]"
          >
            Schedule Demo
          </Link>
          <Link to="/contact" className="rounded-xl glass px-6 py-3 text-sm font-semibold">
            Contact Sales
          </Link>
        </div>
      </div>
    </Section>
  );
}

const quotes = [
  {
    quote:
      "Dectrocel has cut our chest X-ray turnaround dramatically. Critical findings reach the right radiologist first - every shift.",
    name: "Dr. Anjali Mehta",
    role: "Lead Radiologist, Metro Imaging",
  },
  {
    quote:
      "Integration into our PACS took days, not months. It now feels like a second pair of eyes on every study.",
    name: "Rahul Verma",
    role: "Imaging Director, City Hospital Network",
  },
  {
    quote:
      "For a teleradiology operation at our scale, AI-driven triage is no longer optional. Dectrocel sets the bar.",
    name: "Dr. Sara Khan",
    role: "CEO, NorthStar Teleradiology",
  },
];
function Testimonials() {
  return (
    <Section className="overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-80">
        <MedicalBackdrop variant="testimonials" />
      </div>
      <div className="mb-14 max-w-2xl">
        <Eyebrow>Voices from the field</Eyebrow>
        <h2 className="mt-5 text-4xl font-bold md:text-5xl">
          Trusted by radiologists and imaging leaders
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {quotes.map((q, i) => (
          <motion.figure
            key={q.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex h-full flex-col rounded-2xl glass p-8"
          >
            <div className="text-3xl leading-none text-cyan-glow">"</div>
            <blockquote className="mt-2 text-base leading-relaxed text-foreground/90">
              {q.quote}
            </blockquote>
            <figcaption className="mt-6 border-t border-foreground/10 pt-4">
              <div className="font-semibold">{q.name}</div>
              <div className="text-sm text-muted-foreground">{q.role}</div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </Section>
  );
}

function Landing() {
  return (
    <main>
      <Hero />
      <Trust />
      <EvidenceStripe />
      <How />
      <Diseases />
      <Features />
      <Testimonials />
      <CTA />
    </main>
  );
}
