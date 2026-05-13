const API_URL = "http://localhost:4000";

export interface PaginatedResult<T> {
  data: T[];
  totalCount: number;
}

export async function getEmployees(page: number, limit: number): Promise<PaginatedResult<any>> {
  // Use _page and _limit for v0.17.4
  const response = await fetch(`${API_URL}/employees?_page=${page}&_limit=${limit}`, {
    cache: "no-store",
  });

  if (!response.ok) throw new Error("Failed to fetch employees");

  // Read total rows from headers; fallback to 0 if header is missing
  const totalCount = Number(response.headers.get("X-Total-Count") || 0);
  const data = await response.json(); // Plain Array [...]

  return { data, totalCount };
}

export async function getProducts(page: number, limit: number): Promise<PaginatedResult<any>> {
  const response = await fetch(`${API_URL}/products?_page=${page}&_limit=${limit}`, {
    cache: "no-store",
  });

  if (!response.ok) throw new Error("Failed to fetch products");

  const totalCount = Number(response.headers.get("X-Total-Count") || 0);
  const data = await response.json();

  return { data, totalCount };
}
