
export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  // Mengubah nama tugas.
  function handleEdit() {
    const newTitle = window.prompt("Ubah nama tugas:", task.title);

    if (newTitle === null) return;

    if (!newTitle.trim()) {
      window.alert("Nama tugas tidak boleh kosong.");
      return;
    }

    onEdit(task.id, newTitle);
  }

  // Format tanggal tugas.
  const date = new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
  }).format(new Date(task.createdAt));

  return (
    <li className="
      flex min-h-[68px] items-center gap-3
      border-b border-white/10 py-3
    ">
      {/* Tombol status */}
      <button
        type="button"
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? "Tandai belum selesai" : "Tandai selesai"}
        aria-pressed={task.completed}
        className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border text-xs text-white transition ${
          task.completed
            ? "border-indigo-400 bg-indigo-500"
            : "border-slate-500 hover:border-indigo-400"
        }`}
      >
        {task.completed ? "✓" : ""}
      </button>

      {/* Informasi tugas */}
      <div className="min-w-0 flex-1">
        <span className={`block break-words text-xs leading-relaxed ${
          task.completed
            ? "text-slate-500 line-through"
            : "text-slate-100"
        }`}>
          {task.title}
        </span>

        <span className="mt-1 block text-[9px] text-slate-500">
          Ditambahkan {date}
        </span>
      </div>

      {/* Tombol edit dan hapus */}
      <div className="flex shrink-0 gap-1">
        <button
          type="button"
          onClick={handleEdit}
          aria-label={`Edit ${task.title}`}
          title="Edit tugas"
          className="
            grid h-8 w-8 place-items-center
            rounded-lg text-sm text-indigo-300
            transition hover:bg-indigo-400/15
            hover:text-indigo-200
          "
        >
          ✎
        </button>

        <button
          type="button"
          onClick={() => onDelete(task.id)}
          aria-label={`Hapus ${task.title}`}
          title="Hapus tugas"
          className="
            grid h-8 w-8 place-items-center
            rounded-lg text-sm text-rose-300
            transition hover:bg-rose-400/15
            hover:text-rose-200
          "
        >
          ⌫
        </button>
      </div>
    </li>
  );
}
