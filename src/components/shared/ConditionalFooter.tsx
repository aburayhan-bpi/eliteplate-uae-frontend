"use client";

import { usePathname } from "next/navigation";
import Footer from "./Footer";

const ConditionalFooter = () => {
  const pathname = usePathname();

  // You can add more routes to hide footer if needed
  const hiddenRoutes = [
    "/dashboard",
    "/login",
    "/register",
    "/services-details/booking-details",
    "/services-details/nurse",
    "/services-details/work-shift-days",
    "/services-details/select-a-service",
    "/services-details/summary",
    "/services-details/user-profile",
    "/auth",
  ];

  const shouldHideFooter = hiddenRoutes.some((route) =>
    pathname.startsWith(route)
  );

  //   if (pathname.includes("/booking-details")) return null;

  if (shouldHideFooter) {
    return null;
  }

  return (
    <div className="mt-40">
      <Footer />
    </div>
  );
};

export default ConditionalFooter;
