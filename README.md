# Asistente interactivo MTD y CIE · Castilla-La Mancha (REBT)

> **Aviso de versión preliminar (`v0.2.0-alpha.1`) · Última revisión normativa: `2026-12-30`:** Este proyecto tiene **carácter educativo** (herramienta de predimensionado y aprendizaje docente) y **no sustituye a un instalador autorizado ni a un técnico competente**. Cubre comprobaciones básicas de sección mínima, caída de tensión y coordinación térmica con la `Iadm` declarada por el alumno; **no verifica automáticamente** el poder de corte/cortocircuito, la sección de neutro por armónicos ni factores térmicos de terreno o temperatura distintos de los introducidos.

Recurso educativo abierto y aplicación web interactiva *offline* para guiar paso a paso la elaboración, verificación normativa y exportación de la **Memoria Técnica de Diseño (MTD)** y del **Certificado de Instalación Eléctrica (CIE)** en Castilla-La Mancha conforme al Reglamento Electrotécnico para Baja Tensión (**REBT, RD 842/2002**) y sus Instrucciones Técnicas Complementarias (**ITC-BT**).

**Consulta externa de intensidades admisibles (sin tablas UNE ni de fabricantes incrustadas):** la aplicación no incluye ni reproduce tablas de normas `UNE` / `IEC`, editoriales ni catálogos comerciales. En las fases 4 y 5, el alumnado consulta `Iadm` y `f_agrup` en la norma vigente `UNE-HD 60364-5-52` (40 °C en aire / 25 °C enterrado) o en su manual del REBT de clase (Paraninfo, Marcombo) y los introduce para su comprobación matemática con redondeo conservador de `Iz`. Consulta la trazabilidad completa en [FUENTES.md](FUENTES.md).

Diseñado para el módulo profesional **Técnicas y Procesos en Instalaciones Eléctricas (TPIE)** del Ciclo Formativo de Grado Superior en **Sistemas Electrotécnicos y Automatizados** (IES Justo Millán, Hellín).

---

## Características principales

- **Recorrido guiado en 7 fases progresivas:**
  1. Encuadre reglamentario y tramitación (`ITC-BT-04` / `ITC-BT-05`).
  2. Datos administrativos del expediente CLM y previsión de cargas (`ITC-BT-10`).
  3. Relación nominal de receptores y prescripciones particulares (`ITC-BT-27` baños/duchas, `ITC-BT-28` emergencia y `ITC-BT-29` garajes ≤ 5 plazas).
  4. Instalaciones de enlace y Derivación Individual (`ITC-BT-12` a `16`, `ITC-BT-20` y `Anexo 2`).
  5. Cálculo térmico, caída de tensión y dimensionado de tubos en circuitos interiores (`ITC-BT-19`, `ITC-BT-21` y `ITC-BT-25`).
  6. Cuadro General de Mando y Protección (`ITC-BT-17`), coordinación diferencial y protección en esquema TT (`ITC-BT-24`).
  7. Registro de ensayos reales en taller (`UNE 20-460`), auditoría cruzada automática y exportación de bloques documentales.
- **Dos modalidades de trabajo:**
  - *Supuestos guiados anti-copia:* generación dinámica de casos únicos con código identificador y parámetros aleatorios.
  - *Caso libre de taller:* introducción abierta de datos para montajes reales sobre panel o maqueta.
- **Generación dinámica de Esquema Unifilar (IEC 60617):** trazado vectorial interactivo exportable en formatos **`.png`**, **`.svg`** y **`.dxf`** (compatible con AutoCAD y LibreCAD).
- **Funcionamiento 100 % local (*offline*):** sin dependencias externas ni envío de datos a servidores; permite guardar y restaurar el progreso en formato **`.json`**.

---

## Estructura del proyecto

- `index.html`: interfaz principal de la aplicación y recorrido por fases.
- `styles.css`: estilos visuales y maquetación adaptada a pantalla e impresión.
- `rebt_data.js`: constantes reglamentarias oficiales del BOE, tablas de tubos de la `ITC-BT-21`, referencias *offline*, glosario y generador de supuestos (sin tablas UNE ni de fabricantes).
- `unifilar.js`: motor gráfico vectorial (SVG) y exportador CAD (DXF AC1009 / PNG) bajo norma IEC 60617.
- `app.js`: lógica de validación normativa, cálculo de parámetros eléctricos con `Iadm` y `f_agrup` declarados por el alumno, pistas escalonadas, auditoría final y registro de Service Worker.
- `manifest.webmanifest`, `sw.js` e `icons/`: configuración PWA con rutas relativas (`./`) para instalación desde GitHub Pages / HTTPS y actualización limpia entre versiones.
- `dist/Asistente_MTD_CIE_CLM_Alumnos.html`: versión autocontenida en un único archivo HTML (CSS, JS e icono SVG incrustados) lista para entregar al alumnado.
- `FUENTES.md`: registro estructurado de fuentes normativas por tabla/constante y ejemplos de comprobación manual.
- `ARCHITECTURE.md`: guía técnica de arquitectura, invariantes de cálculo REBT y mantenimiento del proyecto.
- `AGENTS.md`: guía operativa para colaboradores y agentes de mantenimiento.
- `wrangler.jsonc` y `.assetsignore`: configuración de despliegue de la versión multiarchivo en Cloudflare Workers (`mtd-jccm`), excluyendo `dist/` y la documentación.
- `firebase.json`, `.firebaserc` y `.github/workflows/`: configuración de despliegue en Firebase Hosting (`mtd-jccm`) y automatización mediante GitHub Actions.
- `.gitignore`: exclusión de cachés locales, logs de CLI y archivos temporales sin ignorar `dist/`.
- `LICENSE`, `LICENSE-CODE` y `LICENSE-DOCS`: índice informativo de licencias y textos oficiales íntegros de **PolyForm Noncommercial License 1.0.0** (código y scripts) y **CC BY-NC-SA 4.0** (documentación, guías, diseño, iconos y material didáctico).

