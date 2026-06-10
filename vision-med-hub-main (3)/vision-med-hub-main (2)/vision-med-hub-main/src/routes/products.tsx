import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  Code2,
  FileText,
  Layers3,
  Play,
  Microscope,
  Network,
  RadioTower,
  ScanSearch,
  ServerCog,
  Sparkles,
  UploadCloud,
} from "lucide-react";
import { Eyebrow, Section } from "@/components/site/shared";
import ctProductImg from "@/assets/CT.png";
import ctAbdomenImg from "@/assets/CT_abdomen.png";
import ctPetImg from "@/assets/CT_pet.png";
import dashboardImg from "@/assets/hero-dashboard.jpg";
import lgpImg from "@/assets/my-lgp-health-liver-pancreas-card.jpg";
import mxProductImg from "@/assets/MX.png";
import neuralImg from "@/assets/neural-bg.jpg";
import mammographyPhotoImg from "@/assets/memmography.png";
import mriScanImg from "@/assets/MRI_scan.png";
import sxProductImg from "@/assets/SX.png";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products - DecXpert AI Healthcare Suite" },
      {
        name: "description",
        content:
          "DecXpert AI products for manual X-ray analysis, skeletal and chest imaging, CT analysis, PACS integration, and developer APIs.",
      },
      { property: "og:title", content: "DecXpert AI Products" },
      {
        property: "og:description",
        content: "A premium healthcare AI ecosystem for analysis, integrations, and APIs.",
      },
    ],
    links: [{ rel: "canonical", href: "/products" }],
  }),
  component: ProductsPage,
});

type ProductStatus = "Available Now" | "Integration Service" | "Developer Platform";

const statusStyles: Record<ProductStatus, string> = {
  "Available Now": "border-emerald-300/70 bg-emerald-50 text-emerald-700",
  "Integration Service": "border-sky-300/70 bg-sky-50 text-sky-700",
  "Developer Platform": "border-violet-300/70 bg-violet-50 text-violet-700",
};

const products: Array<{
  name: string;
  category: string;
  description: string;
  features: string[];
  status: ProductStatus;
  cta: string;
  image?: string;
  illustration: "mx" | "sx" | "ct" | "lgp" | "pacs" | "api";
}> = [
  {
    name: "DecXpert MX",
    category: "AI-Powered Manual X-Ray Analysis",
    description:
      "Desktop application where users can manually upload X-ray images for AI analysis and instant reporting.",
    features: [
      "Easy drag-and-drop upload",
      "Instant AI analysis",
      "Interactive reporting",
      "Manual review and editing",
      "Export reports in multiple formats",
    ],
    status: "Available Now",
    cta: "Request Demo",
    image: mxProductImg,
    illustration: "mx",
  },
  {
    name: "DecXpert SX",
    category: "AI-Powered X-Ray Suite with Skeletal Analysis",
    description:
      "Advanced AI platform for automated detection of chest and skeletal conditions with real-time analysis and reporting.",
    features: [
      "Detects 56+ chest conditions",
      "262 skeletal pathologies",
      "Real-time AI analysis & triage",
      "Explainable AI heatmaps",
      "Batch processing support",
      "Automated structured reporting",
    ],
    status: "Available Now",
    cta: "Request Demo",
    image: sxProductImg,
    illustration: "sx",
  },
  {
    name: "DecXpert CT",
    category: "Advanced CT Scan Analysis",
    description:
      "Desktop application for comprehensive CT scan analysis using advanced AI and machine learning algorithms.",
    features: [
      "Multi-slice CT analysis",
      "AI-powered detection",
      "3D visualization support",
      "ML-based predictions",
    ],
    status: "Available Now",
    cta: "Request Demo",
    image: ctProductImg,
    illustration: "ct",
  },
  {
    name: "DecXpert PACS Platform",
    category: "PACS Integration & Workflow Automation",
    description:
      "Seamlessly integrate DecXpert AI into existing PACS, RIS, and hospital workflows without disrupting clinical operations.",
    features: [
      "PACS integration",
      "RIS/HIS connectivity",
      "DICOM compatibility",
      "Automated study routing",
      "Worklist prioritization",
      "Enterprise deployment support",
    ],
    status: "Integration Service",
    cta: "Talk to Integration Team",
    image: dashboardImg,
    illustration: "pacs",
  },
  {
    name: "DecXpert API Platform",
    category: "AI API Integration Platform",
    description:
      "Access DecXpert AI capabilities through secure REST APIs and integrate advanced diagnostic intelligence directly into your software products.",
    features: [
      "Secure API key access",
      "RESTful API endpoints",
      "X-Ray AI APIs",
      "CT Analysis APIs",
      "Real-time inference",
      "Developer documentation",
      "SDK support",
      "Enterprise-grade security",
    ],
    status: "Developer Platform",
    cta: "Get API Access",
    image: neuralImg,
    illustration: "api",
  },
  {
    name: "My LGP Health",
    category: "Chronic Liver Disease Assessment",
    description:
      "Mobile application for chronic liver disease assessment using Artificial Intelligence and Machine Learning algorithms to support early detection and clinical decision-making.",
    features: [
      "Multi-dimensional symptom index",
      "LDA & QDA classification",
      "Neural network-based analysis",
      "SVM-powered predictions",
      "Clinical population validated",
      "AI-assisted risk assessment",
      "Mobile-first healthcare experience",
    ],
    status: "Available Now",
    cta: "Get on Play Store",
    image: lgpImg,
    illustration: "lgp",
  },
];

