// import CustomButton from "@/components/shared/CustomButton";
// import Image from "next/image";

// const Hero = () => {
//   return (
//     <section className="relative w-full min-h-[80vh] md:min-h-[calc(100vh-120px)] flex items-center justify-center overflow-hidden py-16 sm:py-20">
//       {/* Background Image */}
//       <div className="absolute inset-0 -z-10">
//         <Image
//           src="/homepage/hero_bg.png"
//           alt="Luxury Cars Hero"
//           fill
//           priority
//           sizes="100vw"
//           className="object-cover object-center"
//         />
//         <div className="absolute inset-0 bg-black/60"></div>
//       </div>

//       {/* Hero Content */}
//       <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mx-auto">
//         {/* Heading */}
//         <h2 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
//           Every Emirate. Every Plate. Always Premium.
//         </h2>

//         {/* Subtext */}
//         <p className="mt-4 text-sm sm:text-base md:text-lg lg:text-xl text-[#DBDBDB] max-w-md">
//           Buy and sell number plates from every emirate. Fast, direct and
//           commission-free.
//         </p>

//         {/* Buttons */}
//         <div className="flex flex-wrap items-center justify-center gap-4 mt-8 w-full">
//           <CustomButton
//             btnText="Browse Plates"
//             btnLink="/number-plates/buy"
//             bgColor=""
//             className="bg-primary  text-secondary font-semibold hover:bg-transparent backdrop-blur-xs hover:text-primary border border-primary"
//             btnIcon="Search"
//           />

//           <CustomButton
//             btnText="List Your Plate"
//             btnLink="/number-plates/buy"
//             className="bg-transparent border border-primary text-primary hover:bg-primary backdrop-blur-xs hover:text-secondary font-semibold"
//             btnIcon="HiOutlinePlus"
//           />

//           <CustomButton
//             btnText="VIP Request"
//             btnLink="/vip"
//             className="bg-transparent border border-primary text-primary hover:bg-primary backdrop-blur-xs hover:text-secondary font-semibold"
//             btnIcon="HiOutlinePlus"
//           />

//           {/* <CustomButton
//             btnText="List Your Plate"
//             btnLink="/number-plates/sell"
//             bgColor="bg-transparent border border-primary text-primary"
//           /> */}

//           {/*
//           <CustomButton
//             btnText="VIP Request"
//             btnLink="/vip"
//             bgColor="bg-transparent border border-primary text-primary"
//           /> */}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;

import Image from "next/image";
import { ReactNode } from "react";

interface ReusableHeroProps {
  bgImage: string; // must require
  overlay?: string;
  minHeight?: string;
  children: ReactNode;
}

const CustomHeroSection = ({
  bgImage,
  overlay = "bg-black/60",
  minHeight = "min-h-[80vh] md:min-h-[calc(100vh-120px)]",
  children,
}: ReusableHeroProps) => {
  return (
    <section
      className={`relative w-full ${minHeight} flex items-center justify-center overflow-hidden py-16 sm:py-20`}
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <Image
          src={bgImage}
          alt="Hero Background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className={`absolute inset-0 ${overlay}`}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mx-auto">
        {children}
      </div>
    </section>
  );
};

export default CustomHeroSection;
