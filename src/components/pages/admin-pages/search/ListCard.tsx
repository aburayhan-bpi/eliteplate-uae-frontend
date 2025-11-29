import InlineLoader from "@/components/shared/InlineLoader";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useTranslation } from "@/hooks/useTranslation";
import { IPlate, UserRole } from "@/types/global";
import { Icons } from "@/utils/icons";
import { timeAgo } from "@/utils/timeAgo";

// delete imports starts
// delete imports ends

// edit modal import stats
// edit modal import ends

const ListCard = ({
  plate,
  handleDeletePlate,

  isPlateDeleting,
  role,
  token,
}: {
  plate: IPlate;
  handleDeletePlate: (plateId: string) => void;
  isPlateDeleting?: boolean;
  role: UserRole.ADMIN;
  token: string;
}) => {
  const { t } = useTranslation();
  const {
    id,
    plateCode,
    plateNumber,
    createdAt,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    updatedAt,
    isExpire,
    location,
  } = plate || {};

  return (
    <div className="w-full">
      <div className="bg-gray p-4 sm:p-6 rounded-main">
        {/* top row */}
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold text-primary">
              <span>{plateCode || ""}</span> {plateNumber || ""}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              {t("dashboard", "admin_listed_label")}{" "}
              <span dir="ltr">{timeAgo(createdAt || "")}</span>
            </p>

            {/* <p className="text-xs sm:text-sm text-muted-foreground">
              Last updated: {timeAgo(updatedAt || "")}
            </p> */}
          </div>

          <p
            className={`${
              isExpire
                ? "bg-foreground/20 text-foreground/50"
                : "bg-primary/20 text-primary"
            } rounded-full text-[10px] sm:text-xs px-3 py-1 sm:px-4 sm:py-1 w-fit`}
          >
            {isExpire
              ? t("dashboard", "admin_status_expired")
              : t("dashboard", "admin_status_active")}
          </p>
        </div>

        {/* bottom row */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-4">
          <div>
            <h2 className="text-2xl sm:text-3xl text-foreground">
              <span>{plateCode || ""}</span> {plateNumber || ""}
            </h2>
            <p className="text-sm sm:text-md text-muted-foreground">
              {location || ""}
            </p>
          </div>

          {/* Action buttons */}

          <div className="flex flex-wrap gap-3">
            <AlertDialog>
              <AlertDialogTrigger
                disabled={isPlateDeleting || !token || role !== UserRole.ADMIN}
                className="bg-foreground/20 text-red-soft flex items-center gap-2 px-4 py-2 text-sm rounded hover:cursor-pointer
               hover:bg-foreground/15 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {/* {isPlateDeleting ? (
                    <InlineLoader className="animate-spin h-4 w-4 border-2 border-secondary border-t-primary rounded-full" />
                  ) : (
                    <>
                      <Icons.FiTrash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                      Delete
                    </>
                  )} */}

                <>
                  <Icons.FiTrash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                  {t("dashboard", "admin_action_delete")}
                </>
              </AlertDialogTrigger>

              <AlertDialogContent className="max-w-[90%] sm:max-w-md bg-card rounded-2xl p-6 sm:p-8 border border-border shadow-2xl">
                <div className="flex flex-col items-center text-center gap-4 sm:gap-5">
                  {/* Icon */}
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-destructive/10 flex items-center justify-center">
                    <Icons.AlertCircle className="w-10 h-10 sm:w-12 sm:h-12 text-red-soft" />
                  </div>

                  {/* Title */}
                  <AlertDialogTitle className="text-xl sm:text-2xl font-semibold text-foreground leading-snug">
                    {t("dashboard", "admin_confirm_delete_title")}
                  </AlertDialogTitle>
                </div>

                {/* Buttons */}
                <AlertDialogFooter className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
                  {/* Cancel */}
                  <AlertDialogCancel className="w-full sm:w-auto rounded-sm px-5 py-3 hover:cursor-pointer bg-muted/40 text-muted-foreground border border-muted-foreground/10! hover:bg-muted transition">
                    {t("dashboard", "admin_confirm_delete_keep")}
                  </AlertDialogCancel>

                  {/* Confirm */}
                  <AlertDialogAction
                    onClick={() => handleDeletePlate(id || "")}
                    disabled={
                      isPlateDeleting || !token || role !== UserRole.ADMIN
                    }
                    className="w-full bg-destructive/30 hover:bg-destructive/30 text-muted-foreground hover:text-foreground sm:w-auto rounded-lg px-5 py-3 hover:cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isPlateDeleting ? (
                      <InlineLoader className="animate-spin h-4 w-4 border-2 border-secondary border-t-primary rounded-full" />
                    ) : (
                      t("dashboard", "admin_confirm_delete_ok")
                    )}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListCard;
