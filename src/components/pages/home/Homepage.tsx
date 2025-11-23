import CustomButton from "@/components/shared/CustomButton";
import CustomHeroSection from "../../shared/CustomHeroSection";
import { SellUrgent } from "./SellUrgent";
import Testimonial from "./Testimonial/Testimonial";

const Homepage = () => {
  {
    /* <div className="customContainer mx-auto px-4 sm:px-6 lg:px-8 2xl:px-0"> */
  }
  return (
    <div className="">
      <div>
        {/* <Hero /> */}
        <CustomHeroSection bgImage="/homepage/hero_bg.png">
          <h2 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
            Every Emirate. Every Plate. Always Premium.
          </h2>

          <p className="mt-4 text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-md">
            Buy and sell number plates from every emirate. Fast, direct and
            commission-free.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-8 w-full">
            <CustomButton
              btnText="Browse Plates"
              btnLink="/number-plates/buy"
              className="bg-primary text-secondary font-semibold hover:bg-transparent hover:text-primary border border-primary"
              btnIcon="Search"
            />

            <CustomButton
              btnText="List Your Plate"
              btnLink="/number-plates/sell"
              className="bg-transparent border border-primary text-primary hover:bg-primary hover:text-secondary font-semibold"
              btnIcon="HiOutlinePlus"
            />

            <CustomButton
              btnText="VIP Request"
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
