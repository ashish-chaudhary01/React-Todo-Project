# 📝 React Todo App

A modern and responsive Todo application built with React, designed to help you stay organized and productive. The app features a clean UI with full task management capabilities and persistent local storage.

🌐 **[Live Demo](https://todo-project-ashish.netlify.app/)**

---

## ✨ Features

- ✅ **Add Tasks** - Easily add new tasks to your todo list with a simple form
- 🗑️ **Delete Tasks** - Remove completed or unwanted tasks with a single click
- ☑️ **Mark Complete** - Toggle tasks between completed and incomplete status
- 💾 **Persistent Storage** - All tasks are saved to localStorage, so your data persists across browser sessions
- 🎨 **Responsive Design** - Beautiful, mobile-friendly interface that works on all devices
- ⚡ **Fast & Lightweight** - Built with Vite for optimal performance
- 🎯 **User-Friendly** - Intuitive interface with no unnecessary complexity

---

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.2.6
- **Build Tool**: Vite 8.0.12
- **Styling**: Custom CSS
- **Icons**: React Icons 5.6.0
- **Storage**: Browser LocalStorage API
- **Linting**: ESLint

---

## 📁 Project Structure

```
React_ToDo_Project/
├── public/                 # Static assets
├── src/
│   ├── components/
│   │   ├── TodoForm.jsx    # Form component for adding tasks
│   │   ├── TodoList.jsx    # List component displaying all tasks
│   │   └── TodoElement.jsx # Individual task item component
│   ├── css/
│   │   ├── TodoForm.css    # Styling for form
│   │   ├── TodoList.css    # Styling for list
│   │   └── TodoElement.css # Styling for individual items
│   ├── App.jsx             # Main application component
│   ├── App.css             # App styling
│   ├── main.jsx            # React entry point
│   └── index.css           # Global styles
├── package.json            # Project dependencies and scripts
├── vite.config.js          # Vite configuration
├── eslint.config.js        # ESLint rules
└── README.md               # This file
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** or **bun** (package manager)

### Installation

1. **Clone or navigate to the project**:

   ```bash
   cd React_ToDo_Project
   ```

2. **Install dependencies**:

   ```bash
   npm install
   # or
   bun install
   ```

3. **Start the development server**:

   ```bash
   npm run dev
   # or
   bun run dev
   ```

4. **Open in your browser**:
   Navigate to `http://localhost:5173` (or the URL shown in your terminal)

---

## 💻 Available Scripts

- **`npm run dev`** - Start the development server with hot reload
- **`npm run build`** - Create an optimized production build
- **`npm run preview`** - Preview the production build locally
- **`npm run lint`** - Run ESLint to check code quality

---

## 📖 How to Use

1. **Add a Task**:
   - Type your task in the input field (✏️ "Add a new task...")
   - Click the "Add" button or press Enter

2. **Mark as Complete**:
   - Click the checkbox next to any task to mark it as done
   - Click again to undo

3. **Delete a Task**:
   - Click the delete/trash icon on any task to remove it permanently

4. **Your tasks are automatically saved** to your browser's local storage and will persist even after closing the browser

---

## 🔧 Core Functionality

### Task Management Functions

- **addTask(text)** - Adds a new task (prevents duplicates)
- **deleteTask(id)** - Removes a task by its ID
- **toggleTask(id)** - Marks a task as complete/incomplete
- **getTaskFromLocalStorage()** - Retrieves tasks from local storage on app load
- **setTaskToStorage(todos)** - Saves tasks to local storage whenever they change

---

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:

- 💻 Desktop browsers
- 📱 Mobile devices
- 📲 Tablets

---

## 🌐 Deployment

This project is deployed on **Netlify**. Visit the live demo here:

### **[https://todo-project-ashish.netlify.app/](https://todo-project-ashish.netlify.app/)**

### To deploy your own version:

1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify, Vercel, or your preferred hosting platform

---

## 📝 Notes

- Tasks are stored in the browser's `localStorage` under the key "data"
- Duplicate tasks are automatically prevented when adding new tasks
- All data is stored locally; no backend server is required
- Clear your browser cache to reset tasks

---

## 🤝 Contributing

Feel free to fork this project, create a branch, and submit pull requests for any improvements!

---

## 📄 License

This project is open source and available for personal use and modification.

---

## 🎉 Enjoy Your Todo App!

Stay organized, stay productive! 🚀
