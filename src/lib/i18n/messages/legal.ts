import type { Locale } from "../config";

// Legal pages: Privacy Policy & Terms of Service
// Only short headings and paragraphs are translated here.
// If you change the content structure in the components,
// keep these keys in sync.

type LegalMessages = {
  // Privacy Policy
  pp_title: Record<Locale, string>;
  pp_effective_date_label: Record<Locale, string>;
  pp_effective_date_value: Record<Locale, string>;
  pp_intro: Record<Locale, string>;

  pp_info_collect_title: Record<Locale, string>;
  pp_info_collect_intro: Record<Locale, string>;
  pp_info_collect_mobile_label: Record<Locale, string>;
  pp_info_collect_mobile_body: Record<Locale, string>;

  pp_use_info_title: Record<Locale, string>;
  pp_use_info_intro: Record<Locale, string>;
  pp_use_info_public_display_label: Record<Locale, string>;
  pp_use_info_public_display_body: Record<Locale, string>;
  pp_use_info_comm_label: Record<Locale, string>;
  pp_use_info_comm_intro: Record<Locale, string>;
  pp_use_info_comm_point_1: Record<Locale, string>;
  pp_use_info_comm_point_2: Record<Locale, string>;
  pp_use_info_comm_point_3: Record<Locale, string>;
  pp_use_info_note_no_sensitive: Record<Locale, string>;

  pp_data_protection_title: Record<Locale, string>;
  pp_data_protection_body: Record<Locale, string>;

  pp_content_guidelines_title: Record<Locale, string>;
  pp_content_guidelines_intro: Record<Locale, string>;
  pp_content_guidelines_point_1: Record<Locale, string>;
  pp_content_guidelines_point_2: Record<Locale, string>;
  pp_content_guidelines_point_3: Record<Locale, string>;

  pp_consent_title: Record<Locale, string>;
  pp_consent_intro: Record<Locale, string>;
  pp_consent_point_1: Record<Locale, string>;
  pp_consent_point_2: Record<Locale, string>;

  pp_third_parties_title: Record<Locale, string>;
  pp_third_parties_body: Record<Locale, string>;

  pp_cookies_title: Record<Locale, string>;
  pp_cookies_body: Record<Locale, string>;

  pp_contact_title: Record<Locale, string>;
  pp_contact_body: Record<Locale, string>;

  // Terms of Service
  tos_title: Record<Locale, string>;
  tos_effective_date_label: Record<Locale, string>;
  tos_effective_date_value: Record<Locale, string>;
  tos_intro: Record<Locale, string>;

  tos_eligibility_title: Record<Locale, string>;
  tos_eligibility_point_1: Record<Locale, string>;
  tos_eligibility_point_2: Record<Locale, string>;
  tos_eligibility_point_3: Record<Locale, string>;

  tos_adverts_title: Record<Locale, string>;
  tos_adverts_listing_free_heading: Record<Locale, string>;
  tos_adverts_listing_free_body: Record<Locale, string>;
  tos_adverts_listing_free_point_1: Record<Locale, string>;
  tos_adverts_listing_free_point_2: Record<Locale, string>;
  tos_adverts_duration_heading: Record<Locale, string>;
  tos_adverts_duration_body: Record<Locale, string>;
  tos_adverts_duration_intro_actions: Record<Locale, string>;
  tos_adverts_duration_point_1: Record<Locale, string>;
  tos_adverts_duration_point_2: Record<Locale, string>;
  tos_adverts_duplicate_heading: Record<Locale, string>;
  tos_adverts_duplicate_body: Record<Locale, string>;
  tos_adverts_limit_heading: Record<Locale, string>;
  tos_adverts_limit_body: Record<Locale, string>;

  tos_content_guidelines_title: Record<Locale, string>;
  tos_content_guidelines_intro: Record<Locale, string>;
  tos_content_guidelines_point_1: Record<Locale, string>;
  tos_content_guidelines_point_2: Record<Locale, string>;
  tos_content_guidelines_point_3: Record<Locale, string>;

  tos_public_visibility_title: Record<Locale, string>;
  tos_public_visibility_intro: Record<Locale, string>;
  tos_public_visibility_point_1: Record<Locale, string>;
  tos_public_visibility_point_2_intro: Record<Locale, string>;
  tos_public_visibility_point_2_sub_1: Record<Locale, string>;
  tos_public_visibility_point_2_sub_2: Record<Locale, string>;
  tos_public_visibility_point_2_sub_3: Record<Locale, string>;

  tos_liability_title: Record<Locale, string>;
  tos_liability_point_1: Record<Locale, string>;
  tos_liability_point_2: Record<Locale, string>;
  tos_liability_point_3: Record<Locale, string>;

  tos_modifications_title: Record<Locale, string>;
  tos_modifications_body: Record<Locale, string>;

  tos_governing_law_title: Record<Locale, string>;
  tos_governing_law_body: Record<Locale, string>;

  tos_contact_title: Record<Locale, string>;
  tos_contact_body: Record<Locale, string>;
};

