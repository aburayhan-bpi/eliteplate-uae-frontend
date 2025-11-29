import type { Locale } from "../config";

type BuyMessages = {
  emirate_label: Record<Locale, string>;
  emirate_placeholder: Record<Locale, string>;
  digits_label: Record<Locale, string>;
  digits_placeholder: Record<Locale, string>;
  plate_number_label: Record<Locale, string>;
  plate_number_placeholder: Record<Locale, string>;
  price_range_label: Record<Locale, string>;
  price_range_placeholder: Record<Locale, string>;
  sort_by_label: Record<Locale, string>;
  sort_by_placeholder: Record<Locale, string>;
  apply_filter: Record<Locale, string>;
  featured_plates_title: Record<Locale, string>;
  featured_plates_highlight: Record<Locale, string>;
  no_plates_title: Record<Locale, string>;
  no_plates_body: Record<Locale, string>;
  card_chat: Record<Locale, string>;
  card_call: Record<Locale, string>;
  card_vip_badge: Record<Locale, string>;
};

export const buyMessages: BuyMessages = {
  emirate_label: {
    "en-US": "Emirate",
    "ar-AE": "الإمارة",
  },
  emirate_placeholder: {
    "en-US": "Select Emirate",
    "ar-AE": "اختر الإمارة",
  },
  digits_label: {
    "en-US": "Digits",
    "ar-AE": "عدد الأرقام",
  },
  digits_placeholder: {
    "en-US": "Select Digit",
    "ar-AE": "اختر عدد الأرقام",
  },
  plate_number_label: {
    "en-US": "Plate Number",
    "ar-AE": "رقم اللوحة",
  },
  plate_number_placeholder: {
    "en-US": "Enter Plate Number",
    "ar-AE": "أدخل رقم اللوحة",
  },
  price_range_label: {
    "en-US": "Price Range",
    "ar-AE": "نطاق السعر",
  },
  price_range_placeholder: {
    "en-US": "e.g. 1000",
    "ar-AE": "مثال: 1000",
  },
  sort_by_label: {
    "en-US": "Sort by",
    "ar-AE": "ترتيب حسب",
  },
  sort_by_placeholder: {
    "en-US": "Sort By",
    "ar-AE": "اختر الترتيب",
  },
  apply_filter: {
    "en-US": "Apply Filter",
    "ar-AE": "تطبيق الفلتر",
  },
  featured_plates_title: {
    "en-US": "Featured",
    "ar-AE": "لوحات",
  },
  featured_plates_highlight: {
    "en-US": "Plates",
    "ar-AE": "مميزة",
  },
  no_plates_title: {
    "en-US": "No Plates Found",
    "ar-AE": "لا توجد لوحات متاحة",
  },
  no_plates_body: {
    "en-US": "No plates match your selected filters.\nTry adjusting the options above or try again later if the issue persists.",
    "ar-AE": "لا توجد لوحات مطابقة لمعايير البحث الحالية.\nحاول تعديل خيارات التصفية أعلاه أو جرّب مرة أخرى لاحقاً إذا استمرت المشكلة.",
  },
  card_chat: {
    "en-US": "Chat",
    "ar-AE": "محادثة",
  },
  card_call: {
    "en-US": "Call",
    "ar-AE": "اتصال",
  },
  card_vip_badge: {
    "en-US": "VIP",
    "ar-AE": "VIP",
  },
};
