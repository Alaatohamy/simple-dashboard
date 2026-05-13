"use client"

import { useTranslations, useLocale } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { HugeiconsIcon } from '@hugeicons/react'
import { MoreHorizontalIcon } from '@hugeicons/core-free-icons'

export function TableActionsMenu({menuActions}: {menuActions: string[]}) {
  const t = useTranslations("tableActions");
  const locale = useLocale();
  const dir = locale === "ar" ? "rtl" : "ltr";

   return (
        <DropdownMenu dir={dir}>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">{t("actions")}</span>
              <HugeiconsIcon
                icon={MoreHorizontalIcon}
                size={24} //4
                color="currentColor"
                strokeWidth={1.5} //4
              />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>{t("actions")}</DropdownMenuLabel>
            {
                menuActions.map((action, index) => (
                <DropdownMenuItem key={index}>{t(action)}</DropdownMenuItem>
                ))
            }
          </DropdownMenuContent>
        </DropdownMenu>
      )
}
