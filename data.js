const SUNSETS = [
  {
    id: 'santorini',
    name: 'Oia, Santorini',
    country: 'Grecia',
    continent: 'Europa',
    rating: 4.9,
    season: 'Mayo a octubre',
    time: '19:30 – 20:45',
    spot: 'Castillo de Oia',
    description:
      'Las casas blancas y cúpulas azules se tiñen de rosa, naranja y violeta mientras el sol se hunde sobre la caldera volcánica. Es, probablemente, el atardecer más fotografiado del mundo.',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1400&q=80'
  },
  {
    id: 'gran-canyon',
    name: 'Gran Cañón',
    country: 'Estados Unidos',
    continent: 'América',
    rating: 4.8,
    season: 'Todo el año',
    time: '18:00 – 20:30',
    spot: 'Mather Point / Hopi Point',
    description:
      'Las paredes de roca roja se incendian con la última luz, creando un degradado natural que pasa del ámbar al púrpura. La inmensidad del cañón amplifica cada matiz del cielo.',
    image: 'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?auto=format&fit=crop&w=1400&q=80'
  },
  {
    id: 'uluru',
    name: 'Uluru',
    country: 'Australia',
    continent: 'Oceanía',
    rating: 4.9,
    season: 'Mayo a septiembre',
    time: '17:30 – 19:00',
    spot: 'Mirador del Sunset Viewing Area',
    description:
      'El monolito sagrado del pueblo Anangu cambia de ocre a rojo intenso y, finalmente, a un púrpura profundo. Un fenómeno casi místico en mitad del desierto australiano.',
    image: 'https://images.unsplash.com/photo-1529108190281-9a4f620bc2d8?auto=format&fit=crop&w=1400&q=80'
  },
  {
    id: 'masai-mara',
    name: 'Masái Mara',
    country: 'Kenia',
    continent: 'África',
    rating: 4.8,
    season: 'Julio a octubre',
    time: '18:15 – 19:00',
    spot: 'Llanura del río Mara',
    description:
      'La sabana se vuelve dorada bajo un cielo en llamas, con siluetas de acacias y elefantes recortándose contra el sol. Un atardecer ancestral, sin filtros.',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=80'
  },
  {
    id: 'angkor',
    name: 'Angkor Wat',
    country: 'Camboya',
    continent: 'Asia',
    rating: 4.7,
    season: 'Noviembre a febrero',
    time: '17:30 – 18:30',
    spot: 'Phnom Bakheng',
    description:
      'Las torres del templo más grande del mundo se silueta contra un cielo dorado. La selva tropical añade neblina y profundidad a cada tono.',
    image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1400&q=80'
  },
  {
    id: 'machu-picchu',
    name: 'Machu Picchu',
    country: 'Perú',
    continent: 'América',
    rating: 4.8,
    season: 'Mayo a septiembre',
    time: '17:00 – 18:00',
    spot: 'Puerta del Sol (Inti Punku)',
    description:
      'La ciudadela inca se baña en luz dorada mientras las nubes se enredan en los Andes. Un atardecer de altura, literalmente, a 2.430 metros.',
    image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1400&q=80'
  },
  {
    id: 'bagan',
    name: 'Bagan',
    country: 'Myanmar',
    continent: 'Asia',
    rating: 4.7,
    season: 'Noviembre a febrero',
    time: '17:30 – 18:30',
    spot: 'Templo Shwesandaw',
    description:
      'Más de 2.000 pagodas se alzan sobre la llanura mientras los globos aerostáticos cruzan un cielo rojo. Una postal imposible que existe.',
    image: 'https://images.unsplash.com/photo-1527015175922-36a306cf0e20?auto=format&fit=crop&w=1400&q=80'
  },
  {
    id: 'tanah-lot',
    name: 'Tanah Lot',
    country: 'Indonesia',
    continent: 'Asia',
    rating: 4.6,
    season: 'Abril a octubre',
    time: '18:00 – 18:45',
    spot: 'Plataforma del templo',
    description:
      'El templo hindú sobre la roca se recorta contra el océano en llamas, con olas rompiendo a sus pies. Espiritualidad y naturaleza en sincronía.',
    image: 'https://images.unsplash.com/photo-1604999333679-b86d54738315?auto=format&fit=crop&w=1400&q=80'
  },
  {
    id: 'key-west',
    name: 'Key West',
    country: 'Estados Unidos',
    continent: 'América',
    rating: 4.5,
    season: 'Todo el año',
    time: '19:00 – 20:30',
    spot: 'Mallory Square',
    description:
      'Cada noche se celebra un festival improvisado en honor al sol. Música, malabaristas y el horizonte del Caribe pintándose de fuego.',
    image: 'https://images.unsplash.com/photo-1502209524164-acea936639a2?auto=format&fit=crop&w=1400&q=80'
  },
  {
    id: 'cappadocia',
    name: 'Capadocia',
    country: 'Turquía',
    continent: 'Asia',
    rating: 4.8,
    season: 'Abril a octubre',
    time: '19:00 – 20:30',
    spot: 'Valle del Amor',
    description:
      'Las chimeneas de hadas y los globos aerostáticos crean una escena onírica mientras el sol se pone sobre paisajes lunares.',
    image: 'https://images.unsplash.com/photo-1641128324972-af3212f0f6bd?auto=format&fit=crop&w=1400&q=80'
  },
  {
    id: 'mont-saint-michel',
    name: 'Mont Saint-Michel',
    country: 'Francia',
    continent: 'Europa',
    rating: 4.6,
    season: 'Marzo a octubre',
    time: '20:00 – 21:30',
    spot: 'Bahía a marea baja',
    description:
      'La abadía medieval emerge entre la marea como un espejismo, con el cielo normando regalando degradados que duran horas.',
    image: 'https://images.unsplash.com/photo-1591289009723-aef022f3a4b2?auto=format&fit=crop&w=1400&q=80'
  },
  {
    id: 'salar-uyuni',
    name: 'Salar de Uyuni',
    country: 'Bolivia',
    continent: 'América',
    rating: 4.9,
    season: 'Enero a marzo',
    time: '18:30 – 19:30',
    spot: 'Centro del salar inundado',
    description:
      'El salar más grande del mundo se convierte en un espejo perfecto, duplicando cada nube y cada color del cielo. Caminar sobre el atardecer literalmente.',
    image: 'https://images.unsplash.com/photo-1568421326100-8a4ed5e3bdaa?auto=format&fit=crop&w=1400&q=80'
  },
  {
    id: 'lofoten',
    name: 'Islas Lofoten',
    country: 'Noruega',
    continent: 'Europa',
    rating: 4.7,
    season: 'Mayo a julio (sol de medianoche)',
    time: 'Variable',
    spot: 'Reinebringen',
    description:
      'En verano el sol no llega a ponerse, dibujando un atardecer perpetuo sobre los fiordos. Un atardecer que dura horas, casi días.',
    image: 'https://images.unsplash.com/photo-1502202099161-d52d6c799c5b?auto=format&fit=crop&w=1400&q=80'
  },
  {
    id: 'cape-town',
    name: 'Ciudad del Cabo',
    country: 'Sudáfrica',
    continent: 'África',
    rating: 4.7,
    season: 'Noviembre a marzo',
    time: '19:00 – 20:30',
    spot: 'Signal Hill / Camps Bay',
    description:
      'La Montaña de la Mesa se ilumina mientras el Atlántico devuelve un naranja eléctrico. Uno de los pocos lugares donde dos océanos comparten cielo.',
    image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1400&q=80'
  },
  {
    id: 'maldives',
    name: 'Maldivas',
    country: 'Maldivas',
    continent: 'Asia',
    rating: 4.8,
    season: 'Diciembre a abril',
    time: '18:00 – 19:00',
    spot: 'Sandbank o muelle privado',
    description:
      'El océano Índico se convierte en cristal líquido teñido de pastel. Atardeceres tan suaves que parecen pintados al óleo.',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1400&q=80'
  },
  {
    id: 'fiji',
    name: 'Islas Fiyi',
    country: 'Fiyi',
    continent: 'Oceanía',
    rating: 4.6,
    season: 'Mayo a octubre',
    time: '18:00 – 18:45',
    spot: 'Yasawa Islands',
    description:
      'Palmeras inclinadas sobre arena blanca y un Pacífico que arde en tonos de mango y lavanda. El paraíso, sin necesidad de filtros.',
    image: 'https://images.unsplash.com/photo-1589197331516-4d84b72ebde3?auto=format&fit=crop&w=1400&q=80'
  }
];