const upcomingProducts = [
  {
    name: "DecXpert AI CT Abdomen",
    category: "Advanced Abdominal CT Analysis",
    description:
      "Specialized AI solution for comprehensive abdominal CT interpretation, organ segmentation, pathology detection, and structured reporting.",
    features: [
      "Multi-organ segmentation",
      "Automated pathology detection",
      "Liver analysis",
      "Kidney analysis",
      "Pancreas assessment",
      "Volumetric measurements",
      "Vascular mapping",
      "Comprehensive reporting",
    ],
    image: ctAbdomenImg,
    icon: ScanSearch,
  },
  {
    name: "DecXpert AI MRI",
    category: "Next-Gen MRI Analysis",
    description:
      "Cutting-edge AI-powered MRI analysis platform for enhanced diagnostic accuracy and efficiency.",
    features: [
      "Multi-sequence MRI analysis",
      "Advanced tissue characterization",
      "Automated lesion detection",
      "Quantitative imaging biomarkers",
      "Integrated 3D visualization",
    ],
    image: mriScanImg,
    icon: Microscope,
  },
  {
    name: "DecXpert AI Mammography",
    category: "Breast Imaging AI",
    description:
      "AI-powered mammography interpretation for breast screening support, lesion detection, and structured reporting.",
    features: [
      "Breast density assessment",
      "Mass and lesion detection",
      "Calcification pattern support",
      "Screening workflow triage",
      "Structured breast imaging reports",
    ],
    image: mammographyPhotoImg,
    icon: ScanSearch,
  },
  {
    name: "DecXpert AI PET CT",
    category: "Integrated PET-CT Analysis",
    description:
      "Advanced fusion imaging analysis combining PET and CT for comprehensive oncological assessment.",
    features: [
      "Automated SUV calculation",
      "Lesion detection & tracking",
      "Metabolic activity mapping",
      "Multi-timepoint comparison",
      "Oncology-focused reporting",
    ],
    image: ctPetImg,
    icon: RadioTower,
  },
];

function ProductSectionDecor({ variant }: { variant: "available" | "upcoming" }) {
  const isAvailable = variant === "available";
  return (
    <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden>
      <div className="absolute -left-32 top-12 size-[28rem] rounded-full bg-cyan-200/20 blur-3xl" />
      <div className="absolute -right-28 top-28 size-[30rem] rounded-full bg-teal-200/18 blur-3xl" />
      <div
        className={`absolute left-[44%] top-20 size-[22rem] rounded-full blur-3xl ${
          isAvailable ? "bg-amber-100/24" : "bg-violet-100/18"
        }`}
      />
    </div>
  );
}

