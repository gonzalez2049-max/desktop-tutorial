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
 * Portada de bienvenida: fondo verde-esmeralda vibrante con orbes de color y un
 * panel central tipo vidrio que enmarca el escudo institucional (logo con fondo
 * transparente) y el acceso. Identidad UBPC Integra (HUAP).
 */
export default function Welcome({ onStart }: WelcomeProps) {
  return (
    <div
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-14"
      style={{ background: 'linear-gradient(135deg, #0f9d6b 0%, #108a63 28%, #0f6b50 60%, #103D30 100%)' }}
    >
      {/* Orbes de color + trama: profundidad y aire innovador, sin sobrecargar. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-emerald-300/30 blur-3xl" />
        <div className="absolute -right-28 top-1/4 h-[380px] w-[380px] rounded-full bg-teal-300/25 blur-3xl" />
        <div className="absolute -bottom-32 left-1/3 h-[420px] w-[420px] rounded-full bg-aqua-400/20 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '26px 26px' }} />
      </div>

      {/* Panel central tipo vidrio. */}
      <main className="relative flex w-full max-w-xl flex-col items-center gap-6 rounded-[32px] border border-white/60 bg-white/80 px-8 py-10 text-center shadow-2xl shadow-emerald-950/20 backdrop-blur-xl sm:px-12">
        {/* Halo suave detrás del escudo. */}
        <div className="relative flex items-center justify-center">
          <div aria-hidden className="absolute h-44 w-44 rounded-full bg-gradient-to-br from-emerald-200/60 to-teal-200/50 blur-2xl" />
          <BrandLogo variant="full" size={150} className="relative" />
        </div>

        <div className="flex flex-col items-center gap-3">
          <h1 className="text-5xl font-black tracking-tight text-nex-800 sm:text-6xl">{BRAND.name}</h1>
          <span aria-hidden className="h-1.5 w-24 rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500" />
          <p className="text-lg font-bold text-nex-700 sm:text-xl">{BRAND.subtitle}</p>
          <p className="inline-flex items-center gap-2 rounded-full bg-nex-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-nex-700 ring-1 ring-nex-100">
            {BRAND.institutionLine}
          </p>
        </div>

        <p className="max-w-md text-balance text-[15px] leading-relaxed text-slate-600">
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
          className="btn-primary group mt-1 rounded-2xl px-10 py-4 text-base shadow-lg shadow-emerald-900/20 transition hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-emerald-300/40"
        >
          Comenzar
          <span className="transition group-hover:translate-x-1" aria-hidden>→</span>
        </button>

        <p className="inline-flex items-center gap-1.5 text-xs text-slate-500">
          🔒 Tus datos se procesan localmente en tu navegador. No se sube nada a ningún servidor.
        </p>
      </main>
    </div>
  );
}
