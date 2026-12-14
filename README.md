# RoadRider — Official Website (`https://roadrider.in`)

> **One Platform. Every Journey.**  
> *Move freely. Live conveniently. Everything you need, closer than ever.*

This is the standalone official website for **RoadRider**, built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, Lenis smooth scrolling, and Lucide React.

---

## 1. Routes & Application Structure

| Route | Purpose |
|---|---|
| `/` | Main RoadRider Editorial Landing Page |
| `/user-app` | RoadRider Customer Android App download & installation guide |
| `/rider-app` | RoadRider Rider Android App download & installation guide |
| `/vendor-app` | RoadRider Vendor Android App download & installation guide |
| `/vendor` | RoadRider Vendor Web Portal (rewritten at edge via `vercel.json` to existing Vercel deployment) |
| `/master-admin` | RoadRider Master Admin Portal (authorized sign-in only; edge-rewritten via `vercel.json`) |
| `/privacy` | Privacy Policy |
| `/terms` | Terms & Conditions |

### Directory Layout

```text
├── public/
│   ├── downloads/          # Local APK drop-in folder + hosting guide
│   ├── images/             # Editorial photography & official RoadRider icons
│   └── favicon.png
├── src/
│   ├── assets/             # Official RoadRider logo
│   ├── components/         # Navbar, Footer, BrandLogo, ApkDownloadButton, AnimatedSection
│   ├── config/
│   │   └── links.ts        # Centralized ROADRIDER_LINKS & route constants
│   ├── data/
│   │   ├── apps.ts         # Verified Customer, Rider, and Vendor app metadata
│   │   └── services.ts     # Ride, Food, Grocery, and Courier capabilities
│   ├── hooks/
│   │   └── useLenis.ts     # Lenis smooth scroll with prefers-reduced-motion support
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── AppDownloadPage.tsx
│   │   ├── PortalGatePage.tsx
│   │   └── LegalPage.tsx
│   ├── sections/           # Hero, Intro, Services, Ecosystem, Why, Download, BusinessAccess
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
└── vercel.json
```

---

## 2. Centralized URL Configuration

All portal and APK URLs live in `src/config/links.ts`:

```ts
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
```

Configured live portal destinations:
- **Master Admin:** `https://roadrider-master-panel-hazel.vercel.app`
- **Vendor Web:** `https://roadrider-vendor-panel.vercel.app`

---

## 3. Vercel Reverse-Proxy Architecture (`/vendor` & `/master-admin`)

`vercel.json` is configured with edge rewrites so requests under `https://roadrider.in/vendor` and `https://roadrider.in/master-admin` proxy to your existing Vercel deployments:

```json
{
  "source": "/vendor",
  "destination": "https://roadrider-vendor-panel.vercel.app/"
},
{
  "source": "/vendor/:path*",
  "destination": "https://roadrider-vendor-panel.vercel.app/:path*"
}
```

*(And matching rewrites for `/master-admin` → `https://roadrider-master-panel-hazel.vercel.app/`.)*

### Important Changes Required in Existing Portal Repositories

Because the existing Vendor Web and Master Admin applications were built independently for root domains (`/`), serving them cleanly under sub-paths (`/vendor/*` and `/master-admin/*`) requires small base-path updates in those separate repositories (do **not** leave them expecting root `/assets/`):

1. **Vite `base` & Asset Paths**
   - In Vendor Web (`vite.config.ts`), `base` currently resolves to `"/"`. Compiled HTML therefore requests `/assets/index-*.js` and `/roadrider-delivery-logo.png` from root `/`, which would collide with `roadrider.in` landing assets.
   - Update `vite.config.ts` in the Vendor repo to:
     ```ts
     base: "/vendor/",
     ```
     (and `base: "/master-admin/"` in the Master Admin repo), and ensure `<link rel="manifest" href="./manifest.json" />` / icon paths in `index.html` use relative or `/vendor/...` paths.

2. **Router & Deep-Link Handling**
   - Vendor Web currently uses a custom `NavigationContext.jsx` (`SCREEN_TO_PATH` with root paths like `"/signin"`, `"/dashboard"`, `"/orders/incoming"`). When running under `roadrider.in/vendor`, update `extractPathFromUrl` and `window.history.pushState` in that repository to strip/prepend a `BASE_PATH = "/vendor"` prefix so browser refreshes on `/vendor/orders/incoming` resolve correctly.
   - For Master Admin (if using React Router), set `<BrowserRouter basename="/master-admin">`.

