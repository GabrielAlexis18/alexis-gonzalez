import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PortfolioData } from '../types/portfolio';
import { EditableText } from './EditableText';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroSectionProps {
  hero: PortfolioData['hero'];
  isEditMode: boolean;
  onUpdateHero: (patch: Partial<PortfolioData['hero']>) => void;
  onUpdateMetric: (index: number, patch: { valor?: string; etiqueta?: string }) => void;
}

const SECTION_INDEX = [
  { num: '01.', title: 'Inicio y Portada', href: '#portada' },
  { num: '02.', title: 'Introducción', href: '#introduccion' },
  { num: '03.', title: 'Conociendo la empresa', href: '#institucion' },
  { num: '04.', title: 'Actividades realizadas', href: '#actividades' },
  { num: '05.', title: 'Evidencias de la práctica', href: '#evidencias' },
  { num: '06.', title: 'Resultados y aprendizajes', href: '#resultados' },
  { num: '07.', title: 'Dificultades y soluciones', href: '#dificultades' },
  { num: '08.', title: 'Conclusiones', href: '#conclusiones' },
  { num: '09.', title: 'Recomendaciones', href: '#recomendaciones' },
  { num: '10.', title: 'Anexos', href: '#anexos' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  hero,
  isEditMode,
  onUpdateHero,
  onUpdateMetric,
}) => {
  return (
    <section
      id="portada"
      className="bg-canvas border-b border-line pt-10 pb-16 sm:pt-14 sm:pb-20 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top 2-column split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 lg:items-stretch">
          {/* Left column: Typographic hierarchy, profile, 2x2 technical sheet, CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <EditableText
                as="p"
                isEditMode={isEditMode}
                value={hero.etiqueta}
                onChange={(val) => onUpdateHero({ etiqueta: val })}
                multiline={false}
                className="text-sm font-semibold text-cobalt-ink tracking-tight"
              />

              <EditableText
                as="h1"
                isEditMode={isEditMode}
                value={hero.titulo}
                onChange={(val) => onUpdateHero({ titulo: val })}
                className="text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-tight text-ink leading-[1.12]"
              />

              <EditableText
                as="p"
                isEditMode={isEditMode}
                value={hero.subtitulo}
                onChange={(val) => onUpdateHero({ subtitulo: val })}
                className="font-serif text-lg sm:text-xl text-ink-secondary leading-relaxed max-w-2xl"
              />
            </div>

            {/* Compact student profile card */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-xl bg-subtle border border-line">
              <div className="shrink-0">
                <ImageWithFallback
                  src={hero.fotoPerfil}
                  alt={`Fotografía de ${hero.nombreCompleto}`}
                  containerClassName="relative w-20 h-20 rounded-xl overflow-hidden border border-line bg-muted-surface"
                  className="w-full h-full object-cover"
                  onImageChange={(dataUrl) => onUpdateHero({ fotoPerfil: dataUrl })}
                  changeLabel="Foto"
                  compactUpload
                  alwaysShowUpload={isEditMode}
                />
              </div>
              <div className="min-w-0 space-y-1">
                <EditableText
                  as="p"
                  isEditMode={isEditMode}
                  value={hero.nombreCompleto}
                  onChange={(val) => onUpdateHero({ nombreCompleto: val })}
                  multiline={false}
                  className="text-base font-bold text-ink block"
                />
                <EditableText
                  as="p"
                  isEditMode={isEditMode}
                  value={hero.bachillerato}
                  onChange={(val) => onUpdateHero({ bachillerato: val })}
                  multiline={false}
                  className="text-sm text-ink-secondary block"
                />
                <EditableText
                  as="p"
                  isEditMode={isEditMode}
                  value={hero.docenteTutor}
                  onChange={(val) => onUpdateHero({ docenteTutor: val })}
                  multiline={false}
                  className="text-xs sm:text-sm text-ink-muted block"
                />
              </div>
            </div>

            {/* Technical sheet 2x2 grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 py-5 border-t border-b border-line">
              <div>
                <p className="text-xs font-medium text-ink-muted mb-1">Institución receptora</p>
                <EditableText
                  as="p"
                  isEditMode={isEditMode}
                  value={hero.institucionReceptora}
                  onChange={(val) => onUpdateHero({ institucionReceptora: val })}
                  className="text-sm font-semibold text-ink"
                />
              </div>
              <div>
                <p className="text-xs font-medium text-ink-muted mb-1">Área asignada</p>
                <EditableText
                  as="p"
                  isEditMode={isEditMode}
                  value={hero.areaAsignada}
                  onChange={(val) => onUpdateHero({ areaAsignada: val })}
                  className="text-sm font-semibold text-ink"
                />
              </div>
              <div>
                <p className="text-xs font-medium text-ink-muted mb-1">Periodo de realización</p>
                <EditableText
                  as="p"
                  isEditMode={isEditMode}
                  value={hero.periodoRealizacion}
                  onChange={(val) => onUpdateHero({ periodoRealizacion: val })}
                  className="text-sm font-semibold text-ink tabular-nums"
                />
              </div>
              <div>
                <p className="text-xs font-medium text-ink-muted mb-1">Supervisión en empresa</p>
                <EditableText
                  as="p"
                  isEditMode={isEditMode}
                  value={hero.supervisionEmpresa}
                  onChange={(val) => onUpdateHero({ supervisionEmpresa: val })}
                  className="text-sm font-semibold text-ink"
                />
              </div>
            </div>

            {/* Action buttons */}
            <div className="no-print flex flex-wrap items-center gap-3">
              <a
                href="#actividades"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-cobalt text-white text-sm font-medium hover:bg-cobalt-hover transition-colors whitespace-nowrap"
              >
                <span>Explorar actividades</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#evidencias"
                className="inline-flex items-center px-5 py-2.5 rounded-lg bg-elevated text-ink-secondary border border-line-strong text-sm font-medium hover:border-cobalt-ink hover:text-ink transition-colors whitespace-nowrap"
              >
                Ver evidencias de campo
              </a>
            </div>
          </div>

          {/* Right column: Large cover image with dark bottom scrim and editable caption */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full min-h-[340px] lg:min-h-full rounded-2xl overflow-hidden border border-line bg-muted-surface">
              <ImageWithFallback
                src={hero.imagenPortada}
                alt="Área de soporte técnico en la Facultad de Humanidades"
                containerClassName="relative w-full h-full min-h-[340px]"
                className="w-full h-full object-cover"
                onImageChange={(dataUrl) => onUpdateHero({ imagenPortada: dataUrl })}
                changeLabel="Cambiar foto de portada"
                alwaysShowUpload
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <EditableText
                  as="p"
                  isEditMode={isEditMode}
                  value={hero.pieFotoPortada}
                  onChange={(val) => onUpdateHero({ pieFotoPortada: val })}
                  className="text-xs sm:text-sm font-medium text-white leading-relaxed"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 4 Metrics strip below the split */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-line border border-line rounded-xl bg-subtle">
          {hero.metricas.map((metric, idx) => (
            <div key={idx} className="p-5 space-y-1">
              <EditableText
                as="p"
                isEditMode={isEditMode}
                value={metric.valor}
                onChange={(val) => onUpdateMetric(idx, { valor: val })}
                multiline={false}
                className="text-2xl font-bold tracking-tight text-ink tabular-nums block"
              />
              <EditableText
                as="p"
                isEditMode={isEditMode}
                value={metric.etiqueta}
                onChange={(val) => onUpdateMetric(idx, { etiqueta: val })}
                className="text-xs sm:text-sm text-ink-muted block"
              />
            </div>
          ))}
        </div>

        {/* Complete 10-section index */}
        <div className="no-print pt-2">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h2 className="text-sm font-semibold text-ink">
              Índice completo del Informe Final (10 secciones obligatorias)
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-2.5">
            {SECTION_INDEX.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group flex items-center gap-2 px-3.5 py-2.5 rounded-lg border border-line bg-elevated hover:border-cobalt-ink hover:bg-accent-soft/40 transition-colors"
              >
                <span className="text-xs font-mono font-medium text-cobalt-ink tabular-nums shrink-0">
                  {item.num}
                </span>
                <span className="text-xs font-medium text-ink-secondary group-hover:text-cobalt-ink truncate">
                  {item.title}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
