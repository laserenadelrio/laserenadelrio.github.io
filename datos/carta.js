// Cómo se arma la carta digital, al estilo de la carta física. Los precios y las fotos salen solos de Fudo.
// Cada fila junta uno o más productos de Fudo: ["texto", "NOMBRE EN FUDO"].
//   t: título fijo de la fila · d: descripción corta · lista: muestra los textos como variedades
//   sep: separador de los textos (" · " si no se dice) · star: preferido de la casa · foto: producto del que se toma la foto
//   cols: en una fila de títulos, los nombres de las columnas de precio (ej. Simple · Doble); en las filas de abajo, cols: 1
//         pone cada producto en su columna, en el mismo orden
//   solo1: de los productos de la fila, usa solo el primero que exista en Fudo (para nombres que pueden cambiar)
//   entera: la foto se ve completa, sin recortar · en una fila { sub: "...", desp: 1 } la subcategoría es desplegable (hasta el próximo sub); abierta: 1 = arranca abierta; ic: emoji de la subcategoría
//   tf: título de la ficha, si no alcanza con el de la fila (ej. "Milanesa napolitana") · largo: descripción completa para la ficha que se abre al tocar el producto (si no está, va "d" o el texto de Fudo)
// En la categoría, mosaico: 1 la muestra en baldosas con foto en vez de renglones (de a dos); mosaico: 3, de a tres (desde el 2/12, todas).
// titulo: nombre propio de la categoría · solo / excluir: expresiones con los nombres de Fudo que entran o no (para partir una categoría de Fudo en dos).
// Al tocar una fila con varios productos, la ficha muestra cada uno con su foto y su precio (por ejemplo, la línea Coca-Cola).
// Si un producto se saca de Fudo, desaparece solo de su fila. Si se agrega uno nuevo, aparece al final de su categoría.

// Tarjetas de promos (la clave es el nombre en Fudo). Una promo nueva en Fudo aparece sola con su texto de Fudo.
// 16/12 (Marcos): todas las promos con el mismo formato (tarjeta verde), salvo el recuadro punteado del 10% en efectivo.
// en: categorías de la carta donde la promo también aparece, arriba de todo (por el comienzo del título, sin tildes: "PIZZAS", "CAFETERIA"...).
var PROMOS = {
  // 28/12 (Marcos): en Fudo pasó a llamarse "PROMO PIZZA + BIRRA" y va con la cerveza de litro que elijan o la jarra de limonada (bien destacado, igual que la promo de rabas).
  "PROMO PIZZA + BIRRA": { estilo: "verde", tag: "Todas las noches · de 20 a 00 h", t: "Pizza + <b>birra de litro o jarra de limonada</b>",
    s: "Pizza muzzarella o napolitana al horno de barro, con la cerveza de litro que elijas o una jarra de limonada.", fotos: ["PIZZA MUZZARELLA", "CERVEZA HEINEKEN DE LITRO"],
    en: ["PIZZAS"] },
  "MENU DEL DIA": { estilo: "verde", tag: "Martes a viernes · hasta las 17 h", t: "Menú del día", s: "Un plato distinto cada día, con bebida y café o postre.", en: ["PRINCIPALES"] },
  // opciones: se despliega al tocar la tarjeta, con una foto por opción (de Fudo por nombre de producto, o propia en fotos/...).
  "PROMO CAFE": { estilo: "verde", tag: "Promo café", t: "Café + 2 medialunas, budín, pastelito o tostaditas", s: "", ver: "Ver las cuatro opciones",
    opciones: [["2 medialunas", "fotos/promo-cafe/medialunas.jpg"], ["Porción de budín", "BUDIN DEL DIA"], ["Pastelito casero", "PASTELITOS"], ["Tostaditas con queso crema y mermelada", "TOSTADITAS"]],
    nota: "Tu café sale con una de las cuatro opciones.", en: ["CAFETERIA", "COSAS SALADAS"] },
  // 17/12 (Marcos): Desayuno de Ciclistas, sábados y domingos de 10 a 12 h. También en Cosas saladas.
  "PROMO DESAYUNO DE CICLISTAS": { estilo: "verde", tag: "Sábados, domingos y feriados · 10 a 12 h", t: "Desayuno de Ciclistas: huevos revueltos + Powerade",
    s: "4 huevos revueltos con sésamo y tostaditas, con un Powerade de 500 ml. La parada frente al río.", fotos: ["HUEVOS REVUELTOS", "POWERADE MANZANA 500mL"],
    en: ["COSAS SALADAS"] },
  // Happy hour: desde el 16/12 cada una en su tarjeta, como las demás promos.
  "HAPPY HOUR TRAGOS": { estilo: "verde", tag: "Happy hour · 17 a 20 h", t: "2 tragos", s: "Fernet, Gin Tonic o Campari", en: ["TRAGOS"] },
  "HAPPY HOUR CERVEZA": { estilo: "verde", tag: "Happy hour · 17 a 20 h", t: "2 latas de Imperial", s: "De 473 ml", en: ["CERVEZA"] },
  "PROMO CERVEZA + FRITAS": { estilo: "verde", tag: "Para picar", t: "Papas fritas + 2 latas de Imperial", s: "Latas de 473 ml.", fotos: ["CERVEZA IMPERIAL LAGER 473ML"], en: ["ENTRADAS", "CERVEZA"] },
  "PROMO CERVEZA + FRITAS CHEDDAR Y BACON": { estilo: "verde", tag: "Para picar", t: "Papas con cheddar y bacon + 2 latas de Imperial", s: "Latas de 473 ml.", fotos: ["PAPAS FRITAS CON CHEDDAR Y BACON", "CERVEZA IMPERIAL LAGER 473ML"], en: ["ENTRADAS", "CERVEZA"] },
  // 16/12 (Marcos): misma bebida que la promo pizza: cualquier cerveza de litro o la jarra de limonada.
  "PROMO RABAS + PAPAS + CERVEZA": { estilo: "verde", tag: "Pican 3", t: "Rabas + papas fritas + <b>birra de litro o jarra de limonada</b>", s: "La cerveza de litro que elijas o una jarra de limonada.", fotos: ["RABAS", "PAPAS FRITAS PORCION"], en: ["ENTRADAS"] },
  "10% EN EFECTIVO": { estilo: "cash", t: "<b>10% off</b> pagando en efectivo", s: "En consumos desde $20.000. No acumulable con otras promos.", img: "fotos/promos/efectivo.svg" }
};
// Productos de la categoría Promos de Fudo que no van en Promos (la pizza libre está en "Se viene", con las noches fijas).
var PROMOS_FUERA = ["PIZZA LIBRE"];

