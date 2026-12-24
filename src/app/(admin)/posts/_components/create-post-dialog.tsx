"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { User } from "@/lib/types";
import { CreatePostForm } from "./create-post-form";

interface CreatePostDialogProps {
  users: Pick<User, "id" | "name">[];
}

export function CreatePostDialog({ users }: CreatePostDialogProps) {
  const t = useTranslations("posts");
  const [open, setOpen] = useState(false);

  return (
    // A click outside does not close it, so typed text is not lost
    <Dialog open={open} onOpenChange={setOpen} disablePointerDismissal>
      <DialogTrigger render={<Button />}>{t("create")}</DialogTrigger>
      <DialogContent showCloseButton={false} className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t("create")}</DialogTitle>
        </DialogHeader>
        <CreatePostForm users={users} onCreated={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
