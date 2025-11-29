// components/active/ActiveListingsEmptyState.tsx

import { Icons } from "@/utils/icons";
import { useTranslation } from "@/hooks/useTranslation";

const ActiveListingsEmptyState = () => {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      {/* Icon */}
      <div className="text-gold mb-4">
        <Icons.AlertCircle className="w-12 h-12" />
      </div>

      {/* Title */}
      <h2 className="text-xl sm:text-2xl font-semibold text-foreground">
        {t("dashboard", "empty_active_title")}
      </h2>

      {/* Subtext */}
      <p className="text-muted-foreground text-sm sm:text-base max-w-md mt-2 leading-relaxed">
        {t("dashboard", "empty_active_body")}
      </p>
    </div>
  );
};

export default ActiveListingsEmptyState;
