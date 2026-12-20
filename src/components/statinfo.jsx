
export default function TaskStats({ tasks }) {
  const completed = tasks.filter((task) => task.completed).length;
  const active = tasks.length - completed;

  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const stats = [
    { label: "Total tugas", value: tasks.length },
    { label: "Belum selesai", value: active },
    { label: "Selesai", value: completed },
  ];

  return (
    <section
      aria-label="Ringkasan tugas"
      className="mb-8 grid grid-cols-3 gap-3 sm:mb-10"
    >
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="
            min-h-[86px] rounded-xl
            border border-white/10 bg-white/5
            p-4 backdrop-blur-sm
          "
        >
          <span className="block text-[10px] text-slate-400">
            {stat.label}
          </span>

          <strong className="
            mt-2 block font-heading
            text-2xl font-bold text-white
          ">
            {stat.value}
          </strong>
        </div>
      ))}

      {/* Progress tugas */}
      <div className="
        col-span-3 rounded-xl
        border border-white/10 bg-white/5
        p-4 backdrop-blur-sm
      ">
        <div className="mb-3 flex justify-between text-[11px]">
          <span className="text-slate-300">Progress hari ini</span>
          <strong className="text-indigo-300">{progress}%</strong>
        </div>

        <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
          <div
            className="
              h-full rounded-full bg-indigo-400
              transition-all duration-300
            "
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="mt-2 text-[10px] text-slate-400">
          {tasks.length === 0
            ? "Mulai dari satu tugas kecil."
            : progress === 100
              ? "Semua tugas sudah selesai. Keren!"
              : `${completed} dari ${tasks.length} tugas sudah selesai.`}
        </p>
      </div>
    </section>
  );
}
