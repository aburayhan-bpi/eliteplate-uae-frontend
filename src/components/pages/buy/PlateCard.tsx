"use client";

import { Button } from "@/components/ui/button";
import { IPlate } from "@/types/global";
import { Icons } from "@/utils/icons";
import Image from "next/image";
import { useState } from "react";
import { useTranslation } from "@/hooks/useTranslation";

export default function PlateCard({
  plate,
  handleCall,
  handleChat,
}: {
  plate: IPlate;
  handleCall: (number: string) => void;
  handleChat: (number: string) => void;
}) {
  const { t } = useTranslation();
  const [imgError, setImgError] = useState(false);

  const imgSrc = `/plates/${plate.location}-${plate.plateCode}-${plate.plateNumber}.png`;

  return (
    <div className="bg-gray border rounded-2xl p-4 w-full">
      {/* Plate image box */}
      <div className="border p-2 rounded-2xl">
        <div className="bg-white rounded-xl flex items-center justify-center h-[100px] sm:h-[120px] md:h-[130px]">
          {!imgError ? (
            <Image
              src={imgSrc}
              width={400}
              height={200}
              alt="plate"
              className="w-full h-full object-contain"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-semibold text-secondary">
                {plate.plateCode} {plate.plateNumber}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Info section */}
      <div className="bg-gray border rounded-xl p-4 mt-4">
        {/* VIP + Location */}
        <div className="flex items-center justify-between">
          <div className="flex items-center justify-between">
            {plate.isVIP && (
              <span className="bg-gold text-secondary px-3 py-1 rounded-md text-sm font-medium">
                {t("buy", "card_vip_badge")}
              </span>
            )}
          </div>

          <div className="flex flex-col">
            <span className="text-foreground text-right text-lg font-semibold">
              {plate.location}
            </span>

            {/* Price */}
            <p className="text-gold text-right text-md font-semibold mt-1">
              AED {plate.price.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 mt-3 w-full">
          {/* Chat Button */}
          <Button
            onClick={() => handleChat(plate?.mobileNumber)}
            className="flex-1 bg-[#00C853] text-white rounded-md h-12 flex items-center justify-center gap-2 shadow-sm hover:bg-[#00b749] w-full hover:cursor-pointer"
          >
            <Icons.MdOutlineMessage className="w-5 h-5" />
            <span className="text-sm font-medium">{t("buy", "card_chat")}</span>
          </Button>

          {/* Call Button */}
          <Button
            onClick={() => handleCall(plate?.mobileNumber)}
            className="flex-1 bg-black text-white rounded-md h-12 flex items-center justify-center gap-2 border border-[#333] hover:bg-[#111] w-full hover:cursor-pointer"
          >
            <Icons.IoCallOutline className="w-5 h-5" />
            <span className="text-sm font-medium">{t("buy", "card_call")}</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
