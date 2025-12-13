import type { FC } from "react";
import type { Todo } from "../types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTodos, updateStatus } from "../helper";

const TodoItem: FC<Todo> = (todo) => {
  const queryClient = useQueryClient();
  const { mutate } = useMutation({
    mutationFn: updateStatus,
    onSuccess: () => {
      alert("Status updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const { mutate: removeTodo } = useMutation({
    mutationFn: deleteTodos,
    onSuccess: () => {
      alert("todos deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  return (
    <li className="task-item active bg-gray-50 rounded-lg p-4 flex items-center border-l-4 border-blue-500">
      <input
        onChange={(e) => {
          if (e.target.checked) 
            mutate(todo.id);
          else e.preventDefault()
        }}
        type="checkbox"
        checked={!todo.isActive}
        className="custom-checkbox mr-4"
      />
      <span className={`flex-grow text-lg ${!todo.isActive ? 'line-through':''}`}>{todo.title}</span>
      <button
        onClick={() => removeTodo(todo.id)}
        className="bg-red-500 hover:bg-red-600 text-white text-sm px-4 py-2 rounded transition duration-200"
      >
        <i className="fas fa-trash"/>
      </button>
    </li>
  );
};

export default TodoItem;
