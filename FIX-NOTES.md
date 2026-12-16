# d-fix: kya badla (landing repo)

Changed files (same paths as repo, overwrite karo):
- vercel.json: destinations ab `<panel>/vendor/...` aur `<panel>/master-admin/...` pe jaate hain (sub-app base path ke saath match).
  Plus `/master-panel` -> `/master-admin` redirect.
- src/sections/BusinessAccessSection.tsx: "Web Portals" section ke dono buttons bhi same-origin /vendor aur /master-admin pe (pehle vercel.app new tab).
- src/sections/EcosystemSection.tsx: "Vendor Web Portal" button bhi same-origin /vendor pe.
- src/components/Footer.tsx: Vendor Web Portal / Operations Console links ab `roadrider.in/vendor` aur
  `/master-admin` pe jaate hain (pehle vercel.app URL new tab mein khulta tha).
- src/pages/PortalGatePage.tsx: agar client-side nav se yahan aa gaye to production mein ek baar hard reload
  (taaki rewrite chale; loop guard ke saath).
- src/components/ApkDownloadButton.tsx: public user ko dev wala message nahi, simple message.
- .env.example: public releases repo wale APK URL examples.

NOT touched (aap kar rahe ho): src/config/links.ts, vite config.

## Sub-apps mein ye 3 cheezein chahiye (vendor panel ka example)
1. vite.config.ts
   base: '/vendor/',
   build: { outDir: 'dist/vendor' },   // taaki /vendor/index.html aur /vendor/assets/* seedhe serve hon
2. Router: <BrowserRouter basename="/vendor">
3. Panel repo ke root mein vercel.json = subapp-vercel-json/vendor-panel.vercel.json
   (Vercel project ka Output Directory `dist` hi rehne do.)

Master panel: same, bas '/vendor' ki jagah '/master-admin' (file: master-panel.vercel.json).

Check: sub-app ka direct URL `https://roadrider-vendor-panel.vercel.app/vendor/` khulna chahiye. Wo khule to
roadrider.in/vendor bhi khulega.
