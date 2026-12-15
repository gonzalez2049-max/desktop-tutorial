import BrandLogo from './BrandLogo';
import { BRAND } from '../config/brand';

interface WelcomeProps {
  onStart: () => void;
}

const FEATURES = [
  { icon: '✅', label: 'Cumplimiento de prácticas' },
  { icon: '🧫', label: 'Vigilancia epidemiológica IAAS' },
  { icon: '📊', label: 'Dashboard consolidado' },
  { icon: '📄', label: 'Informes en Word y PDF' },
];

/**
 * Portada de bienvenida: lienzo claro y moderno que deja respirar al escudo
 * institucional (logo con fondo transparente) con un acento verde-esmeralda
 * vibrante. Identidad UBPC Integra (HUAP).
 */
export default function Welcome({ onStart }: WelcomeProps) {
  return (
    <div
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-16 text-center"
      style={{ background: 'radial-gradient(1100px 560px at 50% -8%, #e8f7ef 0%, #f3f9f5 46%, #ffffff 100%)' }}
    >
      {/* Acentos vibrantes y sutiles (innovación) sin sobrecargar. */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[-14%] -z-10 h-[520px] w-[720px] -translate-x-1/2 rounded-full opacity-60 blur-3xl" style={{ background: 'radial-gradient(closest-side, rgba(16,185,129,0.18), transparent)' }} />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-[-10%] -z-10 h-80 w-80 rounded-full opacity-50 blur-3xl" style={{ background: 'radial-gradient(closest-side, rgba(20,184,166,0.16), transparent)' }} />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(#103D30 1px, transparent 1px)', backgroundSize: '26px 26px' }} />

      <main className="flex w-full max-w-xl flex-col items-center gap-7">
        {/* Escudo institucional con fondo transparente, directo sobre el lienzo. */}
        <BrandLogo variant="full" size={148} />

        <div className="flex flex-col items-center gap-3">
          <h1 className="text-5xl font-black tracking-tight text-nex-800 sm:text-6xl">{BRAND.name}</h1>
          <span aria-hidden className="h-1.5 w-20 rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500" />
          <p className="text-lg font-bold text-nex-700 sm:text-xl">{BRAND.subtitle}</p>
          <p className="inline-flex items-center gap-2 rounded-full bg-nex-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-nex-700 ring-1 ring-nex-100">
            {BRAND.institutionLine}
          </p>
        </div>

        <p className="max-w-lg text-balance text-base leading-relaxed text-slate-600">
          Convierte tus planillas de auditoría clínica en informes institucionales —cumplimiento,
          vigilancia epidemiológica y tableros consolidados— en minutos y sin fórmulas.
        </p>

        <ul className="flex flex-wrap items-center justify-center gap-2.5">
          {FEATURES.map((f) => (
            <li key={f.label} className="inline-flex items-center gap-2 rounded-full border border-nex-100 bg-white px-3.5 py-1.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-nex-300 hover:shadow">
              <span className="text-base" aria-hidden>{f.icon}</span>
              {f.label}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={onStart}
          className="btn-primary group mt-2 rounded-2xl px-10 py-4 text-base shadow-lg shadow-emerald-900/10 transition hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-emerald-300/40"
        >
          Comenzar
          <span className="transition group-hover:translate-x-1" aria-hidden>→</span>
        </button>

        <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-500">
          🔒 Tus datos se procesan localmente en tu navegador. No se sube nada a ningún servidor.
        </p>
      </main>
    </div>
  );
}
