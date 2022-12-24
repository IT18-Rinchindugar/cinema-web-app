export type PaginationType = {
  page?: number;
  perPage?: number;
  sort?: string[];
};

export type PaginationProps = {
  totalPage: number;
  perPage?: number;
  activePage: number;
  setActivePage: (index: number) => void;
};
