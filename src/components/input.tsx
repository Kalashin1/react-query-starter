const Input = () => {
  return (
    <div className="flex flex-col md:flex-row gap-3 mb-8">
      <input
        type="text"
        placeholder="Enter a new task..."
        className="flex-grow px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 text-lg"
      />
      <button className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-6 rounded-lg transition duration-200 md:ml-2">
        Add Task
      </button>
    </div>
  );
};

export default Input;
