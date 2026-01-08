"use client";

import { useState } from "react";

interface FilterOption {
  id: string;
  label: string;
}

interface SimpleFilterProps {
  options: FilterOption[];
  onFilterChange: (filterId: string) => void;
  defaultFilter?: string;
}

export function SimpleFilter({
  options,
  onFilterChange,
  defaultFilter = "todos",
}: SimpleFilterProps) {
  const [activeFilter, setActiveFilter] = useState(defaultFilter);

  const handleFilterClick = (filterId: string) => {
    setActiveFilter(filterId);
    onFilterChange(filterId);
  };

  return (
    <div className="flex flex-wrap gap-2 justify-center mb-12">
      {options.map((option) => (
        <button
          key={option.id}
          onClick={() => handleFilterClick(option.id)}
          className={`px-6 py-2.5 rounded-full font-medium transition-all ${
            activeFilter === option.id
              ? "bg-amber-600 text-white shadow-md"
              : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
