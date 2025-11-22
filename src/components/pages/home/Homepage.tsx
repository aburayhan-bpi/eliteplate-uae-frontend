import Hero from "./Hero";
import { SellUrgent } from "./SellUrgent";
import Testimonial from "./Testimonial/Testimonial";

const Homepage = () => {
  {
    /* <div className="customContainer mx-auto px-4 sm:px-6 lg:px-8 2xl:px-0"> */
  }
  return (
    <div className="">
      <div>
        <Hero />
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
