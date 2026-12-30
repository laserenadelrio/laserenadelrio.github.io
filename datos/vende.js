// Que la carta venda más (4/12/2026, pedido de Marcos). Se edita a mano; precios y fotos salen solos de Fudo.

// "Va bien con…": en la ficha de cada plato, hasta dos sugerencias que se tocan y se abren.
// Por categoría (el título de la carta, en mayúsculas y sin tildes) y, si hace falta, por producto (nombre en Fudo).
// Si un producto sugerido se saca de Fudo, la sugerencia desaparece sola y entra la siguiente de la lista (hasta dos).
var VA_BIEN = {
  "ENTRADAS": ["CERVEZA IMPERIAL GOLDEN DE LITRO", "JARRA DE LIMONADA", "CERVEZA HEINEKEN 473ML"],
  "PRINCIPALES": ["COPA DE VINO TINTO", "JARRA DE LIMONADA"],
  "RISOTTOS": ["COPA DE VINO BLANCO", "VASO DE LIMONADA"],
  "PASTAS CASERAS": ["COPA DE VINO TINTO", "VASO DE LIMONADA"],
  "PIZZAS": ["CERVEZA HEINEKEN DE LITRO", "COPA DE VINO TINTO", "CERVEZA HEINEKEN 473ML"],
  "CALZONES": ["CERVEZA HEINEKEN 473ML", "COPA DE VINO TINTO"],
  "EMPANADAS": ["CERVEZA HEINEKEN 473ML", "COPA DE VINO TINTO"],
  "MILANESAS": ["JARRA DE LIMONADA", "CERVEZA HEINEKEN DE LITRO", "CERVEZA HEINEKEN 473ML"],
  "HAMBURGUESAS": ["CERVEZA IMPERIAL GOLDEN 473ML", "COCA-COLA ORIGINAL 600ML"],
  "WRAPS": ["VASO DE LIMONADA", "CERVEZA HEINEKEN 473ML"],
  "ENSALADAS": ["VASO DE LIMONADA", "AGUA SMARTWATER S/ GAS 591ML"],
  "MENU INFANTIL": ["BOCHA DE HELADO"],
  "CAFETERIA": ["MEDIALUNA", "BUDIN DEL DIA"],
  "COSAS SALADAS": ["CAFE CON LECHE", "EXPRIMIDO DE NARANJA"],
  "DULCES Y POSTRES": ["CAFE EN JARRITO", "CAFE ESPECIAL"],
  "BEBIDAS": ["EMPANADA CARNE CUCHILLO", "PAPAS FRITAS CON CHEDDAR Y BACON"],
  "CERVEZAS": ["PAPAS FRITAS CON CHEDDAR Y BACON", "RABAS"],
  "TRAGOS": ["MUZZARELLITAS", "PAPAS FRITAS CON PROVENZAL"],
  // Por producto (gana sobre la categoría)
  "TABLA DE PICADA": ["COPA DE VINO TINTO", "CERVEZA HEINEKEN DE LITRO"],
  "RABAS": ["CERVEZA IMPERIAL GOLDEN DE LITRO", "COPA DE VINO BLANCO"],
  "MILA LA SERENA": ["COPA DE VINO TINTO", "JARRA DE LIMONADA"],
  "BIFE DE CHORIZO": ["COPA DE VINO TINTO", "PROVOLETA"],
  "MEDIALUNA": ["CAFE CON LECHE", "EXPRIMIDO DE NARANJA"],
  "AVOCADO TOAST": ["EXPRIMIDO DE NARANJA", "CAFE CON LECHE"],
  "JARRA DE LIMONADA": ["EMPANADA CARNE CUCHILLO", "RABAS"],
  "CAFE CON LECHE": ["MEDIALUNA", "TOSTADO ARABE DE JAMON Y QUESO"],
  "BOCHA DE HELADO": ["CAFE EN JARRITO"]
};

// "¿Lugar para el postre?": al final de estas categorías, una tarjetita con tres postres.
var POSTRE_EN = ["PRINCIPALES", "RISOTTOS", "PASTAS CASERAS", "PIZZAS", "MILANESAS", "HAMBURGUESAS", "WRAPS"];
var POSTRES = ["COCHOTORTA", "FLAN CON DULCE DE LECHE", "BROWNIE CON HELADO", "APPLE CRUMBLE CON HELADO", "PANQUEQUES DE DULCE DE LECHE"]; // se muestran los 3 primeros que estén en Fudo

