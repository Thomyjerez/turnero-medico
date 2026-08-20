import ContactForm from "./contact-form";

const heroBenefits = [
  {
    title: "Atención Integral",
    description: "Evaluación médica completa con profesionales de primer nivel.",
    icon: (
      <>
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </>
    ),
  },
  {
    title: "Sin Demoras",
    description: "Respetamos tu tiempo. Turnos organizados para evitar esperas.",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </>
    ),
  },
  {
    title: "Historia Clínica Digital",
    description: "Tus antecedentes seguros y accesibles para nuestros médicos.",
    icon: (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </>
    ),
  },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-50 scroll-mt-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-teal-100/50 to-transparent" />
      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
        <div id="especialidades" className="flex flex-col justify-center scroll-mt-32">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-teal-200 bg-white px-3 py-1 text-xs font-semibold text-teal-700">
            <span className="h-2 w-2 rounded-full bg-teal-600" />
            Agenda abierta {new Date().getFullYear()}
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl">
            Tu salud en manos de <span className="text-teal-600">profesionales de excelencia</span>
          </h1>

          <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-600 text-pretty">
            Reserva tu consulta médica hoy mismo. Contamos con tecnología de última generación y un equipo humano dedicado a tu bienestar.
          </p>

          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {heroBenefits.map((benefit) => (
              <li key={benefit.title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {benefit.icon}
                  </svg>
                </span>
                <h3 className="mt-4 text-sm font-bold text-slate-900">{benefit.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">{benefit.description}</p>
              </li>
            ))}
          </ul>
        </div>

        <div id="contacto" className="lg:pl-4 scroll-mt-24">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}