import { ArrowUpRight, Lock, Store } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import {
  ROADRIDER_LINKS,
  ROADRIDER_ROUTES,
  isConfiguredExternalUrl,
} from "@/config/links";

export function BusinessAccessSection() {
  const vendorConfigured = isConfiguredExternalUrl(ROADRIDER_LINKS.vendorWeb);
  const adminConfigured = isConfiguredExternalUrl(ROADRIDER_LINKS.masterAdmin);

  return (
    <section
      aria-label="Business and Operations Portal Access"
      className="bg-[#EFEAE2] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="rounded-[2rem] border border-[#171514]/10 bg-[#FFFDF9] p-8 sm:p-10 lg:p-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B96846]">
                Web Portals
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#171514] sm:text-3xl">
                Business &amp; operations access.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6E6762] sm:text-base">
                Registered merchants can manage live orders, menus, and store
                availability from the Vendor Web Portal. Platform administration
                is restricted to authorized RoadRider operations personnel.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              {/* Vendor Web Portal */}
              <a
                href={
                  vendorConfigured
                    ? ROADRIDER_LINKS.vendorWeb
                    : ROADRIDER_ROUTES.vendor
                }
                {...(vendorConfigured
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#171514] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#2E2A28]"
              >
                <Store className="h-4 w-4 text-[#E8C5B5]" aria-hidden="true" />
                <span>Vendor Web Portal</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* Master Admin Portal — Discreet authorized sign-in only (no public registration) */}
              <a
                href={
                  adminConfigured
                    ? ROADRIDER_LINKS.masterAdmin
                    : ROADRIDER_ROUTES.masterAdmin
                }
                {...(adminConfigured
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#171514]/20 bg-white px-5 py-3.5 text-sm font-medium text-[#343434] transition-all hover:border-[#171514] hover:text-[#171514]"
              >
                <Lock className="h-3.5 w-3.5 text-[#6E6762]" aria-hidden="true" />
                <span>Master Admin Sign In</span>
                <ArrowUpRight className="h-4 w-4 text-[#6E6762] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
