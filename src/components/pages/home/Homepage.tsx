"use client";

import CustomButton from "@/components/shared/CustomButton";
import CustomHeroSection from "../../shared/CustomHeroSection";
import { SellUrgent } from "./SellUrgent";
import Testimonial from "./Testimonial/Testimonial";
import { useTranslation } from "@/hooks/useTranslation";

const Homepage = () => {
  const { t } = useTranslation();

  return (
    <div>
      <div>
        <CustomHeroSection bgImage="/homepage/hero_bg.png">
          <h2 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
            {t("home", "hero_title")}
          </h2>

          <p className="mt-4 text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-md">
            {t("home", "hero_subtitle")}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-8 w-full">
            <CustomButton
              btnText={t("home", "hero_browse_button")}
              btnLink="/number-plates/buy"
              className="bg-primary text-secondary font-semibold hover:bg-transparent hover:text-primary border border-primary"
              btnIcon="Search"
            />

            <CustomButton
              btnText={t("home", "hero_list_button")}
              btnLink="/number-plates/sell"
              className="bg-transparent border border-primary text-primary hover:bg-primary hover:text-secondary font-semibold"
              btnIcon="HiOutlinePlus"
            />

            <CustomButton
              btnText={t("home", "hero_vip_button")}
              btnLink="/vip"
              className="bg-transparent border border-primary text-primary hover:bg-primary hover:text-secondary font-semibold"
              btnIcon="HiOutlinePlus"
            />
          </div>
        </CustomHeroSection>
      </div>
      <div className="mt-20">
        <SellUrgent />
      </div>
      <div className="mt-20 customContainer mx-auto">
        <Testimonial />
      </div>
    </div>
  );
};

export default Homepage;
