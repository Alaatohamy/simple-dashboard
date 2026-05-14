"use client";

import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTranslations } from "next-intl";
import { HugeiconsIcon } from '@hugeicons/react';
import { Search01Icon, Cancel01Icon } from '@hugeicons/core-free-icons';
import { Button } from "@/components/ui/button";

interface DataTableToolbarProps {
  statusOptions: { label: string; value: string }[];
  onFilterChange: (filters: { search: string; status: string }) => void;
}

export function DataTableToolbar({
  statusOptions,
  onFilterChange,
}: DataTableToolbarProps) {
  const tTable = useTranslations('table');
  const tStatus = useTranslations('status');

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      onFilterChange({ search, status });
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [search, status]);

  const isFiltered = search !== "" || status !== "all";

  const handleReset = () => {
    setSearch("");
    setStatus("all");
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pb-5 pt-1">
      <div className="flex flex-1 flex-wrap items-center gap-2.5 max-w-full">
        {/* UPDATED: Search Input with absolute positioned glass icon container */}
        <div className="relative w-full sm:max-w-xs md:max-w-[280px]">
          <span className="absolute inset-y-0 start-0 flex items-center ps-3 text-muted-foreground/70 pointer-events-none">
            <HugeiconsIcon icon={Search01Icon} className="h-4 w-4" strokeWidth={1.8} />
          </span>
          <Input
            placeholder={tTable("search")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            // ps-9 handles the gutter offset spacing perfectly for both LTR and RTL text starts
            className="h-10 w-full ps-9 text-sm bg-background border-border/80 rounded-lg shadow-sm focus-visible:ring-1"
          />
        </div>

        {/* UPDATED: Styled Select drop menus to match default design sizing specs */}
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="h-10 w-full sm:w-[160px] text-sm bg-background border-border/80 rounded-lg shadow-sm font-medium">
            <SelectValue placeholder={tTable("filters")} />
          </SelectTrigger>
          <SelectContent side="bottom" className="rounded-lg">
            <SelectItem value="all" className="text-sm font-medium text-muted-foreground">
              {tTable("selectAll")}
            </SelectItem>
            {statusOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value} className="text-sm">
                {tStatus(opt.label)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* NEW: Optional conditional clear filters button option to match look and feel layout */}
        {isFiltered && (
          <Button
            variant="ghost"
            onClick={handleReset}
            className="h-10 px-3 text-xs font-medium text-slate-600 dark:text-slate-300 gap-1.5 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {tTable("clearFilters")}
            <HugeiconsIcon icon={Cancel01Icon} className="h-3.5 w-3.5" strokeWidth={2} />
          </Button>
        )}
      </div>
    </div>
  );
}
