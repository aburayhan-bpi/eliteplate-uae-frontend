"use client";

import { useTranslation } from "@/hooks/useTranslation";

const PrivacyPolicyContent = () => {
  const { t } = useTranslation();
  return (
    <section className="w-full py-12 px-5 md:px-10 lg:px-20 customContainer mx-auto text-[#E5E5E5]">
      {/* Effective Date */}
      <p className="text-lg sm:text-xl font-semibold">
        {t("legal", "pp_effective_date_label")}:{" "}
        {t("legal", "pp_effective_date_value")}
      </p>

      {/* Intro Paragraph */}
      <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#C8C8C8]">
        {t("legal", "pp_intro")}
      </p>

      <hr className="border-[#333] my-10" />

      {/* 1. Information We Collect */}
      <h3 className="text-xl sm:text-2xl font-semibold">
        {t("legal", "pp_info_collect_title")}
      </h3>

      <p className="mt-4 text-sm sm:text-base text-[#C8C8C8] leading-relaxed">
        {t("legal", "pp_info_collect_intro")}
      </p>

      <ul className="list-disc ml-6 mt-4 text-sm sm:text-base leading-relaxed text-[#C8C8C8] space-y-2">
        <li>
          <span className="font-semibold text-white">
            {t("legal", "pp_info_collect_mobile_label")}:
          </span>{" "}
          {t("legal", "pp_info_collect_mobile_body")}
        </li>
      </ul>

      <hr className="border-[#333] my-10" />

      {/* 2. How We Use Your Information */}
      <h3 className="text-xl sm:text-2xl font-semibold">
        {t("legal", "pp_use_info_title")}
      </h3>

      <p className="mt-4 text-sm sm:text-base text-[#C8C8C8]">
        {t("legal", "pp_use_info_intro")}
      </p>

      <ul className="list-disc ml-6 mt-4 text-sm sm:text-base text-[#C8C8C8] leading-relaxed space-y-2">
        <li>
          <span className="font-semibold text-white">
            {t("legal", "pp_use_info_public_display_label")}:
          </span>{" "}
          {t("legal", "pp_use_info_public_display_body")}
        </li>

        <li>
          <span className="font-semibold text-white">
            {t("legal", "pp_use_info_comm_label")}:
          </span>{" "}
          {t("legal", "pp_use_info_comm_intro")}
          <ol className="list-decimal ml-6 mt-2 space-y-1">
            <li>{t("legal", "pp_use_info_comm_point_1")}</li>
            <li>{t("legal", "pp_use_info_comm_point_2")}</li>
            <li>{t("legal", "pp_use_info_comm_point_3")}</li>
          </ol>
        </li>
      </ul>

      <p className="mt-4 text-sm sm:text-base text-[#C8C8C8] leading-relaxed">
        {t("legal", "pp_use_info_note_no_sensitive")}
      </p>

      <hr className="border-[#333] my-10" />

      {/* 3. Data Protection */}
      <h3 className="text-xl sm:text-2xl font-semibold">
        {t("legal", "pp_data_protection_title")}
      </h3>

      <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#C8C8C8]">
        {t("legal", "pp_data_protection_body")}
      </p>

      <hr className="border-[#333] my-10" />

      {/* 4. Content Guidelines */}
      <h3 className="text-xl sm:text-2xl font-semibold">
        {t("legal", "pp_content_guidelines_title")}
      </h3>

      <p className="mt-4 text-sm sm:text-base text-[#C8C8C8]">
        {t("legal", "pp_content_guidelines_intro")}
      </p>

      <ul className="list-disc ml-6 mt-2 text-sm sm:text-base leading-relaxed text-[#C8C8C8] space-y-2">
        <li>{t("legal", "pp_content_guidelines_point_1")}</li>
        <li>{t("legal", "pp_content_guidelines_point_2")}</li>
        <li>{t("legal", "pp_content_guidelines_point_3")}</li>
      </ul>

      <hr className="border-[#333] my-10" />

      {/* 5. Consent */}
      <h3 className="text-xl sm:text-2xl font-semibold">
        {t("legal", "pp_consent_title")}
      </h3>

      <p className="mt-4 text-sm sm:text-base text-[#C8C8C8] leading-relaxed">
        {t("legal", "pp_consent_intro")}
      </p>

      <ul className="list-disc ml-6 mt-2 text-sm sm:text-base text-[#C8C8C8] leading-relaxed space-y-2">
        <li>{t("legal", "pp_consent_point_1")}</li>
        <li>{t("legal", "pp_consent_point_2")}</li>
      </ul>

      <hr className="border-[#333] my-10" />

      {/* 6. Third Parties */}
      <h3 className="text-xl sm:text-2xl font-semibold">
        {t("legal", "pp_third_parties_title")}
      </h3>

      <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#C8C8C8]">
        {t("legal", "pp_third_parties_body")}
      </p>

      <hr className="border-[#333] my-10" />

      {/* 7. Cookies */}
      <h3 className="text-xl sm:text-2xl font-semibold">
        {t("legal", "pp_cookies_title")}
      </h3>

      <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#C8C8C8]">
        {t("legal", "pp_cookies_body")}
      </p>

      <hr className="border-[#333] my-10" />

      {/* 8. Contact */}
      <h3 className="text-xl sm:text-2xl font-semibold">
        {t("legal", "pp_contact_title")}
      </h3>

      <p className="mt-4 text-sm sm:text-base text-[#C8C8C8] leading-relaxed">
        {t("legal", "pp_contact_body")}
      </p>
    </section>
  );
};

export default PrivacyPolicyContent;
