# Mockups del catálogo · demos funcionando

Cada mockup es una página propia y navegable, con el catálogo, los filtros, la ficha, el WhatsApp y el panel `#admin` andando. Briefs y decisiones: `docs/mockups/briefs.md`. Referencias: `docs/research/referencias-autos.md`.

| | Nombre | Referencia | URL | Tipografía | Hero |
|---|---|---|---|---|---|
| v0 | Diseño actual | Instagram del cliente | `/` | Barlow Condensed + Barlow | la vidriera de siempre (tag `diseno-base-v0`) |
| v1 | Noir editorial | Ferrari · Audi | `/v1.html` | Archivo (variable, peso 200) | crossfade 900 ms + zoom 4,5 % |
| v2 | Claridad corporativa | VW · Renault · Toyota | `/v2.html` | Hanken Grotesk | slide horizontal 350 ms |
| v3 | Ingeniería / tech | Nissan · Honda | `/v3.html` | IBM Plex Sans Condensed + Plex Mono | wipe `clip-path` 600 ms |
| v4 | Premium geométrico | Peugeot · Audi | `/v4.html` | Chivo | corte diagonal 650 ms |
| v5 | Flyer Palazzo | posts de Instagram | `/v5.html` | Barlow Condensed itálica | slide 450 ms + título que sube |

En GitHub Pages las rutas son relativas, así que funcionan igual bajo cualquier subcarpeta.

## Qué comparten las 5
- Hero estilo VW (`min(88vh, 860px)`, mín. 560 px), título marca + modelo, píldora "Conocé más" que abre la ficha.
- Controles de Palamedi: autoavance de 6 s con barra por marcador, pausa con hover o foco y con la ficha abierta, contador, flechas. **Se agregó un botón de pausa visible** (WCAG 2.2.2).
- Header estilo Ferrari con los 5 ítems y BUSCAR, y sidebar izquierdo de 2 columnas: Esc, backdrop y ✕ cierran; focus trap; devuelve el foco; bloquea el scroll; `aria-expanded` y `aria-controls`; en mobile es a pantalla completa con drill-down.
- Selector flotante abajo a la izquierda (ocultable; en pantallas chicas arranca plegado).
- Fotos del hero elegidas por unidad con su `object-position` (`src/variants/shared/heroFraming.ts`).

## Qué cambia respecto de v0
Solo la presentación. v0 no cambió: no se tocaron `App.tsx` ni `global.css`. Lo único agregado fuera de las variantes son 4 íconos nuevos en `Icons.tsx`.

## Verificado en el navegador
- Los 5 endpoints cargan con sus fuentes y fotos.
- Autoavance cada 6 s; pausa; siguiente; "Conocé más" abre la ficha.
- Sidebar: abrir, Esc, foco de vuelta, scroll liberado; filtros por categoría, marca y "vendidos recientes"; drill-down mobile (marcas con su cantidad).
- v0 sigue cargando.

## Critique y audit (2026-12-12) y qué se corrigió
Critique 21/32 (Aceptable) y audit 15/20 (Bueno). Informes en `.impeccable/critique/` y `.impeccable/audit/`. Corregido:
- **Buscador:** el ícono ya no tapa el placeholder (las 5).
- **Badge de estado:** ya no aparece "Listo para transferir" en las unidades disponibles; solo Reservado y Vendido, a 12 px o más.
- **v1:** una sola acción por tarjeta, sin chips con borde; el navy vuelve en el footer y la franja de financiación.
- **v3:** azul aclarado (`#6b97ff` para texto, `#2b63f5` para fondos) para superar 4,5:1; kicker del hero con sombra; **toggle Tarjetas/Lista** (vista de tabla en desktop).
- **v4:** diagonales en el catálogo, la franja de financiación y las tarjetas; un solo acento (naranja solo en el CTA y el kicker); controles del hero separados del botón en mobile.
- **v5:** la franja a −16° recorre el título del catálogo y las tarjetas en hover.
- **Todas:** miniaturas de 540 px para las tarjetas (`scripts/miniaturas-tarjetas.js`, `public/vehicles/thumbs/`, mismas fotos reducidas), franja "Financiación y canje" en la página, marcadores y botones a 44 px, scroll del body y de `html` bloqueado con el sidebar abierto, `BUSCAR` solo con ícono bajo 420 px, reduced-motion sin zoom ni desplazamiento en hover.
- Detector sobre las páginas renderizadas: **0 hallazgos** en las 5 a 1440 y 390 px (antes 13–16 en v1 y v3).

## Segunda ronda (critique 24/32)
- **Financiación y canje:** ahora es un bloque de conversión por variante: "50%" grande, "Entrega del 50% y el resto en cuotas" y un botón "Consultá tu financiación" que abre WhatsApp con el mensaje armado, más "Tomamos tu usado" y "Consignaciones" con una línea cada uno.
- **Mapa y sucursales:** ya no es el navy de v0 en todas; toma la paleta y la tipografía de cada variante (v2 en claro; las teselas del mapa siguen oscuras).
- **Barra superior:** "Financiación y Canje" y "Sucursales" hacen scroll a su sección en desktop, en lugar de abrir el sidebar. Esto **se aparta del brief original** ("al tocar cualquier ítem se abre el sidebar"), por decisión posterior. Catálogo, Marcas y Contacto siguen abriendo el sidebar, y en mobile el menú hamburguesa lista las 5 secciones.

## Ajustes a v3 (variante principal)
- **Entrada de textos del hero:** v3 usa la misma que v5 (marca, modelo, fila de datos y botón suben y aparecen, escalonados 0 / 80 / 170 / 240 ms, 520 ms). Vive en `vx-base.css` (`[data-text-rise]`) y la comparten ambas variantes.
- **Catálogo:** 8 px de separación entre tarjetas, mostrando el fondo de la página (sin línea gris); las tarjetas pasan a `#1a1d23` para leerse como bloques. Aplica también a la vista de lista.

## Pendientes y diferencias con el brief
- **No se hizo:** conteo animado de números en v3.
- **No se hizo:** capturas ni comparación lado a lado con v0 (pediste demos funcionando).
- **Pendiente del critique (P1/P2):** filtros colapsables en mobile; "Consultar" con doble sentido (precio y acción); WhatsApp en el estado vacío; más densidad en el catálogo de v5; bandas alternadas en v4; CTA más fuerte y ficha en noir en v1.
- **No se hizo:** variante con precio visible. Hoy solo la Kangoo publica precio, y mostrar cuotas o "desde" sería inventar datos. Hace falta que el cliente confirme qué mostrar.
- v0 no tiene el selector flotante (para no tocarlo).
- La ficha del auto y la foto ampliada toman el estilo de cada variante (`src/variants/shared/vx-modal.css`), igual que el mapa. El panel de gestión conserva el aspecto navy de v0.
- Los 93 avisos `design-system-*` del detector sobre el código comparan contra `DESIGN.md`, que describe v0; no son defectos de las variantes.
- Sin revisar: 768 px, navegación completa por teclado, la consola de v1 y v2, y una unidad en estado Reservado (no hay en los datos).
- El mapa carga tiles de OpenStreetMap (igual que v0).

## Recomendación
Mostrar primero **v2 (Claridad corporativa)**: es la más cercana a lo que el cliente pidió como referencia (VW) y la que menos riesgo tiene. Después **v5**, que es la continuidad de su identidad de Instagram, y **v1** si quiere una imagen más premium.
