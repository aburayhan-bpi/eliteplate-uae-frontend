// LOCAL PAGINATION

import { useState } from "react";

export const usePagination = <T>(
  data: T[] = [],
  initialPerPage: number = 11
) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(initialPerPage);

  const totalItems = data.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const paginatedData = data.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Handle per-page change
  const updateItemsPerPage = (value: number) => {
    setItemsPerPage(value);
    setCurrentPage(1); // Reset to page 1
  };

  return {
    currentPage,
    setCurrentPage,
    itemsPerPage,
    setItemsPerPage: updateItemsPerPage,
    paginatedData,
    totalItems,
    totalPages,
  };
};
