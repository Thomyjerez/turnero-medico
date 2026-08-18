const features = [
  {
    title: "Cuerpo médico certificado",
    description: "Nuestros especialistas cuentan con validación nacional e internacional, en constante capacitación.",
    icon: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <polyline points="16 11 18 13 22 9" />
      </>
    ),
  },
  {
    title: "Instalaciones modernas",
    description: "Consultorios equipados con la última tecnología para diagnósticos precisos y rápidos.",
    icon: (
      <>
        <path d="M3 21h18" />
        <path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16" />
        <path d="M9 21v-4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4" />
        <path d="M12 7v4" />
        <path d="M10 9h4" />
      </>
    ),
  },
  {
    title: "Protocolos de bioseguridad",
    description: "Mantenemos los más altos estándares de higiene para protegerte a ti y a tu familia en cada visita.",
    icon: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      </>
    ),
  },
  {
    title: "Seguimiento personalizado",
    description: "No eres solo un número. Nuestro equipo te acompaña antes, durante y después de tu consulta.",
    icon: (
      <>
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </>
    ),
  },
];

export function WhyUs() {
  return (
    <section id="beneficios" className="bg-white">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 lg:py-24">
        <div className="max-w-2xl">
          <span className="text-sm font-bold uppercase tracking-wider text-teal-600">
            Nuestro Compromiso
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Atención humana y profesional
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Sabemos que tu bienestar es lo más importante. Por eso diseñamos una experiencia médica centrada completamente en el paciente.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-2xl border border-slate-100 bg-slate-50 p-6 transition hover:border-teal-200 hover:bg-white hover:shadow-lg">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {feature.icon}
                </svg>
              </span>
              <h3 className="mt-5 text-base font-bold text-slate-900">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}