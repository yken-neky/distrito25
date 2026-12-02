// Todos los textos, precios y fotos del sitio viven aquí.

export const SITE = {
  name: 'Distrito 25',
  tagline: 'Taquería y cocina mexicana en el Vedado',
  description:
    'Taquería mexicana en el corazón del Vedado, a pocos pasos del Habana Libre. Tacos, burritos, tostones y bebidas frías de 11:00 a medianoche.',
  address: 'Calle 25 entre M y N, Vedado, La Habana, Cuba',
  addressShort: 'Calle 25 e/ M y N, Vedado',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Calle%2025%20entre%20M%20y%20N%2C%20Vedado%2C%20La%20Habana',
  tripadvisorUrl:
    'https://www.tripadvisor.es/Restaurant_Review-g147271-d17192508-Reviews-Distrito_25-Havana_Ciudad_de_la_Habana_Province_Cuba.html',
  email: 'reservas@distrito25.cu',
  hours: [{ days: 'Lunes a domingo', time: '11:00 – 00:00' }],
  hoursShort: 'Todos los días · 11:00 a medianoche',
  currency: 'CUP',
  priceNote: 'Precios en pesos cubanos (CUP). La carta puede variar según la disponibilidad del día.',
}

// ---------------------------------------------------------------------------
// Fotos. Las fotos de platos son recortes con fondo transparente; las fotos de
// ambiente son imágenes completas. Para usar fotografía propia, cambia `src`
// por un archivo de public/ o una URL y actualiza `alt`.

export const PHOTOS = {
  tacos: { src: '/images/photos/tacos.webp', alt: 'Dos tacos de carne con cilantro y cebolla' },
  tostones: { src: '/images/distrito/tostones.jpg', alt: 'Tostones dorados con mojo y limón' },
  croquetas: { src: '/images/distrito/croquetas.jpg', alt: 'Croquetas de jamón doradas con salsa dulce' },
  salchichas: { src: '/images/distrito/salchichas.jpg', alt: 'Salchichas a la parrilla sobre pan con lechuga y mostaza' },
  tacosPollo: { src: '/images/distrito/tacos-pollo.jpg', alt: 'Tacos de pollo con cilantro fresco y salsa verde' },
  cerveza: { src: '/images/distrito/cerveza.jpg', alt: 'Cerveza fría en vaso alto junto a una lata verde' },
  alitas: { src: '/images/photos/wings.webp', alt: 'Alitas de pollo crujientes' },
  wrap: { src: '/images/photos/wrap.webp', alt: 'Burrito cortado por la mitad' },
  pizza: { src: '/images/photos/pizza-board.webp', alt: 'Pizza sobre una tabla de madera' },
  pasta: { src: '/images/photos/pasta.webp', alt: 'Pasta con salsa cremosa' },
  cake: { src: '/images/photos/cake.webp', alt: 'Porción de tarta de chocolate' },
  batido: { src: '/images/distrito/batido.jpg', alt: 'Batido de guayaba en un vaso alto' },
  shake: { src: '/images/photos/shake.webp', alt: 'Batido de fresa con nata' },
  terraza: { src: '/images/distrito/terraza.webp', alt: 'Terraza de Distrito 25 al caer la noche, con mesas de madera, papel picado y una catrina azul' },
  mesa: { src: '/images/distrito/mesa.jpg', alt: 'Mesa con tacos, tostones, guacamole y mojitos' },
} as const

export type PhotoKey = keyof typeof PHOTOS

// ---------------------------------------------------------------------------
// Navegación

export const NAV = [
  { href: '#historia', label: 'Nuestra historia' },
  { href: '#carta', label: 'La carta' },
  { href: '#local', label: 'El local' },
  { href: '#resenas', label: 'Reseñas' },
  { href: '#visita', label: 'Visítanos' },
]

// ---------------------------------------------------------------------------
// Portada

