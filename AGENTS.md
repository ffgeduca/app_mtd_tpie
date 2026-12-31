# Guía para agentes y mantenimiento (`app_mtd_tpie`)

Instrucciones de trabajo para colaboradores y agentes de código que modifiquen el **Asistente interactivo MTD y CIE · Castilla-La Mancha (REBT)**. Mantén este archivo libre de rutas absolutas personales, credenciales, secretos o datos reales de alumnado.

## 1. Arquitectura cero dependencias y compatibilidad *offline* (`file://`)

- La aplicación **no usa** gestores de paquetes, CDN, fuentes web externas, módulos ES (`<script type="module">`) ni llamadas `fetch()` en tiempo de ejecución.
- Debe abrirse y funcionar directamente mediante protocolo `file://` en navegadores modernos (Chrome, Edge, Brave y Firefox), sin servidor web ni conexión a internet.
- Todos los enlaces de consulta externa (como el código electrónico consolidado del BOE) deben degradar con elegancia cuando no haya conexión: la ficha reglamentaria del modal `#normativa-modal` es 100 % local.

## 2. Orden estricto de scripts y seguridad HTML

El orden de carga al final de `index.html` es obligatorio:

1. `rebt_data.js` → expone `window.REBT_DATA`
2. `unifilar.js` → expone `window.UNIFILAR_BUILDER`
3. `app.js` → IIFE en `"use strict"` que consume `window.REBT_DATA` y `window.UNIFILAR_BUILDER` y arranca en `DOMContentLoaded`

**Regla de seguridad al empaquetar:** queda prohibido escribir las subcadenas literales `</script` o `</style` dentro de cadenas de texto o comentarios de `rebt_data.js`, `unifilar.js`, `app.js` o `styles.css`, ya que romperían el cierre de etiquetas en la versión autocontenida `dist/Asistente_MTD_CIE_CLM_Alumnos.html`.

## 3. Invariantes críticos de cálculo y persistencia

Antes de modificar validaciones o formularios, conserva siempre estos invariantes:

- **Factor `1,8` en alumbrado de descarga (`isDescargaActive`):** `state.circuits[i].potenciaW` almacena siempre la potencia nominal; el factor `1,8` se aplica una sola vez al calcular `P_cálc`, `Ib`, `ΔU (%)`, etiquetas del unifilar e informe final cuando `descarga === true` (nunca en LED ni tomas de corriente).
- **División de `C4` en `C4.1 / C4.2 / C4.3` (`toggleC4Split`):** mantiene sincronizado `state.c4Split`, valida con `DATA.C4_SPLIT_DEFS` (mínimo `2,5 mm²`, `PIA ≤ 16 A`, tubo `≥ Ø 20 mm`) y computa los tres subcircuitos bajo un mismo diferencial como 1 circuito equivalente a efectos del límite de 5 circuitos/ID (Nota 8 de la Tabla 1 de la `ITC-BT-25`).
- **Calibres normalizados de diferenciales (`normalizeDiffInA`):** solo se admiten `[25, 40, 63, 80] A`, siempre `≥ In(IGA)` tras inicialización, cambio de IGA o migración desde `localStorage` o `.json`.
- **Sincronización bidireccional de `RA`:** los cambios en `#q-ra` (Fase 6) y `#en-ra` (Fase 7) se sincronizan entre `state.cuadro.ra` y `state.ensayos.ra`, y `unifilar.js` refleja dicho valor.
- **Persistencia retrocompatible (`localStorage`):** conserva siempre `STORAGE_KEY = "mtd_clm_tpie_app_v1"` (`STATE_SCHEMA_VERSION = 3`) y la migración tolerante `migrateState()` al reanudar o importar archivos `.json` (incluyendo los nuevos campos `enlace.diIadmA`, `circuits[].iadmA`, `circuits[].agrup` y `circuits[].fAgrup` sin perder fases previas de estados de esquema ≤ 2). La preferencia de tema visual se guarda por separado en `mtd_clm_tpie_theme_v1`.
- **Verificación con `Iadm` declarada y redondeo conservador:** `Iz = floor1(Iadm * fAgrup)` (redondeo a la décima inferior) mediante `floor1()` y `calcIz()`. En Fase 4 (DI) se valida `Ib_DI ≤ IGA ≤ Iz_DI` y, en suministro único con CPM, `In_fusible ≤ 0,91 · Iz_DI`. En Fase 5 (circuitos) se exige `iadmA > 0` y `0,1 ≤ fAgrup ≤ 1` cuando `agrup > 1`, validando `Ib ≤ PIA ≤ Iz` sin límites ocultos extraídos de tablas UNE.
- **Pila de modales con `Escape`:** el modal de consulta normativa `#normativa-modal` (`<dialog>`) puede abrirse desde dentro de `#chuleta-modal`. Al pulsar `Escape` debe cerrarse únicamente el modal superior y devolverse el foco al elemento disparador sin perder el estado ni el desplazamiento.

