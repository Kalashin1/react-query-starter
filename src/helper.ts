import type { Todo } from "./types";

export const getTodos = async () => {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?userId=1"
  );

  return await res.json() as Todo[]
};

export const createTodos = async (title: string) => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    body: JSON.stringify({
      title,
      body: 'Lorem ipsum dolor sit amet',
      userId: 1
    })
  });

  return await res.json()
}
