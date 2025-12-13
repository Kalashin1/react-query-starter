import type { FC } from "react";
export type Filter = "all" | "active" | "completed";

const FilterButtons: FC<{
  filter: Filter;
  setFilter: (f: Filter) => void;
}> = ({ filter, setFilter }) => {
  const btnClass = (active: boolean) =>
    active
      ? "bg-blue-500 text-white px-5 py-2 rounded-lg font-medium transition duration-200"
      : "bg-gray-100 hover:bg-gray-200 text-gray-700 px-5 py-2 rounded-lg font-medium transition duration-200";
  return (
    <div className="flex flex-wrap justify-center gap-3 mb-6">
      <button
        onClick={() => setFilter("all")}
        className={btnClass(filter === "all")}
      >
        All Tasks
      </button>
      <button
        onClick={() => setFilter("active")}
        className={btnClass(filter === "active")}
      >
        Active
      </button>
      <button
        onClick={() => setFilter("completed")}
        className={btnClass(filter === "completed")}
      >
        Completed
      </button>
    </div>
  );
};

export default FilterButtons;
