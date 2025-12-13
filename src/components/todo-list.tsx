import TodoItem from "./todo-item";
import { getTodos } from "../helper";
import { useQuery } from "@tanstack/react-query";
import type { Todo } from "../types";
import type { FC } from "react";
import type { Filter } from "./filter-buttons";

const TodoList: FC<{filter:Filter}> = ({filter}) => {
  const { data: todos } = useQuery<Todo[]>({
    queryKey: ["todos"],
    queryFn: getTodos,
    select: (todos) => {
      return todos.filter((todo) => {
        if (filter === 'all') return true
        if (filter === "active") return todo.isActive === true
        return todo.isActive === false;
      })
    }
  });

  console.log("todos", todos)

  return (
    <ul className="space-y-3 mb-8">
      {todos?.map((todo, index) => (
        <TodoItem key={index} {...todo} />
      ))}
    </ul>
  );
};

export default TodoList;
