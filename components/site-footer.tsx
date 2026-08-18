export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-white">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2v20" />
              <path d="M2 12h20" />
            </svg>
          </span>
          <span className="text-lg font-bold text-slate-900">
            MediTurno
          </span>
        </div>

        <p className="text-sm font-medium text-slate-500">
          © {new Date().getFullYear()} MediTurno. Cuidando tu salud integralmente.
        </p>
      </div>
    </footer>
  );
}