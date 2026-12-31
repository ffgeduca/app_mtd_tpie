# Registro de cambios (`app_mtd_tpie`)

> Autoría y licencia: **ffgeduca · PolyForm Noncommercial 1.0.0 (código) y CC BY-NC-SA 4.0 (documentación)** (ver [LICENSE](LICENSE), [LICENSE-CODE](LICENSE-CODE), [LICENSE-DOCS](LICENSE-DOCS) y [README.md](README.md)).

Historial consolidado de cambios del **Asistente interactivo MTD y CIE · Castilla-La Mancha (REBT)**. Las *pre-releases* anteriores (`0.1.0-alpha` y `v0.2.0-alpha.1`) se han retirado de la pestaña de descargas para evitar el uso accidental de versiones previas, conservando aquí su evolución completa.

---

## `v0.2.0-alpha.2` · 2026-12-31

- Adopción del esquema de licencia dual de `ffgeduca`: **PolyForm Noncommercial 1.0.0** (`LICENSE-CODE`) para el código fuente y **CC BY-NC-SA 4.0** (`LICENSE-DOCS`) para la documentación, manteniendo el índice informativo `LICENSE` y la cláusula de exclusión de derechos de terceros (`UNE` / `IEC`, editoriales y fabricantes).
- Mejoras de documentación: exclusión de soluciones docentes del repositorio público con correo de contacto para profesorado (`info@ffgeduca.org`) y redacción depurada sobre la consulta externa de `Iadm`.
- Exclusión de `LICENSE-CODE` y `LICENSE-DOCS` de los despliegues web (`.assetsignore` y `firebase.json`), actualización de versión y caché del Service Worker (`v0.2.0-alpha.2`) y regeneración del paquete autocontenido `dist/Asistente_MTD_CIE_CLM_Alumnos.html`.

---

## `v0.2.0-alpha.1` · 2026-12-30

### Consulta externa de `Iadm` y `f_agrup`
- Sustituida la referencia fija a la antigua `Guía-BT-19` (2009) por un flujo guiado en fase 4 (`Iadm` de la derivación individual) y fase 5 (`Iadm` y `f_agrup` por circuito).
- El alumnado consulta la intensidad máxima admisible y el factor de agrupamiento en la norma vigente `UNE-HD 60364-5-52` o en su manual del REBT de clase, y la aplicación valida `Iz` (con redondeo conservador a la décima inferior), la coordinación térmica (`Ib ≤ In ≤ Iz`) y la trazabilidad en el informe final.
- Salto a esquema de estado `v3` con migración retroactiva garantizada para `localStorage` (`mtd_clm_tpie_app_v1`) y archivos `.json` de versiones previas.

### Correcciones reglamentarias del REBT y visor de referencias BOE
- Ajustes en el «Top 10 errores»: tensiones límite `24 V` en local o emplazamiento conductor y `50 V` en los demás casos (`ITC-BT-18`, apdo. 9, con ejemplos de `ITC-BT-33` e `ITC-BT-09`); separación entre la obligación de aplicar factores de agrupamiento y el criterio orientativo de `< 2 m` de la `Guía-BT-19` (pág. 13); y distinción entre la exigencia literal de cubierta sobre bandeja (`ITC-BT-20`, apdo. 2.2.9) y el uso habitual de `RZ1-K`.
- Corrección en la pestaña `BT-25` para `C8`, `C9` y `C11` (`Fs`, `Fu` y n.º máximo de tomas con `–` y potencia máxima por circuito) e incorporación del circuito `C13` de recarga de vehículo eléctrico (`ITC-BT-52`).
- Nuevo modal accesible (`<dialog id="normativa-modal">`) con ficha reglamentaria *offline*, pila de cierre con la tecla `Escape` y acceso directo a la página exacta del código consolidado del REBT en el BOE en pestaña nueva.

### Presentación segura, documentación y licencia
- Aviso visible de carácter educativo, alcance, límites de comprobación (sin verificación automática de cortocircuito ni neutro/armónicos) y fecha de última revisión normativa (`2026-12-30`).
- Creación de `FUENTES.md`, `AGENTS.md` y `CHANGELOG.md`, y adición de la cláusula de exclusión de derechos de terceros en `LICENSE` y `README.md`.
- Regeneración del paquete autocontenido `dist/Asistente_MTD_CIE_CLM_Alumnos.html`.

---

## `v0.1.0-alpha.8` · 2026-12-15

Mejoras didácticas y de calidad basadas en entregas reales de 1.º SEA:
- Guía paso a paso en fase 7.3 (encima de copiar bloque) para trasladar los datos a `Plantilla_CIE_CLM_Taller.docx` y `Plantilla_MTD_CLM_Taller.docx`, con lista de comprobación de entrega.
- Selectores de módulo/equipo de medida y situación de contadores en fase 4, validación de sección comercial normalizada de LGA y diámetro normalizado `≥ 32 mm` de DI.
- Validaciones didácticas en fases 2–7 (reglamento propio, detección de potencia desproporcionada en `BT-25`, factor `×1,8` solo en lámparas de descarga, tolerancia estricta de `Ib` frente a `PIA`, longitudes guiadas, lecturas simuladas visibles en 7.1 y pistas progresivas por intentos).
- Identificación de alumno y grupo separada de los datos ficticios de CIE/MTD, con exportación automática `COMPLETA` o `PARCIAL_F<N>`.

