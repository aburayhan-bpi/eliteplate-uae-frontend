import { Icons } from "@/utils/icons";
import { useTranslation } from "@/hooks/useTranslation";

const ExpiredListingsEmptyState = () => {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="text-gold mb-4">
        <Icons.AlertCircle className="w-12 h-12" />
      </div>

      <h2 className="text-xl sm:text-2xl font-semibold text-foreground">
        {t("dashboard", "empty_expired_title")}
      </h2>

      <p className="text-muted-foreground text-sm sm:text-base max-w-md mt-2 leading-relaxed">
        {t("dashboard", "empty_expired_body")}
      </p>
    </div>
  );
};

export default ExpiredListingsEmptyState;
