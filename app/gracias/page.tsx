import Link from "next/link";

export default function GraciasPage() {
  return (
    <div className="animate-fade-in-up flex min-h-screen flex-col items-center justify-center bg-slate-50 px-5 font-sans">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xl">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-100 text-teal-600">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </span>
        
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-900">
          ¡Turno Solicitado!
        </h1>
        
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          Hemos recibido tus datos correctamente. Un asesor de salud se contactará a la brevedad para confirmar el horario exacto de tu visita.
        </p>
        
        <div className="mt-8">
          <Link 
            href="/" 
            className="inline-flex w-full items-center justify-center rounded-lg bg-teal-600 px-4 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500/50"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}