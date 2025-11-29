"use client";

import { useTranslation } from "@/hooks/useTranslation";

const TermsOfServiceContent = () => {
  const { t } = useTranslation();
  return (
    <section className="w-full py-12 px-5 md:px-10 lg:px-20 customContainer mx-auto text-[#E5E5E5]">
      {/* Effective Date */}
      <p className="text-lg sm:text-xl font-semibold">
        {t("legal", "tos_effective_date_label")}:{" "}
        {t("legal", "tos_effective_date_value")}
      </p>

      {/* Intro */}
      <p className="mt-6 leading-relaxed text-sm sm:text-base text-[#C8C8C8]">
        {t("legal", "tos_intro")}
      </p>

      <hr className="border-[#333] my-10" />

      {/* 1. Eligibility */}
      <h3 className="text-xl sm:text-2xl font-semibold">
        {t("legal", "tos_eligibility_title")}
      </h3>

      <ul className="list-disc ml-6 mt-4 text-sm sm:text-base leading-relaxed text-[#C8C8C8]">
        <li>{t("legal", "tos_eligibility_point_1")}</li>
        <li>{t("legal", "tos_eligibility_point_2")}</li>
        <li>{t("legal", "tos_eligibility_point_3")}</li>
      </ul>

      <hr className="border-[#333] my-10" />

      {/* 2. Advert Listings */}
      <h3 className="text-xl sm:text-2xl font-semibold">
        {t("legal", "tos_adverts_title")}
      </h3>

      <ul className="list-disc ml-6 mt-4 text-sm sm:text-base leading-relaxed text-[#C8C8C8]">
        {/* Listing Free */}
        <li>
          <span className="font-semibold text-white">
            {t("legal", "tos_adverts_listing_free_heading")}
          </span>
          <p className="mt-2">{t("legal", "tos_adverts_listing_free_body")}</p>
          <ol className="list-decimal ml-6 mt-2 space-y-1">
            <li>{t("legal", "tos_adverts_listing_free_point_1")}</li>
            <li>{t("legal", "tos_adverts_listing_free_point_2")}</li>
          </ol>
        </li>

        {/* Listing Duration */}
        <li className="mt-4">
          <span className="font-semibold text-white">
            {t("legal", "tos_adverts_duration_heading")}
          </span>
          <br />
          {t("legal", "tos_adverts_duration_body")}
          <p className="mt-2">
            {t("legal", "tos_adverts_duration_intro_actions")}
          </p>
          <ol className="list-decimal ml-6 mt-2 space-y-1">
            <li>{t("legal", "tos_adverts_duration_point_1")}</li>
            <li>{t("legal", "tos_adverts_duration_point_2")}</li>
          </ol>
        </li>

        {/* Duplicate */}
        <li className="mt-4">
          <span className="font-semibold text-white">
            {t("legal", "tos_adverts_duplicate_heading")}
          </span>
          <br />
          {t("legal", "tos_adverts_duplicate_body")}
        </li>

        {/* Ad Limit */}
        <li className="mt-4">
          <span className="font-semibold text-white">
            {t("legal", "tos_adverts_limit_heading")}
          </span>
          <br />
          {t("legal", "tos_adverts_limit_body")}
        </li>
      </ul>

      <hr className="border-[#333] my-10" />

      {/* 3. Content Guidelines */}
      <h3 className="text-xl sm:text-2xl font-semibold">
        {t("legal", "tos_content_guidelines_title")}
      </h3>

      <p className="mt-4 text-sm sm:text-base text-[#C8C8C8]">
        {t("legal", "tos_content_guidelines_intro")}
      </p>

      <ul className="list-disc ml-6 mt-2 text-sm sm:text-base leading-relaxed text-[#C8C8C8] space-y-2">
        <li>{t("legal", "tos_content_guidelines_point_1")}</li>
        <li>{t("legal", "tos_content_guidelines_point_2")}</li>
        <li>{t("legal", "tos_content_guidelines_point_3")}</li>
      </ul>

      <hr className="border-[#333] my-10" />

      {/* 4. Public Visibility */}
      <h3 className="text-xl sm:text-2xl font-semibold">
        {t("legal", "tos_public_visibility_title")}
      </h3>

      <p className="mt-4 text-sm sm:text-base text-[#C8C8C8]">
        {t("legal", "tos_public_visibility_intro")}
      </p>

      <ul className="list-disc ml-6 mt-2 text-sm sm:text-base leading-relaxed text-[#C8C8C8] space-y-2">
        <li>{t("legal", "tos_public_visibility_point_1")}</li>
        <li>
          {t("legal", "tos_public_visibility_point_2_intro")}
          <ol className="list-decimal ml-6 mt-2 space-y-1">
            <li>{t("legal", "tos_public_visibility_point_2_sub_1")}</li>
            <li>{t("legal", "tos_public_visibility_point_2_sub_2")}</li>
            <li>{t("legal", "tos_public_visibility_point_2_sub_3")}</li>
          </ol>
        </li>
      </ul>

      <hr className="border-[#333] my-10" />

      {/* 5. Liability */}
      <h3 className="text-xl sm:text-2xl font-semibold">
        {t("legal", "tos_liability_title")}
      </h3>

      <ul className="list-disc ml-6 mt-4 text-sm sm:text-base leading-relaxed text-[#C8C8C8] space-y-2">
        <li>{t("legal", "tos_liability_point_1")}</li>
        <li>{t("legal", "tos_liability_point_2")}</li>
        <li>{t("legal", "tos_liability_point_3")}</li>
      </ul>

      <hr className="border-[#333] my-10" />

      {/* 6. Modifications */}
      <h3 className="text-xl sm:text-2xl font-semibold">
        {t("legal", "tos_modifications_title")}
      </h3>

      <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#C8C8C8]">
        {t("legal", "tos_modifications_body")}
      </p>

      <hr className="border-[#333] my-10" />

      {/* 7. Governing Law */}
      <h3 className="text-xl sm:text-2xl font-semibold">
        {t("legal", "tos_governing_law_title")}
      </h3>

      <p className="mt-4 text-sm sm:text-base text-[#C8C8C8] leading-relaxed">
        {t("legal", "tos_governing_law_body")}
      </p>

      <hr className="border-[#333] my-10" />

      {/* 8. Contact */}
      <h3 className="text-xl sm:text-2xl font-semibold">
        {t("legal", "tos_contact_title")}
      </h3>

      <p className="mt-4 text-sm sm:text-base text-[#C8C8C8]">
        {t("legal", "tos_contact_body")}
      </p>
    </section>
  );
};

export default TermsOfServiceContent;
