# FASE 1: MAQUETACIÓN CON IA Y TAILWIND CSS

---

## 1. `login.html`

* **Layout y Flexbox**
  * `min-h-screen`: altura mínima del 100% de la pantalla (`100vh`).
  * `flex` / `flex-col`: activa Flexbox y apila los elementos en columna vertical.
  * `items-center` / `justify-center`: centra los elementos horizontal y verticalmente.
  * `justify-between`: separa los elementos hijos hacia los extremos opuestos.
  * `gap-3`: separación de `0.75rem` entre elementos flex/grid.
  * `w-full` / `max-w-md`: ancho del 100% con un límite máximo de `28rem` (`448px`).
  * `w-11` / `h-11` / `w-6` / `h-6`: dimensiones fijas de ancho y alto (`2.75rem` y `1.5rem`).
  * `block`: convierte el elemento en bloque (`display: block`).
  * `space-y-5`: añade margen vertical de `1.25rem` entre elementos hermanos.

* **Espaciados (Padding y Margin)**
  * `p-4` / `p-7` / `sm:p-9`: relleno interior en los 4 lados (`sm:` aplica desde pantallas de `640px`).
  * `px-4` / `px-6`: relleno horizontal (izquierda y derecha).
  * `py-3` / `py-3.5`: relleno vertical (arriba y abajo).
  * `mb-8` / `mb-6` / `mb-2` / `mb-1.5`: margen inferior.
  * `mt-1` / `mt-6`: margen superior.

* **Tipografía y Colores de Texto**
  * `font-['Plus_Jakarta_Sans',sans-serif]`: aplica la fuente personalizada de Google Fonts.
  * `antialiased`: suaviza el renderizado de las fuentes.
  * `text-center`: alinea el texto al centro.
  * `text-2xl` / `sm:text-3xl` / `text-sm` / `text-xs`: tamaños de fuente progresivos.
  * `font-bold` / `font-semibold` / `font-medium`: grosores de letra (`700`, `600`, `500`).
  * `tracking-tight`: reduce ligeramente el espaciado entre letras.
  * `text-slate-100` / `text-white` / `text-purple-100` / `text-fuchsia-300`: colores de texto.
  * `text-purple-200/70` / `text-purple-200/60` / `placeholder-purple-300/30`: colores con opacidad (`/70` = 70%, `/30` = 30%).

* **Fondos, Bordes y Sombras**
  * `bg-[#0d081d]` / `bg-[#160f2e]/90` / `bg-[#0d081d]/80`: colores de fondo hexadecimales arbitrarios (con opacidad opcional).
  * `bg-[radial-gradient(...)]`: degradado radial personalizado en el fondo.
  * `bg-gradient-to-tr` / `bg-gradient-to-r`: degradado lineal hacia arriba-derecha o hacia la derecha.
  * `from-violet-600` / `to-fuchsia-500` / `to-fuchsia-600`: colores de inicio y fin del degradado.
  * `backdrop-blur-md`: desenfoca lo que queda detrás del elemento semitransparente.
  * `rounded-xl` / `rounded-2xl` / `rounded-3xl`: radios de borde redondeados.
  * `border` / `border-purple-500/20` / `border-purple-400/20`: borde de `1px` y sus colores.
  * `shadow-lg` / `shadow-2xl`: sombras paralelas de distinto tamaño.
  * `shadow-violet-500/30` / `shadow-violet-600/25` / `shadow-black/60`: color y opacidad de las sombras.

* **Interactividad y Estados**
  * `transition-all` / `transition-colors` / `duration-150`: anima cambios de propiedades CSS en `150ms`.
  * `cursor-pointer`: cambia el cursor a una mano al pasar por encima.
  * `hover:text-fuchsia-200` / `hover:underline` / `hover:from-violet-500` / `hover:to-fuchsia-500`: estilos al pasar el ratón (`:hover`).
  * `active:scale-[0.99]`: encoge ligeramente el botón (`99%`) al hacer clic.
  * `focus:outline-none` / `focus:border-fuchsia-400` / `focus:ring-2` / `focus:ring-fuchsia-500/20`: quita el contorno por defecto del navegador y añade un borde y anillo luminoso al enfocar el input.

---

## 2. `password.html` *(clases nuevas)*

