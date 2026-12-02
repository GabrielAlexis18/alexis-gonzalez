export type ActivityCategory =
  | 'Hardware y PC'
  | 'Impresoras'
  | 'Redes y Routers'
  | 'Atención Administrativa';

export interface WeeklyLogItem {
  id: string;
  periodo: string;
  actividad: string;
  categoria: ActivityCategory;
  descripcion: string;
  aprendizaje: string;
}

export interface EvidenceItem {
  id: string;
  imagen: string;
  categoria: string;
  semana: string;
  titulo: string;
  descripcion: string;
  participacion: string;
  resultado: string;
  fechaRegistro: string;
  ubicacion: string;
  herramientas: string;
}

export interface DifficultyCase {
  id: string;
  area: string;
  semana: string;
  titulo: string;
  dificultad: string;
  causa: string;
  acciones: string;
  resultado: string;
  aprendizaje: string;
}

export interface AnnexDocument {
  id: string;
  codigo: string;
  titulo: string;
  subtitulo: string;
  fecha: string;
  resumen: string;
  cuerpo: string[];
  firmanteLabel: string;
  firmanteValor: string;
}

export interface PortfolioData {
  hero: {
    etiqueta: string;
    titulo: string;
    subtitulo: string;
    imagenPortada: string;
    pieFotoPortada: string;
    fotoPerfil: string;
    nombreCorto: string;
    nombreCompleto: string;
    bachillerato: string;
    docenteTutor: string;
    fechaEntrega: string;
    institucionReceptora: string;
    areaAsignada: string;
    periodoRealizacion: string;
    supervisionEmpresa: string;
    metricas: {
      valor: string;
      etiqueta: string;
    }[];
  };
  introduccion: {
    etiqueta: string;
    titulo: string;
    subtitulo: string;
    descripcionInstitucion: string;
    objetivoGeneral: string;
    competenciasEsperadas: string[];
    importanciaFormacion: string;
  };
  institucion: {
    etiqueta: string;
    titulo: string;
    descripcionGeneral: string;
    misionArea: string;
    visionInstitucional: string;
    seccionSoporte: string;
    valores: {
      titulo: string;
      descripcion: string;
    }[];
    servicios: string[];
    estructura: {
      nivel: string;
      nombre: string;
      destacado?: boolean;
    }[];
  };
  actividades: {
    etiqueta: string;
    titulo: string;
    funciones: string[];
    herramientas: {
      grupo: string;
      detalle: string;
    }[];
    bitacora: WeeklyLogItem[];
  };
  evidencias: {
    etiqueta: string;
    titulo: string;
    subtitulo: string;
    items: EvidenceItem[];
  };
  resultados: {
    etiqueta: string;
    titulo: string;
    competenciasTecnicas: string[];
    habilidadesPersonales: string[];
    conocimientosNuevos: string;
    experienciasSignificativas: string;
    aportesPersonales: string;
  };
  dificultades: {
    etiqueta: string;
    titulo: string;
    casos: DifficultyCase[];
  };
  conclusiones: {
    etiqueta: string;
    titulo: string;
    apartados: {
      titulo: string;
      contenido: string;
    }[];
  };
  recomendaciones: {
    etiqueta: string;
    titulo: string;
    actores: {
      numero: string;
      actor: string;
      contenido: string;
    }[];
  };
  anexos: {
    etiqueta: string;
    titulo: string;
    documentos: AnnexDocument[];
  };
}
