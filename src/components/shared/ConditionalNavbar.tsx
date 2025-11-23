"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";

const ConditionalNavbar = () => {
  const pathname = usePathname();

  // You can add more routes to hide navbar if needed
  const hiddenRoutes = ["/dashboard", "/auth"];

  const shouldHideNavbar = hiddenRoutes.some((route) =>
    pathname.startsWith(route)
  );

  if (shouldHideNavbar) {
    return null;
  }

  return (
    // <div className="pb-16">
    <div className="">
      <Navbar />
    </div>
  );
};

export default ConditionalNavbar;
