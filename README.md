# Despiece 3D

Modelos 3D interactivos para clase: **marimba**, **trompeta**, **célula animal** y **teléfono móvil**.

En cada modelo se puede:

- **Explorar**: girar, acercar, despiezar con un botón o arrastrar cada pieza para sacarla, y leer para qué sirve cada parte.
- **Jugar**: la app pide una pieza y hay que encontrarla en el modelo.

Funciona en ordenador, pizarra digital, tableta y móvil. Los modelos están hechos en Blender y exportados a glTF (`modelos/*.glb`).

## Cómo usarla

Ábrela desde su dirección de GitHub Pages. Si la descargas, sírvela con un servidor local (por ejemplo `python -m http.server`), porque el navegador no carga los modelos con doble clic en el archivo.

## Cómo editar los textos

Todos los nombres, descripciones y datos curiosos están en [`datos.js`](datos.js).

## Créditos

- Visor 3D: [three.js](https://threejs.org) (licencia MIT, incluida en `lib/three/`).
- Modelos: creados con Blender.
