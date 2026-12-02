/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { ActivitiesSection } from './components/ActivitiesSection';
import { ConclusionsRecommendationsAnnexes } from './components/ConclusionsRecommendationsAnnexes';
import { EvidenceSection } from './components/EvidenceSection';
import { GlobalSearchBar } from './components/GlobalSearchBar';
import { HeroSection } from './components/HeroSection';
import { IntroAndInstitutionSections } from './components/IntroAndInstitutionSections';
import { Navbar } from './components/Navbar';
import { ResultsAndDifficultiesSections } from './components/ResultsAndDifficultiesSections';
import { usePortfolioStore } from './hooks/usePortfolioStore';
import { useTheme } from './hooks/useTheme';
import { matchesEvidenceItem, matchesWeeklyLogItem } from './utils/searchFilter';

export default function App() {
  const {
    data,
    isEditMode,
    setIsEditMode,
    saveNotice,
    updateData,
    resetToDefault,
    exportPortfolioJson,
    importPortfolioJson,
  } = usePortfolioStore();
  const { theme, toggleTheme } = useTheme();
  const [globalQuery, setGlobalQuery] = useState('');

  const matchedActivities = useMemo(
    () => data.actividades.bitacora.filter((row) => matchesWeeklyLogItem(row, globalQuery)).length,
    [data.actividades.bitacora, globalQuery],
  );

  const matchedEvidences = useMemo(
    () => data.evidencias.items.filter((item) => matchesEvidenceItem(item, globalQuery)).length,
    [data.evidencias.items, globalQuery],
  );

  return (
    <div className="min-h-screen bg-canvas text-ink transition-colors duration-200">
      <Navbar
        brandName={data.hero.nombreCorto}
        isEditMode={isEditMode}
        onToggleEditMode={() => setIsEditMode((prev) => !prev)}
        onResetDefault={resetToDefault}
        onExportJson={exportPortfolioJson}
        onImportJson={importPortfolioJson}
        saveNotice={saveNotice}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main>
        <GlobalSearchBar
          query={globalQuery}
          onQueryChange={setGlobalQuery}
          matchedActivities={matchedActivities}
          totalActivities={data.actividades.bitacora.length}
          matchedEvidences={matchedEvidences}
          totalEvidences={data.evidencias.items.length}
        />

        <HeroSection
          hero={data.hero}
          isEditMode={isEditMode}
          onUpdateHero={(patch) =>
            updateData((prev) => ({ ...prev, hero: { ...prev.hero, ...patch } }))
          }
          onUpdateMetric={(index, patch) =>
            updateData((prev) => ({
              ...prev,
              hero: {
                ...prev.hero,
                metricas: prev.hero.metricas.map((m, i) => (i === index ? { ...m, ...patch } : m)),
              },
            }))
          }
        />

        <IntroAndInstitutionSections
          introduccion={data.introduccion}
          institucion={data.institucion}
          isEditMode={isEditMode}
          onUpdateIntro={(patch) =>
            updateData((prev) => ({
              ...prev,
              introduccion: { ...prev.introduccion, ...patch },
            }))
          }
          onUpdateCompetencia={(index, val) =>
            updateData((prev) => ({
              ...prev,
              introduccion: {
                ...prev.introduccion,
                competenciasEsperadas: prev.introduccion.competenciasEsperadas.map((c, i) =>
                  i === index ? val : c,
                ),
              },
            }))
          }
          onUpdateInstitucion={(patch) =>
            updateData((prev) => ({
              ...prev,
              institucion: { ...prev.institucion, ...patch },
            }))
          }
          onUpdateValor={(index, patch) =>
            updateData((prev) => ({
              ...prev,
              institucion: {
                ...prev.institucion,
                valores: prev.institucion.valores.map((v, i) =>
                  i === index ? { ...v, ...patch } : v,
                ),
              },
            }))
          }
          onUpdateServicio={(index, val) =>
            updateData((prev) => ({
              ...prev,
              institucion: {
                ...prev.institucion,
                servicios: prev.institucion.servicios.map((s, i) => (i === index ? val : s)),
              },
            }))
          }
          onUpdateEstructura={(index, patch) =>
            updateData((prev) => ({
              ...prev,
              institucion: {
                ...prev.institucion,
                estructura: prev.institucion.estructura.map((e, i) =>
                  i === index ? { ...e, ...patch } : e,
                ),
              },
            }))
          }
        />

        <ActivitiesSection
          actividades={data.actividades}
          isEditMode={isEditMode}
          globalQuery={globalQuery}
          onClearGlobalQuery={() => setGlobalQuery('')}
          onUpdateActividades={(patch) =>
            updateData((prev) => ({
              ...prev,
              actividades: { ...prev.actividades, ...patch },
            }))
          }
          onUpdateFuncion={(index, val) =>
            updateData((prev) => ({
              ...prev,
              actividades: {
                ...prev.actividades,
                funciones: prev.actividades.funciones.map((f, i) => (i === index ? val : f)),
              },
            }))
          }
          onUpdateHerramienta={(index, patch) =>
            updateData((prev) => ({
              ...prev,
              actividades: {
                ...prev.actividades,
                herramientas: prev.actividades.herramientas.map((h, i) =>
                  i === index ? { ...h, ...patch } : h,
                ),
              },
            }))
          }
          onUpdateBitacoraItem={(id, patch) =>
            updateData((prev) => ({
              ...prev,
              actividades: {
                ...prev.actividades,
                bitacora: prev.actividades.bitacora.map((row) =>
                  row.id === id ? { ...row, ...patch } : row,
                ),
              },
            }))
          }
          onAddBitacoraItem={(item) =>
            updateData(
              (prev) => ({
                ...prev,
                actividades: {
                  ...prev.actividades,
                  bitacora: [...prev.actividades.bitacora, item],
                },
              }),
              'Nueva actividad agregada a la bitácora',
            )
          }
          onDeleteBitacoraItem={(id) =>
            updateData(
              (prev) => ({
                ...prev,
                actividades: {
                  ...prev.actividades,
                  bitacora: prev.actividades.bitacora.filter((row) => row.id !== id),
                },
              }),
              'Actividad eliminada',
            )
          }
        />

        <EvidenceSection
          evidencias={data.evidencias}
          isEditMode={isEditMode}
          globalQuery={globalQuery}
          onClearGlobalQuery={() => setGlobalQuery('')}
          onUpdateEvidenciasHeader={(patch) =>
            updateData((prev) => ({
              ...prev,
              evidencias: { ...prev.evidencias, ...patch },
            }))
          }
          onUpdateEvidenceItem={(id, patch) =>
            updateData((prev) => ({
              ...prev,
              evidencias: {
                ...prev.evidencias,
                items: prev.evidencias.items.map((item) =>
                  item.id === id ? { ...item, ...patch } : item,
                ),
              },
            }))
          }
          onAddEvidenceItem={(item) =>
            updateData(
              (prev) => ({
                ...prev,
                evidencias: {
                  ...prev.evidencias,
                  items: [...prev.evidencias.items, item],
                },
              }),
              'Nueva evidencia agregada',
            )
          }
          onDeleteEvidenceItem={(id) =>
            updateData(
              (prev) => ({
                ...prev,
                evidencias: {
                  ...prev.evidencias,
                  items: prev.evidencias.items.filter((item) => item.id !== id),
                },
              }),
              'Evidencia eliminada',
            )
          }
        />

        <ResultsAndDifficultiesSections
          resultados={data.resultados}
          dificultades={data.dificultades}
          isEditMode={isEditMode}
          onUpdateResultados={(patch) =>
            updateData((prev) => ({
              ...prev,
              resultados: { ...prev.resultados, ...patch },
            }))
          }
          onUpdateCompetenciaTecnica={(index, val) =>
            updateData((prev) => ({
              ...prev,
              resultados: {
                ...prev.resultados,
                competenciasTecnicas: prev.resultados.competenciasTecnicas.map((c, i) =>
                  i === index ? val : c,
                ),
              },
            }))
          }
          onUpdateHabilidadPersonal={(index, val) =>
            updateData((prev) => ({
              ...prev,
              resultados: {
                ...prev.resultados,
                habilidadesPersonales: prev.resultados.habilidadesPersonales.map((h, i) =>
                  i === index ? val : h,
                ),
              },
            }))
          }
          onUpdateDificultadesHeader={(patch) =>
            updateData((prev) => ({
              ...prev,
              dificultades: { ...prev.dificultades, ...patch },
            }))
          }
          onUpdateCaso={(id, patch) =>
            updateData((prev) => ({
              ...prev,
              dificultades: {
                ...prev.dificultades,
                casos: prev.dificultades.casos.map((c) => (c.id === id ? { ...c, ...patch } : c)),
              },
            }))
          }
        />

        <ConclusionsRecommendationsAnnexes
          data={data}
          isEditMode={isEditMode}
          onUpdateConclusionesHeader={(patch) =>
            updateData((prev) => ({
              ...prev,
              conclusiones: { ...prev.conclusiones, ...patch },
            }))
          }
          onUpdateConclusionApartado={(index, patch) =>
            updateData((prev) => ({
              ...prev,
              conclusiones: {
                ...prev.conclusiones,
                apartados: prev.conclusiones.apartados.map((a, i) =>
                  i === index ? { ...a, ...patch } : a,
                ),
              },
            }))
          }
          onUpdateRecomendacionesHeader={(patch) =>
            updateData((prev) => ({
              ...prev,
              recomendaciones: { ...prev.recomendaciones, ...patch },
            }))
          }
          onUpdateRecomendacionActor={(index, patch) =>
            updateData((prev) => ({
              ...prev,
              recomendaciones: {
                ...prev.recomendaciones,
                actores: prev.recomendaciones.actores.map((a, i) =>
                  i === index ? { ...a, ...patch } : a,
                ),
              },
            }))
          }
          onUpdateAnexosHeader={(patch) =>
            updateData((prev) => ({
              ...prev,
              anexos: { ...prev.anexos, ...patch },
            }))
          }
          onUpdateDocumento={(id, patch) =>
            updateData((prev) => ({
              ...prev,
              anexos: {
                ...prev.anexos,
                documentos: prev.anexos.documentos.map((d) =>
                  d.id === id ? { ...d, ...patch } : d,
                ),
              },
            }))
          }
        />
      </main>
    </div>
  );
}
