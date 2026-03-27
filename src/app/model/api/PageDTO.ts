export interface PageDTO<T> {
  results: T[];
  totalElements: number;
  currentPage: number;
  pageSize: number;
  hasNextPage: boolean;
}