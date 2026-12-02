import { EvidenceItem, WeeklyLogItem } from '../types/portfolio';

export function normalizeQuery(query: string): string {
  return query.trim().toLowerCase();
}

export function matchesWeeklyLogItem(row: WeeklyLogItem, query: string): boolean {
  const q = normalizeQuery(query);
  if (!q) return true;
  return (
    row.periodo.toLowerCase().includes(q) ||
    row.actividad.toLowerCase().includes(q) ||
    row.descripcion.toLowerCase().includes(q) ||
    row.aprendizaje.toLowerCase().includes(q) ||
    row.categoria.toLowerCase().includes(q)
  );
}

export function matchesEvidenceItem(item: EvidenceItem, query: string): boolean {
  const q = normalizeQuery(query);
  if (!q) return true;
  return (
    item.titulo.toLowerCase().includes(q) ||
    item.descripcion.toLowerCase().includes(q) ||
    item.categoria.toLowerCase().includes(q) ||
    item.semana.toLowerCase().includes(q) ||
    item.participacion.toLowerCase().includes(q) ||
    item.resultado.toLowerCase().includes(q) ||
    item.ubicacion.toLowerCase().includes(q) ||
    item.herramientas.toLowerCase().includes(q)
  );
}
