import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  FileCheck2,
  Globe,
  HelpCircle,
  Mail,
  Package,
  Phone,
  ShieldCheck,
  Store,
  Truck,
} from "lucide-react";
import { ICategory, IProduct } from "@/types/product.interface";
import ScrollReveal from "@/components/shared/ScrollReveal";
import DistributorApplicationForm from "./DistributorApplicationForm";
import { DISTRIBUTOR_FAQS } from "./distributionFaqs";
import {
  DistributionHeroParallaxGlow,
  DistributionMotionProvider,
} from "./DistributionMotion";

interface DistributionPageContentProps {
  categories: ICategory[];
  products: IProduct[];
}

const BUYER_TYPES = [
  {
    icon: Store,
    title: "Retail & Electronics Stores",
    description:
      "Brick-and-mortar specialty photo shops, consumer electronics retailers, and gift stores adding entry-level and creator cameras.",
  },
  {
    icon: Globe,
    title: "Regional Importers & Wholesalers",
    description:
      "Established trade importers and B2B wholesale buyers supplying local retail networks across regional markets.",
  },
  {
    icon: Building2,
    title: "Online & Specialty Channels",
    description:
      "Direct online retailers and curated electronics marketplaces looking for retail-ready AMKOV camera assortments.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    icon: ClipboardCheck,
    title: "Application",
    description:
      "Share your company details, target country, sales channel, camera lines of interest, and estimated initial volume.",
  },
  {
    step: "02",
    icon: ShieldCheck,
    title: "Qualification",
    description:
      "AMKOV's commercial team evaluates market fit, channel alignment, and current SKU availability for your region.",
  },
  {
    step: "03",
    icon: FileCheck2,
    title: "Verified Terms",
    description:
      "Receive confirmed SKU-level MOQs, wholesale pricing, sample terms, warranty details, and model compliance documents in writing.",
  },
  {
    step: "04",
    icon: Truck,
    title: "Trial Order",
    description:
      "Align on initial order quantities, packaging, documentation, and shipment arrangements before scaling ongoing supply.",
  },
];

const FALLBACK_CATEGORY_CARDS: Array<{
  name: string;
  slug: string;
  description: string;
  thumbnail?: string;
}> = [
  {
    name: "Optical Zoom Camera",
    slug: "amkov-optical-zoom-camera",
    description:
      "Optical zoom digital cameras built for buyers needing physical lens zoom precision.",
  },
  {
    name: "Digital Zoom Camera",
    slug: "ankov-digital-zoom-camera",
    description:
      "Compact digital zoom cameras balancing high-resolution output with accessible retail pricing.",
  },
  {
    name: "V-Log Camera",
    slug: "amkov-v-log-camera",
    description:
      "Creator-focused vlogging cameras designed for video recording and everyday portability.",
  },
  {
    name: "Video Camera",
    slug: "amkov-video-camera",
    description:
      "Video-capable digital camera models built for event, travel, and educational recording.",
  },
  {
    name: "Waterproof Camera",
    slug: "amkov-waterproof-camera",
    description:
      "Sealed outdoor and underwater-ready camera models built for water sports and travel retail.",
  },
  {
    name: "Instant Print Camera",
    slug: "amkov-instant-print-camera",
    description:
      "Inkless thermal instant print cameras combining digital capture with immediate physical prints.",
  },
  {
    name: "Kids Camera",
    slug: "amkov-kids-camera",
    description:
      "Durable, child-friendly digital and instant-print cameras engineered for younger users.",
  },
];

