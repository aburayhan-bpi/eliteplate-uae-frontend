import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/useTranslation";
import { IPlate, UserRole } from "@/types/global";
import { Icons } from "@/utils/icons";
import { timeAgo } from "@/utils/timeAgo";

// delete imports starts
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

import Link from "next/link";
// delete imports ends

// edit modal import stats
// edit modal import ends

const ListCard = ({
  plate,
  handleDeletePlate,
  handleEditPlate,
  handleReactivatePlate,
  isPlateReactivating,
  isPlateDeleting,
  userId,
  token,
  role,
}: {
  plate: IPlate;
  handleDeletePlate: (plateId: string) => void;
  handleEditPlate: (plateId: string) => void;
  handleReactivatePlate?: (plateId: string) => void;
  isPlateReactivating?: boolean;
  isPlateDeleting?: boolean;
  userId: string;
  token: string;
  role: UserRole.ADMIN;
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
          <div className={`${isExpire ? "opacity-40" : ""} space-y-1`}>
            <h2 className="text-xl sm:text-2xl font-bold text-primary">
              <span>{plateCode || ""}</span> {plateNumber || ""}
            </h2>
            {/* <p className="text-xs sm:text-sm text-muted-foreground">
              {t("dashboard", "admin_listed_label")} {timeAgo(createdAt || "")}
            </p> */}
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
          <div className={`${isExpire ? "opacity-40" : ""}`}>
            <h2 className="text-2xl sm:text-3xl text-foreground">
              <span>{plateCode || ""}</span> {plateNumber || ""}
            </h2>
            <p className="text-sm sm:text-md text-muted-foreground">
              {location || ""}
            </p>
          </div>

          {/* Action buttons */}

          {isExpire ? (
            <div className="flex flex-wrap gap-3">
              {/* <Button
                onClick={() => handleReactivatePlate?.(id || "")}
                disabled={isPlateReactivating}
                className="bg-foreground/20 text-foreground flex items-center gap-2 px-4 py-2 text-sm rounded hover:bg-foreground/15 hover:cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Icons.LuNotebookPen className="w-4 h-4 sm:w-5 sm:h-5" />
                Reactivate
              </Button> */}

              <AlertDialog>
                <AlertDialogTrigger
                  disabled={isPlateReactivating}
                  className="bg-primary/20 text-primary flex items-center gap-2 px-4 py-2 text-sm rounded hover:cursor-pointer
               hover:bg-primary/15 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Icons.RefreshCcw className="w-4 h-4 sm:w-5 sm:h-5" />
                  {t("dashboard", "admin_action_reactivate")}
                </AlertDialogTrigger>

                <AlertDialogContent className="max-w-[90%] sm:max-w-md bg-card rounded-2xl p-6 sm:p-8 border border-border shadow-2xl">
                  <div className="flex flex-col items-center text-center gap-4 sm:gap-5">
                    {/* Icon */}
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icons.RefreshCcw className="w-10 h-10 sm:w-12 sm:h-12 text-primary" />
                    </div>

                    {/* Title */}
                    <AlertDialogTitle className="text-xl sm:text-2xl font-semibold text-gold leading-snug">
                      {t("dashboard", "admin_confirm_reactivate_title")}
                    </AlertDialogTitle>

                    {/* Subtitle (optional) */}
                    {/* <AlertDialogDescription className="text-sm sm:text-base text-muted-foreground max-w-xs leading-relaxed">
                      Once reactivated, your plate becomes visible to buyers
                      again.
                    </AlertDialogDescription> */}
                  </div>

                  {/* Buttons */}
                  <AlertDialogFooter className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
                    {/* Cancel */}
                    <AlertDialogCancel className="w-full sm:w-auto rounded-sm px-5 py-3 hover:cursor-pointer bg-muted/40 text-muted-foreground border border-muted-foreground/10! hover:bg-muted transition">
                      {t("dashboard", "admin_confirm_reactivate_cancel")}
                    </AlertDialogCancel>

                    {/* Confirm */}
                    <AlertDialogAction
                      onClick={() => handleReactivatePlate?.(id || "")}
                      disabled={isPlateReactivating}
                      className="w-full sm:w-auto rounded-lg px-5 py-3 bg-primary text-primary-foreground 
                   hover:bg-primary/90 transition hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isPlateReactivating ? (
                        <InlineLoader className="animate-spin h-4 w-4 border-2 border-secondary border-t-primary rounded-full" />
                      ) : (
                        t("dashboard", "admin_confirm_reactivate_ok")
                      )}
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>

              {/* edit */}
              {/* <Link href={`/admin/my-lists/update-plate/${id}`}>
                <Button
                  onClick={() => handleEditPlate(id || "")}
                  className="bg-foreground/20 text-foreground flex items-center gap-2 px-4 py-2 text-sm rounded hover:bg-foreground/15 hover:cursor-pointer"
                >
                  <Icons.LuNotebookPen className="w-4 h-4 sm:w-5 sm:h-5" />
                  Edit
                </Button>
              </Link> */}
              {userId && token && role === UserRole.ADMIN ? (
                <Link href={`/admin/my-lists/update-plate/${id}`}>
                  <Button
                    onClick={() => handleEditPlate(id || "")}
                    className="bg-foreground/20 text-foreground flex items-center gap-2 px-4 py-2 text-sm rounded hover:bg-foreground/15 hover:cursor-pointer"
                  >
                    <Icons.LuNotebookPen className="w-4 h-4 sm:w-5 sm:h-5" />
                    {t("dashboard", "admin_action_edit")}
                  </Button>
                </Link>
              ) : (
                <Button
                  disabled
                  className="bg-gray-300 text-gray-600 cursor-not-allowed flex items-center gap-2 px-4 py-2 text-sm rounded "
                >
                  <Icons.LuNotebookPen className="w-4 h-4 sm:w-5 sm:h-5" />
                  {t("dashboard", "admin_action_edit")}
                </Button>
              )}

              {/* <Button
                onClick={() => handleDeletePlate(id || "")}
                disabled={isPlateDeleting}
                className="bg-foreground/20 text-red-soft flex items-center gap-2 px-4 py-2 text-sm rounded hover:bg-foreground/15 hover:cursor-pointer"
              >
                <Icons.FiTrash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                Delete
              </Button> */}
              <AlertDialog>
                <AlertDialogTrigger
                  disabled={isPlateDeleting || role !== UserRole.ADMIN}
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
                    <AlertDialogTitle className="text-xl sm:text-2xl font-semibold text-gold leading-snug">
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
                      disabled={isPlateDeleting || role !== UserRole.ADMIN}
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
          ) : (
            <div className="flex flex-wrap gap-3">
              {/* <Link href={`/admin/my-lists/update-plate/${id}`}>
                <Button
                  onClick={() => handleEditPlate(id || "")}
                  className="bg-foreground/20 text-foreground flex items-center gap-2 px-4 py-2 text-sm rounded hover:bg-foreground/15 hover:cursor-pointer"
                >
                  <Icons.LuNotebookPen className="w-4 h-4 sm:w-5 sm:h-5" />
                  Edit
                </Button>
              </Link> */}

              {userId && token && role === UserRole.ADMIN ? (
                <Link href={`/admin/my-lists/update-plate/${id}`}>
                  <Button
                    onClick={() => handleEditPlate(id || "")}
                    className="bg-foreground/20 text-foreground flex items-center gap-2 px-4 py-2 text-sm rounded hover:bg-foreground/15 hover:cursor-pointer"
                  >
                    <Icons.LuNotebookPen className="w-4 h-4 sm:w-5 sm:h-5" />
                    {t("dashboard", "admin_action_edit")}
                  </Button>
                </Link>
              ) : (
                <Button
                  disabled
                  className="bg-gray-300 text-gray-600 cursor-not-allowed flex items-center gap-2 px-4 py-2 text-sm rounded"
                >
                  <Icons.LuNotebookPen className="w-4 h-4 sm:w-5 sm:h-5" />
                  Edit
                </Button>
              )}

              {/* <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline">Edit</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Edit Your Plate</DialogTitle>
                    <DialogDescription>
                      Edit plate details and save changes
                    </DialogDescription>
                  </DialogHeader>
                  <ListYourPlateForm />
                  <DialogFooter className="sm:justify-start">
                    <DialogClose asChild>
                      <Button type="button" variant="secondary">
                        Close
                      </Button>
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog> */}

              <AlertDialog>
                <AlertDialogTrigger
                  disabled={isPlateDeleting || role !== UserRole.ADMIN}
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
                    <AlertDialogTitle className="text-xl sm:text-2xl font-semibold text-gold leading-snug">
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
                      disabled={isPlateDeleting || role !== UserRole.ADMIN}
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
          )}
        </div>
      </div>
    </div>
  );
};

export default ListCard;