---

## Uso rápido

1. Descarga o clona este repositorio en tu equipo (o entrega directamente al alumnado el archivo único `dist/Asistente_MTD_CIE_CLM_Alumnos.html`).
2. Abre `index.html` (versión modular) o `dist/Asistente_MTD_CIE_CLM_Alumnos.html` (versión autocontenida) directamente con doble clic en cualquier navegador moderno (Chrome, Edge o Firefox), sin necesidad de servidor ni conexión a internet.
3. Completa las 7 fases, exporta el esquema unifilar y copia los bloques validados para trasladarlos a las plantillas documentales de la MTD y el CIE.

*(Nota: Este recurso tiene finalidad exclusivamente docente. En las prácticas deben emplearse siempre datos identificativos ficticios para titulares, NIF, CUPS y empresas instaladoras).*

---

## Despliegue web (`mtd-jccm`)

Los despliegues en la nube (GitHub Pages, Cloudflare Workers y Firebase Hosting) sirven exclusivamente la versión multiarchivo de la raíz (`index.html`, `styles.css`, `rebt_data.js`, `unifilar.js`, `app.js`, `manifest.webmanifest`, `sw.js` e `icons/`), manteniendo intacto y fuera de publicación el paquete autocontenido `dist/Asistente_MTD_CIE_CLM_Alumnos.html` para su uso *offline* por el alumnado:

- **Cloudflare Workers (`mtd-jccm`):** configurado mediante `wrangler.jsonc` y `.assetsignore` para publicar archivos estáticos desde la raíz mediante **Workers Builds** conectado a este repositorio en GitHub (`npx wrangler deploy`).
- **Firebase Hosting (`mtd-jccm`):** configurado mediante `firebase.json` y `.firebaserc`, y automatizado desde GitHub Actions en `.github/workflows/firebase-hosting-merge.yml` (canal `live` en `main`) y `.github/workflows/firebase-hosting-pull-request.yml` (vistas previas en PRs) usando el secreto `FIREBASE_SERVICE_ACCOUNT_MTD_JCCM`.

---

## Material complementario para profesorado

Para preservar la utilidad didáctica de la herramienta en el aula, este repositorio público no incluye soluciones cerradas. Si eres docente y deseas disponer de un paquete de ejemplos `.json` resueltos para pruebas o proyecciones en clase, puedes solicitarlo escribiendo a [info@ffgeduca.org](mailto:info@ffgeduca.org).

---

## Autoría y licencia

Autoría: **ffgeduca** ([https://ffgeduca.org](https://ffgeduca.org)).

Este repositorio aplica un esquema de licencia dual según el tipo de contenido:

- **Código fuente y scripts originales:** **PolyForm Noncommercial License 1.0.0** (ver [`LICENSE-CODE`](LICENSE-CODE)).
- **Documentación, guías, diseño, iconos y material didáctico original:** **Creative Commons Atribución-NoComercial-CompartirIgual 4.0 Internacional (CC BY-NC-SA 4.0)** (ver [`LICENSE-DOCS`](LICENSE-DOCS)).

El uso personal, el uso docente en aulas y centros educativos sin ánimo de lucro, así como el uso por familias, personas cuidadoras y asociaciones sin ánimo de lucro reales está permitido sin pedir permiso, reconociendo siempre la autoría (`ffgeduca`).

Queda prohibido cualquier uso comercial o lucrativo, incluida su integración o uso en academias privadas, cursos o temarios de pago, preparación remunerada de oposiciones y la presentación del material como obra propia sin atribución, reservándose el autor las acciones legales oportunas frente a usos no autorizados.

**Exclusión de derechos de terceros:** las licencias **PolyForm Noncommercial License 1.0.0** y **CC BY-NC-SA 4.0** se aplican exclusivamente al código fuente y a los materiales didácticos originales de **ffgeduca**. Este repositorio no incluye ni concede derechos ni autoriza obras derivadas sobre textos o tablas de normas técnicas de terceros (`UNE` / `IEC`), publicaciones editoriales ni documentación de fabricantes.

Este resumen tiene carácter meramente informativo y, a efectos legales, prevalece el texto íntegro de [`LICENSE-CODE`](LICENSE-CODE) y [`LICENSE-DOCS`](LICENSE-DOCS).