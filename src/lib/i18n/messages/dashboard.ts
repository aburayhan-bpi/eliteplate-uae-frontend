import type { Locale } from "../config";

// Dashboard-related messages used by:
// - Admin: admin-pages/my-lists, admin-pages/search
// - User: user-pages/my-lists (headings & empty states)
type DashboardMessages = {
  // Admin dashboard headings
  admin_active_listings: Record<Locale, string>;
  admin_expired_listings: Record<Locale, string>;
  admin_add_new_plate: Record<Locale, string>;

  // Shared empty states (admin + user)
  empty_active_title: Record<Locale, string>;
  empty_active_body: Record<Locale, string>;
  empty_expired_title: Record<Locale, string>;
  empty_expired_body: Record<Locale, string>;

  // Admin plate list cards
  admin_status_active: Record<Locale, string>;
  admin_status_expired: Record<Locale, string>;
  admin_listed_label: Record<Locale, string>;
  admin_action_reactivate: Record<Locale, string>;
  admin_action_edit: Record<Locale, string>;
  admin_action_delete: Record<Locale, string>;
  admin_confirm_reactivate_title: Record<Locale, string>;
  admin_confirm_reactivate_cancel: Record<Locale, string>;
  admin_confirm_reactivate_ok: Record<Locale, string>;
  admin_confirm_delete_title: Record<Locale, string>;
  admin_confirm_delete_keep: Record<Locale, string>;
  admin_confirm_delete_ok: Record<Locale, string>;

  // Admin search page
  admin_search_placeholder: Record<Locale, string>;
  admin_search_button: Record<Locale, string>;

  // User dashboard headings
  user_active_listings_label: Record<Locale, string>;
  user_slots_used_suffix: Record<Locale, string>;
  user_expired_listings_label: Record<Locale, string>;
};

export const dashboardMessages: DashboardMessages = {
  // Admin dashboard headings
  admin_active_listings: {
    "en-US": "Active Listings",
    "ar-AE": "الإعلانات النشطة",
  },
  admin_expired_listings: {
    "en-US": "Expired Listings",
    "ar-AE": "الإعلانات المنتهية",
  },
  admin_add_new_plate: {
    "en-US": "Add New Plate",
    "ar-AE": "إضافة لوحة جديدة",
  },

  // Shared empty states (admin + user)
  empty_active_title: {
    "en-US": "No Active Listings",
    "ar-AE": "لا توجد إعلانات نشطة",
  },
  empty_active_body: {
    "en-US":
      "You currently have no active listings. Once the plates are published, they will appear here.",
    "ar-AE":
      "ليس لديك أي إعلانات نشطة حالياً. بمجرد نشر اللوحات ستظهر هنا.",
  },
  empty_expired_title: {
    "en-US": "No Expired Listings",
    "ar-AE": "لا توجد إعلانات منتهية",
  },
  empty_expired_body: {
    "en-US":
      "You currently have no expired listings. Once any listing expires, it will appear here for review or renewal.",
    "ar-AE":
      "ليس لديك أي إعلانات منتهية حالياً. عند انتهاء أي إعلان سيظهر هنا للمراجعة أو التجديد.",
  },

  // Admin plate list cards
  admin_status_active: {
    "en-US": "Active",
    "ar-AE": "نشط",
  },
  admin_status_expired: {
    "en-US": "Expired",
    "ar-AE": "منتهي",
  },
  admin_listed_label: {
    "en-US": "Listed:",
    "ar-AE": "تاريخ الإدراج:",
  },
  admin_action_reactivate: {
    "en-US": "Reactivate",
    "ar-AE": "إعادة تفعيل",
  },
  admin_action_edit: {
    "en-US": "Edit",
    "ar-AE": "تعديل",
  },
  admin_action_delete: {
    "en-US": "Delete",
    "ar-AE": "حذف",
  },
  admin_confirm_reactivate_title: {
    "en-US": "Reactivate This Plate?",
    "ar-AE": "هل تريد إعادة تفعيل هذه اللوحة؟",
  },
  admin_confirm_reactivate_cancel: {
    "en-US": "No, Cancel",
    "ar-AE": "لا، إلغاء",
  },
  admin_confirm_reactivate_ok: {
    "en-US": "Yes, Reactivate",
    "ar-AE": "نعم، إعادة التفعيل",
  },
  admin_confirm_delete_title: {
    "en-US": "Are You Sure You Want to Delete This Plate?",
    "ar-AE": "هل أنت متأكد أنك تريد حذف هذه اللوحة؟",
  },
  admin_confirm_delete_keep: {
    "en-US": "No, Keep It",
    "ar-AE": "لا، احتفظ بها",
  },
  admin_confirm_delete_ok: {
    "en-US": "Yes, Delete",
    "ar-AE": "نعم، حذف",
  },

  // Admin search page
  admin_search_placeholder: {
    "en-US": "Search Plate by number",
    "ar-AE": "ابحث عن لوحة برقمها",
  },
  admin_search_button: {
    "en-US": "Search",
    "ar-AE": "بحث",
  },

  // User dashboard headings
  user_active_listings_label: {
    "en-US": "Active Listings",
    "ar-AE": "الإعلانات النشطة",
  },
  user_slots_used_suffix: {
    "en-US": "slots used",
    "ar-AE": "خانات مستخدمة",
  },
  user_expired_listings_label: {
    "en-US": "Expired Listings",
    "ar-AE": "الإعلانات المنتهية",
  },
};
