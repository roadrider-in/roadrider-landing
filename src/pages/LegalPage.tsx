import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { ROADRIDER_CONTACT } from "@/config/links";

interface LegalPageProps {
  type: "privacy" | "terms";
}

export function LegalPage({ type }: LegalPageProps) {
  const isPrivacy = type === "privacy";

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title = isPrivacy
      ? "Privacy Policy | RoadRider"
      : "Terms & Conditions | RoadRider";
  }, [isPrivacy]);

  return (
    <main className="min-h-screen bg-[#F7F5F0] pt-32 pb-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#6E6762] hover:text-[#171514] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to RoadRider</span>
        </Link>

        <article className="mt-8 rounded-[2rem] border border-[#E5E0D8] bg-[#FFFDF9] p-8 sm:p-12 space-y-8">
          <header className="border-b border-[#E5E0D8] pb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B96846]">
              RoadRider Legal
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold text-[#171514] sm:text-4xl">
              {isPrivacy ? "Privacy Policy" : "Terms and Conditions"}
            </h1>
            <p className="mt-2 text-xs text-[#6E6762]">
              Effective: 2026 &bull; Applicable to roadrider.in and RoadRider
              mobile applications
            </p>
          </header>

          {isPrivacy ? (
            <div className="space-y-6 text-sm leading-relaxed text-[#343434] sm:text-base">
              <section className="space-y-2">
                <h2 className="font-display text-lg font-bold text-[#171514]">
                  1. Information We Collect
                </h2>
                <p>
                  RoadRider collects only the information necessary to deliver
                  rides, restaurant orders, grocery fulfillment, and courier
                  deliveries—such as contact details, delivery addresses, live
                  location coordinates when granted by the user, and order
                  transaction records.
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="font-display text-lg font-bold text-[#171514]">
                  2. Location &amp; Device Permissions
                </h2>
                <p>
                  Location access enables nearby restaurant and store discovery,
                  pickup pin placement, and live dispatch tracking. You may
                  control location and notification permissions at any time from
                  your device settings.
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="font-display text-lg font-bold text-[#171514]">
                  3. Payments &amp; Security
                </h2>
                <p>
                  Prepaid digital checkouts are processed through authorized
                  payment gateways. RoadRider applies server-side verification
                  and role-based access controls to protect account, merchant,
                  and order data.
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="font-display text-lg font-bold text-[#171514]">
                  4. Contact
                </h2>
                <p>
                  For privacy questions or data requests, reach out to{" "}
                  <a
                    href={`mailto:${ROADRIDER_CONTACT.email}`}
                    className="font-medium text-[#C84B31] underline"
                  >
                    {ROADRIDER_CONTACT.email}
                  </a>
                  .
                </p>
              </section>
            </div>
          ) : (
            <div className="space-y-6 text-sm leading-relaxed text-[#343434] sm:text-base">
              <section className="space-y-2">
                <h2 className="font-display text-lg font-bold text-[#171514]">
                  1. Platform Scope
                </h2>
                <p>
                  RoadRider operates a unified urban technology platform
                  connecting customers, independent ride and delivery partners,
                  and participating local businesses for mobility, food,
                  grocery, and intra-city parcel deliveries.
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="font-display text-lg font-bold text-[#171514]">
                  2. Orders, Rides &amp; Courier Guidelines
                </h2>
                <p>
                  Users agree to provide accurate pickup/drop details and comply
                  with prohibited-item restrictions displayed within RoadRider
                  Courier before dispatch confirmation.
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="font-display text-lg font-bold text-[#171514]">
                  3. Partner &amp; Portal Access
                </h2>
                <p>
                  Vendor onboarding and operations portals are governed by
                  verification requirements, applicable merchant agreements, and
                  authorized account credentials. Unauthorized access to
                  administrative portals is strictly prohibited.
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="font-display text-lg font-bold text-[#171514]">
                  4. Support
                </h2>
                <p>
                  Questions regarding these terms may be directed to{" "}
                  <a
                    href={`mailto:${ROADRIDER_CONTACT.email}`}
                    className="font-medium text-[#C84B31] underline"
                  >
                    {ROADRIDER_CONTACT.email}
                  </a>
                  .
                </p>
              </section>
            </div>
          )}
        </article>
      </div>
    </main>
  );
}
