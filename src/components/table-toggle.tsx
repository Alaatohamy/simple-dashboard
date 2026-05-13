"use client";

import { useEffect, useState, useTransition } from "react";
import { useTranslations, useLocale } from "next-intl";
import { PaginationState } from "@tanstack/react-table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getEmployeeColumns } from "@/components/tables/columns/employee";
import { getProductColumns } from "@/components/tables/columns/products";
import { DataTable } from "@/components/tables/reusable-table";
import { DataTableToolbar } from "@/components/tables/toolbar";
import { getEmployees, getProducts } from "@/lib/api";
import { Employee, Product } from "@/types";
import { SubTable } from "@/components/tables/sub-table";
import { Row } from "@tanstack/react-table"

export function TableToggle() {
  const tNav = useTranslations("nav");
  const tProduct = useTranslations("products");
  const tEmployees = useTranslations("employees");
  const tStatus = useTranslations("status");

  const locale = useLocale();
  const dir = locale === "ar" ? "rtl" : "ltr";

  const productColumns = getProductColumns(tProduct, locale)
  const employeeColumns = getEmployeeColumns(tEmployees, tStatus, locale)

  const [activeTab, setActiveTab] = useState("selectable");

  // Filter States
  const [employeeFilters, setEmployeeFilters] = useState({ search: "", status: "all" });
  const [productFilters, setProductFilters] = useState({ search: "", status: "all" });

  // Pagination States
  const [employeePagination, setEmployeePagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 10 });
  const [productPagination, setProductPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 10 });

  // Data States
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [employeeCount, setEmployeeCount] = useState(0);
  const [products, setProducts] = useState<Product[]>([]);
  const [productCount, setProductCount] = useState(0);

  const [isPending, startTransition] = useTransition();
  const [isInitialLoading, setIsInitialLoading] = useState(true);

  // Status mapping profiles
  const employeeStatusOptions = [
    { label: "active", value: "active" },
    { label: "inactive", value: "inactive" },
    { label: "on_leave", value: "on_leave" },
  ];

  const productStatusOptions = [
    { label: "in_stock", value: "in_stock" },
    { label: "out_of_stock", value: "out_of_stock" },
    { label: "discontinued", value: "discontinued" },
  ];

  useEffect(() => {
    async function loadData() {
      try {
        if (activeTab === "selectable") {
          const res = await getEmployees(employeePagination.pageIndex + 1, employeePagination.pageSize, employeeFilters);
          startTransition(() => {
            setEmployees(res.data );
            setEmployeeCount(res.totalCount);
          });
        } else {
          const res = await getProducts(productPagination.pageIndex + 1, productPagination.pageSize, productFilters);
          startTransition(() => {
            setProducts(res.data);
            setProductCount(res.totalCount);
          });
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsInitialLoading(false);
      }
    }
    loadData();
  }, [
    activeTab, 
    employeePagination.pageIndex, 
    employeePagination.pageSize, 
    productPagination.pageIndex, 
    productPagination.pageSize,
    employeeFilters,
    productFilters
  ]);

  return (
    <div className="mx-auto flex w-full flex-1 flex-col gap-6 p-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <p className="text-muted-foreground">{tNav("subtitle")}</p>
      </header>

      <Tabs value={activeTab} onValueChange={setActiveTab} dir={dir}>
        <TabsList dir={dir}>
          <TabsTrigger value="selectable"> {tNav("selectableTab")}</TabsTrigger>
          <TabsTrigger value="expandable"> {tNav("expandableTab")}</TabsTrigger>
        </TabsList>
        
        <TabsContent dir={dir} value="selectable">
          <DataTableToolbar 
            statusOptions={employeeStatusOptions}
            onFilterChange={(f) => {
              setEmployeeFilters(f);
              setEmployeePagination(prev => ({ ...prev, pageIndex: 0 })); // Reset page index on search
            }}
          />
            <DataTable 
              columns={employeeColumns} 
              data={employees} 
              rowCount={employeeCount}
              pagination={employeePagination}
              onPaginationChange={setEmployeePagination}
              isLoading={isInitialLoading}
              isFetching={isPending}
            />
        </TabsContent>
        
        <TabsContent dir={dir} value="expandable">
          <DataTableToolbar 
            statusOptions={productStatusOptions}
            onFilterChange={(f) => {
              setProductFilters(f);
              setProductPagination(prev => ({ ...prev, pageIndex: 0 })); // Reset page index on search
            }}
          />
            <DataTable 
              columns={productColumns} 
              data={products} 
              rowCount={productCount}
              pagination={productPagination}
              onPaginationChange={setProductPagination}
              isLoading={isInitialLoading}
              isFetching={isPending}
              renderSubComponent={({ row }: { row: Row<Product> }) => <SubTable product={row.original} />}
            />
        </TabsContent>
      </Tabs>
    </div>
  );
}
