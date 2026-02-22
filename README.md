# React Redux Todo App

A simple todo list application built with React and Redux Toolkit. This mini-project demonstrates state management using Redux Toolkit with localStorage persistence for maintaining todos across browser sessions.

## Features

- Add new todos
- Toggle todo completion status
- Delete todos
- Persistent storage using localStorage
- Clean and responsive UI
- Built with modern React and Redux Toolkit

## Tech Stack

- **React 19** - UI library
- **Redux Toolkit** - State management
- **React Redux** - React bindings for Redux
- **Vite** - Build tool and dev server
- **ESLint** - Code linting

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v18 or higher recommended)
- **npm** (comes with Node.js) or **yarn**

You can verify your installation by running:

```bash
node --version
npm --version
```

## Installation

Follow these steps to set up and run the project locally:

### 1. Clone the repository (if applicable)

```bash
git clone <repository-url>
cd reactredux-todo
```

### 2. Install dependencies

```bash
npm install
```

This will install all required packages including:
- React and React DOM
- Redux Toolkit
- React Redux
- Vite and development tools

## Running the Project

### Development Mode

To start the development server with hot module replacement:

```bash
npm run dev
```

The application will open at `http://localhost:5173` (or another port if 5173 is busy). The page will automatically reload when you make changes to the code.

### Production Build

To create an optimized production build:

```bash
npm run build
```

The built files will be generated in the `dist` folder.

### Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

### Linting

To run ESLint and check for code issues:

```bash
npm run lint
```

## Project Structure

```
reactredux-todo/
├── public/              # Static assets
├── src/
│   ├── app/
│   │   ├── store.js           # Redux store configuration
│   │   └── persistTodos.js    # localStorage persistence logic
│   ├── features/
│   │   └── todos/
│   │       └── todosSlice.js  # Todos slice with reducers
│   ├── App.jsx                # Main App component
│   ├── main.jsx               # Application entry point
│   ├── App.css                # App styles
│   ├── index.css              # Global styles
│   └── todo.css               # Todo-specific styles
├── index.html           # HTML template
├── package.json         # Project dependencies and scripts
├── vite.config.js       # Vite configuration
└── eslint.config.js     # ESLint configuration
```

## How It Works

### State Management

The app uses **Redux Toolkit** with a slice-based architecture:

- **todosSlice.js**: Defines the todos state and actions (add, toggle, remove)
- **store.js**: Configures the Redux store
- **persistTodos.js**: Middleware for syncing todos to localStorage

### LocalStorage Persistence

Todos are automatically saved to localStorage and restored when the app loads, ensuring your todo list persists across browser sessions.

### Key Actions

- **Add**: Creates a new todo with a unique ID using `nanoid()`
- **Toggle**: Marks a todo as complete/incomplete
- **Remove**: Deletes a todo from the list

## Usage

1. Type your todo in the input field
2. Click "Add" or press Enter to add it to the list
3. Click on a todo to toggle its completion status
4. Click the "✕" button to delete a todo
5. Your todos will be saved automatically and persist across sessions

## License

This is a mini-project for learning purposes.

## Copyright

Copyright © 2026 Nilma. All rights reserved.

---

Built with React and Redux Toolkit
