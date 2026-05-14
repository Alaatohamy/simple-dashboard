// Generic Table Types

export interface ColumnDef<T> {
  key: keyof T | string;
  header: string;
  render?: (value: unknown, row: T) => React.ReactNode;
  filterType?: "text" | "select" | "date";
  filterOptions?: { label: string; value: string }[];
  width?: string;
  align?: "start" | "center" | "end";
}

export interface TableAction<T> {
  label: string;
  icon?: React.ReactNode;
  onClick: (row: T) => void;
  variant?: "default" | "destructive";
  disabled?: (row: T) => boolean;
}

export interface PaginationState {
  page: number;
  pageSize: number;
  total: number;
}

export interface FilterState {
  [key: string]: string;
}

export interface TableState<T> {
  data: T[];
  loading: boolean;
  error: string | null;
  pagination: PaginationState;
  search: string;
  filters: FilterState;
  selectedRows: Set<string | number>;
  expandedRows: Set<string | number>;
}

export interface FetchParams {
  page: number;
  pageSize: number;
  search: string;
  filters: FilterState;
}

export type DataFetcher<T> = (params: FetchParams) => Promise<{
  data: T[];
  total: number;
}>;

// Employee types (Page 1 - row selection)
export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  role: string;
  status: "active" | "inactive" | "on_leave";
  salary: number;
  joinDate: string;
  location: string;
  avatar?: string;
}

// Product types (Page 2 - expandable rows)
export interface ProductVariant {
  id: number;
  sku: string;
  color: string;
  size: string;
  stock: number;
  price: number;
}

export interface Product {
  id: number;
  name: string;
  category: string;
  brand: string;
  status: "in_stock" | "out_of_stock" | "discontinued";
  price: number;
  rating: number;
  reviewCount: number;
  createdAt: string;
  description: string;
  variants: ProductVariant[];
}

// Locale types
export type Locale = "en" | "ar";

export type Translator = (key: string) => string
