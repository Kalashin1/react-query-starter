const FilterButtons = () => {
  return (
    <div className="flex flex-wrap justify-center gap-3 mb-6">
      <button className="bg-blue-500 text-white px-5 py-2 rounded-lg font-medium transition duration-200">
        All Tasks
      </button>
      <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-5 py-2 rounded-lg font-medium transition duration-200">
        Active
      </button>
      <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-5 py-2 rounded-lg font-medium transition duration-200">
        Completed
      </button>
    </div>
  );
};

export default FilterButtons;
