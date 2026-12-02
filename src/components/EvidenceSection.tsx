import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Maximize2, Plus, Trash2, Upload, X } from 'lucide-react';
import { EvidenceItem, PortfolioData } from '../types/portfolio';
import { readAndOptimizeImage } from '../utils/imageUpload';
import { matchesEvidenceItem, normalizeQuery } from '../utils/searchFilter';
import { EditableText } from './EditableText';
import { ImageWithFallback } from './ImageWithFallback';

interface EvidenceSectionProps {
  evidencias: PortfolioData['evidencias'];
  isEditMode: boolean;
  globalQuery: string;
  onClearGlobalQuery: () => void;
  onUpdateEvidenciasHeader: (patch: Partial<PortfolioData['evidencias']>) => void;
  onUpdateEvidenceItem: (id: string, patch: Partial<EvidenceItem>) => void;
  onAddEvidenceItem: (item: EvidenceItem) => void;
  onDeleteEvidenceItem: (id: string) => void;
}

export const EvidenceSection: React.FC<EvidenceSectionProps> = ({
  evidencias,
  isEditMode,
  globalQuery,
  onClearGlobalQuery,
  onUpdateEvidenciasHeader,
  onUpdateEvidenceItem,
  onAddEvidenceItem,
  onDeleteEvidenceItem,
}) => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const [newCategoria, setNewCategoria] = useState('Hardware y PC');
  const [newSemana, setNewSemana] = useState('Semana 6');
  const [newTitulo, setNewTitulo] = useState('');
  const [newDescripcion, setNewDescripcion] = useState('');
  const [newParticipacion, setNewParticipacion] = useState('');
  const [newResultado, setNewResultado] = useState('');
  const [newUbicacion, setNewUbicacion] = useState('Facultad de Humanidades · Universidad de Panamá');
  const [newHerramientas, setNewHerramientas] = useState('');
  const [newImagen, setNewImagen] = useState(
    '/src/assets/images/evidencia_hardware_pc_1795104690952.jpg',
  );
  const uploadInputRef = useRef<HTMLInputElement | null>(null);

  const normalizedGlobal = normalizeQuery(globalQuery);

  const filteredItems = useMemo(
    () => evidencias.items.filter((item) => matchesEvidenceItem(item, globalQuery)),
    [evidencias.items, globalQuery],
  );

  const activeItem = evidencias.items.find((item) => item.id === activeId) || null;

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveId(null);
        setShowAddModal(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const handleNewImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const optimized = await readAndOptimizeImage(file);
      setNewImagen(optimized);
    } catch {
      // ignore
    }
    e.target.value = '';
  };

  const handleCreateEvidence = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitulo.trim() || !newDescripcion.trim()) return;
    onAddEvidenceItem({
      id: `ev-${Date.now()}`,
      imagen: newImagen,
      categoria: newCategoria.trim() || 'Soporte Técnico',
      semana: newSemana.trim() || 'Semana adicional',
      titulo: newTitulo.trim(),
      descripcion: newDescripcion.trim(),
      participacion: newParticipacion.trim() || 'Ejecución directa supervisada en campo.',
      resultado: newResultado.trim() || 'Actividad completada y verificada en sitio.',
      fechaRegistro: 'Noviembre de 2026',
      ubicacion: newUbicacion.trim() || 'Facultad de Humanidades · Universidad de Panamá',
      herramientas: newHerramientas.trim() || 'Herramientas estándar de soporte técnico',
    });
    setNewTitulo('');
    setNewDescripcion('');
    setNewParticipacion('');
    setNewResultado('');
    setNewHerramientas('');
    setShowAddModal(false);
  };

  return (
    <section
      id="evidencias"
      className="bg-canvas border-b border-line py-16 sm:py-20 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-3xl space-y-3">
            <EditableText
              as="p"
              isEditMode={isEditMode}
              value={evidencias.etiqueta}
              onChange={(val) => onUpdateEvidenciasHeader({ etiqueta: val })}
              multiline={false}
              className="text-sm font-semibold text-cobalt-ink"
            />
            <EditableText
              as="h2"
              isEditMode={isEditMode}
              value={evidencias.titulo}
              onChange={(val) => onUpdateEvidenciasHeader({ titulo: val })}
              className="text-2xl sm:text-3xl font-bold tracking-tight text-ink"
            />
            <EditableText
              as="p"
              isEditMode={isEditMode}
              value={evidencias.subtitulo}
              onChange={(val) => onUpdateEvidenciasHeader({ subtitulo: val })}
              className="text-sm sm:text-base text-ink-secondary leading-relaxed"
            />
            {normalizedGlobal && (
              <p className="text-xs text-ink-muted tabular-nums">
                Mostrando {filteredItems.length} de {evidencias.items.length} evidencias para «
                {globalQuery.trim()}» ·{' '}
                <button
                  type="button"
                  onClick={onClearGlobalQuery}
                  className="font-medium text-cobalt-ink hover:underline underline-offset-4 cursor-pointer"
                >
                  Limpiar filtro
                </button>
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="no-print inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-cobalt text-white text-xs sm:text-sm font-medium hover:bg-cobalt-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-end"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Agregar evidencia</span>
          </button>
        </div>

        {/* 2x2 Grid of Evidence Cards */}
        {filteredItems.length === 0 ? (
          <div className="rounded-2xl border border-line bg-subtle p-10 text-center space-y-3">
            <p className="text-sm text-ink-secondary">
              No se encontraron fichas de evidencia que coincidan con «{globalQuery.trim()}».
            </p>
            <button
              type="button"
              onClick={onClearGlobalQuery}
              className="inline-flex items-center px-4 py-2 rounded-lg border border-line-strong bg-elevated text-xs font-medium text-ink hover:border-cobalt-ink hover:text-cobalt-ink cursor-pointer"
            >
              Mostrar todas las evidencias
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {filteredItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col rounded-2xl border border-line bg-elevated overflow-hidden"
            >
              <div className="aspect-[4/3] w-full border-b border-line">
                <ImageWithFallback
                  src={item.imagen}
                  alt={item.titulo}
                  containerClassName="relative w-full h-full bg-muted-surface"
                  className="w-full h-full object-cover"
                  onImageChange={(dataUrl) => onUpdateEvidenceItem(item.id, { imagen: dataUrl })}
                  changeLabel="Cambiar foto"
                  alwaysShowUpload={isEditMode}
                />
              </div>

              <div className="flex-1 flex flex-col justify-between p-6 space-y-4">
                <div className="space-y-3">
                  {/* Unboxed clean metadata line */}
                  <div className="flex items-center gap-2 text-xs font-semibold text-cobalt-ink">
                    <EditableText
                      as="span"
                      isEditMode={isEditMode}
                      value={item.categoria}
                      onChange={(val) => onUpdateEvidenceItem(item.id, { categoria: val })}
                      multiline={false}
                    />
                    <span aria-hidden="true" className="text-line-strong">
                      ·
                    </span>
                    <EditableText
                      as="span"
                      isEditMode={isEditMode}
                      value={item.semana}
                      onChange={(val) => onUpdateEvidenceItem(item.id, { semana: val })}
                      multiline={false}
                    />
                  </div>

                  <EditableText
                    as="h3"
                    isEditMode={isEditMode}
                    value={item.titulo}
                    onChange={(val) => onUpdateEvidenceItem(item.id, { titulo: val })}
                    className="text-lg font-semibold text-ink leading-snug"
                  />

                  <EditableText
                    as="p"
                    isEditMode={isEditMode}
                    value={item.descripcion}
                    onChange={(val) => onUpdateEvidenceItem(item.id, { descripcion: val })}
                    className="text-sm text-ink-secondary leading-relaxed"
                  />

                  <div className="pt-2 border-t border-line space-y-2 text-xs sm:text-sm">
                    <p className="text-ink-secondary leading-relaxed">
                      <span className="font-semibold text-ink">Participación: </span>
                      <EditableText
                        as="span"
                        isEditMode={isEditMode}
                        value={item.participacion}
                        onChange={(val) => onUpdateEvidenceItem(item.id, { participacion: val })}
                      />
                    </p>
                    <p className="text-cobalt-ink font-medium leading-relaxed bg-accent-soft/60 rounded-lg px-3 py-2 border border-cobalt-border">
                      <span className="font-semibold">Resultado: </span>
                      <EditableText
                        as="span"
                        isEditMode={isEditMode}
                        value={item.resultado}
                        onChange={(val) => onUpdateEvidenceItem(item.id, { resultado: val })}
                      />
                    </p>
                  </div>
                </div>

                <div className="no-print flex items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-line bg-canvas text-xs font-medium text-ink-secondary hover:border-cobalt-ink hover:text-cobalt-ink transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Ampliar ficha</span>
                  </button>

                  {isEditMode && evidencias.items.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onDeleteEvidenceItem(item.id)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-red-500 hover:text-red-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Eliminar</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
          </div>
        )}
      </div>

      {/* Detail Lightbox / Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="evidence-modal-title"
          onClick={() => setActiveId(null)}
        >
          <div
            className="w-full max-w-3xl rounded-2xl bg-elevated border border-line shadow-2xl overflow-hidden my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-line">
              <div className="flex items-center gap-2 text-xs font-semibold text-cobalt-ink">
                <span>{activeItem.categoria}</span>
                <span aria-hidden="true" className="text-line-strong">
                  ·
                </span>
                <span>{activeItem.semana}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveId(null)}
                aria-label="Cerrar ficha"
                className="p-1.5 rounded-lg text-ink-muted hover:text-ink hover:bg-muted-surface cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-[16/10] w-full bg-muted-surface border-b border-line">
              <ImageWithFallback
                src={activeItem.imagen}
                alt={activeItem.titulo}
                containerClassName="relative w-full h-full"
                className="w-full h-full object-cover"
                onImageChange={(dataUrl) => onUpdateEvidenceItem(activeItem.id, { imagen: dataUrl })}
                changeLabel="Sustituir fotografía"
                alwaysShowUpload
              />
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <EditableText
                as="h3"
                isEditMode={isEditMode}
                value={activeItem.titulo}
                onChange={(val) => onUpdateEvidenceItem(activeItem.id, { titulo: val })}
                className="text-xl font-bold text-ink"
              />

              <EditableText
                as="p"
                isEditMode={isEditMode}
                value={activeItem.descripcion}
                onChange={(val) => onUpdateEvidenceItem(activeItem.id, { descripcion: val })}
                className="text-sm sm:text-base text-ink-secondary leading-relaxed"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-t border-b border-line text-sm">
                <div>
                  <p className="text-xs font-medium text-ink-muted mb-0.5">Fecha de registro</p>
                  <EditableText
                    as="p"
                    isEditMode={isEditMode}
                    value={activeItem.fechaRegistro}
                    onChange={(val) => onUpdateEvidenceItem(activeItem.id, { fechaRegistro: val })}
                    className="font-medium text-ink"
                  />
                </div>
                <div>
                  <p className="text-xs font-medium text-ink-muted mb-0.5">Ubicación</p>
                  <EditableText
                    as="p"
                    isEditMode={isEditMode}
                    value={activeItem.ubicacion}
                    onChange={(val) => onUpdateEvidenceItem(activeItem.id, { ubicacion: val })}
                    className="font-medium text-ink"
                  />
                </div>
                <div className="sm:col-span-2">
                  <p className="text-xs font-medium text-ink-muted mb-0.5">
                    Herramientas y recursos empleados
                  </p>
                  <EditableText
                    as="p"
                    isEditMode={isEditMode}
                    value={activeItem.herramientas}
                    onChange={(val) => onUpdateEvidenceItem(activeItem.id, { herramientas: val })}
                    className="font-medium text-ink"
                  />
                </div>
              </div>

              <div className="space-y-2.5 text-sm">
                <p className="text-ink-secondary leading-relaxed">
                  <span className="font-semibold text-ink">Participación del practicante: </span>
                  {activeItem.participacion}
                </p>
                <p className="text-cobalt-ink font-medium leading-relaxed bg-accent-soft/60 rounded-lg px-4 py-3 border border-cobalt-border">
                  <span className="font-semibold">Resultado obtenido: </span>
                  {activeItem.resultado}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add New Evidence Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-add-evidence-title"
        >
          <div className="w-full max-w-lg rounded-2xl bg-elevated border border-line shadow-xl overflow-hidden my-8">
            <div className="flex items-center justify-between px-6 py-4 border-b border-line">
              <h3 id="modal-add-evidence-title" className="text-base font-semibold text-ink">
                Agregar nueva ficha de evidencia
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
            <form onSubmit={handleCreateEvidence} className="p-6 space-y-4">
              <div className="flex items-center gap-4">
                <img
                  src={newImagen}
                  alt="Vista previa"
                  className="w-24 h-18 object-cover rounded-lg border border-line shrink-0"
                />
                <div className="space-y-1.5">
                  <input
                    ref={uploadInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleNewImageUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => uploadInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-line-strong text-xs font-medium text-ink-secondary hover:border-cobalt-ink hover:text-cobalt-ink cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Subir fotografía desde dispositivo</span>
                  </button>
                  <p className="text-[11px] text-ink-muted">
                    JPG o PNG. Se guardará en tu navegador.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-ink-secondary mb-1">
                    Categoría
                  </label>
                  <input
                    type="text"
                    required
                    value={newCategoria}
                    onChange={(e) => setNewCategoria(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-line-strong rounded-lg bg-canvas text-ink focus:outline-none focus:border-cobalt-ink"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-ink-secondary mb-1">
                    Semana
                  </label>
                  <input
                    type="text"
                    required
                    value={newSemana}
                    onChange={(e) => setNewSemana(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-line-strong rounded-lg bg-canvas text-ink focus:outline-none focus:border-cobalt-ink"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-secondary mb-1">
                  Título de la evidencia
                </label>
                <input
                  type="text"
                  required
                  value={newTitulo}
                  onChange={(e) => setNewTitulo(e.target.value)}
                  placeholder="Ej. Revisión de laboratorio de informática"
                  className="w-full px-3 py-2 text-sm border border-line-strong rounded-lg bg-canvas text-ink placeholder:text-ink-muted focus:outline-none focus:border-cobalt-ink"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink-secondary mb-1">
                  Descripción del trabajo realizado
                </label>
                <textarea
                  rows={2}
                  required
                  value={newDescripcion}
                  onChange={(e) => setNewDescripcion(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-line-strong rounded-lg bg-canvas text-ink focus:outline-none focus:border-cobalt-ink"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-ink-secondary mb-1">
                    Participación
                  </label>
                  <input
                    type="text"
                    value={newParticipacion}
                    onChange={(e) => setNewParticipacion(e.target.value)}
                    placeholder="Tu rol en la tarea"
                    className="w-full px-3 py-2 text-sm border border-line-strong rounded-lg bg-canvas text-ink placeholder:text-ink-muted focus:outline-none focus:border-cobalt-ink"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-ink-secondary mb-1">
                    Resultado destacado
                  </label>
                  <input
                    type="text"
                    value={newResultado}
                    onChange={(e) => setNewResultado(e.target.value)}
                    placeholder="Logro obtenido"
                    className="w-full px-3 py-2 text-sm border border-line-strong rounded-lg bg-canvas text-ink placeholder:text-ink-muted focus:outline-none focus:border-cobalt-ink"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-ink-secondary mb-1">
                    Ubicación
                  </label>
                  <input
                    type="text"
                    value={newUbicacion}
                    onChange={(e) => setNewUbicacion(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-line-strong rounded-lg bg-canvas text-ink focus:outline-none focus:border-cobalt-ink"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-ink-secondary mb-1">
                    Herramientas usadas
                  </label>
                  <input
                    type="text"
                    value={newHerramientas}
                    onChange={(e) => setNewHerramientas(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-line-strong rounded-lg bg-canvas text-ink focus:outline-none focus:border-cobalt-ink"
                  />
                </div>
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
                  Guardar ficha
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
