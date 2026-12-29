# Cita romántica 💜

Experiencia estática hecha con HTML, CSS y JavaScript vanilla. No necesita instalación ni servidor: abrí `index.html` para probarla. Para compartirla, podés publicarla en GitHub Pages.

## Personalización rápida

Abrí `js/script.js` y editá el objeto `CONFIG` al principio:

- `numeroWhatsApp`: número internacional sin `+`, espacios ni guiones. Para Argentina suele comenzar con `549` seguido del código de área y número.
- `cancion`: ruta al MP3 principal.
- `sonidos`: rutas a los efectos de audio.
- `planes`: agregá, quitá o modificá objetos. `imagen` puede ser una ruta como `images/cena.jpg`; si queda vacía, se muestra el emoji.
- `horarios`: opciones disponibles.
- `fechasDisponibles`: dejalo en `null` para permitir cualquier fecha futura o cargá una lista `YYYY-MM-DD`.
- `mensajesNo`, textos y volúmenes: editables en el mismo objeto.

## Archivos de audio e imágenes

Copiá tus archivos a `audio/` y `images/`. Los nombres por defecto son:

```text
audio/cancion.mp3
audio/error.mp3
audio/pop.mp3
audio/sorpresa.mp3
audio/risita.mp3
audio/click.mp3
```

Los audios son opcionales; si no están, la web sigue funcionando. El navegador solo inicia la música después de tocar «Entrar a mi sorpresa».

## Publicar con GitHub Pages

1. Creá un repositorio y subí el contenido de esta carpeta (index.html debe quedar en la raíz).
2. En GitHub, abrí **Settings → Pages**.
3. En **Build and deployment**, elegí **Deploy from a branch**, seleccioná `main` y `/ (root)`.
4. Guardá y esperá el enlace que te muestra GitHub Pages.

## Nota sobre fechas

El calendario usa la fecha local del dispositivo y bloquea días anteriores. Si configurás `fechasDisponibles`, solo deja seleccionar los días incluidos en esa lista.