* `pt-1`: relleno superior de `0.25rem`.
* `inline-flex`: contenedor flexible que se comporta en línea como texto (`display: inline-flex`).
* `gap-1.5`: separación de `0.375rem` entre elementos.

---

## 3. `register.html` *(clases nuevas)*

* `mb-7`: margen inferior de `1.75rem`.
* `space-y-4`: separación vertical de `1rem` entre hijos directos.
* `pt-2`: relleno superior de `0.5rem`.

---

## 4. `admin.html` *(clases nuevas)*

* **Posicionamiento, Capas y Visibilidad**
  * `relative` / `absolute` / `fixed`: tipos de posicionamiento CSS.
  * `inset-0` / `inset-y-0` / `left-0` / `right-0` / `bottom-0` / `bottom-full` / `-top-1` / `-right-1`: coordenadas de anclaje para elementos posicionados.
  * `z-10` / `z-20` / `z-50`: orden de apilamiento (`z-index`) para superponer menús y modales.
  * `hidden`: oculta el elemento (`display: none`).
  * `sr-only`: oculta visualmente inputs (radios/checkboxes) manteniéndolos accesibles para controlar estados sin JavaScript.
  * `pointer-events-none`: hace que los iconos decorativos dentro de inputs no bloqueen los clics.
  * `overflow-hidden` / `overflow-y-auto` / `overflow-x-auto`: controla el recorte o scroll horizontal/vertical.

* **Grid y Flexbox Avanzado**
  * `grid` / `grid-cols-1` / `sm:grid-cols-2` / `grid-cols-2` / `grid-cols-3`: rejillas CSS y número de columnas.
  * `xl:flex-row` / `sm:flex-row`: cambia la dirección a fila horizontal en pantallas grandes (`1280px` / `640px`).
  * `items-stretch` / `items-start` / `items-end`: alineación transversal de hijos flex.
  * `justify-start` / `justify-end`: alineación principal al inicio o al final.
  * `flex-1`: permite que el contenedor crezca para ocupar todo el espacio sobrante.
  * `shrink-0`: impide que el elemento se encoja cuando falta espacio.
  * `min-w-0`: permite que textos con `truncate` se recorten correctamente dentro de un contenedor flex.

* **Dimensiones y Espaciados Nuevos**
  * `max-w-[1780px]` / `max-w-lg` / `max-w-3xl`: anchos máximos personalizados y predefinidos.
  * `min-h-[84vh]` / `max-h-80` / `max-h-[88vh]`: alturas mínimas y máximas.
  * `xl:w-[350px]` / `sm:w-52` / `w-72` / `sm:w-80` / `w-56` / `w-48` / `w-36` / `h-36` / `w-16` / `h-16` / `w-10` / `h-10` / `w-9` / `h-9` / `w-8` / `h-8` / `w-5` / `h-5` / `w-4` / `h-4` / `w-3.5` / `h-3.5` / `w-3` / `h-3` / `w-2.5` / `h-2.5`: distintos tamaños de avatares, iconos, paneles e indicadores.
  * `p-1.5` / `p-2` / `p-2.5` / `p-3` / `p-3.5` / `p-5` / `p-6` / `sm:p-6` / `sm:p-7` / `sm:p-8` / `px-2` / `px-2.5` / `px-3` / `px-3.5` / `px-5` / `px-7` / `sm:px-8` / `py-0.5` / `py-1` / `py-1.5` / `py-2` / `py-2.5` / `py-4` / `py-5` / `pl-3.5` / `pl-4` / `pl-9` / `pl-10` / `pr-3.5` / `pr-4` / `pt-3.5` / `pt-4` / `pt-5` / `pb-2.5` / `pb-4` / `mt-0.5` / `mt-2` / `mt-2.5` / `mt-4` / `mt-7` / `mb-4` / `mb-5` / `ml-0.5` / `ml-1` / `my-1` / `my-1.5` / `gap-1` / `gap-2` / `gap-2.5` / `gap-3.5` / `2xl:gap-8` / `space-y-3`: variantes de relleno, margen y separación.

