import TodoItem from "./todo-item";
import { getTodos } from "../helper";
import { useQuery } from "@tanstack/react-query";
import type { Todo } from "../types";

const TodoList = () => {
  const { data: todos } = useQuery<Todo[]>({
    queryKey: ["todos"],
    queryFn: getTodos,
  });

  return (
    <ul className="space-y-3 mb-8">
      {todos?.map((todo, index) => (
        <TodoItem key={index} {...todo} />
      ))}
    </ul>
  );
};

export default TodoList;
