import { createSlice, nanoid } from "@reduxjs/toolkit";

const STORAGE_KEY = "redux-todo-items";

function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const initialState = loadTodos();

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    add: {
      reducer: (state, action) => {
        state.push(action.payload);
      },
      prepare: (text) => ({
        payload: { id: nanoid(), text, completed: false },
      }),
    },
    toggle: (state, action) => {
      const t = state.find((x) => x.id === action.payload);
      if (t) t.completed = !t.completed;
    },
    remove: (state, action) => state.filter((x) => x.id !== action.payload),
  },
});

export const { add, toggle, remove } = todosSlice.actions;
export default todosSlice.reducer;

export const STORAGE = {
  key: STORAGE_KEY,
};