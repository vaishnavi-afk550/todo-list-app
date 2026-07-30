import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import confetti from "canvas-confetti";

import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import Reminder from "./components/Reminder";
import TodoForm from "./components/TodoForm";
import CategoryFilter from "./components/CategoryFilter";
import Filter from "./components/Filter";
import TodoList from "./components/TodoList";
import ExportButton from "./components/ExportButton";
import ExportPDF from "./components/ExportPDF";
import ProgressChart from "./components/ProgressChart";
import Stats from "./components/Stats";
import Footer from "./components/Footer";

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [darkMode, setDarkMode] = useState(false);

  // Load Todos
  useEffect(() => {
    const savedTodos =
      JSON.parse(localStorage.getItem("todos")) || [];

    setTodos(savedTodos);
  }, []);

  // Save Todos
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Add Todo
  const addTodo = (
    text,
    priority,
    date,
    todoCategory = "Personal"
  ) => {
    if (!text.trim()) {
      toast.error("Please enter a task.");
      return;
    }

    const newTodo = {
      id: Date.now(),
      text,
      priority,
      date,
      category: todoCategory,
      completed: false,
    };

    setTodos((prev) => [newTodo, ...prev]);

    toast.success("Task Added Successfully 🎉");
  };

  // Complete Todo
  const toggleComplete = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed: !todo.completed,
            }
          : todo
      )
    );

    confetti({
      particleCount: 100,
      spread: 70,
      origin: {
        y: 0.6,
      },
    });

    toast.success("Task Completed 🎉");
  };

  // Delete Todo
  const deleteTodo = (id) => {
    setTodos((prev) =>
      prev.filter((todo) => todo.id !== id)
    );

    toast.error("Task Deleted");
  };

  // Edit Todo
  const editTodo = (id, newText) => {
    if (!newText.trim()) return;

    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              text: newText,
            }
          : todo
      )
    );

    toast.success("Task Updated");
  };

  // Filter + Search + Category
  const filteredTodos = todos.filter((todo) => {
    const matchSearch = todo.text
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" ||
      todo.category === category;

    if (filter === "active") {
      return (
        !todo.completed &&
        matchSearch &&
        matchCategory
      );
    }

    if (filter === "completed") {
      return (
        todo.completed &&
        matchSearch &&
        matchCategory
      );
    }

    return matchSearch && matchCategory;
  });

  return (
    <div
      className={
        darkMode
          ? "min-h-screen bg-gray-900 text-white transition-all duration-300"
          : "min-h-screen bg-slate-100 text-black transition-all duration-300"
      }
    >
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <main className="max-w-6xl mx-auto px-4 py-10">

        <div
          className={`rounded-3xl shadow-xl p-8 ${
            darkMode
              ? "bg-gray-800 text-white"
              : "bg-white text-black"
          }`}
        >

          <Dashboard todos={todos} />

          <Reminder todos={todos} />

          <TodoForm
            addTodo={addTodo}
            search={search}
            setSearch={setSearch}
          />

          <CategoryFilter
            category={category}
            setCategory={setCategory}
          />

          <Filter
            filter={filter}
            setFilter={setFilter}
          />

          <TodoList
            todos={filteredTodos}
            toggleComplete={toggleComplete}
            deleteTodo={deleteTodo}
            editTodo={editTodo}
          />

          <div className="flex flex-wrap justify-end gap-4 mt-8 mb-6">

            <ExportButton todos={todos} />

            <ExportPDF todos={todos} />

          </div>

          <ProgressChart todos={todos} />

          <Stats todos={todos} />

        </div>

      </main>

      <Footer />
    </div>
  );
}

export default App;