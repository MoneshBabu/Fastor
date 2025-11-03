import React from "react";

export default function CategoryCard({ title, imageURL, onClick }) {
  return (
    <div
      className="menu-item-card shadow-sm hover:shadow-md transition rounded-xl overflow-hidden border border-gray-200/70 dark:border-gray-800/70 bg-white/60 dark:bg-gray-900/40 backdrop-blur"
    >
      <div className="aspect-[16/11] overflow-hidden bg-gray-100 dark:bg-gray-800">
        <img src={imageURL} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="p-3">
        <h3 className="font-semibold">{title}</h3>
        <button
          onClick={onClick}
          className="mt-2 inline-flex items-center gap-1 text-brand hover:text-brand-dark text-sm"
        >
          View All
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M4 8a.5.5 0 0 1 .5-.5h5.793L8.146 5.354a.5.5 0 1 1 .708-.708l3 3a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708-.708L10.293 8.5H4.5A.5.5 0 0 1 4 8z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
