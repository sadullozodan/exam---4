import React, { useState } from 'react';
import {ScrollToTop} from "../../../../../ScrollTop/ScrollTop"
const Pagination = ({ totalPages = 4, onPageChange }) => {
  const [currentPage, setCurrentPage] = useState(1);

  const handlePageClick = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      if (onPageChange) onPageChange(page);
    }
  };
  return (
    <div className="flex items-center justify-center gap-2 mt-12 font-sans mb-20">
      <button
        onClick={() => handlePageClick(currentPage - 1)}
        disabled={currentPage === 1}
        className={`px-4 py-2 border flex items-center gap-2 transition-colors ${
          currentPage === 1 
          ? 'text-gray-300 border-gray-100 cursor-not-allowed' 
          : 'text-gray-600 border-gray-200 hover:border-[#f2a96b] hover:text-[#f2a96b]'
        }`}
      >
        <span>&lt;</span> Пред.
      </button>
      {[...Array(totalPages)].map((_, index) => {
        const pageNumber = index + 1;
        return (
          <button
            key={pageNumber}
            onClick={() => handlePageClick(pageNumber)}
            className={`w-10 h-10 border transition-all duration-300 ${
              currentPage === pageNumber
                ? 'border-[#f2a96b] text-[#f2a96b] font-medium'
                : 'border-gray-200 text-gray-600 hover:border-[#f2a96b] hover:text-[#f2a96b]'
            }`}
          >
            {pageNumber}
          </button>
        );
      })}
      <button
        onClick={() => handlePageClick(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`px-4 py-2 border flex items-center gap-2 transition-colors ${
          currentPage === totalPages 
          ? 'text-gray-300 border-gray-100 cursor-not-allowed' 
          : 'text-gray-600 border-gray-200 hover:border-[#f2a96b] hover:text-[#f2a96b]'
        }`}
      >
        След. <span>&gt;</span>
      </button>
      <ScrollToTop/>
    </div>
  );
};

export default Pagination;