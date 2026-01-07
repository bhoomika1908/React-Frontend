// src/components/TaskFilters.jsx
import React from "react";

function FilterButton({ label, active, onClick }) {
  return (
    <button
      className={`filter-btn ${active ? "active" : ""}`}
      onClick={() => onClick(label)}
    >
      {label}
    </button>
  );
}

export default function TaskFilters({ setFilter, active = "All" }) {
  const options = ["All", "Work", "Personal", "Study"];

  return (
    <div className="task-filters">
      <div className="filters-row">
        {options.map((o) => (
          <FilterButton
            key={o}
            label={o}
            active={active === o}
            onClick={setFilter}
          />
        ))}
      </div>
    </div>
  );
}
