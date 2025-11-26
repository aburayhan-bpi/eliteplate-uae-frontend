"use client";
import {
  useGetActivePlatesByUserIdQuery,
  useGetExpirePlatesByUserIdQuery,
} from "@/redux/api/plates/platesApi";
import { IPlate } from "@/types/global";
import { Icons } from "@/utils/icons";
import ActiveListingsEmptyState from "./ActiveListingsEmptyState";
import ExpiredListingsEmptyState from "./ExpiredListingsEmptyState";
import ListCard from "./ListCard";
import ListCardSkeleton from "./ListCardSkeleton";

const MyLists = () => {
  const userId = "692431dc0b99cafc0bb48ca0";
  // get active plates

  const { data: activePlates, isLoading: isActivePlatesLoading } =
    // useGetActivePlatesByUserIdQuery("6915a8e6898d3c544d0fef13");
    useGetActivePlatesByUserIdQuery(userId as string);
  // get expire plates

  const { data: expirePlates, isLoading: isExpirePlatesLoading } =
    // useGetExpirePlatesByUserIdQuery("6915a8e6898d3c544d0fef13");
    useGetExpirePlatesByUserIdQuery(userId as string);
  console.log(activePlates);

  //   handle delete plate
  const handleDeletePlate = (plateId: string) => {
    console.log("delete", plateId);
  };

  //   handle edit plate
  const handleEditPlate = (plateId: string) => {
    console.log("edit", plateId);
  };

  //   handle reactivate plate
  const handleReactivatePlate = (plateId: string) => {
    console.log("reactivate", plateId);
  };

  return (
    <div className="customContainer mx-auto px-4 sm:px-6 lg:px-8 2xl:px-0 py-16">
      <div>
        {/* Active Listings */}
        <div className="text-2xl font-medium mb-4 flex items-center gap-2">
          <Icons.HiOutlineLightningBolt className="w-6 h-6 text-primary" />
          Active Listings ({activePlates?.data?.length || 0}/5 slots used)
        </div>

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
          {!isActivePlatesLoading && activePlates?.data?.length && (
            <>
              {activePlates?.data?.map((plate: IPlate) => (
                <ListCard
                  plate={plate}
                  key={plate.id}
                  handleEditPlate={handleEditPlate}
                  handleDeletePlate={handleDeletePlate}
                />
              ))}
            </>
          )}
        </div>

        {/* Expire Listings */}
        <div className="mt-10">
          <div className="text-2xl font-medium mb-4 flex items-center gap-2 text-muted-foreground">
            <Icons.Clock className="w-6 h-6 " />
            Expired Listings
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

            {!isExpirePlatesLoading && expirePlates?.data?.length && (
              <>
                {expirePlates?.data?.map((plate: IPlate) => (
                  <ListCard
                    plate={plate}
                    key={plate.id}
                    handleReactivatePlate={handleReactivatePlate}
                    handleEditPlate={handleEditPlate}
                    handleDeletePlate={handleDeletePlate}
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