export const HERO = {
  eyebrow: 'Vedado · La Habana',
  titleAccent: 'Sabor mexicano',
  title: 'en el corazón del Vedado',
  body: 'Tacos recién hechos, tostones con mojo y bebidas bien frías en una esquina cálida de la Calle 25. Un pedacito de México a pocos pasos del Habana Libre.',
  primaryCta: 'Ver la carta',
  secondaryCta: 'Cómo llegar',
  quote: 'Un pequeño restaurante mexicano con una presentación y calidez excepcionales.',
  quoteSource: 'Reseña en Tripadvisor, diciembre de 2024',
  note: 'Servicio de mesa · terraza · todos los días',
}

export const FACTS = [
  { icon: 'pin', title: 'Calle 25 e/ M y N', body: 'Vedado, La Habana' },
  { icon: 'clock', title: 'Todos los días', body: '11:00 a medianoche' },
  { icon: 'utensils', title: 'Cocina mexicana', body: 'Tacos, burritos y más' },
  { icon: 'sun', title: 'Terraza', body: 'Mesas dentro y fuera' },
]

// ---------------------------------------------------------------------------
// Historia y valores

export const STORY = {
  eyebrow: 'Nuestra historia',
  title: 'Un rincón de México en la Calle 25',
  lead: 'Distrito 25 nació con una idea sencilla: que en el Vedado se pudiera comer un taco de verdad, sin prisa y sin gastar de más.',
  body: [
    'Estamos en la Calle 25, entre M y N, a pocos pasos del hotel Habana Libre. Un local pequeño con mesas adentro y una terraza que se llena al caer la tarde, cuando el Vedado se pone a caminar.',
    'La cocina mezcla lo mexicano con lo cubano: tortillas de maíz, carne adobada, frijoles negros, plátano verde y guayaba fresca en el batido. Todo se prepara al momento, en la medida de lo posible, y se sirve con salsa de la casa.',
  ],
  values: [
    { title: 'Hecho al momento', body: 'Tortillas, guacamole y salsas se preparan cada día en la cocina.' },
    { title: 'Precio de barrio', body: 'Una carta honesta, pensada para vecinos y viajeros que vuelven.' },
    { title: 'Mesa y terraza', body: 'Espacio para compartir con amigos, en familia o en pareja.' },
  ],
}

// ---------------------------------------------------------------------------
// Carta

export type CategoryId = 'entradas' | 'tacos' | 'burritos' | 'platos' | 'mar' | 'pizza' | 'postres' | 'bebidas'

export interface Category {
  id: CategoryId
  name: string
  blurb: string
}

export const CATEGORIES: Category[] = [
  { id: 'entradas', name: 'Para empezar', blurb: 'Para picar y compartir en la mesa.' },
  { id: 'tacos', name: 'Tacos', blurb: 'Tacos en tortilla de maíz, recién hechos.' },
  { id: 'burritos', name: 'Burritos', blurb: 'Envueltos en tortilla de harina, bien cargados.' },
  { id: 'platos', name: 'Platos fuertes', blurb: 'Para quien viene con hambre de verdad.' },
  { id: 'mar', name: 'Del mar', blurb: 'Pescado y mariscos del día.' },
  { id: 'pizza', name: 'Pizzas', blurb: 'De la casa, para compartir.' },
  { id: 'postres', name: 'Postres', blurb: 'El final dulce de la sobremesa.' },
  { id: 'bebidas', name: 'Bebidas', blurb: 'Frescas, frías y cubanas.' },
]

export type Tag = 'picante' | 'vegetariano' | 'sin gluten' | 'favorito'
export const TAG_LABELS: Record<Tag, string> = {
  picante: 'Picante',
  vegetariano: 'Vegetariano',
  'sin gluten': 'Sin gluten',
  favorito: 'Favorito de la casa',
}

export interface Dish {
  slug: string
  name: string
  category: CategoryId
  /** Ruta de la foto; se comparte con la ficha del mismo plato en /menu. */
  photo: string
  price: number
  description: string
  tags: Tag[]
}

