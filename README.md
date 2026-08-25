# SØD · Demo Semilla 3D

Prototype funcional de marketplace SØD con una única Semilla y un visor 3D real dentro del modal de detalle.

## Qué incluye

- Marketplace visual de una Semilla: **Cimiento Silencioso**.
- Botón **Ver Semilla en 3D**.
- Modal tipo SØD.
- GLB real renderizado dentro del cuadrado izquierdo.
- Rotación 360° con mouse/touch.
- Zoom con rueda/pinch.
- Auto-rotación cuando el usuario no interactúa.
- Barra de progreso de carga.
- Botón de expansión del visor.
- Diseño responsive.
- Deploy estático en Vercel sin build ni variables de entorno.

## Asset

`assets/cimiento-silencioso-web.glb`

El GLB original recibido pesaba aproximadamente 90 MB, tenía 1.500.000 triángulos y texturas PNG 4K. Para este prototipo se conservaron la geometría y los materiales, pero las tres texturas embebidas se redujeron a 2K JPEG para bajar el archivo a aproximadamente 46 MB. Esto hace más razonable la primera prueba web sin cambiar todavía la malla.

## Deploy en Vercel

### Opción A — GitHub

1. Descomprimir este ZIP.
2. Subir todos los archivos del proyecto a un repositorio.
3. En Vercel: **Add New → Project**.
4. Importar el repositorio.
5. Framework Preset: **Other**.
6. Build Command: dejar vacío.
7. Output Directory: dejar vacío.
8. Deploy.

### Opción B — Vercel CLI

Desde la carpeta del proyecto:

```bash
vercel
```

No requiere variables de entorno.

## Preview local

No abrir `index.html` directamente con `file://`. Servir la carpeta por HTTP:

```bash
python -m http.server 4173
```

Luego abrir `http://localhost:4173`.

## Dependencia de visor

El prototipo carga `<model-viewer>` 4.3.1 desde Google Hosted Libraries. El modelo `.glb` y el poster sí están incluidos dentro del proyecto y se sirven desde el mismo dominio de Vercel.

## Próximo paso si la experiencia queda aprobada

Para producción conviene hacer retopología/decimación de la malla y compresión avanzada (Meshopt/Draco + KTX2) para reducir mucho más los 1.500.000 triángulos y mejorar móviles. Este ZIP prioriza validar la experiencia de producto primero.
