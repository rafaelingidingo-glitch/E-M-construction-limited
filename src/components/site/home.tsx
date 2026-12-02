"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  PackageCheck,
  HardHat,
  HeartHandshake,
  BadgeCheck,
  Truck,
  MapPin,
  Layers,
} from "lucide-react";
import {
  IMAGES,
  PRODUCTS,
  PROJECTS,
  SERVICES,
  WA_QUOTE,
  waProduct,
  type PageId,
} from "@/lib/site-data";
import { Reveal, StaggerGroup, StaggerItem, ParallaxImage } from "@/components/site/motion";
import { SectionHeading } from "@/components/site/page-hero";

interface HomeProps {
  onNavigate: (page: PageId) => void;
}

// ================================================================
// HERO — replicates the referenced ui.jpg design
// ================================================================

function Hero({ onNavigate }: HomeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.4]);

  return (
    <section ref={ref} className="relative px-2 pt-2 sm:px-3 sm:pt-3" aria-label="Welcome">
      <div className="relative overflow-hidden rounded-[1.5rem] bg-steel sm:rounded-[2rem]">
        {/* Parallax background photo */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.img
            src={IMAGES.heroBuilding}
            alt="Modern commercial building facade against a clear sky"
            style={{ y: bgY, scale: 1.18 }}
            className="absolute inset-0 h-full w-full object-cover will-change-transform"
          />
        </div>
        <motion.div
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 bg-gradient-to-b from-[#0b1f33]/45 via-[#0b1f33]/20 to-[#132738]/80"
          aria-hidden="true"
        />

        {/* Content */}
        <motion.div
          style={{ y: contentY }}
          className="relative flex min-h-[86vh] flex-col justify-end px-5 pb-8 pt-28 sm:min-h-[90vh] sm:px-9 sm:pb-10 lg:px-12"
        >
          <div className="max-w-3xl">
            <Reveal direction="none">
              <p className="mb-4 flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/90 sm:text-xs">
                <span className="h-px w-9 bg-brand" aria-hidden="true" />
                E&amp;M Construction Company Limited
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="text-[2.6rem] font-bold leading-[1.05] text-white sm:text-6xl lg:text-[4.4rem]">
                Building Quality.
                <br />
                Delivering Excellence.
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                Reliable construction services and quality building materials to
                support your projects from foundation to completion.
              </p>
            </Reveal>
          </div>

          {/* Bottom row — info cards + CTA (matches ui.jpg) */}
          <div className="mt-9 flex flex-col gap-4 lg:mt-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="grid gap-3 sm:grid-cols-2 lg:max-w-xl">
              <Reveal delay={0.3} className="h-full">
                <div className="flex h-full items-start gap-3.5 rounded-2xl bg-charcoal p-4 shadow-[0_10px_30px_rgba(0,0,0,0.25)] sm:p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-cream">
                    <PackageCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-sm font-semibold text-white sm:text-base">
                      Quality Materials
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/65 sm:text-[13px]">
                      From foundation to roof, we support your build with
                      dependable, quality-assured building materials.
                    </p>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.4} className="h-full">
                <div className="flex h-full items-start gap-3.5 rounded-2xl bg-brand p-4 shadow-[0_10px_30px_rgba(244,115,33,0.35)] sm:p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-sm font-semibold text-white sm:text-base">
                      Construction Safety
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/85 sm:text-[13px]">
                      Ensuring the safety of our employees and the security of
                      every site we work on, every single day.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.5} direction="none" className="flex items-center justify-between gap-4 lg:justify-end">
              {/* Orange tab accent (ui.jpg detail) */}
              <span
                className="hidden h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white shadow-lg lg:flex"
                aria-hidden="true"
              >
                <ArrowDown className="h-5 w-5" />
              </span>
              <button
                onClick={() => onNavigate("services")}
                className="group flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-charcoal shadow-[0_10px_30px_rgba(0,0,0,0.28)] transition-all duration-200 hover:bg-cream"
              >
                Explore Now
                <ArrowUpRight
                  className="h-4 w-4 text-brand transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </Reveal>
          </div>
        </motion.div>

        {/* Vertical scroll indicator (ui.jpg detail) */}
        <div
          className="absolute right-5 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex"
          aria-hidden="true"
        >
          <span className="text-[10px] font-semibold tracking-[0.3em] text-white/70">01</span>
          <span className="h-14 w-px bg-white/40" />
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
        </div>
      </div>
    </section>
  );
}

// ================================================================
// COMPANY INTRODUCTION
// ================================================================

