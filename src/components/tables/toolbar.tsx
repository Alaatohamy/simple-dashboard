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

  // Debounce text search to avoid smashing the mock server on every keystroke
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      onFilterChange({ search, status });
    }, 400); // 400ms delay

    return () => clearTimeout(delayDebounceFn);
  }, [search, status]);

  return (
    <div className="flex flex-wrap items-center gap-2 pb-4">
      <Input
        placeholder={tTable("search")}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="h-8 w-[150px] lg:w-[250px]"
      />

      <Select value={status} onValueChange={setStatus}>
        <SelectTrigger className="h-8 w-[150px]">
          <SelectValue placeholder={tTable("filters")} />
        </SelectTrigger>
        <SelectContent side="bottom">
          <SelectItem value="all">{tTable("filters")}</SelectItem>
          {statusOptions.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {tStatus(opt.label)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
