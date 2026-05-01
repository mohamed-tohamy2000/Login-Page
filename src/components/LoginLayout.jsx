// components/LoginLayout.jsx
export default function LoginLayout({ left, right }) {
  return (
    <main className="relative min-h-dvh w-full overflow-hidden bg-[#f6f7fb] text-slate-950 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <div className="pointer-events-none absolute -left-28 top-20 h-72 w-72 rounded-full bg-indigo-300/30 blur-3xl dark:bg-indigo-600/20" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-cyan-300/30 blur-3xl dark:bg-cyan-600/15" />
      <div className="relative z-10 flex min-h-dvh w-full flex-col md:flex-row">
      {left}
      {right}
      </div>
    </main>
  );
}
