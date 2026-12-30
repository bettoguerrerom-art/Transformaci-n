# Encuentro de Transformación — primera versión demostrativa

Portal estático, responsive y accesible para una experiencia narrativa de transformación organizacional. Está identificado claramente como demostración y no envía respuestas a servicios externos.

## Vista rápida

Abre `index.html` directamente en un navegador moderno o sirve el proyecto con:

```bash
python3 -m http.server 8000
```

Después visita `http://localhost:8000`.

## Archivos

- `index.html`: estructura y secciones.
- `styles.css`: diseño, adaptación móvil y movimiento reducido.
- `script.js`: navegación, acordeones, progreso, selección de papel, respuestas locales y descarga PNG.
- `config.js`: textos, agenda, mensajes, enlace de inscripción y colores.
- `assets/images/` y `assets/icons/`: recursos locales opcionales. Este prototipo usa ilustraciones CSS y no requiere dependencias externas.

## Modificar contenido

Edita `SITE_CONFIG` en `config.js`. Los campos principales son:

- `eventName`: nombre del evento.
- `tagline`: eslogan corto.
- `heroTitle` y `heroLead`: mensaje principal.
- `date`, `time`, `place`, `mode`, `audience`: datos del encuentro.
- `agenda`: objetos con `time`, `title` y `description`.
- `perspectiveQuestion`: pregunta de reflexión.
- `messages`: mensajes dinámicos según el papel seleccionado.
- `colors`: colores corporativos principales.

Recarga la página después de editar.

## Inscripción con Microsoft Forms

1. Crea el formulario en Microsoft Forms.
2. Usa **Recopilar respuestas** y copia el enlace público.
3. Sustituye `registrationUrl` en `config.js`.
4. Publica el portal en GitHub Pages.

El botón abre el enlace de Microsoft Forms configurado en `config.js`. GitHub Pages no recibe ni procesa datos del formulario.

## Compartir imágenes

La tarjeta de compromiso se genera con Canvas en el navegador y se descarga como PNG. No usa servicios externos ni carga texto a terceros. La respuesta de perspectiva se guarda únicamente en `localStorage` del dispositivo.

## Funciones pendientes

- Registrar una URL definitiva de Microsoft Forms.
- Añadir fecha, horario y lugar definitivos.
- Sustituir el contenido demostrativo por textos aprobados.
- Integrar imágenes oficiales de la organización si se requieren.

No hay backend, base de datos ni almacenamiento central configurado.