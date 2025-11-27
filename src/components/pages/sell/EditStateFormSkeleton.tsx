import { Skeleton } from "@/components/ui/skeleton";

const EditStateFormSkeleton = () => {
  return (
    <div>
      <div className="customContainer mx-auto py-14">
        <div className="max-w-3xl mx-auto bg-card border border-border p-10 rounded-xl">
          <div className="flex flex-col gap-6">
            {/* Title Skeleton */}
            <Skeleton className="h-7 w-48 mx-auto" />

            {/* Description Skeleton */}
            <Skeleton className="h-4 w-80 mx-auto" />

            <div className="mt-6 space-y-5">
              {/* Emirate */}
              <div className="space-y-2">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-12 w-full rounded-lg" />
              </div>

              {/* Plate Number */}
              <div className="space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-12 w-full rounded-lg" />
              </div>

              {/* Plate Code */}
              <div className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-12 w-full rounded-lg" />
              </div>

              {/* Price */}
              <div className="space-y-2">
                <Skeleton className="h-4 w-36" />
                <Skeleton className="h-12 w-full rounded-lg" />
              </div>

              {/* Mobile */}
              <div className="space-y-2">
                <Skeleton className="h-4 w-44" />
                <Skeleton className="h-12 w-full rounded-lg" />
              </div>

              {/* Contact Method */}
              <div className="space-y-3">
                <Skeleton className="h-4 w-48" />

                <div className="flex items-center gap-8">
                  <Skeleton className="h-5 w-20" />
                  <Skeleton className="h-5 w-20" />
                  <Skeleton className="h-5 w-20" />
                </div>
              </div>

              {/* Submit Button */}
              <Skeleton className="h-12 w-full rounded-lg mt-4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditStateFormSkeleton;
