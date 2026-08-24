"use client";

import type { Task } from "../Type/task";

interface TaskCardProps {
  task: Task;
  onMarkDone: (id: number) => void;
}

export default function TaskCard({
  task,
  onMarkDone,
}: TaskCardProps) {
  return (
    <div className="rounded-lg bg-white p-6 shadow">
      <h2 className="text-xl font-semibold">
        {task.title}
      </h2>

      <p className="mt-2 text-gray-600">
        {task.description}
      </p>

      <span
        className={`mt-4 inline-block rounded px-3 py-1 text-sm ${
          task.status === "done"
            ? "bg-green-100 text-green-700"
            : task.status === "in-working"
              ? "bg-blue-100 text-blue-700"
              : "bg-gray-100 text-gray-700"
        }`}
      >
        {task.status}
      </span>

      <br />

      <button
        onClick={() => onMarkDone(task.id)}
        disabled={task.status === "done"}
        className="mt-4 rounded bg-black px-4 py-2 text-white disabled:opacity-50"
      >
        {task.status === "done" ? "Completed" : "Mark Done"}
      </button>
    </div>
  );
}