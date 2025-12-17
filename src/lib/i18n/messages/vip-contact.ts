import type { Locale } from "../config";

type VipMessages = {
  hero_title: Record<Locale, string>;
  hero_subtitle: Record<Locale, string>;
  hero_button: Record<Locale, string>;
  card_plate_title: Record<Locale, string>;
  card_plate_subtitle: Record<Locale, string>;
  card_negotiation_title: Record<Locale, string>;
  card_negotiation_subtitle: Record<Locale, string>;
  card_secure_title: Record<Locale, string>;
  card_secure_subtitle: Record<Locale, string>;
  form_title: Record<Locale, string>;
  form_subtitle: Record<Locale, string>;
  form_full_name_label: Record<Locale, string>;
  form_full_name_placeholder: Record<Locale, string>;
  form_desired_label: Record<Locale, string>;
  form_desired_placeholder: Record<Locale, string>;
  form_budget_label: Record<Locale, string>;
  form_budget_placeholder: Record<Locale, string>;
  form_emirate_label: Record<Locale, string>;
  form_emirate_placeholder: Record<Locale, string>;
  form_mobile_label: Record<Locale, string>;
  form_mobile_placeholder: Record<Locale, string>;
  form_notes_label: Record<Locale, string>;
  form_notes_placeholder: Record<Locale, string>;
  form_submit_loading: Record<Locale, string>;
  form_submit_idle: Record<Locale, string>;
};

type ContactMessages = {
  hero_title: Record<Locale, string>;
  card_sales_title: Record<Locale, string>;
  card_sales_subtitle: Record<Locale, string>;
  card_support_title: Record<Locale, string>;
  card_support_subtitle: Record<Locale, string>;
  card_vip_title: Record<Locale, string>;
  card_vip_subtitle: Record<Locale, string>;
  form_title: Record<Locale, string>;
  form_subtitle: Record<Locale, string>;
  form_full_name_label: Record<Locale, string>;
  form_full_name_placeholder: Record<Locale, string>;
  form_mobile_label: Record<Locale, string>;
  form_mobile_placeholder: Record<Locale, string>;
  form_subject_label: Record<Locale, string>;
  form_subject_placeholder: Record<Locale, string>;
  form_subject_buy: Record<Locale, string>;
  form_subject_sell: Record<Locale, string>;
  form_subject_vip: Record<Locale, string>;
  form_subject_account: Record<Locale, string>;
  form_subject_other: Record<Locale, string>;
  form_message_label: Record<Locale, string>;
  form_message_placeholder: Record<Locale, string>;
  form_submit_loading: Record<Locale, string>;
  form_submit_idle: Record<Locale, string>;
};

export const vipMessages: VipMessages = {
  hero_title: {
    "en-US": "VIP Plate Request",
    "ar-AE": "طلب لوحة VIP",
  },
  hero_subtitle: {
    "en-US": "Our concierge team will personally source your dream plate from across all emirates.",
    "ar-AE": "فريق الكونسييرج لدينا سيبحث لك شخصياً عن لوحة أحلامك في جميع الإمارات.",
  },
  hero_button: {
    "en-US": "Exclusive VIP Service",
    "ar-AE": "خدمة VIP حصرية",
  },
  card_plate_title: {
    "en-US": "Plate Sourcing",
    "ar-AE": "البحث عن اللوحة",
  },
  card_plate_subtitle: {
    "en-US": "We'll actively search across all emirates to find your specific plate number request.",
    "ar-AE": "نقوم بالبحث النشط في جميع الإمارات لإيجاد رقم اللوحة الذي تريده.",
  },
  card_negotiation_title: {
    "en-US": "Negotiation",
    "ar-AE": "التفاوض",
  },
  card_negotiation_subtitle: {
    "en-US": "Our experts negotiate the best possible price on your behalf with private sellers.",
    "ar-AE": "خبراؤنا يتفاوضون بالنيابة عنك للحصول على أفضل سعر ممكن من البائعين.",
  },
  card_secure_title: {
    "en-US": "Secure Transfer",
    "ar-AE": "نقل آمن",
  },
  card_secure_subtitle: {
    "en-US": "We handle all paperwork and ensure legal transfer through RTA/DOT authorities.",
    "ar-AE": "نتولى جميع المعاملات الورقية ونضمن نقل الملكية قانونياً عبر الجهات المختصة.",
  },
  form_title: {
    "en-US": "VIP Request Form",
    "ar-AE": "نموذج طلب VIP",
  },
  form_subtitle: {
    "en-US": "Complete this form and our VIP team will contact you within 24 hours.",
    "ar-AE": "أكمل هذا النموذج وسيتواصل معك فريق VIP خلال 24 ساعة.",
  },
  form_full_name_label: {
    "en-US": "Full Name",
    "ar-AE": "الاسم الكامل",
  },
  form_full_name_placeholder: {
    "en-US": "Your full name",
    "ar-AE": "اكتب اسمك الكامل",
  },
  form_desired_label: {
    "en-US": "Desired Plate Number",
    "ar-AE": "رقم اللوحة المطلوب",
  },
  form_desired_placeholder: {
    "en-US": "e.g. D 1, AA999, 13 555",
    "ar-AE": "مثال: D 1 أو AA999 أو 13 555",
  },
  form_budget_label: {
    "en-US": "Your Budget (AED)",
    "ar-AE": "ميزانيتك (درهم)",
  },
  form_budget_placeholder: {
    "en-US": "e.g. 500000",
    "ar-AE": "مثال: 500000",
  },
  form_emirate_label: {
    "en-US": "Preferred Emirate",
    "ar-AE": "الإمارة المفضلة",
  },
  form_emirate_placeholder: {
    "en-US": "Any Emirate",
    "ar-AE": "أي إمارة",
  },
  form_mobile_label: {
    "en-US": "Mobile Number (Whatsapp)",
    "ar-AE": "رقم الجوال (واتساب)",
  },
  form_mobile_placeholder: {
    "en-US": "+971 5X xxx xxxx",
    "ar-AE": "+971 5X xxx xxxx",
  },
  form_notes_label: {
    "en-US": "Additional Notes",
    "ar-AE": "ملاحظات إضافية",
  },
  form_notes_placeholder: {
    "en-US": "Any specific requirements?",
    "ar-AE": "أي متطلبات خاصة؟",
  },
  form_submit_loading: {
    "en-US": "Submitting...",
    "ar-AE": "جارٍ الإرسال...",
  },
  form_submit_idle: {
    "en-US": "Submit VIP Request",
    "ar-AE": "إرسال طلب VIP",
  },
};

