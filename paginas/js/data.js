/* ==========================================================================
   Datos Editables — Universo Azul Marino & Morado (A Distancia y Coqueto)
   ========================================================================== */

(function (global) {
  const STORAGE_KEY = 'rincon_morado_v3';

  const DEFAULT_DATA = {
    meta: {
      recipientName: 'ti',
      senderName: 'Alguien al otro lado de la pantalla',
      myCountry: 'Mi ciudad',
      myOffset: -5,
      herCountry: 'Tu país',
      herOffset: -3,
      heroHeadline: 'Aunque nos separe un mapa entero, este rincón es para',
      heroSubtitle:
        'Todavía no nos conocemos en persona, pero ya me tienes armando páginas en azul marino y morado solo para robarte una sonrisa desde otro país.',
      letterSalutation: 'Hola, tú:',
      letterBody:
        'Sé que todavía estamos a kilómetros de distancia y que apenas vamos conociéndonos, pero no quería quedarme con las ganas de hacerte algo distinto.\n\nArmé este pequeño desorden creativo en tus colores favoritos para darte una excusa divertida de pasar el rato, picarle a todo y, de paso, dejarte claro que me da muchísima curiosidad seguir descubriendo cosas de ti.\n\nOjalá te saque más de una sonrisa pícara hoy. Y si te animas a dejarme una nota o cobrar alguno de los vales en llamada, yo feliz.',
      letterSignature: 'A varios kilómetros, pero pensando en ti.',
      ribbonPhrases: [
        'Hecho en azul marino y morado porque sé que son tus favoritos',
        'A otro país de distancia, pero igual me robas la atención',
        'Me da curiosidad cómo suena tu risa sin pantalla de por medio',
        'Advertencia: este rincón tiene un poquito de coquetería',
        'Cuando veo algo morado ya es inevitable acordarme de ti'
      ]
    },
    gardenFlowers: [
      { id: 'f1', name: 'Lavanda Nocturna', color: '#a78bfa', phrase: 'No sé cómo le haces, pero incluso por chat logras cambiarme el humor en segundos.' },
      { id: 'f2', name: 'Campanilla Azul', color: '#60a5fa', phrase: 'Confieso que a veces reviso el reloj solo para calcular qué estarás haciendo en tu país.' },
      { id: 'f3', name: 'Rosa Crepúsculo', color: '#f472b6', phrase: 'Si así de bien me caes a distancia, no me quiero imaginar lo peligroso que sería tenerte enfrente.' },
      { id: 'f4', name: 'Estrella Dorada', color: '#fcd34d', phrase: 'Tienes ese algo que hace que una conversación normal se sienta especial.' },
      { id: 'f5', name: 'Orquídea Morada', color: '#c084fc', phrase: 'Me encanta ir conociéndote sin prisa, detalle por detalle.' },
      { id: 'f6', name: 'Menta Lunar', color: '#5eead4', phrase: 'Ojalá algún día podamos cambiar la videollamada por una risa en vivo.' }
    ],
    daisyPetals: [
      'Me encantas un poco más de lo que admito en el chat.',
      'Cada vez que llega un mensaje tuyo, contesto más rápido de lo normal.',
      'Tu voz y tu estilo tienen algo que atrapa sin esfuerzo.',
      'Aunque vivamos en países distintos, miras el mismo cielo que yo.',
      'Me debes una sonrisa cuando termines de leer este pétalo.',
      'De todas las coincidencias de internet, coincidir contigo es mi favorita.',
      'Si me preguntas por qué hice todo esto en morado… la respuesta eres tú.',
      '¿Y si hoy nos quedamos hablando un rato más tarde de lo planeado?'
    ],
    jarNotes: [
      {
        id: 'n1',
        tag: 'Confesión',
        title: 'Tu notificación favorita',
        text: 'Puedo tener mil cosas pendientes, pero cuando aparece tu nombre en la pantalla siempre hago espacio para leerte.',
        author: 'Yo'
      },
      {
        id: 'n2',
        tag: 'Coqueteo suave',
        title: 'Curiosidad pendiente',
        text: 'Me intriga muchísimo cómo sería caminar contigo algún día, aunque por ahora me conformo con hacerte reír a través de la pantalla.',
        author: 'Yo'
      },
      {
        id: 'n3',
        tag: 'Detalle',
        title: 'Buen gusto',
        text: 'El azul marino y el morado ya me gustaban, pero desde que sé que son tus favoritos se volvieron mucho más interesantes.',
        author: 'Yo'
      },
      {
        id: 'n4',
        tag: 'A distancia',
        title: 'Sin importar el horario',
        text: 'Da igual cuántas horas de diferencia haya entre nuestros países: siempre vale la pena desvelarse un poquito si la charla es contigo.',
        author: 'Yo'
      },
      {
        id: 'n5',
        tag: 'Sinceridad',
        title: 'Lo que transmites',
        text: 'No nos conocemos en persona todavía, pero tienes una forma de expresarte tan auténtica que se siente cerquita.',
        author: 'Yo'
      }
    ],
    vouchers: [
      { id: 'v1', title: 'Peli sincronizada', desc: 'Vale por ver una película juntos en llamada a distancia; tú eliges el género.', tag: 'Llamada', redeemed: false },
      { id: 'v2', title: 'Audio sin filtro', desc: 'Vale por enviarnos un audio largo contándonos algo random o un secreto del día.', tag: 'Voz', redeemed: false },
      { id: 'v3', title: 'Pregunta atrevida', desc: 'Puedes hacerme la pregunta que quieras en el chat y prometo responder con total honestidad.', tag: 'Coqueteo', redeemed: false },
      { id: 'v4', title: 'Foto de tu cielo', desc: 'Vale por mandarnos foto de lo que estamos viendo o cenando hoy desde cada país.', tag: 'Distancia', redeemed: false },
      { id: 'v5', title: 'Primer encuentro', desc: 'Guardado para el día en que se alineen los mapas: vale por tu bebida favorita en persona.', tag: 'Futuro', redeemed: false }
    ],
    scratchCards: [
      { id: 's1', coverLabel: 'Raspa aquí · Secreto 01', title: 'Lo que pienso', message: 'No cualquiera logra que alguien de otro país le dedique una página entera… tú sí.' },
      { id: 's2', coverLabel: 'Raspa aquí · Secreto 02', title: 'Excusa perfecta', message: 'Si terminas de raspar esto, oficialmente tienes que mandarme un mensaje contándome qué te gustó más.' },
      { id: 's3', coverLabel: 'Raspa aquí · Secreto 03', title: 'Plan pendiente', message: 'Algún día vamos a reírnos de cuando solo hablábamos por pantalla.' }
    ],
    pet: {
      species: 'cat',
      name: 'Nube',
      accessory: 'bow',
      affection: 76,
      energy: 84,
      hunger: 72,
      petNotes: [
        'Nube trajo una cartita morada: "Dice quien me envió que hoy estás prohibida de olvidarte de sonreír."',
        'Encontró este recado en su cojín: "Me intriga saber qué estarías haciendo justo ahora en tu país."',
        'Trajo un sobrecito azul marino: "Aunque estemos lejos, ya tienes alguien aquí pendiente de tu día."',
        'Dejó este mensaje junto a sus patitas: "Si le das otro mimo a Nube, te debo un cumplido extra en el chat."'
      ]
    },
    songs: [
      { id: 'sg1', title: 'Medianoche Entre Países', artist: 'Melodía suave', note: 'Suena exactamente a esas horas de la noche en las que todavía seguimos hablando sin sueño.', chords: [261.63, 329.63, 392.0, 493.88, 392.0, 329.63] },
      { id: 'sg2', title: 'Lavanda en la Pantalla', artist: 'Vibra tranquila', note: 'Para que la escuches mientras curioseas el resto de la página.', chords: [293.66, 349.23, 440.0, 523.25, 440.0, 349.23] },
      { id: 'sg3', title: 'Señal a Kilómetros', artist: 'Ritmo coqueto', note: 'Porque la distancia es solo un número cuando hay ganas de coincidir.', chords: [246.94, 311.13, 369.99, 493.88, 369.99, 311.13] }
    ],
    oracleCards: [
      { id: 'o1', key: 'moon', name: 'La Luna Compartida', advice: 'Esta noche mira un segundo por la ventana: por muy lejos que estemos, es la misma luna.' },
      { id: 'o2', key: 'butterfly', name: 'La Mariposa Violeta', advice: 'Se vienen charlas interesantes y más de una sonrisa frente al celular.' },
      { id: 'o3', key: 'sparkle', name: 'La Chispa Curiosa', advice: 'Alguien en otro país está esperando tu próximo mensaje con más ganas de las que admite.' },
      { id: 'o4', key: 'plane', name: 'El Boleto Abierto', advice: 'Las mejores historias a veces empiezan con kilómetros de por medio y mucha curiosidad.' }
    ],
    wheelPlans: [
      'Llamada nocturna contando anécdotas',
      'Ver una peli sincronizada a distancia',
      'Reto de 5 preguntas sin filtro por chat',
      'Compartirnos 3 canciones favoritas hoy',
      'Mandar foto del cielo desde cada país',
      'Jugar juntos y el que pierda envía audio',
      'Elegir nuestro destino si coincidimos',
      'Contarnos un secreto que pocos sepan'
    ],
    wordSearchWords: [
      { word: 'MORADO', note: 'Tu color favorito, ahora también mi excusa favorita.' },
      { word: 'MASCOTA', note: 'Para que nunca te falte compañía tierna por aquí.' },
      { word: 'LLAMADA', note: 'El plan que nos debemos pronto, sin mirar la hora.' },
      { word: 'COQUETA', note: 'Solo un poquito… lo justo para sacarte una sonrisa.' },
      { word: 'DISTANCIA', note: 'Kilómetros en el mapa que no impiden pasar un buen rato.' },
      { word: 'CHISPA', note: 'Eso que se nota incluso detrás de una pantalla.' }
    ],
    wouldYouRather: [
      {
        q: 'Si hacemos nuestro primer plan a distancia esta semana, ¿qué prefieres?',
        a: 'Ver una peli juntos en llamada comentando todo',
        b: 'Quedarnos hablando hasta tarde con preguntas sin filtro',
        replyA: 'Trato hecho. Tú escoges la película y yo llevo las ganas de reírme contigo.',
        replyB: 'Me encanta esa idea, solo aviso que soy demasiado curioso contigo.'
      },
      {
        q: 'En un mensaje inesperado mío, ¿qué te saca más sonrisa?',
        a: 'Un audio largo contándote una historia random',
        b: 'Un cumplido directo y un poquito coqueto de la nada',
        replyA: 'Anotado: pronto te caerá un audio sorpresa en el chat.',
        replyB: 'Perfecto, entonces no te sorprendas cuando te lance uno sin aviso.'
      },
      {
        q: 'Cuando por fin toque conocernos en persona algún día, ¿cuál es el plan?',
        a: 'Caminar sin prisa viendo luces de noche y hablando de todo',
        b: 'Ir por un postre o café y mirar si reímos igual que por chat',
        replyA: 'Suena increíble. Prometido que ese paseo queda pendiente en el calendario.',
        replyB: 'Apuesto a que en persona va a ser todavía mejor que detrás de la pantalla.'
      },
      {
        q: '¿Qué detalle pequeño te atrapa más de alguien?',
        a: 'Que se acuerde de cosas mínimas como tus colores favoritos',
        b: 'Que tenga ocurrencias creativas para hacerte reír en un día común',
        replyA: 'Como recordar el azul marino y el morado para armarte todo este lugar.',
        replyB: 'Espero haber sumado varios puntos con este pequeño desorden creativo.'
      }
    ],
    postcards: [
      {
        id: 'p1',
        title: 'Postal entre dos países',
        to: 'Ti',
        body: 'Todavía no nos vemos en persona, pero ya lograste que cruzar la pantalla valga totalmente la pena.',
        from: 'Yo',
        style: 'navy',
        stickers: ['butterfly', 'star'],
        date: 'Hoy'
      }
    ],
    replyNotes: [
      {
        id: 'r1',
        author: 'Nota inicial',
        text: 'Cuando termines de recorrer esto, dime qué frase te dio más risa o cuál vale vas a cobrar primero.',
        date: 'Buzón abierto'
      }
    ],
    progress: {
      envelopeOpened: false,
      flowersBloomed: [],
      petalsPlucked: 0,
      notesDrawn: 0,
      scratchedIds: [],
      vouchersRedeemed: 0,
      petInteractions: 0,
      runnerBest: 0,
      bubbleBest: 0,
      memoryWon: false,
      wordSearchWon: false,
      constellationDone: false
    }
  };

  function deepClone(obj) { return JSON.parse(JSON.stringify(obj)); }

  function mergeDefaults(saved, defaults) {
    if (!saved || typeof saved !== 'object') return deepClone(defaults);
    const out = deepClone(defaults);
    for (const key of Object.keys(defaults)) {
      if (saved[key] !== undefined) {
        if (typeof defaults[key] === 'object' && !Array.isArray(defaults[key]) && defaults[key] !== null) {
          out[key] = Object.assign({}, defaults[key], saved[key]);
        } else {
          out[key] = saved[key];
        }
      }
    }
    return out;
  }

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return deepClone(DEFAULT_DATA);
      return mergeDefaults(JSON.parse(raw), DEFAULT_DATA);
    } catch (e) {
      return deepClone(DEFAULT_DATA);
    }
  }

  function saveData(data) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e) {}
  }

  function updateData(mutator) {
    const data = loadData();
    mutator(data);
    saveData(data);
    return data;
  }

  function resetData() {
    const fresh = deepClone(DEFAULT_DATA);
    saveData(fresh);
    return fresh;
  }

  function computeProgressPercent(data) {
    const p = data.progress;
    let score = 0;
    const total = 8;
    if (p.envelopeOpened) score++;
    if (p.flowersBloomed.length >= 2) score++;
    if (p.notesDrawn >= 1 || p.petalsPlucked >= 3) score++;
    if (p.scratchedIds.length >= 1) score++;
    if (p.vouchersRedeemed >= 1) score++;
    if (p.petInteractions >= 2) score++;
    if (p.runnerBest >= 8 || p.bubbleBest >= 15 || p.memoryWon || p.wordSearchWon) score++;
    if (p.constellationDone) score++;
    return Math.round((score / total) * 100);
  }

  global.RinconData = {
    DEFAULT_DATA,
    load: loadData,
    save: saveData,
    update: updateData,
    reset: resetData,
    getProgressPercent: computeProgressPercent
  };
})(window);