export const MENU: Dish[] = [
  {
    slug: 'toston-relleno-de-pollo',
    name: 'Tostón relleno de pollo',
    category: 'entradas',
    photo: '/images/menu/toston-relleno-de-pollo.jpg',
    price: 1600,
    description: 'Cuatro tostones crujientes rellenos de pollo guisado, con crema y cilantro.',
    tags: [],
  },
  {
    slug: 'chilaquiles-de-pollo',
    name: 'Chilaquiles de pollo',
    category: 'entradas',
    photo: '/images/menu/chilaquiles-de-pollo.jpg',
    price: 2000,
    description: 'Totopos bañados en salsa verde con pollo desmenuzado, crema y queso fresco.',
    tags: ['picante'],
  },
  {
    slug: 'taco-pastor',
    name: 'Taco pastor',
    category: 'tacos',
    photo: '/images/menu/taco-pastor.jpg',
    price: 1490,
    description: 'Cerdo adobado al pastor con piña, cebolla y cilantro sobre tortilla de maíz.',
    tags: ['favorito'],
  },
  {
    slug: 'taco-caribeno',
    name: 'Taco caribeño',
    category: 'tacos',
    photo: '/images/menu/taco-caribeno.jpg',
    price: 1050,
    description: 'El taco de la casa: carne jugosa, vegetales frescos y salsa suave.',
    tags: [],
  },
  {
    slug: 'burrito-de-pollo',
    name: 'Burrito de pollo',
    category: 'burritos',
    photo: '/images/menu/burrito-de-pollo.jpg',
    price: 2550,
    description: 'Tortilla de harina con pollo, arroz, frijoles y queso. Bien cargado.',
    tags: ['favorito'],
  },
  {
    slug: 'burrito-ranchero',
    name: 'Burrito ranchero',
    category: 'burritos',
    photo: '/images/menu/burrito-ranchero.jpg',
    price: 2200,
    description: 'Carne, frijoles y salsa ranchera de la casa, envueltos al momento.',
    tags: ['picante'],
  },
  {
    slug: 'lomo-de-cerdo-encebollado',
    name: 'Lomo de cerdo encebollado',
    category: 'platos',
    photo: '/images/menu/lomo-de-cerdo-encebollado.jpg',
    price: 2900,
    description: 'Lomo de cerdo salteado con cebolla, con arroz blanco y plátano de acompañamiento.',
    tags: [],
  },
  {
    slug: 'ropa-vieja-de-res',
    name: 'Ropa vieja de res',
    category: 'platos',
    photo: '/images/menu/ropa-vieja-de-res.jpg',
    price: 4850,
    description: 'Res deshebrada guisada con tomate y pimientos, con arroz y plátano frito.',
    tags: [],
  },
  {
    slug: 'filete-de-pescado-grille',
    name: 'Filete de pescado grille',
    category: 'mar',
    photo: '/images/menu/filete-de-pescado-grille.jpg',
    price: 3400,
    description: 'Filete de pescado a la plancha con limón, arroz y ensalada.',
    tags: ['sin gluten'],
  },
  {
    slug: 'pizza-distrito',
    name: 'Pizza distrito',
    category: 'pizza',
    photo: '/images/menu/pizza-distrito.jpg',
    price: 4750,
    description: 'La pizza de la casa, con chorizo, jalapeños y mozzarella. Para compartir.',
    tags: ['picante'],
  },
  {
    slug: 'flan-de-la-abuela',
    name: 'Flan de la abuela',
    category: 'postres',
    photo: '/images/menu/flan-de-la-abuela.jpg',
    price: 1000,
    description: 'Flan casero de caramelo, cremoso y bien frío.',
    tags: [],
  },
  {
    slug: 'batido-de-frutas',
    name: 'Batido de frutas',
    category: 'bebidas',
    photo: '/images/menu/batido-de-frutas.jpg',
    price: 1000,
    description: 'Batido espeso de fruta natural, bien frío. El favorito de la casa.',
    tags: ['favorito', 'vegetariano'],
  },
  {
    slug: 'mojito',
    name: 'Mojito',
    category: 'bebidas',
    photo: '/images/menu/mojito.jpg',
    price: 2300,
    description: 'Ron, hierbabuena, limón y soda. El clásico cubano, bien frío.',
    tags: ['vegetariano'],
  },
  {
    slug: 'limonada-natural',
    name: 'Limonada natural',
    category: 'bebidas',
    photo: '/images/menu/limonada-natural.jpg',
    price: 950,
    description: 'Limón recién exprimido con hielo. Sin alcohol.',
    tags: ['vegetariano', 'sin gluten'],
  },
]

