import { cn } from "@/utils";

function Heading({
  title,
  subtitle,
  titleClassName,
  subtitleClassName,
}: {
  title?: string;
  subtitle?: string;
  titleClassName?: string;
  subtitleClassName?: string;
}) {
  return (
    <div className="text-center mb-12">
      <h1
        className={`${cn(
          "text-4xl font-semibold text-primary mb-2",
          titleClassName
        )}`}
      >
        {title ?? ""}
      </h1>
      <p
        className={`${cn("text-lg text-muted-foreground", subtitleClassName)}`}
      >
        {subtitle ?? ""}
      </p>
    </div>
  );
}

export default Heading;
