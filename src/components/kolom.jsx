
import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim()) return;

    onAdd(title);
    setTitle("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-2 sm:flex-row"
    >
      <label htmlFor="new-task" className="sr-only">
        Nama tugas baru
      </label>

      <input
        id="new-task"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        maxLength={100}
        placeholder="Contoh: Selesaikan laporan praktikum..."
        className="
          h-12 min-w-0 flex-1 rounded-lg
          border border-white/10 bg-slate-950/30
          px-4 text-xs text-white outline-none
          transition placeholder:text-slate-500
          focus:border-indigo-400 focus:ring-2
          focus:ring-indigo-400/20
        "
      />

      <button
        type="submit"
        className="
          h-12 rounded-lg bg-indigo-500
          px-5 text-xs font-bold text-white
          shadow-lg shadow-indigo-500/20
          transition hover:-translate-y-0.5
          hover:bg-indigo-400
        "
      >
        <span className="mr-1 text-base">＋</span>
        Tambah tugas
      </button>
    </form>
  );
}
