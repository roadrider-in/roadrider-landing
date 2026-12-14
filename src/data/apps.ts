import { ROADRIDER_LINKS, ROADRIDER_ROUTES } from "@/config/links";

export type AppKey = "customer" | "rider" | "vendor";

export interface RoadRiderAppInfo {
  key: AppKey;
  route: string;
  name: string;
  shortName: string;
  audience: string;
  tagline: string;
  description: string;
  packageId: string | null;
  version: string | null;
  androidCompatibility: string | null;
  apkUrl: string;
  apkFileName: string;
  iconSrc: string;
  previewImageSrc: string;
  accentColor: string;
  highlights: string[];
  installSteps: string[];
}

export const ROADRIDER_APPS: Record<AppKey, RoadRiderAppInfo> = {
  customer: {
    key: "customer",
    route: ROADRIDER_ROUTES.userApp,
    name: "RoadRider Customer App",
    shortName: "Customer App",
    audience: "For everyday users",
    tagline: "Rides, food, groceries, and courier in one place.",
    description:
      "Book everyday rides with live route tracking, order meals from local restaurants, shop daily groceries from nearby stores, and send point-to-point city parcels from a single mobile app.",
    packageId: "com.roadrider.userapp",
    version: "v1.0.36",
    androidCompatibility: "Android mobile devices (Location & Notification permissions supported)",
    apkUrl: ROADRIDER_LINKS.customerApk,
    apkFileName: "roadrider-customer.apk",
    iconSrc: "/images/roadrider-app-icon.png",
    previewImageSrc: "/images/hero-urban-mobility.jpg",
    accentColor: "#C84B31",
    highlights: [
      "Unified switcher across Ride, Food, Grocery, and Courier",
      "Live GPS pickup detection and interactive route preview",
      "Real-time order and ride tracking from dispatch to doorstep",
      "Integrated Razorpay & digital checkout with order status updates",
    ],
    installSteps: [
      "Tap Download Customer APK below to save the installer directly to your Android device.",
      "Open the downloaded file from your browser downloads or Android Files app.",
      "If prompted, allow your browser or file manager to install apps from this source in Android Settings.",
      "Confirm installation, launch RoadRider, and grant location access for nearby services.",
    ],
  },
  rider: {
    key: "rider",
    route: ROADRIDER_ROUTES.riderApp,
    name: "RoadRider Rider App",
    shortName: "Rider App",
    audience: "For delivery & ride partners",
    tagline: "Your journey. Your opportunity.",
    description:
      "Built for independent ride and delivery partners operating across RoadRider's network—receive nearby ride, food, grocery, and parcel dispatches with clear route navigation and earnings visibility.",
    packageId: null,
    version: null,
    androidCompatibility: "Android mobile devices (GPS & background location for active dispatches)",
    apkUrl: ROADRIDER_LINKS.riderApk,
    apkFileName: "roadrider-rider.apk",
    iconSrc: "/images/roadrider-app-icon.png",
    previewImageSrc: "/images/ecosystem-rider.jpg",
    accentColor: "#B96846",
    highlights: [
      "Receive incoming ride, food, grocery, and courier dispatch requests",
      "Turn-by-turn pickup and drop location coordination",
      "Clear trip and delivery status progression at every milestone",
      "Partner earnings and active shift visibility in one interface",
    ],
    installSteps: [
      "Tap Download Rider APK below to download the Android package directly from roadrider.in.",
      "Select the completed APK file in your device notification shade or Downloads folder.",
      "Enable installation from trusted browser/file source when prompted by Android.",
      "Sign in with your partner credentials to go online and accept dispatches.",
    ],
  },
  vendor: {
    key: "vendor",
    route: ROADRIDER_ROUTES.vendorApp,
    name: "RoadRider Vendor App",
    shortName: "Vendor App",
    audience: "For business partners",
    tagline: "Grow your business with RoadRider.",
    description:
      "A dedicated partner app for restaurants, grocery stores, wholesale suppliers, and dark store teams—manage incoming paid orders, menus, inventory, operating hours, and settlements on the move.",
    packageId: "in.roadrider.vendor",
    version: "v1.0.0",
    androidCompatibility: "Android mobile & tablet devices (Camera & Location supported for KYC & store setup)",
    apkUrl: ROADRIDER_LINKS.vendorApk,
    apkFileName: "roadrider-vendor.apk",
    iconSrc: "/images/roadrider-vendor-icon.png",
    previewImageSrc: "/images/ecosystem-vendor.jpg",
    accentColor: "#1E8E3E",
    highlights: [
      "Real-time incoming order alerts with instant accept and preparation flows",
      "Menu, catalog, pricing, and low-stock inventory controls",
      "Guided merchant onboarding with KYC, store photos, and bank setup",
      "Operating hours, delivery radius settings, and payout tracking",
    ],
    installSteps: [
      "Tap Download Vendor APK below to save the RoadRider Vendor installer directly.",
      "Open the APK from your Android Downloads folder to begin installation.",
      "Approve install permission for your browser or file manager if requested by Android.",
      "Open RoadRider Vendor to sign in or complete merchant onboarding.",
    ],
  },
};

export const ROADRIDER_APP_LIST: RoadRiderAppInfo[] = [
  ROADRIDER_APPS.customer,
  ROADRIDER_APPS.rider,
  ROADRIDER_APPS.vendor,
];
