// Plantilla institucional centralizada de informes UBPC Integra.
//
// Punto único de verdad para la identidad de TODOS los informes: encabezado
// institucional (franja verde en dos secciones), tipo de informe, título,
// descripción y la tabla de identificación. Lo consumen la vista previa en
// pantalla y las exportaciones a PDF y Word, de modo que cambiar aquí actualiza
// los tres a la vez. No altera datos, cálculos ni metas.

import type { AnalysisResult } from '../types';
import { resolveProgramConfig } from '../utils/programConfig';
import { analysisTypeLabel, reportTypeLabel } from './options';
import { BRAND, BRAND_COLORS, reportKindLabel, type ReportKind } from './brand';

/** Colores de la plantilla de informes (verde institucional + neutros). */
export const REPORT_COLORS = {
  primary: BRAND_COLORS.primary, // #103D30 — franja/encabezados de tabla
  primaryDark: BRAND_COLORS.primaryDark,
  accent: BRAND_COLORS.accent,
  tint: BRAND_COLORS.tint, // bandas / filas resaltadas
  ink: '#14211c',
  muted: '#5b6b63',
  faint: '#8a988f',
  line: '#d8e3dc',
  white: '#ffffff',
  altRow: '#f4f8f5',
} as const;

/** Una fila de la tabla de identificación. */
export interface IdRow {
  label: string;
  value: string;
}

/** Identidad completa de un informe, lista para renderizar en cualquier medio. */
export interface ReportMeta {
  kind: ReportKind;
  /** Etiqueta del tipo de informe (franja derecha), p. ej. INFORME DE AUDITORÍA. */
  kindLabel: string;
  /** Encabezado izquierdo: unidad + departamento. */
  headerLeft: readonly [string, string];
  /** Título principal del informe. */
  title: string;
  /** Breve descripción del propósito del documento. */
  description: string;
  /** Folio único. */
  folio: string;
  /** Tabla de identificación (ya sin los campos vacíos / no aplicables). */
  rows: IdRow[];
  /** Nombre base para el archivo de descarga. */
  fileBase: string;
}

/** Fecha de emisión legible (es-CL). */
function emittedToday(): string {
  return new Date().toLocaleDateString('es-CL', { day: '2-digit', month: 'long', year: 'numeric' });
}

/** Folio único del informe: PREFIJO-AAAA-MMDD. Prefijo desde el programa. */
export function reportFolio(a: AnalysisResult, now = new Date()): string {
  const program = resolveProgramConfig(a.config);
  const prefix = (program.programName || 'UBPC').replace(/[^A-Za-z0-9]/g, '').slice(0, 4).toUpperCase() || 'UBPC';
  return `${prefix}-${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
}

/** Tipo de informe según el análisis (vigilancia → indicadores; resto → auditoría). */
export function reportKindFor(a: AnalysisResult): ReportKind {
  if (a.surveillance) return 'indicadores';
  return 'auditoria';
}

/**
 * Construye la identidad institucional del informe. Los campos de la tabla que
 * no correspondan al tipo de informe se omiten automáticamente.
 */
export function buildReportMeta(a: AnalysisResult, fileName: string, opts: { kind?: ReportKind } = {}): ReportMeta {
  const program = resolveProgramConfig(a.config);
  const kind = opts.kind ?? reportKindFor(a);
  const title = program.programName && program.programName.length > 2 ? program.programName : reportTypeLabel(a.config.reportType);
  const description = (program.executiveBaseText || '').split('.').slice(0, 1).join('.').trim();
  const folio = reportFolio(a);
  const isSurveillance = !!a.surveillance;

  const raw: (IdRow | null)[] = [
    { label: 'Institución', value: program.institutionName || BRAND.institutionFullName },
    { label: 'Programa', value: title },
    program.unitName ? { label: 'Unidad', value: program.unitName } : null,
    program.responsibleName ? { label: 'Responsable', value: program.responsibleName } : null,
    { label: 'Período', value: analysisTypeLabel(a.config.analysisType) },
    { label: 'Emitido', value: emittedToday() },
    // La meta de cumplimiento no aplica a los informes de vigilancia (tasas).
    isSurveillance ? null : { label: 'Meta', value: `${a.config.goal}%` },
    { label: 'Folio', value: folio },
    fileName ? { label: 'Archivo', value: fileName } : null,
  ];
  const rows = raw.filter((r): r is IdRow => r !== null && r.value.trim() !== '' && r.value.trim() !== '—');

  const fileBase = (fileName ? fileName.replace(/\.[^.]+$/, '') : title).replace(/[^A-Za-z0-9_-]+/g, '_');

  return {
    kind,
    kindLabel: reportKindLabel(kind),
    headerLeft: [BRAND.unitName, BRAND.departmentName],
    title: title + (description ? '' : ''),
    description: description ? description + '.' : '',
    folio,
    rows,
    fileBase,
  };
}
