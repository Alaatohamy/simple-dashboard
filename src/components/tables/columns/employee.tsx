"use client"

import { ColumnDef } from "@tanstack/react-table"
import { z } from "zod"
import { TableActionsMenu } from "@/components/tables/actions-menu";
import { Checkbox } from "@/components/ui/checkbox"
import { Translator } from "@/types/index"
import { Badge } from "@/components/ui/badge";

// 1. Employee Zod Schema
export const employeeSchema = z.object({
  id: z.number(),
  name: z.string().min(1, "Name is required"),
  email: z.email("Invalid email address"),
  department: z.string(),
  role: z.string(),
  status: z.enum(["active", "inactive", "on_leave"]),
  salary: z.number().positive(),
  joinDate: z.string(),
  location: z.string(),
})

export type Employee = z.infer<typeof employeeSchema>

export const getEmployeeColumns = (
  t: Translator,
  tStatus: Translator,
  locale: string
): ColumnDef<Employee>[] => [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "name",
    header: t("name"),
  },
  {
    accessorKey: "email",
    header: t("email"),
  },
  {
    accessorKey: "department",
    header: t("department"),
  },
  {
    accessorKey: "role",
    header: t("role"),
  },
  {
    accessorKey: "status",
    header: t("status"),
    cell: ({ row }) => {
      const rawStatus = row.getValue("status") as Employee["status"];
      const map: Record<Employee["status"], "success" | "secondary" | "warning"> = {
        active: "success",
        inactive: "secondary",
        on_leave: "warning",
      };
      return <Badge variant={map[rawStatus]}>{tStatus(`${rawStatus}`)}</Badge>
    }
  },
  {
    accessorKey: "salary",
    header: t("salary"),
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("salary"))
      return new Intl.NumberFormat(locale, { style: "currency", currency: "USD" }).format(amount)
    },
  },
  {
    accessorKey: "location",
    header: t("location"),
  },
  {
    accessorKey: "joinDate",
    header: t("joinDate"),
    cell: ({ row }) => {
      const dateStr = row.getValue("joinDate") as string
      // Localizes date presentation format automatically
      return <span>{new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(new Date(dateStr))}</span>
    }
  },
  {
    id: "actions",
    cell: () => (
      <TableActionsMenu menuActions={["viewProfile", "editEmployee", "sendEmail", "deleteEmployee"]} />
    ),
  },
]
