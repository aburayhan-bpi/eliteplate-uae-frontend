const ListCardSkeleton = () => {
  return (
    <div className="w-full animate-pulse">
      <div className="bg-gray p-4 sm:p-6 rounded-main">
        {/* top row */}
        <div className="flex items-start justify-between">
          {/* left */}
          <div className="space-y-2 w-1/2">
            <div className="h-6 sm:h-7 w-32 sm:w-40 bg-foreground/20 rounded"></div>
            <div className="h-3 sm:h-4 w-24 bg-foreground/10 rounded"></div>
          </div>

          {/* status pill */}
          <div className="h-5 sm:h-6 w-16 sm:w-20 bg-foreground/10 rounded-full"></div>
        </div>

        {/* bottom row */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-6">
          {/* left (plate + location) */}
          <div className="space-y-2 w-full sm:w-1/2">
            <div className="h-7 sm:h-8 w-36 sm:w-44 bg-foreground/20 rounded"></div>
            <div className="h-4 w-24 bg-foreground/10 rounded"></div>
          </div>

          {/* action buttons */}
          <div className="flex flex-wrap gap-3 w-full sm:w-fit">
            <div className="h-9 sm:h-10 w-20 sm:w-24 bg-foreground/15 rounded"></div>
            <div className="h-9 sm:h-10 w-20 sm:w-24 bg-foreground/15 rounded"></div>
            <div className="h-9 sm:h-10 w-20 sm:w-24 bg-foreground/15 rounded"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListCardSkeleton;
