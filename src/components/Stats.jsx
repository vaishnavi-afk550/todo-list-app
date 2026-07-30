// function Stats({ todos }) {
//   const total = todos.length;

//   const completed = todos.filter(
//     (todo) => todo.completed
//   ).length;

//   const remaining = total - completed;

//   const progress =
//     total === 0 ? 0 : (completed / total) * 100;

//   return (
//     <>
//       {/* Progress Bar */}
//       <div className="mb-8">
//         <div className="flex justify-between mb-2">
//           <span className="font-semibold">Progress</span>
//           <span className="font-semibold">
//             {progress.toFixed(0)}%
//           </span>
//         </div>

//         <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
//           <div
//             className="bg-green-500 h-4 rounded-full transition-all duration-500"
//             style={{
//               width: `${progress}%`,
//             }}
//           ></div>
//         </div>
//       </div>

//       {/* Stats Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

//         <div className="bg-blue-100 rounded-2xl p-6 shadow">
//           <h3 className="text-gray-600 text-lg">
//             Total Tasks
//           </h3>

//           <p className="text-5xl font-bold mt-2">
//             {total}
//           </p>
//         </div>

//         <div className="bg-green-100 rounded-2xl p-6 shadow">
//           <h3 className="text-gray-600 text-lg">
//             Completed
//           </h3>

//           <p className="text-5xl font-bold mt-2">
//             {completed}
//           </p>
//         </div>

//         <div className="bg-red-100 rounded-2xl p-6 shadow">
//           <h3 className="text-gray-600 text-lg">
//             Remaining
//           </h3>

//           <p className="text-5xl font-bold mt-2">
//             {remaining}
//           </p>
//         </div>

//       </div>
//     </>
//   );
// }

// export default Stats;


function Stats({ todos }) {

  const total = todos.length;

  const completed =
    todos.filter(
      (todo) => todo.completed
    ).length;

  const remaining =
    total - completed;

  const progress =
    total === 0
      ? 0
      : Math.round(
          (completed / total) * 100
        );

  return (
    <div className="mt-10">

      <div className="flex justify-between mb-3">

        <span>
          Total : {total}
        </span>

        <span>
          Completed : {completed}
        </span>

        <span>
          Remaining : {remaining}
        </span>

      </div>

      <div className="w-full bg-gray-300 rounded-full h-4">

        <div
          className="bg-green-500 h-4 rounded-full transition-all duration-500"
          style={{
            width: `${progress}%`,
          }}
        ></div>

      </div>

      <p className="text-center mt-3 font-semibold">
        {progress}% Completed
      </p>

    </div>
  );
}

export default Stats;