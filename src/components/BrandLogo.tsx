import { BRAND } from '../config/brand';

interface BrandLogoProps {
  /** Alto del logo en px. */
  size?: number;
  className?: string;
  /** 'crest' = escudo cuadrado (compacto); 'full' = logo completo con texto. */
  variant?: 'crest' | 'full';
  /** Envuelve el logo en una tarjeta blanca (para fondos oscuros). */
  onCard?: boolean;
}

/**
 * Marca institucional UBPC Integra: escudo HUAP «Unidad de Buenas Prácticas
 * Clínicas». Imagen con fondo transparente; sobre fondos oscuros usar `onCard`.
 */
export default function BrandLogo({ size = 40, className = '', variant = 'crest', onCard = false }: BrandLogoProps) {
  const src = variant === 'full' ? BRAND.logo : BRAND.crest;
  const img = (
    <img
      src={src}
      alt={`${BRAND.name} · ${BRAND.institutionLine}`}
      style={{ height: size, width: 'auto', display: 'block' }}
      className={className}
    />
  );
  if (!onCard) return img;
  return (
    <span
      className="inline-flex items-center justify-center rounded-2xl bg-white shadow-sm"
      style={{ padding: Math.round(size * 0.18) }}
    >
      {img}
    </span>
  );
}
