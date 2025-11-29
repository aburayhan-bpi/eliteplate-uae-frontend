import type { Locale } from "../config";

type PL8CheckMessages = {
  hero_title: Record<Locale, string>;
  hero_subtitle: Record<Locale, string>;
  emirate_label: Record<Locale, string>;
  emirate_placeholder: Record<Locale, string>;
  plate_code_label: Record<Locale, string>;
  plate_code_placeholder: Record<Locale, string>;
  plate_number_label: Record<Locale, string>;
  plate_number_placeholder: Record<Locale, string>;
  mobile_label: Record<Locale, string>;
  mobile_placeholder: Record<Locale, string>;
  submit_idle: Record<Locale, string>;
  submit_loading: Record<Locale, string>;
};

export const pl8checkMessages: PL8CheckMessages = {
  hero_title: {
    "en-US": "Not sure what your plate is worth?",
    "ar-AE": "غير متأكد من قيمة لوحتك؟",
  },
  hero_subtitle: {
    "en-US": "Let our expert team give you an estimate.",
    "ar-AE": "دع فريقنا الخبير يقدّم لك تقديراً دقيقاً.",
  },
  emirate_label: {
    "en-US": "Emirate",
    "ar-AE": "الإمارة",
  },
  emirate_placeholder: {
    "en-US": "Select Emirate",
    "ar-AE": "اختر الإمارة",
  },
  plate_code_label: {
    "en-US": "Plate Code",
    "ar-AE": "رمز اللوحة",
  },
  plate_code_placeholder: {
    "en-US": "e.g. D, 12",
    "ar-AE": "مثال: D أو 12",
  },
  plate_number_label: {
    "en-US": "Plate Number",
    "ar-AE": "رقم اللوحة",
  },
  plate_number_placeholder: {
    "en-US": "e.g. 1234",
    "ar-AE": "مثال: 1234",
  },
  mobile_label: {
    "en-US": "Mobile Number (Whatsapp)",
    "ar-AE": "رقم الجوال (واتساب)",
  },
  mobile_placeholder: {
    "en-US": "+971 5X xxx xxxx",
    "ar-AE": "+971 5X xxx xxxx",
  },
  submit_idle: {
    "en-US": "Get Plate Value",
    "ar-AE": "احصل على قيمة اللوحة",
  },
  submit_loading: {
    "en-US": "Processing...",
    "ar-AE": "جارٍ المعالجة...",
  },
};