// "Ahora conviene": una tarjeta arriba de todo con lo que vale en este momento (hora de Tigre).
// dias: 0 domingo … 6 sábado · desde/hasta: horas (24 = medianoche) · finde: también feriados abiertos
// fudo: producto de Fudo para la foto y el precio (si se saca de Fudo, no aparece) · precio: fijo, si no está en Fudo
// precios: [texto, producto de Fudo] cuando la promo tiene más de una opción: cada una va en su renglón con su precio (30/12: un cliente creyó que los tragos salían lo mismo que las latas)
// foto: producto de Fudo o foto propia (fotos/...), si la promo no tiene foto en Fudo
// ir: a dónde lleva al tocarla (promos, se-viene, juegos…) · noFeriado: no va los feriados (el menú del día)
// Feriados (abiertos o no): ese día no va el menú del día. Los lunes feriados que se abre ya están en ABRIMOS (eventos.js).
var FERIADOS = ["2026-12-07", "2026-12-08"]; // sumar los de 2027 cuando se confirmen
var AHORA = [
  { id: "menu", dias: [2, 3, 4, 5], desde: 10, hasta: 17, noFeriado: 1, ic: "🍽️", t: "Menú del día", s: "Plato, bebida y café o postre", fudo: "MENU DEL DIA", hoy: 1, ir: "promos" },
  { id: "desayuno", dias: [0, 2, 3, 4, 5, 6], desde: 10, hasta: 12, ic: "☕", t: "Café + 2 medialunas", s: "O budín, pastelito o tostaditas", fudo: "PROMO CAFE", foto: "fotos/promo-cafe/medialunas.jpg", ir: "promos" },
  { id: "merienda", dias: [0, 2, 3, 4, 5, 6], desde: 16, hasta: 17, ic: "☕", t: "Merienda: café + 2 medialunas", s: "O budín, pastelito o tostaditas", fudo: "PROMO CAFE", foto: "fotos/promo-cafe/medialunas.jpg", ir: "promos" },
  { id: "happy", dias: [0, 2, 3, 4, 5, 6], desde: 17, hasta: 20, ic: "🍻", t: "Happy hour", s: "Todos los días de 17 a 20 h", precios: [["2 latas de Imperial", "HAPPY HOUR CERVEZA"], ["2 tragos (Fernet, Gin Tonic o Campari)", "HAPPY HOUR TRAGOS"]], foto: "CERVEZA IMPERIAL LAGER 473ML", ir: "promos" },
  // 22/12 (Marcos): vermut y PIZZA LIBRE en pausa. Al volver, sacar las dos barras y el 3 (miércoles) de la promo pizza.
  // { id: "vermut", dias: [2], desde: 17, hasta: 25, ic: "🍷", t: "Martes de vermut", s: "Vaso con soda o Kit Vermutero", precio: "7.000", pre: "vaso", ir: "tragos" },
  // { id: "pizzalibre", dias: [3], desde: 20, hasta: 24, ic: "🍕", t: "PIZZA LIBRE", s: "Porciones al horno de barro, sin parar", fudo: "PIZZA LIBRE", foto: "PIZZA NAPOLITANA", precio: "20.000", pre: "por persona", ir: "se-viene" },
  { id: "juegos", dias: [4], desde: 20, hasta: 25, ic: "🎲", t: "Jueves de Juegos", s: "Cartas y dados en la mesa · 2 latas de Imperial toda la noche", fudo: "HAPPY HOUR CERVEZA", pre: "2 latas", ir: "juegos" },
  // De la temporada (temporada: una o más claves de temporada.js, separadas por espacio). Van detrás de las de la semana.
  { id: "t-verano", temporada: "verano deck", dias: [0, 2, 3, 4, 5, 6], desde: 12, hasta: 20, ic: "🍋", t: "De la temporada: jarra de limonada", s: "Con menta y jengibre, bien fría, en el deck", fudo: "JARRA DE LIMONADA", ir: "bebidas" },
  { id: "t-patricio", temporada: "patricio", dias: [0, 2, 3, 4, 5, 6], desde: 16, hasta: 25, ic: "☘️", t: "De la temporada: café irlandés", s: "Con una medida de whiskey. ¡Sláinte!", fudo: "CAFE IRLANDES", ir: "cafeteria" },
  { id: "t-otono", temporada: "otono", dias: [0, 2, 3, 4, 5, 6], desde: 19, hasta: 25, ic: "🍷", t: "De la temporada: copa de malbec", s: "Al lado del horno de barro", fudo: "COPA DE VINO TINTO", ir: "vinos" },
  { id: "t-invierno", temporada: "invierno", dias: [0, 2, 3, 4, 5, 6], desde: 15, hasta: 20, ic: "☕", t: "De la temporada: submarino", s: "Para entrar en calor junto al horno", fudo: "SUBMARINO", ir: "cafeteria" },
  { id: "t-primavera", temporada: "primavera", dias: [0, 2, 3, 4, 5, 6], desde: 12, hasta: 20, ic: "🌸", t: "De la temporada: licuado", s: "Frutilla, banana o especiales, en el deck", fudo: "LICUADO DE FRUTILLA", ir: "cafeteria" },
  { id: "t-octubre", temporada: "octubre", dias: [0, 2, 3, 4, 5, 6], desde: 18, hasta: 25, ic: "🍺", t: "De la temporada: cerveza de litro", s: "Para compartir, como en Múnich", fudo: "CERVEZA IMPERIAL GOLDEN DE LITRO", ir: "cervezas" },
  { id: "pizza", dias: [0, 2, 3, 4, 5, 6], desde: 20, hasta: 24, ic: "🍕", t: "Pizza + birra de litro o jarra de limonada", s: "Muzzarella o napolitana, al horno de barro", fudo: "PROMO PIZZA + BIRRA", foto: "PIZZA MUZZARELLA", ir: "promos" }
];
