import TodoItem from "./TodoItem";

function TodoList({
  todos,
  toggleComplete,
  deleteTodo,
  editTodo,
}) {
  if (todos.length === 0) {
    return (
      <h2 className="text-center text-3xl text-gray-500 py-10">
        📭 No Tasks Yet
      </h2>
    );
  }

  return (
    <div className="mt-6 space-y-4">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleComplete={toggleComplete}
          deleteTodo={deleteTodo}
          editTodo={editTodo}
        />
      ))}
    </div>
  );
}

export default TodoList;

