import type { Locale } from "../config";

type NavbarMessages = {
  home: Record<Locale, string>;
  pl8_check: Record<Locale, string>;
  buy: Record<Locale, string>;
  sell: Record<Locale, string>;
  vip: Record<Locale, string>;
  search: Record<Locale, string>;
  my_lists: Record<Locale, string>;
  login: Record<Locale, string>;
  logout: Record<Locale, string>;
};

export const navbarMessages: NavbarMessages = {
  home: {
    "en-US": "Home",
    "ar-AE": "الرئيسية",
  },
  pl8_check: {
    "en-US": "PL8 Check",
    "ar-AE": "فحص اللوحة",
  },
  buy: {
    "en-US": "Buy",
    "ar-AE": "شراء",
  },
  sell: {
    "en-US": "Sell",
    "ar-AE": "بيع",
  },
  vip: {
    "en-US": "VIP",
    "ar-AE": "VIP",
  },
  search: {
    "en-US": "Search",
    "ar-AE": "بحث",
  },
  my_lists: {
    "en-US": "My Lists",
    "ar-AE": "قوائمي",
  },
  login: {
    "en-US": "Login",
    "ar-AE": "تسجيل الدخول",
  },
  logout: {
    "en-US": "Logout",
    "ar-AE": "تسجيل الخروج",
  },
};
