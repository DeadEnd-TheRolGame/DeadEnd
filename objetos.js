"use strict";

// Precios y efectos procedentes de las páginas 25, 41–54, 75–79, 102 y 109 del manual.
const catalogo = [
  { categoria: "Supervivencia", objetos: [
    ["Bengala", "Ilumina una zona de 20 metros durante unos 5 minutos.", 2],
    ["Brújula", "Añade un éxito en tiradas para orientarse.", 3],
    ["Combustible", "Recarga aparatos que lo necesiten.", 5],
    ["Kit de costura", "Repara refuerzos con una tirada de Destreza (3).", 5],
    ["Linterna", "Anula penalizaciones por oscuridad; necesita una pila.", 5],
    ["Manta térmica", "Evita cansancio por frío o calor excesivo.", 5],
    ["Mechero", "Ilumina ligeramente, sin anular penalizaciones por oscuridad.", 3],
    ["Mochila", "Aumenta moderadamente la capacidad de inventario.", 10],
    ["Radio portátil", "Permite escuchar emisoras; necesita una pila.", 10],
    ["Riñonera", "Aumenta ligeramente la capacidad de carga.", 5],
    ["Velas", "Anulan penalizaciones por oscuridad; requieren mechero y pueden apagarse con un movimiento brusco.", 1],
    ["Walkie-talkie", "Comunicación con otro a hasta 2 km; necesita dos pilas.", 4]
  ] },
  { categoria: "Materiales", objetos: [
    ["Alcohol", "Desinfectante temporal; el manual también describe sus efectos al beberlo.", 5],
    ["Aparatos eléctricos", "Cableado, transistores y otros componentes eléctricos.", 5],
    ["Baratijas", "Objetos pequeños, como cigarrillos, chicles o amuletos.", 1],
    ["Cigarrillos", "Aparecen como ejemplo de baratija y en las tablas de botín."],
    ["Chicles", "Aparecen como ejemplo de baratija."],
    ["Amuleto", "Aparece como ejemplo de baratija."],
    ["Chatarra metálica", "Clavos, tornillos, bisagras y tuercas.", 2],
    ["Cinta adhesiva", "Sirve para unir, improvisar arreglos o sujetar cosas temporalmente.", 3],
    ["Componentes electrónicos", "Circuitos, placas y piezas de ordenadores o móviles.", 5],
    ["Cristal", "Trozos de cristal que pueden cortar.", 1],
    ["Cuerda", "Seis metros de cuerda para escalar, atar o cargar.", 5],
    ["Cuero", "Material útil para refuerzos o protección contra el frío.", 3],
    ["Madera uniforme", "Palos, tacos, mangos o troncos.", 2],
    ["Papel", "Sirve para apuntar, mandar mensajes o como material.", 1],
    ["Partes de herramientas", "Mangos, cabezales o cuerpos de utensilios.", 2],
    ["Pegamento", "Une materiales.", 4],
    ["Piedras", "Pueden servir como herramienta o distracción.", 1],
    ["Piezas metálicas", "Sierras, varas y planchas.", 2],
    ["Pilas", "Alimentan aparatos como linternas y walkie-talkies.", 2],
    ["Plásticos", "Restos plásticos de botes, cajas o maletas.", 1],
    ["Tela", "Tela rasgada procedente de ropa u otras fuentes.", 2]
  ] },
  { categoria: "Medicina", objetos: [
    ["Analgésicos", "Sanan dolor insoportable o contusión y una herida leve.", 5],
    ["Antibiótico", "Sana los estados intoxicado y envenenado y una herida leve.", 5],
    ["Botiquín de primeros auxilios", "Sana todas las heridas leves; solo en descansos.", 10],
    ["Kit médico", "Sana todas las heridas; solo en descansos.", 15],
    ["Tablillas", "Sanan desgarro o fractura y una herida leve.", 5],
    ["Vendas", "Sanan hemorragia o laceración y una herida leve.", 5]
  ] },
  { categoria: "Raciones", objetos: [
    ["Ración escasa", "Sacia hambre y sed y evita un punto de cansancio al terminar el día.", 2],
    ["Ración media", "Sacia hambre y reduce en uno el cansancio sufrido.", 4],
    ["Ración completa", "Sacia hambre y reduce el cansancio a cero.", 8],
    ["Agua grande", "Aparece en la tabla de botín de lugar valioso; el manual no indica aquí su efecto."]
  ] },
  { categoria: "Refuerzos", objetos: [
    ["Refuerzo débil", "Previene heridas leves; dos usos.", 5],
    ["Refuerzo robusto", "Previene heridas leves o graves; tres usos.", 15],
    ["Refuerzo férreo", "Previene heridas leves, graves o lesiones; cuatro usos.", 25]
  ] },
  { categoria: "Armas de fuego", objetos: [
    ["Escopeta", "Alcance efectivo 1 casilla; cargador 5; bala a bala, dispersión; IE 3.", 30],
    ["Pistola", "Alcance efectivo 2–8 casillas; cargador 8; modificador cargador; IE 2.", 20],
    ["Revólver", "Alcance efectivo 2–8 casillas; cargador 6; bala a bala, tambor; IE 3.", 20],
    ["Rifle de caza", "Alcance efectivo 2–10 casillas; cargador 7; bala a bala, francotirador; IE 2.", 30]
  ] },
  { categoria: "Armas a distancia", objetos: [
    ["Arco", "Alcance 2–6 casillas; cargador 1; flechas y recarga rápida.", 20],
    ["Ballesta", "Alcance 2–8 casillas; cargador 1; virotes, francotirador y penetrador.", 30],
    ["Tirachinas", "Alcance 2–4 casillas; cargador 1; munición libre.", 10]
  ] },
  { categoria: "Munición", objetos: [
    ["Bala de revólver", "Munición para revólver.", 1],
    ["Bala de rifle", "Munición para rifle.", 2],
    ["Cartucho de escopeta", "Munición para escopeta.", 2],
    ["Cargador de pistola", "Cargador con ocho unidades de munición.", 5],
    ["Flecha", "Munición para arco.", 2],
    ["Virote", "Munición para ballesta.", 2]
  ] },
  { categoria: "Accesorios", objetos: [
    ["Mirilla", "Armas de fuego: suma 1 a dos dados de la tirada."],
    ["Punto rojo", "Armas de fuego: elimina una desventaja al disparar por debajo del alcance efectivo."],
    ["Silenciador", "Pistola o revólver: modifica la detección del disparo por enemigos."],
    ["Estabilizador", "Revólver o rifle de caza: aumenta en uno el alcance efectivo máximo."],
    ["Mango", "Ballesta o rifle de caza: reduce en uno el alcance efectivo mínimo."]
  ] },
  { categoria: "Armas cuerpo a cuerpo", objetos: [
    ["Arma de calidad mala", "Categoría genérica de arma cuerpo a cuerpo; 3 usos.", 5],
    ["Arma de calidad normal", "Categoría genérica de arma cuerpo a cuerpo; 5 usos.", 15],
    ["Arma de calidad buena", "Categoría genérica de arma cuerpo a cuerpo; 7 usos.", 30],
    ["Arma de calidad excelente", "Categoría genérica de arma cuerpo a cuerpo; 10 usos.", 50],
    ["Palo de madera", "Pequeña, mala: contundente, desgastado, endeble."],
    ["Remo astillado", "Mediana, mala: punzante, poco manejable, desproporcionada."],
    ["Sierra mecánica oxidada", "Grande, mala: serrada, oxidada, desequilibrada."],
    ["Navaja", "Pequeña, normal: punzante, ocultable, oxidada. El manual también ofrece un ejemplo de calidad buena."],
    ["Bate con clavos", "Mediana, normal: espinoso, bastarda, endeble."],
    ["Señal de tráfico afilada", "Grande, normal: cortante, larga, desequilibrada."],
    ["Tomahawk", "Pequeña, buena: cortante, arrojadiza, aligerada."],
    ["Lanza", "Mediana, buena: punzante, lanzable, reforzada."],
    ["Almádena", "Grande, buena: contundente, atontadora, refinada."],
    ["Cuchillo de caza", "Pequeña, excelente: punzante, arrojadiza, cómoda, aligerada."],
    ["Espada medieval", "Mediana, excelente: cortante, peso manejable, bastarda, refinada."],
    ["Motosierra", "Grande, excelente: serrada, potente, amplia, reforzada."],
    ["Piedra", "Pequeña, mala: contundente, quebradiza, desproporcionada."],
    ["Cuchillo de cocina", "Pequeña, normal: cortante, cómoda, oxidado."],
    ["Cristal afilado", "Pequeña, mala: punzante, quebradiza."],
    ["Mazo", "Pequeña, mala: contundente, ligera."],
    ["Martillo", "Pequeña, buena: contundente, cómoda, reforzada."],
    ["Tubería", "Mediana, normal: contundente."],
    ["Silla de bar", "Mediana, mala."],
    ["Tablón de madera", "Mediana, mala."],
    ["Taco de billar", "Grande, mala: contundente."],
    ["Hacha de bombero", "Grande, buena: cortante."],
    ["Cuchillo arrojadizo", "Pequeña, normal: afilado, arrojadizo, oxidado; aparece en la ficha del mercenario."],
    ["Ladrillo", "Ejemplo de arma pequeña."],
    ["Palo pequeño", "Ejemplo de arma pequeña."],
    ["Espada", "Ejemplo de arma mediana."],
    ["Hoz", "Ejemplo de arma mediana."],
    ["Pata de mesa", "Ejemplo de arma mediana."],
    ["Maza", "Ejemplo de arma grande."],
    ["Piedra grande", "Ejemplo de arma grande."]
  ] },
  { categoria: "Objetos improvisados", objetos: [
    ["Antorcha", "Anula los modificadores negativos por penumbra; ocupa una mano."],
    ["Molotov", "En el juego, incendia un cuadrado de 3 casillas durante 5 rondas."],
    ["Torniquete", "Detiene la herida grave hemorragia."],
    ["Venda casera", "Detiene la herida grave hemorragia."]
  ] }
];
