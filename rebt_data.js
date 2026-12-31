/* ============================================================================
 * Base de datos normativa REBT (RD 842/2002) y Guías Técnicas + Supuestos CLM
 * Práctica docente · 1.º CFGS SEA (TPIE) · IES Justo Millán (Hellín, CLM)
 * Sin datos reales de personas ni empresas.
 * ffgeduca · PolyForm Noncommercial 1.0.0
 * ========================================================================== */

window.REBT_DATA = (function () {
  const NORMATIVE_REVIEW_DATE = "2026-12-30";

  const ITC_BT_04_LIMITS = {
    vivienda_unifamiliar: { label: "Vivienda unifamiliar", maxKw: 50, requiresProjectNote: "P > 50 kW requiere Proyecto (ITC-BT-04 ap. 3.1 grupo F)." },
    edificio_viviendas: { label: "Edificio de viviendas", maxKw: 100, requiresProjectNote: "P > 100 kW por CGP requiere Proyecto (ITC-BT-04 ap. 3.1 grupo E)." },
    industria: { label: "Establecimiento industrial / taller", maxKw: 20, requiresProjectNote: "P > 20 kW requiere Proyecto (ITC-BT-04 ap. 3.1 grupo A)." },
    local_comercial: { label: "Local comercial u oficina (no LPC)", maxKw: 100, requiresProjectNote: "Si no es LPC y ≤ 100 kW/CGP admite MTD; si es húmedo/mojado ≤ 10 kW." },
    local_humedo: { label: "Local húmedo, polvoriento o mojado", maxKw: 10, requiresProjectNote: "P > 10 kW requiere Proyecto (ITC-BT-04 ap. 3.1 grupos B1/C1)." },
    garaje_natural: { label: "Garaje con ventilación natural", maxPlazas: 5, maxKw: 100, requiresProjectNote: "Más de 5 plazas (o ventilación forzada) requiere Proyecto (grupos G/H)." },
    garaje_forzado: { label: "Garaje con ventilación forzada", maxPlazas: 0, maxKw: 0, requiresProjectNote: "Requiere Proyecto cualquiera que sea su ocupación (grupo G)." },
    lpc: { label: "Local de Pública Concurrencia (LPC)", maxKw: 0, requiresProjectNote: "Requiere Proyecto sin límite de potencia (ITC-BT-04 ap. 3.1 grupo I)." },
    atex: { label: "Local con riesgo de incendio o explosión (ATEX)", maxKw: 0, requiresProjectNote: "Requiere Proyecto sin límite de potencia (grupo L)." },
    alumbrado_ext: { label: "Alumbrado exterior", maxKw: 5, requiresProjectNote: "P > 5 kW requiere Proyecto (grupo K) + RD 1890/2008." }
  };

  // Escalones monofásicos 230 V (Guía-BT-10 Tabla C / Guía-BT-25 Tabla A)
  const ESCALONES_MONOFASICOS = [
    { iga: 25, potenciaW: 5750, grado: "Básica" },
    { iga: 32, potenciaW: 7360, grado: "Básica" },
    { iga: 40, potenciaW: 9200, grado: "Elevada" },
    { iga: 50, potenciaW: 11500, grado: "Elevada" },
    { iga: 63, potenciaW: 14490, grado: "Elevada" }
  ];

  // Escalones trifásicos 400 V orientativos para locales/pequeña industria en MTD (cos phi = 1 -> √3 * 400 * In)
  const ESCALONES_TRIFASICOS = [
    { iga: 16, potenciaW: 11085 },
    { iga: 20, potenciaW: 13856 },
    { iga: 25, potenciaW: 17321 },
    { iga: 32, potenciaW: 22170 },
    { iga: 40, potenciaW: 27713 },
    { iga: 50, potenciaW: 34641 },
    { iga: 63, potenciaW: 43648 }
  ];

  // Tabla 1 ITC-BT-25 (REBT): circuitos interiores en viviendas (incluye C13 conforme a ITC-BT-52)
  const CIRCUITOS_BT25 = {
    C1: { nombre: "C1 · Iluminación", pToma: 200, fs: 0.75, fu: 0.5, pia: 10, maxPtos: 30, minSecc: 1.5, minTubo: 16, lMaxB: 27 },
    C2: { nombre: "C2 · Tomas uso general", pToma: 3450, fs: 0.2, fu: 0.25, pia: 16, maxPtos: 20, minSecc: 2.5, minTubo: 20, lMaxB: 28 },
    C3: { nombre: "C3 · Cocina y horno", pToma: 5400, fs: 0.5, fu: 0.75, pia: 25, maxPtos: 2, minSecc: 6, minTubo: 25, lMaxB: 43 },
    C4: { nombre: "C4 · Lavadora, lavavajillas y termo", pToma: 3450, fs: 0.66, fu: 0.75, pia: 20, maxPtos: 3, minSecc: 4, minTubo: 20, lMaxB: 36 },
    C5: { nombre: "C5 · Baño y auxiliares de cocina", pToma: 3450, fs: 0.4, fu: 0.5, pia: 16, maxPtos: 6, minSecc: 2.5, minTubo: 20, lMaxB: 28 },
    C6: { nombre: "C6 · Adicional C1 (iluminación)", pToma: 200, fs: 0.75, fu: 0.5, pia: 10, maxPtos: 30, minSecc: 1.5, minTubo: 16, lMaxB: 27 },
    C7: { nombre: "C7 · Adicional C2 (uso general)", pToma: 3450, fs: 0.2, fu: 0.25, pia: 16, maxPtos: 20, minSecc: 2.5, minTubo: 20, lMaxB: 28 },
    C8: { nombre: "C8 · Calefacción eléctrica", pToma: 5750, pDisplay: "5 750 W (máx./circ.)", potenciaEsPorCircuito: true, fs: 1.0, fsDisplay: "–", fu: 1.0, fuDisplay: "–", pia: 25, maxPtos: 99, maxPtosDisplay: "–", minSecc: 6, minTubo: 25, lMaxB: 43 },
    C9: { nombre: "C9 · Aire acondicionado", pToma: 5750, pDisplay: "5 750 W (máx./circ.)", potenciaEsPorCircuito: true, fs: 1.0, fsDisplay: "–", fu: 1.0, fuDisplay: "–", pia: 25, maxPtos: 99, maxPtosDisplay: "–", minSecc: 6, minTubo: 25, lMaxB: 43 },
    C10: { nombre: "C10 · Secadora independiente", pToma: 3450, fs: 1.0, fu: 0.75, pia: 16, maxPtos: 1, minSecc: 2.5, minTubo: 20, lMaxB: 28 },
    C11: { nombre: "C11 · Automatización / domótica", pToma: 2300, pDisplay: "2 300 W (máx./circ.)", potenciaEsPorCircuito: true, fs: 1.0, fsDisplay: "–", fu: 1.0, fuDisplay: "–", pia: 10, maxPtos: 99, maxPtosDisplay: "–", minSecc: 1.5, minTubo: 16, lMaxB: 27 },
    C12: { nombre: "C12 · Adicional C3/C4/C5", pToma: 3450, fs: 0.5, fu: 0.75, pia: 16, maxPtos: 6, minSecc: 2.5, minTubo: 20, lMaxB: 28 },
    C13: { nombre: "C13 · Infraestructura para recarga de vehículo eléctrico", pToma: 3680, pDisplay: "3 680 W (BT-52)*", fs: 1.0, fu: 1.0, pia: 16, piaDisplay: "16 A (BT-52)*", maxPtos: 1, maxPtosDisplay: "1 (monof. BT-52)*", minSecc: 2.5, minTubo: 20, lMaxB: null, lMaxBDisplay: "– (ΔU ≤ 5 %)" }
  };

  // Subcircuitos recomendados al dividir C4 según Nota 8 de la Tabla 1 (Guía-BT-25)
  const C4_SPLIT_DEFS = [
    { codigo: "C4.1", nombre: "C4.1 · Lavadora", minSecc: 2.5, pia: 16, minTubo: 20, defaultW: 1800 },
    { codigo: "C4.2", nombre: "C4.2 · Lavavajillas", minSecc: 2.5, pia: 16, minTubo: 20, defaultW: 1500 },
    { codigo: "C4.3", nombre: "C4.3 · Termo eléctrico", minSecc: 2.5, pia: 16, minTubo: 20, defaultW: 1200 }
  ];

  // Diámetros mínimos exteriores de tubos (Guía-BT-21):
  // Empotradas Tabla 5 (1..5 cond.), Superficiales Tabla 2 (1..5 cond.), Enterradas Tabla 9 (<=6, 7..10 cond.)
  const TUBO_EMPOTRADO_TAB5 = {
    "1.5": { 1: 12, 2: 12, 3: 16, 4: 16, 5: 20 },
    "2.5": { 1: 12, 2: 16, 3: 20, 4: 20, 5: 20 },
    "4":   { 1: 12, 2: 16, 3: 20, 4: 20, 5: 25 },
    "6":   { 1: 12, 2: 16, 3: 25, 4: 25, 5: 25 },
    "10":  { 1: 16, 2: 25, 3: 25, 4: 32, 5: 32 },
    "16":  { 1: 20, 2: 25, 3: 32, 4: 32, 5: 40 },
    "25":  { 1: 25, 2: 32, 3: 40, 4: 40, 5: 50 },
    "35":  { 1: 25, 2: 40, 3: 40, 4: 50, 5: 50 },
    "50":  { 1: 32, 2: 40, 3: 50, 4: 50, 5: 63 }
  };

  const TUBO_SUPERFICIAL_TAB2 = {
    "1.5": { 1: 12, 2: 12, 3: 16, 4: 16, 5: 16 },
    "2.5": { 1: 12, 2: 12, 3: 16, 4: 16, 5: 20 },
    "4":   { 1: 12, 2: 16, 3: 20, 4: 20, 5: 20 },
    "6":   { 1: 12, 2: 16, 3: 20, 4: 20, 5: 25 },
    "10":  { 1: 16, 2: 20, 3: 25, 4: 32, 5: 32 },
    "16":  { 1: 16, 2: 25, 3: 32, 4: 32, 5: 32 },
    "25":  { 1: 20, 2: 32, 3: 32, 4: 40, 5: 40 },
    "35":  { 1: 25, 2: 32, 3: 40, 4: 40, 5: 50 },
    "50":  { 1: 32, 2: 40, 3: 50, 4: 50, 5: 63 }
  };

  const TUBO_ENTERRADO_TAB9 = {
    "1.5": { 3: 25, 4: 25, 5: 25, 6: 25 },
    "2.5": { 3: 32, 4: 32, 5: 32, 6: 32 },
    "4":   { 3: 40, 4: 40, 5: 40, 6: 40 },
    "6":   { 3: 50, 4: 50, 5: 50, 6: 50 },
    "10":  { 3: 63, 4: 63, 5: 63, 6: 63 },
    "16":  { 3: 63, 4: 63, 5: 63, 6: 63 },
    "25":  { 3: 90, 4: 90, 5: 90, 6: 90 },
    "35":  { 3: 90, 4: 90, 5: 90, 6: 90 },
    "50":  { 3: 110, 4: 110, 5: 110, 6: 110 }
  };

  const METODOS_BT20 = [
    { id: "tubo_empotrado", label: "Bajo tubo empotrado", minV: "450/750 V", tubeTable: "tab5" },
    { id: "tubo_superficie", label: "Bajo tubo en superficie", minV: "450/750 V", tubeTable: "tab2" },
    { id: "tubo_enterrado", label: "Bajo tubo enterrado", minV: "0,6/1 kV", tubeTable: "tab9" },
    { id: "canal_ip4x", label: "Canal protectora (IP4X)", minV: "450/750 V", tubeTable: "none" },
    { id: "sobre_pared", label: "Directamente sobre pared", minV: "0,6/1 kV", tubeTable: "none" },
    { id: "bandeja", label: "En bandeja o soporte", minV: "cubierta", sheathOnly: true, tubeTable: "none" },
    { id: "hueco_obra", label: "Hueco de construcción", minV: "0,6/1 kV", tubeTable: "none" }
  ];

  // Cajas de Protección y Medida (ref. i-DE NI 42.72.00 / ITC-BT-13)
  const CPM_TYPES = {
    "CPM1-D2-M": { label: "CPM1-D2-M · 1 usuario monofásico (≤ 63 A · 1 BUC NH-00)", fases: "Monofásica", maxIn: 63, maxKw: 15 },
    "CPM2-D4-M": { label: "CPM2-D4-M · 1 usuario trifásico (≤ 63 A · 3 BUC NH-00)", fases: "Trifásica", maxIn: 63, maxKw: 43.6 },
    "CPM-2": { label: "CPM-2 · 2 usuarios mismo emplazamiento (≤ 63 A/usuario)", fases: "Ambas", maxIn: 63, maxKw: 43.6 }
  };

  // Cajas Generales de Protección (ref. i-DE NI 76.50.01 / MT 2.80.12 Tabla 2)
  const CGP_TYPES = {
    "CGP-7-100/BUC": { label: "CGP-7-100/BUC · 100 A (≤ 62 kW · fachada/nicho)", inA: 100, maxKw: 62, acometida: "Ambas" },
    "CGP-7-160/BUC": { label: "CGP-7-160/BUC · 160 A (≤ 99 kW · fachada/nicho)", inA: 160, maxKw: 99, acometida: "Ambas" },
    "CGP-7-250/BUC": { label: "CGP-7-250/BUC · 250 A (≤ 155 kW · fachada/nicho)", inA: 250, maxKw: 155, acometida: "Ambas" },
    "CGP-9-250/BUC": { label: "CGP-9-250/BUC · 250 A (≤ 155 kW · subt. interior)", inA: 250, maxKw: 155, acometida: "Subterránea" },
    "CGP-10-250/BUC": { label: "CGP-10-250/BUC · 250 A (≤ 155 kW · subt. nicho fachada)", inA: 250, maxKw: 155, acometida: "Subterránea" },
    "CGP-7-400/BUC": { label: "CGP-7-400/BUC · 400 A (≤ 249 kW · cliente único T.I.)", inA: 400, maxKw: 249, acometida: "Ambas" }
  };

  const FUSIBLES_CPM_GG = [25, 32, 40, 50, 63, 80, 100];
  const FUSIBLES_CGP_GG = [63, 80, 100, 125, 160, 200, 250, 315];

  // Límites de caída de tensión (Guía-BT-Anexo 2 Tabla 6)
  const CDT_LIMITS = {
    lga_concentrados: 0.5,
    lga_parciales: 1.0,
    di_unico: 1.5,
    di_concentrados: 1.0,
    di_parciales: 0.5,
    int_vivienda: 3.0,
    int_alumbrado: 3.0,
    int_fuerza: 5.0
  };

  const GLOSSARY = [
    { term: "MTD", desc: "Memoria Técnica de Diseño. Documento técnico simplificado admitido cuando la instalación no supera los límites de la ITC-BT-04." },
    { term: "CIE", desc: "Certificado de Instalación Eléctrica (antiguo boletín). Documento oficial que certifica la ejecución y las medidas UNE 20-460." },
    { term: "CGP / CPM", desc: "Caja General de Protección (varios usuarios) / Caja de Protección y Medida (un único usuario, integra fusibles y contador)." },
    { term: "LGA", desc: "Línea General de Alimentación. Enlaza la CGP con la centralización de contadores (no existe en suministros de un único usuario)." },
    { term: "DI", desc: "Derivación Individual. Parte de la centralización o CPM hasta los dispositivos generales de mando y protección del usuario." },
    { term: "IGA", desc: "Interruptor General Automático. Protección general omnipolar contra sobrecargas y cortocircuitos (PdC ≥ 4 500 A). Fija la Potencia Prevista." },
    { term: "ICP", desc: "Interruptor de Control de Potencia (hasta 63 A; hoy integrado habitualmente en contador telegestionado según RD 1110/2007)." },
    { term: "PIA", desc: "Pequeño Interruptor Automático de corte omnipolar que protege cada circuito interior frente a sobrecargas y cortocircuitos." },
    { term: "ID (DDR)", desc: "Interruptor Diferencial Residual. Protege frente a contactos indirectos y complementariamente directos (≤ 30 mA en viviendas; máx. 5 circuitos/ID)." },
    { term: "PE / CPN", desc: "Conductor de Protección (verde-amarillo). Une masas metálicas y tomas de tierra para garantizar RA·Ia ≤ U en esquema TT." },
    { term: "CUPS", desc: "Código Universal del Punto de Suministro (20–22 caracteres). Campo obligatorio en el Bloque 02 del CIE de Castilla-La Mancha." },
    { term: "LPC / ATEX", desc: "Local de Pública Concurrencia (ITC-BT-28) / Atmósferas Explosivas (ITC-BT-29). Exigen siempre Proyecto técnico, nunca MTD." }
  ];

  const BOE_REBT_BASE_URL = "https://www.boe.es/biblioteca_juridica/codigos/abrir_pdf.php?fich=326_Reglamento_electrotecnico_para_baja_tension_e_ITC.pdf";

  function makeBoeRef(id, itc, apartado, titulo, paginaBoe, resumen, puntosClave, notaDocente, relacionadas) {
    return {
      id,
      itc,
      apartado,
      titulo,
      resumen,
      puntosClave: puntosClave || [],
      notaDocente: notaDocente || "",
      relacionadas: relacionadas || [],
      paginaBoe,
      urlBoe: `${BOE_REBT_BASE_URL}#page=${paginaBoe}`
    };
  }

  const NORMATIVA_REFS = {
    bt04: makeBoeRef(
      "bt04", "ITC-BT-04", "Apdo. 3.1 y 4", "Documentación y puesta en servicio de las instalaciones", 57,
      "Determina qué instalaciones nuevas, ampliaciones o reformas precisan proyecto técnico y cuáles admiten Memoria Técnica de Diseño (MTD).",
      [
        "Vivienda unifamiliar: MTD hasta 50 kW (grupo F); proyecto si P > 50 kW.",
        "Edificios destinados principalmente a viviendas: proyecto si P > 100 kW por CGP (grupo E).",
        "Establecimientos industriales: proyecto si P > 20 kW (grupo A).",
        "Locales húmedos, polvorientos o mojados: proyecto si P > 10 kW (grupos B1/C1).",
        "Garajes: ventilación natural ≤ 5 plazas admite MTD; > 5 plazas o ventilación forzada exige proyecto (grupos G/H).",
        "Locales de pública concurrencia (LPC) y ATEX: proyecto siempre, sin límite de potencia."
      ],
      "Una incoherencia habitual en CLM es tramitar por MTD un local de pública concurrencia pequeño (p. ej. un bar de 4 kW) o un garaje con ventilación forzada.",
      ["bt05", "bt28", "bt29"]
    ),
    bt05: makeBoeRef(
      "bt05", "ITC-BT-05", "Apdo. 4.1", "Verificaciones e inspecciones", 60,
      "Establece las verificaciones previas a la puesta en servicio y las instalaciones sujetas a inspección inicial y periódica por organismo de control (OCA).",
      [
        "Todas las instalaciones deben ser verificadas antes de su puesta en servicio por el instalador.",
        "Exigen inspección inicial por OCA: LPC, ATEX, industrias > 100 kW, locales mojados > 25 kW, alumbrado exterior > 5 kW y piscinas > 10 kW, entre otros."
      ],
      "Las viviendas, oficinas no LPC y garajes de ≤ 5 plazas con ventilación natural no precisan inspección inicial por OCA.",
      ["bt04", "bt19_aisl"]
    ),
    bt09: makeBoeRef(
      "bt09", "ITC-BT-09", "Apdo. 10", "Instalaciones de alumbrado exterior", 101,
      "Regula las instalaciones de alumbrado exterior y fija el límite de tensión de contacto en la puesta a tierra.",
      [
        "La máxima resistencia de puesta a tierra será tal que en el peor de los casos no puedan producirse tensiones de contacto superiores a 24 V en las partes metálicas accesibles.",
        "La ITC-BT-24 (apdo. 4.1) cita expresamente este apartado como ejemplo donde se exige 24 V."
      ],
      "Conviene distinguirlo de otros exteriores o locales húmedos que no son automáticamente conductores por sí mismos.",
      ["bt18", "bt24", "bt33"]
    ),
    bt10: makeBoeRef(
      "bt10", "ITC-BT-10", "Apdos. 2 a 4", "Previsión de cargas para suministros en baja tensión", 102,
      "Fija los grados de electrificación en viviendas y la carga mínima prevista en locales, oficinas, garajes e industrias.",
      [
        "Electrificación básica en vivienda: 5 750 W (25 A) o 7 360 W (32 A).",
        "Electrificación elevada en vivienda: mínimo 9 200 W (40 A) si S > 160 m², aire acondicionado, calefacción eléctrica, secadora, domótica o exceso de puntos.",
        "Locales comerciales y oficinas: mínimo 100 W/m² y ≥ 3 450 W por local.",
        "Garajes: ≥ 10 W/m² con ventilación natural y ≥ 20 W/m² con ventilación forzada (mínimo 3 450 W)."
      ],
      "No confundir potencia prevista (capacidad fijada por el IGA según BT-10) con potencia instalada (suma nominal de los receptores en el CIE).",
      ["bt25", "bt15"]
    ),
    bt13: makeBoeRef(
      "bt13", "ITC-BT-13", "Apdos. 1 y 2", "Cajas generales de protección (CGP y CPM)", 111,
      "Regula la ubicación, protección y características de las cajas generales de protección y de las cajas de protección y medida.",
      [
        "En suministros para uno o dos usuarios alimentados desde el mismo lugar se emplea CPM sin LGA.",
        "En edificios con varios usuarios y LGA se instala CGP acorde a la potencia prevista y al tipo de acometida."
      ],
      "En territorio i-DE, aplicar además las especificaciones particulares MT 2.80.12 (NI 42.72.00 para CPM y NI 76.50.01 para CGP).",
      ["bt14", "bt15"]
    ),
    bt14: makeBoeRef(
      "bt14", "ITC-BT-14", "Apdo. 3", "Línea general de alimentación (LGA)", 113,
      "Define las prescripciones de la línea que enlaza la CGP con la centralización de contadores.",
      [
        "Cables de tensión asignada 0,6/1 kV, no propagadores del incendio y con emisión de humos y opacidad reducida.",
        "Caída de tensión máxima: 0,5 % con contadores totalmente concentrados y 1,0 % con centralizaciones parciales.",
        "Sección mínima reglamentaria: 10 mm² en cobre y 16 mm² en aluminio."
      ],
      "En instalaciones i-DE, la Tabla 1 de MT 2.80.12 parte habitualmente de 16 mm² Cu para fusible gG de 63 A.",
      ["bt13", "bt15", "bt19"]
    ),
    bt15: makeBoeRef(
      "bt15", "ITC-BT-15", "Apdo. 3", "Derivaciones individuales (DI)", 115,
      "Regula el tramo comprendido entre la centralización de contadores o CPM y el cuadro general de mando y protección del usuario.",
      [
        "Sección mínima reglamentaria: 6 mm² en cobre (conductor de fase, neutro y protección).",
        "Diámetro exterior mínimo del tubo de protección: Ø 32 mm (previendo ampliación).",
        "Caída de tensión máxima: 1,5 % en suministro único (CPM), 1,0 % en contadores concentrados y 0,5 % en centralizaciones parciales."
      ],
      "La caída de tensión puede compensarse entre la DI y la instalación interior siempre que no se supere la suma de los límites reglamentarios.",
      ["bt14", "bt19", "bt20", "bt21"]
    ),
    bt17: makeBoeRef(
      "bt17", "ITC-BT-17", "Apdo. 1", "Dispositivos generales e individuales de mando y protección", 122,
      "Establece la situación, características de envolvente y dispositivos mínimos del cuadro general de mando y protección (CGMP).",
      [
        "Altura de montaje en viviendas: entre 1,4 m y 2,0 m (en locales comerciales o industriales, mínimo 1,0 m).",
        "Envolvente con grado mínimo IP30 e IK07 en viviendas (según influencias externas en otros locales).",
        "IGA omnipolar independiente con poder de corte mínimo de 4 500 A (4,5 kA)."
      ],
      "El ICP se integra hoy habitualmente en el contador telegestionado (RD 1110/2007), pero el IGA omnipolar sigue siendo obligatorio en el cuadro.",
      ["bt23", "bt24", "bt25"]
    ),
    bt18: makeBoeRef(
      "bt18", "ITC-BT-18", "Apdo. 9", "Instalaciones de puesta a tierra", 129,
      "Regula la ejecución de electrodos, líneas de enlace y principal, conductores de equipotencialidad y el valor límite de tensión de contacto.",
      [
        "La resistencia de tierra será tal que cualquier masa no pueda dar lugar a tensiones de contacto superiores a 24 V en local o emplazamiento conductor y 50 V en los demás casos.",
        "Un local húmedo o exterior no es un emplazamiento conductor por sí mismo; deben comprobarse sus condiciones reales o la ITC particular aplicable."
      ],
      "Ejemplos donde el REBT sí exige explícitamente 24 V: instalaciones en obras (ITC-BT-33, apdo. 4.2) y alumbrado exterior (ITC-BT-09, apdo. 10).",
      ["bt24", "bt33", "bt09"]
    ),
    bt19: makeBoeRef(
      "bt19", "ITC-BT-19", "Apdo. 2.2.3", "Instalaciones interiores o receptoras. Prescripciones generales", 132,
      "Remite para la determinación de la intensidad máxima admisible (Iadm) y los factores de corrección (temperatura, agrupamiento y resistividad) a la norma UNE vigente.",
      [
        "Esta aplicación no incrusta tablas UNE: el alumnado consulta Iadm y f_agrup en UNE-HD 60364-5-52 (40 °C en aire / 25 °C enterrado) o en su manual del REBT de clase y los introduce para su verificación.",
        "Deben aplicarse factores de corrección cuando varios circuitos discurren agrupados o a temperaturas distintas de la de referencia (40 °C aire / 25 °C terreno).",
        "Todos los dispositivos de protección de cabecera de circuitos serán de corte omnipolar cuando afecten al neutro."
      ],
      "El umbral orientativo de no aplicar reducción en tramos paralelos inferiores a 2 m figura en la Guía-BT-19 (pág. 13), no en el texto literal del REBT ni en UNE-HD 60364-5-52.",
      ["bt19_aisl", "bt20", "bt21"]
    ),
    bt19_aisl: makeBoeRef(
      "bt19_aisl", "ITC-BT-19", "Apdo. 2.9", "Resistencia de aislamiento y rigidez dieléctrica", 136,
      "Fija los valores mínimos de resistencia de aislamiento exigibles en la verificación de instalaciones interiores.",
      [
        "Para instalaciones de tensión nominal ≤ 500 V (distintas de MBTS/MBTP): tensión de ensayo de 500 Vcc y resistencia mínima ≥ 0,5 MΩ.",
        "Se mide entre conductores activos tomados dos a dos y entre todos los conductores activos unidos y tierra."
      ],
      "En instalaciones nuevas los valores reales con megóhmetro suelen situarse muy por encima de 0,5 MΩ (decenas o cientos de MΩ).",
      ["bt05", "bt24"]
    ),
    bt20: makeBoeRef(
      "bt20", "ITC-BT-20", "Apdo. 2.2", "Sistemas de instalación de canalizaciones", 141,
      "Especifica los tipos de conductores o cables y las condiciones de montaje según el sistema de canalización elegido.",
      [
        "Bajo tubo (2.2.1): tensión asignada no inferior a 450/750 V.",
        "Fijados directamente sobre pared (2.2.2): cables de tensión asignada no inferior a 0,6/1 kV con aislamiento y cubierta.",
        "Enterrados (2.2.3): bajo tubo, salvo que tengan cubierta y tensión asignada 0,6/1 kV.",
        "En bandeja o soporte (2.2.9): literalmente exige «conductores aislados con cubierta», sin fijar 0,6/1 kV en el texto reglamentario."
      ],
      "En la práctica habitual sobre bandeja se instala cable RZ1-K (0,6/1 kV), pero conviene diferenciar la exigencia literal de la ITC-BT-20 de la práctica habitual.",
      ["bt19", "bt21"]
    ),
    bt21: makeBoeRef(
      "bt21", "ITC-BT-21", "Apdo. 1.2 y Tabla 5", "Tubos y canales protectoras", 147,
      "Fija las características mecánicas y los diámetros exteriores mínimos de tubos protectores según el número y sección de conductores.",
      [
        "En canalizaciones empotradas (Tabla 5), p. ej. 3 conductores unipolares: 1,5 mm² → Ø 16 mm; 2,5 mm² → Ø 20 mm; 4 mm² → Ø 20 mm; 6 mm² → Ø 25 mm.",
        "Si hay más de 5 conductores o secciones distintas, la sección interior del tubo será ≥ 3× la ocupada por los conductores (empotrados)."
      ],
      "En la Derivación Individual la ITC-BT-15 impone además un diámetro exterior mínimo de Ø 32 mm.",
      ["bt15", "bt20", "bt25"]
    ),
    bt23: makeBoeRef(
      "bt23", "ITC-BT-23", "Apdo. 3", "Protección contra sobretensiones", 155,
      "Establece los criterios de protección frente a sobretensiones transitorias en instalaciones de baja tensión.",
      [
        "Se coordina la instalación de descargadores (SPD) en cabecera del cuadro general cuando procede por riesgo de rayos o conmutaciones.",
        "En infraestructura de recarga de vehículos eléctricos (ITC-BT-52) es obligatoria la protección contra sobretensiones temporales y transitorias."
      ],
      "En viviendas con circuito C13 debe añadirse siempre protección contra sobretensiones temporales y transitorias.",
      ["bt17", "bt52"]
    ),
    bt24: makeBoeRef(
      "bt24", "ITC-BT-24", "Apdo. 4.1.2", "Protección contra contactos directos e indirectos (esquema TT)", 161,
      "Define la protección por corte automático de la alimentación en esquema TT y la coordinación entre la puesta a tierra y los diferenciales.",
      [
        "En esquema TT debe cumplirse RA · Ia ≤ U.",
        "La tensión límite convencional U es 50 V en condiciones normales; puede exigirse 24 V en emplazamientos específicos (remite a la ITC-BT-09, apdo. 10, para alumbrado exterior).",
        "Diferenciales de alta sensibilidad ≤ 30 mA como protección complementaria contra contactos directos."
      ],
      "Con un diferencial de 30 mA (Ia = 0,03 A), RA ≤ 37 Ω (criterio habitual i-DE) da apenas 1,11 V, muy por debajo tanto de 24 V como de 50 V.",
      ["bt18", "bt33", "bt09", "bt19_aisl"]
    ),
    bt25: makeBoeRef(
      "bt25", "ITC-BT-25", "Apdo. 3 y Tabla 1", "Instalaciones interiores en viviendas. Número de circuitos", 174,
      "Enumera los circuitos mínimos de viviendas (C1 a C13), sus secciones mínimas, protecciones automáticas, tubos y límites de tomas.",
      [
        "Máximo 5 circuitos por interruptor diferencial (Nota 8: el desdoblamiento de C4 en C4.1/C4.2/C4.3 con PIA de 16 A y 2,5 mm² no obliga a pasar a electrificación elevada ni a añadir diferencial).",
        "En C8, C9 y C11, la Tabla 1 indica «–» en Fs, Fu y número máximo de tomas; 5 750 W (C8, C9) y 2 300 W (C11) son la potencia máxima permisible por circuito.",
        "C13 (recarga de vehículo eléctrico) figura en la Tabla 1 y su Nota (10) remite a la ITC-BT-52 para potencia por toma, bases y calibre del PIA."
      ],
      "Las potencias de la Tabla 1 de BT-25 son valores de cálculo por toma o circuito; no deben copiarse literalmente como potencia unitaria de cada LED o enchufe real en el CIE.",
      ["bt10", "bt52", "bt17"]
    ),
    bt27: makeBoeRef(
      "bt27", "ITC-BT-27", "Apdo. 2", "Locales que contienen una bañera o ducha", 179,
      "Define la clasificación en volúmenes 0, 1, 2 y 3 en baños y aseos con bañera o ducha, sus grados IP mínimos y restricciones de instalación.",
      [
        "Volumen 0: IPX7 · Volumen 1: IPX4 (IPX5 en hidromasaje) · Volumen 2: IPX4 · Volumen 3: IPX1.",
        "Sin bases de toma de corriente ni interruptores de 230 V en volúmenes 0, 1 y 2 (salvo excepciones concretas como alimentadores de afeitar en vol. 2).",
        "Conexión equipotencial local suplementaria obligatoria entre masas y elementos conductores."
      ],
      "El croquis de trazado debe reflejar la delimitación de volúmenes 0-1-2-3 cuando la vivienda incluya baño o ducha.",
      ["bt25", "bt24"]
    ),
    bt28: makeBoeRef(
      "bt28", "ITC-BT-28", "Apdo. 1 y 3", "Locales de pública concurrencia (LPC)", 189,
      "Especifica qué locales tienen consideración de pública concurrencia y exige alumbrado de emergencia y suministro complementario.",
      [
        "Bares, cafeterías, restaurantes, templos, cines y locales similares son LPC cualquiera que sea su ocupación.",
        "Alumbrado de evacuación: mínimo 1 lux en el eje de las vías de evacuación y autonomía mínima de 1 hora."
      ],
      "Todo LPC requiere siempre proyecto técnico e inspección inicial por OCA conforme a las ITC-BT-04 e ITC-BT-05.",
      ["bt04", "bt05"]
    ),
    bt29: makeBoeRef(
      "bt29", "ITC-BT-29", "Anexo III / garajes", "Locales con riesgo de incendio o explosión", 200,
      "Establece los criterios de clasificación de emplazamientos con atmósferas explosivas y el tratamiento de garajes.",
      [
        "Garajes con ventilación natural y hasta 5 plazas pueden desclasificarse y tramitarse con MTD (ITC-BT-04 grupo H).",
        "Garajes con más de 5 plazas o ventilación forzada requieren proyecto técnico."
      ],
      "En garajes privados de ≤ 5 plazas es recomendable justificar por escrito la ventilación natural y la protección mecánica de las canalizaciones.",
      ["bt04"]
    ),
    bt33: makeBoeRef(
      "bt33", "ITC-BT-33", "Apdo. 4.2", "Instalaciones provisionales y temporales de obras", 222,
      "Regula la protección contra contactos indirectos en instalaciones de obras de construcción y demolición.",
      [
        "En esquema TT, la tensión límite convencional no debe superar 24 V de valor eficaz en corriente alterna (o 60 V en corriente continua).",
        "Todas las tomas deben protegerse con diferencial ≤ 30 mA, alimentación MBTS o separación eléctrica individual."
      ],
      "Es uno de los ejemplos expresos donde el REBT sí impone literalmente U = 24 V.",
      ["bt18", "bt24", "bt09"]
    ),
    bt44: makeBoeRef(
      "bt44", "ITC-BT-44", "Apdo. 3.1", "Instalaciones de receptores para alumbrado", 256,
      "Establece el coeficiente de cálculo aplicable a los circuitos que alimentan lámparas o tubos de descarga.",
      [
        "La carga mínima prevista en voltiamperios en lámparas de descarga será de 1,8 veces la potencia en vatios de las lámparas.",
        "No debe aplicarse el factor 1,8 a alumbrado LED convencional ni a tomas de corriente de uso general."
      ],
      "En esta aplicación el factor 1,8 solo se aplica cuando el circuito está marcado como alumbrado de descarga.",
      ["bt19"]
    ),
    bt52: makeBoeRef(
      "bt52", "ITC-BT-52", "Apdo. 3.1 y Tabla 1", "Infraestructura para la recarga de vehículos eléctricos", 285,
      "Desarrolla las características del circuito C13 en viviendas y los requisitos generales de protección para la recarga de vehículos eléctricos.",
      [
        "Escalón monofásico de referencia habitual en viviendas (Tabla 1, 230 V): 3 680 W, PIA 16 A, 1 estación de recarga por circuito.",
        "Conductor mínimo de cobre de 2,5 mm² (tubo Ø 20 mm en C13 de BT-25) y caída de tensión máxima del 5 %.",
        "Protección diferencial exclusiva de clase A (≤ 30 mA) y protección contra sobretensiones temporales y transitorias."
      ],
      "La Tabla 1 de la ITC-BT-52 contempla también escalones monofásicos de 2 300 W (10 A), 4 600 W (20 A), 7 360 W (32 A) y 9 200 W (40 A), además de trifásicos.",
      ["bt25", "bt23", "bt24"]
    )
  };

  const TOP_10_ERRORS = [
    "Tramitar por MTD una instalación que exige proyecto según la ITC-BT-04 (p. ej., local de pública concurrencia o garaje con ventilación forzada).",
    "Dejar vacíos material, tensión de aislamiento o método ITC-BT-20 (en el PDF oficial de CLM los desplegables vienen vacíos).",
    "Confundir potencia prevista (capacidad del IGA y previsión ITC-BT-10) con potencia instalada (suma de receptores en CIE y pág. 2 de la MTD).",
    "Falta de coherencia numérica entre el CIE, la portada de la MTD, las tablas de enlace/circuitos y el esquema unifilar.",
    "Colocar más de 5 circuitos bajo un mismo interruptor diferencial o elegir In(ID) < In(IGA).",
    "Usar interruptores automáticos unipolares en lugar de corte omnipolar (fase + neutro), o IGA con poder de corte < 4 500 A.",
    "No verificar la condición de contacto indirecto RA·Ia ≤ U según la ITC-BT-18 (apdo. 9) y la ITC-BT-24: 24 V en local o emplazamiento conductor y 50 V en los demás casos. Un local húmedo o exterior no es conductor por sí mismo; el REBT exige 24 V en casos específicos como obras (ITC-BT-33, apdo. 4.2) y alumbrado exterior (ITC-BT-24 remite a la ITC-BT-09, apdo. 10).",
    "Olvidar los factores de corrección por agrupamiento cuando varios circuitos discurren agrupados (ITC-BT-19 y UNE-HD 60364-5-52), o el factor 1,8 en alumbrado de descarga (ITC-BT-44). Nota práctica: el criterio orientativo de no reducir en tramos paralelos inferiores a 2 m (como salidas de cuadro) figura en la Guía-BT-19 (pág. 13), no en el texto literal del REBT ni en UNE-HD 60364-5-52.",
    "Elegir un cable inadecuado al sistema de instalación de la ITC-BT-20: fijados directamente sobre pared (apdo. 2.2.2) el REBT exige literalmente 0,6/1 kV con cubierta; enterrados directamente (apdo. 2.2.3) también exige 0,6/1 kV con cubierta, salvo instalación bajo tubo; en bandeja (apdo. 2.2.9) solo exige literalmente «conductores aislados con cubierta», sin fijar 0,6/1 kV (nota docente: en la práctica habitual se instala RZ1-K 0,6/1 kV, pero conviene diferenciar la norma literal de la práctica habitual).",
    "Entregar un croquis sin ubicar cuadro, acometida o toma de tierra, o sin delimitar los volúmenes 0-1-2-3 en baños (ITC-BT-27)."
  ];

  const TOP_10_REFS = [
    ["bt04", "bt28"],
    ["bt20"],
    ["bt10"],
    ["bt04"],
    ["bt25", "bt17"],
    ["bt17", "bt19"],
    ["bt18", "bt24", "bt33", "bt09"],
    ["bt19", "bt44"],
    ["bt20"],
    ["bt27"]
  ];

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function generateScenario(templateId) {
    const idNum = randInt(1000, 9999);
    const localidades = ["Hellín", "Tobarra", "Albacete", "Villarrobledo", "Almansa", "La Roda"];
    const calles = ["C/ de la Tecnología (Práctica)", "Avda. de la Industria (Simulación)", "C/ Taller Eléctrico (Práctica)", "Pza. del Aprendizaje (Simulación)"];
    const localidad = pick(localidades);
    const calle = pick(calles);
    const raBase = randInt(12, 38);
    const rAislCond = randInt(85, 240);
    const rAislTierra = randInt(70, 210);

    if (templateId === "viv_basica") {
      const sup = randInt(72, 118);
      const lDI = randInt(12, 26);
      const lC1 = randInt(14, 22);
      const lC2 = randInt(15, 23);
      const lC3 = randInt(10, 17);
      const lC4 = randInt(12, 19);
      const lC5 = randInt(11, 18);
      const usar32A = sup > 100 && Math.random() > 0.5;
      return {
        templateId,
        code: `CLM-VB-${idNum}`,
        title: "Vivienda en bloque · Electrificación Básica",
        summary: `Piso de ${sup} m² útiles en edificio con contadores totalmente concentrados (sin aire acondicionado, calefacción eléctrica ni secadora). Incluye un baño con bañera y cocina equipada. Longitud de Derivación Individual (DI): ${lDI} m.`,
        hasBathroom: true,
        hasEmergency: false,
        isGarage: false,
        isDischarge: false,
        expected: {
          admiteMTD: true,
          tipoGrupo: "edificio_viviendas",
          ocaInicial: false,
          instalacionTipo: "N",
          uso: "Vivienda",
          tension: 230,
          fases: "Monofásica",
          superficie: sup,
          aforo: 4,
          grado: "Básica",
          potenciaPrevista: usar32A ? 7360 : 5750,
          iga: usar32A ? 32 : 25,
          esquemaEnlace: "concentrados",
          maxCdtDI: 1.0,
          maxCdtInt: 3.0,
          uLimiteTT: 24, // incluye baño -> más restrictivo 24 V o 50 V (aceptamos ambos si se justifica, aunque en vivienda general 50 V y baño 24 V)
          raSimulada: raBase,
          rAislCond,
          rAislTierra,
          localidad,
          calle,
          diLength: lDI,
          circuitLengths: { C1: lC1, C2: lC2, C3: lC3, C4: lC4, C5: lC5 }
        },
        suggestedReceptors: [
          { circuito: "C1", desc: "Puntos de luz LED vivienda", ud: 14, pUnit: 15, descarga: false, regl: "No" },
          { circuito: "C2", desc: "Tomas uso general + frigorífico + TV", ud: 14, pUnit: 180, descarga: false, regl: "No" },
          { circuito: "C3", desc: "Placa vitrocerámica y horno", ud: 1, pUnit: 4050, descarga: false, regl: "No" },
          { circuito: "C4", desc: "Lavadora (toma dedicada)", ud: 1, pUnit: 1600, descarga: false, regl: "No" },
          { circuito: "C4", desc: "Lavavajillas (toma dedicada)", ud: 1, pUnit: 1400, descarga: false, regl: "No" },
          { circuito: "C4", desc: "Termo eléctrico (toma dedicada)", ud: 1, pUnit: 1200, descarga: false, regl: "No" },
          { circuito: "C5", desc: "Tomas baño y auxiliares de cocina", ud: 5, pUnit: 350, descarga: false, regl: "No" }
        ]
      };
    }

    if (templateId === "viv_elevada") {
      const sup = randInt(135, 185);
      const lDI = randInt(8, 20);
      const tieneClima = true;
      const tieneSecadora = true;
      return {
        templateId,
        code: `CLM-VE-${idNum}`,
        title: "Vivienda unifamiliar · Electrificación Elevada",
        summary: `Vivienda unifamiliar de ${sup} m² útiles con previsión de aire acondicionado (C9), secadora independiente (C10) y dos cuartos de baño con plato de ducha (ITC-BT-27). Suministro con CPM único en fachada (no hay LGA). Longitud de DI: ${lDI} m.`,
        hasBathroom: true,
        hasEmergency: false,
        isGarage: false,
        isDischarge: false,
        expected: {
          admiteMTD: true,
          tipoGrupo: "vivienda_unifamiliar",
          ocaInicial: false,
          instalacionTipo: "N",
          uso: "Vivienda",
          tension: 230,
          fases: "Monofásica",
          superficie: sup,
          aforo: 5,
          grado: "Elevada",
          potenciaPrevista: 9200,
          iga: 40,
          esquemaEnlace: "unico",
          maxCdtDI: 1.5,
          maxCdtInt: 3.0,
          uLimiteTT: 24,
          raSimulada: raBase,
          rAislCond,
          rAislTierra,
          localidad,
          calle,
          diLength: lDI,
          circuitLengths: {
            C1: randInt(15, 22), C2: randInt(16, 24), C3: randInt(12, 18),
            C4: randInt(14, 21), C5: randInt(12, 19), C9: randInt(14, 22), C10: randInt(13, 18)
          }
        },
        suggestedReceptors: [
          { circuito: "C1", desc: "Alumbrado interior y exterior vivienda", ud: 20, pUnit: 18, descarga: false, regl: "No" },
          { circuito: "C2", desc: "Tomas de corriente uso general", ud: 18, pUnit: 150, descarga: false, regl: "No" },
          { circuito: "C3", desc: "Encimera inducción y horno", ud: 1, pUnit: 4050, descarga: false, regl: "No" },
          { circuito: "C4", desc: "Lavadora (toma dedicada)", ud: 1, pUnit: 1800, descarga: false, regl: "No" },
          { circuito: "C4", desc: "Lavavajillas (toma dedicada)", ud: 1, pUnit: 1500, descarga: false, regl: "No" },
          { circuito: "C4", desc: "Termo eléctrico (toma dedicada)", ud: 1, pUnit: 1200, descarga: false, regl: "No" },
          { circuito: "C5", desc: "Tomas baños y auxiliares cocina", ud: 6, pUnit: 400, descarga: false, regl: "No" },
          { circuito: "C9", desc: "Equipo climatización bomba de calor", ud: 1, pUnit: 3200, descarga: false, regl: "Sí (RITE)" },
          { circuito: "C10", desc: "Secadora independiente", ud: 1, pUnit: 2200, descarga: false, regl: "No" }
        ]
      };
    }

    if (templateId === "local_oficina") {
      const sup = randInt(48, 86);
      const lDI = randInt(10, 24);
      const potMinBT10 = sup * 100; // 100 W/m2
      const igaMatch = ESCALONES_MONOFASICOS.find(e => e.potenciaW >= potMinBT10) || ESCALONES_MONOFASICOS[3];
      return {
        templateId,
        code: `CLM-OF-${idNum}`,
        title: "Pequeña oficina / despacho profesional (no LPC)",
        summary: `Oficina en planta baja de ${sup} m² útiles (ocupación prevista < 10 personas, sin atención masiva ni carácter de Pública Concurrencia). Alumbrado con luminarias de descarga/panel y tomas informáticas. Acometida con CPM en fachada (suministro único). Longitud de DI: ${lDI} m.`,
        hasBathroom: false,
        hasEmergency: true,
        isGarage: false,
        isDischarge: true,
        expected: {
          admiteMTD: true,
          tipoGrupo: "local_comercial",
          ocaInicial: false,
          instalacionTipo: "N",
          uso: "Oficina",
          tension: 230,
          fases: "Monofásica",
          superficie: sup,
          aforo: Math.max(4, Math.floor(sup / 10)),
          grado: "Oficina / Local",
          potenciaPrevista: igaMatch.potenciaW,
          iga: igaMatch.iga,
          esquemaEnlace: "unico",
          maxCdtDI: 1.5,
          maxCdtInt: 3.0, // alumbrado 3%, fuerza 5%
          uLimiteTT: 50,
          raSimulada: raBase,
          rAislCond,
          rAislTierra,
          localidad,
          calle,
          diLength: lDI,
          circuitLengths: {
            "L1": randInt(14, 24),
            "L2": randInt(16, 26),
            "L3": randInt(12, 22)
          }
        },
        suggestedReceptors: [
          { circuito: "L1", desc: "Alumbrado oficina (equipos con descarga / balasto)", ud: 10, pUnit: 60, descarga: true, regl: "No" },
          { circuito: "L2", desc: "Puestos informáticos y tomas uso general", ud: 10, pUnit: 250, descarga: false, regl: "No" },
          { circuito: "L3", desc: "Split climatización oficina", ud: 1, pUnit: 2600, descarga: false, regl: "Sí (RITE)" }
        ]
      };
    }

    // garaje_nat
    const plazas = randInt(3, 5);
    const sup = plazas * randInt(24, 30);
    const lDI = randInt(10, 22);
    return {
      templateId: "garaje_nat",
      code: `CLM-GJ-${idNum}`,
      title: `Garaje privado con ventilación natural (${plazas} plazas)`,
      summary: `Garaje de uso privado con ventilación natural de ${plazas} plazas y ${sup} m² construidos (≤ 5 plazas: admite MTD según ITC-BT-04 grupo H). Se requiere previsión mínima ITC-BT-10 (10 W/m² y mín. 3 450 W), cables adecuados a altura y toma de uso general + puerta motorizada. DI desde CPM: ${lDI} m.`,
      hasBathroom: false,
      hasEmergency: true,
      isGarage: true,
      isDischarge: true,
      expected: {
        admiteMTD: true,
        tipoGrupo: "garaje_natural",
        ocaInicial: false,
        instalacionTipo: "N",
        uso: "Garaje",
        tension: 230,
        fases: "Monofásica",
        superficie: sup,
        aforo: plazas,
        plazas,
        grado: "Garaje vent. natural",
        potenciaPrevista: 5750,
        iga: 25,
        esquemaEnlace: "unico",
        maxCdtDI: 1.5,
        maxCdtInt: 3.0,
        uLimiteTT: 24,
        raSimulada: raBase,
        rAislCond,
        rAislTierra,
        localidad,
        calle,
        diLength: lDI,
        circuitLengths: {
          "G1": randInt(14, 24),
          "G2": randInt(16, 25),
          "G3": randInt(10, 18)
        }
      },
      suggestedReceptors: [
        { circuito: "G1", desc: "Alumbrado garaje + emergencia autónoma", ud: 6, pUnit: 36, descarga: true, regl: "No" },
        { circuito: "G2", desc: "Tomas de corriente servicio 16 A 2p+T (IP adecuada)", ud: 4, pUnit: 500, descarga: false, regl: "No" },
        { circuito: "G3", desc: "Motor puerta automática de garaje", ud: 1, pUnit: 900, descarga: false, regl: "Sí (Máquinas)" }
      ]
    };
  }

  return {
    NORMATIVE_REVIEW_DATE,
    ITC_BT_04_LIMITS,
    ESCALONES_MONOFASICOS,
    ESCALONES_TRIFASICOS,
    CIRCUITOS_BT25,
    C4_SPLIT_DEFS,
    TUBO_EMPOTRADO_TAB5,
    TUBO_SUPERFICIAL_TAB2,
    TUBO_ENTERRADO_TAB9,
    METODOS_BT20,
    CPM_TYPES,
    CGP_TYPES,
    FUSIBLES_CPM_GG,
    FUSIBLES_CGP_GG,
    CDT_LIMITS,
    GLOSSARY,
    BOE_REBT_BASE_URL,
    NORMATIVA_REFS,
    TOP_10_ERRORS,
    TOP_10_REFS,
    generateScenario
  };
})();
