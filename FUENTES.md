# Registro de fuentes normativas y trazabilidad (`app_mtd_tpie`)

> Autoría y licencia del código y documentación original: **ffgeduca · PolyForm Noncommercial 1.0.0 (código) y CC BY-NC-SA 4.0 (documentación)** (ver [LICENSE](LICENSE), [LICENSE-CODE](LICENSE-CODE), [LICENSE-DOCS](LICENSE-DOCS) y [README.md](README.md)).  
> Última revisión normativa registrada en la aplicación: **`2026-12-30`**.

Este documento aplica un **modelo de verificación sin tablas de terceros** en materia de propiedad intelectual: el repositorio no incluye, no transcribe ni distribuye tablas de normas técnicas de terceros (`UNE` / `IEC`), publicaciones editoriales ni catálogos de fabricantes. La verificación térmica de la derivación individual (DI) y de los circuitos interiores se realiza a partir de los valores declarados por el alumnado tras consultar su referencia normativa vigente.

---

## 1. Clasificación de fuentes por dato o constante en `rebt_data.js`

| Dato / constante | Fuente oficial | Apartado / tabla | Edición o fecha de consulta | Clasificación |
| --- | --- | --- | --- | --- |
| `NORMATIVE_REVIEW_DATE` | Registro interno de mantenimiento del proyecto (`app_mtd_tpie`) | Metadato de revisión normativa (`2026-12-30`) | `2026-12-30` | reproducible BOE (control interno) |
| `ITC_BT_04_LIMITS` | RD 842/2002, REBT (BOE) | `ITC-BT-04`, apdo. 3.1 (grupos A–L) | Código electrónico consolidado BOE · consulta `2026-12-30` | reproducible BOE |
| `ESCALONES_MONOFASICOS` | RD 842/2002, REBT / Guía Técnica de Aplicación | `ITC-BT-10` apdo. 2 y `Guía-BT-10` Tabla C / `Guía-BT-25` Tabla A | Edición consolidada BOE / guía ministerial · consulta `2026-12-30` | enlace/paráfrasis guía ministerial |
| `ESCALONES_TRIFASICOS` | Cálculo geométrico directo (`√3 · 400 · In`, `cos φ = 1`) sobre calibres normalizados | Calibres estándar de `IGA` (`16..63 A`) | `2026-12-30` | enlace/paráfrasis guía ministerial |
| `CIRCUITOS_BT25` | RD 842/2002, REBT (BOE) | `ITC-BT-25`, Tabla 1 (`C1..C13`, nota 10 a `ITC-BT-52`); `lMaxB` de `Guía-BT-25` Tabla B | Código electrónico consolidado BOE · consulta `2026-12-30` | reproducible BOE |
| `C4_SPLIT_DEFS` | Guía Técnica de Aplicación del REBT | `Guía-BT-25`, Nota 8 de la Tabla 1 (`C4.1`, `C4.2`, `C4.3`) | Guía ministerial vigente · consulta `2026-12-30` | enlace/paráfrasis guía ministerial |
| `TUBO_EMPOTRADO_TAB5` | RD 842/2002, REBT (BOE) | `ITC-BT-21`, apdo. 1.2 / Tabla 5 (tubos empotrados) | Código electrónico consolidado BOE · consulta `2026-12-30` | reproducible BOE |
| `TUBO_SUPERFICIAL_TAB2` | RD 842/2002, REBT (BOE) | `ITC-BT-21`, apdo. 1.2 / Tabla 2 (tubos en montaje superficial) | Código electrónico consolidado BOE · consulta `2026-12-30` | reproducible BOE |
| `TUBO_ENTERRADO_TAB9` | RD 842/2002, REBT (BOE) | `ITC-BT-21`, apdo. 1.2 / Tabla 9 (canalizaciones enterradas) | Código electrónico consolidado BOE · consulta `2026-12-30` | reproducible BOE |
| `METODOS_BT20` | RD 842/2002, REBT (BOE) | `ITC-BT-20`, apdo. 2.2 (2.2.1 a 2.2.9, incluida literalidad de «conductores aislados con cubierta» en bandeja) | Código electrónico consolidado BOE · consulta `2026-12-30` | reproducible BOE |
| `CPM_TYPES` | Especificaciones particulares de distribuidora (i-DE) e `ITC-BT-13` | `NI 42.72.00` y `MT 2.80.12` (designaciones orientativas de práctica CLM) | ed. 05 / referencia pública de distribuidora · consulta `2026-12-30` | solo citable UNE/distribuidora |
| `CGP_TYPES` | Especificaciones particulares de distribuidora (i-DE) e `ITC-BT-13` | `NI 76.50.01` y `MT 2.80.12`, Tabla 2 (designaciones orientativas) | ed. 05 / referencia pública de distribuidora · consulta `2026-12-30` | solo citable UNE/distribuidora |
| `FUSIBLES_CPM_GG` y `FUSIBLES_CGP_GG` | Escalones normalizados de cartuchos fusibles `gG` citados en `MT 2.80.12` | `MT 2.80.12` (coordinación de fusibles en CPM/CGP) | ed. 05 · consulta `2026-12-30` | solo citable UNE/distribuidora |
| `CDT_LIMITS` | RD 842/2002, REBT (BOE) y `Guía-BT-Anexo 2` | `ITC-BT-14`, `ITC-BT-15`, `ITC-BT-19` y `Guía-BT-Anexo 2` Tabla 6 | Código electrónico consolidado BOE · consulta `2026-12-30` | reproducible BOE |
| `GLOSSARY` | Elaboración didáctica original de `ffgeduca` basada en terminología oficial del REBT | Definiciones resumidas para aula | `2026-12-30` | enlace/paráfrasis guía ministerial |
| `BOE_REBT_BASE_URL` | Agencia Estatal Boletín Oficial del Estado (BOE) | Código electrónico consolidado del REBT (`fich=326_...`) | Consulta `2026-12-30` | reproducible BOE |
| `NORMATIVA_REFS` | RD 842/2002, REBT (BOE) | Fichas resumidas sin conexión de `ITC-BT-04`, `05`, `09`, `10`, `13`, `14`, `15`, `17`, `18`, `19`, `20`, `21`, `23`, `24`, `25`, `27`, `28`, `29`, `33`, `44` y `52` | Código electrónico consolidado BOE · consulta `2026-12-30` | reproducible BOE |
| `TOP_10_ERRORS` y `TOP_10_REFS` | Elaboración didáctica original de `ffgeduca` (con remisión a `Guía-BT-19` pág. 13 y `UNE-HD 60364-5-52` sin reproducir sus tablas) | Observaciones de taller CLM | `2026-12-30` | enlace/paráfrasis guía ministerial |
| `generateScenario` | Generador original de supuestos aleatorizados (`ffgeduca`) | `viv_basica`, `viv_elevada`, `local_oficina`, `garaje_nat` | `2026-12-30` | enlace/paráfrasis guía ministerial |

