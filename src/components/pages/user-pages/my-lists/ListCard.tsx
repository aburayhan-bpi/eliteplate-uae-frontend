import { Button } from "@/components/ui/button";
import { IPlate } from "@/types/global";
import { Icons } from "@/utils/icons";
import { timeAgo } from "@/utils/timeAgo";

// delete imports starts
import InlineLoader from "@/components/shared/InlineLoader";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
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
  isPlateDeleting,
}: {
  plate: IPlate;
  handleDeletePlate: (plateId: string) => void;
  handleEditPlate: (plateId: string) => void;
  handleReactivatePlate?: (plateId: string) => void;
  isPlateDeleting?: boolean;
}) => {
  const { id, plateCode, plateNumber, createdAt, isExpire, location } =
    plate || {};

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
              Listed: {timeAgo(createdAt || "")}
            </p>
          </div>

          <p
            className={`${
              isExpire
                ? "bg-foreground/20 text-foreground/50"
                : "bg-primary/20 text-primary"
            } rounded-full text-[10px] sm:text-xs px-3 py-1 sm:px-4 sm:py-1 w-fit`}
          >
            {isExpire ? "Expired" : "Active"}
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

          {isExpire ? (
            <div className="flex flex-wrap gap-3">
              <Button
                onClick={() => handleReactivatePlate?.(id || "")}
                className="bg-foreground/20 text-foreground flex items-center gap-2 px-4 py-2 text-sm rounded hover:bg-foreground/15 hover:cursor-pointer"
              >
                <Icons.LuNotebookPen className="w-4 h-4 sm:w-5 sm:h-5" />
                Reactivate
              </Button>

              <Link href={`/number-plates/sell/${id}`}>
                <Button
                  onClick={() => handleEditPlate(id || "")}
                  className="bg-foreground/20 text-foreground flex items-center gap-2 px-4 py-2 text-sm rounded hover:bg-foreground/15 hover:cursor-pointer"
                >
                  <Icons.LuNotebookPen className="w-4 h-4 sm:w-5 sm:h-5" />
                  Edit
                </Button>
              </Link>

              <Button
                onClick={() => handleDeletePlate(id || "")}
                disabled={isPlateDeleting}
                className="bg-foreground/20 text-red-soft flex items-center gap-2 px-4 py-2 text-sm rounded hover:bg-foreground/15 hover:cursor-pointer"
              >
                <Icons.FiTrash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                Delete
              </Button>
            </div>
          ) : (
            <div className="flex flex-wrap gap-3">
              <Link href={`/number-plates/sell/${id}`}>
                <Button
                  onClick={() => handleEditPlate(id || "")}
                  className="bg-foreground/20 text-foreground flex items-center gap-2 px-4 py-2 text-sm rounded hover:bg-foreground/15 hover:cursor-pointer"
                >
                  <Icons.LuNotebookPen className="w-4 h-4 sm:w-5 sm:h-5" />
                  Edit
                </Button>
              </Link>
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
                  disabled={isPlateDeleting}
                  className="bg-foreground/20 text-red-soft flex items-center gap-2 px-4 py-2 text-sm rounded hover:bg-foreground/15 hover:cursor-pointer"
                >
                  {isPlateDeleting ? (
                    <InlineLoader className="animate-spin h-4 w-4 border-2 border-secondary border-t-primary rounded-full" />
                  ) : (
                    <>
                      <Icons.FiTrash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                      Delete
                    </>
                  )}
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle className="text-gold">
                      Are you absolutely sure?
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. This will permanently delete
                      your plate.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel className="rounded border border-muted-foreground/15! hover:bg-muted/40 text-muted-foreground bg-muted/60 hover:cursor-pointer">
                      Cancel
                    </AlertDialogCancel>

                    <AlertDialogAction
                      onClick={() => handleDeletePlate(id || "")}
                      disabled={isPlateDeleting}
                      className="rounded bg-destructive/90! text-destructive-foreground hover:bg-destructive/70! hover:cursor-pointer transition-colors duration-300 ease-in-out disabled:cursor-not-allowed! disabled:opacity-50!"
                    >
                      {isPlateDeleting ? (
                        <InlineLoader className="animate-spin h-4 w-4 border-2 border-secondary border-t-primary rounded-full" />
                      ) : (
                        "Continue"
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
