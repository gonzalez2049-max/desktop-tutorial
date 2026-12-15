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
 * Portada de bienvenida: primera pantalla antes de entrar al flujo de informes.
 * Identidad institucional UBPC Integra (verde HUAP) con el escudo de la Unidad.
 */
export default function Welcome({ onStart }: WelcomeProps) {
  return (
    <div
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-16 text-center"
      style={{ background: 'radial-gradient(1200px 620px at 50% -12%, #1d6049 0%, #103D30 46%, #0b2a21 100%)' }}
    >
      {/* Trama de puntos sutil + halo superior, sin sobrecargar. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[-18%] -z-10 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-emerald-400/10 blur-3xl" />

      <main className="flex w-full max-w-xl flex-col items-center gap-7">
        {/* Escudo institucional sobre tarjeta blanca. */}
        <div className="rounded-[26px] bg-white p-5 shadow-2xl ring-1 ring-black/5">
          <BrandLogo variant="full" size={116} />
        </div>

        <div className="flex flex-col items-center gap-3">
          <h1 className="text-5xl font-black tracking-tight text-white sm:text-6xl">{BRAND.name}</h1>
          {/* Divisor de acento. */}
          <span aria-hidden className="h-1 w-16 rounded-full bg-gradient-to-r from-emerald-300 to-emerald-500" />
          <p className="text-lg font-semibold text-emerald-100 sm:text-xl">{BRAND.subtitle}</p>
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-100/80 ring-1 ring-white/15">
            {BRAND.institutionLine}
          </p>
        </div>

        <p className="max-w-lg text-balance text-base leading-relaxed text-emerald-50/80">
          Convierte tus planillas de auditoría clínica en informes institucionales —cumplimiento,
          vigilancia epidemiológica y tableros consolidados— en minutos y sin fórmulas.
        </p>

        <ul className="flex flex-wrap items-center justify-center gap-2.5">
          {FEATURES.map((f) => (
            <li key={f.label} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-1.5 text-sm font-semibold text-white shadow-sm backdrop-blur transition hover:bg-white/[0.14]">
              <span className="text-base" aria-hidden>{f.icon}</span>
              {f.label}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={onStart}
          className="group mt-2 inline-flex items-center gap-2.5 rounded-2xl bg-white px-10 py-4 text-base font-bold text-nex-800 shadow-xl shadow-black/20 transition hover:-translate-y-0.5 hover:bg-emerald-50 focus:outline-none focus:ring-4 focus:ring-white/40"
        >
          Comenzar
          <span className="transition group-hover:translate-x-1" aria-hidden>→</span>
        </button>

        <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-emerald-100/70">
          🔒 Tus datos se procesan localmente en tu navegador. No se sube nada a ningún servidor.
        </p>
      </main>
    </div>
  );
}
