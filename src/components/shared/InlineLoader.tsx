import { cn } from "@/utils";

const InlineLoader = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        // "h-6 w-6 rounded-full border-2 border-primary border-t-transparent animate-spin",
        className
      )}
    />
  );
};

export default InlineLoader;
