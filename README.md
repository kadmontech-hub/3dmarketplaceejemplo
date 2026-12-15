# SØD · Semillas MVP Prototype

Prototipo independiente de experiencia Mercado + Tesoros para explorar el universo de Semillas. Construido sobre la demo 3D original, conservando el GLB y poster de **Cimiento Silencioso** y reutilizando su visor basado en `<model-viewer>`.

## Estado del artefacto
- **Prototipo visual y funcional**, no producto conectado a backend.
- Rama de trabajo: `feat/sod-semillas-mvp-prototype`.
- No modifica `sod-v3`, Production, Supabase ni la colección oficial.
- La experiencia de compra, adquisición y propiedad es simulada en el navegador con `localStorage`.
- La pieza Génesis “El Umbral” es un concepto visual provisional para probar interacción; no es canon aprobado.
- Los nombres de las otras Semillas son datos mock para poblar navegación y catálogo; no publicar como catálogo oficial.
- El contador “198” expresa el marco de colección decidido (33 Génesis + 165 Elementos), no supply minteado ni disponibilidad.

## Funcionalidad implementada
- Mercado / Tesoros con navegación.
- Catálogo con 8 fichas mock; familias Génesis, Tierra, Agua, Aire, Fuego y Éter.
- Búsqueda, filtros por profundidad/rareza y orden.
- Fichas de detalle y modal responsive.
- Visor 3D real para Cimiento Silencioso (rotación, zoom, auto-rotate, controles nativos).
- Representación abstracta CSS para Génesis y piezas mock.
- Favoritos y Tesoros persistidos localmente en el navegador.
- Estados vacíos, toast feedback, cierre por Escape y clic fuera del modal.
- Responsive desktop / mobile, sin framework ni build.

## Ejecutar
Servir el directorio por HTTP (no abrir con `file://`):
```bash
python -m http.server 4173
```
Abrir `http://localhost:4173`.

## Estructura
- `index.html`: layout y componentes.
- `styles.css`: sistema visual y responsive.
- `app.js`: dataset mock, estado local y eventos.
- `assets/cimiento-silencioso-web.glb`: modelo existente (48 MB).
- `assets/cimiento-poster.webp`: poster existente.

## Pendiente para convertir en producto
1. Sustituir datos mock por catálogo aprobado: 33 Génesis + 165 Elementos; definir nombres, seriales, rarezas y metadatos con Product.
2. Aprobar arte canónico y generar modelos GLB optimizados (el GLB actual sigue siendo pesado para móvil).
3. Persistencia/API y auth; Tesoros debe leer ownership verificable, no localStorage.
4. Integración wallet/ownership y marketplace; definir chain/contratos y pagos según decisiones separadas.
5. QA visual real en iOS/Android y escritorio; accesibilidad y rendimiento del modelo.

## Importante
No hay mint, pago, conexión wallet, transferencia, backend, autenticación ni ownership verificable. “Incorporar a Tesoros” sólo modifica datos locales del navegador. No usar como evidencia de lanzamiento o de disponibilidad de colección.
