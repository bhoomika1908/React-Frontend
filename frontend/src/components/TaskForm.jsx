// src/components/TaskForm.jsx
import React, { useState } from "react";

function TaskForm({ addTask }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Work");
  const [deadline, setDeadline] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !deadline) return;
    addTask({ title, category, deadline });
    setTitle("");
    setDeadline("");
    setCategory("Work");
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <label>Task Title</label>
      <input type="text" placeholder="Task" value={title} onChange={(e) => setTitle(e.target.value)} />

      <label>Category</label>
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>Work</option>
        <option>Personal</option>
        <option>Study</option>
      </select>

      <label>Deadline</label>
      <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} />

      <button type="submit" className="btn-primary">Save Task</button>
    </form>
  );
}

export default TaskForm;
