"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { FormField } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogFooter } from "@/components/ui/dialog";
import { FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import type { NewPost, User } from "@/lib/types";
import { createPostAction } from "../_lib/actions";
import { newPostSchema } from "../_lib/schema";

interface CreatePostFormProps {
  users: Pick<User, "id" | "name">[];
  onCreated: () => void;
}

export function CreatePostForm({ users, onCreated }: CreatePostFormProps) {
  const t = useTranslations();
  const { control, register, handleSubmit, formState } = useForm<NewPost>({
    resolver: zodResolver(newPostSchema),
    defaultValues: { title: "", body: "" },
  });
  const { errors, isSubmitting } = formState;

  const submit = async (values: NewPost) => {
    try {
      await createPostAction(values);
      toast.success(t("posts.created"));
      onCreated();
    } catch {
      toast.error(t("posts.createFailed"));
    }
  };

  return (
    <form
      noValidate
      autoComplete="off"
      className="grid gap-5"
      onSubmit={handleSubmit(submit)}
    >
      <FieldGroup>
        <FormField label={t("posts.author")} error={errors.userId}>
          {(controlProps) => (
            <Controller
              control={control}
              name="userId"
              render={({ field }) => (
                <Select
                  items={users.map(({ id, name }) => ({
                    value: id,
                    label: name,
                  }))}
                  value={field.value ?? null}
                  onValueChange={field.onChange}
                >
                  <SelectTrigger
                    {...controlProps}
                    ref={field.ref}
                    onBlur={field.onBlur}
                  >
                    <SelectValue placeholder={t("posts.authorPlaceholder")} />
                  </SelectTrigger>
                  <SelectContent>
                    {users.map(({ id, name }) => (
                      <SelectItem key={id} value={id}>
                        {name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          )}
        </FormField>
        <FormField label={t("posts.postTitle")} error={errors.title}>
          {(controlProps) => <Input {...controlProps} {...register("title")} />}
        </FormField>
        <FormField label={t("posts.text")} error={errors.body}>
          {(controlProps) => (
            <Textarea {...controlProps} {...register("body")} rows={4} />
          )}
        </FormField>
      </FieldGroup>
      <DialogFooter>
        <DialogClose render={<Button variant="outline" />}>
          {t("posts.cancel")}
        </DialogClose>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? <Spinner aria-label={t("status.loading")} /> : null}
          {t("posts.create")}
        </Button>
      </DialogFooter>
    </form>
  );
}
