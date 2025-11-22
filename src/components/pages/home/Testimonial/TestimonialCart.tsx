import { Icons } from "@/utils/icons";
import Image from "next/image";

const TestimonialCart = ({
  name,
  message,
  profileImage,
}: {
  name: string;
  message: string;
  profileImage?: string;
}) => {
  return (
    <div className="w-full h-full bg-[#111] border border-neutral-800 rounded-2xl p-6 flex flex-col justify-between relative">
      {/* Quote Icon – Top Right */}
      <Icons.IoMdQuote
        size={28}
        className="absolute top-4 right-4 text-neutral-700 opacity-60"
      />

      {/* Main Content */}
      <div className="flex items-start gap-4 mt-8">
        {/* Avatar – Perfect Circle, No Stretch */}
        <div className="relative w-12 h-12 rounded-full overflow-hidden bg-primary flex-shrink-0">
          {profileImage ? (
            <Image
              src={profileImage}
              alt={name}
              fill
              sizes="48px"
              className="object-cover"
              priority={false}
            />
          ) : (
            <div className="flex items-center justify-center w-full h-full bg-primary text-black font-bold text-xl">
              {name.charAt(0).toUpperCase()}
            </div>
          )}
        </div>

        {/* Name & Message */}
        <div className="flex-1">
          <h3 className="text-white font-semibold text-[16px] leading-tight">
            {name}
          </h3>
          <p className="text-[#b7b5b5] text-[15px] leading-relaxed mt-1 max-w-md">
            {message}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCart;