> **Nota sobre valores de capacidad de corriente y factores de agrupamiento:** la norma `UNE-HD 60364-5-52` (40 °C en aire / 25 °C enterrado) y los manuales editoriales (Paraninfo, Marcombo) o catálogos de fabricantes son **solo citables**. El alumnado los consulta externamente e introduce `Iadm` y `f_agrup` en las Fases 4 y 5.

---

## 2. Ejemplos de comprobación manual (valores hipotéticos de consulta del alumno)

En ambos ejemplos se emplea el criterio conservador implementado en la aplicación:

- Redondeo conservador a la décima inferior: `Iz = floor(Iadm · f_agrup · 10) / 10`.
- Condición térmica de protección: `Ib ≤ PIA ≤ Iz`.
- Caída de tensión monofásica (`γ = 48` m/(Ω·mm²) para cobre con aislamiento PVC a 70 °C): `ΔU(%) = [2 · P_cálc · L / (γ · S · V)] · (100 / V)`.

### Ejemplo 1 · Circuito `C1` (alumbrado interior, vivienda)

- **Hipótesis de consulta del alumno (ejemplo didáctico):** `P_nom = 1 050 W` (LED, sin factor `1,8`), `V = 230 V`, `L = 18 m`, `S = 1,5 mm² Cu` (`450/750 V` bajo tubo empotrado), `PIA = 10 A`, `agrup = 1` (`f_agrup = 1`), `Iadm` hipotética declarada `= 14,5 A` (el alumno debe sustituirla por el valor de su referencia vigente).
- **Cálculo:**
  - `Ib = 1 050 / 230 = 4,57 A`
  - `Iz = floor(14,5 · 1 · 10) / 10 = 14,5 A`
  - Coordinación térmica: `4,57 A ≤ 10 A ≤ 14,5 A` → **cumple**
  - `ΔU(%) = [2 · 1 050 · 18 / (48 · 1,5 · 230)] · (100 / 230) = 0,99 % ≤ 3,0 %` → **cumple**
  - Tubo empotrado (`ITC-BT-21` Tabla 5, 3 conductores de `1,5 mm²`): mínimo `Ø 16 mm`.
- **Resultado esperado en Fase 5:** validación correcta con `Iz = 14,5 A` y `ΔU = 0,99 %`.

### Ejemplo 2 · Circuito `C2` (tomas de uso general, con agrupamiento)

- **Hipótesis de consulta del alumno (ejemplo didáctico):** `P_nom = 2 415 W`, `V = 230 V`, `L = 16 m`, `S = 2,5 mm² Cu` (`450/750 V` bajo tubo empotrado), `PIA = 16 A`, `agrup = 2` circuitos con `f_agrup` hipotético `= 0,80` e `Iadm` hipotética declarada `= 20,0 A` (el alumno debe consultar ambos valores en su norma o manual de clase).
- **Cálculo:**
  - `Ib = 2 415 / 230 = 10,50 A`
  - `Iz = floor(20,0 · 0,80 · 10) / 10 = 16,0 A`
  - Coordinación térmica: `10,50 A ≤ 16 A ≤ 16,0 A` → **cumple** (si `Iadm` fuese `19,9 A`, `19,9 · 0,80 = 15,92 → Iz = 15,9 A < 16 A` y la validación rechazaría el `PIA` de `16 A` por redondeo conservador).
  - `ΔU(%) = [2 · 2 415 · 16 / (48 · 2,5 · 230)] · (100 / 230) = 1,22 % ≤ 3,0 %` → **cumple**
  - Tubo empotrado (`ITC-BT-21` Tabla 5, 3 conductores de `2,5 mm²`): mínimo `Ø 20 mm`.
- **Resultado esperado en Fase 5:** validación correcta con `Iz = 16,0 A` y `ΔU = 1,22 %`.
