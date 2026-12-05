# Café Aroma de Copán – Proyecto Final

Sitio web de una cafetería hondureña con 4 páginas, menú superior y sidebar de accesos rápidos.

## 1. Planificación

### Mapa del sitio
| Página | Archivo | Contenido |
|--------|---------|-----------|
| Inicio | `index.html` | Presentación, valores, promoción y testimonio |
| Menú | `menu.html` | Productos con filtro por categoría |
| Galería | `galeria.html` | Fotos con ventana modal y créditos |
| Contacto | `contacto.html` | Formulario validado, horario y ubicación |

Todas las páginas comparten: **header** con el menú superior (enlaza a cada página),
**sidebar** plegable (WhatsApp, horario, ubicación, promoción, tema) y **footer**.

### Boceto
Wireframe en [`boceto/wireframe.svg`](boceto/wireframe.svg) (se abre en el navegador).

### Identidad visual
| Rol        | Color |
|------------|-------|
| Principal  | `#8b6b55` (moca suave) |
| Secundario | `#e8d9c6` (latte) |
| Fondo      | `#fbf8f4` (crema) |
| Texto      | `#4a3f37` (café grisáceo) |

- Títulos: **Lora**
- Párrafos: **Nunito Sans**
- Iconos: Material Symbols Rounded

## 2. Estructura de carpetas
```
proyecto_final/
├── index.html
├── menu.html
├── galeria.html
├── contacto.html
├── css/estilos.css
├── js/app.js
├── img/
└── boceto/wireframe.svg
```

## 3. Funcionalidades en JavaScript (`js/app.js`)
1. Menú hamburguesa en móvil y tableta.
2. Sidebar plegable; el estado se guarda en `localStorage`.
3. Tema claro/oscuro guardado en `localStorage`.
4. Filtro dinámico de productos (menú).
5. Ventana modal en la galería (`<dialog>`, se cierra con ✕, Esc o clic afuera).
6. Validación del formulario con mensajes de error en pantalla (contacto).

## 4. Responsive
- Escritorio (≥ 1200px): header + sidebar a la izquierda + contenido.
- Tableta (`max-width: 768px`): hamburguesa, sidebar como fila de iconos, grids en 2 columnas.
- Móvil (`max-width: 480px`): todo en 1 columna.

## 5. Créditos de fotos
Todas de Wikimedia Commons; la lista completa con autores y licencias está en `galeria.html#creditos`.
La mayoría son CC0; "Cup of espresso 02" (Kritzolina) es CC BY-SA 4.0.
