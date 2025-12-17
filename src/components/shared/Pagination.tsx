// LOCAL PAGINATION

"use client";

import React from "react";
import { useTranslation } from "@/hooks/useTranslation";

interface PaginationProps {
  currentPage: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  onItemsPerPageChange: (value: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalItems,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
}) => {
  const { t } = useTranslation();
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  if (totalPages === 0) return null;

  const pageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisible = 3;
    const last = 2;

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      for (let i = 1; i <= maxVisible; i++) pages.push(i);

      if (currentPage > maxVisible + 1) pages.push("...");

      if (currentPage > maxVisible && currentPage < totalPages - last + 1)
        pages.push(currentPage);

      if (currentPage < totalPages - last) pages.push("...");

      for (let i = totalPages - last + 1; i <= totalPages; i++) pages.push(i);
    }

    return pages;
  };

  const perPageOptions = [5, 10, 11, 15, 20, 50];

  return (
    <div className="mt-10 flex flex-col sm:flex-row justify-between items-center gap-6 w-full">
      {/* Showing + Dropdown */}
      <div className="flex items-center gap-2 text-white">
        {t("system", "pagination_showing")}
        <select
          value={itemsPerPage}
          onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
          className="bg-secondary text-white px-3 py-2 rounded-lg border border-border"
        >
          {perPageOptions.map((num) => (
            <option key={num} value={num}>
              {num}
            </option>
          ))}
        </select>
        {" "}
        {t("system", "pagination_out_of")} {totalItems.toLocaleString()}
      </div>

      {/* Page Navigation */}
      <div className="flex items-center gap-2">
        {/* Previous */}
        <button
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="px-4 py-2 rounded-lg bg-secondary text-white disabled:opacity-40"
        >
          {t("system", "pagination_previous")}
        </button>

        {/* Page numbers */}
        {pageNumbers().map((num, i) =>
          num === "..." ? (
            <span key={i} className="px-3 py-2 text-gray-400">
              ...
            </span>
          ) : (
            <button
              key={i}
              onClick={() => onPageChange(num as number)}
              className={`px-4 py-2 rounded-lg ${
                currentPage === num
                  ? "bg-gold text-black font-semibold"
                  : "bg-secondary text-white"
              }`}
            >
              {num}
            </button>
          )
        )}

        {/* Next */}
        <button
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className="px-4 py-2 rounded-lg bg-secondary text-white disabled:opacity-40"
        >
          {t("system", "pagination_next")}
        </button>
      </div>
    </div>
  );
};

export default Pagination;
