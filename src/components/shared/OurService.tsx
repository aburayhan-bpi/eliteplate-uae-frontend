import Image from "next/image";
import HeaderTitle from "./HeaderTitle";

const OurService = ({
  bgColor = "bg-[#EFEFF7]",
  headerTitleNeed = true,
  title,
  subtitle1,
  subtitle2,
  subtitle3,
  //   card 1
  cardIcon1,
  cardTitle1,
  cardSubtitle1,
  //   card 2
  cardIcon2,
  cardTitle2,
  cardSubtitle2,
  //   card 3
  cardIcon3,
  cardTitle3,
  cardSubtitle3,
  //   card 4
  cardIcon4,
  cardTitle4,
  cardSubtitle4,
}: {
  bgColor?: string;
  headerTitleNeed?: boolean;
  title?: string;
  subtitle1?: string;
  subtitle2?: string;
  subtitle3?: string;
  //   card 1
  cardIcon1?: string;
  cardTitle1?: string;
  cardSubtitle1?: string;
  //   card 2
  cardIcon2?: string;
  cardTitle2?: string;
  cardSubtitle2?: string;
  //   card 3
  cardIcon3?: string;
  cardTitle3?: string;
  cardSubtitle3?: string;
  //   card 4
  cardIcon4?: string;
  cardTitle4?: string;
  cardSubtitle4?: string;
}) => {
  return (
    <section className={` ${bgColor} py-16 lg:py-20`}>
      <div className="customContainer mx-auto px-4 md:px-0">
        {/* Header Section */}

        {headerTitleNeed && (
          <HeaderTitle
            title="Our Service"
            subtitle="AbleAI is more than just a management tool—it's a complete ecosystem designed for everyone in the care journey."
            titleColor="primary"
            titleSize="xl"
            containerClassName="mb-16"
          />
        )}

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-30 items-start px-6 mt-30">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            <h2 className="text-3xl lg:text-3xl font-bold text-gray-900 leading-tight text-center xl:text-left">
              {title}
            </h2>

            <div className="space-y-6 text-gray-600 text-base lg:text-lg leading-relaxed">
              <p>{subtitle1}</p>

              <p>{subtitle2}</p>

              <p>{subtitle3}</p>
            </div>
          </div>

          {/* Right Column */}
          <div className="md:flex gap-6">
            {/* Left side column */}
            <div className="flex flex-col gap-6 lg:-mt-16 mb-6 md:mb-0">
              {/* Card 1 */}
              <div className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 ease-out h-fit transform hover:-translate-y-1">
                <div className="mb-4">
                  <Image
                    src={cardIcon1 as string}
                    alt="Predictive care icon"
                    width={32}
                    height={32}
                    className="w-8 h-8 transition-transform duration-300 group-hover:scale-110"
                    draggable={false}
                  />
                </div>

                <h3 className="text-lg font-bold text-gray-900 transition-colors duration-300 group-hover:text-blue-600">
                  {cardTitle1}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed transition-colors duration-300 group-hover:text-gray-800">
                  {cardSubtitle1}
                </p>
              </div>

              {/* Card 2 */}
              <div className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 ease-out h-fit transform hover:-translate-y-1">
                <div className="mb-4">
                  <Image
                    src={cardIcon2 as string}
                    alt="Client portal icon"
                    width={32}
                    height={32}
                    className="w-8 h-8 transition-transform duration-300 group-hover:scale-110"
                    draggable={false}
                  />
                </div>

                <h3 className="text-lg font-bold text-gray-900 transition-colors duration-300 group-hover:text-blue-600">
                  {cardTitle2}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed transition-colors duration-300 group-hover:text-gray-800">
                  {cardSubtitle2}
                </p>
              </div>
            </div>
            {/* Right side column */}
            <div className="flex flex-col gap-6">
              {/* Card 3 */}
              <div className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 ease-out h-fit transform hover:-translate-y-1">
                <div className="mb-4">
                  <Image
                    src={cardIcon3 as string}
                    alt="Compliance icon"
                    width={32}
                    height={32}
                    className="w-8 h-8 transition-transform duration-300 group-hover:scale-110"
                    draggable={false}
                  />
                </div>

                <h3 className="text-lg font-bold text-gray-900 transition-colors duration-300 group-hover:text-blue-600">
                  {cardTitle3}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed transition-colors duration-300 group-hover:text-gray-800">
                  {cardSubtitle3}
                </p>
              </div>
              {/* Card 4 */}
              <div className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 ease-out h-fit transform hover:-translate-y-1">
                <div className="mb-4">
                  <Image
                    src={cardIcon4 as string}
                    alt="Security icon"
                    width={32}
                    height={32}
                    className="w-8 h-8 transition-transform duration-300 group-hover:scale-110"
                    draggable={false}
                  />
                </div>

                <h3 className="text-lg font-bold text-gray-900 transition-colors duration-300 group-hover:text-blue-600">
                  {cardTitle4}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed transition-colors duration-300 group-hover:text-gray-800">
                  {cardSubtitle4}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurService;