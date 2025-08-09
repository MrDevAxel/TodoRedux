// src/App.js
import React from "react";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import Filter from "./components/Filter";

function App() {
  return (
    <div className="App">
      <h1>ToDo avec Redux</h1>
      <AddTask />
      <Filter />
      <TaskList />
    </div>
  );
}

export default App;
