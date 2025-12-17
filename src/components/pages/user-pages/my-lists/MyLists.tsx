"use client";
import {
  useDeletePlateByIdMutation,
  useGetActivePlatesByUserIdQuery,
  useGetExpirePlatesByUserIdQuery,
  useReactivatePlateMutation,
} from "@/redux/api/plates/platesApi";
import { useAppSelector } from "@/redux/hook";
import { IPlate, IPlateDeletePayload } from "@/types/global";
import { decodeJWT } from "@/utils/decodeJWT";
import { Icons } from "@/utils/icons";
import { useTranslation } from "@/hooks/useTranslation";
import { toast } from "sonner";
import ActiveListingsEmptyState from "./ActiveListingsEmptyState";
import ExpiredListingsEmptyState from "./ExpiredListingsEmptyState";
import ListCard from "./ListCard";
import ListCardSkeleton from "./ListCardSkeleton";

const MyLists = () => {
  const { t } = useTranslation();
  //   const userId = "692431dc0b99cafc0bb48ca0";
  const token = useAppSelector((state) => state.auth.accessToken);

  const user = decodeJWT(token as string);
  const userId = user?.id;
  //   console.log(user?.id);
  // useGetActivePlatesByUserIdQuery("6915a8e6898d3c544d0fef13");

  // get active plates
  const { data: activePlates, isLoading: isActivePlatesLoading } =
    useGetActivePlatesByUserIdQuery(userId as string, {
      skip: !token || !userId,
    });

  // get expire plates
  const { data: expirePlates, isLoading: isExpirePlatesLoading } =
    useGetExpirePlatesByUserIdQuery(userId as string, {
      skip: !token || !userId,
    });

  // delete plate by id
  const [deletePlateById, { isLoading: isPlateDeleting }] =
    useDeletePlateByIdMutation();

  // reactivate plate by plate it
  const [reactivatePlate, { isLoading: isPlateReactivating }] =
    useReactivatePlateMutation();

  //   handle delete plate
  const handleDeletePlate = async (plateId: string) => {
    // console.log("delete", plateId);

    if (!token || !userId) {
      toast.error(t("system", "login_required"));
      return;
    }

    try {
      const result = await deletePlateById({
        plateId,
      } as IPlateDeletePayload).unwrap();

      //   response handling toast message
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
        error?.data?.message ||
        error?.error ||
        t("system", "action_failed");
      toast.error(errMessage || t("system", "action_failed"));
    }
  };

  //   handle edit plate
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handleEditPlate = (plateId: string) => {
    // console.log("edit", plateId);
  };

  //   handle reactivate plate
  const handleReactivatePlate = async (plateId: string) => {
    // console.log("reactivate", plateId);

    if (!token || !userId) {
      toast.error(t("system", "login_required"));
      return;
    }

    // reactivate plate
    try {
      const result = await reactivatePlate(plateId).unwrap();
      //   console.log(result);

      //   response handling toast message
      if (result?.success) {
        toast.success(
          (result?.message && `${result.message}!`) ||
            t("system", "action_success")
        );
      }
      //   eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      //   console.log(error);
      const errMessage =
        error?.data?.message ||
        error?.error ||
        t("system", "action_failed");
      toast.error(errMessage || t("system", "action_failed"));
    }
  };

  return (
    <div className="customContainer mx-auto px-4 sm:px-6 lg:px-8 2xl:px-0 py-16">
      <div>
        {/* Active Listings */}
        <div className="text-2xl font-medium mb-4 flex items-center gap-2">
          <Icons.HiOutlineLightningBolt className="w-6 h-6 text-primary" />
          {t("dashboard", "user_active_listings_label")} (
          {activePlates?.data?.length || 0}/5 {t("dashboard", "user_slots_used_suffix")}
          )
        </div>

        {/* Active Listings */}
        <div className="grid gap-4 grid-cols-1">
          {isActivePlatesLoading && (
            <>
              <ListCardSkeleton />
              <ListCardSkeleton />
              <ListCardSkeleton />
            </>
          )}
          {!isActivePlatesLoading && !activePlates?.data?.length && (
            <ActiveListingsEmptyState />
          )}
          {!isActivePlatesLoading && (activePlates?.data?.length ?? 0) > 0 && (
            <>
              {activePlates?.data?.map((plate: IPlate) => (
                <ListCard
                  plate={plate}
                  key={plate.id}
                  handleEditPlate={handleEditPlate}
                  handleDeletePlate={handleDeletePlate}
                  isPlateDeleting={isPlateDeleting}
                  userId={userId}
                  token={token as string}
                />
              ))}
            </>
          )}
        </div>

        {/* Expire Listings */}
        <div className="mt-10">
          <div className="text-2xl font-medium mb-4 flex items-center gap-2 text-muted-foreground">
            <Icons.Clock className="w-6 h-6 " />
            {t("dashboard", "user_expired_listings_label")}
          </div>

          <div className="grid gap-4 grid-cols-1">
            {isExpirePlatesLoading && (
              <>
                <ListCardSkeleton />
                <ListCardSkeleton />
                <ListCardSkeleton />
              </>
            )}
            {!isExpirePlatesLoading &&
              (!expirePlates?.data || expirePlates.data.length === 0) && (
                <ExpiredListingsEmptyState />
              )}

            {!isExpirePlatesLoading &&
              (expirePlates?.data?.length ?? 0) > 0 && (
                <>
                  {expirePlates?.data?.map((plate: IPlate) => (
                    <ListCard
                      plate={plate}
                      key={plate.id}
                      handleReactivatePlate={handleReactivatePlate}
                      isPlateReactivating={isPlateReactivating}
                      handleEditPlate={handleEditPlate}
                      handleDeletePlate={handleDeletePlate}
                      isPlateDeleting={isPlateDeleting}
                      userId={userId}
                      token={token as string}
                    />
                  ))}
                </>
              )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyLists;