export default function DistributionPageContent({
  categories,
  products,
}: DistributionPageContentProps) {
  const displayCategories =
    categories.length > 0 ? categories : FALLBACK_CATEGORY_CARDS;
  const assortmentPreview = products.slice(0, 4);

  return (
    <DistributionMotionProvider>
      <div className="bg-[#F8FAFC] min-h-screen pb-20 overflow-x-clip relative">
        {/* Native CSS scroll-driven reading progress bar */}
        <div
          aria-hidden="true"
          className="scroll-progress-bar fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#3A9AFF] via-[#60B2FF] to-[#023047] z-50 pointer-events-none"
        />

        {/* ========================================= */}
        {/* 1. HERO SECTION */}
        {/* ========================================= */}
        <section className="relative bg-[#023047] text-white py-16 lg:py-24 overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-size-[28px_28px] pointer-events-none"
          />
          <DistributionHeroParallaxGlow />

          <div className="main-container relative z-10">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 mb-8"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-white font-semibold">
                Become a Distributor
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Hero Left: Factual Positioning */}
              <ScrollReveal x={-24} className="lg:col-span-7 space-y-6">
                <span className="inline-flex items-center gap-2 py-1.5 px-3.5 rounded-full bg-[#3A9AFF]/20 border border-[#3A9AFF]/30 text-[#7CC0FF] text-xs font-bold uppercase tracking-widest">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3A9AFF]" />
                  Distributor Recruitment
                </span>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white">
                  Discuss AMKOV distribution in your market.
                </h1>

                <p className="text-slate-200 text-base md:text-lg leading-relaxed max-w-2xl">
                  This page is for retail buyers, regional importers, and
                  wholesale distributors looking to source retail-ready AMKOV
                  cameras. Submit your market profile and product interests
                  below to review verified SKU availability, wholesale pricing,
                  and trial-order terms directly with our Shenzhen commercial
                  team.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#apply"
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-full bg-[#3A9AFF] hover:bg-white text-white hover:text-[#023047] font-bold text-sm sm:text-base transition-colors shadow-lg"
                  >
                    Apply to distribute <ArrowRight size={18} />
                  </a>
                  <Link
                    href="/products"
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-full border border-white/30 bg-white/5 hover:bg-white/15 text-white font-bold text-sm sm:text-base transition-colors"
                  >
                    View camera range
                  </Link>
                </div>
              </ScrollReveal>

              {/* Hero Right: Retail-Ready Product Assortment */}
              <ScrollReveal
                x={24}
                delay={0.12}
                className="lg:col-span-5"
              >
                <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl p-6 space-y-5 shadow-2xl">
                  <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#7CC0FF]">
                        Retail-Ready Assortment
                      </p>
                      <h2 className="text-xl font-bold text-white mt-0.5">
                        AMKOV Camera Lineup
                      </h2>
                    </div>
                    <Link
                      href="/products"
                      className="text-xs font-bold text-white/90 hover:text-[#7CC0FF] underline underline-offset-4 shrink-0"
                    >
                      All models
                    </Link>
                  </div>

                  {assortmentPreview.length > 0 ? (
                    <div className="grid grid-cols-2 gap-3">
                      {assortmentPreview.map((product) => (
                        <Link
                          key={product._id}
                          href={`/products/${product.slug}`}
                          className="group bg-white rounded-2xl p-3 flex flex-col gap-2.5 hover:ring-2 hover:ring-[#3A9AFF] hover:-translate-y-0.5 transition-all duration-300"
                        >
                          <div className="relative aspect-square w-full bg-[#F8FAFC] rounded-xl overflow-hidden">
                            <Image
                              src={product.images?.[0] || "/default.png"}
                              alt={product.name}
                              fill
                              sizes="(max-width: 1024px) 40vw, 180px"
                              className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <p className="text-xs font-bold text-[#023047] line-clamp-2 leading-snug">
                            {product.name}
                          </p>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="relative aspect-16/10 w-full rounded-2xl overflow-hidden bg-[#044160]">
                      <Image
                        src="/home/cooperation/3.jpg"
                        alt="AMKOV retail-ready camera assortment"
                        fill
                        sizes="(max-width: 1024px) 90vw, 420px"
                        className="object-cover"
                      />
                    </div>
                  )}

                  <p className="text-xs text-slate-300 leading-relaxed">
                    Exact SKU availability, packaging formats, and regional
                    supply terms are confirmed individually upon inquiry review.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ========================================= */}
        {/* 2. PROGRAMME OUTLINE (WHO & PROCESS) */}
        {/* ========================================= */}
        <section className="main-container py-16 lg:py-24 space-y-20">
          {/* Who This Serves */}
          <div className="space-y-10">
            <ScrollReveal y={20} className="max-w-2xl space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-1 rounded-full bg-[#3A9AFF]" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#3A9AFF]">
                  Programme Outline
                </span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-[#023047]">
                Built for commercial buyers and retail channels
              </h2>
              <p className="text-gray-600 text-base md:text-lg">
                Whether you operate physical electronics stores, manage regional
                wholesale import, or run an online retail catalog, our
                commercial team evaluates every market inquiry directly.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {BUYER_TYPES.map((buyer, idx) => {
                const Icon = buyer.icon;
                return (
                  <ScrollReveal
                    key={buyer.title}
                    y={28}
                    delay={idx * 0.1}
                    className="h-full"
                  >
                    <div className="group h-full bg-white rounded-3xl border border-gray-200/80 border-t-4 border-t-[#3A9AFF] p-7 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 space-y-4">
                      <div className="w-12 h-12 rounded-2xl bg-[#3A9AFF]/10 text-[#3A9AFF] group-hover:bg-[#3A9AFF] group-hover:text-white flex items-center justify-center transition-colors duration-300">
                        <Icon size={24} />
                      </div>
                      <h3 className="text-xl font-bold text-[#023047]">
                        {buyer.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {buyer.description}
                      </p>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>

          {/* 4-Step Process */}
          <div className="space-y-10">
            <ScrollReveal y={20} className="max-w-2xl space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-1 rounded-full bg-[#3A9AFF]" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#3A9AFF]">
                  How Distribution Works
                </span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-[#023047]">
                From application to confirmed trial order
              </h2>
              <p className="text-gray-600 text-base md:text-lg">
                A straightforward four-step review process with transparent,
                written commercial terms before any commitment.
              </p>
            </ScrollReveal>

            <div className="relative">
              {/* Desktop horizontal connector line */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-[#3A9AFF]/20 via-[#3A9AFF]/60 to-[#023047]/30 pointer-events-none"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                {PROCESS_STEPS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <ScrollReveal
                      key={item.step}
                      y={28}
                      delay={idx * 0.1}
                      className="h-full"
                    >
                      <div className="group h-full bg-white rounded-3xl border border-gray-200/80 p-6 shadow-xs hover:shadow-xl hover:border-[#3A9AFF]/50 hover:-translate-y-1 transition-all duration-300 flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                          <div className="w-11 h-11 rounded-2xl bg-[#023047] group-hover:bg-[#3A9AFF] text-white flex items-center justify-center transition-colors duration-300 shadow-sm">
                            <Icon size={20} />
                          </div>
                          <span className="text-2xl font-extrabold text-gray-200 group-hover:text-[#3A9AFF]/30 transition-colors">
                            {item.step}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-[#023047]">
                          {item.title}
                        </h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Product Selection Grid */}
          <div className="space-y-10">
            <ScrollReveal
              y={20}
              className="flex flex-col md:flex-row md:items-end justify-between gap-4"
            >
              <div className="max-w-2xl space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-1 rounded-full bg-[#3A9AFF]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#3A9AFF]">
                    Product Selection
                  </span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-extrabold text-[#023047]">
                  Camera categories available for wholesale inquiry
                </h2>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#3A9AFF] hover:text-[#023047] transition-colors shrink-0"
              >
                Explore all models <ArrowRight size={16} />
              </Link>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {displayCategories.map((cat, idx) => (
                <ScrollReveal
                  key={cat.slug}
                  y={24}
                  delay={(idx % 4) * 0.08}
                  className="h-full"
                >
                  <Link
                    href={`/category/${cat.slug}`}
                    className="group h-full bg-white rounded-2xl border border-gray-200/80 overflow-hidden hover:border-[#3A9AFF] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      {cat.thumbnail ? (
                        <div className="relative aspect-16/10 w-full bg-[#F1F5F9] overflow-hidden">
                          <Image
                            src={cat.thumbnail}
                            alt={cat.name.trim()}
                            fill
                            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 280px"
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      ) : (
                        <div className="px-5 pt-5">
                          <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#3A9AFF]/10 text-[#3A9AFF]">
                            <Package size={18} />
                          </span>
                        </div>
                      )}

                      <div className="p-5 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-base font-bold text-[#023047] group-hover:text-[#3A9AFF] transition-colors">
                            {cat.name.trim()}
                          </h3>
                          <ArrowRight
                            size={16}
                            className="text-gray-300 group-hover:text-[#3A9AFF] group-hover:translate-x-1 transition-all shrink-0"
                          />
                        </div>
                        {cat.description && (
                          <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">
                            {cat.description.replace(/\s+/g, " ").trim()}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="px-5 pb-5">
                      <span className="text-xs font-bold text-[#023047] group-hover:text-[#3A9AFF] inline-flex items-center gap-1">
                        View category <ArrowRight size={12} />
                      </span>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Verified Commercial Terms Notice */}
          <ScrollReveal y={24}>
            <div className="relative overflow-hidden bg-gradient-to-br from-[#023047] via-[#033A56] to-[#023047] text-white rounded-3xl p-7 md:p-10 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div
                aria-hidden="true"
                className="absolute -right-16 -bottom-16 w-64 h-64 bg-[#3A9AFF]/20 rounded-full blur-3xl pointer-events-none"
              />
              <div className="relative z-10 space-y-2.5 max-w-3xl">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7CC0FF]">
                  <CheckCircle2 size={16} />
                  <span>Commercial Terms & Compliance Verification</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-white">
                  SKU-level pricing, MOQ, samples, and compliance docs are
                  issued upon review
                </h2>
                <p className="text-sm md:text-base text-slate-200 leading-relaxed">
                  Because order minimums, wholesale pricing, sample policies,
                  regional warranty coverage, shipping lead times, and
                  model-specific test reports depend on SKU and destination
                  market, AMKOV confirms all commercial terms in writing after
                  reviewing your application.
                </p>
              </div>
              <a
                href="#apply"
                className="relative z-10 inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-xl bg-[#3A9AFF] hover:bg-white text-white hover:text-[#023047] font-bold text-sm transition-colors shrink-0 shadow-md"
              >
                Request Verified Terms <ArrowRight size={16} />
              </a>
            </div>
          </ScrollReveal>
        </section>

        {/* ========================================= */}
        {/* 3. DISTRIBUTOR APPLICATION FORM */}
        {/* ========================================= */}
        <section
          id="apply"
          className="main-container scroll-mt-24 pb-16 lg:pb-24"
        >
          <ScrollReveal y={24}>
            <DistributorApplicationForm
              categories={categories}
              products={products}
            />
          </ScrollReveal>
        </section>

        {/* ========================================= */}
        {/* 4. QUESTIONS + BUYER ROUTING LINKS */}
        {/* ========================================= */}
        <section className="main-container space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* FAQs */}
            <div className="lg:col-span-8 space-y-6">
              <ScrollReveal y={20} className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-1 rounded-full bg-[#3A9AFF]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#3A9AFF]">
                    Questions & Answers
                  </span>
                </div>
                <h2 className="text-3xl font-extrabold text-[#023047]">
                  Distributor Inquiry FAQs
                </h2>
              </ScrollReveal>

              <div className="space-y-4">
                {DISTRIBUTOR_FAQS.map((faq, idx) => (
                  <ScrollReveal
                    key={faq.question}
                    y={20}
                    delay={idx * 0.08}
                  >
                    <details
                      open={idx === 0}
                      className="group bg-white rounded-2xl border border-gray-200/80 shadow-2xs open:border-[#3A9AFF]/50 open:shadow-md transition-all"
                    >
                      <summary className="list-none cursor-pointer p-6 flex items-start justify-between gap-4 select-none">
                        <span className="text-base md:text-lg font-bold text-[#023047] flex items-start gap-2.5">
                          <HelpCircle
                            size={18}
                            className="text-[#3A9AFF] shrink-0 mt-1"
                          />
                          <span>{faq.question}</span>
                        </span>
                        <ChevronDown
                          size={18}
                          className="text-gray-400 group-open:rotate-180 group-open:text-[#3A9AFF] transition-transform duration-300 shrink-0 mt-1"
                        />
                      </summary>
                      <div className="px-6 pb-6 pl-13 text-sm text-gray-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    </details>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            {/* Direct Links & Secondary Contact */}
            <ScrollReveal
              x={20}
              delay={0.1}
              className="lg:col-span-4 lg:sticky lg:top-24"
            >
              <aside className="bg-[#023047] text-white rounded-3xl p-7 space-y-5 shadow-lg">
                <h3 className="text-xl font-extrabold">
                  Direct Commercial Contact
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Prefer to follow up directly or share a company profile with
                  our Shenzhen sales team?
                </p>
                <div className="space-y-3 text-sm">
                  <a
                    href="mailto:services@amkov.com"
                    className="flex items-center gap-3 text-slate-100 hover:text-[#7CC0FF] transition-colors"
                  >
                    <Mail size={17} className="text-[#3A9AFF] shrink-0" />
                    <span>services@amkov.com</span>
                  </a>
                  <a
                    href="tel:+8618926413822"
                    className="flex items-center gap-3 text-slate-100 hover:text-[#7CC0FF] transition-colors"
                  >
                    <Phone size={17} className="text-[#3A9AFF] shrink-0" />
                    <span>+86 18926413822</span>
                  </a>
                </div>
                <div className="pt-3 border-t border-white/15 space-y-2.5 text-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Related Routes
                  </p>
                  <ul className="space-y-2">
                    <li>
                      <Link
                        href="/products"
                        className="text-slate-200 hover:text-[#7CC0FF] inline-flex items-center gap-1.5"
                      >
                        Product Catalog <ArrowRight size={14} />
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/solution"
                        className="text-slate-200 hover:text-[#7CC0FF] inline-flex items-center gap-1.5"
                      >
                        OEM / ODM Solutions <ArrowRight size={14} />
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/support"
                        className="text-slate-200 hover:text-[#7CC0FF] inline-flex items-center gap-1.5"
                      >
                        Support & Troubleshooting <ArrowRight size={14} />
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/download"
                        className="text-slate-200 hover:text-[#7CC0FF] inline-flex items-center gap-1.5"
                      >
                        Manuals & Downloads <ArrowRight size={14} />
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/privacy-policy"
                        className="text-slate-200 hover:text-[#7CC0FF] inline-flex items-center gap-1.5"
                      >
                        Privacy Policy <ArrowRight size={14} />
                      </Link>
                    </li>
                  </ul>
                </div>
              </aside>
            </ScrollReveal>
          </div>
        </section>
      </div>
    </DistributionMotionProvider>
  );
}