export const contactMessages: ContactMessages = {
  hero_title: {
    "en-US": "Contact Us",
    "ar-AE": "اتصل بنا",
  },
  card_sales_title: {
    "en-US": "Sales Inquiries",
    "ar-AE": "استفسارات المبيعات",
  },
  card_sales_subtitle: {
    "en-US": "If you are looking for a car plate, please contact us.",
    "ar-AE": "إذا كنت تبحث عن لوحة رقمية، يرجى التواصل معنا.",
  },
  card_support_title: {
    "en-US": "Customer Support",
    "ar-AE": "دعم العملاء",
  },
  card_support_subtitle: {
    "en-US": "Need help with your account or listing?",
    "ar-AE": "تحتاج مساعدة في حسابك أو إعلانك؟",
  },
  card_vip_title: {
    "en-US": "VIP Services",
    "ar-AE": "خدمات VIP",
  },
  card_vip_subtitle: {
    "en-US": "Personalized assistance for high-value plates",
    "ar-AE": "مساعدة مخصصة للوحات عالية القيمة",
  },
  form_title: {
    "en-US": "Send Us a Message",
    "ar-AE": "أرسل لنا رسالة",
  },
  form_subtitle: {
    "en-US": "We’ll respond within 24 hours",
    "ar-AE": "سنرد عليك خلال 24 ساعة",
  },
  form_full_name_label: {
    "en-US": "Full Name",
    "ar-AE": "الاسم الكامل",
  },
  form_full_name_placeholder: {
    "en-US": "Your full name",
    "ar-AE": "اكتب اسمك الكامل",
  },
  form_mobile_label: {
    "en-US": "Mobile Number (Whatsapp)",
    "ar-AE": "رقم الجوال (واتساب)",
  },
  form_mobile_placeholder: {
    "en-US": "+971 5X xxx xxxx",
    "ar-AE": "+971 5X xxx xxxx",
  },
  form_subject_label: {
    "en-US": "Subject",
    "ar-AE": "الموضوع",
  },
  form_subject_placeholder: {
    "en-US": "Select a subject",
    "ar-AE": "اختر الموضوع",
  },
  form_subject_buy: {
    "en-US": "Buying a Plate",
    "ar-AE": "شراء لوحة",
  },
  form_subject_sell: {
    "en-US": "Selling a Plate",
    "ar-AE": "بيع لوحة",
  },
  form_subject_vip: {
    "en-US": "VIP Service",
    "ar-AE": "خدمة VIP",
  },
  form_subject_account: {
    "en-US": "Account Help",
    "ar-AE": "مساعدة في الحساب",
  },
  form_subject_other: {
    "en-US": "Other Inquiry",
    "ar-AE": "استفسار آخر",
  },
  form_message_label: {
    "en-US": "Message (Optional)",
    "ar-AE": "الرسالة (اختياري)",
  },
  form_message_placeholder: {
    "en-US": "Write your message here...",
    "ar-AE": "اكتب رسالتك هنا...",
  },
  form_submit_loading: {
    "en-US": "Sending...",
    "ar-AE": "جارٍ الإرسال...",
  },
  form_submit_idle: {
    "en-US": "Send Message",
    "ar-AE": "إرسال الرسالة",
  },
};