3. **SPA Fallback & Refresh Behavior**
   - Keep a catch-all SPA rewrite in each upstream Vercel project (`"source": "/(.*)", "destination": "/index.html"`) so direct navigation or browser refresh on `/vendor/dashboard` or `/master-admin/orders` never returns 404.

4. **API Requests & Authentication Cookies / Storage**
   - **Supabase Auth (`localStorage`):** Both portals will share the `https://roadrider.in` origin when proxied under `/vendor` and `/master-admin`. If both apps use the same Supabase project ref, configure distinct `auth.storageKey` values in each app's Supabase client (e.g., `roadrider-vendor-auth` and `roadrider-admin-auth`) so a Vendor session never overwrites a Master Admin session in the same browser.
   - **Cookies:** If any backend API sets session cookies, ensure cookie `Path=/vendor` or `Path=/master-admin` (or `Path=/` with `SameSite=Lax; Secure`) matches the proxied domain, and keep API calls targeting explicit `https://...supabase.co` URLs or prefixed `/vendor/api/*` endpoints.

*(Alternative if you prefer zero edits to the upstream repos: connect custom subdomains `vendor.roadrider.in` and `admin.roadrider.in` directly to those Vercel projects and point `ROADRIDER_LINKS.vendorWeb` and `ROADRIDER_LINKS.masterAdmin` to those subdomains.)*

---

## 4. APK Download Hosting Strategy

Individual download pages (`/user-app`, `/rider-app`, `/vendor-app`) and the homepage download section serve direct Android APK downloads without sending users to GitHub.

### Handling Large APKs (>50 MB / >100 MB)

- GitHub rejects files >100 MB, and Vercel static deployments enforce deployment size limits.
- If your release APKs (such as the Customer APK) exceed repository/Vercel limits:
  1. Upload `customer.apk`, `rider.apk`, and `vendor.apk` to **Cloudflare R2**, **AWS S3**, **Vercel Blob**, or a public **Supabase Storage** bucket.
  2. Either:
     - **Keep `roadrider.in/downloads/*.apk` URLs** by adding a `vercel.json` rewrite:
       ```json
       {
         "source": "/downloads/:file*",
         "destination": "https://your-r2-or-blob-domain.example/downloads/:file*"
       }
       ```
     - **Or** set `VITE_CUSTOMER_APK_URL`, `VITE_RIDER_APK_URL`, and `VITE_VENDOR_APK_URL` directly in Vercel Environment Variables.
- For smaller APKs that fit comfortably in static assets, you may place them directly in `public/downloads/customer.apk`, `public/downloads/rider.apk`, and `public/downloads/vendor.apk`.

---

## 5. Local Development & Verification

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Type-check & create production build
npm run build

# Preview production bundle locally
npm run preview
```

---

## 6. Pushing to GitHub

```bash
git init
git add .
git commit -m "feat: official RoadRider website (roadrider.in)"
git branch -M main
git remote add origin https://github.com/<YOUR_ORG_OR_USER>/roadrider-website.git
git push -u origin main
```

---

## 7. Deploying to Vercel

1. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
2. Import your `roadrider-website` GitHub repository.
3. Keep the detected **Vite** preset (`Build Command: npm run build`, `Output Directory: dist`).
4. Add Environment Variables if overriding links externally:
   - `VITE_MASTER_ADMIN_URL`
   - `VITE_VENDOR_WEB_URL`
   - `VITE_CUSTOMER_APK_URL`
   - `VITE_RIDER_APK_URL`
   - `VITE_VENDOR_APK_URL`
5. Update `vercel.json` rewrite destinations with your actual Master Admin and Vendor Vercel deployment URLs.
6. Click **Deploy**.

---

## 8. Connecting `roadrider.in` Custom Domain

1. In your Vercel project, open **Settings → Domains**.
2. Add `roadrider.in` and `www.roadrider.in` (redirect `www.roadrider.in` → `roadrider.in`).
3. In your domain registrar's DNS panel, configure the records Vercel displays:
   - **Apex (`@` / `roadrider.in`)**: `A` record pointing to `76.76.21.21` (or Vercel's current recommended apex IP shown in the dashboard).
   - **`www` subdomain**: `CNAME` record pointing to `cname.vercel-dns.com`.
4. Wait for DNS propagation and automatic Let's Encrypt SSL provisioning in Vercel (`Valid Configuration` badge).
