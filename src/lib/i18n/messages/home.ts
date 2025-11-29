import type { Locale } from "../config";

type HomeMessages = {
  hero_title: Record<Locale, string>;
  hero_subtitle: Record<Locale, string>;
  hero_browse_button: Record<Locale, string>;
  hero_list_button: Record<Locale, string>;
  hero_vip_button: Record<Locale, string>;
  sell_urgent_title: Record<Locale, string>;
  sell_urgent_subtitle: Record<Locale, string>;
  sell_urgent_emirate_label: Record<Locale, string>;
  sell_urgent_emirate_placeholder: Record<Locale, string>;
  sell_urgent_plate_code_number_label: Record<Locale, string>;
  sell_urgent_plate_code_placeholder: Record<Locale, string>;
  sell_urgent_plate_number_placeholder: Record<Locale, string>;
  sell_urgent_price_label: Record<Locale, string>;
  sell_urgent_price_placeholder: Record<Locale, string>;
  sell_urgent_mobile_label: Record<Locale, string>;
  sell_urgent_mobile_placeholder: Record<Locale, string>;
  sell_urgent_submit_loading: Record<Locale, string>;
  sell_urgent_submit_idle: Record<Locale, string>;
  testimonials_title: Record<Locale, string>;
};

export const homeMessages: HomeMessages = {
  hero_title: {
    "en-US": "Every Emirate. Every Plate. Always Premium.",
    "ar-AE": "كل إمارة. كل لوحة. دائماً مميزة.",
  },
  hero_subtitle: {
    "en-US": "Buy and sell number plates from every emirate. Fast, direct and commission-free.",
    "ar-AE": "اشترِ وبِع لوحات الأرقام من كل إمارة بسهولة وسرعة، وبدون عمولة.",
  },
  hero_browse_button: {
    "en-US": "Browse Plates",
    "ar-AE": "تصفح اللوحات",
  },
  hero_list_button: {
    "en-US": "List Your Plate",
    "ar-AE": "اعرض لوحتك",
  },
  hero_vip_button: {
    "en-US": "VIP Request",
    "ar-AE": "طلب VIP",
  },
  sell_urgent_title: {
    "en-US": "Need to Sell Urgently?",
    "ar-AE": "تريد البيع بشكل عاجل؟",
  },
  sell_urgent_subtitle: {
    "en-US": "Get a no-obligation Buy Now price from our team fast, fair, and private.",
    "ar-AE": "احصل على سعر شراء فوري بدون التزام من فريقنا بسرعة وشفافية وسرية.",
  },
  sell_urgent_emirate_label: {
    "en-US": "Emirate",
    "ar-AE": "الإمارة",
  },
  sell_urgent_emirate_placeholder: {
    "en-US": "Select Emirate",
    "ar-AE": "اختر الإمارة",
  },
  sell_urgent_plate_code_number_label: {
    "en-US": "Plate Code+ Number",
    "ar-AE": "رمز اللوحة + الرقم",
  },
  sell_urgent_plate_code_placeholder: {
    "en-US": "Code",
    "ar-AE": "الرمز",
  },
  sell_urgent_plate_number_placeholder: {
    "en-US": "Number",
    "ar-AE": "الرقم",
  },
  sell_urgent_price_label: {
    "en-US": "Asking Price",
    "ar-AE": "السعر المطلوب",
  },
  sell_urgent_price_placeholder: {
    "en-US": "AED",
    "ar-AE": "درهم",
  },
  sell_urgent_mobile_label: {
    "en-US": "Mobile Number (Whatsapp)",
    "ar-AE": "رقم الجوال (واتساب)",
  },
  sell_urgent_mobile_placeholder: {
    "en-US": "+971 5X xxx xxxx",
    "ar-AE": "+971 5X xxx xxxx",
  },
  sell_urgent_submit_loading: {
    "en-US": "Sending...",
    "ar-AE": "جارٍ الإرسال...",
  },
  sell_urgent_submit_idle: {
    "en-US": "Get Instant Offer",
    "ar-AE": "احصل على عرض فوري",
  },
  testimonials_title: {
    "en-US": "What our clients say",
    "ar-AE": "ماذا يقول عملاؤنا",
  },
};
