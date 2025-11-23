"use client";
import CustomCard from "@/components/shared/CustomCard";
import CustomHeroSection from "@/components/shared/CustomHeroSection";
import { Icons } from "@/utils/icons";
import Form from "./Form";

const ContactUs = () => {
  const contactCardInfo: {
    id: number;
    icon: keyof typeof Icons;
    title: string;
    subtitle: string;
  }[] = [
    {
      id: 1,
      icon: "LuDollarSign",
      title: "Sales Inquiries",
      subtitle: "If you are looking for a car plate, please contact us.",
    },
    {
      id: 2,
      icon: "RiQuestionLine",
      title: "Customer Support",
      subtitle: "Need help with your account or listing?",
    },
    {
      id: 3,
      icon: "FaRegStar",
      title: "VIP Services",
      subtitle: "Personalized assistance for high-value plates",
    },
  ];

  return (
    <div>
      <CustomHeroSection
        bgImage="/contact-us/cu_bg.png"
        minHeight="min-h-[20vh] md:min-h-[calc(100vh-55vh)]"
      >
        <h2 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
          Contact Us
        </h2>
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
          {contactCardInfo.map((item) => (
            <CustomCard
              key={item.id}
              Icon={item?.icon as keyof typeof Icons}
              title={item?.title}
              subtitle={item?.subtitle}
            />
          ))}
        </div>
      </div>

      {/* Form Section */}
      <Form />
    </div>
  );
};

export default ContactUs;
