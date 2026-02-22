import { STORAGE } from "../features/todos/todosSlice";

function saveTodos(todos) {
  try {
    localStorage.setItem(STORAGE.key, JSON.stringify(todos));
  } catch {
    // ignore write errors
  }
}

export function attachTodosPersistence(store) {
  let prev = store.getState().todos;

  store.subscribe(() => {
    const next = store.getState().todos;
    if (next !== prev) {
      prev = next;
      saveTodos(next);
    }
  });
}