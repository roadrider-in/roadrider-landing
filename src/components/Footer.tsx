import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowUpRight, Mail } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import {
  ROADRIDER_CONTACT,
  ROADRIDER_LINKS,
  ROADRIDER_ROUTES,
  isConfiguredExternalUrl,
} from "@/config/links";
import { scrollToTarget } from "@/hooks/useLenis";

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  function goToSection(sectionId: string) {
    if (location.pathname === "/") {
      scrollToTarget(sectionId);
    } else {
      navigate(`/${sectionId}`);
      window.setTimeout(() => scrollToTarget(sectionId), 120);
    }
  }

  return (
    <footer
      id="contact"
      className="bg-[#171514] text-[#F7F5F0] border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" aria-label="RoadRider Home" className="inline-block">
              <BrandLogo height={46} />
            </Link>
            <p className="font-display text-lg font-semibold text-white">
              One Platform. Every Journey.
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#ACA59E]">
              Move freely. Live conveniently. Everything you need, closer than
              ever—connecting everyday rides, local restaurants, daily
              groceries, and city courier deliveries across India.
            </p>
            <div className="pt-2 space-y-2 text-sm text-[#D4CEC7]">
              <a
                href={`mailto:${ROADRIDER_CONTACT.email}`}
                className="inline-flex items-center gap-2 hover:text-[#C84B31] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#C84B31]" aria-hidden="true" />
                <span>{ROADRIDER_CONTACT.email}</span>
              </a>
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B96846]">
                Services
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#D4CEC7]">
                <li>
                  <button
                    type="button"
                    onClick={() => goToSection("#service-ride")}
                    className="editorial-link hover:text-white cursor-pointer"
                  >
                    RoadRider Ride
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => goToSection("#service-food")}
                    className="editorial-link hover:text-white cursor-pointer"
                  >
                    RoadRider Food
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => goToSection("#service-grocery")}
                    className="editorial-link hover:text-white cursor-pointer"
                  >
                    RoadRider Grocery
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => goToSection("#service-courier")}
                    className="editorial-link hover:text-white cursor-pointer"
                  >
                    RoadRider Courier
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B96846]">
                Download Apps
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#D4CEC7]">
                <li>
                  <Link
                    to={ROADRIDER_ROUTES.userApp}
                    className="editorial-link hover:text-white"
                  >
                    Customer App
                  </Link>
                </li>
                <li>
                  <Link
                    to={ROADRIDER_ROUTES.riderApp}
                    className="editorial-link hover:text-white"
                  >
                    Rider App
                  </Link>
                </li>
                <li>
                  <Link
                    to={ROADRIDER_ROUTES.vendorApp}
                    className="editorial-link hover:text-white"
                  >
                    Vendor App
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B96846]">
                Partner With Us
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#D4CEC7]">
                <li>
                  <Link
                    to={ROADRIDER_ROUTES.riderApp}
                    className="editorial-link hover:text-white"
                  >
                    Join as a Rider
                  </Link>
                </li>
                <li>
                  <Link
                    to={ROADRIDER_ROUTES.vendorApp}
                    className="editorial-link hover:text-white"
                  >
                    Become a Vendor
                  </Link>
                </li>
                <li>
                  <a
                    href={
                      isConfiguredExternalUrl(ROADRIDER_LINKS.vendorWeb)
                        ? ROADRIDER_LINKS.vendorWeb
                        : ROADRIDER_ROUTES.vendor
                    }
                    {...(isConfiguredExternalUrl(ROADRIDER_LINKS.vendorWeb)
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <span>Vendor Web Portal</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#B96846]" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${ROADRIDER_CONTACT.partnerEmail}`}
                    className="editorial-link hover:text-white"
                  >
                    Partner Desk
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B96846]">
                Legal &amp; Trust
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#D4CEC7]">
                <li>
                  <Link
                    to={ROADRIDER_ROUTES.privacy}
                    className="editorial-link hover:text-white"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    to={ROADRIDER_ROUTES.terms}
                    className="editorial-link hover:text-white"
                  >
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <a
                    href={
                      isConfiguredExternalUrl(ROADRIDER_LINKS.masterAdmin)
                        ? ROADRIDER_LINKS.masterAdmin
                        : ROADRIDER_ROUTES.masterAdmin
                    }
                    {...(isConfiguredExternalUrl(ROADRIDER_LINKS.masterAdmin)
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="text-xs text-[#8C857E] hover:text-[#D4CEC7] transition-colors"
                  >
                    Operations Console
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-[#8C857E] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} RoadRider. All rights reserved.
          </p>
          <p className="tracking-wide text-[#ACA59E]">
            Aapke Safar Ka Saarthi &bull; roadrider.in
          </p>
        </div>
      </div>
    </footer>
  );
}
