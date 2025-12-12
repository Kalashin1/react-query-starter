import FilterButtons from "./components/filter-buttons";
import Header from "./components/header";
import Input from "./components/input";
import TodoList from "./components/todo-list";

import { QueryClientProvider, QueryClient } from "@tanstack/react-query";

function App() {
  const queryClient = new QueryClient();
  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mt-6">
        <QueryClientProvider client={queryClient}>
          <Header />
          <Input />
          <FilterButtons />
          <TodoList />
        </QueryClientProvider>
      </div>
    </div>
  );
}

export default App;
