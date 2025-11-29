"use client";
import InlineLoader from "@/components/shared/InlineLoader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTranslation } from "@/hooks/useTranslation";
import {
  useDeletePlateByIdMutation,
  useGetAllPlatesQuery,
} from "@/redux/api/plates/platesApi";
import { useAppSelector } from "@/redux/hook";
import {
  IPlate,
  IPlateDeletePayload,
  IPlatePayload,
  UserRole,
} from "@/types/global";
import { decodeJWT } from "@/utils/decodeJWT";
import { Icons } from "@/utils/icons";
import { useState } from "react";
import { toast } from "sonner";
import ActiveListingsEmptyState from "../../user-pages/my-lists/ActiveListingsEmptyState";
import ListCard from "./ListCard";
import ListCardSkeleton from "./ListCardSkeleton";

const Search = () => {
  const { t } = useTranslation();
  const token = useAppSelector((state) => state.auth.accessToken);

  const user = decodeJWT(token as string);
  const userId = user?.id;
  const role = user?.role;
  //   console.log(user, userId);
  const [search, setSearch] = useState("");

  const [query, setQuery] = useState<Partial<IPlatePayload> | undefined>();

  //   get all plates
  const {
    data: plates,
    isLoading: isPlatesLoading,
    isFetching: isPlatesFetching,
  } = useGetAllPlatesQuery(query, {
    skip: !token || !userId || role !== UserRole.ADMIN,
  });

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
    // console.log("delete", plateId);

    if (!token || !userId || role !== UserRole.ADMIN) {
      toast.error(t("system", "login_required"));
      return;
    }

    try {
      const result = await deletePlateById({
        plateId,
      } as IPlateDeletePayload).unwrap();

      if (result?.success) {
        toast.success(
          (result?.message && `${result.message}!`) ||
            t("system", "action_success")
        );
      }

      //   console.log(result);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      //   console.log(error);
      const errMessage =
        error?.data?.message || error?.error || t("system", "action_failed");
      toast.error(errMessage || t("system", "action_failed"));
    }
  };

  return (
    <div className="customContainer mx-auto px-4 sm:px-6 lg:px-8 2xl:px-0 mt-10">
      {/* Search */}

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
        {/* Input + Icon */}
        <div className="relative flex-1">
          <Input
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("dashboard", "admin_search_placeholder")}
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
          disabled={
            isPlateDeleting || !token || !userId || role !== UserRole.ADMIN
          }
          className="
            h-12 px-8 hover:cursor-pointer rounded-full text-secondary font-semibold
            bg-primary hover:bg-primary/90 transition disabled:cursor-not-allowed disabled:opacity-50
          "
        >
          {!isPlatesLoading && isPlatesFetching ? (
            <InlineLoader className="animate-spin h-4 w-4 border-2 border-secondary border-t-primary rounded-full" />
          ) : (
            <Icons.Search className="w-5 h-5" />
          )}
          <span className="ml-2">{t("dashboard", "admin_search_button")}</span>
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
                role={role as UserRole.ADMIN}
                token={token as string}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export default Search;
