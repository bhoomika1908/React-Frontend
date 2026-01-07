
import React from "react";

function CategoryBadge({ category }) {
  const styles = {
    Work: "px-2 py-0.5 rounded-full text-sm bg-green-100 text-green-800",
    Personal: "px-2 py-0.5 rounded-full text-sm bg-blue-100 text-blue-800",
    Study: "px-2 py-0.5 rounded-full text-sm bg-yellow-100 text-yellow-800",
  };
  return (
    <span className={styles[category] || "px-2 py-0.5 rounded-full text-sm bg-gray-100 text-gray-800"}>
      {category}
    </span>
  );
}

export default function TaskList({ tasks = [], updateStatus }) {
  if (!tasks.length) {
    return <div className="p-4 text-gray-500">No tasks yet.</div>;
  }

  return (
    <div className="task-list">
      <h3 className="text-2xl font-semibold mb-4">Your Tasks</h3>

      <div className="grid grid-cols-2 gap-4">
        {tasks.map((task) => {
          // try to show deadline in readable format
          let formattedDate = "";
          try {
            formattedDate = task.deadline ? new Date(task.deadline).toLocaleDateString() : "";
          } catch (e) {
            formattedDate = task.deadline || "";
          }

          return (
            <div key={task.id} className="task-item p-4 border rounded bg-white shadow-sm">
              <div className="flex items-start">
                <div className="flex-1">
                  <h4 className="font-semibold text-lg">{task.title}</h4>
                  <div className="flex items-center gap-3 mt-2 text-sm text-gray-700">
                    <CategoryBadge category={task.category} />
                    <span className="capitalize">{task.status || "pending"}</span>
                    <span className="ml-auto">{formattedDate}</span>
                  </div>
                </div>

                <div className="ml-4">
                  <button
                    onClick={() => updateStatus && updateStatus(task.id)}
                    className="px-3 py-1 rounded border text-sm hover:bg-gray-100"
                    aria-label={`Toggle status for ${task.title}`}
                  >
                    Toggle Status
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
