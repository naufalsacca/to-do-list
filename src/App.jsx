
import { useState } from "react";
import Header from "./components/Header";
import TaskForm from "./components/kolom";
import TaskList from "./components/list";
import TaskStats from "./components/statinfo";
import { useTasks } from "./logic/h";

const filters = [
  { label: "Semua", value: "all" },
  { label: "Aktif", value: "active" },
  { label: "Selesai", value: "completed" },
];

export default function App() {
  const {
    tasks,
    addTask,
    editTask,
    toggleTask,
    deleteTask,
    clearCompleted,
  } = useTasks();

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  // Menghitung jumlah tugas.
  const completedCount = tasks.filter((task) => task.completed).length;
  const activeCount = tasks.length - completedCount;

  // Filter tugas berdasarkan status dan pencarian.
  const visibleTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === "all" ||
      (filter === "active" && !task.completed) ||
      (filter === "completed" && task.completed);

    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <main className="
      min-h-screen
      bg-gradient-to-br from-[#292c62] via-[#202944] to-[#111c2d]
      px-4 pb-8 text-slate-100
      sm:px-6
    ">
      <div className="mx-auto max-w-[920px]">
        <Header />

        <div className="pt-8 sm:pt-10">
          <TaskStats tasks={tasks} />

          <section className="
            mb-8 rounded-2xl
            border border-white/10
            bg-slate-900/60 p-5
            shadow-2xl shadow-black/20
            backdrop-blur-xl
            sm:p-8
          ">
            {/* Judul */}
            <div className="mb-7 flex items-end justify-between gap-3">
              <div>
                <p className="
                  mb-2 text-[10px] font-bold
                  tracking-[2px] text-indigo-300
                ">
                  TASK MANAGER
                </p>

                <h1 className="
                  font-heading text-2xl font-bold text-white
                  sm:text-3xl
                ">
                  Daftar tugas
                </h1>

                <p className="mt-2 text-xs text-slate-400">
                  Atur kegiatanmu dan selesaikan satu per satu.
                </p>
              </div>

              <button
                type="button"
                onClick={clearCompleted}
                disabled={completedCount === 0}
                className="
                  text-[10px] text-slate-400 transition
                  hover:text-rose-300
                  disabled:cursor-not-allowed disabled:opacity-30
                  sm:text-xs
                "
              >
                Hapus yang selesai
              </button>
            </div>

            {/* Form tugas */}
            <TaskForm onAdd={addTask} />

            <p className="mb-6 mt-3 text-[10px] text-slate-500">
              Tekan Enter atau klik tombol untuk menambahkan tugas.
            </p>

            {/* Filter */}
            <div className="
              flex flex-col gap-4
              border-b border-white/10 pb-4
              sm:flex-row sm:items-center sm:justify-between
            ">
              <div
                className="flex gap-1"
                role="group"
                aria-label="Filter tugas"
              >
                {filters.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setFilter(item.value)}
                    aria-pressed={filter === item.value}
                    className={`rounded-lg px-3 py-2 text-[11px] transition ${
                      filter === item.value
                        ? "bg-indigo-400/20 font-bold text-indigo-200"
                        : "text-slate-400 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {item.label}

                    {item.value === "all" && (
                      <span className="ml-1 text-[9px]">
                        {tasks.length}
                      </span>
                    )}
                  </button>
                ))}
              </div>

              <label className="
                flex h-10 items-center gap-2
                rounded-lg border border-white/10
                bg-slate-950/30 px-3 text-slate-400
                transition
                focus-within:border-indigo-400
                focus-within:ring-2 focus-within:ring-indigo-400/20
                sm:w-[210px]
              ">
                <span aria-hidden="true">⌕</span>
                <span className="sr-only">Cari tugas</span>

                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Cari tugas..."
                  className="
                    w-full min-w-0
                    bg-transparent text-xs text-white
                    outline-none placeholder:text-slate-500
                  "
                />
              </label>
            </div>

            {/* Daftar tugas */}
            <TaskList
              tasks={visibleTasks}
              onToggle={toggleTask}
              onEdit={editTask}
              onDelete={deleteTask}
              hasAnyTasks={tasks.length > 0}
              isSearching={search.trim().length > 0}
            />

            {/* Informasi tugas */}
            <footer className="
              flex flex-col gap-2
              border-t border-white/10 pt-5
              text-[10px] text-slate-400
              sm:flex-row sm:justify-between
            ">
              <span>
                {activeCount === 0
                  ? "Semua tugas sudah selesai"
                  : `${activeCount} tugas belum selesai`}
              </span>

              <span>Disimpan otomatis di perangkat ini</span>
            </footer>
          </section>
        </div>

        <footer className="
          flex flex-col gap-2
          px-1 text-[10px] tracking-wide
          text-slate-500
          sm:flex-row sm:justify-between
        ">
          <span>
            GAWEAN <span className="mx-1 text-indigo-300">•</span>
            SIMPLE
          </span>

          <span>GAWEKELA SI SARAN AKU.</span>
        </footer>
      </div>
    </main>
  );
}