// Martes de vermut: recuadro al principio de Tragos. El precio de "otros días" del vaso sale de Fudo.
var VERMUT = { pausa: 1, desde: "2026-11-17", vasoMartes: 7000, vasoFudo: "VERMUT ROSSO CON SODA", bandejaMartes: 25000, bandeja: 30000 };

// Guarniciones a elección (recuadro al principio de Milanesas y Wraps). Por defecto salen con papas fritas.
var GUARNICIONES = "Papas fritas, puré de papas, calabazas asadas, ensalada mixta o coleslaw";

var CARTA = [
  { fudo: "ENTRADAS", mosaico: 3, filas: [
    { items: [["Tabla de picada", "TABLA DE PICADA"]], d: "Fiambres y quesos. Comen 2, pican 4", star: 1, largo: "Tabla de fiambres y quesos seleccionados. Comen 2, pican 4." },
    { items: [["Provoleta La Serena", "PROVOLETA LA SERENA"]], d: "Rellena con jamón crudo y tomates confitados", star: 1, largo: "Nuestra provoleta especial, rellena con jamón crudo y tomates confitados." },
    { items: [["Provoleta", "PROVOLETA"]], d: "Cherry, rúcula y orégano", largo: "Provoleta con tomates cherry, rúcula y orégano." },
    { items: [["Rabas", "RABAS"]] },
    { items: [["Tortilla de papa", "TORTILLA DE PAPA"]] },
    { items: [["Chicken fingers", "CHICKEN FINGERS"]], d: "5 bastoncitos, con barbacoa", largo: "5 bastoncitos de pollo rebozados, con salsa barbacoa." },
    { items: [["Muzzarellitas", "MUZZARELLITAS"]], d: "4 bastones, con fileto", largo: "4 bastones de muzzarella rebozados, con salsa fileto." },
    { items: [["Papas con cheddar y bacon", "PAPAS FRITAS CON CHEDDAR Y BACON"]] },
    { items: [["Papas fritas", "PAPAS FRITAS PORCION"], ["con provenzal", "PAPAS FRITAS CON PROVENZAL"]] },
    { items: [["Panera extra", "PANERA EXTRA"]], d: "Con salsita del día", largo: "Por si te gustaron los pancitos de la recepción: hay más. Sale con la salsita del día." }
  ] },
  // 4/12 (Marcos): g agrupa las variedades (carne / pollo) para que el orden por lo más pedido no las intercale.
  // 29/11 (Marcos): "Del horno de barro" y "Carnes y aves" van juntas; el sándwich de cuadril tiene TACC (va sin asterisco, ver sinTacc en ajustes.js).
  { fudo: "PRINCIPALES", excluir: "^RISOTTO", nota: "* Sin TACC en sus ingredientes, salvo el sándwich", mosaico: 3, filas: [
    { sub: "Carnes y aves", ic: "🥩" },
    { items: [["Bondiola a la mostaza", "BONDIOLA A LA MOSTAZA"]], g: "carne", d: "Braseada a fuego lento, con batatas fritas", star: 1, largo: "Bondiola braseada a fuego lento en el horno de barro, con salsa de mostaza. Sale con batatas fritas." },
    { items: [["Tapa de nalga", "TAPA DE NALGA"]], g: "carne", d: "A fuego lento, con papas fritas y coleslaw", largo: "Tapa de nalga cocinada a fuego lento en el horno de barro. Sale con papas fritas y coleslaw." },
    { items: [["Barbecue ribs", "BARBECUE RIBS"]], g: "carne", d: "Con papas fritas y coleslaw", largo: "Salen con papas fritas y coleslaw." },
    { items: [["Churrasquitos de cuadril", "CHURRASQUITOS DE CUADRIL"]], g: "carne", d: "Con papas fritas o ensalada mixta", largo: "Churrasquitos de cuadril. Guarnición a elección: papas fritas o ensalada mixta." },
    { items: [["Bife de chorizo", "BIFE DE CHORIZO"]], g: "carne", d: "Papas rústicas, ensalada y criolla", star: 1, largo: "Bife de chorizo con papas rústicas, ensalada y salsa criolla." },
    { items: [["Matambre a la pizza", "MATAMBRE A LA PIZZA"]], g: "carne", d: "Con papas fritas" },
    { items: [["Pollo al champi", "POLLO AL CHAMPI CON PAPAS ESPANOLAS"]], g: "pollo", d: "Con papas españolas", largo: "Pollo con salsa de champiñones. Sale con papas españolas." },
    { items: [["Pollo al verdeo", "POLLO AL VERDEO CON PAPAS ESPANOLAS"]], g: "pollo", d: "Con papas españolas", largo: "Pollo con salsa de cebolla de verdeo. Sale con papas españolas." },
    { items: [["Chicken grill al limón", "CHICKEN GRILL AL LIMON"]], g: "pollo", d: "Con calabazas asadas", largo: "Pechuga grillada al limón, con calabazas asadas." },
    { items: [["Sándwich de cuadril completo", "SANDWICH DE CUADRIL COMPLETO"]], g: "carne", d: "Lechuga, tomate, jamón, queso y huevo", largo: "Sándwich de cuadril con lechuga, tomate, jamón, queso y huevo. Sale con papas fritas." },
    { items: [["Sugerencia del chef", "SUGERENCIA DEL CHEF"]], d: "Cada día algo distinto, consultá", largo: "Todos los días tenemos algo distinto. Preguntá qué hay hoy." }
  ] },
  // 2/12 (Marcos): los risottos, categoría aparte (en Fudo siguen en PRINCIPALES). solo/excluir: qué productos de la categoría de Fudo van en cada una.
  { fudo: "PRINCIPALES", titulo: "Risottos", solo: "^RISOTTO", nota: "* Sin TACC en sus ingredientes", mosaico: 3, filas: [
    // Desde nov/2026 en Fudo cada risotto es un producto. Los nombres viejos (RISOTTO, RISOTTO ESPECIAL) quedan por si vuelven.
    { items: [["Risotto de pollo", "RISOTTO DE POLLO"]] },
    { items: [["Risotto de calabaza", "RISOTTO DE CALABAZA"]] },
    { items: [["Risotto cuatro quesos", "RISOTTO 4 QUESOS"]] },
    { items: [["Risotto de pollo o calabaza", "RISOTTO"]], largo: "A elección: de pollo o de calabaza." },
    { items: [["Risotto especial", "RISOTTO ESPECIAL"]], d: "Champi o cuatro quesos", largo: "A elección: de champiñones o de cuatro quesos." }
  ] },
  { fudo: "PASTAS CASERAS", mosaico: 3, filas: [
    { items: [["Sorrentinos de jamón y queso", "SORRENTINOS CASEROS"]], d: "Con salsa rosa", largo: "Sorrentinos caseros rellenos de jamón y queso, con salsa rosa." },
    { items: [["Raviolones de verdura y ricota", "RAVIOLONES DE VERDURA"]], d: "Con fileto o mixta", largo: "Raviolones caseros rellenos de verdura y ricota, con salsa fileto o mixta." },
    { items: [["Canelones de verdura y muzzarella", "CANELONES DE VERDURA Y MUZZARELLA"]], d: "Fileto, crema o rosa", largo: "Dos canelones rellenos de verdura y muzzarella, con salsa fileto, crema o rosa." },
    { items: [["Fideos cinta", "FIDEOS CINTA CASEROS"]], d: "Fileto, crema o rosa", largo: "Fideos cinta caseros con salsa fileto, crema o rosa." },
    { items: [["Fideos cinta especiales", "FIDEOS CINTA ESPECIALES"]], d: "Champis, bolognesa, cuatro quesos o parisienne", star: 1, largo: "Fideos cinta caseros con una de nuestras salsas especiales: champiñones, bolognesa, cuatro quesos o parisienne." },
    { items: [["Ñoquis", "ÑOQUIS"]], d: "Bolognesa, fileto, crema o rosa", largo: "Ñoquis caseros con salsa bolognesa, fileto, crema o rosa." }
  ] },
  { fudo: "PIZZA", titulo: "Pizzas", excluir: "^CALZONE", nota: "Al horno de barro", modo: "mosaico", estrellas: ["PIZZA RUCULA Y JAMON CRUDO"],
    notas: { "PIZZA MITAD Y MITAD": "Dos gustos en una" } },
  // 2/12 (Marcos): los calzones, categoría aparte (en Fudo siguen en PIZZA).
  { fudo: "PIZZA", titulo: "Calzones", solo: "^CALZONE", nota: "Al horno de barro", modo: "mosaico",
    notas: { "CALZONE NAPOLITANO": "Queso, tomate, morrón y huevo", "CALZONE CAPRESSE": "Queso, tomate y albahaca" } },
  { fudo: "EMPANADAS", modo: "empanadas", estrellas: ["EMPANADA CARNE CUCHILLO"] },
  // sinGuarnicion: ese plato no entra en la guarnición a elección (la Mila La Serena ya viene con fideos; 14/11, Marcos).
  { fudo: "MILANESAS", nota: "Con guarnición a elección", guarnicion: 1, guarnicionNota: "La Mila La Serena va con sus fideos a la crema, sin otra guarnición.", mosaico: 3, filas: [
    { items: [["Mila La Serena", "MILA LA SERENA"]], d: "Nuestra especialidad: de ternera, con fideos a la crema y parmesano", star: 1, sinGuarnicion: 1,
      largo: "Nuestra especialidad: milanesa de ternera con fideos a la crema y queso parmesano." },
    { cols: ["Ternera", "Pollo"] },
    { t: "Milanesa", items: [["", "MILANESA DE TERNERA"], ["", "MILANESA DE POLLO"]], cols: 1 },
    { t: "Napolitana", tf: "Milanesa napolitana", items: [["", "MILANESA NAPOLITANA"], ["", "MILANESA DE POLLO NAPOLITANA"]], star: 1, cols: 1 },
    { t: "A caballo", tf: "Milanesa a caballo", items: [["", "MILANESA A CABALLO"], ["", "MILANESA DE POLLO A CABALLO"]], cols: 1 },
    { t: "Olivia", tf: "Milanesa Olivia", items: [["", "MILANESA OLIVIA"], ["", "MILANESA DE POLLO OLIVIA"]], d: "Acelga a la crema y muzzarella", largo: "Milanesa con acelga a la crema y muzzarella.", cols: 1 },
    { t: "Milanga del Viejo", items: [["", "MILANGA DEL VIEJO"], ["", "MILANGA DEL VIEJO (DE POLLO)"]], d: "Cuatro quesos, con puré", cols: 1 },
    // 5/12 (Marcos): nueva, de ternera y de pollo, con las demás (no "Al pan").
    { t: "Cheddar y bacon", tf: "Milanesa con cheddar y bacon", items: [["", "MILANESA CON CHEDDAR Y BACON"], ["", "MILANESA DE POLLO CON CHEDDAR Y BACON"]], d: "Cheddar fundido y bacon crocante", cols: 1 },
    { sub: "Al pan", ic: "🥖" },
    { items: [["Sándwich de milanesa completo", "SANDWICH DE MILANESA COMPLETO"]], d: "Lechuga, tomate, jamón, queso y huevo", largo: "En pan ciabattiggia, con lechuga, tomate, jamón, queso y huevo frito." }
  ] },
  { fudo: "HAMBURGUESAS", nota: "En pan de papa, con papas fritas", mosaico: 3, filas: [
    { cols: ["Simple", "Doble"] },
    { t: "Cheeseburger", items: [["", "CHEESEBURGER SIMPLE"], ["", "CHEESEBURGER DOBLE"]], d: "Cheddar fundido", cols: 1 },
    { t: "Classic", items: [["", "CLASSIC BURGER SIMPLE"], ["", "CLASSIC BURGER DOBLE"]], d: "Jamón, queso, lechuga y tomate", cols: 1 },
    { t: "BBQ", items: [["", "BBQ BURGER SIMPLE"], ["", "BBQ BURGER DOBLE"]], d: "Cheddar, bacon y barbacoa", cols: 1 },
    { t: "Cebollita", items: [["", "CEBOLLITA BURGER SIMPLE"], ["", "CEBOLLITA BURGER DOBLE"]], d: "Queso, cebolla caramelizada y huevo frito", cols: 1 },
    { t: "Blue", items: [["", "BLUE BURGER SIMPLE"], ["", "BLUE BURGER DOBLE"]], d: "Queso azul, muzzarella y cebolla caramelizada", cols: 1 },
    { t: "Cochiloca", items: [["", "COCHILOCA BURGER SIMPLE"], ["", "COCHILOCA BURGER DOBLE"]], d: "Bondiola braseada, cheddar, bacon y ketchup", star: 1, cols: 1 },
    { items: [["Medallón adicional", "ADICIONAL MEDALLON"]], d: "Solo para valientes" }
  ] },
  { fudo: "WRAPS", nota: "Con guarnición a elección", guarnicion: 1, mosaico: 3, filas: [
    { items: [["Wrap de bondiola", "WRAP DE BONDIOLA"]], d: "Cebolla caramelizada, barbacoa y muzzarella", star: 1, largo: "Bondiola, cebolla caramelizada, salsa barbacoa y muzzarella." },
    { items: [["Wrap de pollo", "WRAP DE POLLO"]], d: "Suprema, morrón, cebolla, verdeo y muzzarella", largo: "Suprema, morrón, cebolla, cebolla de verdeo y muzzarella." },
    { items: [["Wrap Caesar", "WRAP CAESAR"]], d: "Suprema, lechuga, parmesano y aderezo caesar", largo: "Suprema, lechuga, queso parmesano y aderezo caesar." },
    { items: [["Wrap de carne", "WRAP DE CARNE"]], d: "Tapa de nalga, morrón, cebolla y muzzarella" },
    { items: [["Wrap de la Vieja", "WRAP DE LA VIEJA"]], d: "Pollo, queso azul, morrón y muzzarella", largo: "Pollo, queso azul, morrón, cebolla, cebolla de verdeo y muzzarella." },
    { items: [["Wrap vegetariano", "WRAP VEGETARIANO"]], d: "Acelga, morrón, zanahoria y muzzarella", largo: "Acelga, morrón, cebolla, cebolla de verdeo, zanahoria y muzzarella." },
    { items: [["Wrap vegano", "WRAP VEGANO"]], d: "Zucchini, berenjena, zanahoria, morrón y cebolla" }
  ] },
  { fudo: "ENSALADAS", nota: "* Sin TACC en sus ingredientes, salvo la Caesar", mosaico: 3, filas: [
    { items: [["Ensalada La Serena", "ENSALADA LA SERENA 🌱"]], d: "Rúcula, calabaza, sardo, cajú y mostaza dulce", star: 1, largo: "Rúcula, calabaza, queso sardo, castañas de cajú y mostaza dulce." },
    { items: [["Pollos Hermanos", "ENSALADA POLLOS HERMANOS"]], d: "Verdes, cherry, rabanito, hinojo y chicken grill", largo: "Mix de verdes, tomates cherry, rabanito, hinojo y chicken grill." },
    { items: [["Vegetariana", "ENSALADA VEGETARIANA"]], d: "Verdes, calabaza, naranja, rabanitos y tomate", largo: "Mix de verdes, calabaza, naranja, rabanitos y tomate." },
    { items: [["Caesar", "ENSALADA CAESAR"], ["con pollo", "ENSALADA CAESAR CON POLLO"]] },
    { items: [["Mixta", "ENSALADA MIXTA"]], d: "Lechuga, tomate y cebolla" }
  ] },
  { fudo: "MENU INFANTIL", nota: "Con Cepita de 200 ml", mosaico: 3, filas: [
    { items: [["Cheeseburger kids", "CHEESEBURGER KIDS"]], d: "Con papas fritas", largo: "Con papas fritas. Incluye una Cepita de 200 ml de manzana, naranja o multifruta." },
    { items: [["Nuggets kids", "NUGGETS KIDS"]], d: "6 nuggets con papas fritas", largo: "6 nuggets con papas fritas. Incluye una Cepita de 200 ml de manzana, naranja o multifruta." },
    { items: [["Fideos con tuco", "FIDEOS CON TUCO KIDS"]], largo: "Incluye una Cepita de 200 ml de manzana, naranja o multifruta." }
  ] },
  // 29/11 (Marcos): tres subcategorías desplegables (desp: 1): café; mate, té y chocolate; frescos. Mismo formato que las pizzas.
  { fudo: "CAFETERIA", mosaico: 3, filas: [
    { sub: "Café", desp: 1, ic: "☕" },
    { items: [["Café en pocillo", "CAFE EN POCILLO"]] },
    { items: [["Café en jarrito", "CAFE EN JARRITO"]] },
    { items: [["Café con leche", "CAFE CON LECHE"]] },
    { items: [["Café doble", "CAFE DOBLE"]] },
    { items: [["Capuccino", "CAPUCCINO"]] },
    { items: [["Café especial", "CAFE ESPECIAL"]], d: "Con dulce de leche", star: 1 },
    { items: [["Café irlandés", "CAFE IRLANDES"]], d: "Con una medida de whiskey" },
    { items: [["Café para llevar chico", "CAFE PARA LLEVAR CHICO"]] },
    { items: [["Café para llevar grande", "CAFE PARA LLEVAR GRANDE"]] },
    { sub: "Mate, té y chocolate", desp: 1, ic: "🧉" },
    { items: [["Mate cocido", "MATE COCIDO"]] },
    { items: [["Agua caliente pal mate", "AGUA CALIENTE PAL MATE"]] },
    { items: [["Yerba Primicia", "YERBA PRIMICIA"]], d: "El paquete. Si la comprás, el agua caliente va de regalo" },
    { items: [["Té", "TE"]], largo: "Preguntá por las variedades de té." },
    { items: [["Té con leche", "TE CON LECHE"]], largo: "Preguntá por las variedades de té." },
    { items: [["Nesquik", "CHOCOLATADA NESQUIK"]], d: "En taza" },
    { items: [["Submarino", "SUBMARINO"]] },
    { sub: "Frescos", desp: 1, ic: "🧊" },
    // 29/11 (Marcos): el café frío (nuevo) y el café con helado (antes "Vaso de café helado") van en Frescos.
    { items: [["Café frío", "CAFE FRIO"]] },
    { items: [["Café con helado", "CAFE CON HELADO"], ["Café con helado", "VASO DE CAFE HELADO"]], solo1: 1, d: "Con una bocha de helado de crema americana" },
    { items: [["Exprimido de naranja", "EXPRIMIDO DE NARANJA"]] },
    { items: [["Licuado de banana", "LICUADO DE BANANA"]] },
    { items: [["Licuado de frutilla", "LICUADO DE FRUTILLA"]] },
    { items: [["Licuado de ananá", "LICUADO DE ANANA"]] },
    { t: "Licuado especial", items: [["frutilla con naranja", "LICUADO DE FRUTILLA CON JUGO DE NARANJA"], ["maracuyá con naranja", "LICUADO DE MARACUYA Y NARANJA"], ["frutos rojos", "LICUADO DE FRUTOS ROJOS"]], lista: 1, d: "Elegí un sabor: son tres licuados distintos" }
  ] },
  // 29/11 (Marcos): mismo formato que las pizzas y las empanadas (mosaico: 3, de a tres por renglón).
  { fudo: "COSAS SALADAS", mosaico: 3, filas: [
    { items: [["Medialuna", "MEDIALUNA"]], foto: "fotos/promo-cafe/medialunas.jpg" },
    { items: [["Medialuna con jamón y queso", "MEDIALUNA CON JAMON Y QUESO"]] },
    { items: [["Tostaditas", "TOSTADITAS"]], d: "Mermelada casera y queso crema", largo: "Tostaditas con mermelada casera de frutilla y queso crema." },
    { items: [["Huevos revueltos", "HUEVOS REVUELTOS"]], d: "Con tostadas y queso crema", largo: "4 huevos revueltos, con tostadas y queso crema." },
    { items: [["Avocado toast", "AVOCADO TOAST"]], d: "Huevos revueltos, tostadas, queso crema y palta", star: 1, largo: "4 huevos revueltos, con tostadas, queso crema y palta." },
    { t: "Sándwich XL de jamón, queso, tomate y huevo", items: [["", "SANDWICH XL DE JAMON, QUESO, TOMATE Y HUEVO"], ["", "TOSTADO XL DE JAMON, QUESO, TOMATE Y HUEVO"]], solo1: 1, d: "En pan ciabattiggia XL", largo: "Sándwich de jamón, queso, tomate y huevo, en pan ciabattiggia XL." },
    // 5/12 (Marcos): vuelven los tostados XL, unificados con los árabes. Valen lo mismo: un solo precio y "Pan XL o árabe";
    // en la ficha, las dos variedades con lugar para su foto (chico: texto chico de la baldosa · conFotos: marcos de foto en la ficha).
    { sub: "Tostados", ic: "🥪" },
    { t: "Queso y tomate", tf: "Tostado de queso y tomate", items: [["Pan XL", "TOSTADO XL DE QUESO Y TOMATE"], ["Pan árabe", "TOSTADO ARABE DE QUESO Y TOMATE"]], chico: "Pan XL o árabe", d: "En pan XL o árabe", conFotos: 1 },
    { t: "Jamón y queso", tf: "Tostado de jamón y queso", items: [["Pan XL", "TOSTADO XL DE JAMON Y QUESO"], ["Pan árabe", "TOSTADO ARABE DE JAMON Y QUESO"]], chico: "Pan XL o árabe", d: "En pan XL o árabe", conFotos: 1 },
    { t: "Caprese", tf: "Tostado caprese", items: [["Pan XL", "TOSTADO XL CAPRESSE"], ["Pan árabe", "TOSTADO ARABE CAPRESSE"]], chico: "Pan XL o árabe", d: "En pan XL o árabe", conFotos: 1 }
  ] },
  { fudo: "COSAS DULCES Y POSTRES", mosaico: 3, filas: [
    { items: [["Pastelito", "PASTELITOS"]], d: "Membrillo o batata", largo: "Pastelitos caseros de membrillo o de batata." },
    { items: [["Budín del día", "BUDIN DEL DIA"]], largo: "Una porción del budín del día." },
    { items: [["Flan con dulce de leche", "FLAN CON DULCE DE LECHE"]], star: 1 },
    { items: [["Chocotorta", "COCHOTORTA"], ["media", "MEDIA CHOCOTORTA"]], d: "La de la casa, para compartir", star: 1, largo: "La chocotorta de la casa, hecha con amor. Ideal para compartir; también la hay por la mitad." },
    { items: [["Panqueques de dulce de leche", "PANQUEQUES DE DULCE DE LECHE"]] },
    { items: [["Apple crumble", "APPLE CRUMBLE"], ["con helado", "APPLE CRUMBLE CON HELADO"]] },
    { items: [["Brownie", "BROWNIE"], ["con helado", "BROWNIE CON HELADO"]] },
    { items: [["Bocha de helado", "BOCHA DE HELADO"]], d: "Crema americana" }
  ] },
  { fudo: "BEBIDAS", mosaico: 3, filas: [
    // 29/11: foto propia recortada de la de Fudo, con el zoom justo para que se vea la jarra entera (Marcos no quiso el fondo difuminado).
    { items: [["Jarra de limonada", "JARRA DE LIMONADA"]], d: "Con menta y jengibre", star: 1, foto: "fotos/bebidas/jarra-limonada.jpg" },
    // 16/12 (Marcos): limonadas especiales a $3.000 más, con las pulpas de Sabor a Monte. Aparecen solas cuando se cargan en Fudo con estos nombres.
    { t: "Jarra de limonada especial", items: [["con frutos rojos", "JARRA DE LIMONADA CON FRUTOS ROJOS"], ["con maracuyá", "JARRA DE LIMONADA CON MARACUYA"]], lista: 1, d: "Con frutos rojos o con maracuyá", largo: "Nuestra jarra de limonada con menta y jengibre, con pulpa de frutos rojos o de maracuyá." },
    { items: [["Vaso de limonada", "VASO DE LIMONADA"]], d: "Con menta y jengibre" },
    { t: "Vaso de limonada especial", items: [["con frutos rojos", "VASO DE LIMONADA CON FRUTOS ROJOS"], ["con maracuyá", "VASO DE LIMONADA CON MARACUYA"]], lista: 1, d: "Con frutos rojos o con maracuyá" },
    { items: [["Vaso de naranjada", "VASO DE NARANJADA"]] },
    { items: [["Jungle juice", "JUNGLE JUICE"]], d: "Naranja, maracuyá, menta y almíbar", largo: "Jugo de naranja, pulpa de maracuyá, menta y almíbar." },
    { t: "Línea Coca-Cola · 600 ml", largo: "Botellita de 600 ml. Tocá cada una para verla.", items: [["Coca-Cola", "COCA-COLA ORIGINAL 600ML"], ["Zero", "COCA-COLA ZERO 600ML"], ["Light", "COCA-COLA LIGHT 600ML"], ["Sprite", "SPRITE 600ML"], ["Sprite Zero", "SPRITE ZERO 600ML"], ["Fanta", "FANTA 600ML"]], lista: 1 },
    { t: "Aquarius · 600 ml", items: [["manzana", "AQUARIUS MANZANA 600ML"], ["uva verde", "AQUARIUS UVA VERDE 600ML"], ["pera", "AQUARIUS PERA 600ML"], ["pomelo", "AQUARIUS POMELO 600ML"], ["pomelo rosado", "AQUARIUS POMELO ROSADO 600ML"]], lista: 1 },
    { t: "Powerade · 500 ml", items: [["manzana", "POWERADE MANZANA 500ML"], ["cool citrus", "POWERADE COOL CITRUS 500ML"]], lista: 1 },
    { items: [["7UP Free", "7UP FREE BOTELLA 500ML"]], d: "500 ml" },
    { items: [["Levité", "AGUA SABORIZADA LEVITE 500ML"]], d: "Manzana · 500 ml" },
    { items: [["Tónica Cunnington", "CUNNINGTON TONICA 500ML"]], d: "500 ml" },
    { items: [["Agua sin gas", "AGUA SIN GAS"]] },
    { t: "Smartwater · 591 ml", items: [["sin gas", "AGUA SMARTWATER S/ GAS 591ML"], ["con gas", "AGUA SMARTWATER C/ GAS 591ML"]], lista: 1 },
    { items: [["Soda en sifón", "SODA EN SIFON"]] }
  ] },
  { fudo: "CERVEZA", mosaico: 3, filas: [
    { sub: "De litro", ic: "🍺" },
    { items: [["Heineken", "CERVEZA HEINEKEN DE LITRO"]] },
    { items: [["Grolsch", "CERVEZA GROLSCH DE LITRO"], ["Miller", "CERVEZA MILLER DE LITRO"], ["Imperial Golden", "CERVEZA IMPERIAL GOLDEN DE LITRO"], ["Imperial Lager", "CERVEZA IMPERIAL LAGER DE LITRO"]], sep: ", ", foto: "CERVEZA IMPERIAL LAGER DE LITRO" },
    { sub: "Latas de 473 ml", ic: "🍻" },
    // 5/12 (Marcos): "Línea Antares" con todas (en Fudo algunas dicen 473ML y otras 473cc: van las dos formas) y las sin alcohol dentro de su línea, marcadas.
    { t: "Línea Antares", items: [["Session IPA", "CERVEZA ANTARES SESSION IPA 473ML"], ["Session IPA", "CERVEZA ANTARES SESSION IPA 473CC"], ["IPA lupulada", "CERVEZA ANTARES IPA LUPULADA 473CC"], ["IPA lupulada", "CERVEZA ANTARES IPA LUPULADA 473ML"],
      ["Honey", "CERVEZA ANTARES HONEY 473CC"], ["Honey", "CERVEZA ANTARES HONEY 473ML"], ["XPA", "CERVEZA ANTARES XPA 473CC"], ["XPA", "CERVEZA ANTARES XPA 473ML"], ["IPA 0% sin alcohol", "CERVEZA ANTARES IPA 0%"]], lista: 1, d: "Con opción sin alcohol", marca: "0% sin alcohol" },
    { items: [["Heineken", "CERVEZA HEINEKEN 473ML"], ["Grolsch", "CERVEZA GROLSCH 473ML"]] },
    { t: "Línea Imperial", items: [["Lager", "CERVEZA IMPERIAL LAGER 473ML"], ["Golden", "CERVEZA IMPERIAL GOLDEN 473ML"], ["Roja", "CERVEZA IMPERIAL ROJA 473ML"], ["IPA", "CERVEZA IMPERIAL IPA 473ML"], ["APA", "CERVEZA IMPERIAL APA 473ML"], ["Stout", "CERVEZA IMPERIAL STOUT 473ML"], ["Golden 0% sin alcohol", "CERVEZA IMPERIAL GOLDEN 0% 473ML"]], lista: 1, d: "Con opción sin alcohol", marca: "0% sin alcohol" },
    { items: [["Miller", "CERVEZA MILLER 473ML"], ["Warsteiner", "CERVEZA WARSTEINER 473ML"]] }
  ] },
  { fudo: "TRAGOS", vermut: 1, mosaico: 3, filas: [
    // 5/12 (Marcos): cada trago en su cuadro (antes iban juntos por precio); las tres caipis juntas como "Caipis".
    // 16/12 (Marcos): la Jarra Loca, limonada con frutos rojos, vodka y gin. Aparece sola cuando se carga en Fudo como JARRA LOCA.
    { items: [["Jarra Loca", "JARRA LOCA"]], d: "Limonada, frutos rojos, vodka y gin", star: 1, largo: "Nuestra jarra de limonada con pulpa de frutos rojos, vodka, gin, rodajas de naranja y un chorrito de soda. Para compartir." },
    { items: [["Fernet con Coca", "FERNET CON COCA"]] },
    { items: [["Gin Tonic", "GIN TONIC"]] },
    { items: [["Campari con naranja", "CAMPARI CON NARANJA"]] },
    { items: [["Aperol Spritz", "APEROL SPRITZ"]] },
    { items: [["Gancia", "GANCIA"]] },
    { t: "Caipis", items: [["Caipirinha", "CAIPIRINHA"], ["Caipiroska", "CAIPIROSKA"], ["Caipirissima", "CAIPIRISSIMA"]], lista: 1, d: "Con cachaça, vodka o ron", largo: "Caipirinha (cachaça), caipiroska (vodka) o caipirissima (ron), con lima y azúcar." },
    { items: [["Daiquiri de frutilla", "DAIQUIRI DE FRUTILLA"]] },
    { items: [["Negroni", "NEGRONI"]] },
    { items: [["Jungle juice con vodka", "JUNGLE JUICE CON VODKA"]] },
    { items: [["Cuba Libre", "CUBA LIBRE"]] },
    { items: [["Whiskey Johnnie Walker Red Label", "WHISKEY JOHNNIE WALKER RED LABEL"]], d: "Medida" }
  ], usa: ["VERMUT ROSSO CON SODA", "VERMUT BIANCO CON SODA"] },
  { fudo: "VINOS Y ESPUMANTES", soloFilas: 1, vinos: 1, mosaico: 3, filas: [
    { t: "Copa de vino tinto o blanco", items: [["Tinto", "COPA DE VINO TINTO"], ["Blanco", "COPA DE VINO BLANCO"]] },
    { items: [["Sidra 1888", "SIDRA 1888 473ML"]], d: "Lata de 473 ml" },
    { items: [["Descorche", "DESCORCHE"]], d: "¿Traés tu vino?" }
  ] }
];
