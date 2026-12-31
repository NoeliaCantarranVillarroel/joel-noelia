const photoChapters = [
  {
    month: "Primer mes",
    title: "Nuestros primeros recuerdos",
    photos: [
      { file: "recuerdo-13.webp", title: "Una pausa juntos", alt: "Dos personas sentadas con jeans y zapatillas", note: "Me gusta que contigo hasta quedarse un rato en silencio se sienta bien." },
      { file: "recuerdo-14.webp", title: "Nuestra ciudad, nuestros recuerdos", alt: "Cochabamba iluminada al anochecer", note: "Mientras todo seguía con su vida, nosotros empezábamos a construir la nuestra." }
    ]
  },
  {
    month: "Segundo mes",
    title: "Paseos y momentos juntos",
    photos: [
      { file: "recuerdo-03.webp", title: "Lugares que ahora significan algo", alt: "Una fuente al aire libre", note: "Porque algunos paisajes terminan asociados a una persona." },
      { file: "recuerdo-02.webp", title: "Tu mano", alt: "Dos manos entrelazadas con pulseras", note: "Me gusta buscar tu mano entre la gente y saber que vas a mi lado." },
      { file: "recuerdo-04.webp", title: "De la mano", alt: "Dos manos entrelazadas al sol", note: "Me gusta esa costumbre nuestra de caminar de la mano." },
      { file: "recuerdo-05.webp", title: "Seguir avanzando", alt: "Joel caminando por una ladera con vista a la ciudad", note: "Me gusta verte caminar hacia lo que quieres para tu futuro." },
      { file: "recuerdo-06.webp", title: "Salir, caminar, descubrir", alt: "Dos pares de zapatillas sobre la vereda", note: "No importa tanto el plan como tener con quién compartirlo." },
      { file: "recuerdo-07.webp", title: "Al sol", alt: "Zapatillas y sombras sobre el suelo", note: "A veces extraño justo esos ratitos en los que no teníamos ningún plan." },
      { file: "recuerdo-08.webp", title: "Sombras en el camino", alt: "Dos sombras sobre un sendero", note: "Me da ternura que hasta nuestras sombras hayan quedado en el álbum." },
      { file: "recuerdo-09.webp", title: "Momentos sencillos", alt: "Sombras y zapatillas en una salida", note: "De esos que parecen pequeños, pero que después da gusto recordar." }
    ]
  },
  {
    month: "Tercer mes",
    title: "Pulseras y nuestras sombras",
    photos: [
      { file: "recuerdo-11.webp", title: "Dos pulseras", alt: "Dos muñecas con pulseras sobre las piernas", note: "Cuando miro mi pulsera, me acuerdo de la tuya." },
      { file: "recuerdo-12.webp", title: "Un detalle nuestro", alt: "Dos puños juntos con pulseras", note: "Me gusta tener un detalle que solo tú y yo vemos de la misma manera." },
      { file: "recuerdo-10.webp", title: "Hasta nuestras sombras", alt: "Las sombras de Joel y Noelia", note: "Incluso ellas terminaron apareciendo en nuestra historia." }
    ]
  },
  {
    month: "Cuarto mes",
    title: "Navidad en el Cristo",
    photos: [
      { file: "recuerdo-01.webp", title: "Luces de Navidad", alt: "Un árbol navideño iluminado junto al Cristo", note: "De todas las luces que había esa noche, lo que más me alegra recordar es que la compartimos." }
    ]
  },
  {
    "month": "Quinto mes",
    "title": "De Tunari a Corani",
    "photos": [
      {
        "file": "mes-05-01.png",
        "title": "Un corazón sobre Tunari",
        "alt": "Dos manos en forma de corazón frente a la ciudad",
        "note": "Me gusta que llevemos algo nuestro hasta los miradores.",
        "day": "Parque Nacional Tunari"
      },
      {
        "file": "mes-05-02.png",
        "title": "Las pulseras de siempre",
        "alt": "Dos manos haciendo la señal de paz",
        "note": "La verde y la roja, otra vez juntas."
      },
      {
        "file": "mes-05-03.png",
        "title": "Almuerzo entre árboles",
        "alt": "Dos almuerzos para llevar sobre la hierba",
        "note": "Hasta comer en el suelo tiene su encanto contigo."
      },
      {
        "file": "mes-05-04.png",
        "title": "Cochabamba bajo las nubes",
        "alt": "Ciudad y montañas vistas desde Tunari",
        "note": "Desde arriba, la ciudad parecía ir más despacio."
      },
      {
        "file": "mes-05-05.png",
        "title": "Entre las ramas",
        "alt": "Panorama de Cochabamba enmarcado por árboles",
        "note": "Me alegra que nos hayamos detenido a mirar."
      },
      {
        "file": "mes-05-06.png",
        "title": "El verde de Tunari",
        "alt": "Vegetación y ciudad bajo un cielo nublado",
        "note": "Así se veía el camino cuando levantamos la vista."
      },
      {
        "file": "mes-05-07.png",
        "title": "Otro corazón",
        "alt": "Un corazón hecho con las manos en el mirador",
        "note": "Uno más para acordarnos de esa tarde."
      },
      {
        "file": "mes-05-08.png",
        "title": "Camino entre eucaliptos",
        "alt": "Joel de espaldas entre árboles altos",
        "note": "Me gusta caminar detrás de ti y verte descubrir el lugar."
      },
      {
        "file": "mes-05-09.png",
        "title": "Paz desde el mirador",
        "alt": "Dos manos haciendo la señal de paz sobre la ciudad",
        "note": "Una despedida para ese primer paseo."
      },
      {
        "file": "mes-05-10.png",
        "title": "Un asiento para los dos",
        "alt": "Joel y Noelia sentados en un tronco",
        "note": "Encontramos el mejor asiento junto al agua.",
        "day": "Laguna Corani"
      },
      {
        "file": "mes-05-11.png",
        "title": "Pegaditos",
        "alt": "La pareja abrazada de espaldas entre dos árboles",
        "note": "Ese abrazo se quedó conmigo."
      },
      {
        "file": "mes-05-12.png",
        "title": "Un abrazo entre pinos",
        "alt": "La pareja abrazada sobre el tronco",
        "note": "Me habría quedado así un ratito más."
      },
      {
        "file": "mes-05-13.png",
        "title": "Mirando en la misma dirección",
        "alt": "La pareja mirando el paisaje desde un tronco",
        "note": "Hay silencios que contigo se disfrutan."
      },
      {
        "file": "mes-05-14.png",
        "title": "Frente a frente",
        "alt": "La pareja junta de frente sobre el tronco",
        "note": "Por un momento, lo único que vi fue a ti."
      },
      {
        "file": "mes-05-15.png",
        "title": "Cerquita",
        "alt": "Joel y Noelia sentados juntos entre los árboles",
        "note": "Me gusta la distancia que hay entre nosotros aquí."
      },
      {
        "file": "mes-05-16.png",
        "title": "Mi lugar tranquilo",
        "alt": "Joel abraza a Noelia junto al tronco",
        "note": "Ese abrazo hizo más cálido el día."
      },
      {
        "file": "mes-05-17.png",
        "title": "Sin prisa",
        "alt": "La pareja sentada de lado en el tronco",
        "note": "Qué bonito sentarnos sin decidir todavía adónde ir."
      },
      {
        "file": "mes-05-18.png",
        "title": "Bajo las ramas",
        "alt": "Joel sentado frente a la laguna",
        "note": "Me gusta cómo se enmarca el agua entre el tronco y las ramas."
      },
      {
        "file": "mes-05-19.png",
        "title": "Corani entre neblina",
        "alt": "Laguna Corani y montañas cubiertas de niebla",
        "note": "Así nos recibió la laguna, casi en silencio."
      },
      {
        "file": "mes-05-20.png",
        "title": "Un descanso contigo",
        "alt": "Noelia junto a Joel recostado",
        "note": "También me quedo con los ratitos de descanso."
      },
      {
        "file": "mes-05-21.png",
        "title": "Reflejos en Corani",
        "alt": "Pinos reflejados en la laguna y una vaca en la orilla",
        "note": "El agua estaba tan quieta que duplicaba los árboles."
      },
      {
        "file": "mes-05-22.png",
        "title": "Por la orilla",
        "alt": "Joel caminando junto a la laguna con un paraguas",
        "note": "Me gustó seguirte por ese pedacito de orilla."
      },
      {
        "file": "mes-05-23.png",
        "title": "El columpio",
        "alt": "Joel en un columpio frente al agua",
        "note": "Un columpio con la mejor vista del paseo."
      },
      {
        "file": "mes-05-24.png",
        "title": "Otra vuelta",
        "alt": "Joel de espaldas sentado en el columpio",
        "note": "Me alegra que nos quedáramos un rato más."
      },
      {
        "file": "mes-05-25.png",
        "title": "Mirador entre pinos",
        "alt": "Joel con un paraguas mirando la laguna",
        "note": "Entre los árboles siempre encontrábamos otra vista."
      },
      {
        "file": "mes-05-26.png",
        "title": "Tu sonrisa",
        "alt": "Joel sonriendo con el paraguas al hombro",
        "note": "Esa sonrisa es una de mis fotos favoritas del paseo."
      },
      {
        "file": "mes-05-27.png",
        "title": "De tu mano",
        "alt": "Manos entrelazadas con pulseras en el bosque",
        "note": "De todos los caminos, me gusta el que hacemos de la mano."
      },
      {
        "file": "mes-05-28.png",
        "title": "Verde y rojo",
        "alt": "Dos manos juntas con pulseras roja y verde",
        "note": "Las pulseras también se fueron de viaje con nosotros."
      },
      {
        "file": "mes-05-29.png",
        "title": "Compañía en la orilla",
        "alt": "Joel junto a un perro y una vaca frente al agua",
        "note": "Ese paseo tuvo compañía que no esperábamos."
      },
      {
        "file": "mes-05-30.png",
        "title": "La hora azul",
        "alt": "Laguna Corani de noche desde lo alto",
        "note": "La laguna cambió de color cuando cayó la noche."
      },
      {
        "file": "mes-05-31.png",
        "title": "Una señal en la noche",
        "alt": "Dos manos haciendo la señal de paz de noche",
        "note": "Volvimos a hacer el gesto del mirador, esta vez en Corani."
      },
      {
        "file": "mes-05-32.png",
        "title": "Un corazón en la noche",
        "alt": "Manos formando un corazón frente al cielo oscuro",
        "note": "El mismo corazón del primer día, bajo otro cielo."
      },
      {
        "file": "mes-05-33.png",
        "title": "Hasta mañana, Corani",
        "alt": "Dos manos en señal de paz con la laguna al fondo",
        "note": "Así guardamos otro pedacito de la noche."
      },
      {
        "file": "mes-05-34.png",
        "title": "Luces en la terraza",
        "alt": "Mesa y bancos de madera bajo una guirnalda",
        "note": "Me gustó cómo se sentía la noche bajo esas luces."
      },
      {
        "file": "mes-05-35.png",
        "title": "Se asoma el sol",
        "alt": "El sol asoma entre las nubes sobre la laguna",
        "note": "Entre tanta nube, el sol también encontró su espacio."
      },
      {
        "file": "mes-05-36.png",
        "title": "Nubes sobre el agua",
        "alt": "Cielo y montañas sobre la laguna",
        "note": "Quería guardar esa última vista del agua."
      },
      {
        "file": "mes-05-37.png",
        "title": "La mesa para dos",
        "alt": "Dos platos de comida y dos vasos",
        "note": "Compartir la comida también fue parte del viaje."
      }
    ],
    "videos": [
      {
        "file": "mes-05-video-01.mp4",
        "title": "Camino a la orilla",
        "note": "Caminamos hacia la laguna bajo un cielo lleno de nubes."
      },
      {
        "file": "mes-05-video-02.mp4",
        "title": "Paso a paso contigo",
        "note": "Un pedacito del paseo, de la mano entre las piedras."
      },
      {
        "file": "mes-05-video-03.mp4",
        "title": "Corani entre nubes",
        "note": "La neblina baja sobre los cerros mientras el agua se mueve despacio."
      },
      {
        "file": "mes-05-video-04.mp4",
        "title": "El columpio de Corani",
        "note": "Joel se balancea entre los pinos, con la laguna al fondo."
      }
    ]
  }
];
