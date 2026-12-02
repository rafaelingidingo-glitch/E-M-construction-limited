"use client";

import { Reveal, ParallaxImage } from "@/components/site/motion";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image: string;
  alt: string;
}

// Image-led hero used at the top of every inner page
export function PageHero({ eyebrow, title, subtitle, image, alt }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden rounded-b-[1.75rem] bg-charcoal pt-28 sm:pt-32">
      <ParallaxImage src={image} alt={alt} amplitude={60} scale={1.2} priority />
      {/* readability overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/70"
        aria-hidden="true"
      />
      <div className="relative mx-auto flex min-h-[42vh] w-full max-w-6xl flex-col justify-end px-5 pb-14 sm:min-h-[48vh] sm:px-8 sm:pb-16">
        <Reveal direction="none">
          <p className="mb-3 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-cream">
            <span className="h-px w-8 bg-brand" aria-hidden="true" />
            {eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.08} direction="up">
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
        </Reveal>
        {subtitle && (
          <Reveal delay={0.16} direction="up">
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              {subtitle}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

// Small eyebrow + heading + optional description used across sections
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <Reveal direction="none">
        <p
          className={`mb-3 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] ${
            dark ? "text-cream" : "text-steel-deep"
          } ${align === "center" ? "justify-center" : ""}`}
        >
          <span className="h-px w-8 bg-brand" aria-hidden="true" />
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          className={`text-3xl font-bold leading-[1.12] sm:text-4xl lg:text-[2.6rem] ${
            dark ? "text-white" : "text-charcoal"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p
            className={`mt-4 text-base leading-relaxed ${
              dark ? "text-white/70" : "text-mutedtxt"
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
