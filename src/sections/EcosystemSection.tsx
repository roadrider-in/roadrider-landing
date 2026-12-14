import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Bike, Smartphone, Store } from "lucide-react";
import {
  AnimatedSection,
  MaskedHeading,
  RevealImage,
} from "@/components/AnimatedSection";
import {
  ROADRIDER_LINKS,
  ROADRIDER_ROUTES,
  isConfiguredExternalUrl,
} from "@/config/links";

export function EcosystemSection() {
  return (
    <section
      id="ecosystem"
      className="bg-[#171514] py-20 text-white sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-14 max-w-3xl lg:mb-20">
          <AnimatedSection className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#B96846]">
            The Ecosystem
          </AnimatedSection>
          <MaskedHeading
            lines={["One ecosystem.", "Built for everyone."]}
            className="font-display text-4xl font-bold leading-[1.04] text-white sm:text-5xl lg:text-6xl"
          />
          <AnimatedSection delay={0.14}>
            <p className="mt-5 text-base leading-relaxed text-[#ACA59E] sm:text-lg">
              Every journey on RoadRider connects three essential groups—people
              moving through their city, riders keeping neighborhoods moving,
              and local businesses growing digital storefronts.
            </p>
          </AnimatedSection>
        </div>

        {/* Three Distinctive Storytelling Panels */}
        <div className="space-y-8 lg:space-y-10">
          {/* 1. CUSTOMERS */}
          <AnimatedSection className="overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#231F1D] via-[#1C1917] to-[#171514]">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="p-8 sm:p-10 lg:col-span-6 lg:p-14">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E8C5B5]">
                  <Smartphone className="h-4 w-4 text-[#C84B31]" />
                  <span>Customers</span>
                </div>
                <h3 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                  Your city, at your fingertips.
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#C9C2BA]">
                  Switch seamlessly between booking an everyday ride, ordering
                  from local restaurants, picking up groceries, or sending a
                  city parcel—with live map tracking and clear status updates.
                </p>
                <div className="mt-8">
                  <Link
                    to={ROADRIDER_ROUTES.userApp}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#C84B31] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#D45B37]"
                  >
                    <span>Download Customer App</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="p-4 sm:p-6 lg:col-span-6 lg:p-8">
                <RevealImage
                  src="/images/hero-urban-mobility.jpg"
                  alt="Everyday urban commuter riding cleanly through a sunlit Indian street"
                  className="aspect-[16/10] rounded-2xl border border-white/10"
                />
              </div>
            </div>
          </AnimatedSection>

          {/* 2 & 3: DELIVERY PARTNERS & BUSINESS PARTNERS */}
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
            {/* DELIVERY PARTNERS */}
            <AnimatedSection
              delay={0.08}
              className="group flex flex-col justify-between overflow-hidden rounded-[2rem] bg-[#F7F5F0] text-[#171514]"
            >
              <div className="p-8 sm:p-10">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#B96846]">
                  <Bike className="h-4 w-4 text-[#C84B31]" />
                  <span>Delivery Partners</span>
                </div>
                <h3 className="mt-4 font-display text-3xl font-bold leading-tight text-[#171514]">
                  Your journey. Your opportunity.
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#4A433E]">
                  Connect with ride, restaurant, grocery, and courier dispatches
                  across your city through a focused Android partner app built
                  for clear navigation and reliable trip handoffs.
                </p>
                <div className="mt-7">
                  <Link
                    to={ROADRIDER_ROUTES.riderApp}
                    className="group/btn inline-flex items-center gap-2.5 rounded-full bg-[#171514] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#2C2826]"
                  >
                    <span>Join as a Rider</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="px-4 pb-4">
                <RevealImage
                  src="/images/ecosystem-rider.jpg"
                  alt="RoadRider delivery and ride partner standing beside a commuter scooter at golden hour"
                  className="aspect-[4/3] rounded-[1.5rem]"
                  imgClassName="object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </AnimatedSection>

            {/* BUSINESS PARTNERS */}
            <AnimatedSection
              delay={0.14}
              className="group flex flex-col justify-between overflow-hidden rounded-[2rem] border border-white/12 bg-[#231F1D] text-white"
            >
              <div className="px-4 pt-4">
                <RevealImage
                  src="/images/ecosystem-vendor.jpg"
                  alt="Local Indian store owner behind a sunlit contemporary storefront counter"
                  className="aspect-[4/3] rounded-[1.5rem]"
                  imgClassName="object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-8 sm:p-10">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#B96846]">
                  <Store className="h-4 w-4 text-[#C84B31]" />
                  <span>Business Partners</span>
                </div>
                <h3 className="mt-4 font-display text-3xl font-bold leading-tight text-white">
                  Grow your business with RoadRider.
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#C9C2BA]">
                  Built for local restaurants, neighborhood grocers, wholesale
                  suppliers, and dark stores—accept paid incoming orders,
                  manage inventory and hours, and track payouts effortlessly.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    to={ROADRIDER_ROUTES.vendorApp}
                    className="group/btn inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#171514] transition-all hover:bg-[#F7F5F0]"
                  >
                    <span>Become a Vendor</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                  <a
                    href={
                      isConfiguredExternalUrl(ROADRIDER_LINKS.vendorWeb)
                        ? ROADRIDER_LINKS.vendorWeb
                        : ROADRIDER_ROUTES.vendor
                    }
                    {...(isConfiguredExternalUrl(ROADRIDER_LINKS.vendorWeb)
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-5 py-3.5 text-sm font-medium text-white transition-colors hover:border-white/50 hover:bg-white/10"
                  >
                    <span>Vendor Web Portal</span>
                    <ArrowUpRight className="h-4 w-4 text-[#B96846]" />
                  </a>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
