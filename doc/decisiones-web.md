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

La raíz del proyecto contiene `index.html` y `styles.css`; basta con abrir `index.html` para una vista local. Para publicar en GitHub Pages, configurar como fuente la rama elegida y la carpeta raíz del repositorio. La carpeta `doc` y el PDF deben publicarse junto a la página para que funcione el enlace al manual.
