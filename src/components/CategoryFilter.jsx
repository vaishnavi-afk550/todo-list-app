// function CategoryFilter({
//   category,
//   setCategory,
// }) {
//   return (
//     <select
//       value={category}
//       onChange={(e) =>
//         setCategory(e.target.value)
//       }
//       className="border rounded-xl px-4 py-3 mb-6 w-full"
//     >
//       <option value="All">
//         All Categories
//       </option>

//       <option value="Work">
//         Work
//       </option>

//       <option value="Study">
//         Study
//       </option>

//       <option value="Personal">
//         Personal
//       </option>

//       <option value="Shopping">
//         Shopping
//       </option>
//     </select>
//   );
// }

// export default CategoryFilter;


function CategoryFilter({
  category,
  setCategory,
}) {
  return (
    <div className="mb-6">

      <select
        value={category}
        onChange={(e) =>
          setCategory(e.target.value)
        }
        className="w-full border-2 border-gray-300 rounded-xl p-3 focus:outline-none focus:border-indigo-500"
      >
        <option value="All">
          📂 All Categories
        </option>

        <option value="Personal">
          👤 Personal
        </option>

        <option value="Work">
          💼 Work
        </option>

        <option value="Study">
          📚 Study
        </option>

        <option value="Shopping">
          🛒 Shopping
        </option>

      </select>

    </div>
  );
}

export default CategoryFilter;