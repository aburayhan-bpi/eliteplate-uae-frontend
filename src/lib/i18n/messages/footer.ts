import type { Locale } from "../config";

type FooterMessages = {
  quick_links: Record<Locale, string>;
  company: Record<Locale, string>;
  support: Record<Locale, string>;
  home: Record<Locale, string>;
  pl8_check: Record<Locale, string>;
  buy_plates: Record<Locale, string>;
  sell_plates: Record<Locale, string>;
  privacy_policy: Record<Locale, string>;
  terms_of_service: Record<Locale, string>;
  contact_us: Record<Locale, string>;
  whatsapp: Record<Locale, string>;
  all_rights_reserved: Record<Locale, string>;
};

export const footerMessages: FooterMessages = {
  quick_links: {
    "en-US": "Quick Links",
    "ar-AE": "روابط سريعة",
  },
  company: {
    "en-US": "Company",
    "ar-AE": "الشركة",
  },
  support: {
    "en-US": "Support",
    "ar-AE": "الدعم",
  },
  home: {
    "en-US": "Home",
    "ar-AE": "الرئيسية",
  },
  pl8_check: {
    "en-US": "PL8 Check",
    "ar-AE": "فحص اللوحة",
  },
  buy_plates: {
    "en-US": "Buy Plates",
    "ar-AE": "شراء لوحات",
  },
  sell_plates: {
    "en-US": "Sell Plates",
    "ar-AE": "بيع لوحات",
  },
  privacy_policy: {
    "en-US": "Privacy Policy",
    "ar-AE": "سياسة الخصوصية",
  },
  terms_of_service: {
    "en-US": "Terms of Service",
    "ar-AE": "شروط الخدمة",
  },
  contact_us: {
    "en-US": "Contact Us",
    "ar-AE": "اتصل بنا",
  },
  whatsapp: {
    "en-US": "WhatsApp",
    "ar-AE": "واتساب",
  },
  all_rights_reserved: {
    "en-US": "All rights reserved.",
    "ar-AE": "جميع الحقوق محفوظة.",
  },
};
