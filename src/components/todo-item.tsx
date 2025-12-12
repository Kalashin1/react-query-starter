const TodoItem = () => {
  return (
    <li className="task-item active bg-gray-50 rounded-lg p-4 flex items-center border-l-4 border-blue-500">
      <input type="checkbox" className="custom-checkbox mr-4" />
      <span className="flex-grow text-lg">Complete project proposal</span>
      <button className="bg-red-500 hover:bg-red-600 text-white text-sm px-4 py-2 rounded transition duration-200">
        Delete
      </button>
    </li>
  );
};

export default TodoItem;
