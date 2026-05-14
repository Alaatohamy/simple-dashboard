"use client"

import React, { useState } from "react"
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getExpandedRowModel,
  PaginationState,
  Row,
  useReactTable,
} from "@tanstack/react-table"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { TablePagination } from "./pagination"
import { useTranslations } from "next-intl"
import { cn } from "@/lib/utils"

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[],
  rowCount: number;
  pagination: PaginationState;
  onPaginationChange: React.Dispatch<React.SetStateAction<PaginationState>>;
  renderSubComponent?: (props: { row: Row<TData> }) => React.ReactNode;
  isLoading: boolean,
  isFetching: boolean
}

export function DataTable<TData, TValue>({
  columns,
  data,
  rowCount,
  pagination,
  onPaginationChange,
  renderSubComponent,
  isLoading,
  isFetching,
}: DataTableProps<TData, TValue>) {
  const [rowSelection, setRowSelection] = useState({})
  const [expanded, setExpanded] = useState({})

  const table = useReactTable({
    data: data ?? [],
    columns,
    pageCount: Math.ceil(rowCount / pagination.pageSize),
    state: { pagination, rowSelection, expanded },
    onPaginationChange,
    onRowSelectionChange: setRowSelection,
    onExpandedChange: setExpanded,
    manualPagination: true,
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getRowCanExpand: () => !!renderSubComponent,
  })
  const t = useTranslations("table");

  return (
    <div>
      <div className="overflow-hidden rounded-md border">
        <Table className={`w-full ${isLoading ? "table-fixed" : ""}`}>
          <TableHeader className="bg-slate-50/70 dark:bg-slate-900/50 border-b border-border/60">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody className={cn("transition-opacity duration-200", isFetching && "opacity-60 pointer-events-none")}>
            {isLoading ? (
              // 1. Initial Load State: Render Skeletons
              Array.from({ length: pagination.pageSize }).map((_, rowIndex) => (
                <TableRow key={`skeleton-${rowIndex}`} className="h-12">
                  {columns.map((_, colIndex) => (
                    <TableCell key={`cell-${colIndex}`}>
                      <Skeleton className="h-4 w-full bg-muted-foreground/10 animate-pulse" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : table.getRowModel().rows?.length ? (
              // 2. Main Data State
              table.getRowModel().rows.map((row) => (
                <React.Fragment key={row.id}>
                  <TableRow className={cn(
                        "h-[64px] border-b border-border/40 transition-colors duration-150 text-slate-900 dark:text-slate-100",
                        row.getIsSelected() && "bg-blue-50/40 dark:bg-blue-950/20 hover:bg-blue-50/60 dark:hover:bg-blue-950/30"
                      )} 
                  data-state={row.getIsSelected() && "selected"}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                  {row.getIsExpanded() && renderSubComponent && (
                    <TableRow className="bg-muted/30">
                      <TableCell colSpan={row.getVisibleCells().length}>
                        {renderSubComponent({ row })}
                      </TableCell>
                    </TableRow>
                  )}
                </React.Fragment>
              ))
            ) : isFetching ? (
              // 3. Middle Fetching State: Show temporary blank spacer rows instead of "No Results" to keep the layout from jumping
              Array.from({ length: pagination.pageSize }).map((_, rowIndex) => (
                <TableRow key={`fetching-spacer-${rowIndex}`} className="h-[64px] border-none opacity-0">
                  <TableCell colSpan={columns.length} />
                </TableRow>
              ))
            ) : (
              // 4. True Empty State: Only rendered when fetching has completely stopped and data remains empty
              <TableRow className="h-24">
                <TableCell colSpan={columns.length} className="h-24 text-center">
                   <p className="font-medium text-foreground">{t("noResults")}</p>
                   <p className="text-sm text-muted-foreground">{t("noResultsDesc")}</p>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <TablePagination table={table} rowCount={rowCount} />
    </div>
  )
}
