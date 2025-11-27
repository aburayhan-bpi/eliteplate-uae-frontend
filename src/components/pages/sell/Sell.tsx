"use client";
import CustomButton from "@/components/shared/CustomButton";
import CustomCard from "@/components/shared/CustomCard";
import CustomHeroSection from "@/components/shared/CustomHeroSection";
import { Icons } from "@/utils/icons";
import ListYourPlateForm from "./ListYourPlateForm";

const sellCardInfo: {
  id: number;
  icon: keyof typeof Icons;
  title: string;
  subtitle: string;
}[] = [
  {
    id: 1,
    icon: "LuNotebookPen",
    title: "List Your Plate",
    subtitle:
      "Create a free listing and we will connect you to thousands of potential buyers.",
  },
  {
    id: 2,
    icon: "LuDollarSign",
    title: "Get Offers",
    subtitle:
      "Receive competitive offers from our network of premium plate buyers,",
  },
  {
    id: 3,
    icon: "FaRegStar",
    title: "Complete Sale",
    subtitle:
      "Transfer ownership through the traffic department directly with the buyer",
  },
];
const Sell = ({
  mode = "create",
  id,
}: {
  mode?: "create" | "edit";
  id?: string;
}) => {
  return (
    <div>
      <CustomHeroSection
        bgImage="/number-plates/sell/sell_bg.png"
        minHeight="min-h-[20vh] md:min-h-[calc(100vh-55vh)]"
      >
        <h2 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
          {/* Sell Your Plate Fast */}
          {mode === "edit" ? "Edit Your Plate" : "Sell Your Plate Fast"}
        </h2>

        {/* <p className="mt-4 text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-md">
          List your plate directly to thousands of buyers. No commissions. No
          hassles.
        </p> */}
        <p className="mt-4 text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-md">
          {mode === "edit"
            ? "Update your plate details below."
            : "List your plate directly to thousands of buyers. No commissions."}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-8 w-full">
          <CustomButton
            btnText="List Now For Free"
            btnLink="/number-plates/buy"
            className="bg-transparent border border-primary text-primary hover:bg-primary hover:text-secondary font-semibold"
            btnIcon="MdOutlineFileUpload"
          />

          <CustomButton
            btnText="Get Instant Offer"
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
              title={item?.title}
              subtitle={item?.subtitle}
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
