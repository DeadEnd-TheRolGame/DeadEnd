# Decisiones de la web de Dead End

## Primera etapa: página de presentación

- **Alcance:** una portada para jugadores y másteres. Presenta la premisa, el tono y las ideas principales sin trasladar reglas detalladas ni contenido de preparación reservado para el máster.
- **Fuente:** `DeadEnd_ Manual del Superviviente.pdf`, especialmente las páginas 6, 8, 10, 18, 58 y 111. Los textos de la web resumen el manual; no pretenden sustituirlo.
- **Máster:** inicialmente se reservó una sección independiente para una etapa posterior. El PDF completo sigue siendo accesible para todo el mundo y contiene información para el máster.
- **Diseño:** estética oscura y postapocalíptica, acentos verde amarillento y paisaje ilustrado con SVG y CSS propios. No se usan imágenes externas ni se extraen ilustraciones del manual.
- **Tecnología:** HTML y CSS estáticos, sin dependencias ni compilación. Las rutas son relativas para funcionar tanto en local como en GitHub Pages, incluso bajo el nombre de un repositorio.
- **Accesibilidad:** estructura semántica, idioma declarado, enlace para saltar al contenido, foco visible, diseño adaptable y respeto a la preferencia de movimiento reducido.
- **Atribución:** se acredita a Álvaro Jiménez Calleja y la licencia CC BY 4.0 indicada en el manual. La licencia se refiere al contenido del juego, conforme a sus créditos.

## Publicación

La raíz del proyecto contiene `index.html`, `director.html` y sus hojas de estilo; basta con abrir `index.html` para una vista local. Para publicar en GitHub Pages, configurar como fuente la rama elegida y la carpeta raíz del repositorio. La carpeta `doc` y el PDF deben publicarse junto a las páginas para que funcionen los enlaces al manual.

## Segunda etapa: referencia del máster

- **Objetivo:** avanzar hacia una referencia web que reduzca la necesidad de abrir el manual durante la preparación y la partida. Esta primera entrega es parcial y se identifica como tal en la propia guía.
- **Separación:** `director.html` reúne contenido para el máster y está enlazada desde la portada. No es una sección privada: cualquier visitante de una web estática puede acceder a ella, igual que al PDF.
- **Contenido:** se resumen tiradas, combate, estados, supervivencia, expediciones, aventuras y PNJ; se incluyen tablas de uso frecuente, fuentes con páginas y una lista explícita de lo que falta. Las reglas resumidas no alteran las del manual de manera intencionada.
- **Ambigüedades:** se señalan las discrepancias del manual sobre empates y resultados negativos en combate (páginas 11 y 30), el momento de robar o revelar cartas de infección (página 39), las casillas de cansancio sin efecto especificado (página 17) y la descripción de humanos marcada para revisión (página 99). No se introducen reglas caseras para resolverlas.
- **Interacción y accesibilidad:** se mantienen HTML y CSS sin dependencias ni JavaScript; el índice utiliza enlaces internos y las tablas anchas se pueden desplazar horizontalmente y enfocar con teclado.
- **Pendiente en esta etapa:** transcribir y revisar el resto del manual, especialmente las tablas completas de expedición, recursos y equipo, creación y progreso, lesiones, fichas de enemigos y compañeros, rasgos, virtudes y taras. La referencia solo podrá sustituir al PDF cuando se verifique su cobertura y fidelidad.

## Tercera etapa: personajes y recursos

- **Terminología:** se utiliza «máster» para identificar el rol y la guía. Se conservan las rutas `director.html` y `director.css` para no romper enlaces existentes.
- **Contenido:** se amplían las páginas 12–14, 17–22, 37–39, 58–59 y 75–79 con creación de personajes, costes de experiencia, lesiones, sanación, muerte, equipo de supervivencia, recursos médicos, refuerzos y resultados de camino y búsqueda.
- **Fidelidad:** las tablas de búsqueda conservan los términos «hambre» y «recursos exhaustivos» del manual y advierten que su relación con el resto de reglas no está aclarada. Los resultados detallados de botín y las demás secciones pendientes se siguen indicando expresamente.

## Cuarta etapa: creador y mochila

- **Creador:** `creador.html` permite generar una ficha base de personaje jugador, PNJ humano o larvado, y boss humano o larvado. Los humanos usan los rangos del manual; para los bosses humanos se ofrecen jefe y líder. Los larvados parten de las seis fichas de las páginas 93–98 y admiten ajustes explícitos del máster, que no se presentan como reglas oficiales de creación de bosses.
- **Alcance de las reglas:** se validan reparto y límites de atributos, gasto de XP y cantidad por grado en personajes jugadores, y se calculan los valores derivados. La tara debe obtenerse aleatoriamente usando la tabla del manual; rasgos, virtudes, taras, equipo y sus efectos se anotan y revisan manualmente. El creador no comprueba nombres, condiciones especiales, costes de rasgos de PNJ ni compras. Las reglas de PNJ humanos del manual están marcadas como pendientes de revisión.
- **Persistencia:** no hay cuenta, servidor ni guardado automático. La ficha generada puede imprimirse o guardarse como PDF desde el navegador; cambiar los campos exige volver a generarla.
- **Mochila:** `mochila.html` es un catálogo visual y filtrable, no un inventario editable. Incluye las categorías de recursos y costes, accesorios, objetos improvisados y ejemplos de equipo y armas del manual; no inventa precios para los ejemplos sin precio.
- **Implementación:** HTML, CSS y JavaScript locales, sin dependencias ni servicios externos. La búsqueda ignora mayúsculas y tildes; las rutas siguen siendo relativas para GitHub Pages.

## Quinta etapa: legibilidad y dados

- **Legibilidad:** se sustituyen los títulos comprimidos en mayúsculas por tipografía sin condensar y texto en formato de oración. Se amplían el interlineado y el tamaño de algunas etiquetas, manteniendo la estética oscura.
- **Tiradas:** el creador dispone de un lanzador accesible durante toda la edición, con 1–20 dados de 6, 12 o 20 caras. El límite de cantidad es de la interfaz, no una regla del manual. Los d6 muestran también aciertos, fallos y neutros de dados normales, sin aplicar esperanza ni caos.
- **Taras:** el manual indica selección aleatoria (páginas 73–74). Se ofrece una tirada de 1d20 que rellena la tara y repite automáticamente los resultados incompatibles con la energía actual, según la tabla; también se comprueba el límite de PA de Reflejos lentos. Los efectos completos siguen consultándose en el manual.
- **Aleatoriedad:** las tiradas se generan localmente con `crypto.getRandomValues`; si no está disponible, se muestra un error. No requieren servidor ni modifican la ficha sin una acción explícita del usuario.
