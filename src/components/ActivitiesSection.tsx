import React, { useMemo, useState } from 'react';
import { Plus, Search, Trash2, X } from 'lucide-react';
import { ActivityCategory, PortfolioData, WeeklyLogItem } from '../types/portfolio';
import { matchesWeeklyLogItem, normalizeQuery } from '../utils/searchFilter';
import { EditableText } from './EditableText';

interface ActivitiesSectionProps {
  actividades: PortfolioData['actividades'];
  isEditMode: boolean;
  globalQuery: string;
  onClearGlobalQuery: () => void;
  onUpdateActividades: (patch: Partial<PortfolioData['actividades']>) => void;
  onUpdateFuncion: (index: number, val: string) => void;
  onUpdateHerramienta: (index: number, patch: { grupo?: string; detalle?: string }) => void;
  onUpdateBitacoraItem: (id: string, patch: Partial<WeeklyLogItem>) => void;
  onAddBitacoraItem: (item: WeeklyLogItem) => void;
  onDeleteBitacoraItem: (id: string) => void;
}

const CATEGORIES: ('Todas' | ActivityCategory)[] = [
  'Todas',
  'Hardware y PC',
  'Impresoras',
  'Redes y Routers',
  'Atención Administrativa',
];

export const ActivitiesSection: React.FC<ActivitiesSectionProps> = ({
  actividades,
  isEditMode,
  globalQuery,
  onClearGlobalQuery,
  onUpdateActividades,
  onUpdateFuncion,
  onUpdateHerramienta,
  onUpdateBitacoraItem,
  onAddBitacoraItem,
  onDeleteBitacoraItem,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'Todas' | ActivityCategory>('Todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const [newPeriodo, setNewPeriodo] = useState('Semana 7 · Noviembre 2026');
  const [newActividad, setNewActividad] = useState('');
  const [newCategoria, setNewCategoria] = useState<ActivityCategory>('Hardware y PC');
  const [newDescripcion, setNewDescripcion] = useState('');
  const [newAprendizaje, setNewAprendizaje] = useState('');

  const normalizedGlobal = normalizeQuery(globalQuery);

  const filteredFunciones = useMemo(() => {
    return actividades.funciones
      .map((fn, idx) => ({ fn, idx }))
      .filter(({ fn }) => !normalizedGlobal || fn.toLowerCase().includes(normalizedGlobal));
  }, [actividades.funciones, normalizedGlobal]);

  const filteredHerramientas = useMemo(() => {
    return actividades.herramientas
      .map((item, idx) => ({ item, idx }))
      .filter(
        ({ item }) =>
          !normalizedGlobal ||
          item.grupo.toLowerCase().includes(normalizedGlobal) ||
          item.detalle.toLowerCase().includes(normalizedGlobal),
      );
  }, [actividades.herramientas, normalizedGlobal]);

  const filteredRows = useMemo(() => {
    return actividades.bitacora.filter((row) => {
      const matchesCategory = selectedCategory === 'Todas' || row.categoria === selectedCategory;
      const matchesLocal = matchesWeeklyLogItem(row, searchQuery);
      const matchesGlobal = matchesWeeklyLogItem(row, globalQuery);
      return matchesCategory && matchesLocal && matchesGlobal;
    });
  }, [actividades.bitacora, selectedCategory, searchQuery, globalQuery]);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newActividad.trim() || !newDescripcion.trim()) return;
    onAddBitacoraItem({
      id: `sem-${Date.now()}`,
      periodo: newPeriodo.trim() || 'Registro adicional',
      actividad: newActividad.trim(),
      categoria: newCategoria,
      descripcion: newDescripcion.trim(),
      aprendizaje: newAprendizaje.trim() || 'Aplicación práctica supervisada en campo.',
    });
    setNewActividad('');
    setNewDescripcion('');
    setNewAprendizaje('');
    setShowAddModal(false);
  };

  return (
    <section
      id="actividades"
      className="bg-subtle border-b border-line py-16 sm:py-20 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-3xl space-y-3">
            <EditableText
              as="p"
              isEditMode={isEditMode}
              value={actividades.etiqueta}
              onChange={(val) => onUpdateActividades({ etiqueta: val })}
              multiline={false}
              className="text-sm font-semibold text-cobalt-ink"
            />
            <EditableText
              as="h2"
              isEditMode={isEditMode}
              value={actividades.titulo}
              onChange={(val) => onUpdateActividades({ titulo: val })}
              className="text-2xl sm:text-3xl font-bold tracking-tight text-ink"
            />
          </div>

          {normalizedGlobal && (
            <div className="no-print flex items-center gap-2 text-xs text-ink-secondary">
              <span>
                Filtro activo: <strong className="text-ink">«{globalQuery.trim()}»</strong>
              </span>
              <button
                type="button"
                onClick={onClearGlobalQuery}
                className="font-medium text-cobalt-ink hover:underline underline-offset-4 cursor-pointer"
              >
                Limpiar
              </button>
            </div>
          )}
        </div>

        {/* Side-by-side cards: Responsibilities & Tools */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Functions 01-06 */}
          <div className="rounded-2xl border border-line bg-elevated p-6 sm:p-8 space-y-5">
            <h3 className="text-base font-semibold text-ink">
              Funciones y responsabilidades asumidas
            </h3>
            {filteredFunciones.length === 0 ? (
              <p className="text-sm text-ink-muted py-4">
                Ninguna función coincide con «{globalQuery.trim()}».
              </p>
            ) : (
              <ol className="space-y-4">
                {filteredFunciones.map(({ fn, idx }) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="font-mono text-xs font-semibold text-cobalt-ink tabular-nums pt-0.5 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <EditableText
                      as="p"
                      isEditMode={isEditMode}
                      value={fn}
                      onChange={(val) => onUpdateFuncion(idx, val)}
                      className="text-sm text-ink-secondary leading-relaxed"
                    />
                  </li>
                ))}
              </ol>
            )}
          </div>

          {/* Right: Equipment, tools & software */}
          <div className="rounded-2xl border border-line bg-elevated p-6 sm:p-8 space-y-5">
            <h3 className="text-base font-semibold text-ink">
              Equipos, herramientas y programas utilizados
            </h3>
            {filteredHerramientas.length === 0 ? (
              <p className="text-sm text-ink-muted py-4">
                Ninguna herramienta coincide con «{globalQuery.trim()}».
              </p>
            ) : (
              <div className="divide-y divide-line">
                {filteredHerramientas.map(({ item, idx }) => (
                  <div key={idx} className="py-3.5 first:pt-0 last:pb-0 space-y-1">
                    <EditableText
                      as="p"
                      isEditMode={isEditMode}
                      value={item.grupo}
                      onChange={(val) => onUpdateHerramienta(idx, { grupo: val })}
                      multiline={false}
                      className="text-sm font-semibold text-ink"
                    />
                    <EditableText
                      as="p"
                      isEditMode={isEditMode}
                      value={item.detalle}
                      onChange={(val) => onUpdateHerramienta(idx, { detalle: val })}
                      className="text-sm text-ink-secondary leading-relaxed"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Weekly log table + controls */}
        <div className="rounded-2xl border border-line bg-elevated overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-line space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold text-ink">
                  Bitácora de registro semanal (19 de octubre al 27 de noviembre de 2026)
                </h3>
                <p className="text-xs sm:text-sm text-ink-muted mt-0.5 tabular-nums">
                  {filteredRows.length} de {actividades.bitacora.length} registros mostrados
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(true)}
                className="no-print inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-cobalt text-white text-xs sm:text-sm font-medium hover:bg-cobalt-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Agregar semana/actividad</span>
              </button>
            </div>

            <div className="no-print flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              {/* Filter buttons */}
              <div className="flex flex-wrap items-center gap-1.5 p-1 bg-muted-surface rounded-lg">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-elevated text-cobalt-ink shadow-sm'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search box */}
              <div className="relative w-full lg:w-72">
                <Search
                  className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filtrar por tarea o herramienta..."
                  aria-label="Filtrar bitácora semanal"
                  className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm border border-line rounded-lg bg-canvas text-ink placeholder:text-ink-muted focus:outline-none focus:border-cobalt-ink"
                />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-line bg-subtle/80 text-xs font-semibold text-ink-muted">
                  <th className="py-3.5 px-5 whitespace-nowrap">Fecha o periodo</th>
                  <th className="py-3.5 px-5 min-w-[200px]">Actividad realizada</th>
                  <th className="py-3.5 px-5 min-w-[260px]">Descripción de la actividad</th>
                  <th className="py-3.5 px-5 min-w-[240px]">Aprendizaje obtenido</th>
                  {isEditMode && <th className="py-3.5 px-4 text-right no-print">Acción</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-sm">
                {filteredRows.length === 0 ? (
                  <tr>
                    <td colSpan={isEditMode ? 5 : 4} className="py-10 px-6 text-center text-ink-muted">
                      No se encontraron actividades para el filtro aplicado.
                    </td>
                  </tr>
                ) : (
                  filteredRows.map((row) => (
                    <tr key={row.id} className="hover:bg-subtle/60 transition-colors align-top">
                      <td className="py-4 px-5 whitespace-nowrap tabular-nums">
                        <EditableText
                          as="p"
                          isEditMode={isEditMode}
                          value={row.periodo}
                          onChange={(val) => onUpdateBitacoraItem(row.id, { periodo: val })}
                          className="font-medium text-ink text-xs sm:text-sm block"
                        />
                        <span className="text-xs text-cobalt-ink mt-1 block">{row.categoria}</span>
                      </td>
                      <td className="py-4 px-5">
                        <EditableText
                          as="p"
                          isEditMode={isEditMode}
                          value={row.actividad}
                          onChange={(val) => onUpdateBitacoraItem(row.id, { actividad: val })}
                          className="font-semibold text-ink leading-snug"
                        />
                      </td>
                      <td className="py-4 px-5">
                        <EditableText
                          as="p"
                          isEditMode={isEditMode}
                          value={row.descripcion}
                          onChange={(val) => onUpdateBitacoraItem(row.id, { descripcion: val })}
                          className="text-ink-secondary leading-relaxed"
                        />
                      </td>
                      <td className="py-4 px-5">
                        <EditableText
                          as="p"
                          isEditMode={isEditMode}
                          value={row.aprendizaje}
                          onChange={(val) => onUpdateBitacoraItem(row.id, { aprendizaje: val })}
                          className="text-ink-secondary leading-relaxed"
                        />
                      </td>
                      {isEditMode && (
                        <td className="py-4 px-4 text-right no-print">
                          <button
                            type="button"
                            onClick={() => onDeleteBitacoraItem(row.id)}
                            title="Eliminar fila"
                            aria-label={`Eliminar ${row.actividad}`}
                            className="p-1.5 rounded-md text-ink-muted hover:text-red-500 hover:bg-red-500/10 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add Weekly Activity Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-add-activity-title"
        >
          <div className="w-full max-w-lg rounded-2xl bg-elevated border border-line shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-line">
              <h3 id="modal-add-activity-title" className="text-base font-semibold text-ink">
                Agregar nueva actividad semanal
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                aria-label="Cerrar ventana"
                className="p-1.5 rounded-lg text-ink-muted hover:text-ink hover:bg-muted-surface cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleAddSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-ink-secondary mb-1">
                    Fecha o periodo
                  </label>
                  <input
                    type="text"
                    required
                    value={newPeriodo}
                    onChange={(e) => setNewPeriodo(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-line-strong rounded-lg bg-canvas text-ink focus:outline-none focus:border-cobalt-ink"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-ink-secondary mb-1">
                    Categoría
                  </label>
                  <select
                    value={newCategoria}
                    onChange={(e) => setNewCategoria(e.target.value as ActivityCategory)}
                    className="w-full px-3 py-2 text-sm border border-line-strong rounded-lg bg-canvas text-ink focus:outline-none focus:border-cobalt-ink"
                  >
                    <option value="Hardware y PC">Hardware y PC</option>
                    <option value="Impresoras">Impresoras</option>
                    <option value="Redes y Routers">Redes y Routers</option>
                    <option value="Atención Administrativa">Atención Administrativa</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-ink-secondary mb-1">
                  Actividad realizada
                </label>
                <input
                  type="text"
                  required
                  value={newActividad}
                  onChange={(e) => setNewActividad(e.target.value)}
                  placeholder="Ej. Actualización de equipos en laboratorio"
                  className="w-full px-3 py-2 text-sm border border-line-strong rounded-lg bg-canvas text-ink placeholder:text-ink-muted focus:outline-none focus:border-cobalt-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-ink-secondary mb-1">
                  Descripción de la actividad
                </label>
                <textarea
                  rows={3}
                  required
                  value={newDescripcion}
                  onChange={(e) => setNewDescripcion(e.target.value)}
                  placeholder="Detalla las tareas realizadas y herramientas empleadas..."
                  className="w-full px-3 py-2 text-sm border border-line-strong rounded-lg bg-canvas text-ink placeholder:text-ink-muted focus:outline-none focus:border-cobalt-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-ink-secondary mb-1">
                  Aprendizaje obtenido
                </label>
                <textarea
                  rows={2}
                  value={newAprendizaje}
                  onChange={(e) => setNewAprendizaje(e.target.value)}
                  placeholder="Describe el conocimiento o destreza reforzada..."
                  className="w-full px-3 py-2 text-sm border border-line-strong rounded-lg bg-canvas text-ink placeholder:text-ink-muted focus:outline-none focus:border-cobalt-ink"
                />
              </div>
              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-lg border border-line-strong text-sm font-medium text-ink-secondary hover:bg-muted-surface cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-cobalt text-white text-sm font-medium hover:bg-cobalt-hover cursor-pointer"
                >
                  Guardar actividad
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
