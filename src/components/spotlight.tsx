export function Spotlight() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -left-24 top-28 h-72 w-72 rounded-full bg-[#95a9f0]/24 blur-3xl" />
      <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-[#ffeb76]/45 blur-3xl" />
      <div className="absolute right-28 top-[30rem] h-48 w-48 rounded-full bg-[#f4659d]/18 blur-3xl" />
      <div className="dot-field absolute left-0 top-0 h-64 w-64 opacity-80" />
      <div className="absolute right-14 top-80 h-72 w-72 rounded-full border border-[#95a9f0]/25" />
      <div className="absolute right-24 top-[22rem] h-52 w-52 rounded-full border border-[#95a9f0]/20" />
    </div>
  );
}
