


// function Filter({ filter, setFilter }) {
//   return (
//     <div className="flex gap-3 my-6">

//       <button
//         onClick={() => setFilter("all")}
//         className={`px-5 py-2 rounded-full ${
//           filter === "all"
//             ? "bg-indigo-600 text-white"
//             : "bg-gray-200"
//         }`}
//       >
//         All
//       </button>

//       <button
//         onClick={() => setFilter("active")}
//         className={`px-5 py-2 rounded-full ${
//           filter === "active"
//             ? "bg-indigo-600 text-white"
//             : "bg-gray-200"
//         }`}
//       >
//         Active
//       </button>

//       <button
//         onClick={() => setFilter("completed")}
//         className={`px-5 py-2 rounded-full ${
//           filter === "completed"
//             ? "bg-indigo-600 text-white"
//             : "bg-gray-200"
//         }`}
//       >
//         Completed
//       </button>

//     </div>
//   );
// }

// export default Filter;


function Filter({
  filter,
  setFilter,
}) {
  return (
    <div className="flex flex-wrap gap-3 mb-8">

      <button
        onClick={() => setFilter("all")}
        className={`px-5 py-2 rounded-xl ${
          filter === "all"
            ? "bg-indigo-600 text-white"
            : "bg-gray-200"
        }`}
      >
        All
      </button>

      <button
        onClick={() => setFilter("active")}
        className={`px-5 py-2 rounded-xl ${
          filter === "active"
            ? "bg-green-600 text-white"
            : "bg-gray-200"
        }`}
      >
        Active
      </button>

      <button
        onClick={() => setFilter("completed")}
        className={`px-5 py-2 rounded-xl ${
          filter === "completed"
            ? "bg-red-600 text-white"
            : "bg-gray-200"
        }`}
      >
        Completed
      </button>

    </div>
  );
}

export default Filter;