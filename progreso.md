# Progreso del Proyecto photoManager

## Resumen

Este documento resume el progreso del desarrollo del proyecto `photoManager`.

## Hitos Alcanzados

1.  **Configuración del Proyecto:**
    *   Proyecto Angular `photoManager` inicializado.
    *   El servidor de desarrollo se puede iniciar con `ng serve`.

2.  **Autenticación de Administrador:**
    *   Se ha implementado una página de login.
    *   Las credenciales para el administrador son:
        *   **Usuario:** `admin`
        *   **Contraseña:** `password`
    *   El estado de la autenticación se persiste en `localStorage`.

3.  **Galería de Fotos:**
    *   Tras el login, se muestra una galería de fotos.
    *   Inicialmente, la galería cargaba datos de ejemplo (fotos hardcodeadas).
    *   Ahora, las fotos se cargan desde `localStorage`, permitiendo persistencia de datos. Si no hay datos, se carga una lista inicial.
    *   Se ha solucionado un problema que provocaba que no se mostraran todas las imágenes.

## Tarea Actual

Actualmente, se está trabajando en la funcionalidad de **subir nuevas fotos** a la galería.

### Requisitos de la nueva funcionalidad:

Al seleccionar uno o varios ficheros de imagen a través de un botón de subida:

*   Para cada fichero, se creará un nuevo registro de `Photo`.
*   Los datos por defecto para la nueva foto serán:
    *   **Raza (`breed`):** El nombre del fichero (sin la extensión).
    *   **Fecha de Nacimiento (`dateOfBirth`):** `01/01/1900`.
    *   **Precio (`price`):** `0`.

### Pasos Realizados para la Tarea Actual:

1.  Se ha añadido un `input` de tipo `file` en el fichero `photo-gallery.html` para permitir la selección de ficheros.
2.  Se ha implementado el método `onFileSelected` en `photo-gallery.component.ts` que se ejecutará cuando el usuario seleccione ficheros. Este método se encarga de:
    *   Leer los ficheros seleccionados.
    *   Crear los nuevos objetos `Photo` con los datos por defecto.
    *   Añadir las nuevas fotos al `PhotoService`.
    *   Se ha corregido el uso de `path` y `price` para que coincidan con la interfaz `Photo`.
3.  Se ha añadido un botón "Subir Fotos" en `photo-gallery.html` que activa el input de tipo `file`.
4.  Se ha corregido la visibilidad del botón "Subir Fotos" para que aparezca siempre que el administrador esté logueado.

## Próximos Pasos

1.  La funcionalidad de subir fotos, mostrar y persistir en `localStorage` ha sido verificada y funciona correctamente.
