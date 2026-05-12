"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

type TableType = "selectable" | "expandable";

export function TableToggle() {
  const t = useTranslations("nav");
  const [tableType, setTableType] = useState<TableType>("selectable");

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 p-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <p className="text-muted-foreground">{t("subtitle")}</p>
        </div>
      </header>

      <div
        className="inline-flex h-10 w-fit rounded-lg border bg-muted p-1"
        role="tablist"
        aria-label={t("title")}
      >
        <button
          type="button"
          role="tab"
          aria-selected={tableType === "selectable"}
          className={cn(
            "rounded-md px-4 py-1.5 text-sm font-medium transition-colors",
            tableType === "selectable"
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
          onClick={() => setTableType("selectable")}
        >
          {t("selectableTab")}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tableType === "expandable"}
          className={cn(
            "rounded-md px-4 py-1.5 text-sm font-medium transition-colors",
            tableType === "expandable"
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
          onClick={() => setTableType("expandable")}
        >
          {t("expandableTab")}
        </button>
      </div>

      <div role="tabpanel" className="min-h-[12rem]">
        {tableType === "selectable" ? (
          <h1>SelectableTablePanel</h1>
        ) : (
          <h1>ExpandableTablePanel</h1>
        )}
      </div>
    </div>
  );
}
