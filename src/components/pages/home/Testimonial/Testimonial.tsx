"use client";

import HeaderTitle from "@/components/shared/HeaderTitle";
import TestimonialCart from "./TestimonialCart";
import { useTranslation } from "@/hooks/useTranslation";

const Testimonial = () => {
  const { t } = useTranslation();
  const mockData = [
    {
      id: 1,
      name: "Sarah K.",
      message:
        "Found the perfect plate for my car without paying broker commissions.",
      profileImage: "/placeholder/avatar2.jpg",
    },
    {
      id: 2,
      name: "Mohammed A.",
      message: "Fast service and the best prices I could find online.",
      profileImage: "/placeholder/avatar2.jpg",
    },
    {
      id: 3,
      name: "Liam R.",
      message: "Process was smooth, transparent, and super quick!",
      profileImage: "/placeholder/avatar2.jpg",
    },
    // {
    //   id: 4,
    //   name: "Nadia S.",
    //   message:
    //     "Sold my number plate within hours. Highly recommended for urgent sales.",
    //   profileImage: "",
    // },
  ];

  return (
    <div>
      <HeaderTitle
        title={t("home", "testimonials_title")}
        titleColor="white"
        titleSize="md"
        titleClassName="font-semibold -mb-2"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-4 place-items-center px-4 2xl:px-0">
        {mockData?.map((item) => (
          <TestimonialCart
            key={item?.id}
            message={item?.message}
            name={item?.name}
            profileImage={item?.profileImage}
          />
        ))}
      </div>
    </div>
  );
};

export default Testimonial;
