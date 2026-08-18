export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5">
        <a href="#" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-600 text-white">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2v20" />
              <path d="M2 12h20" />
            </svg>
          </span>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            MediTurno
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          <a href="#especialidades" className="text-sm font-medium text-slate-600 transition hover:text-teal-600">
            Especialidades
          </a>
          <a href="#beneficios" className="text-sm font-medium text-slate-600 transition hover:text-teal-600">
            Por qué elegirnos
          </a>
          <a href="#contacto" className="text-sm font-medium text-slate-600 transition hover:text-teal-600">
            Reservar turno
          </a>
        </nav>

        <a href="#contacto" className="rounded-full bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700">
          Agendar visita
        </a>
      </div>
    </header>
  );
}