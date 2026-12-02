import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_PORTFOLIO } from '../data/defaultPortfolio';
import { PortfolioData } from '../types/portfolio';

const STORAGE_KEY = 'portafolio_practica_alexis_gonzalez_2026_v1';
const EVIDENCES_V3_KEY = 'portafolio_evidencias_distinct_v3';

function safeArray<T>(candidate: unknown, fallback: T[]): T[] {
  return Array.isArray(candidate) ? (candidate as T[]) : fallback;
}

function sanitizePortfolio(parsed: Partial<PortfolioData> | null): PortfolioData {
  if (!parsed || typeof parsed !== 'object') {
    return DEFAULT_PORTFOLIO;
  }

  return {
    ...DEFAULT_PORTFOLIO,
    ...parsed,
    hero: {
      ...DEFAULT_PORTFOLIO.hero,
      ...(parsed.hero || {}),
      metricas: safeArray(parsed.hero?.metricas, DEFAULT_PORTFOLIO.hero.metricas),
    },
    introduccion: {
      ...DEFAULT_PORTFOLIO.introduccion,
      ...(parsed.introduccion || {}),
      competenciasEsperadas: safeArray(
        parsed.introduccion?.competenciasEsperadas,
        DEFAULT_PORTFOLIO.introduccion.competenciasEsperadas,
      ),
    },
    institucion: {
      ...DEFAULT_PORTFOLIO.institucion,
      ...(parsed.institucion || {}),
      valores: safeArray(parsed.institucion?.valores, DEFAULT_PORTFOLIO.institucion.valores),
      servicios: safeArray(
        parsed.institucion?.servicios,
        DEFAULT_PORTFOLIO.institucion.servicios,
      ),
      estructura: safeArray(
        parsed.institucion?.estructura,
        DEFAULT_PORTFOLIO.institucion.estructura,
      ),
    },
    actividades: {
      ...DEFAULT_PORTFOLIO.actividades,
      ...(parsed.actividades || {}),
      funciones: safeArray(
        parsed.actividades?.funciones,
        DEFAULT_PORTFOLIO.actividades.funciones,
      ),
      herramientas: safeArray(
        parsed.actividades?.herramientas,
        DEFAULT_PORTFOLIO.actividades.herramientas,
      ),
      bitacora: safeArray(parsed.actividades?.bitacora, DEFAULT_PORTFOLIO.actividades.bitacora),
    },
    evidencias: {
      ...DEFAULT_PORTFOLIO.evidencias,
      ...(parsed.evidencias || {}),
      items: safeArray(parsed.evidencias?.items, DEFAULT_PORTFOLIO.evidencias.items),
    },
    resultados: {
      ...DEFAULT_PORTFOLIO.resultados,
      ...(parsed.resultados || {}),
      competenciasTecnicas: safeArray(
        parsed.resultados?.competenciasTecnicas,
        DEFAULT_PORTFOLIO.resultados.competenciasTecnicas,
      ),
      habilidadesPersonales: safeArray(
        parsed.resultados?.habilidadesPersonales,
        DEFAULT_PORTFOLIO.resultados.habilidadesPersonales,
      ),
    },
    dificultades: {
      ...DEFAULT_PORTFOLIO.dificultades,
      ...(parsed.dificultades || {}),
      casos: safeArray(parsed.dificultades?.casos, DEFAULT_PORTFOLIO.dificultades.casos),
    },
    conclusiones: {
      ...DEFAULT_PORTFOLIO.conclusiones,
      ...(parsed.conclusiones || {}),
      apartados: safeArray(
        parsed.conclusiones?.apartados,
        DEFAULT_PORTFOLIO.conclusiones.apartados,
      ),
    },
    recomendaciones: {
      ...DEFAULT_PORTFOLIO.recomendaciones,
      ...(parsed.recomendaciones || {}),
      actores: safeArray(
        parsed.recomendaciones?.actores,
        DEFAULT_PORTFOLIO.recomendaciones.actores,
      ),
    },
    anexos: {
      ...DEFAULT_PORTFOLIO.anexos,
      ...(parsed.anexos || {}),
      documentos: safeArray(parsed.anexos?.documentos, DEFAULT_PORTFOLIO.anexos.documentos),
    },
  };
}

