import type { Locale } from "../config";

type AuthMessages = {
  login_title: Record<Locale, string>;
  login_subtitle: Record<Locale, string>;
  login_mobile_label: Record<Locale, string>;
  login_mobile_placeholder: Record<Locale, string>;
  login_submit_sending: Record<Locale, string>;
  login_submit_idle: Record<Locale, string>;
  otp_title: Record<Locale, string>;
  otp_subtitle: Record<Locale, string>;
  otp_consent_text: Record<Locale, string>;
  otp_terms: Record<Locale, string>;
  otp_privacy: Record<Locale, string>;
  otp_submit_verifying: Record<Locale, string>;
  otp_submit_idle: Record<Locale, string>;
  otp_resend_prefix: Record<Locale, string>;
  otp_resend_button: Record<Locale, string>;
  otp_resend_countdown: Record<Locale, string>;
};

type SystemMessages = {
  error_title: Record<Locale, string>;
  error_body: Record<Locale, string>;
  error_try_again: Record<Locale, string>;
  error_go_dashboard: Record<Locale, string>;
  not_found_title: Record<Locale, string>;
  not_found_heading: Record<Locale, string>;
  not_found_body: Record<Locale, string>;
  not_found_go_home: Record<Locale, string>;
  not_found_contact_support: Record<Locale, string>;
  action_success: Record<Locale, string>;
  action_failed: Record<Locale, string>;
  login_required: Record<Locale, string>;
  pagination_showing: Record<Locale, string>;
  pagination_out_of: Record<Locale, string>;
  pagination_to: Record<Locale, string>;
  pagination_of: Record<Locale, string>;
  pagination_results: Record<Locale, string>;
  pagination_previous: Record<Locale, string>;
  pagination_next: Record<Locale, string>;
};

export const authMessages: AuthMessages = {
  login_title: {
    "en-US": "Welcome to UAEPL8",
    "ar-AE": "مرحباً بك في UAEPL8",
  },
  login_subtitle: {
    "en-US": "Log in to manage your plates and listings",
    "ar-AE": "سجّل الدخول لإدارة لوحاتك وإعلاناتك",
  },
  login_mobile_label: {
    "en-US": "Mobile Number",
    "ar-AE": "رقم الجوال",
  },
  login_mobile_placeholder: {
    "en-US": "+971 5X xxx xxxx",
    "ar-AE": "+971 5X xxx xxxx",
  },
  login_submit_sending: {
    "en-US": "Sending...",
    "ar-AE": "جارٍ الإرسال...",
  },
  login_submit_idle: {
    "en-US": "Send OTP",
    "ar-AE": "إرسال رمز التحقق",
  },
  otp_title: {
    "en-US": "Enter 6-digit code sent to your phone",
    "ar-AE": "أدخل رمز التحقق المكون من 6 أرقام المرسل إلى هاتفك",
  },
  otp_subtitle: {
    "en-US": "Enter the 6-digit verification code sent to your phone number. This code will expire in",
    "ar-AE": "أدخل رمز التحقق المكون من 6 أرقام المرسل إلى رقم هاتفك. هذا الرمز سينتهي خلال",
  },
  otp_consent_text: {
    "en-US": "I agree to the",
    "ar-AE": "أوافق على",
  },
  otp_terms: {
    "en-US": "Terms of Service",
    "ar-AE": "شروط الخدمة",
  },
  otp_privacy: {
    "en-US": "Privacy Policy",
    "ar-AE": "سياسة الخصوصية",
  },
  otp_submit_verifying: {
    "en-US": "Verifying...",
    "ar-AE": "جارٍ التحقق...",
  },
  otp_submit_idle: {
    "en-US": "Submit",
    "ar-AE": "تأكيد",
  },
  otp_resend_prefix: {
    "en-US": "Didn't receive the code?",
    "ar-AE": "لم يصلك الرمز؟",
  },
  otp_resend_button: {
    "en-US": "Resend",
    "ar-AE": "إعادة الإرسال",
  },
  otp_resend_countdown: {
    "en-US": "Resend (%ss)",
    "ar-AE": "إعادة الإرسال (%s ث)",
  },
};

export const systemMessages: SystemMessages = {
  error_title: {
    "en-US": "Something went wrong",
    "ar-AE": "حدث خطأ ما",
  },
  error_body: {
    "en-US": "We’re sorry, but an unexpected error occurred. Please try again or return to the dashboard.",
    "ar-AE": "نأسف، حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى أو العودة إلى لوحة التحكم.",
  },
  error_try_again: {
    "en-US": "Try again",
    "ar-AE": "إعادة المحاولة",
  },
  error_go_dashboard: {
    "en-US": "Go to Dashboard",
    "ar-AE": "الانتقال إلى لوحة التحكم",
  },
  not_found_title: {
    "en-US": "404",
    "ar-AE": "404",
  },
  not_found_heading: {
    "en-US": "Page Not Found",
    "ar-AE": "الصفحة غير موجودة",
  },
  not_found_body: {
    "en-US": "Sorry, the page you’re looking for doesn’t exist or has been moved.",
    "ar-AE": "عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها.",
  },
  not_found_go_home: {
    "en-US": "Go back home",
    "ar-AE": "العودة إلى الصفحة الرئيسية",
  },
  not_found_contact_support: {
    "en-US": "Contact support",
    "ar-AE": "التواصل مع الدعم",
  },
  action_success: {
    "en-US": "Action completed successfully!",
    "ar-AE": "تم تنفيذ العملية بنجاح!",
  },
  action_failed: {
    "en-US": "Action failed. Please try again.",
    "ar-AE": "فشلت العملية. يرجى المحاولة مرة أخرى.",
  },
  login_required: {
    "en-US": "Please login to access this feature!",
    "ar-AE": "يرجى تسجيل الدخول لاستخدام هذه الميزة!",
  },
  pagination_showing: {
    "en-US": "Showing",
    "ar-AE": "عرض",
  },
  pagination_out_of: {
    "en-US": "out of",
    "ar-AE": "من أصل",
  },
  pagination_to: {
    "en-US": "to",
    "ar-AE": "إلى",
  },
  pagination_of: {
    "en-US": "of",
    "ar-AE": "من",
  },
  pagination_results: {
    "en-US": "results",
    "ar-AE": "نتيجة",
  },
  pagination_previous: {
    "en-US": "Previous",
    "ar-AE": "السابق",
  },
  pagination_next: {
    "en-US": "Next",
    "ar-AE": "التالي",
  },
};
