"use client";
import {
  useDeletePlateByIdMutation,
  useGetActivePlatesByUserIdQuery,
  useGetExpirePlatesByUserIdQuery,
  useReactivatePlateMutation,
} from "@/redux/api/plates/platesApi";
import { IPlate, IPlateDeletePayload, UserRole } from "@/types/global";
import { Icons } from "@/utils/icons";
import { toast } from "sonner";

import ActiveListingsEmptyState from "./ActiveListingsEmptyState";
import ExpiredListingsEmptyState from "./ExpiredListingsEmptyState";

import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/useTranslation";
import { useAppSelector } from "@/redux/hook";
import { decodeJWT } from "@/utils/decodeJWT";
import Link from "next/link";
import ListCard from "./ListCard";
import ListCardSkeleton from "./ListCardSkeleton";
const MyLists = () => {
  const { t } = useTranslation();
  //   const userId = "6915a8e6898d3c544d0fef13";
  const token = useAppSelector((state) => state.auth.accessToken);

  const user = decodeJWT(token as string);
  const userId = user?.id;
  const role = user?.role;
  // useGetActivePlatesByUserIdQuery("6915a8e6898d3c544d0fef13");

  // get active plates
  const { data: activePlates, isLoading: isActivePlatesLoading } =
    useGetActivePlatesByUserIdQuery(userId as string);

  // get expire plates
  const { data: expirePlates, isLoading: isExpirePlatesLoading } =
    useGetExpirePlatesByUserIdQuery(userId as string);

  // delete plate by id
  const [deletePlateById, { isLoading: isPlateDeleting }] =
    useDeletePlateByIdMutation();

  // reactivate plate by plate it
  const [reactivatePlate, { isLoading: isPlateReactivating }] =
    useReactivatePlateMutation();

  //   handle delete plate
  const handleDeletePlate = async (plateId: string) => {
    // console.log("delete", plateId);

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
        error?.data?.message || error?.error || t("system", "action_failed");
      toast.error(errMessage);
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

    // reactivate plate
    try {
      const result = await reactivatePlate(plateId).unwrap();
      //   console.log(result);

      //   response handling toast message
      //   if (result?.success) {
      //     toast.success(
      //       (result?.message && `${result.message}!`) ||
      //         t("system", "action_success")
      //     );
      //   }
      if (result?.success) {
        toast.success(result?.message + "!" || "Restored Success!");
      }
      //   eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      //   console.log(error);
      const errMessage = error?.data?.message || error?.error;
      toast.error(errMessage);
    }
  };
  return (
    <div className="customContainer mx-auto px-4 sm:px-6 lg:px-8 2xl:px-0 py-16">
      <div>
        <div className="flex items-center justify-between mb-6 border-b border-border pb-4">
          {/* Left */}
          <h2 className="flex items-center gap-2 text-2xl font-semibold leading-none">
            <Icons.HiOutlineLightningBolt className="w-6 h-6 text-primary" />
            {t("dashboard", "admin_active_listings")} (
            {activePlates?.data?.length ?? 0})
          </h2>

          {/* Right */}
          {/* disabled={!token || !userId || role !== UserRole.ADMIN} */}
          {/* <Link href="/admin/my-lists/add-new-plate" className="shrink-0">
            <Button className="px-5 hover:cursor-pointer">Add New Plate</Button>
          </Link> */}
          {userId && token && role === UserRole.ADMIN ? (
            <Link href="/admin/my-lists/add-new-plate" className="shrink-0">
              <Button className="px-5 hover:cursor-pointer">
                {t("dashboard", "admin_add_new_plate")}
              </Button>
            </Link>
          ) : (
            <Button
              disabled
              className="px-5 bg-gray-300 text-gray-600 cursor-not-allowed shrink-0"
            >
              {t("dashboard", "admin_add_new_plate")}
            </Button>
          )}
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
                  role={role as UserRole.ADMIN}
                />
              ))}
            </>
          )}
        </div>

        {/* Expire Listings */}
        <div className="mt-10">
          <div className="text-2xl font-medium mb-4 flex items-center gap-2 text-muted-foreground">
            <Icons.Clock className="w-6 h-6 " />
            {t("dashboard", "admin_expired_listings")} (
            {expirePlates?.data?.length ?? 0})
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
                      role={role as UserRole.ADMIN}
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
