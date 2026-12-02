// Carta completa tomada de la página anterior de Distrito 25 (menusa.app).
// Los precios están en pesos cubanos y las fotos son las de esa misma carta.
// Los productos con `photo: ''` no tenían imagen: la tarjeta muestra el sello.

export interface MenuItem {
  slug: string
  name: string
  price: number
  unit: string
  photo: string
  section: string
}

export interface MenuSection {
  id: string
  name: string
  blurb: string
  items: MenuItem[]
}

export const MENU_SECTIONS: MenuSection[] = [
  {
    id: 'bebidas',
    name: "Cócteles y bebidas",
    blurb: "Cócteles, cervezas, limonadas y refrescos bien fríos.",
    items: [
      { slug: 'refresco', name: "Refresco", price: 950, unit: "1 pza", photo: "/images/menu/refresco.jpg", section: 'bebidas' },
      { slug: 'cerveza-importada', name: "Cerveza importada", price: 1200, unit: "1 pza", photo: "/images/menu/cerveza-importada.jpg", section: 'bebidas' },
      { slug: 'michelada-con-cerveza-importada', name: "Michelada con cerveza importada", price: 1900, unit: "330 ml", photo: "/images/menu/michelada-con-cerveza-importada.jpg", section: 'bebidas' },
      { slug: 'chelada-con-cerveza-importada', name: "Chelada con cerveza importada", price: 1650, unit: "330 ml", photo: "/images/menu/chelada-con-cerveza-importada.jpg", section: 'bebidas' },
      { slug: 'agua-natural', name: "Agua natural", price: 450, unit: "1 pza", photo: "/images/menu/agua-natural.jpg", section: 'bebidas' },
      { slug: 'malta', name: "Malta", price: 1200, unit: "1 pza", photo: "/images/menu/malta.jpg", section: 'bebidas' },
      { slug: 'malteada', name: "Malteada", price: 1800, unit: "1 pza", photo: "/images/menu/batido-de-frutas.jpg", section: 'bebidas' },
      { slug: 'jugo-de-frutas', name: "Jugo de frutas", price: 700, unit: "1 pza", photo: "/images/menu/jugo-de-frutas.jpg", section: 'bebidas' },
      { slug: 'jarra-de-cerveza-500ml', name: "Jarra de cerveza 500ml", price: 1100, unit: "500 ml", photo: "/images/menu/jarra-de-cerveza-500ml.jpg", section: 'bebidas' },
      { slug: 'vaso-de-cerveza-250-ml', name: "Vaso de cerveza 250 ml", price: 600, unit: "250 ml", photo: "/images/menu/vaso-de-cerveza-250-ml.jpg", section: 'bebidas' },
      { slug: 'michelada-en-jarra', name: "Michelada en jarra", price: 1800, unit: "500 ml", photo: "/images/menu/michelada-en-jarra.jpg", section: 'bebidas' },
      { slug: 'chelada-en-jarra', name: "Chelada en jarra", price: 1550, unit: "250 ml", photo: "/images/menu/chelada-en-jarra.jpg", section: 'bebidas' },
      { slug: 'michelada-mexicana-en-jarra', name: "Michelada mexicana en jarra", price: 1950, unit: "500 ml", photo: "/images/menu/michelada-mexicana-en-jarra.jpg", section: 'bebidas' },
      { slug: 'batido-de-frutas', name: "Batido de frutas", price: 1000, unit: "1 pza", photo: "/images/menu/batido-de-frutas.jpg", section: 'bebidas' },
      { slug: 'limonada-natural', name: "Limonada natural", price: 950, unit: "350 ml", photo: "/images/menu/limonada-natural.jpg", section: 'bebidas' },
      { slug: 'limonada-frappe', name: "Limonada frappe", price: 950, unit: "350 ml", photo: "/images/menu/limonada-frappe.jpg", section: 'bebidas' },
      { slug: 'limonada-frescura', name: "Limonada frescura", price: 1000, unit: "1 pza", photo: "/images/menu/limonada-frescura.jpg", section: 'bebidas' },
      { slug: 'limonada-brasilena', name: "Limonada brasileña", price: 1200, unit: "350 ml", photo: "/images/menu/limonada-brasilena.jpg", section: 'bebidas' },
      { slug: 'limonada-distrito', name: "Limonada distrito", price: 1050, unit: "355 ml", photo: "/images/menu/limonada-distrito.jpg", section: 'bebidas' },
      { slug: 'pina-colada', name: "Piña colada", price: 1800, unit: "350 ml", photo: "/images/menu/pina-colada.jpg", section: 'bebidas' },
      { slug: 'sangria', name: "Sangría", price: 2050, unit: "350 ml", photo: "/images/menu/sangria.jpg", section: 'bebidas' },
      { slug: 'tinto-de-verano', name: "Tinto de verano", price: 2650, unit: "1 pza", photo: "/images/menu/tinto-de-verano.jpg", section: 'bebidas' },
      { slug: 'caipirina', name: "Caipiriña", price: 1550, unit: "1 ml", photo: "/images/menu/caipirina.jpg", section: 'bebidas' },
      { slug: 'caipirisima', name: "Caipirisima", price: 1250, unit: "355 ml", photo: "/images/menu/caipirisima.jpg", section: 'bebidas' },
      { slug: 'bloody-mary', name: "Bloody mary", price: 1300, unit: "355 ml", photo: "/images/menu/bloody-mary.jpg", section: 'bebidas' },
      { slug: 'cubanito', name: "Cubanito", price: 1250, unit: "355 ml", photo: "/images/menu/cubanito.jpg", section: 'bebidas' },
      { slug: 'mojito', name: "Mojito", price: 2300, unit: "1 g", photo: "/images/menu/mojito.jpg", section: 'bebidas' },
      { slug: 'mojito-moreno', name: "Mojito moreno", price: 2700, unit: "1 g", photo: "/images/menu/mojito-moreno.jpg", section: 'bebidas' },
      { slug: 'mojito-tinto', name: "Mojito tinto", price: 3800, unit: "1 g", photo: "/images/menu/mojito-tinto.jpg", section: 'bebidas' },
      { slug: 'ron-collins', name: "Ron Collins", price: 2050, unit: "1 g", photo: "/images/menu/ron-collins.jpg", section: 'bebidas' },
      { slug: 'frapuchino', name: "Frapuchino", price: 1300, unit: "1 pza", photo: "/images/menu/batido-de-frutas.jpg", section: 'bebidas' },
      { slug: 'daiquiri-natural', name: "Daiquiri natural", price: 1250, unit: "250 ml", photo: "/images/menu/daiquiri-natural.jpg", section: 'bebidas' },
      { slug: 'daiquiri-frappe', name: "Daiquiri frappe", price: 1250, unit: "250 ml", photo: "/images/menu/daiquiri-frappe.jpg", section: 'bebidas' },
      { slug: 'daiquiri-de-fruta', name: "Daiquiri de fruta", price: 1300, unit: "250 ml", photo: "/images/menu/daiquiri-natural.jpg", section: 'bebidas' },
      { slug: 'caipiroska', name: "Caipiroska", price: 1300, unit: "1 ml", photo: "/images/menu/caipiroska.jpg", section: 'bebidas' },
      { slug: 'cancha', name: "Cancha", price: 1200, unit: "300 ml", photo: "", section: 'bebidas' },
      { slug: 'vodka-tonic', name: "Vodka tonic", price: 1850, unit: "1 pza", photo: "", section: 'bebidas' },
      { slug: 'canchanchara', name: "Canchanchara", price: 1200, unit: "120 ml", photo: "/images/menu/canchanchara.jpg", section: 'bebidas' },
      { slug: 'ron-habana-club-smoking', name: "Ron habana club smoking", price: 800, unit: "60 ml", photo: "/images/menu/ron-habana-club-smoking.jpg", section: 'bebidas' },
      { slug: 'ron-habana-club-3-anos', name: "Ron habana club 3 años", price: 700, unit: "60 ml", photo: "/images/menu/ron-habana-club-3-anos.jpg", section: 'bebidas' },
      { slug: 'ron-habana-club-reserva', name: "Ron habana club reserva", price: 800, unit: "60 ml", photo: "/images/menu/ron-habana-club-reserva.jpg", section: 'bebidas' },
      { slug: 'copa-de-vino-tinto', name: "Copa de vino tinto", price: 1500, unit: "140 ml", photo: "/images/menu/copa-de-vino-tinto.jpg", section: 'bebidas' },
      { slug: 'sake', name: "Sake", price: 500, unit: "50 ml", photo: "/images/menu/sake.jpg", section: 'bebidas' },
      { slug: 'vodka', name: "Vodka", price: 500, unit: "60 ml", photo: "", section: 'bebidas' },
    ],
  },
  {
    id: 'entrantes',
    name: "Entrantes",
    blurb: "Para abrir la mesa y compartir.",
    items: [
      { slug: 'ensalada-fria-de-jamon', name: "Ensalada fría de jamon", price: 1170, unit: "120 g", photo: "/images/menu/ensalada-fria-de-jamon.jpg", section: 'entrantes' },
      { slug: 'ensalada-fria-de-pollo', name: "Ensalada fría de pollo", price: 1140, unit: "120 g", photo: "/images/menu/ensalada-fria-de-pollo.jpg", section: 'entrantes' },
      { slug: 'ensalada-fria-de-atun', name: "Ensalada fria de atun", price: 2150, unit: "120 g", photo: "/images/menu/ensalada-fria-de-atun.jpg", section: 'entrantes' },
      { slug: 'fritura-de-malanga', name: "Fritura de malanga", price: 900, unit: "5 pza", photo: "/images/menu/fritura-de-malanga.jpg", section: 'entrantes' },
      { slug: 'toston-relleno-de-jamon-y-queso', name: "Tostón relleno de Jamón y queso", price: 2000, unit: "4 pza", photo: "/images/menu/toston-relleno-de-jamon-y-queso.jpg", section: 'entrantes' },
      { slug: 'toston-relleno-de-pollo', name: "Tostón relleno de pollo", price: 1600, unit: "4 pza", photo: "/images/menu/toston-relleno-de-pollo.jpg", section: 'entrantes' },
      { slug: 'toston-relleno-de-cangrejo', name: "Tostón relleno de cangrejo", price: 1950, unit: "100 g", photo: "/images/menu/toston-relleno-de-cangrejo.jpg", section: 'entrantes' },
      { slug: 'toston-tomasa', name: "Tostón tomasa", price: 1850, unit: "4 pza", photo: "/images/menu/toston-tomasa.jpg", section: 'entrantes' },
      { slug: 'toston-relleno-de-atun', name: "Tostón relleno de atun", price: 2150, unit: "4 pza", photo: "/images/menu/toston-relleno-de-atun.jpg", section: 'entrantes' },
      { slug: 'chilaquiles-de-pollo', name: "Chilaquiles de pollo", price: 2000, unit: "350 g", photo: "/images/menu/chilaquiles-de-pollo.jpg", section: 'entrantes' },
      { slug: 'picadera-distrito', name: "Picadera distrito", price: 5750, unit: "600 g", photo: "/images/menu/picadera-distrito.jpg", section: 'entrantes' },
      { slug: 'tamal-en-hoja', name: "Tamal en hoja", price: 900, unit: "250 g", photo: "/images/menu/tamal-en-hoja.jpg", section: 'entrantes' },
      { slug: 'tamal-en-cazuela', name: "Tamal en cazuela", price: 1100, unit: "300 g", photo: "/images/menu/tamal-en-cazuela.jpg", section: 'entrantes' },
      { slug: 'nachos-rancheros', name: "Nachos rancheros", price: 2050, unit: "500 g", photo: "/images/menu/nachos-rancheros.jpg", section: 'entrantes' },
      { slug: 'nachos-en-crema', name: "Nachos en crema", price: 1570, unit: "300 g", photo: "/images/menu/nachos-en-crema.jpg", section: 'entrantes' },
      { slug: 'nachos-con-salsa-de-frijoles-negros', name: "Nachos con salsa de frijoles negros", price: 750, unit: "200 g", photo: "/images/menu/nachos-con-salsa-de-frijoles-negros.jpg", section: 'entrantes' },
      { slug: 'nachos-en-salsa-de-queso', name: "Nachos en salsa de queso", price: 1200, unit: "300 g", photo: "/images/menu/nachos-en-salsa-de-queso.jpg", section: 'entrantes' },
      { slug: 'ceviche-de-pescado', name: "Ceviche de pescado", price: 2300, unit: "100 g", photo: "/images/menu/ceviche-de-pescado.jpg", section: 'entrantes' },
    ],
  },
  {
    id: 'tacos',
    name: "Tacos y más",
    blurb: "Tacos, quesadillas y antojitos mexicanos.",
    items: [
      { slug: 'taco-chochito', name: "Taco chochito", price: 1350, unit: "120 g", photo: "/images/menu/taco-chochito.jpg", section: 'tacos' },
      { slug: 'taco-pastor', name: "Taco pastor", price: 1490, unit: "120 g", photo: "/images/menu/taco-pastor.jpg", section: 'tacos' },
      { slug: 'taco-tomasa', name: "Taco tomasa", price: 2050, unit: "120 g", photo: "/images/menu/taco-tomasa.jpg", section: 'tacos' },
      { slug: 'taco-envenenado', name: "Taco envenenado", price: 1290, unit: "120 g", photo: "/images/menu/taco-envenenado.jpg", section: 'tacos' },
      { slug: 'taco-verde', name: "Taco verde", price: 1270, unit: "120 g", photo: "/images/menu/taco-verde.jpg", section: 'tacos' },
      { slug: 'taco-caribeno', name: "Taco caribeño", price: 1050, unit: "120 g", photo: "/images/menu/taco-caribeno.jpg", section: 'tacos' },
      { slug: 'taco-tinga', name: "Taco tinga", price: 890, unit: "120 g", photo: "/images/menu/taco-tinga.jpg", section: 'tacos' },
      { slug: 'taco-distrito', name: "Taco distrito", price: 5600, unit: "400 g", photo: "/images/menu/taco-distrito.jpg", section: 'tacos' },
      { slug: 'taco-ranchero', name: "Taco ranchero", price: 1950, unit: "120 g", photo: "/images/menu/taco-ranchero.jpg", section: 'tacos' },
      { slug: 'quesadilla', name: "Quesadilla", price: 2300, unit: "200 g", photo: "/images/menu/quesadilla.jpg", section: 'tacos' },
      { slug: 'taconazo-de-cerdo', name: "Taconazo de cerdo", price: 4680, unit: "200 g", photo: "/images/menu/taconazo-de-cerdo.jpg", section: 'tacos' },
      { slug: 'super-taconazo-de-cerdo', name: "Super taconazo de cerdo", price: 7300, unit: "400 g", photo: "/images/menu/super-taconazo-de-cerdo.jpg", section: 'tacos' },
      { slug: 'chimichanga-de-pollo', name: "Chimichanga de pollo", price: 2500, unit: "400 g", photo: "/images/menu/chimichanga-de-pollo.jpg", section: 'tacos' },
      { slug: 'chimichanga-de-cerdo', name: "Chimichanga de cerdo", price: 3250, unit: "400 g", photo: "/images/menu/chimichanga-de-cerdo.jpg", section: 'tacos' },
      { slug: 'enchilada-de-taco-de-cerdo-al-pastor', name: "Enchilada de taco de cerdo al pastor", price: 2250, unit: "300 g", photo: "/images/menu/enchilada-de-taco-de-cerdo-al-pastor.jpg", section: 'tacos' },
      { slug: 'enchilada-de-tacos-de-pollo', name: "Enchilada de tacos de pollo", price: 2050, unit: "200 g", photo: "/images/menu/enchilada-de-tacos-de-pollo.jpg", section: 'tacos' },
    ],
  },
  {
    id: 'burritos',
    name: "Burritos",
    blurb: "Envueltos en tortilla de harina, bien cargados.",
    items: [
      { slug: 'burrito-de-pollo', name: "Burrito de pollo", price: 2550, unit: "300 g", photo: "/images/menu/burrito-de-pollo.jpg", section: 'burritos' },
      { slug: 'burrito-de-cerdo', name: "Burrito de cerdo", price: 2650, unit: "300 g", photo: "/images/menu/burrito-de-cerdo.jpg", section: 'burritos' },
      { slug: 'burrito-tomasa', name: "Burrito tomasa", price: 3350, unit: "300 g", photo: "/images/menu/burrito-tomasa.jpg", section: 'burritos' },
      { slug: 'burrito-de-cangrejo', name: "Burrito de cangrejo", price: 1800, unit: "200 g", photo: "/images/menu/burrito-de-cangrejo.jpg", section: 'burritos' },
      { slug: 'burrito-pizza', name: "Burrito pizza", price: 2600, unit: "300 g", photo: "/images/menu/burrito-pizza.jpg", section: 'burritos' },
      { slug: 'burrito-ranchero', name: "Burrito ranchero", price: 2200, unit: "300 g", photo: "/images/menu/burrito-ranchero.jpg", section: 'burritos' },
      { slug: 'superburrito-ranchero', name: "Superburrito ranchero", price: 5250, unit: "600 g", photo: "/images/menu/superburrito-ranchero.jpg", section: 'burritos' },
      { slug: 'superburrito-de-cerdo', name: "Superburrito de cerdo", price: 6400, unit: "600 g", photo: "/images/menu/superburrito-de-cerdo.jpg", section: 'burritos' },
      { slug: 'superburrito-de-pollo', name: "Superburrito de pollo", price: 5100, unit: "600 g", photo: "/images/menu/superburrito-de-pollo.jpg", section: 'burritos' },
      { slug: 'superburrito-tomasa', name: "Superburrito tomasa", price: 6700, unit: "600 g", photo: "/images/menu/superburrito-tomasa.jpg", section: 'burritos' },
    ],
  },
  {
    id: 'platos',
    name: "Platos principales",
    blurb: "Carnes, arroces y guisos de la casa.",
    items: [
      { slug: 'lomo-de-cerdo-encebollado', name: "Lomo de cerdo encebollado", price: 2900, unit: "200 g", photo: "/images/menu/lomo-de-cerdo-encebollado.jpg", section: 'platos' },
      { slug: 'lomo-distrito', name: "Lomo distrito", price: 4150, unit: "200 g", photo: "/images/menu/lomo-distrito.jpg", section: 'platos' },
      { slug: 'cerdo-guizado', name: "Cerdo guizado", price: 3550, unit: "200 g", photo: "/images/menu/cerdo-guizado.jpg", section: 'platos' },
      { slug: 'fajitas-de-cerdo-salteadas', name: "Fajitas de cerdo salteadas", price: 3150, unit: "200 g", photo: "/images/menu/fajitas-de-cerdo-salteadas.jpg", section: 'platos' },
      { slug: 'cerdo-en-crema', name: "Cerdo en crema", price: 4500, unit: "200 g", photo: "/images/menu/cerdo-en-crema.jpg", section: 'platos' },
      { slug: 'arroz-meloso-de-cerdo', name: "Arroz meloso de cerdo", price: 3700, unit: "600 g", photo: "/images/menu/arroz-meloso-de-cerdo.jpg", section: 'platos' },
      { slug: 'arroz-meloso-de-pollo', name: "Arroz meloso de pollo", price: 2800, unit: "500 g", photo: "/images/menu/arroz-meloso-de-pollo.jpg", section: 'platos' },
      { slug: 'pollo-grille', name: "Pollo grille", price: 2200, unit: "250 g", photo: "/images/menu/pollo-grille.jpg", section: 'platos' },
      { slug: 'pollo-al-graten', name: "Pollo al graten", price: 3550, unit: "200 g", photo: "/images/menu/pollo-al-graten.jpg", section: 'platos' },
      { slug: 'fajitas-de-pollo', name: "Fajitas de pollo", price: 2500, unit: "200 g", photo: "/images/menu/fajitas-de-pollo.jpg", section: 'platos' },
      { slug: 'ropa-vieja-de-res', name: "Ropa vieja de res", price: 4850, unit: "200 g", photo: "/images/menu/ropa-vieja-de-res.jpg", section: 'platos' },
      { slug: 'vaca-frita', name: "Vaca frita", price: 4850, unit: "200 g", photo: "/images/menu/vaca-frita.jpg", section: 'platos' },
      { slug: 'pollo-guisado', name: "Pollo guisado", price: 2450, unit: "250 g", photo: "/images/menu/pollo-guisado.jpg", section: 'platos' },
      { slug: 'ensalada-de-vegetales', name: "Ensalada de vegetales", price: 800, unit: "300 g", photo: "/images/menu/ensalada-de-vegetales.jpg", section: 'platos' },
      { slug: 'arroz-blanco', name: "Arroz blanco", price: 350, unit: "200 g", photo: "/images/menu/arroz-blanco.jpg", section: 'platos' },
    ],
  },
  {
    id: 'mar',
    name: "Del mar",
    blurb: "Langosta, pulpo y pescado del día.",
    items: [
      { slug: 'langosta-grille', name: "Langosta grille", price: 4300, unit: "250 g", photo: "/images/menu/langosta-grille.jpg", section: 'mar' },
      { slug: 'langosta-al-ajillo', name: "Langosta al ajillo", price: 4500, unit: "250 g", photo: "/images/menu/langosta-enchilada.jpg", section: 'mar' },
      { slug: 'langosta-enchilada', name: "Langosta enchilada", price: 4500, unit: "250 g", photo: "/images/menu/langosta-enchilada.jpg", section: 'mar' },
      { slug: 'pulpo-al-ajillo', name: "Pulpo al ajillo", price: 4450, unit: "200 g", photo: "", section: 'mar' },
      { slug: 'pulpo-enchilado', name: "Pulpo enchilado", price: 5480, unit: "200 g", photo: "", section: 'mar' },
      { slug: 'pulpo-grille', name: "Pulpo grille", price: 3870, unit: "200 g", photo: "", section: 'mar' },
      { slug: 'filete-de-pescado-grille', name: "Filete de pescado grille", price: 3400, unit: "200 g", photo: "/images/menu/filete-de-pescado-grille.jpg", section: 'mar' },
      { slug: 'filete-de-pescado-al-graten', name: "Filete de pescado al graten", price: 3750, unit: "200 g", photo: "/images/menu/filete-de-pescado-al-graten.jpg", section: 'mar' },
      { slug: 'enchilado-de-cangrejo', name: "Enchilado de cangrejo", price: 2600, unit: "200 g", photo: "", section: 'mar' },
    ],
  },
  {
    id: 'pizza',
    name: "Elabore su pizza",
    blurb: "Nuestras pizzas y los agregados para armar la tuya.",
    items: [
      { slug: 'pizza-distrito', name: "Pizza distrito", price: 4750, unit: "1 pza", photo: "/images/menu/pizza-distrito.jpg", section: 'pizza' },
      { slug: 'pizza-napole', name: "Pizza napole", price: 2200, unit: "1 pza", photo: "/images/menu/pizza-napole.jpg", section: 'pizza' },
      { slug: 'agrego-de-tomate', name: "Agregó de tomate", price: 500, unit: "100 g", photo: "/images/menu/agrego-de-tomate.jpg", section: 'pizza' },
      { slug: 'agrego-de-pina', name: "Agrego de piña", price: 400, unit: "100 g", photo: "/images/menu/agrego-de-pina.jpg", section: 'pizza' },
      { slug: 'agrego-de-jamon', name: "Agregó de Jamón", price: 550, unit: "50 g", photo: "", section: 'pizza' },
      { slug: 'agrego-de-atun', name: "Agregó de atun", price: 1100, unit: "80 g", photo: "/images/menu/agrego-de-atun.jpg", section: 'pizza' },
      { slug: 'agrego-de-pimiento', name: "Agregó de pimiento", price: 500, unit: "80 g", photo: "/images/menu/agrego-de-pimiento.jpg", section: 'pizza' },
      { slug: 'agrego-de-cerdo', name: "Agregó de cerdo", price: 1000, unit: "80 g", photo: "/images/menu/agrego-de-cerdo.jpg", section: 'pizza' },
      { slug: 'agrego-de-pollo', name: "Agregó de pollo", price: 650, unit: "80 g", photo: "/images/menu/agrego-de-pollo.jpg", section: 'pizza' },
      { slug: 'agrego-de-queso', name: "Agregó de queso", price: 1400, unit: "80 g", photo: "", section: 'pizza' },
      { slug: 'agrego-de-cebolla', name: "Agregó de Cebolla", price: 600, unit: "100 g", photo: "/images/menu/agrego-de-cebolla.jpg", section: 'pizza' },
    ],
  },
  {
    id: 'postres',
    name: "Postres",
    blurb: "El final dulce de la sobremesa.",
    items: [
      { slug: 'flan-de-la-abuela', name: "Flan de la abuela", price: 1000, unit: "1 pza", photo: "/images/menu/flan-de-la-abuela.jpg", section: 'postres' },
    ],
  },
]

export const MENU_ITEMS: MenuItem[] = MENU_SECTIONS.flatMap((s) => s.items)

export const MENU_COUNT = MENU_ITEMS.length

export const money = (n: number) => `${n.toLocaleString('es-ES')} $`
