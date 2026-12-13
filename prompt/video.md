# Video de fondo (Pantalla de bienvenida / Portada)

## Objetivo
Crear una página de inicio en HTML (`index.html` o `portada.html`) con un video MP4 reproduciéndose en bucle a pantalla completa. En el centro de la pantalla, sobre un contenedor transparente, se mostrará un texto de bienvenida y un botón de acción.

## Estructura y Recursos
* **Video de fondo:** `invitation/video/video-portada.mp4` *(Nota: usar barras inclinadas `/` en lugar de `\` para rutas web).*
* **Texto centrado:**
  > Deborah y Cosijoeza  
  > 09 de Enero del 2027  
  > Les Invitamos Cordialmente
* **Botón:** 
  * **Texto:** "Abrir"
  * **Estilo base:** Reutilizar la clase `.event-map a` ubicada en `invitation/css/style.css`.
  * **Destino (`href`):** *[`invitacion.html`]*.

## Comportamiento y Animación
1. **Estado inicial:** El video se reproduce automáticamente en bucle (`loop`), sin sonido (`muted`), cubriendo el 100% del alto y ancho de la pantalla (`100vw` / `100vh`).
2. **Interacción (Click en "Abrir"):** 
   * Se previene la redirección inmediata del enlace (`e.preventDefault()`).
   * El texto y el botón se desvanecen suavemente (`opacity: 0` mediante transición CSS).
   * Simultáneamente, una capa superpuesta (*overlay*) oscurece gradualmente el video hasta quedar en negro total.
3. **Redirección:** Al finalizar la transición (ej. después de `800ms` o escuchando el evento `transitionend`), el navegador redirige automáticamente a la URL definida en el `href` del botón.

## Criterios de Aceptación
- [ ] El video se reproduce automáticamente al cargar la página y está silenciado (`muted` y `playsinline` para compatibilidad móvil).
- [ ] El video cubre toda la pantalla sin deformarse (`object-fit: cover`).
- [ ] El contenedor del texto y el botón tiene fondo completamente transparente y está centrado vertical y horizontalmente.
- [ ] El botón hereda correctamente los estilos de `.event-map a`.
- [ ] Al hacer clic en "Abrir", la animación de desvanecimiento y oscurecimiento se ejecuta fluida y completamente antes de cambiar de página.