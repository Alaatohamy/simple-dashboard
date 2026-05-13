"use client";

import { type Table } from "@tanstack/react-table"
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight01Icon, ArrowRightDoubleIcon, ArrowLeftDoubleIcon, ArrowLeft } from '@hugeicons/core-free-icons';
import { Button } from "@/components/ui/button";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { useLocale, useTranslations } from 'next-intl';
import { cn } from "@/lib/utils";

interface DataTablePaginationProps<TData> {
  table: Table<TData>
}

export function TablePagination<TData>({
  table,
}: DataTablePaginationProps<TData>) {
  const locale = useLocale();
  const t = useTranslations("table");

  const { pagination: { pageIndex, pageSize } } = table.getState()
  const totalRows = table.getFilteredRowModel().rows.length
  const startRow = totalRows === 0 ? 0 : pageIndex * pageSize + 1
  const endRow = Math.min(startRow + pageSize - 1, totalRows)

console.log("locale", locale)
  const  pageSizeOptions = [5, 10, 20, 50]
  return (
    <div className={cn(
      "flex flex-wrap items-center justify-between gap-4 px-1 py-2 text-sm text-muted-foreground",
    )}>
      {/* Showing X–Y of Z */}
      <span>
        {t("showing")} {startRow}–{endRow}{" "}
        {t("of")} {totalRows} {t("results")}
      </span>

      <div className="flex items-center gap-3">
        {/* Rows per page */}
        <div className="flex items-center gap-2">
          <span className="whitespace-nowrap text-xs">{t("rowsPerPage")}</span>
          <Select
            value={`${table.getState().pagination.pageSize}`}
            onValueChange={(v) => table.setPageSize(Number(v))}
          >
            <SelectTrigger className="h-8 w-16 text-xs">
              <SelectValue placeholder={table.getState().pagination.pageSize} />
            </SelectTrigger>
            <SelectContent side="top">
              {pageSizeOptions.map((size) => (
                <SelectItem key={size} value={String(size)}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Page nav */}
        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={() => table.setPageIndex(0)}
            disabled={!table.getCanPreviousPage()}
            title={t("firstPage")}
          >
             <HugeiconsIcon
                icon={ArrowLeftDoubleIcon}
                color="currentColor"
                strokeWidth={1.5}
                rotate={locale === "ar" ? 180 : undefined}
            />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            title={t("previousPage")}
          >
             <HugeiconsIcon
                icon={ArrowLeft}
                color="currentColor"
                strokeWidth={1.5}
                rotate={locale === "ar" ? 180 : undefined}
            />
          </Button>

          <span className="px-2 text-xs">
            {t("page")} {table.getState().pagination.pageIndex + 1} / {new Intl.NumberFormat(locale).format(table.getPageCount() || 1)}
          </span>

          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            title={t("nextPage")}
          >
            <HugeiconsIcon
                icon={ArrowRight01Icon}
                color="currentColor"
                strokeWidth={1.5}
                rotate={locale === "ar" ? 180 : undefined}
            />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={() => table.setPageIndex(table.getPageCount() - 1)}
            disabled={!table.getCanNextPage()}
            title={t("lastPage")}
          >
            <HugeiconsIcon
                icon={ArrowRightDoubleIcon}
                color="currentColor"
                strokeWidth={1.5}
                rotate={locale === "ar" ? 180 : undefined}
            />
          </Button>
        </div>
      </div>
    </div>
  );
}
