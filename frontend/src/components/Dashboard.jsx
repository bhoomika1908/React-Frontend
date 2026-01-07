import React, { useEffect, useState } from "react";
import { getTasks, createTask, updateTask} from "../api"; // include deleteTask if needed
import TaskForm from "./TaskForm";
import TaskList from "./TaksList"; // fixed typo
import TaskFilters from "./TaskFilters";
import "./Dashboard.css"; 


function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");

  // Fetch tasks on component mount
  useEffect(() => {
    fetchTasks();
  }, []);

  // Fetch tasks function using API
  const fetchTasks = async () => {
    try {
      const res = await getTasks();
      setTasks(res.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  // Add a new task
  const addTask = async (task) => {
    try {
      await createTask({ ...task, status: "Pending" });
      fetchTasks();
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  // Update task status
  const updateStatus = async (id) => {
    try {
      const task = tasks.find((t) => t.id === id);
      await updateTask(id, {
        ...task,
        status: task.status === "Pending" ? "Completed" : "Pending",
      });
      fetchTasks();
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  // Filter tasks by category
  const filteredTasks =
    filter === "All" ? tasks : tasks.filter((t) => t.category === filter);

  const pendingTasks = tasks.filter((t) => t.status === "Pending").length;
  const completedTasks = tasks.filter((t) => t.status === "Completed").length;

  return (
    <div className="dashboard">
      <div className="stats">
        <div>Total Tasks: {tasks.length}</div>
        <div>Pending: {pendingTasks}</div>
        <div>Completed: {completedTasks}</div>
      </div>
      <TaskForm addTask={addTask} />
      <TaskFilters setFilter={setFilter} />
      <TaskList tasks={filteredTasks} updateStatus={updateStatus} />
    </div>
  );
}

export default Dashboard;
