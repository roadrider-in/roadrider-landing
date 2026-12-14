import { Suspense, lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HomePage } from "@/pages/HomePage";
import { ROADRIDER_ROUTES } from "@/config/links";
import { useLenis } from "@/hooks/useLenis";

const AppDownloadPage = lazy(() =>
  import("@/pages/AppDownloadPage").then((m) => ({
    default: m.AppDownloadPage,
  }))
);
const PortalGatePage = lazy(() =>
  import("@/pages/PortalGatePage").then((m) => ({
    default: m.PortalGatePage,
  }))
);
const LegalPage = lazy(() =>
  import("@/pages/LegalPage").then((m) => ({ default: m.LegalPage }))
);

function AppShell() {
  useLenis();

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5F0] text-[#171514]">
      <Navbar />
      <div className="flex-1">
        <Suspense fallback={<div className="min-h-screen bg-[#F7F5F0]" />}>
          <Routes>
            <Route path={ROADRIDER_ROUTES.home} element={<HomePage />} />
            <Route
              path={ROADRIDER_ROUTES.userApp}
              element={<AppDownloadPage appKey="customer" />}
            />
            <Route
              path={ROADRIDER_ROUTES.riderApp}
              element={<AppDownloadPage appKey="rider" />}
            />
            <Route
              path={ROADRIDER_ROUTES.vendorApp}
              element={<AppDownloadPage appKey="vendor" />}
            />
            <Route
              path={ROADRIDER_ROUTES.vendor}
              element={<PortalGatePage portal="vendor" />}
            />
            <Route
              path={`${ROADRIDER_ROUTES.vendor}/*`}
              element={<PortalGatePage portal="vendor" />}
            />
            <Route
              path={ROADRIDER_ROUTES.masterAdmin}
              element={<PortalGatePage portal="master-admin" />}
            />
            <Route
              path={`${ROADRIDER_ROUTES.masterAdmin}/*`}
              element={<PortalGatePage portal="master-admin" />}
            />
            <Route
              path={ROADRIDER_ROUTES.privacy}
              element={<LegalPage type="privacy" />}
            />
            <Route
              path={ROADRIDER_ROUTES.terms}
              element={<LegalPage type="terms" />}
            />
            <Route
              path="*"
              element={<Navigate to={ROADRIDER_ROUTES.home} replace />}
            />
          </Routes>
        </Suspense>
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}
