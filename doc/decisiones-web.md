# Decisiones de la web de Dead End

## Primera etapa: página de presentación

- **Alcance:** una portada dirigida tanto a jugadores como a personas que dirigen. Presenta la premisa, el tono y las ideas principales sin trasladar reglas detalladas ni contenido de preparación reservado para dirección.
- **Fuente:** `DeadEnd_ Manual del Superviviente.pdf`, especialmente las páginas 6, 8, 10, 18, 58 y 111. Los textos de la web resumen el manual; no pretenden sustituirlo.
- **Dirección:** se reserva una sección independiente para una etapa posterior. La portada informa de ello sin incluir enlaces a páginas todavía inexistentes. El PDF completo sigue siendo accesible para todo el mundo y contiene información para dirección.
- **Diseño:** estética oscura y postapocalíptica, acentos verde amarillento y paisaje ilustrado con SVG y CSS propios. No se usan imágenes externas ni se extraen ilustraciones del manual.
- **Tecnología:** HTML y CSS estáticos, sin dependencias ni compilación. Las rutas son relativas para funcionar tanto en local como en GitHub Pages, incluso bajo el nombre de un repositorio.
- **Accesibilidad:** estructura semántica, idioma declarado, enlace para saltar al contenido, foco visible, diseño adaptable y respeto a la preferencia de movimiento reducido.
- **Atribución:** se acredita a Álvaro Jiménez Calleja y la licencia CC BY 4.0 indicada en el manual. La licencia se refiere al contenido del juego, conforme a sus créditos.

## Publicación

La raíz del proyecto contiene `index.html`, `director.html` y sus hojas de estilo; basta con abrir `index.html` para una vista local. Para publicar en GitHub Pages, configurar como fuente la rama elegida y la carpeta raíz del repositorio. La carpeta `doc` y el PDF deben publicarse junto a las páginas para que funcionen los enlaces al manual.

## Segunda etapa: referencia de dirección

- **Objetivo:** avanzar hacia una referencia web que reduzca la necesidad de abrir el manual durante la preparación y la partida. Esta primera entrega es parcial y se identifica como tal en la propia guía.
- **Separación:** `director.html` reúne contenido para dirección y está enlazada desde la portada. No es una sección privada: cualquier visitante de una web estática puede acceder a ella, igual que al PDF.
- **Contenido:** se resumen tiradas, combate, estados, supervivencia, expediciones, aventuras y PNJ; se incluyen tablas de uso frecuente, fuentes con páginas y una lista explícita de lo que falta. Las reglas resumidas no alteran las del manual de manera intencionada.
- **Ambigüedades:** se señalan las discrepancias del manual sobre empates y resultados negativos en combate (páginas 11 y 30), el momento de robar o revelar cartas de infección (página 39), las casillas de cansancio sin efecto especificado (página 17) y la descripción de humanos marcada para revisión (página 99). No se introducen reglas caseras para resolverlas.
- **Interacción y accesibilidad:** se mantienen HTML y CSS sin dependencias ni JavaScript; el índice utiliza enlaces internos y las tablas anchas se pueden desplazar horizontalmente y enfocar con teclado.
- **Pendiente:** transcribir y revisar el resto del manual, especialmente las tablas completas de expedición, recursos y equipo, creación y progreso, lesiones, fichas de enemigos y compañeros, rasgos, virtudes y taras. La referencia solo podrá sustituir al PDF cuando se verifique su cobertura y fidelidad.
