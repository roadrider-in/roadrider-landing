import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ChevronDown,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AnimatedSection,
  EDITORIAL_EASE,
  MaskedHeading,
} from "@/components/AnimatedSection";
import { ApkDownloadButton } from "@/components/ApkDownloadButton";
import { ROADRIDER_APP_LIST, type AppKey } from "@/data/apps";

export function DownloadSection() {
  const [openGuideKey, setOpenGuideKey] = useState<AppKey | null>("customer");

  return (
    <section
      id="download"
      className="bg-[#FFFDF9] py-20 sm:py-28 lg:py-36 border-b border-[#E5E0D8]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 flex flex-col gap-6 lg:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <AnimatedSection className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B96846]">
              <Smartphone className="h-4 w-4 text-[#C84B31]" />
              <span>Direct Android Downloads</span>
            </AnimatedSection>
            <MaskedHeading
              lines={["Take RoadRider", "with you."]}
              className="font-display text-4xl font-bold leading-[1.04] text-[#171514] sm:text-5xl lg:text-6xl"
            />
          </div>

          <AnimatedSection delay={0.12} className="max-w-md">
            <p className="text-base leading-relaxed text-[#6E6762]">
              Download official RoadRider Android APK packages directly from{" "}
              <span className="font-medium text-[#171514]">roadrider.in</span>
              —no external developer portals or third-party redirects required.
            </p>
          </AnimatedSection>
        </div>

        {/* Three App Experiences */}
        <div className="grid gap-8 lg:grid-cols-3">
          {ROADRIDER_APP_LIST.map((app, index) => {
            const isGuideOpen = openGuideKey === app.key;

            return (
              <AnimatedSection
                key={app.key}
                delay={index * 0.08}
                className="flex flex-col justify-between overflow-hidden rounded-[2rem] border border-[#E5E0D8] bg-[#F7F5F0] shadow-[0_20px_50px_-30px_rgba(23,21,20,0.18)]"
              >
                <div>
                  {/* Visual Header */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#171514]">
                    <img
                      src={app.previewImageSrc}
                      alt={app.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover opacity-85 transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171514]/90 via-[#171514]/25 to-transparent" />

                    {/* App Icon & Version Pill */}
                    <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={app.iconSrc}
                          alt={`${app.name} icon`}
                          className="h-12 w-12 rounded-2xl border border-white/20 bg-[#171514] object-contain p-1 shadow-lg"
                        />
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E8C5B5]">
                            {app.audience}
                          </p>
                          <h3 className="font-display text-lg font-bold text-white">
                            {app.shortName}
                          </h3>
                        </div>
                      </div>

                      {app.version && (
                        <span className="rounded-full border border-white/20 bg-[#171514]/75 px-3 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-md">
                          {app.version}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7">
                    <p className="font-display text-lg font-semibold text-[#171514]">
                      {app.tagline}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4A433E]">
                      {app.description}
                    </p>

                    {app.packageId && (
                      <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-mono text-[#6E6762] border border-[#E5E0D8]">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#C84B31]" />
                        <span>{app.packageId}</span>
                      </div>
                    )}

                    {/* Installation Steps Toggle */}
                    <div className="mt-6 border-t border-[#171514]/10 pt-4">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenGuideKey(isGuideOpen ? null : app.key)
                        }
                        aria-expanded={isGuideOpen}
                        className="flex w-full items-center justify-between text-left text-xs font-semibold uppercase tracking-[0.14em] text-[#343434] hover:text-[#C84B31] transition-colors cursor-pointer"
                      >
                        <span>Android Installation Guide</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-300 ${
                            isGuideOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isGuideOpen && (
                          <motion.ol
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{
                              duration: 0.32,
                              ease: EDITORIAL_EASE,
                            }}
                            className="overflow-hidden pt-3 space-y-2 text-xs leading-relaxed text-[#6E6762]"
                          >
                            {app.installSteps.map((step, stepIdx) => (
                              <li key={step} className="flex gap-2">
                                <span className="font-mono font-semibold text-[#C84B31]">
                                  {stepIdx + 1}.
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </motion.ol>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="space-y-3 border-t border-[#E5E0D8] bg-white/70 p-6 sm:p-7">
                  <ApkDownloadButton
                    apkUrl={app.apkUrl}
                    fileName={app.apkFileName}
                    label={`Download ${app.shortName} APK`}
                    variant={app.key === "customer" ? "primary" : "dark"}
                    fullWidth
                  />

                  <Link
                    to={app.route}
                    className="flex items-center justify-center gap-1.5 py-1.5 text-xs font-semibold text-[#4A433E] hover:text-[#C84B31] transition-colors"
                  >
                    <span>View dedicated {app.shortName} page</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
