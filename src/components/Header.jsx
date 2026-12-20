
export default function Header() {
  const today = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <header className="
      flex min-h-[68px] items-center
      justify-between border-b border-white/15
    ">
      <a
        href="#"
        className="
          flex items-center gap-2.5
          font-heading text-lg font-extrabold
          tracking-tight text-white
        "
      >
        <span className="
          grid h-8 w-8 place-items-center
          rounded-lg bg-indigo-400/20
          text-indigo-200
        ">
          ah
        </span>
        GAWEKELA
      </a>

      <span className="text-right text-[11px] text-slate-400 sm:text-xs">
        {today}
      </span>
    </header>
  );
}
