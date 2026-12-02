import { PortfolioData } from '../types/portfolio';

export const DEFAULT_PORTFOLIO: PortfolioData = {
  hero: {
    etiqueta: '01. Inicio y Portada · Año lectivo 2026',
    titulo: 'Informe Final de Práctica Profesional',
    subtitulo:
      'Portafolio Digital de Experiencia Laboral en Soporte Técnico Universitario en la Facultad de Humanidades de la Universidad de Panamá.',
    imagenPortada: '/src/assets/images/hero_soporte_universidad_1795104691335.jpg',
    pieFotoPortada:
      'Facultad de Humanidades · Universidad de Panamá — Soporte Técnico, Mantenimiento de Hardware y Redes',
    fotoPerfil: '/src/assets/images/perfil_practicante_1795104690568.jpg',
    nombreCorto: 'Alexis González',
    nombreCompleto: 'Alexis Gabriel González Pineda',
    bachillerato: 'Bachiller en Tecnología Informática · I.P.T. Jeptha B. Duncan',
    docenteTutor: 'Docente tutor: Prof. Ibrain Lin · Entrega: diciembre de 2026',
    fechaEntrega: 'Diciembre de 2026',
    institucionReceptora: 'Universidad de Panamá — Facultad de Humanidades',
    areaAsignada: 'Sección de Soporte Técnico e Infraestructura TI',
    periodoRealizacion: '19 de octubre al 27 de noviembre de 2026',
    supervisionEmpresa: '[Supervisor asignado — Facultad de Humanidades]',
    metricas: [
      {
        valor: '6 sem',
        etiqueta: 'Periodo de práctica · Oct - Nov 2026',
      },
      {
        valor: 'Soporte TI',
        etiqueta: 'Área técnica · Hardware, red e impresión',
      },
      {
        valor: '100 %',
        etiqueta: 'Compromiso y puntualidad',
      },
      {
        valor: '4 áreas',
        etiqueta: 'Cobertura operativa · Equipos, red, impresión y usuarios',
      },
    ],
  },
  introduccion: {
    etiqueta: '02. Introducción',
    titulo: 'Propósito y contexto de la práctica profesional',
    subtitulo:
      'Vinculación formativa entre el Bachillerato en Tecnología Informática del I.P.T. Jeptha B. Duncan y la gestión tecnológica operativa en el entorno universitario.',
    descripcionInstitucion:
      'La Facultad de Humanidades de la Universidad de Panamá concentra diversas escuelas académicas, coordinaciones departamentales, oficinas administrativas, aulas multimedia y laboratorios de cómputo. Su operación diaria depende de equipos de escritorio estables, periféricos de impresión funcionales y conectividad continua para docentes, estudiantes y personal administrativo.',
    objetivoGeneral:
      'Aplicar en un entorno laboral real los conocimientos técnicos adquiridos en el I.P.T. Jeptha B. Duncan mediante la ejecución de tareas de mantenimiento preventivo y correctivo, soporte a usuarios, atención de impresoras y verificación de enlaces de red bajo supervisión institucional.',
    competenciasEsperadas: [
      'Diagnóstico ordenado de fallas de hardware y sistema operativo',
      'Mantenimiento preventivo interno de estaciones de trabajo y periféricos',
      'Configuración básica de conectividad cableada, switches y routers de oficina',
      'Instalación de impresoras en red, controladores y solución de atascos',
      'Registro técnico de incidencias y seguimiento de solicitudes administrativas',
      'Comunicación respetuosa, ética profesional y puntualidad en el servicio',
    ],
    importanciaFormacion:
      'Esta práctica profesional representa el puente decisivo entre el taller escolar y las exigencias reales de un departamento de tecnología institucional. Permite consolidar hábitos de seguridad eléctrica, documentación técnica, trabajo bajo supervisión y criterio resolutivo frente a incidencias cotidianas en un entorno académico de alta demanda.',
  },
  institucion: {
    etiqueta: '03. Conociendo la empresa',
    titulo: 'Universidad de Panamá — Facultad de Humanidades',
    descripcionGeneral:
      'Entorno universitario dedicado a la docencia, investigación y gestión académica, conformado por oficinas administrativas, coordinaciones de departamento, aulas de clase y laboratorios informáticos que requieren disponibilidad tecnológica constante.',
    misionArea:
      'Garantizar la continuidad operativa de las computadoras, redes locales, impresoras y herramientas ofimáticas de la Facultad de Humanidades mediante asistencia técnica oportuna, preventiva y ordenada.',
    visionInstitucional:
      'Consolidar una infraestructura tecnológica universitaria confiable y bien documentada que respalde con eficiencia los procesos académicos, administrativos y de enseñanza en toda la facultad.',
    seccionSoporte:
      'La Sección de Soporte Técnico e Infraestructura TI centraliza la atención de reportes de equipos, el alistamiento de estaciones de trabajo, la revisión de puntos de red y el mantenimiento de hardware en oficinas y salones.',
    valores: [
      {
        titulo: 'Responsabilidad operativa',
        descripcion:
          'Cumplimiento puntual de los horarios asignados y entrega ordenada de cada equipo revisado.',
      },
      {
        titulo: 'Respeto y trato amable',
        descripcion:
          'Atención cordial y clara a personal administrativo, docentes y coordinadores de la facultad.',
      },
      {
        titulo: 'Precisión técnica',
        descripcion:
          'Uso correcto de herramientas, medidas antiestáticas y verificación previa antes de cerrar un reporte.',
      },
      {
        titulo: 'Confidencialidad',
        descripcion:
          'Resguardo estricto de documentos, archivos y cuentas institucionales presentes en los equipos atendidos.',
      },
    ],
    servicios: [
      'Mantenimiento preventivo y correctivo de computadoras de escritorio y laptops institucionales.',
      'Instalación, configuración y resolución de fallas en impresoras locales y compartidas en red.',
      'Verificación de conectividad LAN, ponchado de cableado UTP y revisión de puntos de red.',
      'Instalación de sistemas operativos, controladores, suites ofimáticas y utilidades de respaldo.',
      'Asistencia técnica directa en oficinas administrativas, coordinaciones y aulas multimedia.',
    ],
    estructura: [
      {
        nivel: 'Dirección Superior',
        nombre: 'Decanato de la Facultad de Humanidades',
      },
      {
        nivel: 'Coordinación',
        nombre: 'Jefatura de Servicios Informáticos',
      },
      {
        nivel: 'Unidad de Práctica',
        nombre: 'Sección de Soporte Técnico',
      },
      {
        nivel: 'Rol Desempeñado',
        nombre: 'Practicante de Soporte Técnico — Alexis González',
        destacado: true,
      },
    ],
  },
  actividades: {
    etiqueta: '04. Actividades realizadas',
    titulo: 'Funciones, herramientas y registro semanal de labores',
    funciones: [
      'Limpieza física interna de gabinetes, disipadores, ventiladores y fuentes de poder.',
      'Revisión de módulos de memoria RAM, discos de almacenamiento y cables de datos SATA/energía.',
      'Diagnóstico e instalación de controladores de impresión y liberación de atascos de papel.',
      'Armado y verificación de cables de red Ethernet con conectores RJ45 y comprobador LAN.',
      'Configuración básica de equipos de usuario, cuentas locales, actualizaciones y paquetes ofimáticos.',
      'Apoyo en levantamiento de inventario técnico y traslado seguro de equipos entre oficinas.',
    ],
    herramientas: [
      {
        grupo: 'Hardware y taller',
        detalle:
          'Destornilladores de precisión, brochas antiestáticas, aire comprimido, pasta térmica y multímetro básico.',
      },
      {
        grupo: 'Redes y conectividad',
        detalle:
          'Cable UTP Cat6, conectores RJ45, pinza ponchadora, tester de continuidad de red y switches de acceso.',
      },
      {
        grupo: 'Software y diagnóstico',
        detalle:
          'Windows 10/11, herramientas de diagnóstico S.M.A.R.T., utilidades de red (ipconfig, ping) y controladores oficiales.',
      },
      {
        grupo: 'Ofimática y gestión',
        detalle:
          'Suite Microsoft Office / LibreOffice, lectores PDF, bitácora física de control y hojas de registro semanal.',
      },
    ],
    bitacora: [
      {
        id: 'sem-1',
        periodo: 'Semana 1 · 19 al 23 oct 2026',
        actividad: 'Inducción del área e inventario inicial de estaciones',
        categoria: 'Atención Administrativa',
        descripcion:
          'Recorrido por las oficinas de la Facultad de Humanidades, reconocimiento de normas internas y levantamiento de estado operativo de computadoras y periféricos.',
        aprendizaje:
          'Comprensión del flujo de trabajo del departamento y de la importancia de documentar el estado previo de cada equipo.',
      },
      {
        id: 'sem-2',
        periodo: 'Semana 2 · 26 al 30 oct 2026',
        actividad: 'Mantenimiento preventivo de PCs de escritorio',
        categoria: 'Hardware y PC',
        descripcion:
          'Desmontaje ordenado de gabinetes, limpieza de polvo acumulado en disipadores y ventiladores, verificación de conexiones internas y pruebas de arranque.',
        aprendizaje:
          'Aplicación segura de buenas prácticas de limpieza interna para reducir temperaturas de operación y fallas intermitentes.',
      },
      {
        id: 'sem-3',
        periodo: 'Semana 3 · 02 al 06 nov 2026',
        actividad: 'Atención de impresoras láser y colas de impresión',
        categoria: 'Impresoras',
        descripcion:
          'Limpieza de rodillos de alimentación, revisión de cartuchos de tóner, reinstalación de controladores y solución de colas de impresión bloqueadas en secretarías.',
        aprendizaje:
          'Identificación rápida entre fallas mecánicas de arrastre de papel y errores lógicos en el servicio de impresión.',
      },
      {
        id: 'sem-4',
        periodo: 'Semana 4 · 09 al 13 nov 2026',
        actividad: 'Revisión de cableado estructurado y routers de oficina',
        categoria: 'Redes y Routers',
        descripcion:
          'Elaboración de patch cords Cat6 con norma T568B, prueba de continuidad con tester RJ45 y verificación de enlace en puntos de red y routers locales.',
        aprendizaje:
          'Dominio práctico del ponchado limpio y diagnóstico sistemático de pérdida de enlace físico en redes de oficina.',
      },
      {
        id: 'sem-5',
        periodo: 'Semana 5 · 16 al 20 nov 2026',
        actividad: 'Optimización de sistema operativo y respaldo de datos',
        categoria: 'Hardware y PC',
        descripcion:
          'Respaldo preventivo de carpetas de usuario, actualización de sistema operativo, configuración de suite ofimática y limpieza de software innecesario.',
        aprendizaje:
          'Importancia de asegurar siempre la información del usuario antes de intervenir la configuración de software.',
      },
      {
        id: 'sem-6',
        periodo: 'Semana 6 · 23 al 27 nov 2026',
        actividad: 'Soporte integral en oficinas y cierre de bitácora',
        categoria: 'Atención Administrativa',
        descripcion:
          'Atención de reportes finales en coordinaciones académicas, verificación general de laboratorios y entrega organizada de registros de mantenimiento al supervisor.',
        aprendizaje:
          'Consolidación de autonomía técnica, orden documental y comunicación efectiva al concluir el periodo de práctica.',
      },
    ],
  },
  evidencias: {
    etiqueta: '05. Evidencias de la práctica',
    titulo: 'Registro visual de actividades y trabajos técnicos',
    subtitulo:
      'Documentación fotográfica de las principales labores ejecutadas en campo. Puedes sustituir cualquier fotografía desde tu dispositivo o añadir nuevas fichas.',
    items: [
      {
        id: 'ev-1',
        imagen: '/src/assets/images/evidencia_hardware_pc_1795104690952.jpg',
        categoria: 'Hardware y PC',
        semana: 'Semana 2',
        titulo: 'Mantenimiento preventivo interno de estaciones de trabajo',
        descripcion:
          'Limpieza profunda de placa base, disipador de procesador, ranuras de memoria RAM y fuente de poder en equipos de oficinas administrativas.',
        participacion:
          'Ejecución directa de apertura, limpieza con aire comprimido y brocha antiestática, y verificación posterior de encendido y temperatura.',
        resultado:
          'Reducción de ruido térmico y recuperación de estabilidad operativa en 8 equipos administrativos.',
        fechaRegistro: '28 de octubre de 2026',
        ubicacion: 'Taller de Soporte Técnico · Facultad de Humanidades',
        herramientas: 'Aire comprimido, brocha antiestática, destornilladores de precisión',
      },
      {
        id: 'ev-2',
        imagen: '/src/assets/images/evidencia_impresoras_1795104691467.jpg',
        categoria: 'Impresoras',
        semana: 'Semana 3',
        titulo: 'Mantenimiento de impresoras multifunción y configuración en red',
        descripcion:
          'Inspección de bandejas, limpieza de rodillos de goma, retiro de restos de papel y configuración de impresión compartida por dirección IP.',
        participacion:
          'Asistencia en sitio en coordinaciones académicas para normalizar la impresión de documentos y pruebas diagnósticas.',
        resultado:
          'Eliminación de atascos frecuentes y restablecimiento de impresión continua para el personal de oficina.',
        fechaRegistro: '04 de noviembre de 2026',
        ubicacion: 'Coordinaciones y Secretarías · Facultad de Humanidades',
        herramientas: 'Paño sin pelusa, controlador oficial, página de prueba diagnóstica',
      },
      {
        id: 'ev-3',
        imagen: '/src/assets/images/evidencia_redes_routers_1795104691401.jpg',
        categoria: 'Rack mural de comunicaciones',
        semana: 'Semana 4',
        titulo: 'Mantenimiento preventivo en gabinete de red mural',
        descripcion:
          'Limpieza profunda de gabinete de red mural, switches, patch panel y cableado estructurado, eliminando acumulación de polvo, mejorando la ventilación interna y verificando la estabilidad de las conexiones.',
        participacion:
          'Acceso seguro al rack mural, apertura y limpieza interna de equipos activos y cableado con aire comprimido y brocha antiestática, y verificación posterior del enlace y ventilación.',
        resultado:
          'Optimización del flujo de aire interno, reducción del riesgo de sobrecalentamiento y continuidad operativa estable en los equipos y enlaces de red del gabinete.',
        fechaRegistro: '11 de noviembre de 2026',
        ubicacion: 'Rack mural de comunicaciones · Facultad de Humanidades',
        herramientas: 'Aire comprimido, brocha antiestática, switches, patch panel y cableado estructurado',
      },
      {
        id: 'ev-4',
        imagen: '/src/assets/images/evidencia_soporte_usuarios_1795104690966.jpg',
        categoria: 'Atención Administrativa',
        semana: 'Semana 5',
        titulo: 'Configuración de sistema operativo, ofimática y soporte al usuario',
        descripcion:
          'Alistamiento de estaciones con actualizaciones del sistema, configuración de cuentas, instalación de paquetes ofimáticos y orientación básica al usuario final.',
        participacion:
          'Respaldo previo de archivos, configuración completa del entorno de trabajo y registro de conformidad en bitácora.',
        resultado:
          'Equipos listos para uso diario sin pérdida de documentos institucionales y tiempos de arranque optimizados.',
        fechaRegistro: '18 de noviembre de 2026',
        ubicacion: 'Oficinas Administrativas · Facultad de Humanidades',
        herramientas: 'Windows 11, suite ofimática, lista de verificación técnica',
      },
      {
        id: 'ev-5',
        imagen: '/assets/aistudio/WhatsApp_Image_2026-11-20_at_1.59.08_PM__2__78c43151.jpeg',
        categoria: 'Telefonía IP y Enlace',
        semana: 'Semana 4',
        titulo: 'Instalación y prueba de telefonía IP en oficina administrativa',
        descripcion:
          'Conexión física de terminal telefónica institucional, revisión de puertos posteriores y comprobación de tono y enlace en escritorio de coordinación.',
        participacion:
          'Revisión directa en puesto de secretaría de los puertos del teléfono IP y verificación de continuidad hacia el equipo de escritorio.',
        resultado:
          'Teléfono institucional operativo con enlace activo y área de escritorio ordenada.',
        fechaRegistro: '12 de noviembre de 2026',
        ubicacion: 'Oficina Administrativa · Facultad de Humanidades',
        herramientas: 'Teléfono IP institucional, puerto Ethernet de pared, equipo de escritorio',
      },
      {
        id: 'ev-6',
        imagen: '/src/assets/images/hero_soporte_universidad_1795104691335.jpg',
        categoria: 'Aulas Multimedia',
        semana: 'Semana 1',
        titulo: 'Alistamiento de proyectores y equipos audiovisuales en salones',
        descripcion:
          'Verificación de conexiones HDMI y VGA, puertos de video, audio de aula y compatibilidad con laptops docentes antes del inicio de jornadas académicas.',
        participacion:
          'Pruebas previas de proyección de imagen, ajuste de resolución de pantalla y confirmación de audio en los salones asignados.',
        resultado:
          'Salones multimedia listos y sin interrupciones técnicas durante las clases programadas.',
        fechaRegistro: '22 de octubre de 2026',
        ubicacion: 'Aulas Multimedia · Facultad de Humanidades',
        herramientas: 'Proyector institucional, adaptadores HDMI/VGA, equipo portátil de prueba',
      },
      {
        id: 'ev-7',
        imagen: '/src/assets/images/evidencia_hardware_pc_1795104690952.jpg',
        categoria: 'Almacenamiento y Respaldo',
        semana: 'Semana 5',
        titulo: 'Respaldo preventivo de archivos y optimización de discos',
        descripcion:
          'Copia de seguridad de carpetas institucionales en unidades externas y verificación del estado de salud S.M.A.R.T. de discos duros y SSD.',
        participacion:
          'Clasificación ordenada de documentos de usuario, depuración de archivos temporales y revisión de espacio disponible en disco.',
        resultado:
          'Información administrativa resguardada sin pérdidas y mejora notable en la velocidad de lectura y arranque.',
        fechaRegistro: '19 de noviembre de 2026',
        ubicacion: 'Secretarías Académicas · Facultad de Humanidades',
        herramientas: 'Unidad externa de respaldo, utilidades S.M.A.R.T., gestor de archivos',
      },
      {
        id: 'ev-8',
        imagen: '/src/assets/images/evidencia_soporte_usuarios_1795104690966.jpg',
        categoria: 'Inventario y Control TI',
        semana: 'Semana 6',
        titulo: 'Actualización de inventario tecnológico y etiquetado de activos',
        descripcion:
          'Registro actualizado de números de serie, ubicación por departamento, periféricos asignados y estado operativo al cierre del periodo de práctica.',
        participacion:
          'Verificación física en cada oficina, registro en hoja de control y entrega del consolidado al supervisor del área.',
        resultado:
          'Inventario institucional actualizado con trazabilidad clara por oficina y departamento.',
        fechaRegistro: '25 de noviembre de 2026',
        ubicacion: 'Coordinaciones y Laboratorios · Facultad de Humanidades',
        herramientas: 'Hoja de inventario digital, etiquetas de control, bitácora técnica',
      },
    ],
  },
  resultados: {
    etiqueta: '06. Resultados y aprendizajes',
    titulo: 'Competencias adquiridas y aportes a la facultad',
    competenciasTecnicas: [
      'Diagnóstico metódico de fallas de hardware mediante descarte por componentes (RAM, almacenamiento y fuente).',
      'Limpieza preventiva segura de equipos de cómputo y cambio ordenado de pasta térmica.',
      'Confección y verificación de cableado Ethernet Cat6 bajo estándar T568B.',
      'Instalación de impresoras locales y en red, gestión de colas y resolución de atascos.',
      'Respaldo responsable de información antes de realizar ajustes de sistema operativo.',
    ],
    habilidadesPersonales: [
      'Puntualidad constante y cumplimiento disciplinado de la jornada asignada.',
      'Comunicación respetuosa y paciente al explicar soluciones técnicas a usuarios no especialistas.',
      'Trabajo colaborativo bajo las indicaciones del supervisor de la sección.',
      'Orden y limpieza en el área de taller y durante las visitas a oficinas.',
      'Capacidad para mantener la calma y priorizar tareas cuando coinciden varios reportes.',
    ],
    conocimientosNuevos:
      'Familiarización con la arquitectura real de una red universitaria distribuida por edificios, gestión de impresoras multifunción compartidas en oficinas administrativas y protocolos institucionales de respaldo y resguardo de equipos.',
    experienciasSignificativas:
      'Atender directamente solicitudes reales de secretarías y coordinaciones académicas permitió comprobar el impacto directo del soporte técnico en la continuidad del trabajo universitario y reforzar la seguridad propia al intervenir equipos en producción.',
    aportesPersonales:
      'Apoyo constante en la agilización del mantenimiento preventivo acumulado, ordenamiento de cables de parcheo en puestos de trabajo y registro claro de cada intervención realizada para facilitar el seguimiento posterior de la sección.',
  },
  dificultades: {
    etiqueta: '07. Dificultades y soluciones',
    titulo: 'Retos técnicos enfrentados y metodología de resolución',
    casos: [
      {
        id: 'dif-1',
        area: 'Hardware y PC',
        semana: 'Semana 2',
        titulo: 'Equipo de oficina sin señal de video al encender',
        dificultad:
          'Una computadora de escritorio encendía ventiladores y luces frontales, pero el monitor permanecía completamente sin señal.',
        causa:
          'Acumulación de polvo y falso contacto en los contactos dorados de un módulo de memoria RAM tras años sin limpieza interna.',
        acciones:
          'Se desconectó la energía, se descargó electricidad estática, se extrajo el módulo RAM para limpiar suavemente sus contactos y la ranura con aire comprimido, y se reinsertó con firmeza.',
        resultado:
          'El equipo completó la prueba POST normalmente y entregó señal de video estable sin reemplazar piezas.',
        aprendizaje:
          'Antes de asumir daños graves en tarjeta madre o monitor, verificar siempre limpieza y ajuste físico de memoria y cables internos.',
      },
      {
        id: 'dif-2',
        area: 'Impresoras',
        semana: 'Semana 3',
        titulo: 'Cola de impresión bloqueada y atasco recurrente de hojas',
        dificultad:
          'Una impresora de coordinación dejaba trabajos en estado de error permanente y arrugaba las primeras hojas de cada lote.',
        causa:
          'Acumulación de pelusa y polvo de papel en los rodillos de arrastre junto con un trabajo corrupto retenido en el administrador de impresión.',
        acciones:
          'Se limpiaron los rodillos de goma con paño ligeramente humedecido, se reinició el servicio Spooler de impresión, se depuró la cola y se calibró la guía de la bandeja.',
        resultado:
          'La impresora retomó la impresión continua de documentos administrativos sin nuevos atascos.',
        aprendizaje:
          'Combinar la inspección mecánica del trayecto del papel con la revisión del servicio de cola en el sistema ahorra tiempo de diagnóstico.',
      },
      {
        id: 'dif-3',
        area: 'Redes y Routers',
        semana: 'Semana 4',
        titulo: 'Pérdida intermitente de conexión Ethernet en puesto administrativo',
        dificultad:
          'Un equipo perdía acceso a la red local y a carpetas compartidas cada vez que se movía el escritorio o el cable trasero.',
        causa:
          'Pestillo de retención quebrado y pares internos flojos en el conector RJ45 del cable de parcheo existente.',
        acciones:
          'Se retiró el cable deteriorado, se preparó un nuevo patch cord Cat6 bajo estándar T568B, se validaron los 8 hilos con tester de red y se probó estabilidad con ping continuo.',
        resultado:
          'Conectividad estable a 100 % sin microcortes y verificación inmediata de acceso a recursos de red.',
        aprendizaje:
          'Un conector RJ45 fatigado puede causar fallas intermitentes difíciles de detectar si no se inspecciona físicamente el cableado.',
      },
      {
        id: 'dif-4',
        area: 'Atención Administrativa',
        semana: 'Semana 5',
        titulo: 'Lentitud severa al iniciar sesión y abrir documentos',
        dificultad:
          'Una estación tardaba varios minutos en cargar el escritorio y bloqueaba aplicaciones ofimáticas durante la jornada.',
        causa:
          'Exceso de programas configurados en el inicio automático del sistema, archivos temporales acumulados y fragmentación de almacenamiento.',
        acciones:
          'Previo respaldo de documentos importantes, se deshabilitaron aplicaciones innecesarias al inicio, se ejecutó limpieza de archivos temporales y se verificó el estado S.M.A.R.T. del disco.',
        resultado:
          'Tiempo de arranque reducido notablemente y respuesta fluida en navegador y editor de textos.',
        aprendizaje:
          'El mantenimiento lógico periódico complementa al mantenimiento físico y protege la productividad diaria del usuario.',
      },
    ],
  },
  conclusiones: {
    etiqueta: '08. Conclusiones',
    titulo: 'Valoración personal sobre la preparación profesional',
    apartados: [
      {
        titulo: 'Importancia de la práctica profesional',
        contenido:
          'La experiencia realizada en la Facultad de Humanidades de la Universidad de Panamá permitió comprobar que el soporte técnico institucional requiere tanto dominio operativo como trato humano respetuoso y orden documental.',
      },
      {
        titulo: 'Contribución a la formación técnica',
        contenido:
          'Consolidó los contenidos teóricos del Bachillerato en Tecnología Informática del I.P.T. Jeptha B. Duncan en áreas concretas como arquitectura de computadoras, redes locales, periféricos de impresión y mantenimiento de software.',
      },
      {
        titulo: 'Nivel de preparación para el mundo laboral',
        contenido:
          'Tras seis semanas de trabajo continuo del 19 de octubre al 27 de noviembre de 2026, cuento con mayor seguridad técnica, criterio de diagnóstico por pasos y hábitos de responsabilidad adecuados para integrarme a equipos de soporte TI.',
      },
      {
        titulo: 'Áreas profesionales por fortalecer',
        contenido:
          'Seguir profundizando en administración avanzada de redes VLAN, automatización de despliegues de software y gestión centralizada de inventarios mediante herramientas de mesa de ayuda.',
      },
      {
        titulo: 'Aprendizajes más importantes',
        contenido:
          'Respaldar siempre la información antes de intervenir un equipo, documentar cada solución aplicada y mantener una actitud de aprendizaje continuo ante cualquier falla nueva.',
      },
    ],
  },
  recomendaciones: {
    etiqueta: '09. Recomendaciones',
    titulo: 'Sugerencias constructivas para los tres actores del proceso',
    actores: [
      {
        numero: '01',
        actor: 'Para la institución (Facultad de Humanidades — Sección de Soporte Técnico)',
        contenido:
          'Mantener un calendario semestral de mantenimiento preventivo por oficina y una hoja digital unificada de seguimiento de incidentes para anticipar reemplazos de cableado, tóner y componentes críticos antes del inicio de cada periodo académico.',
      },
      {
        numero: '02',
        actor: 'Para el plantel educativo (I.P.T. Jeptha B. Duncan)',
        contenido:
          'Continuar fortaleciendo las prácticas de taller enfocadas en diagnóstico real de hardware, manejo de impresoras en red, respaldo preventivo de datos y elaboración de bitácoras técnicas, ya que son habilidades de uso diario en cualquier entidad receptora.',
      },
      {
        numero: '03',
        actor: 'Para futuros practicantes',
        contenido:
          'Asumir la práctica profesional con puntualidad, iniciativa respetuosa y libreta de apuntes técnicos desde el primer día; preguntar ante cualquier duda antes de intervenir un equipo institucional y cuidar siempre la confidencialidad de los usuarios.',
      },
    ],
  },
  anexos: {
    etiqueta: '10. Anexos',
    titulo: 'Documentación de respaldo de la práctica profesional',
    documentos: [
      {
        id: 'doc-01',
        codigo: 'DOC-01',
        titulo: 'Carta de Asignación de Práctica Profesional',
        subtitulo: 'Referencia institucional de ubicación y periodo académico',
        fecha: 'Octubre de 2026',
        resumen:
          'Documento de asignación formal emitido para el cumplimiento de la práctica profesional del Bachillerato en Tecnología Informática.',
        cuerpo: [
          'Por medio del presente documento se hace constar la asignación del estudiante Alexis Gabriel González Pineda, cursante del Bachillerato en Tecnología Informática del I.P.T. Jeptha B. Duncan, bajo la tutoría académica del Prof. Ibrain Lin.',
          'La institución receptora designada corresponde a la Universidad de Panamá — Facultad de Humanidades, específicamente en la Sección de Soporte Técnico e Infraestructura TI, durante el periodo comprendido del 19 de octubre al 27 de noviembre de 2026.',
          'El estudiante desempeñará labores de apoyo en mantenimiento preventivo y correctivo de equipos informáticos, revisión básica de redes, atención de periféricos de impresión y soporte técnico de primer nivel.',
        ],
        firmanteLabel: 'Docente tutor asignado',
        firmanteValor: 'Prof. Ibrain Lin · I.P.T. Jeptha B. Duncan',
      },
      {
        id: 'doc-02',
        codigo: 'DOC-02',
        titulo: 'Constancia de Culminación y Horas Cumplidas',
        subtitulo: 'Certificación del periodo del 19 de octubre al 27 de noviembre de 2026',
        fecha: 'Diciembre de 2026',
        resumen:
          'Acreditación de asistencia, cumplimiento de seis semanas de práctica profesional y desempeño satisfactorio en la Sección de Soporte Técnico.',
        cuerpo: [
          'Se deja constancia de que el estudiante Alexis Gabriel González Pineda cumplió de manera satisfactoria con su periodo de Práctica Profesional en la Sección de Soporte Técnico e Infraestructura TI de la Facultad de Humanidades de la Universidad de Panamá.',
          'La jornada práctica se desarrolló de forma ininterrumpida del 19 de octubre al 27 de noviembre de 2026 (6 semanas lectivas), demostrando puntualidad, responsabilidad operativa, trato respetuoso y disposición constante hacia las tareas asignadas.',
          'Se extiende el presente registro como respaldo documental del Informe Final correspondiente al año lectivo 2026.',
        ],
        firmanteLabel: 'Supervisión en empresa',
        firmanteValor: '[Supervisor asignado — Facultad de Humanidades]',
      },
      {
        id: 'doc-03',
        codigo: 'DOC-03',
        titulo: 'Formato de Supervisión y Evaluación Semanal',
        subtitulo: 'Criterios de desempeño técnico y actitudinal en campo',
        fecha: 'Octubre - Noviembre de 2026',
        resumen:
          'Instrumento de seguimiento semanal sobre puntualidad, seguridad en taller, calidad técnica y relación con el usuario.',
        cuerpo: [
          'Evaluación periódica aplicada al practicante Alexis Gabriel González Pineda durante su estancia en la Universidad de Panamá — Facultad de Humanidades.',
          'Criterios evaluados semanalmente: (1) Puntualidad y presentación personal; (2) Aplicación de normas de seguridad y cuidado de hardware; (3) Claridad y orden en el diagnóstico de fallas; (4) Respeto, escucha y trato cordial a usuarios administrativos y docentes; (5) Cumplimiento de registros en bitácora.',
          'Observación general del proceso: Evolución sostenida desde la fase de inducción en la Semana 1 hasta la atención autónoma supervisada en las Semanas 5 y 6.',
        ],
        firmanteLabel: 'Evaluación institucional y académica',
        firmanteValor: '[Supervisor asignado — Facultad de Humanidades] / Prof. Ibrain Lin',
      },
      {
        id: 'doc-04',
        codigo: 'DOC-04',
        titulo: 'Resumen Estadístico de Bitácora Técnica',
        subtitulo: 'Consolidado operativo de semanas, categorías y evidencias',
        fecha: 'Noviembre de 2026',
        resumen:
          'Síntesis cuantitativa generada a partir del registro semanal de actividades y fichas de evidencia documentadas en este portafolio.',
        cuerpo: [
          'Estudiante practicante: Alexis Gabriel González Pineda · I.P.T. Jeptha B. Duncan · Docente tutor: Prof. Ibrain Lin.',
          'Área receptora: Sección de Soporte Técnico e Infraestructura TI — Universidad de Panamá, Facultad de Humanidades (19 de octubre al 27 de noviembre de 2026).',
          'Cobertura operativa documentada: 4 áreas técnicas principales (Hardware y PC, Impresoras, Redes y Routers, Atención Administrativa) con registro continuo semanal y respaldo visual verificable.',
        ],
        firmanteLabel: 'Elaborado por',
        firmanteValor: 'Alexis Gabriel González Pineda · Entrega: diciembre de 2026',
      },
    ],
  },
};
