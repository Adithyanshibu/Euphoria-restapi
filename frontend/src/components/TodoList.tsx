function TodoList({ todos }) {
  return (
    <div>
      <h2>Todo List</h2>
      <ul>
        {todos.map(todo => (
          <li key={todo.id}>{todo.title} - {todo.completed ? "✅" : "❌"}</li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
