"use client";

import { GlobeIcon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { setLanguageAction } from "@/lib/actions";
import { LANGUAGE_NAMES, Language } from "@/lib/constants";

export function LanguageSwitch() {
  const t = useTranslations("settings");
  const current = useLocale();
  const [isPending, startTransition] = useTransition();
  const name = LANGUAGE_NAMES[current];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" />}
        disabled={isPending}
        aria-label={t("language", { name })}
      >
        <GlobeIcon />
        {name}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup
          value={current}
          onValueChange={(language: Language) =>
            startTransition(() => setLanguageAction(language))
          }
        >
          {Object.values(Language).map((language) => (
            <DropdownMenuRadioItem
              key={language}
              value={language}
              lang={language}
              closeOnClick
            >
              {LANGUAGE_NAMES[language]}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
