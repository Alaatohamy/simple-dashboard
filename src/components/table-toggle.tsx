"use client";

import { useTranslations, useLocale } from "next-intl";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"


export function TableToggle() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 p-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <p className="text-muted-foreground">{t("subtitle")}</p>
      </header>

      <Tabs defaultValue="selectable" className="w-[400px]" dir={dir}>
        <TabsList dir={dir}>
          <TabsTrigger value="selectable"> {t("selectableTab")}</TabsTrigger>
          <TabsTrigger value="expandable"> {t("expandableTab")}</TabsTrigger>
        </TabsList>
        <TabsContent dir={dir} value="selectable">Make changes to your selectable table here.</TabsContent>
        <TabsContent dir={dir} value="expandable">Make changes to your expandable table here.</TabsContent>
      </Tabs>
    </div>
  );
}
