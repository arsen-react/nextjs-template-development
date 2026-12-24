"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlertIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FormField } from "@/components/form-field";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { paths } from "@/lib/paths";
import type { LoginRequest } from "@/lib/types";
import { loginAction } from "../_lib/actions";
import { loginSchema } from "../_lib/schema";

export function LoginForm() {
  const t = useTranslations();
  const router = useRouter();
  const [failed, setFailed] = useState(false);
  const { register, handleSubmit, formState } = useForm<LoginRequest>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });
  const { errors, isSubmitting } = formState;

  const submit = async (values: LoginRequest) => {
    setFailed(false);
    try {
      await loginAction(values);
      router.replace(paths.dashboard);
    } catch {
      setFailed(true);
    }
  };

  return (
    // noValidate shows the messages below instead of the browser's own.
    // method keeps the password out of the address if JavaScript is not ready
    <form noValidate method="post" onSubmit={handleSubmit(submit)}>
      <FieldGroup>
        <FormField label={t("login.email")} error={errors.email}>
          {(controlProps) => (
            <Input
              {...controlProps}
              {...register("email")}
              type="email"
              autoComplete="username"
              spellCheck={false}
            />
          )}
        </FormField>
        <FormField label={t("login.password")} error={errors.password}>
          {(controlProps) => (
            <Input
              {...controlProps}
              {...register("password")}
              type="password"
              autoComplete="current-password"
            />
          )}
        </FormField>
        {failed ? (
          <Alert variant="destructive">
            <CircleAlertIcon />
            <AlertTitle>{t("login.failed")}</AlertTitle>
          </Alert>
        ) : null}
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? <Spinner aria-label={t("status.loading")} /> : null}
          {t("login.submit")}
        </Button>
      </FieldGroup>
    </form>
  );
}
