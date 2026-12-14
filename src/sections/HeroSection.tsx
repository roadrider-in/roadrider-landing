import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowRight, Download } from "lucide-react";
import {
  EDITORIAL_EASE,
  MaskedHeading,
} from "@/components/AnimatedSection";
import { scrollToTarget } from "@/hooks/useLenis";

const HERO_PILLARS = [
  { label: "Ride", target: "#service-ride" },
  { label: "Food", target: "#service-food" },
  { label: "Grocery", target: "#service-grocery" },
  { label: "Courier", target: "#service-courier" },
];

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.25]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#171514] text-white"
    >
      {/* Background Cinematic Photography with Subtle Parallax */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <motion.img
          src="/images/hero-urban-mobility.jpg"
          alt="RoadRider commuter gliding along a sunlit contemporary Indian boulevard"
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.25, ease: EDITORIAL_EASE }}
          className="h-full w-full object-cover object-[62%_center] sm:object-center"
          loading="eager"
          decoding="async"
        />
        {/* Layered Editorial Scrims for Rich Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#171514]/92 via-[#171514]/65 to-[#171514]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171514] via-transparent to-[#171514]/55" />
      </motion.div>

      {/* Top Spacer for Fixed Navbar */}
      <div className="h-24 sm:h-28" aria-hidden="true" />

      {/* Main Editorial Content */}
      <motion.div
        style={shouldReduceMotion ? undefined : { opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16"
      >
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EDITORIAL_EASE }}
            className="mb-6 inline-flex items-center gap-3"
          >
            <span className="h-[1.5px] w-8 bg-[#C84B31]" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E8C5B5]">
              One Platform. Every Journey.
            </span>
          </motion.div>

          {/* Headline */}
          <MaskedHeading
            as="h1"
            immediate
            delay={0.18}
            lines={["One city.", "Endless possibilities."]}
            className="font-display text-5xl font-bold leading-[1.02] tracking-[-0.035em] text-white sm:text-6xl md:text-7xl lg:text-[5.25rem]"
          />

          {/* Supporting Message */}
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.42, ease: EDITORIAL_EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#E3DDD6] sm:text-lg md:text-xl"
          >
            From everyday rides to doorstep deliveries, discover a smarter way
            to move, connect and experience your city.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.56, ease: EDITORIAL_EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollToTarget("#services")}
              className="group inline-flex items-center gap-3 rounded-full bg-[#C84B31] px-7 py-4 text-sm font-semibold text-white shadow-[0_18px_38px_-12px_rgba(200,75,49,0.7)] transition-all duration-300 hover:bg-[#D45B37] active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Explore RoadRider</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => scrollToTarget("#download")}
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-white/50 hover:bg-white/18 active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C84B31]"
            >
              <Download
                className="h-4 w-4 text-[#E8C5B5] transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
              <span>Download App</span>
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Editorial Strip */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.72, ease: EDITORIAL_EASE }}
        className="relative z-10 border-t border-white/12 bg-[#171514]/55 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-wide text-[#C9C2BA]">
            Move freely. Live conveniently. Everything you need, closer than
            ever.
          </p>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {HERO_PILLARS.map((pillar, idx) => (
              <button
                key={pillar.target}
                type="button"
                onClick={() => scrollToTarget(pillar.target)}
                className="group inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-[#EFEAE2] transition-all hover:border-[#C84B31]/60 hover:bg-[#C84B31]/20 hover:text-white cursor-pointer"
              >
                <span className="font-mono text-[10px] text-[#B96846]">
                  0{idx + 1}
                </span>
                <span>{pillar.label}</span>
                <ArrowDownRight className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
