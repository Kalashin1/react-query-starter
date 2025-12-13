import { useState } from "react";
import FilterButtons from "./components/filter-buttons";
import Header from "./components/header";
import Input from "./components/input";
import TodoList from "./components/todo-list";

import { QueryClientProvider, QueryClient } from "@tanstack/react-query";

function App() {
  const queryClient = new QueryClient();
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mt-6">
        <QueryClientProvider client={queryClient}>
          <Header />
          <Input />
          <FilterButtons filter={filter} setFilter={setFilter} />
          <TodoList filter={filter} />
        </QueryClientProvider>
      </div>
    </div>
  );
}

export default App;
