import { useMemo, useState } from 'react';
import Stepper from './components/Stepper';
import Home from './components/Home';
import AuditPicker from './components/AuditPicker';
import FileUpload from './components/FileUpload';
import ColumnReview from './components/ColumnReview';
import DataPreview from './components/DataPreview';
import Wizard from './components/wizard/Wizard';
import AnalysisView from './components/analysis/AnalysisView';
import DashboardUpload from './components/dashboard/DashboardUpload';
import ConsolidatedDashboard from './components/dashboard/ConsolidatedDashboard';
import ComparativeView from './components/comparative/ComparativeView';
import MultiFileChooser from './components/MultiFileChooser';
import { analyzePeriods, type ComparativePeriod } from './utils/comparative';
import { mergeWorkbooksByUnit } from './utils/excelParser';
import BrandLogo from './components/BrandLogo';
import { BRAND } from './config/brand';
import Welcome from './components/Welcome';
import BackBar from './components/BackBar';
import OtrosInformes from './components/otros/OtrosInformes';
import AdminGate from './components/admin/AdminGate';
import AdminPanel from './components/admin/AdminPanel';
import { isAdmin } from './utils/adminConfig';
import { getProgramConfig } from './utils/programConfig';
import type { RawModule } from './utils/consolidatedDashboard';
import type { DetectedColumn, ParsedWorkbook, ReportConfig, ReportType } from './types';

type Stage =
  | 'welcome'
  | 'home'
  | 'audit'
  | 'admin'
  | 'upload'
  | 'review'
  | 'wizard'
  | 'generating'
  | 'result'
  | 'dashboard-upload'
  | 'dashboard'
  | 'multi-choice'
  | 'comparative'
  | 'otros';

const STEPS = [
  { key: 'home', label: 'Programa' },
  { key: 'upload', label: 'Subir Excel' },
  { key: 'review', label: 'Leer datos' },
  { key: 'wizard', label: 'Configurar' },
  { key: 'result', label: 'Reporte' },
];

const STAGE_INDEX: Record<Stage, number> = { welcome: 0, home: 0, audit: 0, admin: 0, upload: 1, review: 2, wizard: 3, generating: 3, result: 4, 'dashboard-upload': 1, dashboard: 4, 'multi-choice': 1, comparative: 4, otros: 0 };

