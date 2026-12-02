import React, { useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';

interface GlobalSearchBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  matchedActivities: number;
  totalActivities: number;
  matchedEvidences: number;
  totalEvidences: number;
}

export const GlobalSearchBar: React.FC<GlobalSearchBarProps> = ({
  query,
  onQueryChange,
  matchedActivities,
  totalActivities,
  matchedEvidences,
  totalEvidences,
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const hasQuery = query.trim().length > 0;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && document.activeElement === inputRef.current && query) {
        onQueryChange('');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [query, onQueryChange]);

  return (
    <div className="no-print bg-subtle border-b border-line py-3 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-2xl">
          <Search
            className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Búsqueda global en actividades y evidencias (ej. impresoras, Cat6, RAM, semana 3)..."
            aria-label="Búsqueda global en actividades y evidencias"
            className="w-full pl-10 pr-10 py-2 text-xs sm:text-sm rounded-lg border border-line bg-elevated text-ink placeholder:text-ink-muted focus:outline-none focus:border-cobalt-ink transition-colors"
          />
          {hasQuery && (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              aria-label="Limpiar búsqueda global"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-ink-muted hover:text-ink hover:bg-muted-surface cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted tabular-nums shrink-0">
          {hasQuery ? (
            <>
              <span>
                Resultados:{' '}
                <strong className="text-ink font-semibold">{matchedActivities}</strong> de{' '}
                {totalActivities} actividades ·{' '}
                <strong className="text-ink font-semibold">{matchedEvidences}</strong> de{' '}
                {totalEvidences} evidencias
              </span>
              <div className="flex items-center gap-2">
                <a
                  href="#actividades"
                  className="font-medium text-cobalt-ink hover:underline underline-offset-4 whitespace-nowrap"
                >
                  Ir a Actividades
                </a>
                <span aria-hidden="true" className="text-line-strong">
                  ·
                </span>
                <a
                  href="#evidencias"
                  className="font-medium text-cobalt-ink hover:underline underline-offset-4 whitespace-nowrap"
                >
                  Ir a Evidencias
                </a>
              </div>
            </>
          ) : (
            <span>
              Filtra en tiempo real {totalActivities} registros semanales y {totalEvidences} fichas
              de evidencia
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
