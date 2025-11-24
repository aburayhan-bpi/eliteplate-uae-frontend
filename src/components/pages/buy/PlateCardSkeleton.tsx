export default function PlateCardSkeleton() {
  return (
    <div className="bg-background border border-border/40 rounded-2xl p-4 w-full animate-pulse">
      {/* Plate image skeleton */}
      <div className="border border-border/40 p-2 rounded-2xl">
        <div className="bg-muted rounded-xl h-[100px] sm:h-[120px] md:h-[130px]" />
      </div>

      {/* Info box */}
      <div className="bg-gray border border-border/40 rounded-xl p-4 mt-4">
        {/* VIP + Location */}
        <div className="flex items-center justify-between">
          <div className="h-6 w-12 bg-muted rounded-md" />
          <div className="h-6 w-20 bg-muted rounded-md" />
        </div>

        {/* Price */}
        <div className="h-5 w-24 bg-muted rounded-md mt-3" />

        {/* Buttons */}
        <div className="flex gap-3 mt-4">
          <div className="h-12 w-full bg-muted rounded-md" />
          <div className="h-12 w-full bg-muted rounded-md" />
        </div>
      </div>
    </div>
  );
}
