# Plan de implementación (grill-me)

Decisiones cerradas con Luciano el 11/12/2026, antes de tocar código.

| # | Pregunta | Decisión |
|---|----------|----------|
| 1 | ¿Qué autos entran? | Demo para el cliente: los que mejor se vean. 8 disponibles + 3 vendidos para mostrar el estado. |
| 2 | ¿Qué fotos? | Solo las fotos limpias del carrusel. El flyer con texto (slide 1) queda afuera. |
| 3 | ¿Historial git? | Historial nuevo: un commit inicial limpio, sin commits de Palamedi. |
| 4 | ¿Sobre qué repo corre el prompt de mockups? | Sobre PabloPalazzoAutomotores ya poblado. |
| 5 | ¿Sucursales? | Mapa con 2 pines: Balcarce 1656 y Hernandarias 2144. |
| 6 | ¿Tipografía? | Aproximar con Google Font libre, self-hosted: Barlow Condensed 800 itálica + Barlow. |
| 7 | ¿Formato de los 5 mockups? | Variantes dentro de la app (`?v=1..5`), reusando datos y componentes reales. |
| 8 | ¿Carpeta del prompt? | `prompts/` |
| 9 | ¿Menú del header estilo Ferrari? | Catálogo · Marcas · Financiación y Canje · Sucursales · Contacto. |
| 10 | ¿Botón del hero estilo VW? | "Conocé más" abre la ficha (modal); el WhatsApp va adentro de la ficha. |
| 11 | ¿Cómo se bajan las fotos? | Las baja Luciano con `scripts/descargar-fotos-ig.js` (la red del agente no llega al CDN de Instagram). |

## Fase 1: Repoblar el repo con Pablo Palazzo (hecho)
1. 11 unidades reales en `src/data/initialVehicles.ts`, con datos de los captions de Instagram.
2. Config: Pablo Palazzo Automotores, WhatsApp 342 421-6936, 2 sucursales, horarios reales y sin teléfono fijo.
3. Marca: navy `#070b2e`/`#151c62`, azul rey `#1c2680`, naranja `#ec8a2c`, tinta navy sobre naranja; emblema `PP` con líneas de velocidad.
4. Categoría nueva `Utilitario` (Berlingo, Kangoo) y campo `location` (local de cada unidad).
5. `PRODUCT.md`, `DESIGN.md`, `.impeccable/*` y `PRODUCCION.md` actualizados.
6. Commit único y remote a `PabloPalazzoAutomotores`. **Sin push.**

## Fase 2: Mockups (prompt para Claude CLI)
Ver `prompts/mockups-impeccable.md`.
