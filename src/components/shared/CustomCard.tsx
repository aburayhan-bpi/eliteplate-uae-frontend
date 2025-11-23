import { cn } from "@/utils";
import { Icons } from "@/utils/icons";

const CustomCard = ({
  title,
  subtitle,
  Icon,
  cardParentClassName,
  iconParentClassName,
  iconClassName,
}: {
  title: string;
  subtitle: string;
  Icon: keyof typeof Icons;
  cardParentClassName?: string;
  iconParentClassName?: string;
  iconClassName?: string;
}) => {
  const IconComponent = Icons[Icon];

  return (
    <div
      className={cn(
        "w-full h-full bg-card text-card-foreground border border-border rounded-2xl p-8 flex flex-col items-center text-center gap-4 hover:bg-muted/40 transition shadow hover:shadow-lg",
        cardParentClassName
      )}
    >
      {/* Icon */}
      <div
        className={cn(
          "bg-primary/15 border border-primary/40 rounded-xl p-3 w-fit",
          iconParentClassName
        )}
      >
        {IconComponent && (
          <IconComponent
            className={cn("w-7 h-7 text-primary", iconClassName)}
          />
        )}
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>

      {/* Subtitle */}
      <p className="text-md text-muted-foreground max-w-xs">{subtitle}</p>

      {/* Equal Height Spacer */}
      <div className="flex-1" />
    </div>
  );
};

export default CustomCard;
