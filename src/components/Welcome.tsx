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
      style={{ background: 'radial-gradient(1200px 600px at 50% -10%, #1b5a44 0%, #103D30 45%, #0c2e24 100%)' }}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '22px 22px' }} />

      <div className="flex flex-col items-center gap-6">
        <BrandLogo variant="full" size={132} onCard />

        <div className="space-y-2">
          <h1 className="text-5xl font-black tracking-tight text-white sm:text-6xl">{BRAND.name}</h1>
          <p className="text-lg font-semibold text-emerald-200 sm:text-xl">{BRAND.subtitle}</p>
          <p className="text-sm font-medium uppercase tracking-wide text-emerald-100/70">{BRAND.institutionLine}</p>
        </div>

        <p className="max-w-xl text-balance text-base leading-relaxed text-emerald-50/85">
          Convierte tus planillas de auditoría clínica en informes institucionales —cumplimiento,
          vigilancia epidemiológica y tableros consolidados— en minutos y sin fórmulas.
        </p>

        <ul className="flex flex-wrap items-center justify-center gap-2.5">
          {FEATURES.map((f) => (
            <li key={f.label} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-white shadow-sm backdrop-blur">
              <span>{f.icon}</span>
              {f.label}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={onStart}
          className="group mt-3 inline-flex items-center gap-2 rounded-2xl bg-white px-9 py-3.5 text-base font-bold text-nex-800 shadow-xl transition hover:bg-emerald-50 focus:outline-none focus:ring-4 focus:ring-white/40"
        >
          Comenzar
          <span className="transition group-hover:translate-x-0.5">→</span>
        </button>

        <p className="mt-2 text-xs text-emerald-100/70">
          🔒 Tus datos se procesan localmente en tu navegador. No se sube nada a ningún servidor.
        </p>
      </div>
    </div>
  );
}
