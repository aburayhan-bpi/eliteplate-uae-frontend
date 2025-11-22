import HeaderTitle from "@/components/shared/HeaderTitle";
import TestimonialCart from "./TestimonialCart";

const Testimonial = () => {
  const mockData = [
    {
      id: 1,
      name: "Sarah K.",
      message:
        "Found the perfect plate for my car without paying broker commissions.",
      profileImage:
        "https://scontent.fdac15-1.fna.fbcdn.net/v/t39.30808-6/518270247_1780187369518001_2666282020567180997_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=AWjOFXlWKJgQ7kNvwGamcA6&_nc_oc=AdlD40jKW2zb3z4DPNJTzVaes_Ggr3vHCxZ2oUvaZsg0uFl4Sf_oB3X0fAKy_MHM7io&_nc_zt=23&_nc_ht=scontent.fdac15-1.fna&_nc_gid=UOq0opW6wLkhb501DzBHeg&oh=00_AfgH8EjMBuEhjlxsj2JQwns3Px42ylNBAyDbhSl2NI1aaw&oe=69276EA7",
    },
    {
      id: 2,
      name: "Mohammed A.",
      message: "Fast service and the best prices I could find online.",
      profileImage:
        "https://scontent.fdac15-1.fna.fbcdn.net/v/t39.30808-6/518270247_1780187369518001_2666282020567180997_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=AWjOFXlWKJgQ7kNvwGamcA6&_nc_oc=AdlD40jKW2zb3z4DPNJTzVaes_Ggr3vHCxZ2oUvaZsg0uFl4Sf_oB3X0fAKy_MHM7io&_nc_zt=23&_nc_ht=scontent.fdac15-1.fna&_nc_gid=UOq0opW6wLkhb501DzBHeg&oh=00_AfgH8EjMBuEhjlxsj2JQwns3Px42ylNBAyDbhSl2NI1aaw&oe=69276EA7",
    },
    {
      id: 3,
      name: "Liam R.",
      message: "Process was smooth, transparent, and super quick!",
      profileImage:
        "https://scontent.fdac15-1.fna.fbcdn.net/v/t39.30808-6/518270247_1780187369518001_2666282020567180997_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=AWjOFXlWKJgQ7kNvwGamcA6&_nc_oc=AdlD40jKW2zb3z4DPNJTzVaes_Ggr3vHCxZ2oUvaZsg0uFl4Sf_oB3X0fAKy_MHM7io&_nc_zt=23&_nc_ht=scontent.fdac15-1.fna&_nc_gid=UOq0opW6wLkhb501DzBHeg&oh=00_AfgH8EjMBuEhjlxsj2JQwns3Px42ylNBAyDbhSl2NI1aaw&oe=69276EA7",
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
        title="What our Clients say"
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
