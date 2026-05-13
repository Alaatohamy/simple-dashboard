"use client"
// expandable table

import { ColumnDef } from "@tanstack/react-table"
import { z } from "zod"
import { TableActionsMenu } from "@/components/tables/table-actions";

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

// 4. Define Columns
export const productColumns: ColumnDef<Product>[] = [
  {
    accessorKey: "name",
    header: "Product Name",
  },
  {
    accessorKey: "category",
    header: "Category",
  },
  {
    accessorKey: "status",
    header: "Availability",
    cell: ({ row }) => {
      const status = row.getValue("status") as string
      return <span className="capitalize">{status.replace("_", " ")}</span>
    },
  },
  {
    accessorKey: "price",
    header: "Price",
    cell: ({ row }) => {
      const price = parseFloat(row.getValue("price"))
      return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price)
    },
  },
  {
    accessorKey: "rating",
    header: "Rating",
  },
  {
    accessorKey: "variants",
    header: "Variants",
  },
  {
      id: "actions",
      cell: () => (
        <TableActionsMenu menuActions={["viewDetails", "editProduct", "deleteProduct", "markDiscontinued"]} />
      ),
    },
]
