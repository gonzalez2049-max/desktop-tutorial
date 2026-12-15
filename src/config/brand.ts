// Identidad institucional centralizada de la plataforma UBPC Integra (HUAP).
// Punto único de verdad para nombre, textos institucionales, logo y colores de
// marca. Cambiar aquí propaga a toda la aplicación y a los informes.

/** Ruta del logo institucional (escudo HUAP + Unidad de Buenas Prácticas Clínicas). */
const base = import.meta.env.BASE_URL || '/';

export const BRAND = {
  /** Nombre del portal. */
  name: 'UBPC Integra',
  /** Subtítulo / descriptor corto. */
  subtitle: 'Gestión integrada de buenas prácticas clínicas.',
  /** Identificación institucional compacta (encabezado / menú). */
  institutionLine: 'Unidad de Buenas Prácticas Clínicas | HUAP',
  /** Unidad responsable (informes). */
  unitName: 'Unidad de Buenas Prácticas Clínicas',
  /** Departamento (informes). */
  departmentName: 'Departamento en Gestión de Procesos Clínicos – Asistenciales',
  /** Institución completa (campo «Institución» de los informes). */
  institutionFullName: 'Hospital de Urgencia Asistencia Pública',
  /** Pie de página institucional. */
  footer: 'UBPC Integra · Unidad de Buenas Prácticas Clínicas · HUAP',
  /** Logo (PNG transparente) para la interfaz. */
  logo: `${base}logo-ubpc.png`,
  /** Escudo cuadrado (favicon / marca compacta). */
  crest: `${base}favicon-ubpc.png`,
} as const;

/**
 * Color institucional de la plataforma (verde oscuro) y sus tonos. NO incluye
 * los colores de cumplimiento (verde/ámbar/rojo del semáforo), que se mantienen
 * en `palette.ts` sin cambios porque dependen de las metas y rangos definidos.
 */
export const BRAND_COLORS = {
  primary: '#103D30', // verde oscuro institucional (franjas, encabezados)
  primaryDark: '#0C2E24',
  accent: '#1F7A54', // verde medio para acentos/enlaces
  tint: '#E7F0EC', // verde muy tenue (bandas, chips)
  soft: '#F3F8F5', // fondo verde casi blanco
  ink: '#14211C', // texto principal
  muted: '#5B6B63', // texto secundario
  line: '#D8E3DC', // bordes suaves
  white: '#FFFFFF',
} as const;

/** Tipo de informe institucional (franja derecha del encabezado). */
export type ReportKind = 'auditoria' | 'seguimiento' | 'indicadores' | 'consolidado';

const REPORT_KIND_LABEL: Record<ReportKind, string> = {
  auditoria: 'INFORME DE AUDITORÍA',
  seguimiento: 'INFORME DE SEGUIMIENTO',
  indicadores: 'INFORME DE INDICADORES',
  consolidado: 'INFORME CONSOLIDADO',
};

/** Etiqueta en mayúsculas del tipo de informe para el encabezado. */
export function reportKindLabel(kind: ReportKind): string {
  return REPORT_KIND_LABEL[kind];
}
