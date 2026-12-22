export type Locale = 'es-419' | 'en' | 'fr';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  priceMxn: number;
  note?: string;
}

export interface MenuCategory {
  id: 'desayunos' | 'brasas' | 'cafe' | 'bebidas' | 'cerro';
  label: string;
  subtitle: string;
  items: MenuItem[];
}

export interface FlightPackage {
  id: string;
  index: string;
  title: string;
  duration: string;
  priceMxn: number;
  summary: string;
  includes: string[];
}

export interface RegionalSpot {
  id: string;
  index: string;
  name: string;
  distance: string;
  elevationOrTag: string;
  description: string;
}

export interface VerifiedReview {
  id: string;
  author: string;
  rating: string;
  context: string;
  quote: string;
}

export interface ClientDiagnosisItem {
  index: string;
  title: string;
  detail: string;
}

export interface SiteTranslation {
  localeLabel: string;
  shortLabel: string;
  brandName: string;
  nav: {
    story: string;
    menu: string;
    paragliding: string;
    region: string;
    reviews: string;
    reserveCta: string;
  };
  toolbar: {
    publicView: string;
    ownerBriefView: string;
    languageLabel: string;
    mapsRouteCta: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    facts: Array<{ label: string; value: string }>;
  };
  ownerBrief: {
    kicker: string;
    title: string;
    lead: string;
    opportunitiesTitle: string;
    opportunities: ClientDiagnosisItem[];
    checklistTitle: string;
    checklistLead: string;
    pendingItems: string[];
    distinctionTitle: string;
    distinctionBody: string;
  };
  story: {
    kicker: string;
    title: string;
    lead: string;
    paragraphs: string[];
    amenitiesTitle: string;
    amenities: Array<{ label: string; detail: string }>;
    realPhotosTitle: string;
    realPhotosSubtitle: string;
    realPhotoCaptions: {
      garden: string;
      host: string;
      terrace: string;
      bench: string;
      flowers: string;
    };
  };
  menu: {
    kicker: string;
    title: string;
    lead: string;
    categories: MenuCategory[];
    kitchenNote: string;
    photoDisclaimer: string;
  };
  paragliding: {
    kicker: string;
    title: string;
    lead: string;
    launchSiteLabel: string;
    launchSiteValue: string;
    windowLabel: string;
    windowValue: string;
    experienceLabel: string;
    experienceValue: string;
    packagesTitle: string;
    selectPackageCta: string;
    packages: FlightPackage[];
    safetyNote: string;
  };
  reviews: {
    kicker: string;
    title: string;
    ratingSummary: string;
    lead: string;
    items: VerifiedReview[];
  };
  region: {
    kicker: string;
    title: string;
    lead: string;
    spots: RegionalSpot[];
    routeHighlightTitle: string;
    routeHighlightBody: string;
  };
  gallery: {
    kicker: string;
    title: string;
    lead: string;
    filterAll: string;
    filterReal: string;
    filterCulinary: string;
    realPhotoTag: string;
    culinaryPhotoTag: string;
    editorialPhotoTag: string;
    closeLightbox: string;
  };
  reservation: {
    kicker: string;
    title: string;
    lead: string;
    serviceLabel: string;
    services: {
      table: string;
      paragliding: string;
      combo: string;
      event: string;
    };
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    dateLabel: string;
    timeLabel: string;
    guestsLabel: string;
    packageLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitCta: string;
    validationError: string;
    confirmedTitle: string;
    confirmedSubtitle: string;
    referenceLabel: string;
    copyWhatsapp: string;
    copiedWhatsapp: string;
    newRequest: string;
    hoursTitle: string;
    hoursLines: string[];
    locationTitle: string;
    locationLines: string[];
    coordinatesLabel: string;
    openMapsCta: string;
    accessibilityNote: string;
  };
  footer: {
    tagline: string;
    regionLine: string;
    copyright: string;
  };
}

export const REAL_PLACE_DATA = {
  googleRating: '4.2',
  googleReviewCount: 73,
  postalCode: '94455',
  coordinates: '18.887281, -97.010114',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=18.887281,-97.010114',
} as const;

export const SITE_IMAGES = {
  // Real photographs extracted directly from the user's PDF
  realGarden: './assets/los-anturios/real_jardin.jpg',
  realHost: './assets/los-anturios/real_anfitriona.jpg',
  realTerrace: './assets/los-anturios/real_terraza.jpg',
  realBench: './assets/los-anturios/real_banca_jardin.jpg',
  realFlowers: './assets/los-anturios/real_flores.jpg',
  realPalapaDining: './assets/los-anturios/real_comedor_palapa.jpg',
  realFacade: './assets/los-anturios/real_fachada.jpg',
  realParapenteJuan: './assets/los-anturios/real_parapente_juanitofly.jpg',
  realCumpleCerro: './assets/los-anturios/real_cumple_cerro.jpg',
  // Site-matched dishes & Fortín / Coapichapa / Ixtaczoquitlán views grounded in the real venue photos
  dishChilaquiles:
    '.../src/assets/images/anturios_chilaquiles_real_1797964478507.jpg',
  dishHuevos:
    '.../src/assets/images/anturios_huevos_picaditas_real_1797964483627.jpg',
  dishParrillada:
    '.../src/assets/images/anturios_parrillada_real_1797964483616.jpg',
  dishCafeTorito:
    '.../src/assets/images/anturios_cafe_torito_real_1797964482997.jpg',
  paraglidingCerro:
    '.../src/assets/images/anturios_parapente_cerro_real_1797964484120.jpg',
  regionFortinCoapichapa:
    '.../src/assets/images/anturios_entorno_fortin_coapichapa_1797964483255.jpg',
} as const;

export const DISH_IMAGES: Record<string, string> = {
  'chilaquiles-anturios': SITE_IMAGES.dishChilaquiles,
  'huevos-campestres': SITE_IMAGES.dishHuevos,
  'picaditas-veracruzanas': SITE_IMAGES.dishHuevos,
  'enfrijoladas-cecina': SITE_IMAGES.dishChilaquiles,
  'parrillada-montana': SITE_IMAGES.dishParrillada,
  'carne-asada-fortin': SITE_IMAGES.dishParrillada,
  'trucha-empapelada': SITE_IMAGES.dishHuevos,
  'tlayuda-sierra': SITE_IMAGES.dishParrillada,
  'cafe-olla': SITE_IMAGES.dishCafeTorito,
  'v60-altura': SITE_IMAGES.dishCafeTorito,
  'carajillo-fortin': SITE_IMAGES.dishCafeTorito,
  'pan-dulce': SITE_IMAGES.dishCafeTorito,
  'agua-jamaica-guayaba': SITE_IMAGES.dishCafeTorito,
  'torito-veracruzano': SITE_IMAGES.dishCafeTorito,
  'mezcalina-maracuya': SITE_IMAGES.dishCafeTorito,
  'cerveza-artesanal': SITE_IMAGES.dishParrillada,
  'kit-subida-cerro': SITE_IMAGES.realParapenteJuan,
  'lunch-parapente': SITE_IMAGES.dishChilaquiles,
  'cafe-termo': SITE_IMAGES.dishCafeTorito,
};

export const CATEGORY_FEATURE_IMAGES: Record<
  MenuCategory['id'],
  [string, string]
> = {
  desayunos: [SITE_IMAGES.dishChilaquiles, SITE_IMAGES.dishHuevos],
  brasas: [SITE_IMAGES.dishParrillada, SITE_IMAGES.realGarden],
  cafe: [SITE_IMAGES.dishCafeTorito, SITE_IMAGES.realBench],
  bebidas: [SITE_IMAGES.dishCafeTorito, SITE_IMAGES.realTerrace],
  cerro: [SITE_IMAGES.paraglidingCerro, SITE_IMAGES.realParapenteJuan],
};

