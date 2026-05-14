"use client"

import { ColumnDef } from "@tanstack/react-table"
import { z } from "zod"
import { TableActionsMenu } from "@/components/tables/actions-menu"
import { Button } from "@/components/ui/button"
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowDown01Icon, ArrowUp01Icon } from '@hugeicons/core-free-icons';
import { Badge } from "@/components/ui/badge"

const productVariantSchema = z.object({
  id: z.number(),
  sku: z.string(),
  color: z.string(),
  size: z.string(),
  stock: z.number().nonnegative(),
  price: z.number().positive(),
})

export const productSchema = z.object({
  id: z.number(),
  name: z.string().min(1, "Product name required"),
  category: z.string(),
  brand: z.string(),
  status: z.enum(["in_stock", "out_of_stock", "discontinued"]),
  price: z.number().positive(),
  rating: z.number().min(0).max(5),
  reviewCount: z.number().nonnegative(),
  createdAt: z.string(),
  description: z.string(),
  variants: z.array(productVariantSchema),
})

export type Product = z.infer<typeof productSchema>

type TableTranslations = (key: string) => string

export const getProductColumns = (
  t: TableTranslations, 
  locale: string
): ColumnDef<Product>[] => [
  {
    id: "expander",
    header: () => null,
    cell: ({ row }) => {
      return row.getCanExpand() ? (
        <Button
          variant="ghost"
          size="sm"
          onClick={row.getToggleExpandedHandler()}
          className="h-8 w-8 p-0"
        >
          {row.getIsExpanded() ? <HugeiconsIcon
            icon={ArrowDown01Icon}
            size={24}
            color="currentColor"
            strokeWidth={1.5}
          /> :<HugeiconsIcon
            icon={ArrowUp01Icon}
            size={24}
            color="currentColor"
            strokeWidth={1.5}
          />}
        </Button>
      ) : null
    },
  },
  {
    accessorKey: "name",
    header: t("name"),
  },
  {
    accessorKey: "category",
    header: t("category"),
  },
  {
    accessorKey: "status",
    header: t("status"),
    cell: ({ row }) => {
      const rawStatus = row.getValue("status") as Product["status"];
       const map: Record<Product["status"], "success" | "secondary" | "warning"> = {
        in_stock: "success",
        out_of_stock: "warning",
        discontinued: "secondary",
      };
      return <Badge variant={map[rawStatus]}>{t(`${rawStatus}`)}</Badge>
    }
  },
  {
    accessorKey: "price",
    header: t("price"),
    cell: ({ row }) => {
      const price = parseFloat(row.getValue("price"))
      return new Intl.NumberFormat(locale, { 
        style: "currency", 
        currency: "USD" 
      }).format(price)
    },
  },
  {
    accessorKey: "rating",
    header: t("rating"),
  },
  {
    accessorKey: "variants",
    header: t("variants"),
    cell: ({ row }) => {
      const variants = row.getValue("variants") as Product["variants"];
      return variants ? variants.length : 0;
    },
  },
  {
    id: "actions",
    cell: () => (
      <TableActionsMenu 
        menuActions={["viewDetails", "editProduct", "deleteProduct", "markDiscontinued"]} 
      />
    ),
  },
]
