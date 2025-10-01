import { deleteEvent } from "@/api/event";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { subjectsAtom } from "@/modal/atom";
import { useSetAtom } from "jotai";
import { ArrowUp, MoreVertical, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface SubjectCardProps {
  id: string;
  name: string;
  presentPerct: number;
  onClick?: () => void;
}

export const SubjectCard = ({
  id,
  name,
  presentPerct,
  onClick,
}: SubjectCardProps) => {
  const setSubjects = useSetAtom(subjectsAtom);

  const deleteEventHandler = async (event_id: string) => {
    const response = await deleteEvent(event_id);
    if (!response.status) {
      toast.error(response.error);
      return;
    }
    if (response.status) {
      toast.success(response.status);
      setSubjects((prev: any) => {
        return prev.filter((e: any) => e.event_id !== event_id);
      });
    }
  };
  return (
    <>
      <div
        onClick={onClick}
        className="w-56 h-28 p-4 rounded-2xl border flex flex-col justify-between bg-card hover:bg-neutral-900 duration-100 group cursor-pointer"
      >
        <div className="rounded-xl flex justify-between items-center">
          <h1 className="">{name}</h1>
          <div className="bg-primary rounded-full size-4 flex justify-center items-center">
            <ArrowUp
              strokeWidth={3}
              className="rotate-45 inline size-3 text-primary-foreground"
            />
          </div>
        </div>
        <div className="flex justify-between items-center">
          <p className="text-2xl font-bold text-muted-foreground">
            {presentPerct}%
          </p>
          <div
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <MoreVertical className="text-muted-foreground inline size-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 pb-0 mb-0" align="start">
                <DropdownMenuGroup className="mb-0 pb-0">
                  <DropdownMenuItem
                    onClick={() => {
                      deleteEventHandler(id);
                    }}
                    className="cursor-pointer"
                  >
                    <Trash2 /> Delete
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </>
  );
};
