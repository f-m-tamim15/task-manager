"use client";

import { useState } from "react";
import TaskCard from "./Components/TaskCard";
import TaskForm from "./Components/TaskFrom"
import type { Task } from "./Type/task";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: "Learn Next.js",
      description: "Build my first Next.js project.",
      status: "in-working",
    },
    {
      id: 2,
      title: "Learn TypeScript",
      description: "Practice TypeScript fundamentals.",
      status: "done",
    },
    {
      id: 3,
      title: "Build Task Manager",
      description: "Create the task management application.",
      status: "todo",
    },
  ]);

  const handleMarkDone = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, status: "done" }
          : task
      )
    );
  };

  const handleAddTask = (
    title: string,
    description: string
  ) => {
    const newTask: Task = {
      id: Date.now(),
      title: title,
      description: description,
      status: "todo",
    };

    setTasks([...tasks, newTask]);
  };

  const completedTasks = tasks.filter(
    (task) => task.status === "done"
  );

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold">
        Task Manager
      </h1>

      <p className="mt-2 text-gray-600">
        Manage your tasks easily.
      </p>

      <p className="mt-4 font-semibold">
        Completed: {completedTasks.length}
      </p>

      <TaskForm onAddTask={handleAddTask} />

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {tasks.map((currentTask) => (
          <TaskCard
            key={currentTask.id}
            task={currentTask}
            onMarkDone={handleMarkDone}
          />
        ))}
      </div>
    </main>
  );
}