function ProductsPage() {
  return (
    <main className="bg-background text-foreground">
      <Section className="isolate min-h-screen overflow-hidden bg-[linear-gradient(135deg,#eafafa_0%,#fff8ed_48%,#eefaf6_100%)] pb-24 pt-40 md:pt-48">
        <div className="pointer-events-none absolute inset-0 z-0 bg-grid opacity-35 [mask-image:radial-gradient(ellipse_at_center,black,transparent_76%)]" />
        <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_16%_18%,rgba(34,211,238,0.16),transparent_34%),radial-gradient(circle_at_82%_14%,rgba(16,185,129,0.13),transparent_28%),radial-gradient(circle_at_62%_4%,rgba(251,191,36,0.16),transparent_26%)]" />
        <ProductSectionDecor variant="available" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto max-w-4xl text-center"
        >
          <Eyebrow>Products</Eyebrow>
          <h1 className="mt-6 font-display text-4xl font-bold leading-tight md:text-6xl">
            Available Products
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">
            Explore DecXpert&apos;s growing ecosystem of AI-powered healthcare solutions, imaging
            platforms, clinical workflow integrations, and digital health applications.
          </p>
        </motion.div>

        <div className="relative z-10 mt-16 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product, index) => (
            <ProductCard key={product.name} product={product} index={index} />
          ))}
        </div>
      </Section>

      <Section className="isolate overflow-hidden border-t border-slate-200/80 bg-[linear-gradient(135deg,#f8fbff_0%,#fff7eb_48%,#eafafa_100%)] py-24 md:py-32">
        <div className="pointer-events-none absolute inset-0 z-0 bg-grid opacity-35 [mask-image:radial-gradient(ellipse_at_center,black,transparent_76%)]" />
        <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_18%_18%,rgba(34,211,238,0.15),transparent_32%),radial-gradient(circle_at_80%_26%,rgba(168,85,247,0.12),transparent_30%),radial-gradient(circle_at_44%_88%,rgba(59,130,246,0.10),transparent_34%)]" />
        <ProductSectionDecor variant="upcoming" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mx-auto max-w-4xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FFC107]/50 bg-[#FFC107]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFC107] shadow-[0_0_34px_rgba(255,193,7,0.16)]">
            <Sparkles className="size-3.5" />
            Coming Soon
          </span>
          <h2 className="mt-6 font-display text-4xl font-bold leading-tight md:text-5xl">
            Our Upcoming Products
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">
            Next-generation AI-powered diagnostic solutions currently under development and
            scheduled for future release.
          </p>
        </motion.div>

        <div className="relative z-10 mx-auto mt-14 grid max-w-6xl grid-cols-1 items-stretch justify-center gap-5 md:grid-cols-2 xl:grid-cols-4">
          {upcomingProducts.map((product, index) => (
            <UpcomingCard key={product.name} product={product} index={index} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="relative z-10 mx-auto mt-12 max-w-3xl rounded-2xl border border-slate-200/80 bg-white/75 px-6 py-4 text-center text-sm leading-6 text-muted-foreground shadow-[0_20px_70px_-48px_rgba(8,145,178,0.45)] backdrop-blur-xl"
        >
          Additional AI imaging solutions are actively being developed and will be released in
          future DecXpert platform updates.
        </motion.p>
      </Section>
    </main>
  );
}

function ProductCard({ product, index }: { product: (typeof products)[number]; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -10, scale: 1.015 }}
      className="group relative flex h-full min-h-[43rem] flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white/75 p-4 shadow-[0_24px_80px_-52px_rgba(8,145,178,0.55)] backdrop-blur-2xl transition-colors duration-500 hover:border-cyan-300/70 hover:bg-white/90"
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.80),rgba(255,255,255,0.46)),radial-gradient(circle_at_50%_0%,rgba(34,211,238,0.12),transparent_36%)] opacity-90" />
      <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative">
        <ProductIllustration product={product} />
        <div className="mt-5 flex min-h-[5.7rem] flex-col gap-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold text-foreground">{product.name}</h2>
              <p className="mt-2 text-xs font-semibold uppercase leading-5 tracking-[0.14em] text-cyan-800/75">
                {product.category}
              </p>
            </div>
            <span
              className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${statusStyles[product.status]}`}
            >
              {product.status}
            </span>
          </div>
        </div>
      </div>

      <p className="relative mt-4 min-h-[6rem] text-sm leading-6 text-muted-foreground">
        {product.description}
      </p>

      <ul className="relative mt-5 flex-1 space-y-2.5">
        {product.features.map((feature) => (
          <li key={feature} className="flex gap-2 text-sm leading-5 text-slate-700">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-cyan-700" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        to="/contact"
        className="relative mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-300/60 bg-cyan-50/70 px-4 py-3 text-sm font-semibold text-cyan-950 transition-all duration-300 hover:border-cyan-500/70 hover:bg-cyan-100 hover:shadow-[0_0_42px_rgba(34,211,238,0.20)]"
      >
        {product.illustration === "lgp" && <GooglePlayIcon />}
        {product.cta}
        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </motion.article>
  );
}

function ProductIllustration({ product }: { product: (typeof products)[number] }) {
  if (product.image) {
    return (
      <div className="relative h-44 overflow-hidden rounded-xl border border-white/80 bg-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
        <img
          src={product.image}
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          className="size-full object-cover opacity-85 brightness-110 contrast-125 saturate-125 transition-all duration-700 group-hover:scale-110 group-hover:opacity-100 group-hover:brightness-125"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(15,23,42,0.22)),radial-gradient(circle_at_78%_18%,rgba(34,211,238,0.18),transparent_36%)]" />
        <div className="absolute bottom-4 left-4 grid size-12 place-items-center rounded-xl border border-white/60 bg-white/75 text-cyan-800 shadow-[0_0_32px_rgba(8,145,178,0.18)] backdrop-blur">
          {product.illustration === "mx" && <UploadCloud className="size-6" />}
          {product.illustration === "sx" && <Layers3 className="size-6" />}
          {product.illustration === "ct" && <ScanSearch className="size-6" />}
          {product.illustration === "lgp" && <Microscope className="size-6" />}
          {product.illustration === "pacs" && <ServerCog className="size-6" />}
          {product.illustration === "api" && <Code2 className="size-6" />}
        </div>
        <div className="absolute right-4 top-4 rounded-full border border-white/70 bg-white/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-700 shadow-sm backdrop-blur">
          {product.illustration === "pacs"
            ? "PACS Network"
            : product.illustration === "api"
              ? "API Cloud"
              : product.illustration === "lgp"
                ? "Digital Health"
                : "AI Imaging"}
        </div>
      </div>
    );
  }

  const isApi = product.illustration === "api";
  return (
    <div className="relative h-44 overflow-hidden rounded-xl border border-white/80 bg-[linear-gradient(135deg,rgba(255,255,255,0.96),rgba(236,254,255,0.90),rgba(204,251,241,0.62))] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute right-5 top-5 grid size-14 place-items-center rounded-2xl border border-cyan-200/70 bg-white/70 text-cyan-800 shadow-[0_0_36px_rgba(8,145,178,0.18)] backdrop-blur transition-transform duration-500 group-hover:scale-110">
        {isApi ? <Code2 className="size-7" /> : <ServerCog className="size-7" />}
      </div>
      <div className="absolute bottom-5 left-5 right-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-800/80">
          {isApi ? <Cloud className="size-4" /> : <Network className="size-4" />}
          {isApi ? "API Gateway" : "Hospital Network"}
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {[FileText, Cloud, Network].map((Icon, i) => (
            <div
              key={i}
              className="grid h-12 place-items-center rounded-lg border border-cyan-200/60 bg-white/70 text-cyan-800 transition-colors duration-500 group-hover:border-cyan-400/50 group-hover:bg-white"
            >
              <Icon className="size-5" />
            </div>
          ))}
        </div>
      </div>
      <div className="absolute left-8 top-8 h-px w-28 bg-gradient-to-r from-cyan-500/50 to-transparent" />
      <div className="absolute left-8 top-14 h-px w-40 bg-gradient-to-r from-teal-500/40 to-transparent" />
    </div>
  );
}

function GooglePlayIcon() {
  return (
    <span
      aria-hidden
      className="relative grid size-4 place-items-center overflow-hidden rounded-sm bg-emerald-100"
    >
      <Play className="size-3 fill-current text-emerald-700" />
    </span>
  );
}

function UpcomingCard({
  product,
  index,
}: {
  product: (typeof upcomingProducts)[number];
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -10, scale: 1.015 }}
      className="group relative flex h-full min-h-[42rem] flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white/75 p-5 shadow-[0_24px_80px_-52px_rgba(59,130,246,0.42)] backdrop-blur-2xl transition-colors duration-500 hover:border-cyan-300/70 hover:bg-white/90"
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.78),rgba(255,255,255,0.46)),radial-gradient(circle_at_78%_8%,rgba(34,211,238,0.12),transparent_34%),radial-gradient(circle_at_18%_0%,rgba(168,85,247,0.10),transparent_32%)]" />
      <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#FFC107]/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative h-44 overflow-hidden rounded-xl border border-white/80 bg-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
        <img
          src={product.image}
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          className="size-full object-cover opacity-82 brightness-110 contrast-125 saturate-125 transition-all duration-700 group-hover:scale-110 group-hover:opacity-100 group-hover:brightness-125"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(15,23,42,0.24)),radial-gradient(circle_at_76%_18%,rgba(34,211,238,0.18),transparent_36%)]" />
        <div className="absolute bottom-4 left-4 grid size-12 place-items-center rounded-xl border border-white/60 bg-white/75 text-cyan-800 shadow-[0_0_32px_rgba(8,145,178,0.18)] backdrop-blur">
          <product.icon className="size-6" />
        </div>
        <span className="absolute right-4 top-4 rounded-full border border-amber-300/90 bg-slate-950/88 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-amber-200 shadow-[0_0_28px_rgba(255,193,7,0.28),0_8px_24px_rgba(2,6,23,0.35)] backdrop-blur-md">
          Coming Soon
        </span>
      </div>

      <div className="relative mt-5 min-h-[8rem]">
        <h3 className="text-xl font-semibold text-foreground">{product.name}</h3>
        <p className="mt-2 text-xs font-semibold uppercase leading-5 tracking-[0.14em] text-cyan-800/75">
          {product.category}
        </p>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">{product.description}</p>
      </div>

      <ul className="relative mt-5 flex-1 space-y-2.5">
        {product.features.map((feature) => (
          <li key={feature} className="flex gap-2 text-sm leading-5 text-slate-700">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-cyan-700" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </motion.article>
  );
}
