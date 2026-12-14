import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { ApkDownloadButton } from "@/components/ApkDownloadButton";
import { EDITORIAL_EASE } from "@/components/AnimatedSection";
import { ROADRIDER_APPS, ROADRIDER_APP_LIST, type AppKey } from "@/data/apps";

interface AppDownloadPageProps {
  appKey: AppKey;
}

export function AppDownloadPage({ appKey }: AppDownloadPageProps) {
  const app = ROADRIDER_APPS[appKey];
  const otherApps = ROADRIDER_APP_LIST.filter((item) => item.key !== appKey);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title = `${app.name} — Direct Android APK | RoadRider`;
  }, [app.name]);

  return (
    <main className="min-h-screen bg-[#F7F5F0] pt-28 pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Back Breadcrumb */}
        <Link
          to="/#download"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#6E6762] hover:text-[#171514] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to RoadRider</span>
        </Link>

        {/* Main App Showcase Card */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="mt-8 overflow-hidden rounded-[2.25rem] border border-[#E5E0D8] bg-[#FFFDF9] shadow-[0_32px_70px_-34px_rgba(23,21,20,0.22)]"
        >
          <div className="grid lg:grid-cols-12">
            {/* Left Details & Download Action */}
            <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-7 lg:p-14">
              <div>
                <div className="flex items-center gap-4">
                  <img
                    src={app.iconSrc}
                    alt={`${app.name} icon`}
                    className="h-16 w-16 rounded-2xl border border-[#E5E0D8] bg-[#171514] object-contain p-1.5 shadow-sm"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B96846]">
                      {app.audience}
                    </p>
                    <h1 className="font-display text-3xl font-bold text-[#171514] sm:text-4xl">
                      {app.name}
                    </h1>
                  </div>
                </div>

                {/* Metadata Badges */}
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {app.version && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#171514] px-3.5 py-1 font-mono text-xs font-medium text-white">
                      Release {app.version}
                    </span>
                  )}
                  {app.packageId && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E0D8] bg-[#F7F5F0] px-3.5 py-1 font-mono text-xs text-[#4A433E]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#C84B31]" />
                      {app.packageId}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E0D8] bg-white px-3.5 py-1 text-xs font-medium text-[#343434]">
                    <Smartphone className="h-3.5 w-3.5 text-[#B96846]" />
                    Android APK
                  </span>
                </div>

                <p className="mt-6 text-base leading-relaxed text-[#343434] sm:text-lg">
                  {app.description}
                </p>

                {/* Verified Highlights */}
                <div className="mt-8 space-y-3 border-t border-[#E5E0D8] pt-6">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6E6762]">
                    Included Capabilities
                  </h2>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {app.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#171514]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C84B31]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Primary Download CTA */}
              <div className="mt-10 border-t border-[#E5E0D8] pt-8">
                <ApkDownloadButton
                  apkUrl={app.apkUrl}
                  fileName={app.apkFileName}
                  label={`Download ${app.shortName} APK`}
                  variant="primary"
                />
                {app.androidCompatibility && (
                  <p className="mt-3 text-xs text-[#6E6762]">
                    Compatibility: {app.androidCompatibility}
                  </p>
                )}
              </div>
            </div>

            {/* Right Editorial Preview & Install Instructions */}
            <div className="flex flex-col justify-between bg-[#171514] p-8 text-white sm:p-10 lg:col-span-5">
              <div>
                <div className="overflow-hidden rounded-2xl border border-white/10">
                  <img
                    src={app.previewImageSrc}
                    alt={`${app.name} preview`}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>

                <div className="mt-8">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B96846]">
                    How to Install on Android
                  </h2>
                  <ol className="mt-4 space-y-4">
                    {app.installSteps.map((step, idx) => (
                      <li
                        key={step}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#D4CEC7]"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 font-mono text-xs font-semibold text-[#E8C5B5]">
                          {idx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs leading-relaxed text-[#ACA59E]">
                Direct APK distribution hosted via RoadRider (
                <span className="text-white">roadrider.in</span>). No GitHub
                account or third-party app store required.
              </div>
            </div>
          </div>
        </motion.div>

        {/* Cross-Navigation to Other RoadRider Apps */}
        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold text-[#171514]">
            Other RoadRider Apps
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {otherApps.map((other) => (
              <Link
                key={other.key}
                to={other.route}
                className="group flex items-center justify-between gap-4 rounded-3xl border border-[#E5E0D8] bg-[#FFFDF9] p-6 transition-all hover:border-[#171514]/30 hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={other.iconSrc}
                    alt={other.name}
                    className="h-12 w-12 rounded-2xl bg-[#171514] object-contain p-1"
                  />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B96846]">
                      {other.audience}
                    </p>
                    <p className="font-display text-lg font-bold text-[#171514]">
                      {other.name}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-[#6E6762] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C84B31]" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
