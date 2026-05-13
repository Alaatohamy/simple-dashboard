"use client"

import { ColumnDef } from "@tanstack/react-table"
import { z } from "zod"
import { TableActionsMenu } from "@/components/tables/table-actions";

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

// 3. Define Columns
export const employeeColumns: ColumnDef<Employee>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "department",
    header: "Department",
  },
  {
    accessorKey: "role",
    header: "Role",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string
      // Example of applying distinct formatting per value
      return <span className="capitalize">{status.replace("_", " ")}</span>
    },
  },
  {
    accessorKey: "salary",
    header: "Salary",
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("salary"))
      return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount)
    },
  },
  {
    accessorKey: "location",
    header: "Location",
  },
  {
    accessorKey: "joinDate",
    header: "Join Date",
  },
  {
    id: "actions",
    cell: () => (
      <TableActionsMenu menuActions={["viewProfile", "editEmployee", "sendEmail", "deleteEmployee"]} />
    ),
  },
]
