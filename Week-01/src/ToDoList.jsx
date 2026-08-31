import { useState } from "react";

export default function ToDoList({ firstName, todos: initialTodos }) {
  const [todos, setTodos] = useState(() =>
    initialTodos.map((text, index) => ({ id: index, text }))
  );
  const [newTodo, setNewTodo] = useState("");

  function handleAdd(event) {
    event.preventDefault();
    if (newTodo.trim() === "") return;
    setTodos([...todos, { id: crypto.randomUUID(), text: newTodo }]);
    setNewTodo("");
  }

  return (
    <>
      <h1>To Do List for {firstName}</h1>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.text}</li>
        ))}
      </ul>

      <form onSubmit={handleAdd}>
        <input
          type="text"
          value={newTodo}
          onChange={(event) => setNewTodo(event.target.value)}
          placeholder="New task"
        />
        <button type="submit">Add New Task</button>
      </form>
    </>
  );
}
