import { addEvent } from "@/api/event";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { subjectsAtom } from "@/modal/atom";
import type { Subject } from "@/types/types";
import { useSetAtom } from "jotai";
import { Plus } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

export const AddSubject = () => {
  const [open, setOpen] = useState<boolean>(false);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const setSubject = useSetAtom(subjectsAtom);

  const handleSubmit = async () => {
    if (!nameInputRef.current) {
      return;
    }
    const response = await addEvent(nameInputRef.current.value);
    if (response.event) {
      setSubject((prev: Subject[]) => {
        return [
          {
            event_id: response.event.id,
            event_name: response.event.name,
            present_count: 0,
            absent_count: 0,
            canceled_count: 0,
            attendance: [],
          },
          ...prev,
        ];
      });
    } else if (response.error) {
      toast.error(response.error);
    }
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus />
          Add Subject
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add a new Subject</DialogTitle>
          <DialogDescription>
            Make changes to your profile here. Click save when you&apos;re done.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          <div className="grid gap-3">
            <Label htmlFor="name-1">Name</Label>
            <Input ref={nameInputRef} id="name-1" name="name" />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button onClick={handleSubmit}>Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
