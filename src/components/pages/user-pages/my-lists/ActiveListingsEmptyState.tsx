// components/active/ActiveListingsEmptyState.tsx

import { Icons } from "@/utils/icons";

const ActiveListingsEmptyState = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      {/* Icon */}
      <div className="text-gold mb-4">
        <Icons.AlertCircle className="w-12 h-12" />
      </div>

      {/* Title */}
      <h2 className="text-xl sm:text-2xl font-semibold text-foreground">
        No Active Listings
      </h2>

      {/* Subtext */}
      <p className="text-muted-foreground text-sm sm:text-base max-w-md mt-2 leading-relaxed">
        You don’t have any active listings at the moment. Once you publish a
        plate, it will appear here.
      </p>
    </div>
  );
};

export default ActiveListingsEmptyState;
