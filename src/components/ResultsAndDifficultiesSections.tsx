import React from 'react';
import { Check } from 'lucide-react';
import { DifficultyCase, PortfolioData } from '../types/portfolio';
import { EditableText } from './EditableText';

interface ResultsAndDifficultiesSectionsProps {
  resultados: PortfolioData['resultados'];
  dificultades: PortfolioData['dificultades'];
  isEditMode: boolean;
  onUpdateResultados: (patch: Partial<PortfolioData['resultados']>) => void;
  onUpdateCompetenciaTecnica: (index: number, val: string) => void;
  onUpdateHabilidadPersonal: (index: number, val: string) => void;
  onUpdateDificultadesHeader: (patch: Partial<PortfolioData['dificultades']>) => void;
  onUpdateCaso: (id: string, patch: Partial<DifficultyCase>) => void;
}

export const ResultsAndDifficultiesSections: React.FC<ResultsAndDifficultiesSectionsProps> = ({
  resultados,
  dificultades,
  isEditMode,
  onUpdateResultados,
  onUpdateCompetenciaTecnica,
  onUpdateHabilidadPersonal,
  onUpdateDificultadesHeader,
  onUpdateCaso,
}) => {
  return (
    <>
      {/* 06. Resultados y aprendizajes */}
      <section
        id="resultados"
        className="bg-subtle border-b border-line py-16 sm:py-20 transition-colors duration-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <EditableText
              as="p"
              isEditMode={isEditMode}
              value={resultados.etiqueta}
              onChange={(val) => onUpdateResultados({ etiqueta: val })}
              multiline={false}
              className="text-sm font-semibold text-cobalt-ink"
            />
            <EditableText
              as="h2"
              isEditMode={isEditMode}
              value={resultados.titulo}
              onChange={(val) => onUpdateResultados({ titulo: val })}
              className="text-2xl sm:text-3xl font-bold tracking-tight text-ink"
            />
          </div>

          {/* Top 2 cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-line bg-elevated p-6 sm:p-8 space-y-5">
              <h3 className="text-base font-semibold text-ink">
                Competencias técnicas desarrolladas
              </h3>
              <ul className="space-y-3.5">
                {resultados.competenciasTecnicas.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-cobalt-ink mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <EditableText
                      as="span"
                      isEditMode={isEditMode}
                      value={item}
                      onChange={(val) => onUpdateCompetenciaTecnica(idx, val)}
                      className="text-sm text-ink-secondary leading-relaxed"
                    />
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-elevated p-6 sm:p-8 space-y-5">
              <h3 className="text-base font-semibold text-ink">
                Habilidades personales y profesionales
              </h3>
              <ul className="space-y-3.5">
                {resultados.habilidadesPersonales.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-cobalt-ink mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <EditableText
                      as="span"
                      isEditMode={isEditMode}
                      value={item}
                      onChange={(val) => onUpdateHabilidadPersonal(idx, val)}
                      className="text-sm text-ink-secondary leading-relaxed"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom 3 cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-line bg-elevated p-6 space-y-2.5">
              <h3 className="text-base font-semibold text-ink">Conocimientos nuevos</h3>
              <EditableText
                as="p"
                isEditMode={isEditMode}
                value={resultados.conocimientosNuevos}
                onChange={(val) => onUpdateResultados({ conocimientosNuevos: val })}
                className="text-sm text-ink-secondary leading-relaxed"
              />
            </div>

            <div className="rounded-2xl border border-line bg-elevated p-6 space-y-2.5">
              <h3 className="text-base font-semibold text-ink">
                Experiencias más significativas
              </h3>
              <EditableText
                as="p"
                isEditMode={isEditMode}
                value={resultados.experienciasSignificativas}
                onChange={(val) => onUpdateResultados({ experienciasSignificativas: val })}
                className="text-sm text-ink-secondary leading-relaxed"
              />
            </div>

            <div className="rounded-2xl border border-line bg-elevated p-6 space-y-2.5">
              <h3 className="text-base font-semibold text-ink">
                Aportes personales a la institución
              </h3>
              <EditableText
                as="p"
                isEditMode={isEditMode}
                value={resultados.aportesPersonales}
                onChange={(val) => onUpdateResultados({ aportesPersonales: val })}
                className="text-sm text-ink-secondary leading-relaxed"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 07. Dificultades y soluciones */}
      <section
        id="dificultades"
        className="bg-canvas border-b border-line py-16 sm:py-20 transition-colors duration-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <EditableText
              as="p"
              isEditMode={isEditMode}
              value={dificultades.etiqueta}
              onChange={(val) => onUpdateDificultadesHeader({ etiqueta: val })}
              multiline={false}
              className="text-sm font-semibold text-cobalt-ink"
            />
            <EditableText
              as="h2"
              isEditMode={isEditMode}
              value={dificultades.titulo}
              onChange={(val) => onUpdateDificultadesHeader({ titulo: val })}
              className="text-2xl sm:text-3xl font-bold tracking-tight text-ink"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {dificultades.casos.map((caso) => (
              <article
                key={caso.id}
                className="rounded-2xl border border-line bg-subtle p-6 sm:p-8 space-y-5"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-ink-muted">
                    <EditableText
                      as="span"
                      isEditMode={isEditMode}
                      value={caso.area}
                      onChange={(val) => onUpdateCaso(caso.id, { area: val })}
                      multiline={false}
                    />
                    <span aria-hidden="true">·</span>
                    <EditableText
                      as="span"
                      isEditMode={isEditMode}
                      value={caso.semana}
                      onChange={(val) => onUpdateCaso(caso.id, { semana: val })}
                      multiline={false}
                    />
                  </div>
                  <EditableText
                    as="h3"
                    isEditMode={isEditMode}
                    value={caso.titulo}
                    onChange={(val) => onUpdateCaso(caso.id, { titulo: val })}
                    className="text-lg font-semibold text-ink leading-snug"
                  />
                </div>

                <div className="divide-y divide-line bg-elevated rounded-xl border border-line px-5">
                  <div className="py-3.5 space-y-1">
                    <p className="text-xs font-semibold text-ink">1. Dificultad presentada</p>
                    <EditableText
                      as="p"
                      isEditMode={isEditMode}
                      value={caso.dificultad}
                      onChange={(val) => onUpdateCaso(caso.id, { dificultad: val })}
                      className="text-sm text-ink-secondary leading-relaxed"
                    />
                  </div>
                  <div className="py-3.5 space-y-1">
                    <p className="text-xs font-semibold text-ink">2. ¿Por qué ocurrió?</p>
                    <EditableText
                      as="p"
                      isEditMode={isEditMode}
                      value={caso.causa}
                      onChange={(val) => onUpdateCaso(caso.id, { causa: val })}
                      className="text-sm text-ink-secondary leading-relaxed"
                    />
                  </div>
                  <div className="py-3.5 space-y-1">
                    <p className="text-xs font-semibold text-ink">3. Acciones realizadas</p>
                    <EditableText
                      as="p"
                      isEditMode={isEditMode}
                      value={caso.acciones}
                      onChange={(val) => onUpdateCaso(caso.id, { acciones: val })}
                      className="text-sm text-ink-secondary leading-relaxed"
                    />
                  </div>
                  <div className="py-3.5 space-y-1">
                    <p className="text-xs font-semibold text-ink">4. Resultado obtenido</p>
                    <EditableText
                      as="p"
                      isEditMode={isEditMode}
                      value={caso.resultado}
                      onChange={(val) => onUpdateCaso(caso.id, { resultado: val })}
                      className="text-sm text-ink-secondary leading-relaxed"
                    />
                  </div>
                  <div className="py-3.5 space-y-1">
                    <p className="text-xs font-semibold text-cobalt-ink">
                      5. Aprendizaje de la experiencia
                    </p>
                    <EditableText
                      as="p"
                      isEditMode={isEditMode}
                      value={caso.aprendizaje}
                      onChange={(val) => onUpdateCaso(caso.id, { aprendizaje: val })}
                      className="text-sm font-medium text-cobalt-ink leading-relaxed"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
