# MONSTER-CO v4.0

Mascota virtual inspirada en la fauna colombiana. Aplicación web estática construida con HTML, CSS, JavaScript Vanilla y Three.js.

## Funciones actuales

- Cuidado de la mascota: acariciar, alimentar, entrenar y curar.
- Progresión por cuatro fases y rangos de rareza.
- Catálogo de diez especies.
- Renderizado 3D para las especies compatibles y SVG como alternativa.
- Persistencia local mediante `localStorage`.
- Efectos de sonido con Web Audio API.
- Instalación como aplicación web y caché de recursos esenciales mediante Service Worker.
- Arena y duelos simulados localmente.

> **Conectividad:** la arena actual no es multijugador en Internet. El código de sala es visual y los duelos se resuelven localmente. El radar basado en `BroadcastChannel` que aparece en archivos heredados solo permitiría comunicación entre pestañas del mismo origen y no está integrado en la pantalla principal.

## Arquitectura

```text
3js/
├── index.html
├── manifest.json
├── sw.js
├── assets/
│   └── icon-*.svg
└── src/
    ├── css/
    │   └── style.css
    └── js/
        ├── app.js
        ├── monsters.js       # Catálogo heredado; no se carga en index.html
        ├── social.js         # Motor social heredado; no se carga en index.html
        ├── sound.js          # Motor de audio alternativo; no se carga en index.html
        └── three/
            ├── scene3d.js
            ├── quadrupedo.js
            └── vendor/
                └── three.module.js
```

## Ejecución local

Se recomienda servir el directorio mediante un servidor HTTP local. Los módulos ES y el Service Worker no funcionan de forma completa al abrir el archivo directamente con `file://`.

Por ejemplo, con Python:

```bash
python -m http.server 8000
```

Después abre `http://localhost:8000`.

## Datos y privacidad

- El estado de la mascota se guarda en el almacenamiento local del navegador.
- No se observa integración de Firebase, API de servidor ni autenticación en la pantalla principal auditada.
- Borrar los datos del sitio elimina el progreso guardado localmente.
- Los datos persistidos se normalizan antes de utilizarlos para evitar valores fuera de rango o tipos inesperados.

## Límites conocidos pendientes

- Completar pruebas funcionales en navegadores y dispositivos móviles reales.
- Revisar reglas de progresión para que todas las rarezas tengan una ruta alcanzable.
- Unificar los archivos heredados con el motor activo o retirarlos tras confirmar que no se necesitan.
- Diseñar una arquitectura de backend si se desea multijugador real, cuentas o sincronización entre dispositivos.
- Verificar instalación y navegación sin conexión en GitHub Pages después de publicar.

## Publicación

El proyecto puede alojarse como sitio estático en GitHub Pages. Los cambios de esta rama deben revisarse antes de integrarse en `main`.
