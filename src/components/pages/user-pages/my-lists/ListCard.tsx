import { Button } from "@/components/ui/button";
import { IPlate } from "@/types/global";
import { Icons } from "@/utils/icons";
import { timeAgo } from "@/utils/timeAgo";

const ListCard = ({
  plate,
  handleDeletePlate,
  handleEditPlate,
  handleReactivatePlate,
}: {
  plate: IPlate;
  handleDeletePlate: (plateId: string) => void;
  handleEditPlate: (plateId: string) => void;
  handleReactivatePlate?: (plateId: string) => void;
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

              <Button
                onClick={() => handleEditPlate(id || "")}
                className="bg-foreground/20 text-foreground flex items-center gap-2 px-4 py-2 text-sm rounded hover:bg-foreground/15 hover:cursor-pointer"
              >
                <Icons.LuNotebookPen className="w-4 h-4 sm:w-5 sm:h-5" />
                Edit
              </Button>

              <Button
                onClick={() => handleDeletePlate(id || "")}
                className="bg-foreground/20 text-red-soft flex items-center gap-2 px-4 py-2 text-sm rounded hover:bg-foreground/15 hover:cursor-pointer"
              >
                <Icons.FiTrash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                Delete
              </Button>
            </div>
          ) : (
            <div className="flex flex-wrap gap-3">
              <Button
                onClick={() => handleEditPlate(id || "")}
                className="bg-foreground/20 text-foreground flex items-center gap-2 px-4 py-2 text-sm rounded hover:bg-foreground/15 hover:cursor-pointer"
              >
                <Icons.LuNotebookPen className="w-4 h-4 sm:w-5 sm:h-5" />
                Edit
              </Button>

              <Button
                onClick={() => handleDeletePlate(id || "")}
                className="bg-foreground/20 text-red-soft flex items-center gap-2 px-4 py-2 text-sm rounded hover:bg-foreground/15 hover:cursor-pointer"
              >
                <Icons.FiTrash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                Delete
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ListCard;
