import { Compass } from "lucide-react";
import {
  AnimatedSection,
  MaskedHeading,
  ParallaxFrame,
  RevealImage,
} from "@/components/AnimatedSection";

export function IntroSection() {
  return (
    <section
      id="about"
      className="relative bg-[#F7F5F0] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Photograph */}
          <div className="lg:col-span-5">
            <div className="relative">
              <ParallaxFrame offset={24} className="rounded-3xl">
                <RevealImage
                  src="/images/lifestyle-ecosystem.jpg"
                  alt="Sunlit Indian neighborhood street connecting local cafes, shops, and daily city movement"
                  className="aspect-[3/4] rounded-3xl shadow-[0_28px_60px_-24px_rgba(23,21,20,0.28)]"
                />
              </ParallaxFrame>

              {/* Subtle Editorial Caption Card */}
              <AnimatedSection
                delay={0.22}
                yOffset={16}
                className="mt-4 flex items-center justify-between border-t border-[#171514]/12 pt-4 text-xs text-[#6E6762]"
              >
                <span className="font-medium uppercase tracking-[0.16em] text-[#171514]">
                  Aapke Safar Ka Saarthi
                </span>
                <span>Built for Indian cities</span>
              </AnimatedSection>
            </div>
          </div>

          {/* Right Editorial Narrative */}
          <div className="lg:col-span-7 lg:pl-6">
            <AnimatedSection className="mb-5 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#B96846]">
              <Compass className="h-4 w-4 text-[#C84B31]" aria-hidden="true" />
              <span>The RoadRider Philosophy</span>
            </AnimatedSection>

            <MaskedHeading
              lines={["More than mobility.", "A connected lifestyle."]}
              className="font-display text-4xl font-bold leading-[1.06] text-[#171514] sm:text-5xl lg:text-6xl"
            />

            <AnimatedSection delay={0.14} className="mt-8 space-y-5">
              <p className="text-lg leading-relaxed text-[#343434] sm:text-xl">
                City life moves in interconnected rhythms—your morning commute,
                afternoon meals from a neighborhood kitchen, evening pantry
                restocks, and an urgent parcel sent across town.
              </p>
              <p className="text-base leading-relaxed text-[#6E6762] sm:text-lg">
                RoadRider brings everyday rides, local restaurants, daily
                groceries, and point-to-point courier logistics into one
                cohesive platform. Move freely, support neighborhood merchants,
                and manage what matters without switching between disconnected
                apps.
              </p>
            </AnimatedSection>

            {/* Editorial Four-Pillar Summary */}
            <AnimatedSection
              delay={0.24}
              className="mt-10 grid grid-cols-2 gap-6 border-t border-[#171514]/12 pt-8 sm:grid-cols-4"
            >
              {[
                { name: "Mobility", note: "Everyday city rides" },
                { name: "Dining", note: "Local restaurants" },
                { name: "Essentials", note: "Daily groceries" },
                { name: "Parcels", note: "City courier" },
              ].map((pillar) => (
                <div key={pillar.name}>
                  <p className="font-display text-base font-bold text-[#171514]">
                    {pillar.name}
                  </p>
                  <p className="mt-1 text-xs text-[#6E6762]">{pillar.note}</p>
                </div>
              ))}
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
