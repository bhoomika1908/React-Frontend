// src/components/TaskCard.jsx
import React from "react";

function categoryClass(category) {
    switch (category) {
        case "Work":
            return "badge work";
        case "Personal":
            return "badge personal";
        case "Study":
            return "badge study";
        default:
            return "badge";
    }
}

export default function TaskCard({ task, onToggleStatus, onDelete }) {
    return (
        <div className="task-card">
            <div className="card-top">
                <div className={categoryClass(task.category)}>{task.category}</div>
                <div className={`status ${task.status === "Completed" ? "done" : ""}`}>{task.status}</div>
            </div>

            <h4 className="task-title">{task.title}</h4>

            <div className="card-bottom">
                <div className="deadline">{task.deadline}</div>
                <div className="actions">
                    <button onClick={onToggleStatus} className="action">{task.status === "Pending" ? "Mark Done" : "Undo"}</button>
                    <button onClick={onDelete} className="action danger">Delete</button>
                </div>
            </div>
        </div>
    );
}
