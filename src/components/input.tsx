import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRef, type FormEvent } from "react";
import { createTodos } from "../helper";

const Input = () => {
  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationFn: createTodos,
    onSuccess: () => {
      alert("Todo added successfully!")
      formRef.current!.todo.value = ''
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });
  const formRef = useRef<HTMLFormElement | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const {
      todo: { value: todo },
    } = formRef.current!;
    mutate(
      { title: todo, id: new Date().getTime().toString() },
      {
        onError: (error) => {
          alert("Erro creating todos");
          console.log(error);
        },
      }
    );
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="flex flex-col md:flex-row gap-3 mb-8"
    >
      <input
        type="text"
        placeholder="Enter a new task..."
        name="todo"
        className="flex-grow px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 text-lg"
      />
      <button className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-6 rounded-lg transition duration-200 md:ml-2">
        {isPending ? <i className="fas fa-spinner fa-spin" /> : <i className="fas fa-plus" />}
      </button>
    </form>
  );
};

export default Input;