* **Tipografía y Utilidades Nuevas**
  * `text-[10px]` / `text-[11px]` / `text-base` / `text-lg` / `text-xl` / `sm:text-sm` / `sm:text-xl`: tamaños de texto adicionales.
  * `font-mono`: fuente monoespaciada (para códigos e IDs).
  * `uppercase` / `tracking-wider`: texto en mayúsculas con espaciado amplio entre letras.
  * `leading-snug` / `leading-tight`: interlineado compacto.
  * `text-left`: alineación de texto a la izquierda.
  * `truncate`: corta el texto que desborda y añade puntos suspensivos (`...`).
  * `whitespace-nowrap`: evita saltos de línea.
  * `select-none`: impide seleccionar el texto al hacer clic repetido (útil en botones `<label>`).
  * `list-none` / `[&::-webkit-details-marker]:hidden`: oculta la flecha nativa de la etiqueta HTML `<summary>`.
  * `text-violet-200` / `text-violet-300` / `text-cyan-200` / `text-indigo-200` / `text-emerald-300` / `text-emerald-400` / `text-amber-300` / `text-rose-300` / `text-rose-400` / `text-purple-200` / `text-purple-300` / `text-purple-200/80` / `text-purple-200/75` / `text-purple-200/65` / `text-purple-200/50` / `text-purple-300/65` / `text-purple-300/60` / `text-purple-300/55` / `text-purple-300/50` / `text-fuchsia-300/80` / `text-[#130c26]` / `placeholder-purple-300/35`: paleta de colores de texto.

* **Fondos, Bordes, Anillos y Sombras Nuevas**
  * `bg-[#0b0618]` / `bg-[#0f0921]` / `bg-[#120b24]` / `bg-[#130c26]` / `bg-[#130c26]/95` / `bg-[#160e2e]` / `bg-[#181030]` / `bg-[#181030]/60` / `bg-[#181030]/90` / `bg-[#1b1236]` / `bg-[#231845]` / `bg-[#251947]` / `bg-[#251947]/70` / `bg-[#251947]/80` / `bg-[#2a1d52]` / `bg-black/75`: fondos oscuros y transparencias.
  * `bg-purple-500/15` / `bg-violet-600/25` / `bg-violet-600/30` / `bg-fuchsia-500` / `bg-fuchsia-500/10` / `bg-fuchsia-500/15` / `bg-fuchsia-500/20` / `bg-fuchsia-600/20` / `bg-cyan-400` / `bg-cyan-600/30` / `bg-indigo-600/30` / `bg-emerald-400` / `bg-emerald-500/15` / `bg-emerald-500/20` / `bg-amber-400` / `bg-amber-500` / `bg-amber-500/15` / `bg-amber-500/20` / `bg-rose-500/10` / `bg-rose-500/15` / `bg-rose-500/20`: fondos de estado e insignias.
  * `via-purple-500` / `to-rose-500`: colores intermedio y final de degradado.
  * `rounded-[28px]` / `rounded-full` / `rounded-lg` / `rounded-md` / `rounded-t-2xl` / `rounded-tl-none`: esquinas redondeadas específicas (completas, solo arriba o quitando la superior izquierda).
  * `border-t` / `border-b` / `border-x` / `sm:border-b-0` / `sm:border-r`: bordes parciales en lados concretos.
  * `divide-y` / `divide-purple-500/10`: líneas divisoras automáticas entre elementos de una lista.
  * `border-purple-400/15` / `border-purple-400/25` / `border-purple-500/10` / `border-purple-500/15` / `border-purple-500/25` / `border-purple-500/30` / `border-violet-400/30` / `border-fuchsia-400/20` / `border-fuchsia-400/40` / `border-fuchsia-500/20` / `border-fuchsia-500/25` / `border-fuchsia-500/30` / `border-cyan-400/30` / `border-indigo-400/30` / `border-emerald-500/25` / `border-emerald-500/30` / `border-amber-500/30` / `border-amber-500/35` / `border-rose-500/25` / `border-rose-500/30` / `border-rose-500/40`: colores de borde.
  * `ring-1` / `ring-2` / `ring-[#130c26]` / `ring-[#181030]` / `ring-white/40`: anillos de contorno alrededor de puntos de estado o selectores de color.
  * `shadow-md` / `shadow-xl` / `shadow-black/20` / `shadow-black/50` / `shadow-black/90` / `shadow-violet-600/20` / `shadow-fuchsia-600/25` / `shadow-amber-500/20` / `shadow-[0_0_30px_rgba(168,85,247,0.35)]` / `shadow-[0_0_60px_rgba(0,0,0,0.9)]`: sombras y resplandores neón.
  * `opacity-70`: reduce la opacidad al `70%`.
  * `accent-fuchsia-500`: colorea controles nativos (`checkbox`, `range`).

