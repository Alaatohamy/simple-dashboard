import { Employee, Product } from "@/types";

const API_URL = "http://localhost:4000";
export interface FilterParams {
  search?: string;
  status?: string;
}

export interface PaginatedResult<T> {
  data: T[];
  totalCount: number;
}

export async function getEmployees(
  page: number, 
  limit: number, 
  filters?: FilterParams
): Promise<PaginatedResult<Employee>> {
  const params = new URLSearchParams({
    _page: String(page),
    _limit: String(limit),
  });

  // Use json-server case-insensitive partial match for name
  if (filters?.search) params.append("name_like", filters.search);
  if (filters?.status && filters.status !== "all") params.append("status", filters.status);

  const response = await fetch(`${API_URL}/employees?${params.toString()}`, { cache: "no-store" });
  if (!response.ok) throw new Error("Failed to fetch employees");

  return {
    data: await response.json(),
    totalCount: Number(response.headers.get("X-Total-Count") || 0),
  };
}

export async function getProducts(
  page: number, 
  limit: number, 
  filters?: FilterParams
): Promise<PaginatedResult<Product>> {
  const params = new URLSearchParams({
    _page: String(page),
    _limit: String(limit),
  });

  if (filters?.search) params.append("name_like", filters.search);
  if (filters?.status && filters.status !== "all") params.append("status", filters.status);

  const response = await fetch(`${API_URL}/products?${params.toString()}`, { cache: "no-store" });
  if (!response.ok) throw new Error("Failed to fetch products");

  return {
    data: await response.json(),
    totalCount: Number(response.headers.get("X-Total-Count") || 0),
  };
}
