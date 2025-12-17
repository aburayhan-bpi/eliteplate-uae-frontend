"use client";
import CustomButton from "@/components/shared/CustomButton";
import CustomCard from "@/components/shared/CustomCard";
import CustomHeroSection from "@/components/shared/CustomHeroSection";
import { Icons } from "@/utils/icons";
import VipRequestForm from "./VipRequestForm";
import { useTranslation } from "@/hooks/useTranslation";

const vipCardInfo: {
  id: number;
  icon: keyof typeof Icons;
  titleKey:
    | "card_plate_title"
    | "card_negotiation_title"
    | "card_secure_title";
  subtitleKey:
    | "card_plate_subtitle"
    | "card_negotiation_subtitle"
    | "card_secure_subtitle";
}[] = [
  {
    id: 1,
    icon: "Search",
    titleKey: "card_plate_title",
    subtitleKey: "card_plate_subtitle",
  },
  {
    id: 2,
    icon: "LuDollarSign",
    titleKey: "card_negotiation_title",
    subtitleKey: "card_negotiation_subtitle",
  },
  {
    id: 3,
    icon: "FiShield",
    titleKey: "card_secure_title",
    subtitleKey: "card_secure_subtitle",
  },
];

const VIP = () => {
  const { t } = useTranslation();

  return (
    <div>
      {/* Hero */}
      <CustomHeroSection
        bgImage="/vip/vip_bg.png"
        minHeight="min-h-[20vh] md:min-h-[calc(100vh-55vh)]"
      >
        <h2 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
          {t("vip", "hero_title")}
        </h2>

        <p className="mt-4 text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-md">
          {t("vip", "hero_subtitle")}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-8 w-full">
          <CustomButton
            btnText={t("vip", "hero_button")}
            btnLink="/number-plates/buy"
            className="bg-primary text-secondary font-semibold hover:bg-transparent hover:backdrop-blur-xs hover:text-primary border border-primary"
            btnIcon="CiStar"
            iconClassName="w-5 h-5"
          />
        </div>
      </CustomHeroSection>

      {/* Cards Section */}
      <div className="customContainer mx-auto px-4 sm:px-6 lg:px-8 2xl:px-0 py-16">
        <div
          className="
          grid 
          grid-cols-1 
          sm:grid-cols-2 
          lg:grid-cols-3 
          gap-6 
          place-items-center
        "
        >
          {vipCardInfo.map((item) => (
            <CustomCard
              key={item.id}
              Icon={item?.icon as keyof typeof Icons}
              title={t("vip", item.titleKey)}
              subtitle={t("vip", item.subtitleKey)}
              iconParentClassName="bg-primary"
              iconClassName="text-black"
            />
          ))}
        </div>
      </div>

      {/* Form Section */}
      <VipRequestForm />
    </div>
  );
};

export default VIP;
