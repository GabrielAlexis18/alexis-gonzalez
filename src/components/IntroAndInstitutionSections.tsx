import React from 'react';
import { Check } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';
import { EditableText } from './EditableText';

interface IntroAndInstitutionSectionsProps {
  introduccion: PortfolioData['introduccion'];
  institucion: PortfolioData['institucion'];
  isEditMode: boolean;
  onUpdateIntro: (patch: Partial<PortfolioData['introduccion']>) => void;
  onUpdateCompetencia: (index: number, val: string) => void;
  onUpdateInstitucion: (patch: Partial<PortfolioData['institucion']>) => void;
  onUpdateValor: (index: number, patch: { titulo?: string; descripcion?: string }) => void;
  onUpdateServicio: (index: number, val: string) => void;
  onUpdateEstructura: (index: number, patch: { nivel?: string; nombre?: string }) => void;
}

export const IntroAndInstitutionSections: React.FC<IntroAndInstitutionSectionsProps> = ({
  introduccion,
  institucion,
  isEditMode,
  onUpdateIntro,
  onUpdateCompetencia,
  onUpdateInstitucion,
  onUpdateValor,
  onUpdateServicio,
  onUpdateEstructura,
}) => {
  return (
    <>
      {/* 02. Introducción */}
      <section
        id="introduccion"
        className="bg-subtle border-b border-line py-16 sm:py-20 transition-colors duration-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left header column */}
            <div className="lg:col-span-4 space-y-4">
              <EditableText
                as="p"
                isEditMode={isEditMode}
                value={introduccion.etiqueta}
                onChange={(val) => onUpdateIntro({ etiqueta: val })}
                multiline={false}
                className="text-sm font-semibold text-cobalt-ink"
              />
              <EditableText
                as="h2"
                isEditMode={isEditMode}
                value={introduccion.titulo}
                onChange={(val) => onUpdateIntro({ titulo: val })}
                className="text-2xl sm:text-3xl font-bold tracking-tight text-ink leading-snug"
              />
              <EditableText
                as="p"
                isEditMode={isEditMode}
                value={introduccion.subtitulo}
                onChange={(val) => onUpdateIntro({ subtitulo: val })}
                className="font-serif text-base text-ink-muted leading-relaxed"
              />
            </div>

            {/* Right structured card */}
            <div className="lg:col-span-8 bg-elevated rounded-2xl border border-line divide-y divide-line">
              {/* Top 2 columns */}
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-line">
                <div className="p-6 sm:p-8 space-y-2.5">
                  <h3 className="text-sm font-semibold text-ink">
                    Descripción general de la institución
                  </h3>
                  <EditableText
                    as="p"
                    isEditMode={isEditMode}
                    value={introduccion.descripcionInstitucion}
                    onChange={(val) => onUpdateIntro({ descripcionInstitucion: val })}
                    className="text-sm text-ink-secondary leading-relaxed"
                  />
                </div>
                <div className="p-6 sm:p-8 space-y-2.5">
                  <h3 className="text-sm font-semibold text-ink">
                    Objetivo general de la práctica
                  </h3>
                  <EditableText
                    as="p"
                    isEditMode={isEditMode}
                    value={introduccion.objetivoGeneral}
                    onChange={(val) => onUpdateIntro({ objetivoGeneral: val })}
                    className="text-sm text-ink-secondary leading-relaxed"
                  />
                </div>
              </div>

              {/* Middle: Expected competencies in 2 columns */}
              <div className="p-6 sm:p-8 space-y-4">
                <h3 className="text-sm font-semibold text-ink">
                  Competencias que se esperaba desarrollar
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                  {introduccion.competenciasEsperadas.map((comp, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-cobalt-ink mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <EditableText
                        as="span"
                        isEditMode={isEditMode}
                        value={comp}
                        onChange={(val) => onUpdateCompetencia(idx, val)}
                        className="text-sm text-ink-secondary leading-relaxed"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom: Importance */}
              <div className="p-6 sm:p-8 space-y-2.5 bg-subtle/60 rounded-b-2xl">
                <h3 className="text-sm font-semibold text-ink">
                  Importancia para la formación académica y profesional
                </h3>
                <EditableText
                  as="p"
                  isEditMode={isEditMode}
                  value={introduccion.importanciaFormacion}
                  onChange={(val) => onUpdateIntro({ importanciaFormacion: val })}
                  className="text-sm text-ink-secondary leading-relaxed max-w-3xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. Conociendo la empresa */}
      <section
        id="institucion"
        className="bg-canvas border-b border-line py-16 sm:py-20 transition-colors duration-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Header */}
          <div className="max-w-3xl space-y-3">
            <EditableText
              as="p"
              isEditMode={isEditMode}
              value={institucion.etiqueta}
              onChange={(val) => onUpdateInstitucion({ etiqueta: val })}
              multiline={false}
              className="text-sm font-semibold text-cobalt-ink"
            />
            <EditableText
              as="h2"
              isEditMode={isEditMode}
              value={institucion.titulo}
              onChange={(val) => onUpdateInstitucion({ titulo: val })}
              className="text-2xl sm:text-3xl font-bold tracking-tight text-ink"
            />
            <EditableText
              as="p"
              isEditMode={isEditMode}
              value={institucion.descripcionGeneral}
              onChange={(val) => onUpdateInstitucion({ descripcionGeneral: val })}
              className="text-base text-ink-secondary leading-relaxed"
            />
          </div>

          {/* Row of 3 cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-xl border border-line bg-elevated p-6 space-y-2.5">
              <h3 className="text-base font-semibold text-ink">Misión del área TI</h3>
              <EditableText
                as="p"
                isEditMode={isEditMode}
                value={institucion.misionArea}
                onChange={(val) => onUpdateInstitucion({ misionArea: val })}
                className="text-sm text-ink-secondary leading-relaxed"
              />
            </div>

            <div className="rounded-xl border border-line bg-elevated p-6 space-y-2.5">
              <h3 className="text-base font-semibold text-ink">Visión institucional</h3>
              <EditableText
                as="p"
                isEditMode={isEditMode}
                value={institucion.visionInstitucional}
                onChange={(val) => onUpdateInstitucion({ visionInstitucional: val })}
                className="text-sm text-ink-secondary leading-relaxed"
              />
            </div>

            <div className="rounded-xl border border-line bg-elevated p-6 space-y-2.5">
              <h3 className="text-base font-semibold text-ink">Sección de Soporte Técnico</h3>
              <EditableText
                as="p"
                isEditMode={isEditMode}
                value={institucion.seccionSoporte}
                onChange={(val) => onUpdateInstitucion({ seccionSoporte: val })}
                className="text-sm text-ink-secondary leading-relaxed"
              />
            </div>
          </div>

          {/* Bottom 3-column row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-2">
            {/* Column 1: Organizational values */}
            <div className="rounded-xl border border-line bg-subtle p-6 space-y-5">
              <h3 className="text-base font-semibold text-ink">Valores organizacionales</h3>
              <div className="divide-y divide-line">
                {institucion.valores.map((valor, idx) => (
                  <div key={idx} className="py-3 first:pt-0 last:pb-0 space-y-1">
                    <EditableText
                      as="p"
                      isEditMode={isEditMode}
                      value={valor.titulo}
                      onChange={(val) => onUpdateValor(idx, { titulo: val })}
                      className="text-sm font-semibold text-ink"
                    />
                    <EditableText
                      as="p"
                      isEditMode={isEditMode}
                      value={valor.descripcion}
                      onChange={(val) => onUpdateValor(idx, { descripcion: val })}
                      className="text-xs sm:text-sm text-ink-muted leading-relaxed"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Column 2: Services offered (01 to 05 in blue) */}
            <div className="rounded-xl border border-line bg-elevated p-6 space-y-5">
              <h3 className="text-base font-semibold text-ink">Servicios que ofrece el área</h3>
              <ol className="space-y-4">
                {institucion.servicios.map((servicio, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="font-mono text-xs font-semibold text-cobalt-ink tabular-nums pt-0.5 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <EditableText
                      as="p"
                      isEditMode={isEditMode}
                      value={servicio}
                      onChange={(val) => onUpdateServicio(idx, val)}
                      className="text-sm text-ink-secondary leading-relaxed"
                    />
                  </li>
                ))}
              </ol>
            </div>

            {/* Column 3: Organizational structure (4 stacked cards) */}
            <div className="space-y-3">
              <h3 className="text-base font-semibold text-ink px-1">
                Estructura organizacional
              </h3>
              <div className="space-y-2.5">
                {institucion.estructura.map((nivel, idx) => (
                  <div
                    key={idx}
                    className={`rounded-xl p-4 border transition-colors ${
                      nivel.destacado
                        ? 'border-cobalt-ink bg-accent-soft/50'
                        : 'border-line bg-subtle'
                    }`}
                  >
                    <EditableText
                      as="p"
                      isEditMode={isEditMode}
                      value={nivel.nivel}
                      onChange={(val) => onUpdateEstructura(idx, { nivel: val })}
                      multiline={false}
                      className={`text-xs font-semibold mb-0.5 block ${
                        nivel.destacado ? 'text-cobalt-ink' : 'text-ink-muted'
                      }`}
                    />
                    <EditableText
                      as="p"
                      isEditMode={isEditMode}
                      value={nivel.nombre}
                      onChange={(val) => onUpdateEstructura(idx, { nombre: val })}
                      className="text-sm font-semibold text-ink block"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
