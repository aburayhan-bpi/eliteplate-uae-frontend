"use client";
import InlineLoader from "@/components/shared/InlineLoader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  useDeletePlateByIdMutation,
  useGetAllPlatesQuery,
} from "@/redux/api/plates/platesApi";
import { IPlate, IPlateDeletePayload, IPlatePayload } from "@/types/global";
import { Icons } from "@/utils/icons";
import { useState } from "react";
import ActiveListingsEmptyState from "../../user-pages/my-lists/ActiveListingsEmptyState";
import ListCard from "./ListCard";
import ListCardSkeleton from "./ListCardSkeleton";

const Search = () => {
  const [search, setSearch] = useState("");

  const [query, setQuery] = useState<Partial<IPlatePayload> | undefined>();

  //   get all plates
  const {
    data: plates,
    isLoading: isPlatesLoading,
    isFetching: isPlatesFetching,
  } = useGetAllPlatesQuery(query);

  // delete plate by id
  const [deletePlateById, { isLoading: isPlateDeleting }] =
    useDeletePlateByIdMutation();

  const handleSearch = () => {
    // console.log(search);
    if (!search.trim()) {
      setQuery(undefined);
      return;
    }
    setQuery({ plateNumber: search.trim() });
  };

  //   handle delete plate
  const handleDeletePlate = async (plateId: string) => {
    console.log("delete", plateId);

    try {
      const result = await deletePlateById({
        plateId,
      } as IPlateDeletePayload).unwrap();
      console.log(result);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="customContainer mx-auto px-4 sm:px-6 lg:px-8 2xl:px-0 mt-10">
      {/* Search */}
      <h2 className="text-green text-xl font-semibold mb-4">
        {plates?.data?.length}
      </h2>
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
        {/* Input + Icon */}
        <div className="relative flex-1">
          <Input
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Plate by number"
            className="
              h-12 w-full rounded-full bg-secondary border border-border
              text-secondary-foreground pl-5 pr-14
              placeholder:text-muted-foreground
            "
          />

          {/* Search Icon */}
          <button
            type="button"
            className="
              absolute right-2 top-1/2 -translate-y-1/2
              w-8 h-8 rounded-full bg-muted-foreground/20 flex items-center justify-center transition"
          >
            <Icons.Search className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {/* Search Button */}
        <Button
          onClick={handleSearch}
          disabled={isPlateDeleting}
          className="
            h-12 px-8 hover:cursor-pointer rounded-full text-secondary font-semibold
            bg-primary hover:bg-primary/90 transition
          "
        >
          {!isPlatesLoading && isPlatesFetching ? (
            <InlineLoader className="animate-spin h-4 w-4 border-2 border-secondary border-t-primary rounded-full" />
          ) : (
            <Icons.Search className="w-5 h-5" />
          )}
          Search
        </Button>
      </div>

      {/* Search Results / Plate Lists */}
      <div className="grid gap-4 grid-cols-1 mt-10">
        {isPlatesLoading && (
          <>
            <ListCardSkeleton />
            <ListCardSkeleton />
            <ListCardSkeleton />
          </>
        )}
        {!isPlatesLoading && !plates?.data?.length && (
          <ActiveListingsEmptyState />
        )}
        {!isPlatesLoading && (plates?.data?.length ?? 0) > 0 && (
          <>
            {plates?.data?.map((plate: IPlate) => (
              <ListCard
                plate={plate}
                key={plate.id}
                handleDeletePlate={handleDeletePlate}
                isPlateDeleting={isPlateDeleting}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export default Search;