---

## `v0.1.0-alpha.7` · 2026-12-14

- Actualización de autoría y repositorio remoto a `ffgeduca`, rotación de caché del Service Worker y flujo de despliegue en Firebase Hosting bajo licencia `CC BY-NC-SA 4.0`.

---

## `v0.1.0-alpha.6` · 2026-12-12

### Accesibilidad y ergonomía de taller
- Enlace accesible «Saltar al contenido principal» (`.skip-link`) y foco visible reforzado (`:focus-visible`).
- Asociación explícita `<label for="...">` en formularios y `tabindex="0"`, `role="region"` y `aria-label` descriptivo en tablas con desplazamiento horizontal (`.table-wrap`).
- Atributos ARIA dinámicos: `aria-current="step"` en el indicador de fases, `role="status"` / `role="alert"` con `aria-live="polite"` en `renderFeedbackBox()` y `aria-invalid="true"` sincronizado con `.field-invalid`.
- Teclado numérico decimal (`inputmode="decimal"`) en los campos numéricos de taller.
- Modal de chuleta REBT y glosario con cierre mediante `Escape`, restauración de foco al botón de apertura y pestañas con `role="tablist"` / `role="tab"`, `aria-selected` e indicador geométrico.

### Higiene CSS, PWA y despliegue
- Soporte de `@media (prefers-reduced-motion: reduce)`, sustitución de `transition: all` por propiedades explícitas, `max-height: 88dvh`, `touch-action: manipulation`, `color-scheme: only light` en el esquema unifilar e impresión y modernización de `app.js` con `replaceChildren()` y `findLast()`.
- Precarga de iconos `maskable` en `sw.js`, activación controlada de actualizaciones mediante aviso en pantalla y cabeceras HTTP `_headers` con `Cache-Control: public, max-age=0, must-revalidate` para Cloudflare Workers.

---

## `v0.1.0-alpha.5` · 2026-12-12

- Pie de página unificado en móvil y escritorio junto a la versión y licencia `CC BY-NC-SA 4.0`.
- Desvalidación selectiva en fase 2 al modificar tensión, fases, IGA o potencia prevista sin perder los datos introducidos.
- Ajustes de validación: tabla de tubos `BT-21` completada hasta `50 mm²`, validación de DI en aluminio, inclusión inicial de local húmedo en `U = 24 V` en fase 6 *(criterio corregido posteriormente en `v0.2.0-alpha.1` según `ITC-BT-18`, apdo. 9)* y comprobación de tiempo `5·IΔn ≤ tiempo IΔn` en fase 7.
- Modo oscuro sutil opcional (con arranque en modo claro por defecto y esquema unifilar e impresión siempre en claro).
- Mejoras de usabilidad en móvil y taller en fase 5 y fase 6 (etiquetas separadas para línea de enlace y línea principal de tierra).
- Simbología IEC 60617 mejorada en el esquema unifilar (IGA/PIA, diferencial y SPD `BT-23` con salida a PE) y exportación DXF `AC1009` depurada y centrada mediante `VPORT *ACTIVE`.

---

## `v0.1.0-alpha.4` · 2026-12-12

- Diseño adaptable completo para móvil, tableta y escritorio (cabecera, botones, indicador de fases deslizable, tablas con desplazamiento táctil y columna fija, esquema unifilar e informe final).
- Configuración PWA para servirse desde subrutas con rutas relativas `./`: `manifest.webmanifest`, iconos SVG y PNG (`192×192` y `512×512`) y Service Worker (`sw.js`) con aviso de actualización.

---

## `v0.1.0-alpha.3` · 2026-12-12

- Fase 4: desplegables contextuales de CGP/CPM y fusibles gG (`REBT` + `i-DE MT 2.80.12`), pistas orientativas y control estricto de caída de tensión de la DI.
- Fase 6 y auditoría E: cómputo de `C4.1/C4.2/C4.3` bajo un mismo diferencial como 1 circuito efectivo (`Guía-BT-25`, nota 8 de la tabla 1), validación de secciones de tierra (`ITC-BT-18/19` y `MT 2.80.12` apdo. 2.7), indicador visual `RA·Ia ≤ U` y aviso no bloqueante si `RA > 37 Ω`.
- Desvalidación automática al modificar datos técnicos en fases 4 y 6, mejoras de claridad en fase 7 y versionado visible en interfaz, informe final y exportación `.json`.
- Agradecimientos a **Rubén M.** por probar la herramienta en clase, reportar incidencias y aportar observaciones.

---

## `v0.1.0-alpha.2` · 2026-12-07

- Correcciones iniciales y ajustes de la versión preliminar en desarrollo.

---

## `v0.1.0-alpha` · 2026-12-07

- Primera publicación preliminar del asistente interactivo de 7 fases para prácticas de MTD y CIE en Castilla-La Mancha.