* **Estados Reactivos (`group`, `peer`, `hover`, `focus`)**
  * `group` + `group-open:*`: aplica estilos al `<summary>` cuando el elemento padre `<details>` está abierto.
  * `peer` / `peer/<nombre>` + `peer-checked:*` / `peer-checked/<nombre>:*`: permite mostrar modales, cambiar pestañas o resaltar botones cuando un `<input>` hermano oculto está marcado, logrando interactividad sin JavaScript.
  * `hover:*` y `focus:*`: variantes de color de fondo, borde y texto al pasar el cursor o enfocar campos.

---

## 5. `menu.html` *(clases nuevas)*

* `lg:p-10` / `lg:flex-row` / `lg:gap-9` / `lg:w-[350px]`: reglas responsivas aplicadas a partir de pantallas grandes (`1024px`).
* `max-w-[1440px]` / `min-h-[82vh]`: ancho máximo y altura mínima del contenedor del lobby estándar.
* `gap-7`: separación de `1.75rem`.
* `px-8` / `sm:text-lg`: relleno horizontal y tamaño de texto en botones inferiores.

---

## 6. `sala-host.html` *(clases nuevas)*

* `h-screen`: altura fija exacta del 100% de la pantalla (`100vh`).
* `pointer-events-auto`: reactiva los clics en elementos hijos dentro de un contenedor padre con `pointer-events-none`.
* `sm:px-4` / `sm:py-3.5` / `sm:inline`: ajustes responsivos para mostrar el texto "Salir" junto al icono en pantallas mayores a `640px`.
* `w-64` / `sm:w-72` / `w-[90%]` / `w-12` / `h-12` / `w-14` / `h-14` / `w-16` / `h-16` / `w-7` / `h-7`: anchos y altos de la lista de jugadores, tarjetas de invitados y botones flotantes de esquina.
* `-top-3.5` / `left-1/2` / `-translate-x-1/2` / `-rotate-6`: posiciona e inclina la corona dorada centrada encima del avatar del Host.
* `-top-1.5` / `-left-1.5`: posiciona la etiqueta "Kick" en la esquina superior izquierda del botón de expulsar.
* `p-0.5` / `px-1.5`: rellenos finos para el aro del avatar y la insignia de rol.
* `from-amber-400` / `via-fuchsia-500` / `to-violet-600` / `from-amber-500/20` / `to-rose-500/20`: degradados para el marco del Host y el botón de expulsión.
* `bg-[#130c26]/90` / `bg-[#130c26]/80` / `bg-amber-500/20` / `bg-rose-600`: nuevos tonos de fondo.
* `border-amber-400/35` / `border-amber-400/40` / `border-violet-400/35` / `border-cyan-400/35`: colores de borde para las tarjetas de jugadores.
* `text-[9px]` / `font-extrabold` / `text-amber-300`: estilos tipográficos de las insignias "Host" y "Kick".
* `opacity-40`: deja el indicador central de la sala semitransparente.
* `drop-shadow-[0_0_8px_rgba(251,191,36,0.65)]` / `shadow-[0_0_30px_rgba(245,158,11,0.2)]` / `shadow-rose-600/25`: resplandores aplicados al SVG de la corona y a los botones.
* `duration-300` / `group-hover:-translate-x-0.5` / `group-hover:rotate-45` / `group-hover:scale-110` / `group-hover:-rotate-6` / `hover:bg-[#1d1338]` / `hover:border-rose-500/45` / `hover:from-amber-500/30` / `hover:to-rose-500/35` / `hover:border-rose-400` / `hover:bg-rose-500`: animaciones y cambios al pasar el ratón sobre los botones de salir, sonido y expulsar.

---

## 7. `sala-jugador.html`

> **Nota:** No introduce ninguna clase nueva; reutiliza exactamente las mismas utilidades definidas en los archivos anteriores.

---

# FASE 2: REACT (A MANO)

**