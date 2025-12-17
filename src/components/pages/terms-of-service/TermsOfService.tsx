"use client";

import CustomHeroSection from "@/components/shared/CustomHeroSection";
import TermsOfServiceContent from "./TermsOfServiceContent";
import { useTranslation } from "@/hooks/useTranslation";

const TermsOfService = () => {
  const { t } = useTranslation();
  return (
    <div>
      <CustomHeroSection
        bgImage="/terms-of-service/tos_bg.png"
        minHeight="min-h-[20vh] md:min-h-[calc(100vh-55vh)]"
      >
        <h2 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
          {t("legal", "tos_title")}
        </h2>
      </CustomHeroSection>

      <div className="customContainer mx-auto">
        <TermsOfServiceContent />
      </div>
    </div>
  );
};

export default TermsOfService;
