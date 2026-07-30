import {
  FaTasks,
  FaCheckCircle,
  FaClock,
  FaExclamationTriangle,
} from "react-icons/fa";

function Dashboard({ todos }) {
  const total = todos.length;

  const completed = todos.filter(
    (todo) => todo.completed
  ).length;

  const pending = total - completed;

  const high = todos.filter(
    (todo) => todo.priority === "High"
  ).length;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

      {/* Total Tasks */}
      <div className="bg-gradient-to-r from-indigo-500 to-indigo-700 text-white rounded-3xl p-6 shadow-lg hover:scale-105 transition duration-300">
        <FaTasks className="text-4xl mb-4" />

        <h2 className="text-lg font-semibold">
          Total Tasks
        </h2>

        <p className="text-4xl font-bold mt-2">
          {total}
        </p>
      </div>

      {/* Completed */}
      <div className="bg-gradient-to-r from-green-500 to-green-700 text-white rounded-3xl p-6 shadow-lg hover:scale-105 transition duration-300">
        <FaCheckCircle className="text-4xl mb-4" />

        <h2 className="text-lg font-semibold">
          Completed
        </h2>

        <p className="text-4xl font-bold mt-2">
          {completed}
        </p>
      </div>

      {/* Pending */}
      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-3xl p-6 shadow-lg hover:scale-105 transition duration-300">
        <FaClock className="text-4xl mb-4" />

        <h2 className="text-lg font-semibold">
          Pending
        </h2>

        <p className="text-4xl font-bold mt-2">
          {pending}
        </p>
      </div>

      {/* High Priority */}
      <div className="bg-gradient-to-r from-red-500 to-red-700 text-white rounded-3xl p-6 shadow-lg hover:scale-105 transition duration-300">
        <FaExclamationTriangle className="text-4xl mb-4" />

        <h2 className="text-lg font-semibold">
          High Priority
        </h2>

        <p className="text-4xl font-bold mt-2">
          {high}
        </p>
      </div>

    </div>
  );
}

export default Dashboard;