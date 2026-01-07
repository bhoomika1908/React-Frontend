// src/components/Taskmanager.jsx
import React, { useState, useMemo, useEffect } from "react";
import TaskForm from "./TaskForm";
import TaskCard from "./TaskCard";
import TaskFilters from "./TaskFilters";
import "./taskmanager.css";

function TaskManager({ searchTerm = "" }) {
    const [tasks, setTasks] = useState(() => {
        try {
            const raw = localStorage.getItem("tasks_v1");
            return raw ? JSON.parse(raw) : [];
        } catch {
            return [];
        }
    });

    const [categoryFilter, setCategoryFilter] = useState("All");

    useEffect(() => {
        try {
            localStorage.setItem("tasks_v1", JSON.stringify(tasks));
        } catch { }
    }, [tasks]);

    const addTask = (task) => {
        setTasks((prev) => [
            ...prev,
            {
                ...task,
                status: "Pending",
                id: Date.now(),
            },
        ]);
    };

    const updateTaskStatus = (id) => {
        setTasks((prev) =>
            prev.map((t) => (t.id === id ? { ...t, status: t.status === "Pending" ? "Completed" : "Pending" } : t))
        );
    };

    const deleteTask = (id) => {
        setTasks((prev) => prev.filter((t) => t.id !== id));
    };

    const counts = useMemo(() => {
        return {
            total: tasks.length,
            pending: tasks.filter((t) => t.status === "Pending").length,
            completed: tasks.filter((t) => t.status === "Completed").length,
        };
    }, [tasks]);

    // === Robust filtering logic ===
    const filteredTasks = useMemo(() => {
        const q = (searchTerm || "").trim().toLowerCase();

        return tasks.filter((t) => {
            // category filter
            if (categoryFilter !== "All" && t.category !== categoryFilter) return false;

            // if no search query, keep item
            if (!q) return true;

            // safe access and checks
            const title = (t.title || "").toString().toLowerCase();
            const category = (t.category || "").toString().toLowerCase();
            const deadline = (t.deadline || "").toString().toLowerCase();

            // match any field
            return title.includes(q) || category.includes(q) || deadline.includes(q);
        });
    }, [tasks, searchTerm, categoryFilter]);

    const suggested = useMemo(() => {
        return [...tasks].sort((a, b) => new Date(a.deadline) - new Date(b.deadline)).slice(0, 4);
    }, [tasks]);

    // debug: uncomment if you want to see search behavior in console
    // useEffect(() => { console.log("searchTerm:", searchTerm, "filtered:", filteredTasks.length); }, [searchTerm, filteredTasks]);

    return (
        <div className="page-wrapper">
            <div className="container">
                <main className="main-column">
                    <section className="dashboard">
                        <div className="stat-row">
                            <div className="stat-card">
                                <div className="stat-title">Total Tasks</div>
                                <div className="stat-value">{counts.total}</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-title">Pending</div>
                                <div className="stat-value">{counts.pending}</div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-title">Completed</div>
                                <div className="stat-value">{counts.completed}</div>
                            </div>
                        </div>
                    </section>

                    <section className="suggested">
                        <h3>Suggested Priority Tasks</h3>
                        <div className="suggested-list">
                            {suggested.length === 0 ? (
                                <div className="empty">No suggested tasks yet.</div>
                            ) : (
                                suggested.map((t) => (
                                    <div className="suggested-row" key={t.id}>
                                        <div className="s-title">{t.title}</div>
                                        <div className="s-deadline">Due: {t.deadline}</div>
                                    </div>
                                ))
                            )}
                        </div>
                    </section>

                    <section className="your-tasks">
                        <h3>Your Tasks</h3>
                        {filteredTasks.length === 0 ? (
                            <div className="empty">No tasks yet.</div>
                        ) : (
                            <div className="tasks-grid">
                                {filteredTasks.map((t) => (
                                    <TaskCard
                                        key={t.id}
                                        task={t}
                                        onToggleStatus={() => updateTaskStatus(t.id)}
                                        onDelete={() => deleteTask(t.id)}
                                    />
                                ))}
                            </div>
                        )}
                    </section>
                </main>

                <aside className="sidebar">
                    <div className="card form-card">
                        <h3>Add / Edit Task</h3>
                        <TaskForm addTask={addTask} />
                    </div>

                    <div className="card filters-card">
                        <h4>Task Filters</h4>
                        <TaskFilters setFilter={setCategoryFilter} active={categoryFilter} />
                    </div>
                </aside>
            </div>
        </div>
    );
}

export default TaskManager;
