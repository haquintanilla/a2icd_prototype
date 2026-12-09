# Prototipo del sitio de A2ICD

## Publicación
- Cada push a la rama `main` se publica automáticamente en Hostinger, en **https://prototype.a2icd.com** (carpeta `public_html/prototype` de la cuenta de a2icd.com).
- Publica **solo** en prototype.a2icd.com. Nunca publiques ni modifiques el dominio principal **a2icd.com**: ahí está el sitio WordPress en producción.
- No toques **printlabs.com.mx** ni ningún otro sitio de la cuenta de Hostinger.
- No cambies la configuración de publicación automática (dominio, carpeta o rama) sin confirmación explícita del usuario.
- **`img/logo-a2-mantenimiento.png` lo usa la página de mantenimiento de a2icd.com** (`public_html/index.html`, fuera de este repositorio), como `prototype/img/logo-a2-mantenimiento.png?v=8`. No lo borres, muevas ni renombres; si lo cambias, sube el `?v=` también en esa página (con el conector de Hostinger y confirmación del usuario).

## Tipo de sitio
- Sitio estático: HTML, CSS y JavaScript. Sin Node.js y sin paso de compilación.
- **Única excepción (aprobada por el usuario el 9 nov 2026): el formulario de contacto usa PHP.** Son `enviar.php` (en la raíz) y PHPMailer copiado en `lib/PHPMailer/` (sin Composer; `lib/.htaccess` impide abrir esa carpeta desde el navegador). No agregues más PHP sin confirmación del usuario.
- La página principal es `index.html`, en la raíz del repositorio.
- Usa rutas relativas para enlaces, imágenes y estilos.

## Estructura del sitio (desde el 3 dic 2026)
El sitio se organiza por **4 líneas de negocio**: proyecto ejecutivo integral, ingenierías (cada una se puede contratar por separado), y las divisiones de iluminación arquitectónica y de fuentes de agua animadas.

| Archivo | Página |
|---|---|
| `index.html` | Inicio: Hero, Servicios (4 tarjetas), Proyectos destacados, Nosotros, Contacto (formulario) |
| `servicios/index.html` | Todos los servicios |
| `servicios/proyecto-ejecutivo.html` | Proyecto ejecutivo integral |
| `servicios/ingenierias.html` | Resumen de las ingenierías |
| `servicios/ingenieria-estructural.html`, `ingenieria-electrica.html`, `ingenieria-mecanica.html`, `ingenieria-hidrosanitaria.html`, `sistemas-especiales.html`, `domotica.html` | Una página por especialidad |
| `iluminacion/index.html` | División de iluminación arquitectónica |
| `fuentes/index.html` | División de fuentes de agua animadas |
| `proyectos/index.html` | Portafolio con filtros por línea (`?linea=iluminacion`, etc.) |
| `nosotros.html` | Nosotros |
| `css/estilos.css` | Estilos de todas las páginas |
| `js/menu.js` | Menú desplegable de Servicios (todas las páginas) |
| `js/formulario.js` | Formulario de contacto (solo en el inicio) |
| `js/proyectos.js` | Filtros de Proyectos |

- **El header (con el menú de Servicios) y el footer se repiten igual en todas las páginas.** Si cambias uno, cámbialo en todas (cuidado con las rutas: en las carpetas llevan `../`).
- Las páginas de servicio usan la misma plantilla: encabezado con ruta (Inicio › Servicios › …), qué incluye, qué entregamos, normas o para quién, cómo trabajamos y llamado a contacto.
- Los botones "Cuéntanos de tu proyecto" llevan al formulario con la línea ya elegida: `./?interes=iluminacion#contacto` (desde una carpeta, `../?interes=…#contacto`).
- Cada tarjeta de proyecto dice en `data-lineas` en qué líneas participó A2 (`proyecto-ejecutivo`, `ingenierias`, `iluminacion`, `fuentes`); con eso funcionan los filtros.
- **Textos provisionales:** los de servicios, proyectos (son ejemplos), nosotros y los recuadros grises de fotos y video. Se cambiarán por los definitivos.
- **Caché:** `css/estilos.css` y los archivos de `js/` se enlazan con `?v=1`. Si cambias alguno, sube el número en **todas** las páginas para que los navegadores dejen la versión anterior.
- Diseño responsivo: debe verse bien en celular.
- Contenido en español (México).

## Tipografía
- Salvo que el usuario indique lo contrario, todo el sitio usa **SF Pro Display** (antes era IBM Plex Sans):
  - **Títulos** (h1 a h6): Semi Bold (**600**).
  - **Navegación** (menús y sus enlaces): Medium (**500**).
  - **Párrafos** y texto general: Regular (**400**).
  - **Formulario:** etiquetas de los campos y botones en Medium (**500**); lo que escribe el visitante, Regular (**400**).
  - **Footer (pedido del usuario):** los textos del footer usan las mismas características del texto del menú del header: mismo tamaño (`var(--menu-letra)`), Medium (**500**) y al 80 % (en blanco, `--footer-texto-menu`, porque el fondo es oscuro); sus enlaces se ponen rojos con el cursor encima y blancos al oprimir, como el menú. **Excepciones:** el nombre de la empresa en rojo y la frase debajo de los íconos de redes conservan su estilo. (Antes la descripción del footer era Light 300; ya no.)