export const FAVORITES = ['taco-pastor', 'burrito-de-pollo', 'batido-de-frutas']

export const bySlug = (slug: string) => MENU.find((d) => d.slug === slug)

// ---------------------------------------------------------------------------
// Reseñas (citas de opiniones públicas en Tripadvisor)

export interface Review {
  title: string
  body: string
  name: string
  meta: string
  rating: number
}

export const REVIEWS: Review[] = [
  {
    title: 'Sublime y espectacular',
    body: 'Un pequeño restaurante mexicano con una presentación y calidez excepcionales. Un precio muy razonable y proporcional a la calidad. Merece ser visitado, y repetido.',
    name: 'Pareja viajera',
    meta: 'Diciembre de 2024 · Tripadvisor',
    rating: 5,
  },
  {
    title: 'Distrito 25 acerca a México',
    body: 'Excelentes bebidas, buen trato y alimentos con buena presentación, asequibles a los precios de la zona. Muy atentos y respetuosos.',
    name: 'Yaisel S.',
    meta: 'Agosto de 2024 · Tripadvisor',
    rating: 5,
  },
  {
    title: 'Un lugar fuera de lo común',
    body: 'Un espacio acogedor y con comodidad mexicana. Ricos tacos y burritos para pasarla con amigos. Lo recomiendo al cien por ciento.',
    name: 'Eddy H.',
    meta: 'Agosto de 2024 · Tripadvisor',
    rating: 5,
  },
]

// ---------------------------------------------------------------------------
// El local y la visita

export const LOCAL = {
  eyebrow: 'El local',
  title: 'Mesas adentro, brisa afuera',
  body: 'Un espacio pequeño y cálido, con mesas de madera, paredes de color y música baja. En la terraza se conversa hasta tarde; adentro, el aire acondicionado y la luz amarilla hacen el resto.',
  note: 'Servicio de mesa para comidas y cenas. Capacidad limitada: los fines de semana conviene llegar temprano.',
}

export const VISIT = {
  eyebrow: 'Visítanos',
  title: 'Nos encontrarás en la Calle 25',
  body: 'Estamos entre M y N, en el Vedado, a pocos pasos del Habana Libre. Abrimos todos los días de 11:00 a medianoche.',
  addressLabel: 'Dirección',
  hoursLabel: 'Horario',
  contactLabel: 'Reservas y consultas',
  landmark: 'A 2 minutos a pie del hotel Habana Libre.',
  bookingNote: 'Para grupos de más de seis personas, escríbenos con un día de antelación.',
}

export const FOOTER = {
  blurb: 'Taquería y cocina mexicana en el Vedado. Tacos, burritos y bebidas frías todos los días, de 11:00 a medianoche.',
  columns: [
    { title: 'El restaurante', links: [{ href: '#historia', label: 'Nuestra historia' }, { href: '#local', label: 'El local' }, { href: '#resenas', label: 'Reseñas' }] },
    { title: 'La carta', links: [{ href: '#carta', label: 'Tacos y burritos' }, { href: '#carta', label: 'Platos fuertes' }, { href: '#carta', label: 'Bebidas' }] },
  ],
}
