
import TaskItem from "./bartugas";

export default function TaskList({
  tasks,
  onToggle,
  onEdit,
  onDelete,
  hasAnyTasks,
  isSearching,
}) {
  if (tasks.length === 0) {
    return (
      <div className="px-4 py-12 text-center">
        <div className="mx-auto mb-3 grid h-11 w-11 place-items-center rounded-2xl bg-indigo-400/15 text-xl text-indigo-300">
          ✳
        </div>

        <h3 className="font-heading text-sm font-bold text-white">
          {isSearching
            ? "Tugas tidak ditemukan"
            : hasAnyTasks
              ? "Tidak ada tugas di sini"
              : "Belum ada tugas"}
        </h3>

        <p className="mt-2 text-[11px] text-slate-400">
          {isSearching
            ? "Coba kata kunci lain."
            : hasAnyTasks
              ? "Coba pilih filter yang lain."
              : "Tambahkan tugas pertamamu dan mulai susun hari ini."}
        </p>
      </div>
    );
  }

  return (
    <ul>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
