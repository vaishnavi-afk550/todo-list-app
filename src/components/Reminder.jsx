import { FaBell } from "react-icons/fa";

function Reminder({ todos }) {
  const today = new Date().toISOString().split("T")[0];

  const dueToday = todos.filter(
    (todo) =>
      todo.date === today &&
      !todo.completed
  );

  if (dueToday.length === 0) return null;

  return (
    <div className="bg-yellow-50 border-l-4 border-yellow-500 rounded-2xl p-5 mb-6 shadow-md">

      <div className="flex items-center gap-3 mb-3">
        <FaBell className="text-yellow-600 text-2xl" />

        <h2 className="text-xl font-bold text-yellow-700">
          Today's Reminder
        </h2>
      </div>

      <p className="text-gray-700 mb-3">
        You have{" "}
        <span className="font-bold text-yellow-700">
          {dueToday.length}
        </span>{" "}
        pending task(s) due today.
      </p>

      <ul className="space-y-2">
        {dueToday.map((todo) => (
          <li
            key={todo.id}
            className="bg-white rounded-lg p-3 shadow flex justify-between items-center"
          >
            <span className="font-medium">
              {todo.text}
            </span>

            <span className="text-sm text-red-500">
              {todo.priority}
            </span>
          </li>
        ))}
      </ul>

    </div>
  );
}

export default Reminder;