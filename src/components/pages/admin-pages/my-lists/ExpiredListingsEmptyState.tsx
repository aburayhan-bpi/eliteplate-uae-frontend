import { Icons } from "@/utils/icons";

const ExpiredListingsEmptyState = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="text-gold mb-4">
        <Icons.AlertCircle className="w-12 h-12" />
      </div>

      <h2 className="text-xl sm:text-2xl font-semibold text-foreground">
        No Expired Listings
      </h2>

      <p className="text-muted-foreground text-sm sm:text-base max-w-md mt-2 leading-relaxed">
        You currently have no expired listings. Once any listing expires, it
        will appear here for review or renewal.
      </p>
    </div>
  );
};

export default ExpiredListingsEmptyState;
