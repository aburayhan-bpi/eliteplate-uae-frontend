"use client";
import { CustomDropdown } from "@/components/shared/CustomDropdown";
import InlineLoader from "@/components/shared/InlineLoader";
import Pagination from "@/components/shared/Pagination";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { usePagination } from "@/hooks/usePagination";
import { emirates, plateDigitOptions, sortByOptions } from "@/lib/constants";
import { useGetAllPlatesQuery } from "@/redux/api/plates/platesApi";
import { SortBy } from "@/types/global";
import { Icons } from "@/utils/icons";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { MdOutlineErrorOutline } from "react-icons/md";
import { useTranslation } from "@/hooks/useTranslation";
import PlateCard from "./PlateCard";
import PlateCardSkeleton from "./PlateCardSkeleton";

const Buy = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useTranslation();

  const [selectedEmirate, setSelectedEmirate] = useState("");
  const [digit, setDigit] = useState("");
  const [plateNumber, setPlateNumber] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [sort, setSort] = useState<SortBy>("");

  const {
    data: plates,
    isLoading: isPlatesLoading,
    isFetching,
  } = useGetAllPlatesQuery({
    location: searchParams.get("location") || "",
    digits: searchParams.get("digits") || "",
    plateNumber: searchParams.get("plateNumber") || "",
    minPrice: searchParams.get("minPrice") || "",
    sortBy: (searchParams.get("sortBy") as SortBy) || "",
  });

  const submitFilter = () => {
    const param = new URLSearchParams();

    if (selectedEmirate) param.set("location", selectedEmirate);
    if (digit) param.set("digits", digit);
    if (plateNumber) param.set("plateNumber", plateNumber);
    if (priceRange) param.set("minPrice", priceRange);
    if (sort) param.set("sortBy", sort);

    router.push(`?${param.toString()}`);
  };

  useEffect(() => {
    if (searchParams.get("location"))
      setSelectedEmirate(searchParams.get("location") || "");
    if (searchParams.get("digits")) setDigit(searchParams.get("digits") || "");
    if (searchParams.get("plateNumber"))
      setPlateNumber(searchParams.get("plateNumber") || "");
    if (searchParams.get("minPrice"))
      setPriceRange(searchParams.get("minPrice") || "");
    if (searchParams.get("sortBy"))
      setSort((searchParams.get("sortBy") as SortBy) || "");
  }, [searchParams]);

  const {
    currentPage,
    setCurrentPage,
    itemsPerPage,
    setItemsPerPage,
    paginatedData,
    totalItems,
  } = usePagination(plates?.data || [], 11);

  //   handle chat
  const handleChat = (number: string) => {
    // console.log(number);
    window.open(`https://wa.me/${number}`, "_blank");
  };

  // handle call
  const handleCall = (number: string) => {
    // console.log(number);
    window.open(`tel:${number}`, "_blank");
  };

  return (
    <div className="customContainer mx-auto px-4 sm:px-6 lg:px-8 2xl:px-0 mt-10">
      {/* <h2 className="text-green flex items-center justify-end">
        {plates?.data?.length ?? "-"}
      </h2> */}

      {/* Filter Section */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-4 lg:grid-cols-5">
        {/* Emirate */}
        <div>
          <Label className="text-muted-foreground mb-2">
            {t("buy", "emirate_label")}
          </Label>
          <CustomDropdown
            options={emirates}
            placeholder={t("buy", "emirate_placeholder")}
            value={selectedEmirate}
            onChange={(value) => setSelectedEmirate(value)}
            className="w-full"
            triggerClassName="bg-secondary border-border text-secondary-foreground rounded-lg h-12 hover:bg-accent transition"
            dropdownClassName="bg-card border-border"
            optionClassName="hover:bg-muted border-border text-card-foreground"
          />
        </div>

        {/* Plate digit */}
        <div>
          <Label className="text-muted-foreground mb-2">
            {t("buy", "digits_label")}
          </Label>
          <CustomDropdown
            options={plateDigitOptions}
            placeholder={t("buy", "digits_placeholder")}
            value={digit}
            onChange={(value) => setDigit(value)}
            className="w-full"
            triggerClassName="bg-secondary border-border text-secondary-foreground rounded-lg h-12 hover:bg-accent transition"
            dropdownClassName="bg-card border-border"
            optionClassName="hover:bg-muted border-border text-card-foreground"
          />
        </div>

        {/* Plate Number */}
        <div>
          <Label className="text-muted-foreground mb-2">
            {t("buy", "plate_number_label")}
          </Label>
          <Input
            type="text"
            placeholder={t("buy", "plate_number_placeholder")}
            value={plateNumber}
            onChange={(e) => setPlateNumber(e.target.value)}
            className="h-12 px-3 bg-secondary! border border-border text-secondary-foreground rounded-lg transition focus:outline-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 !focus:border-primary !focus-visible:border-primary "
          />
        </div>

        {/* Price Range */}
        <div>
          <Label className="text-muted-foreground mb-2">
            {t("buy", "price_range_label")}
          </Label>
          <Input
            type="text"
            placeholder={t("buy", "price_range_placeholder")}
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="h-12 px-3 bg-secondary! border border-border text-secondary-foreground rounded-lg transition focus:outline-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 !focus:border-gold !focus-visible:border-gold"
          />
        </div>

        {/* Sort */}
        <div>
          <Label className="text-muted-foreground mb-2">
            {t("buy", "sort_by_label")}
          </Label>
          <CustomDropdown
            options={sortByOptions}
            placeholder={t("buy", "sort_by_placeholder")}
            value={sort}
            onChange={(value) => setSort(value as SortBy)}
            className="w-full"
            triggerClassName="bg-secondary border-border text-secondary-foreground rounded-lg h-12 hover:bg-accent transition"
            dropdownClassName="bg-card border-border"
            optionClassName="hover:bg-muted border-border text-card-foreground"
          />
        </div>
      </div>

      {/* Apply Filter */}
      <div className="flex items-center justify-end mt-4">
        <Button
          onClick={submitFilter}
          disabled={isFetching}
          className="flex items-center justify-center w-full py-6 md:w-fit px-6! hover:cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 gap-2"
        >
          {!isPlatesLoading && isFetching ? (
            // <div className="animate-spin h-4 w-4 border-2 border-secondary border-t-primary rounded-full"></div>
            <InlineLoader className="animate-spin h-4 w-4 border-2 border-secondary border-t-primary rounded-full" />
          ) : (
            <Icons.Search className="w-5 h-5" />
          )}
          {t("buy", "apply_filter")}
        </Button>
      </div>

      {/* Cards */}
      {/* <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 mt-10">
        {plates?.data?.map((plate) => (
          <PlateCard
            key={plate.id}
            plate={plate}
            handleChat={handleChat}
            handleCall={handleCall}
          />
        ))}
      </div> */}
      <div className="">
        <h2 className="text-lg sm:text-xl md:text-3xl font-semibold text-white mb-1 tracking-wide">
          {t("buy", "featured_plates_title")} {" "}
          <span className="text-gold">{t("buy", "featured_plates_highlight")}</span>
        </h2>
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 mt-10">
          {isPlatesLoading &&
            Array.from({ length: 10 }).map((_, i) => (
              <PlateCardSkeleton key={i} />
            ))}

          {/* {!isPlatesLoading &&
            plates?.data?.map((plate) => (
              <PlateCard
                key={plate.id}
                plate={plate}
                handleChat={handleChat}
                handleCall={handleCall}
              />
            ))} */}
          {!isPlatesLoading &&
            paginatedData.map((plate) => (
              <PlateCard
                key={plate.id}
                plate={plate}
                handleChat={handleChat}
                handleCall={handleCall}
              />
            ))}

          {!isPlatesLoading && plates?.data?.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center py-24">
              <div className="text-gold text-4xl mb-3">
                <MdOutlineErrorOutline />
              </div>

              <h2 className="text-lg sm:text-xl font-semibold text-white mb-1 tracking-wide">
                {t("buy", "no_plates_title")}
              </h2>

              <p className="text-muted-foreground text-sm sm:text-base max-w-lg text-center leading-relaxed whitespace-pre-line">
                {t("buy", "no_plates_body")}
              </p>
            </div>
          )}
        </div>
        <Pagination
          currentPage={currentPage}
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
          onItemsPerPageChange={setItemsPerPage}
        />
      </div>
    </div>
  );
};

export default Buy;