function loadInitialPortfolio(): PortfolioData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(EVIDENCES_V3_KEY, '1');
      return DEFAULT_PORTFOLIO;
    }
    const parsed = JSON.parse(raw) as Partial<PortfolioData> | null;
    if (!parsed || typeof parsed !== 'object') {
      return DEFAULT_PORTFOLIO;
    }

    const existingItems = safeArray(parsed.evidencias?.items, DEFAULT_PORTFOLIO.evidencias.items);
    let mergedItems = existingItems;

    if (!window.localStorage.getItem(EVIDENCES_V3_KEY)) {
      const defaultsById = new Map(
        DEFAULT_PORTFOLIO.evidencias.items.map((item) => [item.id, item]),
      );
      const updatedExisting = existingItems.map((item) => {
        if (item && ['ev-5', 'ev-6', 'ev-7', 'ev-8'].includes(item.id)) {
          const fresh = defaultsById.get(item.id);
          if (fresh) {
            const hasCustomUpload =
              typeof item.imagen === 'string' && item.imagen.startsWith('data:');
            return {
              ...fresh,
              imagen: hasCustomUpload ? item.imagen : fresh.imagen,
            };
          }
        }
        return item;
      });
      const existingIds = new Set(updatedExisting.map((item) => item?.id).filter(Boolean));
      const missingDefaults = DEFAULT_PORTFOLIO.evidencias.items.filter(
        (item) => !existingIds.has(item.id),
      );
      mergedItems = [...updatedExisting, ...missingDefaults];
      window.localStorage.setItem(EVIDENCES_V3_KEY, '1');
    }

    const sanitized = sanitizePortfolio(parsed);
    return {
      ...sanitized,
      evidencias: {
        ...sanitized.evidencias,
        items: mergedItems,
      },
    };
  } catch {
    return DEFAULT_PORTFOLIO;
  }
}

export function usePortfolioStore() {
  const [data, setData] = useState<PortfolioData>(() => loadInitialPortfolio());
  const [isEditMode, setIsEditMode] = useState(false);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      setSaveNotice('El almacenamiento local alcanzó su límite; usa imágenes más ligeras.');
    }
  }, [data]);

  const notifySaved = useCallback((message = 'Cambios guardados automáticamente') => {
    setSaveNotice(message);
    window.setTimeout(() => {
      setSaveNotice((prev) => (prev === message ? null : prev));
    }, 2800);
  }, []);

  const updateData = useCallback(
    (updater: (prev: PortfolioData) => PortfolioData, message?: string) => {
      setData((prev) => updater(prev));
      notifySaved(message);
    },
    [notifySaved],
  );

  const resetToDefault = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setData(DEFAULT_PORTFOLIO);
    notifySaved('Contenido restaurado a los valores originales');
  }, [notifySaved]);

  const exportPortfolioJson = useCallback(() => {
    try {
      const json = JSON.stringify(data, null, 2);
      const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'portafolio-respaldo-2026.json';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      notifySaved('Respaldo descargado (portafolio-respaldo-2026.json)');
    } catch {
      notifySaved('No se pudo exportar el archivo de respaldo');
    }
  }, [data, notifySaved]);

  const importPortfolioJson = useCallback(
    async (file: File) => {
      try {
        const text = await file.text();
        const parsed = JSON.parse(text) as Partial<PortfolioData> | null;
        if (!parsed || typeof parsed !== 'object' || !parsed.hero || !parsed.evidencias) {
          notifySaved('El archivo no tiene el formato válido del portafolio');
          return;
        }
        const sanitized = sanitizePortfolio(parsed);
        try {
          window.localStorage.setItem(EVIDENCES_V3_KEY, '1');
        } catch {
          // ignore
        }
        setData(sanitized);
        notifySaved('Respaldo importado y guardado en este dispositivo');
      } catch {
        notifySaved('No se pudo leer el archivo JSON seleccionado');
      }
    },
    [notifySaved],
  );

  return {
    data,
    isEditMode,
    setIsEditMode,
    saveNotice,
    updateData,
    resetToDefault,
    exportPortfolioJson,
    importPortfolioJson,
  };
}