## 4. Fuentes normativas y propiedad intelectual

- **Prohibición absoluta de tablas UNE o de fabricantes:** está terminantemente prohibido introducir en `rebt_data.js`, `app.js` o la interfaz tablas numéricas o valores extraídos sistemáticamente de normas `UNE` / `IEC`, manuales editoriales o documentación comercial de fabricantes. La verificación térmica parte siempre de la `Iadm` y el `f_agrup` consultados y declarados por el alumnado.
- **Trazabilidad en `FUENTES.md`:** cualquier constante o tabla añadida a `rebt_data.js` debe registrarse en `FUENTES.md` indicando fuente oficial, apartado/tabla, fecha de consulta (`NORMATIVE_REVIEW_DATE`) y clasificación (`reproducible BOE`, `enlace/paráfrasis guía ministerial` o `solo citable UNE/distribuidora`).
- **Reglamento vigente:** contrastar los textos legales contra el código electrónico consolidado del REBT (RD 842/2002) en el BOE (`NORMATIVA_REFS`). Diferenciar siempre el texto literal del REBT de las notas orientativas de las guías técnicas (p. ej., la mención a `< 2 m` en paralelo de la Guía-BT-19 pág. 13) y de las prácticas habituales (p. ej., `RZ1-K 0,6/1 kV` en bandeja).
- **Prohibición de borradores:** está prohibido utilizar borradores normativos futuros o no vigentes para cálculos, validaciones o textos visibles al alumnado.
- **Esquema de licencia dual (`ffgeduca`):** el código fuente y los scripts originales se rigen por **PolyForm Noncommercial License 1.0.0** (`LICENSE-CODE`); la documentación, guías, diseño, iconos y material didáctico original se rigen por **CC BY-NC-SA 4.0** (`LICENSE-DOCS`), con índice informativo en `LICENSE` y exclusión expresa de derechos de terceros (`UNE` / `IEC`, editoriales y fabricantes).

## 5. Norma ortográfica RAE de mayúsculas

Todos los textos visibles, títulos, pestañas, botones, comentarios nuevos y documentación deben seguir estrictamente la ortografía de la RAE (mayúscula inicial solo en la primera palabra, nombres propios, siglas y títulos reglamentarios oficiales). **Prohibido el «Title Case»** (p. ej., escribir «Previsión de cargas», no «Previsión de Cargas»).

## 6. Empaquetado `dist/`, validación y despliegues

- Tras cualquier cambio en `index.html`, `styles.css`, `rebt_data.js`, `unifilar.js` o `app.js`, regenera `dist/Asistente_MTD_CIE_CLM_Alumnos.html` siguiendo `ARCHITECTURE.md` (CSS incrustado en `<style>`, JS en `<script>` en orden estricto, icono SVG como `data:image/svg+xml` y sin enlaces locales externos).
- Ejecuta comprobaciones locales antes de dar por terminado un cambio:
  - `node --check rebt_data.js && node --check unifilar.js && node --check app.js`
  - Comprobar el balance de etiquetas `<style>`/`</style>` y `<script>`/`</script>` en `dist/Asistente_MTD_CIE_CLM_Alumnos.html` y la ausencia de referencias rotas (`href="./"`, `src="./"`, `Guia REBT`).
  - Validar la coherencia `Ib ≤ PIA ≤ Iz` (con `Iadm` y `f_agrup` declarados por el alumno) y la migración `migrateState()` en todos los supuestos guiados.
- **Separación web vs. *offline*:** la documentación (`README.md`, `ARCHITECTURE.md`, `AGENTS.md`, `FUENTES.md`, `LICENSE`, `LICENSE-CODE`, `LICENSE-DOCS`) y el paquete `dist/` deben permanecer excluidos de los despliegues web en Cloudflare Workers (`.assetsignore`) y Firebase Hosting (`firebase.json`).
