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

## Pendientes y diferencias con el brief
- **No se hizo:** conteo animado de números en v3, ni la alternancia tarjetas/lista (el brief la marcaba como "posibilidad").
- **No se hizo:** capturas de pantalla ni comparación lado a lado con v0 (pediste demos funcionando, no capturas).
- v0 no tiene el selector flotante (para no tocarlo): se salta de v0 a las demás por URL.
- La ficha (`VehicleModal`), el mapa y el panel de gestión conservan el aspecto navy de v0 en todas las variantes. En v2 (clara) contrastan.
- Sin revisar: pasada completa de `/impeccable critique` y audit por variante, contraste WCAG medido, y 768 px.
- El mapa carga tiles de OpenStreetMap (igual que v0).

## Recomendación
Mostrar primero **v2 (Claridad corporativa)**: es la más cercana a lo que el cliente pidió como referencia (VW) y la que menos riesgo tiene. Después **v5**, que es la continuidad de su identidad de Instagram, y **v1** si quiere una imagen más premium.
