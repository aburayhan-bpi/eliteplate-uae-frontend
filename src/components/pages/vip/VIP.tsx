"use client";
import CustomButton from "@/components/shared/CustomButton";
import CustomCard from "@/components/shared/CustomCard";
import CustomHeroSection from "@/components/shared/CustomHeroSection";
import { Icons } from "@/utils/icons";
import VipRequestForm from "./VipRequestForm";

const VIP = () => {
  const vipCardInfo: {
    id: number;
    icon: keyof typeof Icons;
    title: string;
    subtitle: string;
  }[] = [
    {
      id: 1,
      icon: "Search",
      title: "Plate Sourcing",
      subtitle:
        "We'll actively search across all emirates to find your specific plate number request.",
    },
    {
      id: 2,
      icon: "LuDollarSign",
      title: "Negotiation",
      subtitle:
        "Our experts negotiate the best possible price on your behalf with private sellers.",
    },
    {
      id: 3,
      icon: "FiShield",
      title: "Secure Transfer",
      subtitle:
        "We handle all paperwork and ensure legal transfer through RTA/DOT authorities.",
    },
  ];

  return (
    <div>
      {/* Hero */}
      <CustomHeroSection
        bgImage="/vip/vip_bg.png"
        minHeight="min-h-[20vh] md:min-h-[calc(100vh-55vh)]"
      >
        <h2 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
          VIP Plate Request
        </h2>

        <p className="mt-4 text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-md">
          Our concierge team will personally source your dream plate from across
          all emirates.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-8 w-full">
          <CustomButton
            btnText="Exclusive VIP Service"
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
              title={item?.title}
              subtitle={item?.subtitle}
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
