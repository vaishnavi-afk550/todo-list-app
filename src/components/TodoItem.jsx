

// import { FaCheckCircle, FaTrash, FaEdit } from "react-icons/fa";

// function TodoItem({
//   todo,
//   toggleComplete,
//   deleteTodo,
//   editTodo,
// }) {
//   return (
//     <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 p-5 mb-4">

//       <div className="flex justify-between items-center">

//         <div>

//           <div className="flex items-center gap-3">

//             <button onClick={() => toggleComplete(todo.id)}>
//               <FaCheckCircle
//                 className={`text-2xl ${
//                   todo.completed
//                     ? "text-green-500"
//                     : "text-gray-300"
//                 }`}
//               />
//             </button>

//             <h2
//               className={`text-lg font-semibold ${
//                 todo.completed
//                   ? "line-through text-gray-400"
//                   : "text-gray-800"
//               }`}
//             >
//               {todo.text}
//             </h2>

//           </div>

//           <div className="mt-3 flex gap-3">

//             <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
//               {todo.priority || "Medium"}
//             </span>

//             <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
//               {todo.date || "No Date"}
//             </span>

//           </div>

//         </div>

//         <div className="flex gap-4 text-xl">

//           <button
//             onClick={() => {
//               const value = prompt("Edit Task", todo.text);

//               if (value && value.trim()) {
//                 editTodo(todo.id, value);
//               }
//             }}
//             className="text-blue-500 hover:text-blue-700"
//           >
//             <FaEdit />
//           </button>

//           <button
//             onClick={() => deleteTodo(todo.id)}
//             className="text-red-500 hover:text-red-700"
//           >
//             <FaTrash />
//           </button>

//         </div>

//       </div>

//     </div>
//   );
// }

// export default TodoItem;


// import { FaCheckCircle, FaTrash, FaEdit } from "react-icons/fa";

// function TodoItem({
//   todo,
//   toggleComplete,
//   deleteTodo,
//   editTodo,
// }) {
//   return (
//     <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 p-5 mb-4">

//       <div className="flex justify-between items-center">

//         {/* Left Side */}
//         <div>

//           <div className="flex items-center gap-3">

//             <button onClick={() => toggleComplete(todo.id)}>
//               <FaCheckCircle
//                 className={`text-2xl ${
//                   todo.completed
//                     ? "text-green-500"
//                     : "text-gray-300"
//                 }`}
//               />
//             </button>

//             <h2
//               className={`text-lg font-semibold ${
//                 todo.completed
//                   ? "line-through text-gray-400"
//                   : "text-gray-800"
//               }`}
//             >
//               {todo.text}
//             </h2>

//           </div>

//           <div className="mt-3 flex gap-3">

//             <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
//               {todo.priority || "Medium"}
//             </span>

//             <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
//               {todo.date || "No Date"}
//             </span>

//           </div>

//         </div>

//         {/* Right Side */}
//         <div className="flex gap-4 text-xl">

//           <button
//             onClick={() => {
//               const value = prompt("Edit Task", todo.text);

//               if (value && value.trim() && editTodo) {
//                 editTodo(todo.id, value);
//               }
//             }}
//             className="text-blue-500 hover:text-blue-700 transition"
//           >
//             <FaEdit />
//           </button>

//           <button
//             onClick={() => deleteTodo(todo.id)}
//             className="text-red-500 hover:text-red-700 transition"
//           >
//             <FaTrash />
//           </button>

//         </div>

//       </div>

//     </div>
//   );
// }

// export default TodoItem;


import { motion } from "framer-motion";
import {
  FaCheckCircle,
  FaTrash,
  FaEdit,
} from "react-icons/fa";

function TodoItem({
  todo,
  toggleComplete,
  deleteTodo,
  editTodo,
}) {

  const priorityColor = {
    High: "bg-red-100 text-red-700",
    Medium: "bg-yellow-100 text-yellow-700",
    Low: "bg-green-100 text-green-700",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{
        scale: 1.02,
      }}
      transition={{
        duration: 0.3,
      }}
      className="
      bg-white/80
      backdrop-blur-md
      rounded-3xl
      shadow-lg
      hover:shadow-2xl
      transition-all
      duration-300
      p-6
      "
    >
      <div className="flex justify-between items-start">

        {/* Left */}

        <div className="flex-1">

          <div className="flex items-center gap-3">

            <button
              onClick={() =>
                toggleComplete(todo.id)
              }
            >
              <FaCheckCircle
                className={`text-2xl ${
                  todo.completed
                    ? "text-green-500"
                    : "text-gray-300"
                }`}
              />
            </button>

            <h2
              className={`text-xl font-bold ${
                todo.completed
                  ? "line-through text-gray-400"
                  : "text-gray-800"
              }`}
            >
              {todo.text}
            </h2>

          </div>

          <div className="flex flex-wrap gap-3 mt-5">

            <span
              className={`px-3 py-1 rounded-full text-sm font-semibold ${
                priorityColor[
                  todo.priority
                ] ||
                priorityColor["Medium"]
              }`}
            >
              🔥 {todo.priority}
            </span>

            <span
              className="
              bg-blue-100
              text-blue-700
              px-3
              py-1
              rounded-full
              text-sm
              "
            >
              📅 {todo.date || "No Date"}
            </span>

            <span
              className="
              bg-purple-100
              text-purple-700
              px-3
              py-1
              rounded-full
              text-sm
              "
            >
              📂 {todo.category || "Personal"}
            </span>

          </div>

        </div>

        {/* Right */}

        <div className="flex gap-4 text-xl ml-5">

          <button
            onClick={() => {
              const value = prompt(
                "Edit Task",
                todo.text
              );

              if (
                value &&
                value.trim()
              ) {
                editTodo(
                  todo.id,
                  value
                );
              }
            }}
            className="
            text-blue-500
            hover:text-blue-700
            transition
            "
          >
            <FaEdit />
          </button>

          <button
            onClick={() =>
              deleteTodo(todo.id)
            }
            className="
            text-red-500
            hover:text-red-700
            transition
            "
          >
            <FaTrash />
          </button>

        </div>

      </div>
    </motion.div>
  );
}

export default TodoItem;