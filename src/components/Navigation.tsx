"use client";

import Link from "next/link";
// import { LayoutGrid } from "lucide-react";
import { HugeiconsIcon } from '@hugeicons/react'
import { Layout01Icon } from '@hugeicons/core-free-icons'
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import {useTranslations} from 'next-intl';

export function Navigation() {
  const t  = useTranslations("nav");

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center gap-4">
          <Link href="/" className="flex items-center gap-2 font-bold text-foreground">
            <HugeiconsIcon icon={Layout01Icon} className="h-5 w-5 text-primary" />
            <span>{t("title")}</span>
          </Link>

          <div className="ms-auto">
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </header>
  );
}
