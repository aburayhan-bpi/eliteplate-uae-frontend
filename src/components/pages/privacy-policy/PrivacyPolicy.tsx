"use client";

import CustomHeroSection from "../../shared/CustomHeroSection";
import PrivacyPolicyContent from "./PrivacyPolicyContent";
import { useTranslation } from "@/hooks/useTranslation";

const PrivacyPolicy = () => {
  const { t } = useTranslation();
  return (
    <div className="">
      <CustomHeroSection
        bgImage="/privacy-policy/pp_bg.png"
        minHeight="min-h-[20vh] md:min-h-[calc(100vh-55vh)]"
      >
        <h2 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
          {t("legal", "pp_title")}
        </h2>
      </CustomHeroSection>

      <div className="customContainer mx-auto">
        <PrivacyPolicyContent />
      </div>
    </div>
  );
};

export default PrivacyPolicy;
