import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { add, toggle, remove } from "./features/todos/todosSlice";

export default function App() {
  const [text, setText] = useState("");
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  function onSubmit(e) {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    dispatch(add(value));
    setText("");
  }

  return (
    <div className="container">
      <h1>Todo List</h1>

      <form onSubmit={onSubmit}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add todo..."
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {todos.map((t) => (
          <li key={t.id} onClick={() => dispatch(toggle(t.id))}>
            <span style={{ textDecoration: t.completed ? "line-through" : "none" }}>
              {t.text}
            </span>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation(); // same as your DOM version
                dispatch(remove(t.id));
              }}
              aria-label={`Delete ${t.text}`}
              title="Delete"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>

      <p className="hint">
        Tip: Try to save the data for the next session using localStorage.
      </p>
    </div>
  );
}