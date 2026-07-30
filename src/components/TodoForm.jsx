


// import { useState } from "react";
// import { FaPlus } from "react-icons/fa";

// function TodoForm({ addTodo, search, setSearch }) {
//   const [task, setTask] = useState("");
//   const [priority, setPriority] = useState("Medium");
//   const [date, setDate] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!task.trim()) return;

//     addTodo(task, priority, date);

//     setTask("");
//     setPriority("Medium");
//     setDate("");
//   };

//   return (
//     <>
//       <form
//         onSubmit={handleSubmit}
//         className="grid md:grid-cols-4 gap-4 mb-5"
//       >
//         <input
//           type="text"
//           placeholder="✨ Enter Task..."
//           value={task}
//           onChange={(e) => setTask(e.target.value)}
//           className="border rounded-xl p-3"
//         />

//         <select
//           value={priority}
//           onChange={(e) => setPriority(e.target.value)}
//           className="border rounded-xl p-3"
//         >
//           <option>High</option>
//           <option>Medium</option>
//           <option>Low</option>
//         </select>

//         <input
//           type="date"
//           value={date}
//           onChange={(e) => setDate(e.target.value)}
//           className="border rounded-xl p-3"
//         />

//         <button
//           className="bg-indigo-600 text-white rounded-xl flex items-center justify-center gap-2"
//         >
//           <FaPlus />
//           Add
//         </button>
//       </form>

//       <input
//         type="text"
//         placeholder="🔍 Search..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         className="w-full border rounded-xl p-3"
//       />
//     </>
//   );
// }

// export default TodoForm;


import { useState } from "react";
import { FaPlus } from "react-icons/fa";

function TodoForm({ addTodo, search, setSearch }) {
  const [task, setTask] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("Personal");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!task.trim()) return;

    addTodo(task, priority, date, category);

    setTask("");
    setPriority("Medium");
    setDate("");
    setCategory("Personal");
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="grid lg:grid-cols-5 md:grid-cols-2 grid-cols-1 gap-4 mb-6"
      >
        {/* Task */}
        <input
          type="text"
          placeholder="✨ Enter Task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="border-2 border-gray-300 rounded-xl p-3 focus:outline-none focus:border-indigo-500"
        />

        {/* Priority */}
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="border-2 border-gray-300 rounded-xl p-3 focus:outline-none focus:border-indigo-500"
        >
          <option value="High">🔴 High</option>
          <option value="Medium">🟡 Medium</option>
          <option value="Low">🟢 Low</option>
        </select>

        {/* Due Date */}
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border-2 border-gray-300 rounded-xl p-3 focus:outline-none focus:border-indigo-500"
        />

        {/* Category */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border-2 border-gray-300 rounded-xl p-3 focus:outline-none focus:border-indigo-500"
        >
          <option value="Personal">👤 Personal</option>
          <option value="Work">💼 Work</option>
          <option value="Study">📚 Study</option>
          <option value="Shopping">🛒 Shopping</option>
        </select>

        {/* Add Button */}
        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl flex items-center justify-center gap-2 p-3 transition duration-300"
        >
          <FaPlus />
          Add Task
        </button>
      </form>

      {/* Search */}
      <input
        type="text"
        placeholder="🔍 Search Tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border-2 border-gray-300 rounded-xl p-3 mb-6 focus:outline-none focus:border-indigo-500"
      />
    </>
  );
}

export default TodoForm;