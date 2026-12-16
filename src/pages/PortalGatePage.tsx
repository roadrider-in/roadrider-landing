import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Lock, Settings2, Store } from "lucide-react";
import {
  ROADRIDER_LINKS,
  ROADRIDER_ROUTES,
  isConfiguredExternalUrl,
} from "@/config/links";

interface PortalGatePageProps {
  portal: "vendor" | "master-admin";
}

export function PortalGatePage({ portal }: PortalGatePageProps) {
  const isVendor = portal === "vendor";
  const targetUrl = isVendor
    ? ROADRIDER_LINKS.vendorWeb
    : ROADRIDER_LINKS.masterAdmin;
  const configured = isConfiguredExternalUrl(targetUrl);

  useEffect(() => {
    // The real portal is served by a vercel.json rewrite, which only runs on a full
    // page load. If we got here via client-side navigation, reload once (guarded).
    if (import.meta.env.PROD) {
      try {
        const key = `rr-portal-reload:${window.location.pathname}`;
        if (!sessionStorage.getItem(key)) {
          sessionStorage.setItem(key, "1");
          window.location.replace(window.location.pathname + window.location.search);
          return;
        }
      } catch {
        /* sessionStorage unavailable: fall through to the gate page */
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title = isVendor
      ? "Vendor Web Portal | RoadRider"
      : "Master Admin Sign In | RoadRider";
  }, [isVendor]);

  return (
    <main className="min-h-[82vh] bg-[#F7F5F0] pt-32 pb-24">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#6E6762] hover:text-[#171514] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to RoadRider</span>
        </Link>

        <div className="mt-8 rounded-[2rem] border border-[#E5E0D8] bg-[#FFFDF9] p-8 shadow-[0_24px_60px_-32px_rgba(23,21,20,0.2)] sm:p-12">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#171514] text-white">
            {isVendor ? (
              <Store className="h-5 w-5 text-[#E8C5B5]" />
            ) : (
              <Lock className="h-5 w-5 text-[#E8C5B5]" />
            )}
          </div>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#B96846]">
            {isVendor ? "Business Partner Access" : "Authorized Operations Only"}
          </p>

          <h1 className="mt-2 font-display text-3xl font-bold text-[#171514] sm:text-4xl">
            {isVendor ? "RoadRider Vendor Web Portal" : "Master Admin Portal"}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#4A433E]">
            {isVendor
              ? "Access your standalone RoadRider Vendor dashboard to manage incoming orders, catalogs, operating hours, and payouts."
              : "This portal is restricted to authorized RoadRider operations personnel. Public registration is disabled."}
          </p>

          {configured ? (
            <div className="mt-8 space-y-4">
              <a
                href={targetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#C84B31] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#B23E26]"
              >
                <span>
                  Launch {isVendor ? "Vendor Web Portal" : "Master Admin"}
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="text-xs text-[#6E6762]">
                Configured destination:{" "}
                <code className="rounded bg-[#F7F5F0] px-1.5 py-0.5 font-mono">
                  {targetUrl}
                </code>
              </p>
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-[#E5E0D8] bg-[#F7F5F0] p-5 text-sm text-[#343434]">
              <div className="flex items-start gap-3">
                <Settings2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C84B31]" />
                <div className="space-y-2">
                  <p className="font-semibold text-[#171514]">
                    Vercel Reverse-Proxy / Portal URL Pending Configuration
                  </p>
                  <p className="text-xs leading-relaxed text-[#6E6762]">
                    In production on{" "}
                    <code className="font-mono text-[#171514]">
                      roadrider.in
                    </code>
                    , requests to{" "}
                    <code className="font-mono text-[#171514]">
                      {isVendor
                        ? ROADRIDER_ROUTES.vendor
                        : ROADRIDER_ROUTES.masterAdmin}
                    </code>{" "}
                    are served from your standalone Vercel deployment via{" "}
                    <code className="font-mono text-[#171514]">vercel.json</code>{" "}
                    rewrites. Update{" "}
                    <code className="font-mono text-[#171514]">
                      src/config/links.ts
                    </code>{" "}
                    and{" "}
                    <code className="font-mono text-[#171514]">vercel.json</code>{" "}
                    with your deployed{" "}
                    <code className="font-mono text-[#171514]">{targetUrl}</code>{" "}
                    before publishing.
                  </p>
                </div>
              </div>
            </div>
          )}

          {isVendor && (
            <div className="mt-8 border-t border-[#E5E0D8] pt-6 text-sm text-[#6E6762]">
              Need the mobile companion?{" "}
              <Link
                to={ROADRIDER_ROUTES.vendorApp}
                className="font-semibold text-[#C84B31] hover:underline"
              >
                Download the Vendor Android App
              </Link>
              .
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
