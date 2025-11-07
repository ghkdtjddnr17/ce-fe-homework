"use client";
import React from "react";

type PaginationProps = {
    totalPages: number;
    currentPage: number;
    onPageChange: (page: number) => void;
};

const Pagination: React.FC<PaginationProps> = ({
    totalPages,
    currentPage,
    onPageChange,
}) => {
    if (totalPages <= 1) return null;

    const getPageNumbers = () => {
        const pages: (number | string)[] = [];
        const maxVisible = 7;

        if (totalPages <= maxVisible) {
            for (let i = 1; i <= totalPages; i++) pages.push(i);
        } else {
            const showLeftEllipsis = currentPage > 4;
            const showRightEllipsis = currentPage < totalPages - 3;

            if (!showLeftEllipsis && showRightEllipsis) {
                pages.push(1, 2, 3, 4, 5, "...", totalPages);
            } else if (showLeftEllipsis && !showRightEllipsis) {
                pages.push(1, "...", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
            } else {
                pages.push(
                    1,
                    "...",
                    currentPage - 1,
                    currentPage,
                    currentPage + 1,
                    "...",
                    totalPages
                );
            }
        }

        return pages;
    };

    const handlePageClick = (page: number | string) => {
        if (typeof page !== "number" || page === currentPage) return;
        onPageChange(page);
    };

    const handlePrev = () => {
        if (currentPage > 1) onPageChange(currentPage - 1);
    };

    const handleNext = () => {
        if (currentPage < totalPages) onPageChange(currentPage + 1);
    };

    const pages = getPageNumbers();

    return (
        <div className="flex justify-center mt-6">
            <ul className="flex items-center border border-gray-300 divide-x rounded-md overflow-hidden">
                <li>
                    <button
                        onClick={handlePrev}
                        disabled={currentPage === 1}
                        className={`w-10 h-10 text-gray-600 hover:bg-gray-100 disabled:opacity-40`}
                    >
                        &lt;
                    </button>
                </li>
                {pages.map((p, i) => (
                    <li key={i}>
                        {p === "..." ? (
                            <span className="w-10 h-10 flex items-center justify-center text-gray-400">
                                ...
                            </span>
                        ) : (
                            <button
                                onClick={() => handlePageClick(p)}
                                className={`w-10 h-10 flex items-center justify-center ${currentPage === p
                                        ? "bg-[#FEE500] font-semibold text-[#191919]"
                                        : "hover:bg-gray-100 text-gray-700"
                                    }`}
                            >
                                {p}
                            </button>
                        )}
                    </li>
                ))}
                <li>
                    <button
                        onClick={handleNext}
                        disabled={currentPage === totalPages}
                        className={`w-10 h-10 text-gray-600 hover:bg-gray-100 disabled:opacity-40`}
                    >
                        &gt;
                    </button>
                </li>
            </ul>
        </div>
    );
};

export default Pagination;
