/**
 * Centralized URL and routing configuration for RoadRider (https://roadrider.in).
 *
 * External portal URLs and APK endpoints can also be overridden via Vite
 * environment variables:
 *   - VITE_MASTER_ADMIN_URL
 *   - VITE_VENDOR_WEB_URL
 *   - VITE_CUSTOMER_APK_URL
 *   - VITE_RIDER_APK_URL
 *   - VITE_VENDOR_APK_URL
 */

export const ROADRIDER_LINKS = {
  masterAdmin:
    import.meta.env.VITE_MASTER_ADMIN_URL ||
    "https://roadrider-master-panel-hazel.vercel.app",
  vendorWeb:
    import.meta.env.VITE_VENDOR_WEB_URL ||
    "https://roadrider-vendor-panel.vercel.app",
  customerApk:
    import.meta.env.VITE_CUSTOMER_APK_URL || "/downloads/customer.apk",
  riderApk: import.meta.env.VITE_RIDER_APK_URL || "/downloads/rider.apk",
  vendorApk: import.meta.env.VITE_VENDOR_APK_URL || "/downloads/vendor.apk",
} as const;

export const ROADRIDER_ROUTES = {
  home: "/",
  masterAdmin: "/master-admin",
  vendor: "/vendor",
  userApp: "/user-app",
  riderApp: "/rider-app",
  vendorApp: "/vendor-app",
  privacy: "/privacy",
  terms: "/terms",
} as const;

export const ROADRIDER_CONTACT = {
  domain: "https://roadrider.in",
  email: "support@roadrider.in",
  partnerEmail: "partners@roadrider.in",
  city: "India",
} as const;

/**
 * Checks whether an external portal URL has been configured with a valid http(s) origin.
 */
export function isConfiguredExternalUrl(url: string): boolean {
  if (!url) return false;
  if (
    url === "MASTER_ADMIN_VERCEL_URL" ||
    url === "VENDOR_VERCEL_URL" ||
    url.includes("YOUR_")
  ) {
    return false;
  }
  return /^https?:\/\//i.test(url);
}