- **No subas los archivos de SF Pro** al repositorio ni al servidor: la licencia de Apple solo permite usarla para maquetas de apps de Apple, no como fuente de un sitio web.
- SF Pro se muestra porque es la fuente del sistema en Mac, iPhone y iPad (`-apple-system`, `BlinkMacSystemFont`). En Windows y Android se usa **Inter** (licencia libre OFL, muy parecida), cargada desde Google Fonts con optical size y los pesos 300 a 600, dentro del `<head>`:
  ```html
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300..600&display=swap" rel="stylesheet">
  ```
- Fuentes en este orden: `font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, sans-serif;` (no pongas `system-ui` antes de Inter: en Windows mostraría Segoe UI).

## Colores
- **Rojo oficial de A2ICD: `#DE0000`** (el rojo del logo). Es el rojo que se debe usar en **todo** el sitio: textos, enlaces, botones, líneas, fondos y efectos al pasar el cursor.
- En el CSS está como la variable `--rojo-a2`. Usa siempre `var(--rojo-a2)`; no escribas otros rojos (`#e40000`, `#e50100`, etc.).
- **Fondo del inicio (desde el 8 dic 2026):** en `index.html` hay un dibujo casi transparente (`img/fondo-inicio.jpg`) detrás de las 5 secciones, en una capa fija (`.inicio::before`) que se ajusta a la ventana. Qué tanto se ve: `--fondo-inicio-opacidad` (0.06). Para que se asome, las secciones del inicio usan sus grises como negro translúcido (`--velo-hero`, etc., mismo tono sobre blanco); si les pones un color opaco, el dibujo deja de verse. No uses `background-attachment: fixed`: no funciona en iPhone ni iPad.

## Seguridad
- Este repositorio es **público**: nunca guardes contraseñas, claves de API ni datos privados.

## Formulario de contacto
- Está en la sección Contacto de `index.html` (nombre, correo, teléfono, "¿Qué te interesa?" y mensaje). Se envía sin recargar la página; sin JavaScript también funciona.
- "¿Qué te interesa?" tiene las 4 líneas de negocio y "Otro / aún no lo sé"; lo elegido aparece en el asunto del correo: "Mensaje del sitio web (Iluminación arquitectónica): Nombre". Las opciones están en `index.html` y en `INTERESES` de `enviar.php` (deben coincidir).
- **Correo de a2icd.com en Google Workspace desde el 6 dic 2026** (antes Titan de Hostinger; Titan ya no se usa).
- `enviar.php` revisa los datos y los manda por el SMTP de Google Workspace (`smtp.gmail.com`, puerto 465, SSL) **desde sender@a2icd.com** **a info@a2icd.com** (buzón que recibe), con el correo del visitante en "Responder a".
- **La cuenta que envía nunca debe ser la misma que recibe info@a2icd.com** (p. ej. si info@ es alias de hector.quintanilla@): Gmail no pone en la bandeja de entrada lo que uno se envía a sí mismo; lo deja solo en "Enviados".
- Dos formas válidas (las dos se eligen en el archivo privado, sin tocar `enviar.php`): **A)** sender@a2icd.com como cuenta propia de Workspace con contraseña de aplicación; **B)** relay SMTP de Google (`smtp-relay.gmail.com`, "Solo direcciones de mis dominios" + "Requerir autenticación SMTP") iniciando sesión con otra cuenta; ahí sender@ no tiene que existir.
- La **contraseña de aplicación** (16 letras, requiere verificación en 2 pasos) está en un archivo privado, fuera de `public_html`: `/home/u807517947/domains/a2icd.com/privado/formulario.php`. Nunca la pongas en el repositorio. Ese archivo puede cambiar otros ajustes (`smtp_servidor`, `smtp_usuario`, `destinatario`, etc.) sin tocar `enviar.php`. En esa carpeta también quedan el conteo de envíos y `formulario-errores.log` (con pistas en español si Google rechaza el envío).
- Contra el spam: campo trampa oculto, tiempo mínimo de 3 s, y límites (5 mensajes por persona por hora; 20 por hora y 60 al día en total, para que un ataque no llene info@a2icd.com; Google Workspace permite 2,000 al día por cuenta).
- Si cambias una regla de los campos, cámbiala en los dos lados: `js/formulario.js` y `enviar.php`.

## Antes de cada cambio
- Revisa que la página funcione y explica al usuario qué cambió antes de subirlo.