export default function App() {
  const [stage, setStage] = useState<Stage>('welcome');
  // Pila de navegación: permite «Volver atrás» a la pantalla anterior real
  // conservando todo el estado (archivos, columnas, configuración).
  const [history, setHistory] = useState<Stage[]>([]);
  const [reportType, setReportType] = useState<ReportType | null>(null);
  const [auditId, setAuditId] = useState<string | undefined>(undefined);
  const [adminAuthed, setAdminAuthed] = useState(false);
  const [workbook, setWorkbook] = useState<ParsedWorkbook | null>(null);
  const [config, setConfig] = useState<ReportConfig | null>(null);
  const [dashboardRaw, setDashboardRaw] = useState<RawModule[] | null>(null);
  const [comparative, setComparative] = useState<ComparativePeriod[] | null>(null);
  const [multiWbs, setMultiWbs] = useState<ParsedWorkbook[] | null>(null);
  const [consolidatedByUnit, setConsolidatedByUnit] = useState(false);
  const [emptyUnits, setEmptyUnits] = useState<string[]>([]);

  /** Navega hacia adelante recordando la pantalla actual. */
  const go = (next: Stage) => {
    setHistory((h) => [...h, stage]);
    setStage(next);
  };
  /** Vuelve a la pantalla anterior real (sin perder datos). */
  const goBack = () => {
    setHistory((h) => {
      if (h.length === 0) {
        setStage('home');
        return h;
      }
      setStage(h[h.length - 1]);
      return h.slice(0, -1);
    });
  };
  /** Vuelve al inicio (selector de programas) conservando los datos cargados. */
  const goHome = () => {
    setHistory([]);
    setStage('home');
  };

  /** Reinicia por completo (empezar de nuevo): borra datos y navegación. */
  const reset = () => {
    setHistory([]);
    setStage('home');
    setReportType(null);
    setAuditId(undefined);
    setWorkbook(null);
    setConfig(null);
    setDashboardRaw(null);
    setComparative(null);
    setMultiWbs(null);
    setConsolidatedByUnit(false);
    setEmptyUnits([]);
  };

  const handleSelectProgram = (rt: ReportType) => {
    setReportType(rt);
    setAuditId(undefined);
    // Módulo genérico independiente.
    if (rt === 'Personalizado') { go('otros'); return; }
    // Programas con sub-auditorías (p. ej. IAAS) piden primero la auditoría.
    if (getProgramConfig(rt).audits?.length) go('audit');
    else go('upload');
  };

  const handleSelectAudit = (id: string) => {
    setAuditId(id);
    go('upload');
  };

  const handleParsed = (wb: ParsedWorkbook) => {
    setConsolidatedByUnit(false);
    setEmptyUnits([]);
    setWorkbook(wb);
    go('review');
  };

  /** Varios archivos → selector: comparar meses o consolidar por unidad. */
  const handleParsedMany = (wbs: ParsedWorkbook[]) => {
    if (!reportType) return;
    setMultiWbs(wbs);
    go('multi-choice');
  };

  /** Selector → comparativo mensual (cada archivo es un mes). Se omiten los vacíos. */
  const handleChooseMonths = () => {
    if (!reportType || !multiWbs) return;
    const withData = multiWbs.filter((w) => w.rows.length > 0);
    if (withData.length === 0) return;
    setComparative(analyzePeriods(withData, reportType, auditId));
    go('comparative');
  };

  /** Selector → informe consolidado por unidad (cada archivo es una unidad). */
  const handleChooseUnits = (unitByFile: Record<string, string>) => {
    if (!reportType || !multiWbs) return;
    const withData = multiWbs.filter((w) => w.rows.length > 0);
    if (withData.length === 0) return;
    // Unidades cuyo archivo llegó vacío: se listan como «no auditó», sin datos.
    const empties = multiWbs
      .filter((w) => w.rows.length === 0)
      .map((w) => unitByFile[w.fileName]?.trim() || w.fileName.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim() || w.fileName);
    setEmptyUnits(empties);
    setConsolidatedByUnit(true);
    setWorkbook(mergeWorkbooksByUnit(withData, reportType, auditId, unitByFile));
    go('review');
  };

  const handleColumns = (columns: DetectedColumn[]) => {
    if (workbook) setWorkbook({ ...workbook, columns });
  };

  const handleWizardComplete = (cfg: ReportConfig) => {
    if (!workbook) return;
    setConfig({ ...cfg, auditId, consolidatedByUnit, emptyUnits: consolidatedByUnit ? emptyUnits : undefined });
    // La pantalla anterior real del reporte es el asistente.
    setHistory((h) => [...h, 'wizard']);
    setStage('generating');
    setTimeout(() => setStage('result'), 500);
  };

  const currentStep = useMemo(() => STAGE_INDEX[stage], [stage]);

  // Portada de bienvenida: pantalla completa, sin encabezado ni pasos.
  if (stage === 'welcome') return <Welcome onStart={() => go('home')} />;

  const showStepper = stage !== 'otros' && stage !== 'dashboard' && stage !== 'dashboard-upload' && stage !== 'comparative' && stage !== 'multi-choice' && stage !== 'admin';

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/85 shadow-soft backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <button type="button" onClick={goHome} className="flex items-center gap-2.5" title="Volver al inicio">
            <BrandLogo size={36} />
            <div className="text-left">
              <p className="text-lg font-extrabold leading-none text-nex-800">{BRAND.name}</p>
              <p className="text-xs text-slate-500">{BRAND.institutionLine}</p>
            </div>
          </button>
          {showStepper && <Stepper steps={STEPS} current={currentStep} />}
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8">
        {stage !== 'otros' && stage !== 'admin' && stage !== 'home' && <BackBar onBack={goBack} onHome={goHome} canBack={history.length > 0} showHome />}

        {stage === 'home' && <Home onSelect={handleSelectProgram} onAdmin={() => go('admin')} />}

        {stage === 'admin' && (
          isAdmin() || adminAuthed
            ? <AdminPanel onExit={goHome} onLogout={() => { setAdminAuthed(false); goHome(); }} />
            : <AdminGate onEnter={() => setAdminAuthed(true)} onCancel={goBack} />
        )}

        {stage === 'audit' && reportType && (
          <AuditPicker
            programName={getProgramConfig(reportType).programName}
            programLogo={getProgramConfig(reportType).logo}
            audits={getProgramConfig(reportType).audits ?? []}
            onSelect={handleSelectAudit}
            onBack={goBack}
            onDashboard={reportType === 'IAAS' ? () => go('dashboard-upload') : undefined}
          />
        )}

        {stage === 'dashboard-upload' && (
          <DashboardUpload
            onReady={(raw) => { setDashboardRaw(raw); go('dashboard'); }}
            onBack={goBack}
            initial={dashboardRaw ?? undefined}
          />
        )}

        {stage === 'dashboard' && dashboardRaw && (
          <ConsolidatedDashboard
            raw={dashboardRaw}
            onReset={reset}
            onEditUploads={() => go('dashboard-upload')}
          />
        )}

        {stage === 'otros' && <OtrosInformes onExit={goHome} />}

        {stage === 'upload' && reportType && <FileUpload onParsed={handleParsed} onParsedMany={handleParsedMany} onBack={goBack} reportType={reportType} auditId={auditId} />}

        {stage === 'multi-choice' && multiWbs && (
          <MultiFileChooser workbooks={multiWbs} onMonths={handleChooseMonths} onUnits={handleChooseUnits} onBack={goBack} />
        )}

        {stage === 'comparative' && comparative && reportType && (
          <ComparativeView initialPeriods={comparative} reportType={reportType} onReset={reset} onAddMore={goBack} />
        )}

        {stage === 'review' && workbook && (
          <ColumnReview
            columns={workbook.columns}
            onChange={handleColumns}
            onConfirm={() => go('wizard')}
            onBack={goBack}
            reportType={reportType ?? undefined}
            auditId={auditId}
            preview={<DataPreview workbook={workbook} />}
          />
        )}

        {stage === 'wizard' && workbook && reportType && (
          <Wizard
            reportType={reportType}
            auditId={auditId}
            workbook={workbook}
            onComplete={handleWizardComplete}
            onBack={goBack}
            initialConfig={config ?? undefined}
          />
        )}

        {stage === 'generating' && (
          <div className="flex flex-col items-center justify-center gap-4 py-24">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-nex-200 border-t-nex-600" />
            <p className="text-lg font-semibold text-slate-700">Generando tu reporte…</p>
            <p className="text-sm text-slate-400">Leyendo el Excel y aplicando tu configuración.</p>
          </div>
        )}

        {stage === 'result' && config && workbook && (
          <AnalysisView workbook={workbook} config={config} fileName={workbook.fileName} onReset={reset} onEdit={() => go('wizard')} />
        )}
      </main>

      <footer className="border-t border-slate-200/70 py-6 text-center text-xs text-slate-500">
        {BRAND.footer} · Tus datos se procesan localmente en tu navegador.
      </footer>
    </div>
  );
}
