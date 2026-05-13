"use client";

import { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { PaginationState } from "@tanstack/react-table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { employeeColumns } from "@/components/tables/columns/employee";
import { productColumns } from "@/components/tables/columns/products";
import { DataTable } from "@/components/tables/data-table";
import { getEmployees, getProducts } from "@/lib/api";
import { Employee, Product } from "@/types";


export function TableToggle() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const dir = locale === "ar" ? "rtl" : "ltr";

  const [activeTab, setActiveTab] = useState("selectable");

  // Pagination states
  const [employeePagination, setEmployeePagination] = useState<PaginationState>({
    pageIndex: 0, // TanStack uses 0-based index
    pageSize: 10,
  });
  const [productPagination, setProductPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  // Table data states
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [employeeCount, setEmployeeCount] = useState(0);
  
  const [products, setProducts] = useState<Product[]>([]);
  const [productCount, setProductCount] = useState(0);

  const [loading, setLoading] = useState(true);

    // Fetch only the data for the active view to conserve bandwidth
    // inside your parent component's useEffect loop
    useEffect(() => {
      async function loadData() {
        try {
          setLoading(true);
          if (activeTab === "selectable") {
            const res = await getEmployees(employeePagination.pageIndex + 1, employeePagination.pageSize);
            
            // Match the structural return layout from api.ts
            setEmployees(res.data); 
            setEmployeeCount(res.totalCount);
          } else {
            const res = await getProducts(productPagination.pageIndex + 1, productPagination.pageSize);
            
            setProducts(res.data);
            setProductCount(res.totalCount);
          }
        } catch (err) {
          console.error(err);
          setEmployees([]);
          setProducts([]);
        } finally {
          setLoading(false);
        }
      }

      loadData();
    }, [activeTab, employeePagination.pageIndex, employeePagination.pageSize, productPagination.pageIndex, productPagination.pageSize]);


  return (
   <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 p-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <p className="text-muted-foreground">{t("subtitle")}</p>
      </header>

      <Tabs defaultValue="selectable" value={activeTab} onValueChange={setActiveTab} dir={dir}>
        <TabsList dir={dir}>
          <TabsTrigger value="selectable"> {t("selectableTab")}</TabsTrigger>
          <TabsTrigger value="expandable"> {t("expandableTab")}</TabsTrigger>
        </TabsList>
        
        <TabsContent dir={dir} value="selectable">
          {loading && activeTab === "selectable" ? (
            <div className="py-4 text-center">Loading Employees...</div>
          ) : (
            <DataTable 
              columns={employeeColumns} 
              data={employees} 
              rowCount={employeeCount}
              pagination={employeePagination}
              onPaginationChange={setEmployeePagination}
            />
          )}
        </TabsContent>
        
        <TabsContent dir={dir} value="expandable">
          {loading && activeTab === "expandable" ? (
            <div className="py-4 text-center">Loading Products...</div>
          ) : (
            <DataTable 
              columns={productColumns} 
              data={products} 
              rowCount={productCount}
              pagination={productPagination}
              onPaginationChange={setProductPagination}
            />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
