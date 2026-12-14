import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import {
  AnimatedSection,
  EDITORIAL_EASE,
  MaskedHeading,
  RevealImage,
} from "@/components/AnimatedSection";
import { ROADRIDER_ROUTES } from "@/config/links";
import { ROADRIDER_SERVICES } from "@/data/services";

export function ServicesSection() {
  const shouldReduceMotion = useReducedMotion();
  const [ride, food, grocery, courier] = ROADRIDER_SERVICES;

  return (
    <section
      id="services"
      className="bg-[#FFFDF9] py-20 sm:py-28 lg:py-36 border-t border-[#E5E0D8]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 flex flex-col gap-6 lg:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <AnimatedSection className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#B96846]">
              Our Services
            </AnimatedSection>
            <MaskedHeading
              lines={["Everything moves", "with RoadRider."]}
              className="font-display text-4xl font-bold leading-[1.04] text-[#171514] sm:text-5xl lg:text-6xl"
            />
          </div>
          <AnimatedSection delay={0.12} className="max-w-md">
            <p className="text-base leading-relaxed text-[#6E6762]">
              Four essential urban experiences engineered into one unified
              customer app—each tailored for how people and goods move across
              Indian neighborhoods.
            </p>
          </AnimatedSection>
        </div>

        <div className="space-y-12 lg:space-y-16">
          {/* 01 — ROADRIDER RIDE: Full-bleed Dark Editorial Showcase */}
          <article
            id="service-ride"
            className="group relative overflow-hidden rounded-[2rem] bg-[#171514] text-white shadow-[0_32px_70px_-30px_rgba(23,21,20,0.45)]"
          >
            <div className="grid items-stretch lg:grid-cols-12">
              <div className="relative min-h-[280px] sm:min-h-[360px] lg:col-span-7">
                <RevealImage
                  src={ride.image}
                  alt={ride.imageAlt}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171514] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#171514]" />
              </div>

              <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-5 lg:p-12">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7DAEFF]">
                      {ride.index} &bull; {ride.label}
                    </span>
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: ride.accent }}
                    />
                  </div>
                  <h3 className="mt-5 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                    {ride.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#C9C2BA] sm:text-base">
                    {ride.description}
                  </p>

                  <ul className="mt-7 space-y-3 border-t border-white/10 pt-6">
                    {ride.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-sm text-[#EFEAE2]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7DAEFF]" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <Link
                    to={ROADRIDER_ROUTES.userApp}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#7DAEFF]"
                  >
                    <span>Book rides on RoadRider</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </article>

          {/* 02 & 03 — ROADRIDER FOOD & ROADRIDER GROCERY: Asymmetric Editorial Split */}
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* 02 — FOOD (7 cols, editorial horizontal card with warm terracotta framing) */}
            <motion.article
              id="service-food"
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              className="group overflow-hidden rounded-[2rem] border border-[#E5E0D8] bg-[#F7F5F0] lg:col-span-7"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <RevealImage
                  src={food.image}
                  alt={food.imageAlt}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute left-5 top-5 rounded-full bg-[#171514]/85 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                  {food.index} &bull; {food.label}
                </div>
              </div>

              <div className="p-7 sm:p-10">
                <h3 className="font-display text-3xl font-bold leading-tight text-[#171514] sm:text-4xl">
                  {food.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#6E6762]">
                  {food.description}
                </p>
                <div className="mt-7 grid gap-3 border-t border-[#171514]/10 pt-6 sm:grid-cols-3">
                  {food.capabilities.map((cap) => (
                    <div
                      key={cap}
                      className="rounded-2xl bg-white px-4 py-3 text-xs font-medium leading-snug text-[#343434] border border-[#E5E0D8]/80"
                    >
                      {cap}
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>

            {/* 03 — GROCERY (5 cols, offset vertical editorial card in fresh muted sage tone) */}
            <motion.article
              id="service-grocery"
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              className="group overflow-hidden rounded-[2rem] border border-[#D7E6DA] bg-[#EFF6F0] lg:col-span-5 lg:mt-14"
            >
              <div className="p-7 sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1E8E3E]">
                    {grocery.index} &bull; {grocery.label}
                  </span>
                  <span className="h-2.5 w-2.5 rounded-full bg-[#1E8E3E]" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold leading-tight text-[#171514] sm:text-3xl">
                  {grocery.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4D5B51] sm:text-base">
                  {grocery.description}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {grocery.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2.5 text-sm text-[#171514]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1E8E3E]" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="px-4 pb-4">
                <RevealImage
                  src={grocery.image}
                  alt={grocery.imageAlt}
                  className="aspect-[4/3] rounded-[1.35rem]"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
            </motion.article>
          </div>

          {/* 04 — ROADRIDER COURIER: Architectural Warm Sand Split Band */}
          <article
            id="service-courier"
            className="group overflow-hidden rounded-[2rem] border border-[#E5DDD2] bg-[#EFE9DF]"
          >
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="p-8 sm:p-10 lg:col-span-6 lg:p-14">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#171514] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
                  <span>{courier.index}</span>
                  <span className="text-[#E87518]">&bull;</span>
                  <span>{courier.label}</span>
                </div>

                <h3 className="mt-6 font-display text-3xl font-bold leading-tight text-[#171514] sm:text-4xl">
                  {courier.title}
                </h3>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-[#4A433E]">
                  {courier.description}
                </p>

                <div className="mt-8 space-y-3 border-t border-[#171514]/12 pt-6">
                  {courier.capabilities.map((cap, idx) => (
                    <div
                      key={cap}
                      className="flex items-center gap-3 text-sm font-medium text-[#171514]"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E87518]/15 font-mono text-xs font-bold text-[#C25D0E]">
                        {idx + 1}
                      </span>
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 sm:p-6 lg:col-span-6 lg:p-8">
                <RevealImage
                  src={courier.image}
                  alt={courier.imageAlt}
                  className="aspect-[4/3] rounded-2xl shadow-[0_24px_45px_-20px_rgba(23,21,20,0.22)]"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
