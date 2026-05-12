"use client";

import { HugeiconsIcon } from '@hugeicons/react';
import { Language } from '@hugeicons/core-free-icons';
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';

const LOCALES = [
  { value: "en", nativeLabel: "English", flag: "🇬🇧" },
  { value: "ar", nativeLabel: "العربية", flag: "🇸🇦" },
];

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-2">
          <HugeiconsIcon icon={Language} className="h-4 w-4" />
          <span>{LOCALES.find((l) => l.value === locale)?.nativeLabel}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {LOCALES.map((l) => (
          <DropdownMenuItem
            key={l.value}
            onClick={() => router.replace(pathname, { locale: l.value })}
            className={locale === l.value ? "bg-accent font-medium" : ""}
          >
            <span className="me-2">{l.flag}</span>
            {l.nativeLabel}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
