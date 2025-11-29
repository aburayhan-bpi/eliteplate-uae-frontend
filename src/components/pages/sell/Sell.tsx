"use client";
import CustomButton from "@/components/shared/CustomButton";
import CustomCard from "@/components/shared/CustomCard";
import CustomHeroSection from "@/components/shared/CustomHeroSection";
import { Icons } from "@/utils/icons";
import ListYourPlateForm from "./ListYourPlateForm";
import { useTranslation } from "@/hooks/useTranslation";

const sellCardInfo: {
  id: number;
  icon: keyof typeof Icons;
  titleKey: "card_list_title" | "card_offers_title" | "card_complete_title";
  subtitleKey:
    | "card_list_subtitle"
    | "card_offers_subtitle"
    | "card_complete_subtitle";
}[] = [
  {
    id: 1,
    icon: "LuNotebookPen",
    titleKey: "card_list_title",
    subtitleKey: "card_list_subtitle",
  },
  {
    id: 2,
    icon: "LuDollarSign",
    titleKey: "card_offers_title",
    subtitleKey: "card_offers_subtitle",
  },
  {
    id: 3,
    icon: "FaRegStar",
    titleKey: "card_complete_title",
    subtitleKey: "card_complete_subtitle",
  },
];
const Sell = ({
  mode = "create",
  id,
}: {
  mode?: "create" | "edit";
  id?: string;
}) => {
  const { t } = useTranslation();

  return (
    <div>
      <CustomHeroSection
        bgImage="/number-plates/sell/sell_bg.png"
        minHeight="min-h-[20vh] md:min-h-[calc(100vh-55vh)]"
      >
        <h2 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
          {mode === "edit"
            ? t("sell", "hero_title_edit")
            : t("sell", "hero_title_create")}
        </h2>

        <p className="mt-4 text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-md">
          {mode === "edit"
            ? t("sell", "hero_subtitle_edit")
            : t("sell", "hero_subtitle_create")}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-8 w-full">
          <CustomButton
            btnText={t("sell", "hero_cta_list_now")}
            btnLink="/number-plates/buy"
            className="bg-transparent border border-primary text-primary hover:bg-primary hover:text-secondary font-semibold"
            btnIcon="MdOutlineFileUpload"
          />

          <CustomButton
            btnText={t("sell", "hero_cta_instant_offer")}
            btnLink="/number-plates/buy"
            className="bg-primary text-secondary font-semibold hover:bg-transparent hover:text-primary border border-primary"
            btnIcon="AiOutlineThunderbolt"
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
          {sellCardInfo.map((item) => (
            <CustomCard
              key={item.id}
              Icon={item?.icon as keyof typeof Icons}
              title={t("sell", item.titleKey)}
              subtitle={t("sell", item.subtitleKey)}
              iconParentClassName="bg-primary"
              iconClassName="text-black"
            />
          ))}
        </div>
      </div>

      {/* Form Section */}
      <ListYourPlateForm mode={mode} plateId={id} />
    </div>
  );
};

export default Sell;