function Introduction({ onNavigate }: HomeProps) {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="intro-heading">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Photo with brand accents */}
        <Reveal direction="right" className="relative">
          <div className="absolute -left-3 -top-3 h-24 w-24 rounded-3xl bg-cream sm:h-28 sm:w-28" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[1.75rem] shadow-[0_20px_50px_rgba(34,34,34,0.12)]">
            <img
              src={IMAGES.introWorkers}
              alt="Construction workers placing concrete on site"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-4 -right-3 flex items-center gap-2.5 rounded-2xl bg-charcoal px-4 py-3 text-white shadow-xl sm:-right-5">
            <HardHat className="h-5 w-5 text-brand" aria-hidden="true" />
            <span className="text-xs font-medium leading-tight sm:text-sm">
              Construction services
              <br />
              <span className="text-white/60">&amp; materials supply</span>
            </span>
          </div>
        </Reveal>

        {/* Copy */}
        <div>
          <SectionHeading
            eyebrow="Who We Are"
            title="Your Trusted Partner in Construction."
            description="E&M Construction Company Limited is a Tanzanian construction company dedicated to delivering reliable construction services and supplying quality building materials. From residential homes to commercial and civil works, we support our clients through every stage of the build — from foundation to completion."
          />
          <Reveal delay={0.24}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-mutedtxt">
              Our team combines practical site experience with dependable material
              supply, so your project gets the right workmanship and the right
              materials at the right time.
            </p>
          </Reveal>
          <Reveal delay={0.32}>
            <button
              onClick={() => onNavigate("about")}
              className="group mt-7 inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand"
            >
              Learn More
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ================================================================
// SERVICES
// ================================================================

