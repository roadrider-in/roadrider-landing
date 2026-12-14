# RoadRider APK Downloads Directory

Place your signed release Android APK binaries in this directory for direct local/CDN serving:

- `public/downloads/customer.apk` (Customer App)
- `public/downloads/rider.apk` (Rider App)
- `public/downloads/vendor.apk` (Vendor App)

## Important Note on File Sizes (GitHub & Vercel Limits)

- **GitHub** blocks files larger than **100 MB** (and warns above 50 MB).
- **Vercel** static/serverless deployment bundles have per-file and total deployment upload limits (typically 100 MB per deployment on Hobby or large-file edge limits).

If any RoadRider APK (such as `customer.apk`, which is ~96 MB) exceeds repository or Vercel static bundle limits:

1. Upload the `.apk` files to **Cloudflare R2**, **AWS S3**, **Supabase Storage (public bucket)**, or **Vercel Blob**.
2. Keep the download experience on `https://roadrider.in/downloads/customer.apk` by adding a rewrite in `vercel.json`:
   ```json
   {
     "source": "/downloads/:file*",
     "destination": "https://YOUR_CDN_BUCKET_URL/downloads/:file*"
   }
   ```
   Or set `VITE_CUSTOMER_APK_URL`, `VITE_RIDER_APK_URL`, and `VITE_VENDOR_APK_URL` in `.env` / Vercel Environment Variables (and `src/config/links.ts`).
