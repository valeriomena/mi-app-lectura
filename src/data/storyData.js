export const STORY_DATA = {
  titulo: "El Descubrimiento de Judy - Zootopia",
  
  contenido: `Sr. Hopps: –Ah ¡Hola! ¡Judy, Judy, Judy! ¿Todavía te acuerdas? ¿Cómo te sientes?
Judy: –Estoy bien.
Sra. Hopps: –No estás bien, en tus orejas se ve.
Judy: –¿Por qué creí que marcaría una diferencia?
Sr. Hopps: –Porque tú eres una luchadora, por eso hija.
Sra. Hopps: –¡Tú siempre fuiste una luchadora!
Judy: –Claro que luché y empeoré completamente la vida de muchos inocentes depredadores.
Sr. Hopps: –Uy, no a todos amor. Y hablando del zorro, justo a tiempo.
Judy: –¿Ese es… Gideon Grey?
Sr. Hopps: –Sí, el único. Y ahora trabajamos con él.
Sra. Hopps: –Ahora somos socios. Y no lo habíamos considerado hasta que tú abriste nuestras mentes.
Sr. Hopps: –¡Así es! Además, Gid ahora es uno de los mejores chef pasteleros de la comarca.
Judy: –Es… creo que es algo sensacional. Gideon Grey, ¿quién iba a decirlo?
Gideon: –¡Hola, Judy!, quiero decirte que estoy apenado por el modo en que me porté en mi niñez. Era inseguro y temeroso y lo manifestaba por medio de ataques de ira y agresión. ¡Era un completo tonto!
Judy: –Aah, no eres el único que puede ser un tonto.
Gideon: –En fin, les… les traje estos pays.
Sr. Hopps: –¡Hey, niños! No corran entre las minicampunjolicitias.
Niños: –¡Wo wo wo!
Gideon: –¡Ese sí es un trabalenguas señor H! Mi familia siempre les ha llamado aulladores.
Judy: –¿Cómo? ¿Qué dijiste?
Sr. Hopps: –Ah… Gid se refiere a esas flores, Judy. Alejan a las plagas de los vegetales, pero no quiero que los niños las toquen por lo que le pasó a tu tío Terry.
Sra. Hopps: –Sí, se tragó una cuando éramos niños y se volvió totalmente loco.
Sr. Hopps: –Mordió horriblemente a tu madre.
Judy: –También hay conejos salvajes…
Sra. Hopps: –¿Salvajes? Eso es exagerado, pero sí dolió como nunca.
Sr. Hopps: –¡Claro que dolió! Hasta te dejó una marca en el brazo. Yo diría que fue salvaje.
Judy: –¡Los aulladores no son lobos, son flores! Las flores vuelven a los depredadores salvajes. ¡Oh! Eso es, es lo que me faltaba. ¡Oh! Llaves, ya, ya, ya, llaves ¡Adiós! ¡Gracias! ¡Los quiero!`,

  nivel1: {
    // LISTA CORRECTA DE 6 PERSONAJES
    personajes: ['Judy', 'Sr. Hopps', 'Sra. Hopps', 'Gideon Grey', 'Gideon', 'Terry'],
    lugar: 'La madriguera de los Hopps (Bunnyburrow)',
    tiempo: 'Después de que Judy renunció a la policía de Zootopia'
  },
  
  nivel2: {
    temaPrincipal: 'Judy descubre que las flores aulladores hacen que los depredadores se vuelvan agresivos',
    secuencia: [
      'Judy habla con sus padres sobre su fracaso',
      'Gideon Grey llega y se disculpa por su comportamiento de niño',
      'Los niños juegan cerca de las flores aulladores',
      'Judy descubre que las flores afectan a los depredadores'
    ]
  }
};

// Palabras que se pueden subrayar como personajes
// Estas son las que aparecen en AMARILLO en el texto
export const CHARACTERS_TO_HIGHLIGHT = [
  'Judy', 'Sr.', 'Sra.', 'Hopps', 'Gideon', 'Grey', 'Gid', 'Terry', 'Niños'
];

// Nombres completos de personajes para validación
export const CHARACTER_NAMES = [
  'Judy',
  'Sr. Hopps', 
  'Sra. Hopps', 
  'Gideon Grey',
  'Gideon',
  'Terry'
];