function ServicesSection({ onNavigate }: HomeProps) {
  return (
    <section className="bg-cream py-16 sm:py-24" aria-labelledby="services-heading">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="What We Do"
            title="Our Services"
            description="Construction services and material supply working together — so your project moves forward without delays."
          />
          <Reveal delay={0.2}>
            <button
              onClick={() => onNavigate("services")}
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-charcoal/20 px-5 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:border-charcoal hover:bg-white"
            >
              All Services
              <ArrowUpRight className="h-4 w-4 text-brand" aria-hidden="true" />
            </button>
          </Reveal>
        </div>

        <StaggerGroup className="mt-10 grid gap-5 md:grid-cols-3" stagger={0.14}>
          {SERVICES.map((service) => (
            <StaggerItem key={service.slug} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-white shadow-[0_6px_24px_rgba(34,34,34,0.06)] transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(34,34,34,0.12)]">
                <div className="relative overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-charcoal"
                  >
                    Service
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-lg font-bold text-charcoal sm:text-xl">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-mutedtxt">
                    {service.short}
                  </p>
                  <button
                    onClick={() => onNavigate("services")}
                    className="group/link mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-brand"
                  >
                    Learn More
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

// ================================================================
// BUILDING MATERIALS
// ================================================================

function MaterialsSection() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="materials-heading">
      <SectionHeading
        eyebrow="Building Materials"
        title="Quality Materials for Every Stage of Your Build."
        description="From cement and steel to roofing, bricks, sand and timber — we supply the essentials your project depends on. Request a price and we will respond promptly."
        align="center"
      />

      <StaggerGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.1}>
        {PRODUCTS.map((product) => (
          <StaggerItem key={product.id} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-black/5 bg-lightgrey transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(34,34,34,0.12)]">
              <div className="relative overflow-hidden rounded-t-[1.5rem]">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-base font-bold text-charcoal sm:text-lg">
                  {product.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-mutedtxt">
                  {product.description}
                </p>
                <a
                  href={waProduct(product.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-charcoal px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand"
                >
                  Request Price
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}

// ================================================================
// WHY CHOOSE US — sticky scrolling section
// ================================================================

const VALUE_POINTS = [
  {
    icon: BadgeCheck,
    title: "Quality-Focused Solutions",
    text: "We pay attention to detail on every build, using sound construction methods and quality materials that stand the test of time.",
    accent: "bg-cream",
    iconColor: "text-brand",
  },
  {
    icon: Truck,
    title: "Reliable Material Supply",
    text: "Our materials supply keeps your site moving — cement, steel, roofing, bricks, sand and timber delivered dependably when you need them.",
    accent: "bg-sage",
    iconColor: "text-charcoal",
  },
  {
    icon: HardHat,
    title: "Professional Service",
    text: "From first enquiry to project completion, you deal with a team that communicates clearly, plans properly and respects your site.",
    accent: "bg-steel",
    iconColor: "text-white",
  },
  {
    icon: HeartHandshake,
    title: "Customer-Focused Approach",
    text: "Every project is different. We listen to what you need and shape our services and supply around your goals, timeline and budget.",
    accent: "bg-charcoal",
    iconColor: "text-brand",
  },
];

function WhyChooseUs() {
  return (
    <section className="bg-lightgrey py-16 sm:py-24" aria-labelledby="why-heading">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        {/* Sticky heading column */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="A Partner You Can Build On."
            description="Choosing the right construction partner is about trust. Here is what working with E&M Construction Company Limited gives you."
          />
          <Reveal delay={0.2}>
            <a
              href={WA_QUOTE}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              Discuss Your Project
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        {/* Scrolling value cards */}
        <div className="flex flex-col gap-5">
          {VALUE_POINTS.map((point, i) => (
            <Reveal key={point.title} delay={i * 0.06}>
              <article className="group flex items-start gap-5 rounded-[1.5rem] bg-white p-5 shadow-[0_6px_24px_rgba(34,34,34,0.05)] transition-all duration-300 hover:shadow-[0_16px_40px_rgba(34,34,34,0.10)] sm:p-7">
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${point.accent} ${point.iconColor} transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-14`}
                >
                  <point.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-charcoal sm:text-xl">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mutedtxt sm:text-[15px]">
                    {point.text}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ================================================================
// FEATURED PROJECTS — editorial gallery
// ================================================================

function FeaturedProjects({ onNavigate }: HomeProps) {
  const featured = PROJECTS.slice(0, 5);
  const [first, second, ...rest] = featured;

  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="projects-heading">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Work We Are Proud Of."
          description="A selection of images representing the type of projects we undertake. Authentic E&M project photographs will be featured as they become available."
        />
        <Reveal delay={0.2}>
          <button
            onClick={() => onNavigate("projects")}
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-charcoal/20 px-5 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:border-charcoal hover:bg-lightgrey"
          >
            View All Projects
            <ArrowUpRight className="h-4 w-4 text-brand" aria-hidden="true" />
          </button>
        </Reveal>
      </div>

      {/* Editorial layout: large feature + supporting grid */}
      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        <Reveal direction="right" className="lg:row-span-2">
          <figure className="group relative h-full min-h-[320px] overflow-hidden rounded-[1.5rem] lg:min-h-[560px]">
            <img
              src={first.image}
              alt={first.name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" aria-hidden="true" />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
              <div>
                <span className="rounded-full bg-brand px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                  {first.category}
                </span>
                <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                  {first.name}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-white/70 sm:text-sm">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {first.location}
                </p>
              </div>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal direction="left">
          <figure className="group relative h-full min-h-[260px] overflow-hidden rounded-[1.5rem]">
            <img
              src={second.image}
              alt={second.name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" aria-hidden="true" />
            <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-charcoal">
                {second.category}
              </span>
              <h3 className="mt-2.5 text-lg font-bold text-white sm:text-xl">
                {second.name}
              </h3>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-white/70">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {second.location}
              </p>
            </figcaption>
          </figure>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-3">
          {rest.slice(0, 3).map((project, i) => (
            <Reveal key={project.id} delay={0.08 * i}>
              <figure className="group relative h-full min-h-[180px] overflow-hidden rounded-[1.5rem]">
                <img
                  src={project.image}
                  alt={project.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" aria-hidden="true" />
                <figcaption className="absolute inset-x-0 bottom-0 p-4">
                  <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-charcoal">
                    {project.category}
                  </span>
                  <h3 className="mt-2 text-sm font-bold text-white">{project.name}</h3>
                  <p className="mt-0.5 text-[11px] text-white/70">{project.location}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal delay={0.1}>
        <p className="mt-6 flex items-center gap-2 text-xs text-mutedtxt">
          <Layers className="h-3.5 w-3.5 text-steel-deep" aria-hidden="true" />
          The photographs above are representative imagery, not claimed as completed E&amp;M projects.
        </p>
      </Reveal>
    </section>
  );
}

// ================================================================
// CTA
// ================================================================

function CtaSection({ onNavigate }: HomeProps) {
  return (
    <section className="px-5 pb-16 sm:px-8 sm:pb-24" aria-labelledby="cta-heading">
      <div className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-[2rem] bg-charcoal px-6 py-14 text-center sm:px-12 sm:py-20">
        {/* soft brand glow accents */}
        <div className="absolute -left-20 -top-24 h-64 w-64 rounded-full bg-brand/20 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-28 -right-16 h-72 w-72 rounded-full bg-sage/15 blur-3xl" aria-hidden="true" />

        <Reveal direction="none" className="relative">
          <p className="mb-3 flex items-center justify-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-cream">
            <span className="h-px w-8 bg-brand" aria-hidden="true" />
            Get In Touch
            <span className="h-px w-8 bg-brand" aria-hidden="true" />
          </p>
          <h2
            id="cta-heading"
            className="mx-auto max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl"
          >
            Let&apos;s Build Something Great Together.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/70">
            Have a construction project or need quality building materials? Get
            in touch with our team today.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              onClick={() => onNavigate("contact")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-brand-dark sm:w-auto"
            >
              Request a Quote
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href={WA_QUOTE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10 sm:w-auto"
            >
              Chat on WhatsApp
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ================================================================
// HOME PAGE
// ================================================================

export function Home(props: HomeProps) {
  return (
    <>
      <Hero {...props} />
      <Introduction {...props} />
      <ServicesSection {...props} />
      <MaterialsSection />
      <WhyChooseUs />
      <FeaturedProjects {...props} />
      <CtaSection {...props} />
    </>
  );
}
