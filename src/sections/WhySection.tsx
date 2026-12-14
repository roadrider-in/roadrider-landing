import { AnimatedSection, MaskedHeading } from "@/components/AnimatedSection";

const STORY_PILLARS = [
  {
    number: "01",
    tag: "Unified Platform",
    title: "Multiple services, zero friction.",
    description:
      "Move across everyday rides, restaurant meals, daily groceries, and city courier deliveries from a single RoadRider customer interface—no separate accounts or fragmented workflows.",
  },
  {
    number: "02",
    tag: "Everyday Convenience",
    title: "Context-aware local experiences.",
    description:
      "Live location awareness surfaces nearby restaurants, active grocery stores, transit pickup points, and accurate route previews tailored to where you are right now.",
  },
  {
    number: "03",
    tag: "Local Commerce",
    title: "Built with neighborhood businesses.",
    description:
      "Local restaurants, grocery shops, and wholesale suppliers gain dedicated digital tools for live order alerts, catalog control, operating hours, and direct settlements.",
  },
  {
    number: "04",
    tag: "Modern Architecture",
    title: "Real-time operational coordination.",
    description:
      "From live GPS tracking and automated store-open guards to verified Razorpay checkout and instant vendor order sync, every step is built for clarity and reliability.",
  },
  {
    number: "05",
    tag: "Human-First Design",
    title: "Simple digital experiences.",
    description:
      "Clean, warm interfaces crafted for real Indian urban conditions—quick to learn for first-time merchants, clear for riders on the road, and effortless for daily customers.",
  },
];

export function WhySection() {
  return (
    <section className="bg-[#F7F5F0] py-20 sm:py-28 lg:py-36 border-b border-[#E5E0D8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <AnimatedSection className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#B96846]">
                Why RoadRider
              </AnimatedSection>
              <MaskedHeading
                lines={["Designed around", "everyday life."]}
                className="font-display text-4xl font-bold leading-[1.05] text-[#171514] sm:text-5xl"
              />
              <AnimatedSection delay={0.14}>
                <p className="mt-6 text-base leading-relaxed text-[#6E6762] sm:text-lg">
                  Instead of separating mobility from local commerce, RoadRider
                  connects everyday transport, neighborhood stores, and city
                  dispatch into one dependable digital layer.
                </p>
              </AnimatedSection>

              <AnimatedSection
                delay={0.22}
                className="mt-10 rounded-3xl border border-[#E5E0D8] bg-[#FFFDF9] p-6 sm:p-7"
              >
                <p className="font-display text-lg font-semibold text-[#171514]">
                  “Move freely. Live conveniently. Everything you need, closer
                  than ever.”
                </p>
                <p className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-[#B96846]">
                  RoadRider Brand Promise
                </p>
              </AnimatedSection>
            </div>
          </div>

          {/* Right Storytelling Timeline / Chapters */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#171514]/12 border-t border-b border-[#171514]/12">
              {STORY_PILLARS.map((pillar, idx) => (
                <AnimatedSection
                  key={pillar.number}
                  delay={idx * 0.05}
                  className="group py-8 sm:py-10 transition-colors"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-8">
                    <div className="flex items-center gap-3 sm:w-40 sm:shrink-0 sm:flex-col sm:items-start sm:gap-1">
                      <span className="font-mono text-sm font-semibold text-[#C84B31]">
                        {pillar.number}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6E6762]">
                        {pillar.tag}
                      </span>
                    </div>

                    <div className="flex-1">
                      <h3 className="font-display text-2xl font-bold text-[#171514] transition-colors group-hover:text-[#C84B31]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-base leading-relaxed text-[#4A433E]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
