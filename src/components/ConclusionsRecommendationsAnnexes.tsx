import React, { useEffect, useState } from 'react';
import { ArrowUp, FileText, Printer, X } from 'lucide-react';
import { AnnexDocument, PortfolioData } from '../types/portfolio';
import { EditableText } from './EditableText';

interface ConclusionsRecommendationsAnnexesProps {
  data: PortfolioData;
  isEditMode: boolean;
  onUpdateConclusionesHeader: (patch: Partial<PortfolioData['conclusiones']>) => void;
  onUpdateConclusionApartado: (
    index: number,
    patch: { titulo?: string; contenido?: string },
  ) => void;
  onUpdateRecomendacionesHeader: (patch: Partial<PortfolioData['recomendaciones']>) => void;
  onUpdateRecomendacionActor: (
    index: number,
    patch: { numero?: string; actor?: string; contenido?: string },
  ) => void;
  onUpdateAnexosHeader: (patch: Partial<PortfolioData['anexos']>) => void;
  onUpdateDocumento: (id: string, patch: Partial<AnnexDocument>) => void;
}

export const ConclusionsRecommendationsAnnexes: React.FC<
  ConclusionsRecommendationsAnnexesProps
> = ({
  data,
  isEditMode,
  onUpdateConclusionesHeader,
  onUpdateConclusionApartado,
  onUpdateRecomendacionesHeader,
  onUpdateRecomendacionActor,
  onUpdateAnexosHeader,
  onUpdateDocumento,
}) => {
  const { conclusiones, recomendaciones, anexos, hero, actividades, evidencias } = data;
  const [openDocId, setOpenDocId] = useState<string | null>(null);

  const activeDoc = anexos.documentos.find((doc) => doc.id === openDocId) || null;

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDocId(null);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  return (
    <>
      {/* 08. Conclusiones */}
      <section
        id="conclusiones"
        className="bg-subtle border-b border-line py-16 sm:py-20 transition-colors duration-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-3">
              <EditableText
                as="p"
                isEditMode={isEditMode}
                value={conclusiones.etiqueta}
                onChange={(val) => onUpdateConclusionesHeader({ etiqueta: val })}
                multiline={false}
                className="text-sm font-semibold text-cobalt-ink"
              />
              <EditableText
                as="h2"
                isEditMode={isEditMode}
                value={conclusiones.titulo}
                onChange={(val) => onUpdateConclusionesHeader({ titulo: val })}
                className="text-2xl sm:text-3xl font-bold tracking-tight text-ink leading-snug"
              />
              <p className="font-serif text-base text-ink-muted leading-relaxed">
                Síntesis reflexiva sobre el desempeño alcanzado en la Facultad de Humanidades de la
                Universidad de Panamá y la proyección hacia el ejercicio técnico profesional.
              </p>
            </div>

            <div className="lg:col-span-8 rounded-2xl border border-line bg-elevated divide-y divide-line">
              {conclusiones.apartados.map((apartado, idx) => (
                <div key={idx} className="p-6 sm:p-7 space-y-2">
                  <EditableText
                    as="h3"
                    isEditMode={isEditMode}
                    value={apartado.titulo}
                    onChange={(val) => onUpdateConclusionApartado(idx, { titulo: val })}
                    multiline={false}
                    className="text-base font-semibold text-ink"
                  />
                  <EditableText
                    as="p"
                    isEditMode={isEditMode}
                    value={apartado.contenido}
                    onChange={(val) => onUpdateConclusionApartado(idx, { contenido: val })}
                    className="text-sm sm:text-base text-ink-secondary leading-relaxed"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 09. Recomendaciones */}
      <section
        id="recomendaciones"
        className="bg-canvas border-b border-line py-16 sm:py-20 transition-colors duration-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <EditableText
              as="p"
              isEditMode={isEditMode}
              value={recomendaciones.etiqueta}
              onChange={(val) => onUpdateRecomendacionesHeader({ etiqueta: val })}
              multiline={false}
              className="text-sm font-semibold text-cobalt-ink"
            />
            <EditableText
              as="h2"
              isEditMode={isEditMode}
              value={recomendaciones.titulo}
              onChange={(val) => onUpdateRecomendacionesHeader({ titulo: val })}
              className="text-2xl sm:text-3xl font-bold tracking-tight text-ink"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recomendaciones.actores.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-line bg-subtle p-6 sm:p-7 space-y-4"
              >
                <span className="font-mono text-lg font-semibold text-cobalt-ink tabular-nums block">
                  {item.numero}
                </span>
                <EditableText
                  as="h3"
                  isEditMode={isEditMode}
                  value={item.actor}
                  onChange={(val) => onUpdateRecomendacionActor(idx, { actor: val })}
                  className="text-base font-semibold text-ink leading-snug block"
                />
                <EditableText
                  as="p"
                  isEditMode={isEditMode}
                  value={item.contenido}
                  onChange={(val) => onUpdateRecomendacionActor(idx, { contenido: val })}
                  className="text-sm text-ink-secondary leading-relaxed block"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Anexos */}
      <section
        id="anexos"
        className="bg-subtle border-b border-line py-16 sm:py-20 transition-colors duration-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <EditableText
              as="p"
              isEditMode={isEditMode}
              value={anexos.etiqueta}
              onChange={(val) => onUpdateAnexosHeader({ etiqueta: val })}
              multiline={false}
              className="text-sm font-semibold text-cobalt-ink"
            />
            <EditableText
              as="h2"
              isEditMode={isEditMode}
              value={anexos.titulo}
              onChange={(val) => onUpdateAnexosHeader({ titulo: val })}
              className="text-2xl sm:text-3xl font-bold tracking-tight text-ink"
            />
          </div>

          <div className="space-y-4">
            {anexos.documentos.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-line bg-elevated p-5 sm:p-6"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <div className="shrink-0 w-11 h-11 rounded-xl bg-accent-soft border border-cobalt-border flex items-center justify-center text-cobalt-ink">
                    <FileText className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono font-semibold text-cobalt-ink tabular-nums">
                        {doc.codigo}
                      </span>
                      <span aria-hidden="true" className="text-line-strong">
                        ·
                      </span>
                      <span className="text-ink-muted">{doc.fecha}</span>
                    </div>
                    <EditableText
                      as="h3"
                      isEditMode={isEditMode}
                      value={doc.titulo}
                      onChange={(val) => onUpdateDocumento(doc.id, { titulo: val })}
                      className="text-base font-semibold text-ink"
                    />
                    <EditableText
                      as="p"
                      isEditMode={isEditMode}
                      value={doc.resumen}
                      onChange={(val) => onUpdateDocumento(doc.id, { resumen: val })}
                      className="text-sm text-ink-secondary leading-relaxed"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setOpenDocId(doc.id)}
                  className="no-print shrink-0 inline-flex items-center justify-center px-4 py-2.5 rounded-lg border border-line-strong bg-canvas text-xs sm:text-sm font-medium text-ink-secondary hover:border-cobalt-ink hover:text-cobalt-ink transition-colors whitespace-nowrap cursor-pointer"
                >
                  Abrir documento
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-canvas py-10 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-ink-muted">
          <p>
            Alexis Gabriel González Pineda · I.P.T. Jeptha B. Duncan · Docente tutor: Prof. Ibrain Lin
          </p>
          <div className="no-print flex items-center gap-6 shrink-0">
            <a
              href="#portada"
              className="inline-flex items-center gap-1.5 font-medium text-ink-secondary hover:text-cobalt-ink transition-colors whitespace-nowrap"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
              <span>Volver arriba</span>
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 font-medium text-cobalt-ink hover:underline underline-offset-4 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Versión imprimible</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Annex Document Reading / Print Modal */}
      {activeDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="annex-modal-title"
          onClick={() => setOpenDocId(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-elevated border border-line shadow-2xl overflow-hidden my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-line bg-subtle">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-mono font-semibold text-cobalt-ink">{activeDoc.codigo}</span>
                <span aria-hidden="true" className="text-line-strong">
                  ·
                </span>
                <span className="text-ink-muted">{activeDoc.fecha}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cobalt text-white text-xs font-medium hover:bg-cobalt-hover cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Imprimir</span>
                </button>
                <button
                  type="button"
                  onClick={() => setOpenDocId(null)}
                  aria-label="Cerrar documento"
                  className="p-1.5 rounded-lg text-ink-muted hover:text-ink hover:bg-muted-surface cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {/* Institutional header inside modal */}
              <div className="border-b border-line pb-5 space-y-1.5">
                <p className="text-xs font-semibold text-cobalt-ink">{hero.bachillerato}</p>
                <h3 id="annex-modal-title" className="text-xl font-bold text-ink">
                  {activeDoc.titulo}
                </h3>
                <p className="font-serif text-sm text-ink-muted">{activeDoc.subtitulo}</p>
              </div>

              {/* Student & Practice summary block */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl bg-subtle border border-line p-4 text-xs sm:text-sm">
                <div>
                  <span className="text-ink-muted block text-xs">Estudiante practicante</span>
                  <span className="font-semibold text-ink">{hero.nombreCompleto}</span>
                </div>
                <div>
                  <span className="text-ink-muted block text-xs">Docente tutor</span>
                  <span className="font-semibold text-ink">Prof. Ibrain Lin</span>
                </div>
                <div>
                  <span className="text-ink-muted block text-xs">Institución receptora</span>
                  <span className="font-semibold text-ink">{hero.institucionReceptora}</span>
                </div>
                <div>
                  <span className="text-ink-muted block text-xs">Periodo de práctica</span>
                  <span className="font-semibold text-ink tabular-nums">
                    {hero.periodoRealizacion}
                  </span>
                </div>
              </div>

              {/* Document paragraphs */}
              <div className="space-y-3 text-sm text-ink-secondary leading-relaxed">
                {activeDoc.cuerpo.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {/* Live statistical summary when DOC-04 is open */}
              {activeDoc.codigo === 'DOC-04' && (
                <div className="grid grid-cols-3 gap-3 rounded-xl border border-line p-4 bg-canvas text-center">
                  <div>
                    <p className="text-xl font-bold text-ink tabular-nums">
                      {actividades.bitacora.length}
                    </p>
                    <p className="text-xs text-ink-muted">Registros en bitácora</p>
                  </div>
                  <div>
                    <p className="text-xl font-bold text-ink tabular-nums">
                      {evidencias.items.length}
                    </p>
                    <p className="text-xs text-ink-muted">Evidencias visuales</p>
                  </div>
                  <div>
                    <p className="text-xl font-bold text-ink tabular-nums">4</p>
                    <p className="text-xs text-ink-muted">Áreas técnicas</p>
                  </div>
                </div>
              )}

              {/* Signature line */}
              <div className="pt-4 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-ink-muted">
                <div>
                  <span className="block text-ink-muted/80">{activeDoc.firmanteLabel}</span>
                  <span className="font-semibold text-ink">{activeDoc.firmanteValor}</span>
                </div>
                <div className="sm:text-right">
                  <span className="block text-ink-muted/80">Fecha de emisión / entrega</span>
                  <span className="font-semibold text-ink">{hero.fechaEntrega}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
