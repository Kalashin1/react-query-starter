import type { Todo } from "./types";

export const getTodos = async () => {
  const res = await fetch(
    "http://localhost:3000/todos"
  );

  return await res.json() as Todo[]
};

export const createTodos = async ({title, id}: Pick<Todo, "id"|"title">) => {
  const res = await fetch("http://localhost:3000/todos", {
    body: JSON.stringify({
      title,
      id,
      isActive: true
    }),
    method: "POST",
    headers: {"Content-Type": "application/json"}
  });

  if (res.ok)
    return await res.json()
  else 
    throw Error("Error creating todos");
}

export const deleteTodos = async (id: string) => {
  const res = await fetch(`http://localhost:3000/todos/${id}`, {
    method: "DELETE"
  })

  if (res.ok) return res.json()
}

export const updateStatus = async (id: string) =>{
  const res = await fetch(`http://localhost:3000/todos/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ isActive: false }),
    headers: {'Content-Type': 'application/json'}
  })

  if (res.ok) return await res.json()
}
