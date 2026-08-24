"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";


export default function ContactForm() {
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    specialty: "",
    preferred_date: "",
  });

  const [touched, setTouched] = useState({
    name: false,
    phone: false,
    email: false,
    specialty: false,
    preferred_date: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const isValid = {
    name: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{3,25}$/.test(formData.name),
    phone: /^[0-9]{8,15}$/.test(formData.phone), 
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email), 
    specialty: formData.specialty !== "",
    preferred_date: formData.preferred_date !== "" && new Date(formData.preferred_date + "T00:00:00").getDay() !== 0,
  };

  const isFormValid = Object.values(isValid).every(Boolean);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    setTouched({ ...touched, [e.target.name]: true });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return; 

    setIsSubmitting(true);
    setServerError("");

    try {
      const response = await fetch(
        "https://turnero-backend-4pok.onrender.com/api/turnos",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) throw new Error("Error en el servidor");
      
      router.push("/gracias");
    } catch (error) {
      setServerError("Hubo un error en el servidor. Intenta nuevamente.");
      setIsSubmitting(false); 
    }
  };

  const getInputClasses = (fieldName: keyof typeof isValid) => {
    const baseClasses = "w-full rounded-lg border p-3 outline-none transition-all";
    if (!touched[fieldName]) return `${baseClasses} border-slate-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500`;
    
    return isValid[fieldName] 
      ? `${baseClasses} border-green-500 focus:border-green-500 focus:ring-1 focus:ring-green-500 bg-green-50/30` 
      : `${baseClasses} border-red-400 focus:border-red-400 focus:ring-1 focus:ring-red-400 bg-red-50/30`;
  };
  const today = new Date().toISOString().split("T")[0];

  return (
    <form onSubmit={handleSubmit} className="animate-fade-in-up space-y-5 rounded-xl border border-slate-200 bg-white p-8 shadow-lg">
      
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">Nombre completo del paciente</label>
        <div className="relative">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            onBlur={handleBlur}
            className={getInputClasses("name")}
            placeholder="Ej. Logan Wolverine"
          />
          {touched.name && isValid.name && <CheckIcon />}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Teléfono móvil</label>
          <div className="relative">
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              className={getInputClasses("phone")}
              placeholder="Ej. 381208989"
            />
            {touched.phone && isValid.phone && <CheckIcon />}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Email</label>
          <div className="relative">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={getInputClasses("email")}
              placeholder="xmen@hotmail.com"
            />
            {touched.email && isValid.email && <CheckIcon />}
          </div>
        </div>

     <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Especialidad</label>
          <div className="relative">
            <ModernSelect 
              value={formData.specialty}
              onChange={(valor: string) => {
                setFormData({ ...formData, specialty: valor });
                setTouched({ ...touched, specialty: true });
              }}
            />
            {touched.specialty && isValid.specialty && <CheckIcon select />}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Fecha preferida</label>
          <div className="relative">
            <input
              type="date"
              name="preferred_date"
              value={formData.preferred_date}
              onChange={handleChange}
              onBlur={handleBlur}
              min={today}
              className={getInputClasses("preferred_date")}
            />
            {touched.preferred_date && isValid.preferred_date && <CheckIcon select />}
          </div>
          {touched.preferred_date && formData.preferred_date !== "" && !isValid.preferred_date && (
            <p className="mt-1 text-xs font-medium text-red-500">Los domingos la clínica está cerrada.</p>
          )}
        </div>
      </div>

      {serverError && (
        <div className="rounded-lg bg-red-50 p-3 text-center text-sm text-red-600">
          {serverError}
        </div>
      )}

      <button
        type="submit"
        disabled={!isFormValid || isSubmitting}
        className={`mt-4 w-full rounded-lg px-4 py-3.5 text-sm font-bold text-white shadow-md transition-all 
          ${(!isFormValid || isSubmitting) 
            ? "cursor-not-allowed bg-slate-400" 
            : "bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500/50"}`}
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center gap-2">
            <SpinnerIcon />
            Procesando turno...
          </span>
        ) : (
          "Solicitar Turno"
        )}
      </button>
    </form>
  );
}

function CheckIcon({ select }: { select?: boolean }) {
  return (
    <span className={`absolute ${select ? 'right-8' : 'right-3'} top-1/2 -translate-y-1/2 text-green-500`}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
    </span>
  );
}

function SpinnerIcon() {
  return (
    <svg className="h-5 w-5 animate-spin text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
  );
}

function ModernSelect({ value, onChange }: { value: string, onChange: (val: string) => void }) {
  const [isOpen, setIsOpen] = useState(false);

  const especialidades = [
    "Odontología",
    "Cardiología",
    "Pediatría",
    "Dermatología"
  ];

  return (
    <div className="relative w-full font-sans">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-white border border-slate-200 text-slate-700 py-3 px-4 rounded-lg flex justify-between items-center transition-all focus:border-teal-500 focus:ring-1 focus:ring-teal-500 outline-none"
      >
        <span className={!value ? "text-slate-400" : "text-slate-700"}>
          {value || "Seleccionar especialidad..."}
        </span>
        <svg
          className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <ul className="absolute z-10 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-lg overflow-hidden animate-fade-in">
          {especialidades.map((especialidad) => (
            <li
              key={especialidad}
              onClick={() => {
                onChange(especialidad);
                setIsOpen(false);
              }}
              className="px-4 py-3 text-slate-700 hover:bg-teal-50 hover:text-teal-700 cursor-pointer transition-colors duration-150"
            >
              {especialidad}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}