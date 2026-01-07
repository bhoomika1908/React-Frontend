// TasksPage.jsx
import React, { useEffect, useState } from "react";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";

export default function TasksPage() {
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        // initial load
        fetch(`${import.meta.env.VITE_API_BASE}/tasks/`)
            .then(r => r.json())
            .then(data => setTasks(data))
            .catch(console.error);
    }, []);

    return (
        <div className="flex gap-6">
            <div className="w-2/3">
                <h2 className="text-2xl mb-4">Your Tasks</h2>
                <TaskList tasks={tasks} />
            </div>

            <aside className="w-1/3">
                <TaskForm setTasks={setTasks} />
            </aside>
        </div>
    );
}
