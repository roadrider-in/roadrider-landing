export interface RoadRiderService {
  id: "ride" | "food" | "grocery" | "courier";
  index: string;
  label: string;
  title: string;
  subtitle: string;
  description: string;
  capabilities: string[];
  image: string;
  imageAlt: string;
  accent: string;
  softBg: string;
}

export const ROADRIDER_SERVICES: RoadRiderService[] = [
  {
    id: "ride",
    index: "01",
    label: "ROADRIDER RIDE",
    title: "Convenient everyday mobility.",
    subtitle: "Move through your city without friction.",
    description:
      "Pin your live pickup location, search destinations and transit hubs, preview your route and fare upfront, and follow your rider in real time until arrival.",
    capabilities: [
      "Live GPS pickup & Google Places search",
      "Quick access to saved destinations & transit hubs",
      "Transparent route calculation & live ride tracking",
    ],
    image: "/images/service-ride.jpg",
    imageAlt: "RoadRider urban two-wheeler commuting smoothly at dusk",
    accent: "#1769E8",
    softBg: "#EFF5FF",
  },
  {
    id: "food",
    index: "02",
    label: "ROADRIDER FOOD",
    title: "Discover and order from local restaurants.",
    subtitle: "Neighborhood kitchens, delivered warm.",
    description:
      "Explore curated local restaurants near your active location, customize dishes, check out smoothly with digital payments, and track every step from kitchen confirmation to doorstep.",
    capabilities: [
      "Location-aware local restaurant discovery",
      "Detailed menus, item customization & instant cart",
      "Live order preparation & rider handoff updates",
    ],
    image: "/images/service-food.jpg",
    imageAlt: "Artisanal Indian dishes served in stoneware and terracotta bowls",
    accent: "#C84B31",
    softBg: "#FCEBE6",
  },
  {
    id: "grocery",
    index: "03",
    label: "ROADRIDER GROCERY",
    title: "Everyday essentials delivered conveniently.",
    subtitle: "Fresh pantry staples, sorted by category.",
    description:
      "Browse organized grocery categories and nearby dark-store or neighborhood grocer inventory—from fresh produce to daily household staples—delivered straight to your home.",
    capabilities: [
      "Nearest store & dark-store catalog matching",
      "Clean category browsing & quick basket controls",
      "Real-time inventory availability & doorstep delivery",
    ],
    image: "/images/service-grocery.jpg",
    imageAlt: "Fresh greens, mangoes, citrus and pantry essentials in a market tote",
    accent: "#1E8E3E",
    softBg: "#EDF7F0",
  },
  {
    id: "courier",
    index: "04",
    label: "ROADRIDER COURIER",
    title: "Send packages with convenience.",
    subtitle: "Point-to-point city parcel movement.",
    description:
      "Schedule reliable intra-city pickups and drops between homes, offices, and local storefronts—with clear route selection, item guidelines, and end-to-end live parcel tracking.",
    capabilities: [
      "Flexible pickup and drop address selection",
      "Clear prohibited-items guidance & transparent dispatch",
      "Dedicated live courier tracking from pickup to handoff",
    ],
    image: "/images/service-courier.jpg",
    imageAlt: "Sealed matte kraft parcel resting on a sunlit travertine desk",
    accent: "#E87518",
    softBg: "#FFF4EB",
  },
];