export const TRANSLATIONS: Record<Locale, SiteTranslation> = {
  'es-419': {
    localeLabel: 'Español (LatAm)',
    shortLabel: 'ES',
    brandName: 'Los Anturios',
    nav: {
      story: 'El Lugar',
      menu: 'Gastronomía',
      paragliding: 'Parapente',
      region: 'Ixtac y Fortín',
      reviews: 'Reseñas',
      reserveCta: 'Reservar',
    },
    toolbar: {
      publicView: 'Vista del Restaurante',
      ownerBriefView: 'Diagnóstico para el Cliente',
      languageLabel: 'Idioma',
      mapsRouteCta: 'Cómo llegar (Maps)',
    },
    hero: {
      kicker:
        'Fortín, Coapichapa e Ixtaczoquitlán · C.P. 94455, Veracruz',
      headline:
        'Desayunos campestres, jardín real de montaña y entrada al cielo del parapente',
      subheadline:
        'Sobre la carretera federal Fortín–Orizaba antes de Cuauhtlapan, justo en la entrada al camino de 3 km hacia el Cerro de las Antenas. Desayuna en nuestro jardín pet friendly, surte tus víveres para el cerro y vive los vuelos en parapente con el ambiente auténtico de la zona.',
      primaryCta: 'Reservar mesa o vuelo',
      secondaryCta: 'Ver menú y platillos',
      facts: [
        {
          label: 'Entrada al parapente',
          value: 'A 3 km del Cerro de las Antenas',
        },
        {
          label: 'Corredor turístico',
          value: 'Fortín · Coapichapa · Ixtaczoquitlán',
        },
        {
          label: 'Horario verificado',
          value: 'L–V 9:00–18:30 · S–D 9:00–19:00 h',
        },
        {
          label: 'Calificación Google',
          value: '4.2 ★ (73 reseñas) · Pet Friendly',
        },
      ],
    },
    ownerBrief: {
      kicker: 'Diagnóstico Digital · Propuesta Comercial para el Propietario',
      title:
        'Por qué esta página multiplicará los visitantes y ventas de Los Anturios',
      lead:
        'Con base en la auditoría real de Google Maps y reseñas de clientes, Los Anturios ya tiene ubicación privilegiada y calificaciones de 5 estrellas por su trato y cercanía al parapente, pero hoy pierde cientos de clientes digitales por falta de presencia web propia.',
      opportunitiesTitle: 'Hallazgos clave y plan de crecimiento',
      opportunities: [
        {
          index: '01.',
          title: 'De "Tienda de alimentación" a destino campestre + parapente',
          detail:
            'Actualmente Google Maps clasifica a Los Anturios únicamente como tienda de alimentación. Esta página muestra todo lo que los clientes ya aman: desayunos al aire libre, jardín tranquilo pet friendly, víveres para el cerro y punto de encuentro oficial para volar en parapente.',
        },
        {
          index: '02.',
          title: 'Identidad inconfundible frente a homónimos en Fortín',
          detail:
            'Elimina la confusión con "Restaurante Anturios" en el centro de Fortín al destacar claramente su dirección (C.P. 94455, Ixtaczoquitlán, Carretera Fortín–Orizaba antes de Cuauhtlapan, Parada Triángulo Rojo) y coordenadas directas a Maps.',
        },
        {
          index: '03.',
          title: 'Captura de viajeros en paquete con atracciones vecinas',
          detail:
            'Conecta orgánicamente a Los Anturios con quienes visitan el Cerro de las Antenas, Parque Acuático San Pedro (170 reseñas), Cabañas San Miguel, Fortín de las Flores y la ruta hacia Orizaba.',
        },
        {
          index: '04.',
          title: 'Atención multilenguaje y reserva directa sin comisiones',
          detail:
            'Español latinoamericano por defecto más inglés y francés para turistas de vuelo libre y ecoturismo, con generación inmediata de mensajes listos para confirmar mesa o vuelo por WhatsApp.',
        },
      ],
      checklistTitle:
        '4 datos por confirmar con el propietario para lanzar la versión final',
      checklistLead:
        'Estos datos no figuran aún públicamente en línea y se integran en minutos al aprobar la propuesta:',
      pendingItems: [
        'Número oficial de teléfono / WhatsApp para recibir reservas de mesas y vuelos en parapente.',
        'Perfiles oficiales de Instagram, Facebook o TikTok para vincularlos desde el pie de página.',
        'Carta vigente y ajuste final de precios de desayunos, platillos campestres e insumos.',
        'Nombre de dominio oficial deseado (por ejemplo: losanturiosixtac.mx) y actualización de categoría en Google Business Profile.',
      ],
      distinctionTitle: 'Nota de diferenciación verificada',
      distinctionBody:
        'Este proyecto corresponde exclusivamente a Los Anturios en Ixtaczoquitlán (entrada al Cerro de las Antenas, C.P. 94455, 18.887281, -97.010114), distinto al establecimiento homónimo ubicado en Av. 5 del centro de Fortín de las Flores.',
    },
    story: {
      kicker: 'Nuestra Esencia · Ixtaczoquitlán, Veracruz',
      title:
        'Un jardín tranquilo entre montañas para desayunar, abastecerte y disfrutar el vuelo',
      lead:
        'Antes de subir los 3 kilómetros hacia el despegue oficial del Cerro de las Antenas —o al bajar con la emoción del vuelo aún en el aire— Los Anturios te recibe con hospitalidad genuina, sombra de árboles tropicales y sabor casero veracruzano.',
      paragraphs: [
        'Ubicados sobre la carretera federal Fortín–Orizaba antes de Cuauhtlapan, justo en el conocido punto de la parada Triángulo Rojo, somos el refugio preferido tanto de pilotos y viajeros de parapente como de familias que buscan un desayuno relajado al aire libre.',
        'Aquí puedes disfrutar de un jardín lleno de flores, helechos y aire fresco, acompañar a tus seres queridos mientras esperan su turno de vuelo, adquirir agua y provisiones para el cerro y pasar una mañana sin prisa en compañía incluso de tu mascota.',
      ],
      amenitiesTitle: 'Servicios y comodidades verificadas en el lugar',
      amenities: [
        {
          label: 'Jardín Pet Friendly',
          detail:
            'Tus mascotas son bienvenidas en nuestras áreas verdes y terraza al aire libre.',
        },
        {
          label: 'Aceptamos tarjetas de crédito',
          detail:
            'Paga cómodamente tus desayunos, bebidas y provisiones con tarjeta o efectivo.',
        },
        {
          label: 'Insumos para subir al cerro',
          detail:
            'Agua, café para llevar, snacks y víveres prácticos antes de iniciar el ascenso de 3 km.',
        },
        {
          label: 'Baños y zona de espera familiar',
          detail:
            'Espacio cómodo y seguro con sanitarios limpios para esperar vuelos o celebrar cumpleaños.',
        },
      ],
      realPhotosTitle: 'Conoce nuestros espacios reales',
      realPhotosSubtitle:
        'Fotografías auténticas del jardín, flores, anfitriones y terraza de Los Anturios en Ixtaczoquitlán.',
      realPhotoCaptions: {
        garden: 'Jardín sombreado con mesas campestres y vista a la vegetación',
        host: 'Atención cálida y trato familiar que destacan nuestras reseñas',
        terrace: 'Terraza fresca rodeada de helechos para desayunar y descansar',
        bench: 'Rincones botánicos tranquilos para esperar los vuelos en parapente',
        flowers: 'Flora tropical y flores de temporada en los jardines del lugar',
      },
    },
    menu: {
      kicker: 'Cocina Veracruzana & Provisiones de Montaña',
      title: 'Platillos campestres apetecibles hechos al momento',
      lead:
        'Desayunos veracruzanos, parrilladas para compartir después de volar, café de altura de la región y kits prácticos de insumos para subir al Cerro de las Antenas.',
      kitchenNote:
        'Precios sugeridos en pesos mexicanos (MXN) para la propuesta comercial; ajustables a la carta oficial de Los Anturios.',
      photoDisclaimer:
        'Haz clic en cualquier platillo para ampliar su fotografía gastronómica de presentación.',
      categories: [
        {
          id: 'desayunos',
          label: 'Desayunos Campestres',
          subtitle:
            'Ideales antes de despegar o para empezar la mañana en el jardín · Desde las 9:00 h',
          items: [
            {
              id: 'chilaquiles-anturios',
              name: 'Chilaquiles Los Anturios',
              description:
                'Totopos dorados en salsa verde asada o roja de chile seco, tiras de cecina de la sierra o pollo, queso fresco de rancho, crema, aguacate y cebolla morada.',
              priceMxn: 155,
              note: 'Favorito antes de volar',
            },
            {
              id: 'huevos-campestres',
              name: 'Huevos Cazuela del Cafetal',
              description:
                'Huevos de granja al comal en salsa de jitomate tatemado y epazote, frijoles refritos con hoja de aguacate y tortillas de maíz azul hechas a mano.',
              priceMxn: 135,
            },
            {
              id: 'picaditas-veracruzanas',
              name: 'Trío de Picaditas y Gorditas de Maíz Criollo',
              description:
                'Masa recién molida pellizcada al momento con salsa roja, verde y mole veracruzano, coronadas con queso fresco y cilantro.',
              priceMxn: 115,
            },
            {
              id: 'enfrijoladas-cecina',
              name: 'Enfrijoladas Campestres con Longaniza',
              description:
                'Bañadas en frijol negro cremoso con toque de chile seco, queso gratinado y longaniza artesanal de las Altas Montañas.',
              priceMxn: 165,
            },
          ],
        },
        {
          id: 'brasas',
          label: 'Brasas y Comida',
          subtitle:
            'Para celebrar el aterrizaje en familia o pasar la tarde en el jardín',
          items: [
            {
              id: 'parrillada-montana',
              name: 'Parrillada Altas Montañas (Para 2 personas)',
              description:
                'Arrachera marinada, costilla al carbón, chorizo artesanal, queso panela asado, cebollitas cambray, guacamole fresco y salsa de molcajete.',
              priceMxn: 520,
              note: 'Ideal para celebrar después del vuelo',
            },
            {
              id: 'carne-asada-fortin',
              name: 'Carne Asada Campestre con Enmoladas',
              description:
                'Sábana de res a la leña acompañada de dos enmoladas estilo Veracruz, arroz casero y tortillas calientes recién salidas del comal.',
              priceMxn: 235,
            },
            {
              id: 'trucha-empapelada',
              name: 'Trucha de Manantial a la Hoja Santa',
              description:
                'Trucha fresca horneada con mantequilla de ajo, acuyo (hoja santa), pimientos asados y ensalada verde del huerto.',
              priceMxn: 250,
            },
            {
              id: 'tlayuda-sierra',
              name: 'Molcajete Mixto de la Sierra',
              description:
                'Piedra volcánica caliente con bistec, pechuga al grill, nopal asado, queso fundido y salsa martajada de chiltepín.',
              priceMxn: 310,
            },
          ],
        },
        {
          id: 'cafe',
          label: 'Café y Panadería',
          subtitle:
            'Grano arábica de altura cultivado entre Fortín de las Flores e Ixtaczoquitlán',
          items: [
            {
              id: 'cafe-olla',
              name: 'Café de Olla con Piloncillo y Canela',
              description:
                'Infusión lenta en jarro de barro con notas especiadas y aroma a montaña.',
              priceMxn: 55,
              note: 'Clásico de la mañana',
            },
            {
              id: 'v60-altura',
              name: 'Café de Altura (Extracción V60 o Prensa)',
              description:
                'Tueste medio de finca regional con notas a cacao amargo, nuez tostada y cítricos.',
              priceMxn: 72,
            },
            {
              id: 'pan-dulce',
              name: 'Pay de Plátano Macho con Cajeta y Nuez',
              description:
                'Horneado en casa, servido tibio con cajeta brillante y nueces tostadas.',
              priceMxn: 85,
              note: 'Imperdible con café',
            },
            {
              id: 'carajillo-fortin',
              name: 'Carajillo de la Niebla',
              description:
                'Espresso doble de altura agitado en hielo con licor de hierbas y cáscara de naranja.',
              priceMxn: 130,
            },
          ],
        },
        {
          id: 'bebidas',
          label: 'Bebidas y Toritos',
          subtitle:
            'Aguas frescas de fruta natural, toritos veracruzanos y coctelería de terraza',
          items: [
            {
              id: 'torito-veracruzano',
              name: 'Torito Artesanal de Cacahuate o Café',
              description:
                'Receta tradicional veracruzana servida bien fría, cremosa y equilibrada.',
              priceMxn: 90,
              note: 'Tradición de Veracruz',
            },
            {
              id: 'mezcalina-maracuya',
              name: 'Mezcalina de Maracuyá de Fortín',
              description:
                'Mezcal espadín joven, pulpa fresca de maracuyá de la región, limón y escarchado de chile.',
              priceMxn: 140,
            },
            {
              id: 'agua-jamaica-guayaba',
              name: 'Jarra de Agua Fresca del Huerto (1.5 L)',
              description:
                'Maracuyá, jamaica con guayaba rosada o limón con chía y hierbabuena.',
              priceMxn: 115,
            },
            {
              id: 'cerveza-artesanal',
              name: 'Cerveza Artesanal de las Altas Montañas',
              description:
                'Selección regional de Orizaba y Fortín: Porter de café, Pale Ale o Lager.',
              priceMxn: 90,
            },
          ],
        },
        {
          id: 'cerro',
          label: 'Insumos para el Cerro',
          subtitle:
            'Todo lo necesario antes de subir los 3 km hacia el despegue en Cerro de las Antenas',
          items: [
            {
              id: 'kit-subida-cerro',
              name: 'Kit de Ascenso al Cerro de las Antenas',
              description:
                'Agua purificada (1 L), bebida hidratante, frutos secos, barra energética y fruta fresca listos para llevar en mochila.',
              priceMxn: 110,
              note: 'Listo en 2 minutos',
            },
            {
              id: 'lunch-parapente',
              name: 'Box Lunch para Pilotos y Acompañantes',
              description:
                'Chapata o torta campestre recién hecha, fruta picada, agua fresca y galleta artesanal.',
              priceMxn: 145,
            },
            {
              id: 'cafe-termo',
              name: 'Café de Altura o de Olla para Llevar (16 oz)',
              description:
                'Vaso térmico ideal para disfrutar la brisa matutina en el mirador del despegue.',
              priceMxn: 65,
            },
          ],
        },
      ],
    },
    paragliding: {
      kicker: 'Cerro de las Antenas · Cultura de Vuelo Estilo JuanitoFly y Parapentitis',
      title: 'Vuela en parapente sobre Fortín, Coapichapa e Ixtaczoquitlán',
      lead:
        'Estamos justo en el arranque del camino de 3 km hacia el despegue oficial del Cerro de las Antenas, donde operan pilotos reconocidos de la zona como JuanitoFly y la comunidad de Parapentitis. Solicita aquí tu vuelo tándem, espera en nuestro jardín pet friendly y festeja tu aterrizaje con un buen desayuno.',
      launchSiteLabel: 'Punto de encuentro',
      launchSiteValue: 'Los Anturios → 3 km al Cerro de las Antenas',
      windowLabel: 'Horario de vuelo',
      windowValue: '09:30 a 15:30 h · Sujeto a viento y clima',
      experienceLabel: 'Experiencia previa',
      experienceValue: 'No requerida · Pilotos tándem certificados',
      packagesTitle: 'Paquetes de vuelo en parapente y convivencia en el jardín',
      selectPackageCta: 'Solicitar este paquete',
      safetyNote:
        'Vuelos tándem coordinados con pilotos certificados de la región (inspirados en la tradición de vuelo libre de JuanitoFly y Parapentitis en Fortín y Coapichapa). Incluye equipo homologado y verificación de viento.',
      packages: [
        {
          id: 'vuelo-panoramico',
          index: '01.',
          title: 'Vuelo Tándem Panorámico',
          duration: '15 a 25 min sobre el valle',
          priceMxn: 1850,
          summary:
            'Despegue guiado con piloto profesional sobre los valles verdes de Fortín, Ixtaczoquitlán y panorámicas hacia el Pico de Orizaba.',
          includes: [
            'Piloto tándem certificado y equipo completo',
            'Encuentro y espera cómoda en el jardín de Los Anturios',
            'Orientación previa y asistencia en despegue y aterrizaje',
          ],
        },
        {
          id: 'cielo-y-fogon',
          index: '02.',
          title: 'Experiencia Cielo y Jardín',
          duration: 'Vuelo Tándem + Desayuno o Comida',
          priceMxn: 2150,
          summary:
            'El plan favorito de fin de semana: incluye tu vuelo tándem, kit de agua para el cerro y mesa reservada con desayuno veracruzano y café de altura.',
          includes: [
            'Vuelo tándem completo con piloto local',
            'Desayuno o plato fuerte + café de altura o agua fresca',
            'Kit básico de hidratación para subir al cerro',
          ],
        },
        {
          id: 'vuelo-pareja-hd',
          index: '03.',
          title: 'Paquete Cumpleaños o Pareja + Video HD',
          duration: '2 vuelos + brindis en terraza',
          priceMxn: 4100,
          summary:
            'Inspirado en las familias que celebran cumpleaños y fechas especiales aquí: dos vuelos coordinados, video en alta definición y mesa lista para festejar.',
          includes: [
            'Dos vuelos tándem coordinados',
            'Fotos y video HD entregados el mismo día',
            'Dos toritos artesanales o carajillos + mesa para acompañantes',
          ],
        },
      ],
    },
    reviews: {
      kicker: 'Reseñas Verificadas en Google Maps',
      title: 'Lo que cuentan quienes ya visitaron Los Anturios',
      ratingSummary: '4.2 de 5 estrellas · 73 opiniones reales en Google Maps',
      lead:
        'Experiencias auténticas de familias, viajeros y entusiastas del parapente que recomiendan nuestra atención, el jardín pet friendly y la logística de vuelo.',
      items: [
        {
          id: 'rev-victor',
          author: 'Víctor',
          rating: '5.0 ★',
          context: 'Celebración familiar y vuelo en parapente',
          quote:
            'Hoy pasamos un excelente día festejando el cumpleaños de mi hija, el servicio de volar en parapente está excelente, Juan y su equipo son geniales, muy profesionales, 100% recomendables, muchas gracias.',
        },
        {
          id: 'rev-shari',
          author: 'Shari ADN',
          rating: '5.0 ★',
          context: 'Desayuno, insumos y espera de vuelos',
          quote:
            'Un maravilloso lugar para esperar los vuelos en parapente, se puede desayunar, comprar lo necesario para subir el cerro y disfrutar del hermoso jardín y compañía. Excelente servicio, 100% recomendado visitar.',
        },
        {
          id: 'rev-brenda',
          author: 'Brenda Paz García',
          rating: '5.0 ★',
          context: 'Jardín tranquilo · Pet friendly',
          quote:
            'Lugar tranquilo para esperar. ¡Pet friendly! Muy buena atención al cliente.',
        },
        {
          id: 'rev-maximo',
          author: 'Máximo Huerta',
          rating: '5.0 ★',
          context: 'Experiencia en parapente',
          quote: 'Una experiencia fenomenal, lo recomiendo al 100000000.',
        },
      ],
    },
    region: {
      kicker: 'Entorno Real · Fortín, Coapichapa e Ixtaczoquitlán',
      title: 'Un punto clave entre Fortín, Coapichapa, Cuauhtlapan e Ixtaczoquitlán',
      lead:
        'Desde las laderas verdes del Cerro de las Antenas hasta los valles de Coapichapa, Fortín de las Flores e Ixtaczoquitlán, Los Anturios te conecta en minutos con vuelos en parapente, parques acuáticos, cabañas y cafetales.',
      routeHighlightTitle: 'Plan recomendado de día completo en la zona',
      routeHighlightBody:
        '9:00 h Desayuno campestre y café de olla en Los Anturios → 10:30 h Ascenso de 3 km al Cerro de las Antenas para volar en parapente sobre Fortín y Coapichapa → 13:30 h Tarde familiar en Parque Acuático San Pedro o paseo por Coapichapa y Fortín de las Flores → 16:00 h Parrillada en nuestro jardín.',
      spots: [
        {
          id: 'cerro-antenas',
          index: '01.',
          name: 'Cerro de las Antenas y Valle de Coapichapa',
          distance: 'Camino de 3 km desde aquí',
          elevationOrTag: 'Zona oficial de parapente',
          description:
            'El acceso hacia la loma de despegue nace justo frente a Los Anturios, con vistas reales sobre el valle agrícola de Coapichapa, Fortín e Ixtaczoquitlán.',
        },
        {
          id: 'parque-san-pedro',
          index: '02.',
          name: 'Parque Acuático "San Pedro"',
          distance: 'A pocos minutos',
          elevationOrTag: '4.2 ★ (170 reseñas) · Plan familiar',
          description:
            'Toboganes, albercas y áreas verdes muy cerca del restaurante; perfecto para complementar el fin de semana con niños después del desayuno o el vuelo.',
        },
        {
          id: 'cabanas-san-miguel',
          index: '03.',
          name: 'Cabañas San Miguel y Corredor Cuauhtlapan',
          distance: '5 – 10 min en auto',
          elevationOrTag: 'Hospedaje rural y naturaleza',
          description:
            'Opciones de hospedaje campestre rodeadas de vegetación tropical y cercanía a los miradores de Cuauhtlapan y la Barranca de Metlac.',
        },
        {
          id: 'centro-fortin',
          index: '04.',
          name: 'Fortín de las Flores e Ixtaczoquitlán',
          distance: '10 min del centro de Fortín',
          elevationOrTag: 'Flores, cafetales y montañas',
          description:
            'Viveros de anturios, orquídeas y gardenias, fincas cafetaleras y conexión rápida por la carretera federal Fortín–Orizaba (parada Triángulo Rojo).',
        },
      ],
    },
    gallery: {
      kicker: 'Galería Real y Propuesta Gastronómica',
      title: 'Espacios auténticos de Los Anturios y nuestra cocina',
      lead:
        'Explora tanto las fotografías reales tomadas en los jardines y terrazas de Los Anturios como la presentación visual de nuestros platillos y vuelos en parapente.',
      filterAll: 'Todas',
      filterReal: 'Fotos reales del lugar',
      filterCulinary: 'Platillos y experiencias',
      realPhotoTag: 'Foto real del lugar',
      culinaryPhotoTag: 'Propuesta gastronómica',
      editorialPhotoTag: 'Experiencia regional',
      closeLightbox: 'Cerrar vista',
    },
    reservation: {
      kicker: 'Reservaciones, Vuelos y Ubicación Exacta',
      title: 'Agenda tu visita, desayuno en jardín o vuelo en parapente',
      lead:
        'Genera tu folio de solicitud en segundos para mesa campestre, vuelo tándem en parapente, paquete combinado o celebración familiar.',
      serviceLabel: '¿Qué deseas agendar?',
      services: {
        table: 'Mesa en Jardín',
        paragliding: 'Vuelo Parapente',
        combo: 'Vuelo + Comida',
        event: 'Cumpleaños / Evento',
      },
      nameLabel: 'Nombre completo',
      namePlaceholder: 'Ej. Mariana Hernández',
      phoneLabel: 'Teléfono / WhatsApp',
      phonePlaceholder: 'Ej. 271 123 4567',
      emailLabel: 'Correo electrónico',
      emailPlaceholder: 'correo@ejemplo.com',
      dateLabel: 'Fecha deseada',
      timeLabel: 'Horario preferido',
      guestsLabel: 'Personas',
      packageLabel: 'Paquete de parapente (opcional)',
      notesLabel: 'Comentarios o requerimientos especiales',
      notesPlaceholder:
        '¿Vienes con mascota? ¿Celebran cumpleaños? Peso aproximado si vuelas en parapente…',
      submitCta: 'Generar solicitud de reserva',
      validationError:
        'Por favor completa tu nombre, fecha y un teléfono o correo electrónico válido.',
      confirmedTitle: 'Solicitud lista para confirmar',
      confirmedSubtitle:
        'Hemos preparado tu folio con todos los detalles. Copia el mensaje para enviarlo directo por WhatsApp.',
      referenceLabel: 'Folio de solicitud',
      copyWhatsapp: 'Copiar mensaje para WhatsApp',
      copiedWhatsapp: 'Mensaje copiado al portapapeles',
      newRequest: 'Crear otra solicitud',
      hoursTitle: 'Horarios verificados',
      hoursLines: [
        'Lunes a Viernes: 09:00 – 18:30 h',
        'Sábados y Domingos: 09:00 – 19:00 h',
        'Vuelos en parapente: 09:30 – 15:30 h (según clima)',
      ],
      locationTitle: 'Cómo llegar a Los Anturios',
      locationLines: [
        'Carretera Federal Fortín–Orizaba, antes de Cuauhtlapan, C.P. 94455, Ixtaczoquitlán, Ver.',
        'Referencia: Parada de autobuses Triángulo Rojo, a 10 min del centro de Fortín.',
        'Justo en la entrada al camino de 3 km hacia el despegue Cerro de las Antenas.',
        'Aceptamos tarjetas de crédito · Pet Friendly · Sanitarios disponibles.',
      ],
      coordinatesLabel: 'Coordenadas GPS verificadas',
      openMapsCta: 'Abrir ruta en Google Maps',
      accessibilityNote:
        'Nota campestre: por su entorno rural de montaña, actualmente no cuenta con estacionamiento adaptado para silla de ruedas.',
    },
    footer: {
      tagline:
        'Desayunos campestres, insumos para montaña, jardín pet friendly y punto de encuentro oficial para vuelos en parapente en el Cerro de las Antenas.',
      regionLine:
        'C.P. 94455 · Carretera Fortín–Orizaba · Ixtaczoquitlán, Veracruz, México',
      copyright: 'Los Anturios · Ixtaczoquitlán & Fortín de las Flores',
    },
  },

  en: {
    localeLabel: 'English',
    shortLabel: 'EN',
    brandName: 'Los Anturios',
    nav: {
      story: 'The Venue',
      menu: 'Dining',
      paragliding: 'Paragliding',
      region: 'Ixtac & Fortín',
      reviews: 'Reviews',
      reserveCta: 'Reserve',
    },
    toolbar: {
      publicView: 'Restaurant View',
      ownerBriefView: 'Owner Pitch Brief',
      languageLabel: 'Language',
      mapsRouteCta: 'Directions (Maps)',
    },
    hero: {
      kicker:
        'Fortín, Coapichapa & Ixtaczoquitlán · C.P. 94455, Veracruz',
      headline:
        'Countryside breakfasts, real mountain gardens, and the gateway to paragliding skies',
      subheadline:
        'Located on the Fortín–Orizaba federal highway before Cuauhtlapan, right at the entrance to the 3 km road up to Cerro de las Antenas. Enjoy breakfast in our pet-friendly garden, pick up mountain supplies, and experience tandem paragliding in the authentic spirit of Fortín and Coapichapa.',
      primaryCta: 'Book a table or flight',
      secondaryCta: 'Explore menu & dishes',
      facts: [
        {
          label: 'Paragliding gateway',
          value: '3 km to Cerro de las Antenas',
        },
        {
          label: 'Scenic corridor',
          value: 'Fortín · Coapichapa · Ixtaczoquitlán',
        },
        {
          label: 'Verified hours',
          value: 'Mon–Fri 9:00–18:30 · Sat–Sun 9:00–19:00',
        },
        {
          label: 'Google Rating',
          value: '4.2 ★ (73 reviews) · Pet Friendly',
        },
      ],
    },
    ownerBrief: {
      kicker: 'Digital Audit · Commercial Pitch for the Business Owner',
      title:
        'How this website turns Los Anturios into a top highland dining & flight stop',
      lead:
        'Based on verified Google Maps records and 73 customer reviews, Los Anturios already earns 5-star praise for hospitality, pet-friendly gardens, and paragliding coordination—but currently misses digital visitors due to having no official website.',
      opportunitiesTitle: 'Key findings & growth levers',
      opportunities: [
        {
          index: '01.',
          title: 'Elevate from "Grocery Store" to Country Dining + Paragliding Hub',
          detail:
            'Google Maps currently lists Los Anturios only as a food store. This website highlights everything guests already rave about: garden breakfasts, trail supplies, pet-friendly space, and tandem flight coordination.',
        },
        {
          index: '02.',
          title: 'Clear brand distinction from downtown Fortín',
          detail:
            'Eliminates confusion with the separate "Restaurante Anturios" in downtown Fortín by spotlighting the exact Ixtaczoquitlán highway landmark (Triángulo Rojo stop, C.P. 94455) and one-click GPS directions.',
        },
        {
          index: '03.',
          title: 'Capture traffic from neighboring family attractions',
          detail:
            'Pairs Los Anturios naturally with Cerro de las Antenas pilots, Parque Acuático San Pedro (170 reviews), Cabañas San Miguel, and the Fortín–Orizaba scenic corridor.',
        },
        {
          index: '04.',
          title: 'Multilingual welcome & direct WhatsApp requests',
          detail:
            'Latin American Spanish default plus instant English and French welcomes international free-flight and ecotourism visitors with zero-commission reservation requests.',
        },
      ],
      checklistTitle: '4 details to confirm with the owner before final launch',
      checklistLead:
        'These items are not yet published online and can be plugged in immediately once confirmed:',
      pendingItems: [
        'Official phone / WhatsApp number for direct table and paragliding confirmations.',
        'Official Instagram, Facebook, or TikTok handles to link from the footer.',
        'Confirmed daily menu items and final MXN pricing for breakfasts and trail provisions.',
        'Preferred custom domain name and Google Business Profile category update.',
      ],
      distinctionTitle: 'Verified listing note',
      distinctionBody:
        'This proposal is crafted exclusively for Los Anturios in Ixtaczoquitlán (Cerro de las Antenas entrance, C.P. 94455, 18.887281, -97.010114)—distinct from the downtown Fortín diner on Av. 5.',
    },
    story: {
      kicker: 'Our Story · Ixtaczoquitlán, Veracruz',
      title:
        'A peaceful mountain garden to breakfast, gear up, and celebrate flight',
      lead:
        'Before ascending the 3-kilometer mountain road to Cerro de las Antenas—or right after landing—Los Anturios welcomes you with warm family hospitality, shaded botanical gardens, and authentic Veracruz home cooking.',
      paragraphs: [
        'Right on the Fortín–Orizaba federal highway just before Cuauhtlapan at the well-known Triángulo Rojo bus stop, we are the natural meeting spot for tandem paragliders, accompanying families, and weekend travelers.',
        'Relax among tropical plants and ferns, pick up water and trail snacks before heading up the ridge, and enjoy unhurried meals—with your four-legged companions welcome right beside you.',
      ],
      amenitiesTitle: 'Verified on-site amenities',
      amenities: [
        {
          label: 'Pet-Friendly Garden',
          detail:
            'Bring your dogs along to enjoy our shaded outdoor gardens and relaxed terrace.',
        },
        {
          label: 'Credit Cards Accepted',
          detail:
            'Pay effortlessly by credit card or cash for meals, coffee, and mountain supplies.',
        },
        {
          label: 'Mountain Trail Supplies',
          detail:
            'Grab bottled water, to-go highland coffee, and snacks before the 3 km ridge climb.',
        },
        {
          label: 'Restrooms & Family Waiting Area',
          detail:
            'Clean restrooms and a calm garden setting while waiting for flights or hosting birthdays.',
        },
      ],
      realPhotosTitle: 'Inside Los Anturios (Real Venue Photography)',
      realPhotosSubtitle:
        'Authentic photos of our shaded gardens, botanical corners, hosts, and outdoor terrace in Ixtaczoquitlán.',
      realPhotoCaptions: {
        garden: 'Shaded green garden with outdoor tables and mountain foliage',
        host: 'Warm, personal family hospitality praised across guest reviews',
        terrace: 'Breezy fern-lined terrace for slow breakfasts and conversation',
        bench: 'Quiet botanical corners to wait comfortably for paragliding flights',
        flowers: 'Vibrant tropical blooms thriving across the garden',
      },
    },
    menu: {
      kicker: 'Veracruz Kitchen & Mountain Provisions',
      title: 'Appetizing country dishes cooked fresh to order',
      lead:
        'Hearty Veracruz breakfasts, post-flight mixed grills, Fortín highland coffee, and convenient grab-and-go trail packs for Cerro de las Antenas.',
      kitchenNote:
        'Suggested pricing in Mexican Pesos (MXN) for the client proposal; easily customized to the venue’s official menu.',
      photoDisclaimer:
        'Click any dish photo to inspect it full-screen.',
      categories: [
        {
          id: 'desayunos',
          label: 'Country Breakfasts',
          subtitle: 'Served fresh in the garden · Starting at 9:00 AM',
          items: [
            {
              id: 'chilaquiles-anturios',
              name: 'Los Anturios Chilaquiles',
              description:
                'Crisp corn tortillas simmered in roasted green or red salsa, highland cecina steak or shredded chicken, queso fresco, crema, avocado, and pickled red onion.',
              priceMxn: 155,
              note: 'Pre-flight favorite',
            },
            {
              id: 'huevos-campestres',
              name: 'Coffee-Estate Skillet Eggs',
              description:
                'Farm eggs cooked over charred tomato and epazote salsa with avocado-leaf refried beans and handmade blue corn tortillas.',
              priceMxn: 135,
            },
            {
              id: 'picaditas-veracruzanas',
              name: 'Heirloom Corn Picaditas Trio',
              description:
                'Freshly pressed corn masa topped with red salsa, green salsa, and regional Veracruz mole with crumbled queso fresco.',
              priceMxn: 115,
            },
            {
              id: 'enfrijoladas-cecina',
              name: 'Country Enfrijoladas with Smoked Longaniza',
              description:
                'Velvety spiced black bean sauce, melted cheese, and artisanal smoked mountain sausage.',
              priceMxn: 165,
            },
          ],
        },
        {
          id: 'brasas',
          label: 'Grill & Mains',
          subtitle: 'Ideal for post-flight celebrations and family afternoons',
          items: [
            {
              id: 'parrillada-montana',
              name: 'Altas Montañas Mixed Grill (For 2)',
              description:
                'Marinated skirt steak, charcoal-grilled ribs, house chorizo, seared panela cheese, charred scallions, guacamole, and molcajete salsa.',
              priceMxn: 520,
              note: 'Best shared after landing',
            },
            {
              id: 'carne-asada-fortin',
              name: 'Wood-Fired Carne Asada with Enmoladas',
              description:
                'Grilled beef paired with two classic Veracruz mole enchiladas, home-style rice, and warm corn tortillas.',
              priceMxn: 235,
            },
            {
              id: 'trucha-empapelada',
              name: 'Spring-Water Trout in Hoja Santa',
              description:
                'Fresh mountain trout baked with garlic herb butter, fragrant hoja santa leaf, blistered peppers, and garden greens.',
              priceMxn: 250,
            },
            {
              id: 'tlayuda-sierra',
              name: 'Volcanic Stone Molcajete de la Sierra',
              description:
                'Sizzling basalt bowl with grilled steak, chicken, roasted cactus, melted cheese, and crushed chiltepín salsa.',
              priceMxn: 310,
            },
          ],
        },
        {
          id: 'cafe',
          label: 'Coffee & Bakery',
          subtitle: 'High-altitude Arabica harvested in Fortín & Ixtaczoquitlán',
          items: [
            {
              id: 'cafe-olla',
              name: 'Traditional Café de Olla',
              description:
                'Slow-steeped in clay pots with piloncillo cane sugar and whole cinnamon.',
              priceMxn: 55,
              note: 'Morning classic',
            },
            {
              id: 'v60-altura',
              name: 'Highland Pour-Over (V60 or French Press)',
              description:
                'Medium-roast local estate coffee with dark cocoa, toasted hazelnut, and sweet citrus notes.',
              priceMxn: 72,
            },
            {
              id: 'pan-dulce',
              name: 'Roasted Plantain Tart with Cajeta & Pecans',
              description:
                'House-baked and served warm with glossy goat-milk caramel and toasted pecans.',
              priceMxn: 85,
              note: 'Pairs with coffee',
            },
            {
              id: 'carajillo-fortin',
              name: 'Cloud-Forest Carajillo',
              description:
                'Double highland espresso shaken over ice with herbal liqueur and fresh orange peel.',
              priceMxn: 130,
            },
          ],
        },
        {
          id: 'bebidas',
          label: 'Drinks & Toritos',
          subtitle: 'Orchard fruit waters, Veracruz toritos, and terrace cocktails',
          items: [
            {
              id: 'torito-veracruzano',
              name: 'Artisanal Veracruz Torito (Peanut or Coffee)',
              description:
                'Beloved regional cream spirit served ice-cold, rich, and balanced.',
              priceMxn: 90,
              note: 'Veracruz classic',
            },
            {
              id: 'mezcalina-maracuya',
              name: 'Fortín Passionfruit Mezcalina',
              description:
                'Young espadín mezcal shaken with fresh local passionfruit pulp, lime, and chili-salt rim.',
              priceMxn: 140,
            },
            {
              id: 'agua-jamaica-guayaba',
              name: 'Orchard Agua Fresca Pitcher (1.5 L)',
              description:
                'Choose local passionfruit, hibiscus-pink guava, or lime with chia and mint.',
              priceMxn: 115,
            },
            {
              id: 'cerveza-artesanal',
              name: 'Altas Montañas Craft Beer Selection',
              description:
                'Local pours from Orizaba and Fortín: Coffee Porter, Pale Ale, or crisp Lager.',
              priceMxn: 90,
            },
          ],
        },
        {
          id: 'cerro',
          label: 'Ridge & Flight Supplies',
          subtitle: 'Everything you need before climbing 3 km to Cerro de las Antenas',
          items: [
            {
              id: 'kit-subida-cerro',
              name: 'Cerro de las Antenas Ascent Pack',
              description:
                '1 L purified water, electrolyte drink, trail nut mix, energy bar, and fresh fruit packed for your backpack.',
              priceMxn: 110,
              note: 'Ready in 2 minutes',
            },
            {
              id: 'lunch-parapente',
              name: 'Pilot & Guest Trail Box Lunch',
              description:
                'Freshly made country sandwich, sliced seasonal fruit, chilled agua fresca, and house cookie.',
              priceMxn: 145,
            },
            {
              id: 'cafe-termo',
              name: 'Highland Coffee To-Go (16 oz)',
              description:
                'Insulated cup perfect for cool morning air at the launch overlook.',
              priceMxn: 65,
            },
          ],
        },
      ],
    },
    paragliding: {
      kicker: 'Cerro de las Antenas · JuanitoFly & Parapentitis Flight Culture',
      title: 'Paraglide over Fortín, Coapichapa, and Ixtaczoquitlán',
      lead:
        'We sit right at the start of the 3 km road to the official Cerro de las Antenas launch, home to renowned local pilots like JuanitoFly and the Parapentitis community. Request your tandem flight here, relax in our pet-friendly garden, and celebrate landing with breakfast.',
      launchSiteLabel: 'Meeting base',
      launchSiteValue: 'Los Anturios → 3 km to Cerro de las Antenas',
      windowLabel: 'Flight window',
      windowValue: '9:30 AM – 3:30 PM · Weather permitting',
      experienceLabel: 'Experience needed',
      experienceValue: 'None · Certified tandem instructors',
      packagesTitle: 'Tandem paragliding & garden hospitality packages',
      selectPackageCta: 'Request this package',
      safetyNote:
        'Tandem flights coordinated with certified regional pilots (in the free-flight tradition of JuanitoFly and Parapentitis across Fortín and Coapichapa). Includes certified gear and wind checks.',
      packages: [
        {
          id: 'vuelo-panoramico',
          index: '01.',
          title: 'Panoramic Tandem Flight',
          duration: '15–25 min airborne',
          priceMxn: 1850,
          summary:
            'Guided tandem flight over emerald coffee hills of Fortín and Ixtaczoquitlán with views toward Pico de Orizaba on clear mornings.',
          includes: [
            'Certified tandem pilot and full safety gear',
            'Comfortable meeting & waiting garden at Los Anturios',
            'Pre-flight briefing and assisted landing',
          ],
        },
        {
          id: 'cielo-y-fogon',
          index: '02.',
          title: 'Sky & Garden Experience',
          duration: 'Tandem Flight + Country Meal',
          priceMxn: 2150,
          summary:
            'Our signature weekend outing: tandem flight, ridge hydration pack, and reserved garden table with full Veracruz breakfast and highland coffee.',
          includes: [
            'Complete tandem flight with local certified pilot',
            'Country breakfast or main + highland coffee or fresh juice',
            'Basic hydration pack for the ascent',
          ],
        },
        {
          id: 'vuelo-pareja-hd',
          index: '03.',
          title: 'Birthday or Couples Pack + HD Video',
          duration: '2 flights + terrace toast',
          priceMxn: 4100,
          summary:
            'Inspired by the families celebrating birthdays here: two coordinated tandem flights, same-day HD video, and a celebratory terrace table.',
          includes: [
            'Two coordinated tandem flights',
            'High-definition photos and video delivered same day',
            'Two artisanal toritos or carajillos + reserved family table',
          ],
        },
      ],
    },
    reviews: {
      kicker: 'Verified Google Maps Reviews',
      title: 'What visitors say about Los Anturios',
      ratingSummary: '4.2 out of 5 stars · 73 real reviews on Google Maps',
      lead:
        'Authentic testimonials from families, travelers, and paragliders highlighting our friendly service, pet-friendly garden, and flight logistics.',
      items: [
        {
          id: 'rev-victor',
          author: 'Víctor',
          rating: '5.0 ★',
          context: 'Family birthday & paragliding',
          quote:
            'We had an incredible day celebrating my daughter’s birthday—the paragliding service is excellent, Juan and his team are wonderful and very professional, 100% recommended.',
        },
        {
          id: 'rev-shari',
          author: 'Shari ADN',
          rating: '5.0 ★',
          context: 'Breakfast, supplies & flight waiting area',
          quote:
            'A wonderful place to wait for paragliding flights—you can have breakfast, buy everything needed to head up the hill, and enjoy the beautiful garden and company. 100% recommended.',
        },
        {
          id: 'rev-brenda',
          author: 'Brenda Paz García',
          rating: '5.0 ★',
          context: 'Quiet garden · Pet friendly',
          quote:
            'Peaceful place to wait. Pet friendly! Truly great customer service.',
        },
        {
          id: 'rev-maximo',
          author: 'Máximo Huerta',
          rating: '5.0 ★',
          context: 'Paragliding experience',
          quote: 'A phenomenal experience—I recommend it 100000000%.',
        },
      ],
    },
    region: {
      kicker: 'Real Surroundings · Fortín, Coapichapa & Ixtaczoquitlán',
      title: 'A key stop between Fortín, Coapichapa, Cuauhtlapan & Ixtaczoquitlán',
      lead:
        'From the green slopes of Cerro de las Antenas to the valleys of Coapichapa, Fortín de las Flores, and Ixtaczoquitlán, Los Anturios connects you in minutes with paragliding, water parks, cabins, and coffee estates.',
      routeHighlightTitle: 'Recommended full-day local itinerary',
      routeHighlightBody:
        '9:00 AM Country breakfast & café de olla at Los Anturios → 10:30 AM 3 km ascent to Cerro de las Antenas to paraglide over Fortín & Coapichapa → 1:30 PM Family fun at Parque Acuático San Pedro or a stroll through Coapichapa & Fortín de las Flores → 4:00 PM Grilled feast in our garden.',
      spots: [
        {
          id: 'cerro-antenas',
          index: '01.',
          name: 'Cerro de las Antenas & Coapichapa Valley',
          distance: '3 km road from our door',
          elevationOrTag: 'Official paragliding zone',
          description:
            'The access road up to the grassy launch ridge begins right across from Los Anturios, overlooking the agricultural valley of Coapichapa, Fortín, and Ixtaczoquitlán.',
        },
        {
          id: 'parque-san-pedro',
          index: '02.',
          name: 'Parque Acuático "San Pedro"',
          distance: 'Minutes away',
          elevationOrTag: '4.2 ★ (170 reviews) · Family fun',
          description:
            'Water slides, pools, and lush grounds nearby—ideal for pairing a family afternoon with your morning breakfast or flight.',
        },
        {
          id: 'cabanas-san-miguel',
          index: '03.',
          name: 'Cabañas San Miguel & Barranca de Metlac',
          distance: '5–10 min drive',
          elevationOrTag: 'Mountain cabins & canyon',
          description:
            'Cozy countryside cabin stays near the dramatic Metlac gorge and historic bridge connecting Fortín and Ixtaczoquitlán.',
        },
        {
          id: 'centro-fortin',
          index: '04.',
          name: 'Fortín de las Flores & Orizaba Corridor',
          distance: '10 min to downtown Fortín',
          elevationOrTag: 'Flowers, coffee & Magic Town',
          description:
            'Vibrant anthurium and orchid nurseries, highland coffee estates, and smooth federal-highway access toward Orizaba Magic Town.',
        },
      ],
    },
    gallery: {
      kicker: 'Real Venue & Culinary Gallery',
      title: 'Authentic spaces at Los Anturios and our kitchen',
      lead:
        'Browse real photographs from Los Anturios’ gardens and terrace alongside our culinary showcase and highland paragliding views.',
      filterAll: 'All',
      filterReal: 'Real venue photos',
      filterCulinary: 'Dishes & experiences',
      realPhotoTag: 'Real venue photo',
      culinaryPhotoTag: 'Culinary showcase',
      editorialPhotoTag: 'Regional experience',
      closeLightbox: 'Close preview',
    },
    reservation: {
      kicker: 'Reservations, Flights & Exact Location',
      title: 'Plan your garden breakfast, tandem flight, or celebration',
      lead:
        'Generate your reservation reference in seconds for a garden table, tandem paragliding flight, combo package, or family birthday.',
      serviceLabel: 'What would you like to book?',
      services: {
        table: 'Garden Table',
        paragliding: 'Paragliding Flight',
        combo: 'Flight + Meal',
        event: 'Birthday / Event',
      },
      nameLabel: 'Full name',
      namePlaceholder: 'e.g. Elena Martínez',
      phoneLabel: 'Phone / WhatsApp',
      phonePlaceholder: 'e.g. +52 271 123 4567',
      emailLabel: 'Email address',
      emailPlaceholder: 'you@example.com',
      dateLabel: 'Preferred date',
      timeLabel: 'Preferred time',
      guestsLabel: 'Guests',
      packageLabel: 'Paragliding package (optional)',
      notesLabel: 'Notes or special requests',
      notesPlaceholder:
        'Bringing a pet? Birthday celebration? Approximate weight for tandem flight…',
      submitCta: 'Generate booking request',
      validationError:
        'Please enter your name, preferred date, and a valid phone number or email address.',
      confirmedTitle: 'Booking request ready',
      confirmedSubtitle:
        'Your summary is ready. Copy the formatted message below to confirm via WhatsApp.',
      referenceLabel: 'Request reference',
      copyWhatsapp: 'Copy WhatsApp message',
      copiedWhatsapp: 'Message copied to clipboard',
      newRequest: 'Create another request',
      hoursTitle: 'Verified hours',
      hoursLines: [
        'Monday – Friday: 9:00 AM – 6:30 PM',
        'Saturday & Sunday: 9:00 AM – 7:00 PM',
        'Paragliding flights: 9:30 AM – 3:30 PM (weather permitting)',
      ],
      locationTitle: 'How to reach Los Anturios',
      locationLines: [
        'Fortín–Orizaba Federal Highway, before Cuauhtlapan, C.P. 94455, Ixtaczoquitlán, Ver.',
        'Landmark: Triángulo Rojo bus stop, ~10 min from downtown Fortín.',
        'Right at the 3 km access road up to Cerro de las Antenas launch site.',
        'Credit cards accepted · Pet Friendly · Restrooms on site.',
      ],
      coordinatesLabel: 'Verified GPS coordinates',
      openMapsCta: 'Open route in Google Maps',
      accessibilityNote:
        'Countryside note: due to the rural mountain terrain, wheelchair-accessible parking is not currently available.',
    },
    footer: {
      tagline:
        'Countryside breakfasts, mountain trail supplies, pet-friendly gardens, and the gateway to Cerro de las Antenas paragliding.',
      regionLine:
        'C.P. 94455 · Fortín–Orizaba Highway · Ixtaczoquitlán, Veracruz, Mexico',
      copyright: 'Los Anturios · Ixtaczoquitlán & Fortín de las Flores',
    },
  },

  fr: {
    localeLabel: 'Français',
    shortLabel: 'FR',
    brandName: 'Los Anturios',
    nav: {
      story: 'Le Lieu',
      menu: 'Cuisine',
      paragliding: 'Parapente',
      region: 'Ixtac & Fortín',
      reviews: 'Avis',
      reserveCta: 'Réserver',
    },
    toolbar: {
      publicView: 'Vue Restaurant',
      ownerBriefView: 'Diagnostic Client',
      languageLabel: 'Langue',
      mapsRouteCta: 'Itinéraire (Maps)',
    },
    hero: {
      kicker:
        'Fortín, Coapichapa & Ixtaczoquitlán · C.P. 94455, Veracruz',
      headline:
        'Petits-déjeuners champêtres, jardin réel de montagne et porte du parapente',
      subheadline:
        'Sur la route fédérale Fortín–Orizaba avant Cuauhtlapan, juste à l’entrée de la piste de 3 km vers le Cerro de las Antenas. Déjeunez dans notre jardin pet friendly, faites le plein pour la montée et vivez le parapente dans l’ambiance authentique de Fortín et Coapichapa.',
      primaryCta: 'Réserver table ou vol',
      secondaryCta: 'Voir la carte et les plats',
      facts: [
        {
          label: 'Accès parapente',
          value: 'À 3 km du Cerro de las Antenas',
        },
        {
          label: 'Corridor touristique',
          value: 'Fortín · Coapichapa · Ixtaczoquitlán',
        },
        {
          label: 'Horaires vérifiés',
          value: 'Lun–Ven 9h–18h30 · Sam–Dim 9h–19h',
        },
        {
          label: 'Note Google',
          value: '4,2 ★ (73 avis) · Pet Friendly',
        },
      ],
    },
    ownerBrief: {
      kicker: 'Audit Digital · Proposition Commerciale pour le Propriétaire',
      title:
        'Comment ce site aide Los Anturios à attirer beaucoup plus de clients',
      lead:
        'D’après les données vérifiées de Google Maps (4,2 ★, 73 avis), Los Anturios séduit déjà par son accueil, son jardin pet friendly et l’organisation des vols, mais manque encore d’une vitrine web dédiée.',
      opportunitiesTitle: 'Constats clés et leviers de croissance',
      opportunities: [
        {
          index: '01.',
          title: 'Passer d’« Épicerie » à destination champêtre & parapente',
          detail:
            'Google Maps référence actuellement l’établissement comme simple magasin d’alimentation. Ce site valorise les petits-déjeuners, le jardin, les provisions de montagne et les vols biplace.',
        },
        {
          index: '02.',
          title: 'Se distinguer clairement de l’homonyme du centre de Fortín',
          detail:
            'Évite toute confusion avec « Restaurante Anturios » (centre de Fortín) grâce à l’adresse précise (C.P. 94455, Ixtaczoquitlán, arrêt Triángulo Rojo) et aux coordonnées GPS directes.',
        },
        {
          index: '03.',
          title: 'Capter le flux des sites touristiques voisins',
          detail:
            'Relie naturellement Los Anturios au Cerro de las Antenas, au Parque Acuático San Pedro (170 avis), aux Cabañas San Miguel et à la route Fortín–Orizaba.',
        },
        {
          index: '04.',
          title: 'Accueil multilingue et demandes directes WhatsApp',
          detail:
            'Espagnol latino-américain par défaut + anglais et français pour accueillir les amateurs de vol libre et d’écotourisme sans commission.',
        },
      ],
      checklistTitle: '4 informations à confirmer avec le propriétaire',
      checklistLead:
        'Ces éléments ne sont pas encore publics en ligne et s’ajoutent immédiatement lors de la mise en ligne :',
      pendingItems: [
        'Numéro de téléphone / WhatsApp officiel pour les réservations de tables et de vols.',
        'Réseaux sociaux officiels (Instagram, Facebook) à relier au site.',
        'Carte définitive et tarifs confirmés des plats et provisions.',
        'Nom de domaine souhaité et mise à jour de la catégorie Google Business Profile.',
      ],
      distinctionTitle: 'Note de distinction vérifiée',
      distinctionBody:
        'Ce site est dédié exclusivement à Los Anturios d’Ixtaczoquitlán (entrée du Cerro de las Antenas, C.P. 94455, 18.887281, -97.010114), distinct de l’établissement du centre de Fortín.',
    },
    story: {
      kicker: 'Notre Esprit · Ixtaczoquitlán, Veracruz',
      title:
        'Un jardin paisible en montagne pour déjeuner, se ravitailler et célébrer le vol',
      lead:
        'Avant d’emprunter les 3 kilomètres menant au décollage officiel du Cerro de las Antenas — ou juste après l’atterrissage — Los Anturios vous accueille dans une atmosphère familiale, verdoyante et chaleureuse.',
      paragraphs: [
        'Situés sur la route fédérale Fortín–Orizaba avant Cuauhtlapan, à la hauteur de l’arrêt Triángulo Rojo, nous sommes le point de rendez-vous privilégié des pilotes, familles et voyageurs.',
        'Profitez de notre jardin tropical fleuri, achetez eau et provisions avant de monter, et partagez un bon petit-déjeuner même accompagné de votre animal de compagnie.',
      ],
      amenitiesTitle: 'Services vérifiés sur place',
      amenities: [
        {
          label: 'Jardin Pet Friendly',
          detail:
            'Vos animaux de compagnie sont les bienvenus dans nos espaces verts et terrasses.',
        },
        {
          label: 'Cartes bancaires acceptées',
          detail:
            'Réglez facilement vos repas, cafés et provisions par carte de crédit ou espèces.',
        },
        {
          label: 'Provisions pour la montée',
          detail:
            'Eau, café à emporter et collations pratiques avant l’ascension de 3 km.',
        },
        {
          label: 'Sanitaires & espace d’attente familial',
          detail:
            'Toilettes disponibles et cadre serein pour patienter ou fêter un anniversaire.',
        },
      ],
      realPhotosTitle: 'Découvrir nos vrais espaces',
      realPhotosSubtitle:
        'Photographies authentiques des jardins, fleurs, hôtes et terrasses de Los Anturios à Ixtaczoquitlán.',
      realPhotoCaptions: {
        garden: 'Jardin ombragé avec tables champêtres et végétation tropicale',
        host: 'L’accueil familial chaleureux salué par nos visiteurs',
        terrace: 'Terrasse fraîche bordée de fougères pour le petit-déjeuner',
        bench: 'Coins botaniques paisibles pour attendre les vols en parapente',
        flowers: 'Fleurs tropicales de saison dans les jardins du lieu',
      },
    },
    menu: {
      kicker: 'Cuisine de Veracruz & Provisions de Montagne',
      title: 'Plats champêtres savoureux préparés à la minute',
      lead:
        'Petits-déjeuners traditionnels, grillades à partager après le vol, café d’altitude de Fortín et kits pratiques pour la montée au Cerro de las Antenas.',
      kitchenNote:
        'Tarifs indicatifs en pesos mexicains (MXN) pour la proposition client, adaptables à la carte définitive.',
      photoDisclaimer:
        'Cliquez sur n’importe quel plat pour agrandir sa photographie.',
      categories: [
        {
          id: 'desayunos',
          label: 'Petits-Déjeuners',
          subtitle: 'Servis au jardin · Dès 9h00',
          items: [
            {
              id: 'chilaquiles-anturios',
              name: 'Chilaquiles Los Anturios',
              description:
                'Tortillas croustillantes en sauce verte ou rouge rôtie, cecina de la sierra ou poulet, fromage frais fermier, crème et avocat.',
              priceMxn: 155,
              note: 'Favori avant le vol',
            },
            {
              id: 'huevos-campestres',
              name: 'Œufs en Cocotte de la Caféière',
              description:
                'Œufs fermiers sur sauce tomate grillée à l’épazote, haricots noirs et tortillas de maïs bleu faites main.',
              priceMxn: 135,
            },
            {
              id: 'picaditas-veracruzanas',
              name: 'Trio de Picaditas au Maïs Ancien',
              description:
                'Pâte fraîche garnie de sauce rouge, verte et mole de Veracruz avec fromage frais.',
              priceMxn: 115,
            },
            {
              id: 'enfrijoladas-cecina',
              name: 'Enfrijoladas Campagnardes & Longaniza',
              description:
                'Crème de haricots noirs, fromage fondu et saucisse fumée artisanale des montagnes.',
              priceMxn: 165,
            },
          ],
        },
        {
          id: 'brasas',
          label: 'Grillades & Plats',
          subtitle: 'Parfaits pour célébrer l’atterrissage en famille',
          items: [
            {
              id: 'parrillada-montana',
              name: 'Grande Grillade Altas Montañas (Pour 2)',
              description:
                'Bavette marinée, côtes de bœuf, chorizo artisanal, fromage panela grillé, oignons nouveaux, guacamole et salsa au mortier.',
              priceMxn: 520,
              note: 'Idéal après le vol',
            },
            {
              id: 'carne-asada-fortin',
              name: 'Carne Asada & Enmoladas de Veracruz',
              description:
                'Bœuf grillé au feu de bois avec deux enmoladas traditionnelles, riz maison et tortillas chaudes.',
              priceMxn: 235,
            },
            {
              id: 'trucha-empapelada',
              name: 'Truite de Source à l’Hoja Santa',
              description:
                'Truite fraîche rôtie au beurre d’ail, feuille d’hoja santa, poivrons grillés et salade du jardin.',
              priceMxn: 250,
            },
            {
              id: 'tlayuda-sierra',
              name: 'Molcajete Mixte de la Sierra',
              description:
                'Mortier volcanique garni de bœuf, volaille grillée, nopal rôti, fromage fondu et salsa au chiltepín.',
              priceMxn: 310,
            },
          ],
        },
        {
          id: 'cafe',
          label: 'Café & Pâtisserie',
          subtitle: 'Arabica d’altitude récolté entre Fortín et Ixtaczoquitlán',
          items: [
            {
              id: 'cafe-olla',
              name: 'Café de Olla à la Cannelle',
              description:
                'Infusé lentement en pot de terre avec sucre de canne piloncillo et cannelle entière.',
              priceMxn: 55,
              note: 'Classique matinal',
            },
            {
              id: 'v60-altura',
              name: 'Café d’Altitude (V60 ou Piston)',
              description:
                'Torréfaction moyenne locale aux notes de cacao noir, noisette et agrumes.',
              priceMxn: 72,
            },
            {
              id: 'pan-dulce',
              name: 'Tarte à la Banane Plantain & Cajeta',
              description:
                'Cuite maison, servie tiède avec caramel de lait et noix de pécan grillées.',
              priceMxn: 85,
              note: 'Accord parfait',
            },
            {
              id: 'carajillo-fortin',
              name: 'Carajillo de la Brume',
              description:
                'Double expresso d’altitude frappé avec liqueur d’herbes et zeste d’orange.',
              priceMxn: 130,
            },
          ],
        },
        {
          id: 'bebidas',
          label: 'Boissons & Toritos',
          subtitle: 'Eaux de fruits frais, toritos de Veracruz et cocktails',
          items: [
            {
              id: 'torito-veracruzano',
              name: 'Torito Artisanal (Cacahuète ou Café)',
              description:
                'Spécialité crémeuse emblématique de Veracruz servie bien fraîche.',
              priceMxn: 90,
              note: 'Recette régionale',
            },
            {
              id: 'mezcalina-maracuya',
              name: 'Mezcalina au Maracuya de Fortín',
              description:
                'Mezcal espadín jeune, pulpe fraîche de fruit de la passion et citron vert.',
              priceMxn: 140,
            },
            {
              id: 'agua-jamaica-guayaba',
              name: 'Carafe d’Agua Fresca (1,5 L)',
              description:
                'Maracuya, hibiscus-goyave rose ou citron vert, chia et menthe.',
              priceMxn: 115,
            },
            {
              id: 'cerveza-artesanal',
              name: 'Bières Artisanales des Hautes Montagnes',
              description:
                'Sélection locale d’Orizaba et Fortín : Coffee Porter, Pale Ale ou Lager.',
              priceMxn: 90,
            },
          ],
        },
        {
          id: 'cerro',
          label: 'Provisions Montagne',
          subtitle: 'Tout le nécessaire avant de monter les 3 km vers le décollage',
          items: [
            {
              id: 'kit-subida-cerro',
              name: 'Kit Ascension Cerro de las Antenas',
              description:
                'Eau purifiée (1 L), boisson hydratante, noix, barre énergétique et fruit frais prêts pour le sac à dos.',
              priceMxn: 110,
              note: 'Prêt en 2 min',
            },
            {
              id: 'lunch-parapente',
              name: 'Panier Repas Pilotes & Accompagnants',
              description:
                'Sandwich champêtre frais, fruit coupé, agua fresca et biscuit maison.',
              priceMxn: 145,
            },
            {
              id: 'cafe-termo',
              name: 'Café d’Altitude à Emporter (16 oz)',
              description:
                'Gobelet isotherme idéal pour l’air frais matinal au sommet.',
              priceMxn: 65,
            },
          ],
        },
      ],
    },
    paragliding: {
      kicker: 'Cerro de las Antenas · Esprit de Vol JuanitoFly & Parapentitis',
      title: 'Volez en parapente au-dessus de Fortín, Coapichapa et Ixtaczoquitlán',
      lead:
        'Nous sommes situés au départ de la piste de 3 km vers le décollage officiel du Cerro de las Antenas, où évoluent des pilotes reconnus tels que JuanitoFly et la communauté Parapentitis. Demandez votre vol biplace ici et fêtez l’atterrissage au jardin.',
      launchSiteLabel: 'Base de rendez-vous',
      launchSiteValue: 'Los Anturios → 3 km du Cerro de las Antenas',
      windowLabel: 'Créneau de vol',
      windowValue: '09h30 – 15h30 · Selon météo',
      experienceLabel: 'Niveau requis',
      experienceValue: 'Aucun · Pilotes biplace certifiés',
      packagesTitle: 'Formules parapente et convivialité champêtre',
      selectPackageCta: 'Demander cette formule',
      safetyNote:
        'Vols biplace coordonnés avec des pilotes régionaux certifiés (dans la tradition du vol libre de JuanitoFly et Parapentitis à Fortín et Coapichapa). Matériel homologué et briefing sécurité inclus.',
      packages: [
        {
          id: 'vuelo-panoramico',
          index: '01.',
          title: 'Vol Biplace Panoramique',
          duration: '15 à 25 min dans les airs',
          priceMxn: 1850,
          summary:
            'Vol accompagné au-dessus des vallées verdoyantes de Fortín, Ixtaczoquitlán et face au Pico de Orizaba par temps clair.',
          includes: [
            'Pilote biplace certifié et équipement complet',
            'Accueil et jardin d’attente chez Los Anturios',
            'Briefing complet et atterrissage accompagné',
          ],
        },
        {
          id: 'cielo-y-fogon',
          index: '02.',
          title: 'Expérience Ciel & Jardin',
          duration: 'Vol Biplace + Repas Champêtre',
          priceMxn: 2150,
          summary:
            'Notre formule phare : vol biplace, kit d’hydratation pour la montée et table réservée avec petit-déjeuner de Veracruz et café d’altitude.',
          includes: [
            'Vol biplace complet avec pilote certifié',
            'Petit-déjeuner ou plat chaud + café ou agua fresca',
            'Kit hydratation pour la montée au sommet',
          ],
        },
        {
          id: 'vuelo-pareja-hd',
          index: '03.',
          title: 'Forfait Anniversaire / Duo + Vidéo HD',
          duration: '2 vols + verre en terrasse',
          priceMxn: 4100,
          summary:
            'Pensé pour les anniversaires et escapades à deux : deux vols coordonnés, vidéo HD le jour même et table prête au retour.',
          includes: [
            'Deux vols biplace coordonnés',
            'Photos et vidéo HD remises le jour même',
            'Deux toritos artisanaux ou carajillos + table famille',
          ],
        },
      ],
    },
    reviews: {
      kicker: 'Avis Vérifiés sur Google Maps',
      title: 'Ce que racontent nos visiteurs',
      ratingSummary: '4,2 sur 5 étoiles · 73 avis authentiques sur Google Maps',
      lead:
        'Témoignages réels de familles et amateurs de parapente soulignant l’accueil, le jardin pet friendly et la qualité des vols.',
      items: [
        {
          id: 'rev-victor',
          author: 'Víctor',
          rating: '5.0 ★',
          context: 'Anniversaire en famille & parapente',
          quote:
            'Nous avons passé une journée superbe pour l’anniversaire de ma fille, le service de parapente est excellent, Juan et son équipe sont très professionnels, 100 % recommandables.',
        },
        {
          id: 'rev-shari',
          author: 'Shari ADN',
          rating: '5.0 ★',
          context: 'Petit-déjeuner, provisions & attente',
          quote:
            'Un endroit merveilleux pour attendre les vols en parapente : on peut petit-déjeuner, acheter le nécessaire pour monter au sommet et profiter du beau jardin. 100 % recommandé.',
        },
        {
          id: 'rev-brenda',
          author: 'Brenda Paz García',
          rating: '5.0 ★',
          context: 'Jardin paisible · Pet friendly',
          quote:
            'Endroit calme pour attendre. Pet friendly ! Très bon accueil client.',
        },
        {
          id: 'rev-maximo',
          author: 'Máximo Huerta',
          rating: '5.0 ★',
          context: 'Expérience parapente',
          quote: 'Une expérience phénoménale, je recommande à 100000000 %.',
        },
      ],
    },
    region: {
      kicker: 'Environnement Réel · Fortín, Coapichapa & Ixtaczoquitlán',
      title: 'Une étape clé entre Fortín, Coapichapa, Cuauhtlapan et Ixtaczoquitlán',
      lead:
        'Des pentes verdoyantes du Cerro de las Antenas jusqu’aux vallées de Coapichapa, Fortín de las Flores et Ixtaczoquitlán, Los Anturios vous relie en quelques minutes au parapente, aux parcs aquatiques et aux caféières.',
      routeHighlightTitle: 'Idée d’itinéraire sur la journée',
      routeHighlightBody:
        '9h00 Petit-déjeuner chez Los Anturios → 10h30 Montée de 3 km au Cerro de las Antenas pour voler au-dessus de Fortín et Coapichapa → 13h30 Après-midi au Parque Acuático San Pedro ou balade à Coapichapa et Fortín → 16h00 Grillades au jardin.',
      spots: [
        {
          id: 'cerro-antenas',
          index: '01.',
          name: 'Cerro de las Antenas & Vallée de Coapichapa',
          distance: 'Piste de 3 km depuis notre entrée',
          elevationOrTag: 'Zone officielle de parapente',
          description:
            'La piste vers le décollage commence juste en face de Los Anturios, avec une vue dégagée sur la vallée de Coapichapa, Fortín et Ixtaczoquitlán.',
        },
        {
          id: 'parque-san-pedro',
          index: '02.',
          name: 'Parque Acuático « San Pedro »',
          distance: 'À quelques minutes',
          elevationOrTag: '4,2 ★ (170 avis) · Famille',
          description:
            'Toboggans, piscines et espaces verts tout proches pour prolonger la sortie en famille après le petit-déjeuner ou le vol.',
        },
        {
          id: 'cabanas-san-miguel',
          index: '03.',
          name: 'Cabañas San Miguel & Barranca de Metlac',
          distance: '5 – 10 min en voiture',
          elevationOrTag: 'Cabanes rurales & canyon',
          description:
            'Hébergements champêtres en pleine nature à proximité du spectaculaire canyon et pont historique de Metlac.',
        },
        {
          id: 'centro-fortin',
          index: '04.',
          name: 'Fortín de las Flores & Axe Orizaba',
          distance: '10 min du centre de Fortín',
          elevationOrTag: 'Fleurs, café et patrimoine',
          description:
            'Pépinières d’anthuriums et d’orchidées, domaines caféiers et liaison directe vers Orizaba Pueblo Mágico.',
        },
      ],
    },
    gallery: {
      kicker: 'Galerie Réelle & Vitrine Culinaire',
      title: 'Espaces authentiques de Los Anturios et notre cuisine',
      lead:
        'Découvrez les vraies photos des jardins et terrasses de Los Anturios ainsi que nos plats campestres et panoramas de parapente.',
      filterAll: 'Toutes',
      filterReal: 'Photos réelles du lieu',
      filterCulinary: 'Plats et expériences',
      realPhotoTag: 'Photo réelle du lieu',
      culinaryPhotoTag: 'Proposition culinaire',
      editorialPhotoTag: 'Expérience régionale',
      closeLightbox: 'Fermer l’aperçu',
    },
    reservation: {
      kicker: 'Réservations, Vols & Accès Précis',
      title: 'Préparez votre table au jardin, vol biplace ou fête familiale',
      lead:
        'Générez votre demande en quelques secondes pour une table champêtre, un vol en parapente ou un anniversaire.',
      serviceLabel: 'Que souhaitez-vous réserver ?',
      services: {
        table: 'Table au Jardin',
        paragliding: 'Vol Parapente',
        combo: 'Vol + Repas',
        event: 'Anniversaire / Événement',
      },
      nameLabel: 'Nom complet',
      namePlaceholder: 'Ex. Camille Laurent',
      phoneLabel: 'Téléphone / WhatsApp',
      phonePlaceholder: 'Ex. +52 271 123 4567',
      emailLabel: 'Adresse e-mail',
      emailPlaceholder: 'vous@exemple.com',
      dateLabel: 'Date souhaitée',
      timeLabel: 'Créneau souhaité',
      guestsLabel: 'Personnes',
      packageLabel: 'Formule parapente (facultatif)',
      notesLabel: 'Remarques ou demandes particulières',
      notesPlaceholder:
        'Venez-vous avec votre animal ? Anniversaire ? Poids approximatif pour le vol biplace…',
      submitCta: 'Générer la demande de réservation',
      validationError:
        'Veuillez indiquer votre nom, la date souhaitée et un téléphone ou e-mail valide.',
      confirmedTitle: 'Demande de réservation prête',
      confirmedSubtitle:
        'Votre récapitulatif est prêt. Copiez le message pour confirmer sur WhatsApp.',
      referenceLabel: 'Référence de demande',
      copyWhatsapp: 'Copier le message WhatsApp',
      copiedWhatsapp: 'Message copié',
      newRequest: 'Nouvelle demande',
      hoursTitle: 'Horaires vérifiés',
      hoursLines: [
        'Lundi à Vendredi : 09h00 – 18h30',
        'Samedi et Dimanche : 09h00 – 19h00',
        'Vols en parapente : 09h30 – 15h30 (selon météo)',
      ],
      locationTitle: 'Comment venir à Los Anturios',
      locationLines: [
        'Route Fédérale Fortín–Orizaba, avant Cuauhtlapan, C.P. 94455, Ixtaczoquitlán, Ver.',
        'Repère : Arrêt Triángulo Rojo, à 10 min du centre de Fortín.',
        'Juste à l’entrée de la piste de 3 km vers le Cerro de las Antenas.',
        'Cartes bancaires acceptées · Pet Friendly · Sanitaires sur place.',
      ],
      coordinatesLabel: 'Coordonnées GPS vérifiées',
      openMapsCta: 'Ouvrir dans Google Maps',
      accessibilityNote:
        'Note champêtre : en raison du terrain rural de montagne, aucun parking aménagé pour fauteuil roulant n’est actuellement disponible.',
    },
    footer: {
      tagline:
        'Petits-déjeuners champêtres, provisions de montagne, jardin pet friendly et point de rencontre officiel du parapente au Cerro de las Antenas.',
      regionLine:
        'C.P. 94455 · Route Fortín–Orizaba · Ixtaczoquitlán, Veracruz, Mexique',
      copyright: 'Los Anturios · Ixtaczoquitlán & Fortín de las Flores',
    },
  },
};
