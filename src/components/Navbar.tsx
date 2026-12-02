import React, { useRef, useState } from 'react';
import {
  Check,
  Download,
  Menu,
  Moon,
  Pencil,
  Printer,
  RotateCcw,
  Sun,
  Upload,
  X,
} from 'lucide-react';
import { ThemeMode } from '../hooks/useTheme';

interface NavbarProps {
  brandName: string;
  isEditMode: boolean;
  onToggleEditMode: () => void;
  onResetDefault: () => void;
  onExportJson: () => void;
  onImportJson: (file: File) => void;
  saveNotice: string | null;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: '#portada', label: 'Portada' },
  { href: '#institucion', label: 'Institución' },
  { href: '#actividades', label: 'Actividades' },
  { href: '#evidencias', label: 'Evidencias' },
  { href: '#conclusiones', label: 'Conclusiones' },
];

export const Navbar: React.FC<NavbarProps> = ({
  brandName,
  isEditMode,
  onToggleEditMode,
  onResetDefault,
  onExportJson,
  onImportJson,
  saveNotice,
  theme,
  onToggleTheme,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const importInputRef = useRef<HTMLInputElement | null>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleImportChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImportJson(file);
    }
    e.target.value = '';
  };

  return (
    <header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur-sm border-b border-line transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand wordmark (single text element) */}
        <a
          href="#portada"
          className="text-base sm:text-lg font-bold tracking-tight text-ink whitespace-nowrap shrink-0 hover:text-cobalt-ink transition-colors"
        >
          {brandName}
        </a>

        {/* Zone 2: Desktop smooth navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-ink-muted"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-ink hover:underline underline-offset-4 decoration-cobalt-ink transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
            aria-pressed={theme === 'dark'}
            title={theme === 'dark' ? 'Tema claro' : 'Tema oscuro'}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-medium border border-line bg-elevated text-ink-secondary hover:border-line-strong hover:text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
                <span className="hidden xl:inline">Claro</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-cobalt-ink shrink-0" aria-hidden="true" />
                <span className="hidden xl:inline">Oscuro</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onToggleEditMode}
            aria-pressed={isEditMode}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isEditMode
                ? 'bg-accent-soft text-cobalt-ink border-cobalt'
                : 'bg-elevated text-ink-secondary border-line hover:border-line-strong hover:text-ink'
            }`}
          >
            {isEditMode ? (
              <>
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Listo</span>
              </>
            ) : (
              <>
                <Pencil className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Editar texto</span>
              </>
            )}
          </button>

          <a
            href="#anexos"
            className="hidden sm:inline-flex items-center px-3 py-2 rounded-lg text-xs sm:text-sm font-medium text-ink-secondary border border-line bg-elevated hover:border-line-strong hover:text-ink transition-colors whitespace-nowrap shrink-0"
          >
            Anexos
          </a>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium text-white bg-cobalt hover:bg-cobalt-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Imprimir informe</span>
            <span className="sm:hidden">Imprimir</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg border border-line bg-elevated text-ink-secondary hover:text-ink hover:bg-muted-surface cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-line bg-canvas px-4 py-3 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-ink-secondary hover:bg-muted-surface hover:text-cobalt-ink"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#anexos"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-sm font-medium text-ink-secondary hover:bg-muted-surface hover:text-cobalt-ink"
          >
            Anexos
          </a>
        </div>
      )}

      {/* Subtle Edit Mode Helper Bar */}
      {(isEditMode || saveNotice) && (
        <div className="no-print border-t border-cobalt-border bg-subtle px-4 sm:px-6 lg:px-8 py-2">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3 text-ink-secondary">
              {isEditMode ? (
                <span>
                  Modo edición activo: haz clic sobre cualquier texto para editarlo. Los cambios se
                  guardan localmente en este navegador.
                </span>
              ) : (
                <span className="text-cobalt-ink font-medium">{saveNotice}</span>
              )}
              {isEditMode && saveNotice && (
                <span className="text-cobalt-ink font-medium">· {saveNotice}</span>
              )}
            </div>
            {isEditMode && (
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onExportJson}
                  className="inline-flex items-center gap-1.5 text-cobalt-ink hover:underline underline-offset-4 font-medium whitespace-nowrap cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Exportar respaldo (.json)</span>
                </button>
                <input
                  ref={importInputRef}
                  type="file"
                  accept=".json,application/json"
                  onChange={handleImportChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => importInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 text-ink-secondary hover:text-ink font-medium whitespace-nowrap cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Importar (.json)</span>
                </button>
                <button
                  type="button"
                  onClick={onResetDefault}
                  className="inline-flex items-center gap-1.5 text-ink-muted hover:text-ink font-medium whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Restaurar originales</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