export const legalMessages: LegalMessages = {
  // Privacy Policy
  pp_title: {
    "en-US": "Privacy Policy",
    "ar-AE": "سياسة الخصوصية",
  },
  pp_effective_date_label: {
    "en-US": "Effective Date",
    "ar-AE": "تاريخ السريان",
  },
  pp_effective_date_value: {
    "en-US": "1st January 2026",
    "ar-AE": "1 يناير 2026",
  },
  pp_intro: {
    "en-US":
      'eliteplate.com ("we", "our", or "the Website") is committed to protecting your privacy and ensuring transparency in how we collect and use your information in compliance with the UAE laws on data protection and electronic transactions.',
    "ar-AE":
      'تلتزم eliteplate.com ("نحن" أو "موقع الويب") بحماية خصوصيتك وضمان الشفافية في كيفية جمع معلوماتك واستخدامها وفقًا لقوانين حماية البيانات والمعاملات الإلكترونية في دولة الإمارات العربية المتحدة.',
  },

  pp_info_collect_title: {
    "en-US": "1. Information We Collect",
    "ar-AE": "1. المعلومات التي نجمعها",
  },
  pp_info_collect_intro: {
    "en-US":
      "We only collect the minimum personal information required to operate our platform effectively:",
    "ar-AE":
      "نقوم بجمع الحد الأدنى فقط من المعلومات الشخصية اللازمة لتشغيل منصتنا بشكل فعّال:",
  },
  pp_info_collect_mobile_label: {
    "en-US": "Mobile Phone Number",
    "ar-AE": "رقم الهاتف المحمول",
  },
  pp_info_collect_mobile_body: {
    "en-US": "Collected when you list a number plate or contact us.",
    "ar-AE": "نقوم بجمعه عندما تقوم بإدراج لوحة أرقام أو عند التواصل معنا.",
  },

  pp_use_info_title: {
    "en-US": "2. How We Use Your Information",
    "ar-AE": "2. كيفية استخدامنا لمعلوماتك",
  },
  pp_use_info_intro: {
    "en-US":
      "By using eliteplate.com, you agree to the following uses of your mobile number:",
    "ar-AE":
      "باستخدامك لموقع eliteplate.com، فإنك توافق على استخدام رقم هاتفك المحمول بالطرق التالية:",
  },
  pp_use_info_public_display_label: {
    "en-US": "Public Display",
    "ar-AE": "العرض العام",
  },
  pp_use_info_public_display_body: {
    "en-US":
      "Your mobile number will be publicly visible on your advert to allow potential buyers to contact you directly.",
    "ar-AE":
      "سيكون رقم هاتفك المحمول ظاهرًا للعامة في إعلانك لتمكين المشترين المحتملين من التواصل معك مباشرة.",
  },
  pp_use_info_comm_label: {
    "en-US": "Communication",
    "ar-AE": "التواصل",
  },
  pp_use_info_comm_intro: {
    "en-US": "We may contact you via WhatsApp, SMS, or phone to:",
    "ar-AE":
      "قد نتواصل معك عبر واتساب أو الرسائل النصية أو الاتصال الهاتفي من أجل:",
  },
  pp_use_info_comm_point_1: {
    "en-US": "Suggest preferred plate matches based on your activity.",
    "ar-AE": "اقتراح لوحات مناسبة بناءً على نشاطك على المنصة.",
  },
  pp_use_info_comm_point_2: {
    "en-US": "Present offers or interest from buyers.",
    "ar-AE": "عرض العروض أو إبداء الاهتمام من المشترين.",
  },
  pp_use_info_comm_point_3: {
    "en-US": "Share promotional or important updates related to your advert.",
    "ar-AE": "مشاركة التحديثات الترويجية أو الهامة المتعلقة بإعلانك.",
  },
  pp_use_info_note_no_sensitive: {
    "en-US":
      "We do not collect or store names, addresses, payment details, or any other sensitive personal information.",
    "ar-AE":
      "لا نقوم بجمع أو تخزين الأسماء أو العناوين أو بيانات الدفع أو أي معلومات شخصية حساسة أخرى.",
  },

  pp_data_protection_title: {
    "en-US": "3. Data Protection & Hosting",
    "ar-AE": "3. حماية البيانات والاستضافة",
  },
  pp_data_protection_body: {
    "en-US":
      "Your phone number is stored securely in accordance with UAE regulations. We use industry-standard encryption and hosting within the UAE where possible.",
    "ar-AE":
      "يتم تخزين رقم هاتفك بطريقة آمنة وفقًا للوائح المعمول بها في دولة الإمارات العربية المتحدة. نستخدم تقنيات تشفير واستضافة بمعايير معتمدة في القطاع، وضمن الدولة حيثما أمكن.",
  },

  pp_content_guidelines_title: {
    "en-US": "4. Content Guidelines",
    "ar-AE": "4. إرشادات المحتوى",
  },
  pp_content_guidelines_intro: {
    "en-US": "By submitting a listing, you agree that:",
    "ar-AE": "من خلال تقديم إعلان، فإنك توافق على ما يلي:",
  },
  pp_content_guidelines_point_1: {
    "en-US":
      "The information is accurate and you are legally allowed to sell or list the number plate.",
    "ar-AE":
      "أن المعلومات المقدمة صحيحة وأنك مخوّل قانونيًا لبيع أو إدراج لوحة الأرقام.",
  },
  pp_content_guidelines_point_2: {
    "en-US": "You will not post any misleading, false, or infringing content.",
    "ar-AE": "لن تقوم بنشر أي محتوى مضلل أو كاذب أو منتهك للحقوق.",
  },
  pp_content_guidelines_point_3: {
    "en-US":
      "eliteplate.com reserves the right to moderate or remove any advert that violates these terms or applicable UAE laws.",
    "ar-AE":
      "تحتفظ eliteplate.com بالحق في تعديل أو إزالة أي إعلان يخالف هذه الشروط أو القوانين المعمول بها في دولة الإمارات العربية المتحدة.",
  },

  pp_consent_title: {
    "en-US": "5. Consent",
    "ar-AE": "5. الموافقة",
  },
  pp_consent_intro: {
    "en-US": "By listing a plate or contacting us:",
    "ar-AE": "من خلال إدراج لوحة أو التواصل معنا، فإنك:",
  },
  pp_consent_point_1: {
    "en-US":
      "You explicitly consent to the public display of your mobile number.",
    "ar-AE": "تمنح موافقة صريحة على عرض رقم هاتفك بشكل علني.",
  },
  pp_consent_point_2: {
    "en-US":
      "You acknowledge and agree to be contacted regarding offers, matches, or promotions.",
    "ar-AE":
      "تقر وتوافق على أن يتم التواصل معك بخصوص العروض أو المطابقات أو الحملات الترويجية.",
  },

  pp_third_parties_title: {
    "en-US": "6. Third Parties",
    "ar-AE": "6. الأطراف الثالثة",
  },
  pp_third_parties_body: {
    "en-US":
      "We do not sell, rent, or share your personal information with any third party unless required by UAE law or in response to legal requests by regulatory authorities.",
    "ar-AE":
      "لا نقوم ببيع أو تأجير أو مشاركة معلوماتك الشخصية مع أي طرف ثالث إلا إذا تطلب ذلك قانون الإمارات أو استجابة لطلبات قانونية من الجهات التنظيمية.",
  },

  pp_cookies_title: {
    "en-US": "7. Cookies & Analytics",
    "ar-AE": "7. ملفات تعريف الارتباط والتحليلات",
  },
  pp_cookies_body: {
    "en-US":
      "eliteplate.com may use cookies and analytical tools to improve the user experience. No personal or identifiable data is shared or tracked beyond standard usage patterns.",
    "ar-AE":
      "قد يستخدم موقع eliteplate.com ملفات تعريف الارتباط وأدوات التحليل لتحسين تجربة المستخدم. ولا يتم مشاركة أو تتبع أي بيانات شخصية أو قابلة للتعريف خارج نطاق أنماط الاستخدام العامة.",
  },

  pp_contact_title: {
    "en-US": "8. Contact Us",
    "ar-AE": "8. تواصل معنا",
  },
  pp_contact_body: {
    "en-US":
      "If you have questions or concerns about your data, you can reach us at: Support@eliteplate.com",
    "ar-AE":
      "إذا كانت لديك أسئلة أو مخاوف بشأن بياناتك، يمكنك التواصل معنا على: Support@eliteplate.com",
  },

  // Terms of Service
  tos_title: {
    "en-US": "Terms of Service",
    "ar-AE": "شروط الخدمة",
  },
  tos_effective_date_label: {
    "en-US": "Effective Date",
    "ar-AE": "تاريخ السريان",
  },
  tos_effective_date_value: {
    "en-US": "1st January 2026",
    "ar-AE": "1 يناير 2026",
  },
  tos_intro: {
    "en-US":
      'Welcome to eliteplate.com, an online platform that allows users to list and browse UAE vehicle number plates. By using this website, you agree to be bound by these Terms of Service ("Terms"). If you do not agree, please do not use the platform.',
    "ar-AE":
      'مرحبًا بك في eliteplate.com، وهي منصة إلكترونية تتيح للمستخدمين إدراج لوحات أرقام المركبات في دولة الإمارات وتصفحها. باستخدامك لهذا الموقع، فإنك توافق على الالتزام بشروط الخدمة هذه ("الشروط"). إذا لم تكن موافقًا، فيرجى عدم استخدام المنصة.',
  },

  tos_eligibility_title: {
    "en-US": "1. Eligibility and Account Access",
    "ar-AE": "1. الأهلية والوصول إلى الحساب",
  },
  tos_eligibility_point_1: {
    "en-US": "You must be 18 years or older to use eliteplate.com.",
    "ar-AE": "يجب أن يكون عمرك 18 عامًا أو أكثر لاستخدام موقع eliteplate.com.",
  },
  tos_eligibility_point_2: {
    "en-US":
      "To list an advert, you must verify your account using your mobile number via a One-Time Password (OTP). No password is required.",
    "ar-AE":
      "لإدراج إعلان، يجب عليك توثيق حسابك باستخدام رقم هاتفك المحمول من خلال رمز تحقق لمرة واحدة (OTP)، ولا يلزم وجود كلمة مرور.",
  },
  tos_eligibility_point_3: {
    "en-US":
      "You are responsible for maintaining the security of your mobile number and ensuring that only authorized persons have access to your account.",
    "ar-AE":
      "أنت المسؤول عن الحفاظ على سرية رقم هاتفك وضمان أن الأشخاص المخوّلين فقط هم من يمكنهم الوصول إلى حسابك.",
  },

  tos_adverts_title: {
    "en-US": "2. Advert Listings",
    "ar-AE": "2. الإعلانات",
  },
  tos_adverts_listing_free_heading: {
    "en-US": "Listing an advert is currently free.",
    "ar-AE": "إدراج الإعلان حاليًا مجاني.",
  },
  tos_adverts_listing_free_body: {
    "en-US":
      "We reserve the right to introduce paid listing options in the future — If this occurs:",
    "ar-AE":
      "نحتفظ بالحق في تقديم خيارات إعلانات مدفوعة في المستقبل — وفي حال حدوث ذلك:",
  },
  tos_adverts_listing_free_point_1: {
    "en-US": "You will be notified in advance.",
    "ar-AE": "سيتم إخطارك بذلك مسبقًا.",
  },
  tos_adverts_listing_free_point_2: {
    "en-US":
      "You will have the option to remove your listing without any cost.",
    "ar-AE": "سيكون لديك خيار إزالة إعلانك دون أي تكلفة.",
  },
  tos_adverts_duration_heading: {
    "en-US": "Listing Duration.",
    "ar-AE": "مدة عرض الإعلان.",
  },
  tos_adverts_duration_body: {
    "en-US":
      "Each advert remains live for 60 days, after which it will automatically expire.",
    "ar-AE": "يبقى كل إعلان فعّالاً لمدة 60 يومًا، وبعد ذلك ينتهي تلقائيًا.",
  },
  tos_adverts_duration_intro_actions: {
    "en-US": "You can:",
    "ar-AE": "يمكنك:",
  },
  tos_adverts_duration_point_1: {
    "en-US": "Renew your advert for free by logging in.",
    "ar-AE": "تجديد إعلانك مجانًا عن طريق تسجيل الدخول.",
  },
  tos_adverts_duration_point_2: {
    "en-US": "Edit or delete your advert at any time.",
    "ar-AE": "تعديل إعلانك أو حذفه في أي وقت.",
  },
  tos_adverts_duplicate_heading: {
    "en-US": "Duplicate Listings:",
    "ar-AE": "الإعلانات المكررة:",
  },
  tos_adverts_duplicate_body: {
    "en-US":
      "You may not list the same number plate more than once. If a number is already live on the platform, duplicate adverts will be removed.",
    "ar-AE":
      "لا يجوز لك إدراج نفس لوحة الأرقام أكثر من مرة. إذا كانت اللوحة معروضة بالفعل على المنصة، فسيتم إزالة الإعلانات المكررة.",
  },
  tos_adverts_limit_heading: {
    "en-US": "Ad Limit:",
    "ar-AE": "حد الإعلانات:",
  },
  tos_adverts_limit_body: {
    "en-US":
      "Each account may host up to 5 live adverts. We reserve the right to adjust this limit at any time.",
    "ar-AE":
      "يمكن لكل حساب أن يحتوي على ما يصل إلى 5 إعلانات نشطة. ونحتفظ بالحق في تعديل هذا الحد في أي وقت.",
  },

  tos_content_guidelines_title: {
    "en-US": "3. Content Guidelines",
    "ar-AE": "3. إرشادات المحتوى",
  },
  tos_content_guidelines_intro: {
    "en-US": "By submitting a listing, you agree that:",
    "ar-AE": "من خلال تقديم إعلان، فإنك توافق على ما يلي:",
  },
  tos_content_guidelines_point_1: {
    "en-US":
      "The information is accurate and you are legally allowed to sell or list the number plate.",
    "ar-AE":
      "أن المعلومات المقدمة صحيحة وأنك مخوّل قانونيًا لبيع أو إدراج لوحة الأرقام.",
  },
  tos_content_guidelines_point_2: {
    "en-US": "You will not post any misleading, false, or infringing content.",
    "ar-AE": "لن تقوم بنشر أي محتوى مضلل أو كاذب أو منتهك للحقوق.",
  },
  tos_content_guidelines_point_3: {
    "en-US":
      "eliteplate.com reserves the right to moderate or remove any advert that violates these terms or applicable UAE laws.",
    "ar-AE":
      "تحتفظ eliteplate.com بالحق في تعديل أو إزالة أي إعلان يخالف هذه الشروط أو القوانين المعمول بها في دولة الإمارات العربية المتحدة.",
  },

  tos_public_visibility_title: {
    "en-US": "4. Public Visibility & Communication",
    "ar-AE": "4. الظهور العام والتواصل",
  },
  tos_public_visibility_intro: {
    "en-US": "By submitting a listing, you agree that:",
    "ar-AE": "من خلال تقديم إعلان، فإنك توافق على ما يلي:",
  },
  tos_public_visibility_point_1: {
    "en-US":
      "Your mobile number will be publicly displayed on your advert to allow buyers to contact you directly.",
    "ar-AE":
      "سيتم عرض رقم هاتفك المحمول بشكل علني في إعلانك لتمكين المشترين من التواصل معك مباشرة.",
  },
  tos_public_visibility_point_2_intro: {
    "en-US":
      "You consent to eliteplate.com contacting you by phone, SMS, or WhatsApp to:",
    "ar-AE":
      "توافق على قيام eliteplate.com بالتواصل معك عبر الهاتف أو الرسائل النصية أو واتساب من أجل:",
  },
  tos_public_visibility_point_2_sub_1: {
    "en-US": "Share preferred plate suggestions",
    "ar-AE": "مشاركة اقتراحات لوحات مفضلة",
  },
  tos_public_visibility_point_2_sub_2: {
    "en-US": "Present offers or interest in your listing",
    "ar-AE": "عرض العروض أو الاهتمام بإعلانك",
  },
  tos_public_visibility_point_2_sub_3: {
    "en-US": "Notify you of platform changes or updates",
    "ar-AE": "إبلاغك بأي تغييرات أو تحديثات على المنصة",
  },

  tos_liability_title: {
    "en-US": "5. Liability & Disclaimer",
    "ar-AE": "5. المسؤولية وإخلاء المسؤولية",
  },
  tos_liability_point_1: {
    "en-US":
      "eliteplate.com acts only as a classifieds platform. We do not broker, verify, or guarantee the sale of any number plate listed.",
    "ar-AE":
      "تعمل eliteplate.com كمنصة إعلانات مبوبة فقط. ولا نقوم بالتوسط أو التحقق أو ضمان بيع أي لوحة أرقام معروضة.",
  },
  tos_liability_point_2: {
    "en-US":
      "Plate transfers should only be conducted at Government authorised traffic departments. Money should not be exchanged until the transfer is complete. We do not recommend accepting cheques as a form of payment.",
    "ar-AE":
      "يجب أن تتم عمليات نقل اللوحات فقط في إدارات المرور المعتمدة من الحكومة. لا يُنصح بتبادل الأموال قبل إتمام عملية النقل، كما لا نوصي بقبول الشيكات كوسيلة للدفع.",
  },
  tos_liability_point_3: {
    "en-US":
      "We are not liable for any loss or damage resulting from your use of the platform.",
    "ar-AE": "لا نتحمل أي مسؤولية عن أي خسارة أو ضرر ينشأ عن استخدامك للمنصة.",
  },

  tos_modifications_title: {
    "en-US": "6. Modifications to the Terms",
    "ar-AE": "6. تعديلات على الشروط",
  },
  tos_modifications_body: {
    "en-US":
      "We may update these Terms from time to time to reflect changes in our services or applicable UAE law. Changes will be posted here and your continued use of the website constitutes acceptance.",
    "ar-AE":
      "قد نقوم بتحديث هذه الشروط من حين لآخر لتعكس التغييرات في خدماتنا أو في القوانين المعمول بها في دولة الإمارات العربية المتحدة. سيتم نشر أي تغييرات هنا، ويُعد استمرارك في استخدام الموقع قبولاً بهذه التغييرات.",
  },

  tos_governing_law_title: {
    "en-US": "7. Governing Law",
    "ar-AE": "7. القانون الحاكم",
  },
  tos_governing_law_body: {
    "en-US":
      "These Terms are governed by the laws of the United Arab Emirates. Any dispute arising shall be resolved in accordance with applicable UAE regulations.",
    "ar-AE":
      "تخضع هذه الشروط لقوانين دولة الإمارات العربية المتحدة. ويتم حل أي نزاع ينشأ وفقًا للأنظمة المعمول بها في الدولة.",
  },

  tos_contact_title: {
    "en-US": "8. Contact Us",
    "ar-AE": "8. تواصل معنا",
  },
  tos_contact_body: {
    "en-US": "For any questions, please contact us at: hello@eliteplate.com",
    "ar-AE": "لأي استفسارات، يرجى التواصل معنا على: hello@eliteplate.com",
  },
};
