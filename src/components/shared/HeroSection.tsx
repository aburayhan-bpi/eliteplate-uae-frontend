import Image from "next/image";
import CustomButton from "./CustomButton";

export interface HeroSectionProps {
  heroImage?: string;
  title?: string;
  subtitle?: string;
  button1Text?: string;
  button2Text?: string;
  button1Link?: string;
  button2Link?: string;
  isButton1Req?: boolean;
  isButton2Req?: boolean;
}

const HeroSection = ({
  heroImage,
  title,
  subtitle,
  button1Text,
  button2Text,
  button1Link,
  button2Link,
  isButton1Req = true,
  isButton2Req = true,
}: HeroSectionProps) => {
  return (
    <div>
      <div className="w-full mx-auto bg-gray-100">
        <div className="rounded-3xl p-8 md:p-12 flex flex-col-reverse md:flex-row items-center justify-between customContainer mx-auto">
          <div className="flex-1 md:pr-12">
            <h1 className="text-gray-900 text-xl xl:text-6xl font-bold mb-6 leading-tight max-w-4xl ">
              {title}
            </h1>

            <p className="text-gray-600 text-base mb-8 leading-relaxed max-w-lg">
              {subtitle}
            </p>

            <div className="flex gap-4">
              {isButton1Req ? (
                <CustomButton
                  btnText={button1Text as string}
                  btnLink={button1Link ?? "/"}
                  size="md"
                  bgColor="#F56B0C"
                  className="text-white hover:bg-[#f87218]"
                />
              ) : null}
              {/* <Button className="bg-[#F56B0C] hover:bg-orange-600 text-white font-semibold p-3 lg:px-6 lg:py-5 rounded-lg transition-colors duration-200 hover:cursor-pointer">
                  {button1Text}
                </Button> */}

              {isButton2Req ? (
                <CustomButton
                  btnText={button2Text as string}
                  btnLink={button2Link ?? "/"}
                  size="lg"
                  bgColor="#1B22E5"
                  className="text-white hover:bg-[#333afa]"
                />
              ) : null}

              {/* {isButton2Req ? (
                <Link href={button2Link ?? ("" as string)}>
                  <Button className="bg-[#1B22E5] hover:bg-blue-700 text-white font-semibold p-3 lg:px-6 lg:py-5 rounded-lg transition-colors duration-200 hover:cursor-pointer">
                    {button2Text}
                  </Button>
                </Link>
              ) : null} */}
            </div>
          </div>

          <div className="flex-shrink-0 mb-6 md:mb-0">
            <div className="md:w-50 lg:w-80 lg:h-80 xl:w-100 xl:h-100 p-4 md:p-0">
              <Image
                src={heroImage ?? ("" as string)}
                alt="Support worker helping person in wheelchair"
                className="w-full h-full object-cover"
                width={320}
                height={320}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
{
  /* <div>
      <div className="w-full mx-auto bg-gray-100">
        <div className="rounded-3xl p-8 md:p-12 flex flex-col-reverse md:flex-row items-center justify-between customContainer mx-auto">
          <div className="flex-1 md:pr-12">
            <h1 className="text-gray-900 text-xl xl:text-6xl font-bold mb-6 leading-tight max-w-4xl ">
              Connecting support workers and providers for smarter faster care.
            </h1>

            <p className="text-gray-600 text-base mb-8 leading-relaxed max-w-lg">
              AbleAI is the connecting platform for messaging shifts, rostering,
              and NDIS finance. Supports are support workers communicate with
              providers and their families in one streamlined application.
            </p>

            <div className="flex gap-4">
             
            
              <button className="bg-[#F56B0C] hover:bg-orange-600 text-white font-semibold p-3 lg:px-6 lg:py-3 rounded-lg transition-colors duration-200 hover:cursor-pointer">
                Find Support
              </button>
              <button className="bg-[#1B22E5] hover:bg-blue-700 text-white font-semibold p-3 lg:px-6 lg:py-3 rounded-lg transition-colors duration-200 hover:cursor-pointer">
                Provide Support
              </button>
            </div>
          </div>

          <div className="flex-shrink-0 mb-6 md:mb-0">
            <div className="w-80 h-80 p-4 md:p-0">
              <Image
                src="/homepage/wheelchair.png"
                alt="Support worker helping person in wheelchair"
                className="w-full h-full object-cover"
                width={320}
                height={320}
              />
            </div>
          </div>
        </div>
      </div>
    </div> */
}
