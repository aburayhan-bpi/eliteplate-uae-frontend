import type { Locale } from "../config";

type SellMessages = {
  hero_title_create: Record<Locale, string>;
  hero_title_edit: Record<Locale, string>;
  hero_subtitle_create: Record<Locale, string>;
  hero_subtitle_edit: Record<Locale, string>;
  hero_cta_list_now: Record<Locale, string>;
  hero_cta_instant_offer: Record<Locale, string>;
  card_list_title: Record<Locale, string>;
  card_list_subtitle: Record<Locale, string>;
  card_offers_title: Record<Locale, string>;
  card_offers_subtitle: Record<Locale, string>;
  card_complete_title: Record<Locale, string>;
  card_complete_subtitle: Record<Locale, string>;
  form_title_create: Record<Locale, string>;
  form_title_edit: Record<Locale, string>;
  form_subtitle_create: Record<Locale, string>;
  form_subtitle_edit: Record<Locale, string>;
  emirate_label: Record<Locale, string>;
  emirate_placeholder: Record<Locale, string>;
  plate_number_label: Record<Locale, string>;
  plate_number_placeholder: Record<Locale, string>;
  plate_code_label: Record<Locale, string>;
  plate_code_placeholder: Record<Locale, string>;
  price_label: Record<Locale, string>;
  price_placeholder: Record<Locale, string>;
  mobile_label: Record<Locale, string>;
  mobile_placeholder: Record<Locale, string>;
  contact_method_label: Record<Locale, string>;
  contact_phone: Record<Locale, string>;
  contact_whatsapp: Record<Locale, string>;
  contact_both: Record<Locale, string>;
  submit_updating: Record<Locale, string>;
  submit_listing: Record<Locale, string>;
  submit_update_plate: Record<Locale, string>;
  submit_list_plate: Record<Locale, string>;
};

export const sellMessages: SellMessages = {
  hero_title_create: {
    "en-US": "Sell Your Plate Fast",
    "ar-AE": "بِع لوحتك بسرعة",
  },
  hero_title_edit: {
    "en-US": "Edit Your Plate",
    "ar-AE": "تعديل بيانات لوحتك",
  },
  hero_subtitle_create: {
    "en-US": "List your plate directly to thousands of buyers. No commissions.",
    "ar-AE": "اعرض لوحتك مباشرة لآلاف المشترين بدون عمولة.",
  },
  hero_subtitle_edit: {
    "en-US": "Update your plate details below.",
    "ar-AE": "قم بتحديث تفاصيل لوحتك في النموذج أدناه.",
  },
  hero_cta_list_now: {
    "en-US": "List Now For Free",
    "ar-AE": "اعرض الآن مجاناً",
  },
  hero_cta_instant_offer: {
    "en-US": "Get Instant Offer",
    "ar-AE": "احصل على عرض فوري",
  },
  card_list_title: {
    "en-US": "List Your Plate",
    "ar-AE": "اعرض لوحتك",
  },
  card_list_subtitle: {
    "en-US": "Create a free listing and we will connect you to thousands of potential buyers.",
    "ar-AE": "أنشئ إعلاناً مجانياً وسنوصلك بآلاف المشترين المحتملين.",
  },
  card_offers_title: {
    "en-US": "Get Offers",
    "ar-AE": "استقبل العروض",
  },
  card_offers_subtitle: {
    "en-US": "Receive competitive offers from our network of premium plate buyers,",
    "ar-AE": "استقبل عروضاً تنافسية من شبكة المشترين المميزين لدينا.",
  },
  card_complete_title: {
    "en-US": "Complete Sale",
    "ar-AE": "إتمام عملية البيع",
  },
  card_complete_subtitle: {
    "en-US": "Transfer ownership through the traffic department directly with the buyer",
    "ar-AE": "أتمم نقل الملكية عبر إدارة المرور مباشرة مع المشتري.",
  },
  form_title_create: {
    "en-US": "List Your Plate",
    "ar-AE": "اعرض لوحتك",
  },
  form_title_edit: {
    "en-US": "Update Your Plate",
    "ar-AE": "حدّث لوحتك",
  },
  form_subtitle_create: {
    "en-US": "Fill out the form below to create your plate listing",
    "ar-AE": "املأ النموذج أدناه لإنشاء إعلان لوحتك",
  },
  form_subtitle_edit: {
    "en-US": "Fill out the form below to update your plate listing",
    "ar-AE": "املأ النموذج أدناه لتحديث إعلان لوحتك",
  },
  emirate_label: {
    "en-US": "Emirate",
    "ar-AE": "الإمارة",
  },
  emirate_placeholder: {
    "en-US": "Any Emirate",
    "ar-AE": "أي إمارة",
  },
  plate_number_label: {
    "en-US": "Plate Number",
    "ar-AE": "رقم اللوحة",
  },
  plate_number_placeholder: {
    "en-US": "e.g. 1234",
    "ar-AE": "مثال: 1234",
  },
  plate_code_label: {
    "en-US": "Plate Code",
    "ar-AE": "رمز اللوحة",
  },
  plate_code_placeholder: {
    "en-US": "Enter plate code",
    "ar-AE": "أدخل رمز اللوحة",
  },
  price_label: {
    "en-US": "Asking Price (AED)",
    "ar-AE": "السعر المطلوب (درهم)",
  },
  price_placeholder: {
    "en-US": "e.g. 500000",
    "ar-AE": "مثال: 500000",
  },
  mobile_label: {
    "en-US": "Mobile Number (Whatsapp)",
    "ar-AE": "رقم الجوال (واتساب)",
  },
  mobile_placeholder: {
    "en-US": "+971 5X xxx xxxx",
    "ar-AE": "+971 5X xxx xxxx",
  },
  contact_method_label: {
    "en-US": "Preferred Contact Method",
    "ar-AE": "طريقة التواصل المفضلة",
  },
  contact_phone: {
    "en-US": "Phone",
    "ar-AE": "هاتف",
  },
  contact_whatsapp: {
    "en-US": "WhatsApp",
    "ar-AE": "واتساب",
  },
  contact_both: {
    "en-US": "Both",
    "ar-AE": "كلاهما",
  },
  submit_updating: {
    "en-US": "Updating...",
    "ar-AE": "جارٍ التحديث...",
  },
  submit_listing: {
    "en-US": "Listing...",
    "ar-AE": "جارٍ الإضافة...",
  },
  submit_update_plate: {
    "en-US": "Update Plate",
    "ar-AE": "تحديث اللوحة",
  },
  submit_list_plate: {
    "en-US": "List My Plate",
    "ar-AE": "اعرض لوحتي",
  },
};
