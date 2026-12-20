
import { useEffect, useState } from "react";

const STORAGE_KEY = "daylist_react_tasks_v1";

// Mengambil tugas yang tersimpan.
function getSavedTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error("Tidak dapat membaca data tugas:", error);
    return [];
  }
}

export function useTasks() {
  const [tasks, setTasks] = useState(getSavedTasks);

  // Menyimpan tugas setiap kali data berubah.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // CREATE: menambahkan tugas.
  function addTask(title) {
    if (!title.trim()) return;

    const newTask = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      title: title.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTasks((current) => [newTask, ...current]);
  }

  // UPDATE: mengubah nama tugas.
  function editTask(id, newTitle) {
    if (!newTitle.trim()) return;

    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, title: newTitle.trim() } : task
      )
    );
  }

  // UPDATE: mengubah status tugas.
  function toggleTask(id) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  // DELETE: menghapus satu tugas.
  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  // DELETE: menghapus tugas yang selesai.
  function clearCompleted() {
    setTasks((current) => current.filter((task) => !task.completed));
  }

  return {
    tasks,
    addTask,
    editTask,
    toggleTask,
    deleteTask,
    clearCompleted,
  };
}
