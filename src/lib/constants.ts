export const SIDEBAR_ITEMS = [
  // Admin
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/dashboard",
    icon: "LayoutDashboard",
    roles: ["STAFF", "CUSTOMER"],
  },
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/dashboard",
    icon: "LayoutDashboard",
    roles: ["STAFF", "CUSTOMER"],
  },
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/dashboard",
    icon: "LayoutDashboard",
    roles: ["STAFF", "CUSTOMER"],
  },
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/dashboard",
    icon: "LayoutDashboard",
    roles: ["STAFF", "CUSTOMER"],
  },

  // ===== CUSTOMER =====
  {
    id: "search",
    label: "Search",
    href: "/dashboard/search",
    icon: "Search",
    roles: ["CUSTOMER"],
  },
  {
    id: "booking",
    label: "Booking",
    href: "/dashboard/booking",
    icon: "Calendar",
    roles: ["CUSTOMER"],
  },
  {
    id: "jobs",
    label: "Jobs",
    href: "/dashboard/jobs",
    icon: "FileText",
    roles: ["CUSTOMER"],
  },
  {
    id: "team",
    label: "Team",
    href: "/dashboard/team",
    icon: "Users",
    roles: ["CUSTOMER"],
  },
];

export const emirates = [
  //   { value: "Any Emirate", label: "Any Emirate" },
  { value: "", label: "All Emirate" },
  { value: "Abu Dhabi", label: "Abu Dhabi" },
  { value: "Dubai", label: "Dubai" },
  { value: "Sharjah", label: "Sharjah" },
  { value: "Ajman", label: "Ajman" },
  { value: "Fujairah", label: "Fujairah" },
  { value: "Ras al Khaimah", label: "Ras al Khaimah" },
  { value: "Umm al Quwain", label: "Umm al Quwain" },
];

export const sortByOptions = [
  { value: "", label: "All" },
  { value: "priceLowToHigh", label: "Price (Low to High)" },
  { value: "priceHighToLow", label: "Price (High to Low)" },
];

export const plateDigitOptions = [
  { value: "", label: "All" },
  { value: "1", label: "1" },
  { value: "2", label: "2" },
  { value: "3", label: "3" },
  { value: "4", label: "4" },
  { value: "5", label: "5" },
];
