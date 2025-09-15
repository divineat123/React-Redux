import React from "react";
import AddTask from "./components/Addtask";
import ListTask from "./components/ListTask";

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Redux ToDo App</h1>
      <AddTask />
      <ListTask />
    </div>
  );
}

export default App;
