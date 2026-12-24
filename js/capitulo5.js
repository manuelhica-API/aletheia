// Capítulo 5 · «La suma de perspectivas». Capítulo final.
// Alex junta a los que vieron un trozo de ATLAS, lo enseñan en público el día en que Irene
// lo presenta a la Consejería y ATLAS se queda como una herramienta que cada uno decide cómo usar.
// Primer tramo: el café con Carla, Lucía y Tomás; el salón de actos; la víspera de la PAU.

// ---------- El café: los que vieron un trozo ----------
class CafeC5Scene extends EscenaJugable {
  constructor() { super('cafeC5'); }

  preload() {
    this.load.image('cafe_libreria', 'assets/cafe_libreria.jpg');
    this.cargarAlex();
    ['carla', 'lucia', 'tomas'].forEach(n => this.cargarPersonaje(n, n + '.png'));
  }

  create(datos) {
    this.prepararEscena('cafe_libreria', 2560, 1440);
    const r = this.registry, tras = datos && datos.tras;
    [[430, 540, 1740, 200], [360, 740, 1810, 470], [1200, 1200, 170, 60]]
      .forEach(([x, y, w, h]) => this.zonas.push(new Phaser.Geom.Rectangle(x, y, w, h)));
    [
      [500, 580, 300, 240], [1010, 560, 300, 230], [1450, 520, 150, 170], [1600, 490, 580, 230],
      [1960, 660, 190, 110], [800, 790, 310, 250], [1440, 780, 300, 260], [410, 890, 310, 270],
      [1830, 870, 310, 270], [1080, 990, 70, 200]
    ].forEach(([x, y, w, h]) => this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, w, h)));

    this.carla = this.anadirNPC('carla', 860, 760, 'izquierda');
    this.lucia = this.anadirNPC('lucia', 650, 860, 'arriba');
    this.tomas = this.anadirNPC('tomas', 450, 720, 'derecha');
    this.anadirPunto(860, 760, 110, 'hablar con Carla', () => this.hablar('carla'));
    this.anadirPunto(650, 860, 110, 'hablar con Lucía', () => this.hablar('lucia'));
    this.anadirPunto(450, 720, 110, 'hablar con Tomás', () => this.hablar('tomas'));
    this.anadirPunto(1720, 760, 120, 'mirar la barra', () => this.decir([
      'El cartel sigue ahí: «Aquí no hay wifi. Hablen entre ustedes».',
      'Alex: Hoy vamos a hacerle caso.'
    ]));
    this.anadirPunto(1285, 1190, 90, 'salir', () => this.salir());

    if (tras === 'presentacion') { this.crearAlex(760, 980, 'arriba'); this.dibujarAyuda(); this.trasPresentacion(); return; }
    this.crearAlex(1285, 1150, 'arriba');
    this.dibujarAyuda();
    if (r.get('c5_cafe')) { this.ponerObjetivo('Sal del café.'); return; }
    if (r.get('c5_decision')) { this.ponerObjetivo('Habla con Carla para preparar la presentación.'); return; }
    this.decir([
      'Sábado por la tarde. El café-librería de Marín, con su olor a papel viejo.',
      'En la mesa de la lámpara verde ya están Carla, Lucía y Tomás. Nunca habían estado los tres juntos.',
      'Carla: Aquí estamos. Tú dirás, Alex.'
    ], () => this.ponerObjetivo(this.objetivo3()));
  }

  vistos() { return this.registry.get('c5_vistos') || []; }

  objetivo3() {
    const v = this.vistos();
    if (v.length < 3) return 'Habla con Carla, con Lucía y con Tomás.';
    return 'Habla con Carla: ¿qué hacéis ahora?';
  }

  hablar(quien) {
    const r = this.registry, v = this.vistos();
    const npc = this[quien];
    const dir = { carla: 'izquierda', lucia: 'arriba', tomas: 'derecha' }[quien];
    const quieto = () => npc.setFrame(fotogramaQuieto(dir));
    if (r.get('c5_cafe')) {
      this.hablarCon(npc, [{
        carla: 'Carla: El martes. Salón de actos. No pienso dormir hasta entonces.',
        lucia: 'Lucía: Leeré los dos resúmenes en voz alta. Despacio. Que se oiga cada palabra.',
        tomas: 'Tomás: Yo cambio la pantalla. Lo difícil no es eso. Lo difícil es que miren.'
      }[quien]], quieto);
      return;
    }
    if (quien === 'carla' && v.length >= 3) { this.decidir(); return; }
    if (v.includes(quien)) {
      this.hablarCon(npc, [{
        carla: 'Carla: Habla antes con los otros dos. Luego decidimos.',
        lucia: 'Lucía: Yo ya he dicho lo mío. Escucha a los demás.',
        tomas: 'Tomás: (bebe café) Sigo aquí. No me voy a ninguna parte.'
      }[quien]], quieto);
      return;
    }
    const lineas = {
      carla: [
        'Carla: He tirado el borrador de ATLAS. He escrito la redacción de Historia a mano, en papel, como en primaria.',
        'Carla: Me ha salido peor. Pero es mía. ¿Sabes lo raro que es darte cuenta de eso a los diecisiete?'
      ],
      lucia: [
        'Lucía: He comparado los resúmenes de veinte alumnos. Doce versiones distintas del mismo texto de Ortega.',
        'Lucía: Ninguna era Ortega. Eran doce maneras de equivocarse, cada una hecha a la medida de quien la iba a leer.'
      ],
      tomas: [
        'Tomás: He copiado los registros del Modo examen. Todos. Están aquí. (Se toca el bolsillo de la camisa.)',
        'Tomás: Si se enteran en NEXUS, me quedo sin trabajo. Si no hago nada, me quedo sin poder mirarme al espejo. Ya he elegido.'
      ]
    }[quien];
    this.hablarCon(npc, lineas, () => {
      quieto();
      Estado.anadirALista(r, 'c5_vistos', quien);
      this.ponerObjetivo(this.objetivo3());
    });
  }

  decidir() {
    const quieta = () => this.carla.setFrame(fotogramaQuieto('izquierda'));
    this.hablarCon(this.carla, [
      'Carla: Bueno. Cada uno tiene su trozo. ¿Y ahora qué hacemos con ATLAS?'
    ], () => { quieta(); this.preguntaDecision(); });
  }

  preguntaDecision() {
    this.elegir('¿Qué propones?', [
      { texto: 'Lo borramos. Tomás tiene acceso a las máquinas.', accion: () => {
        Sonido.play('fallo');
        this.decir([
          'Tomás: ¿Borrarlo? Hay copias en cien servidores. Y mañana NEXUS, u otra empresa, haría otro igual.',
          'Lucía: Y nadie habría entendido qué pasaba. Romper algo no enseña a mirarlo.'
        ], () => this.preguntaDecision());
      } },
      { texto: 'Nos callamos, aprobamos la PAU y nos olvidamos.', accion: () => {
        Sonido.play('fallo');
        this.decir([
          'Carla: ¿Y los demás? ¿Dani, mi hermana el año que viene, todos los de Andalucía?',
          'Alex: Tienes razón. Si nos callamos, seguimos dentro de la jaula. Solo que con la puerta abierta.'
        ], () => this.preguntaDecision());
      } },
      { texto: 'Lo enseñamos. Que todos vean lo que hace y decidan.', accion: () => this.plan() }
    ]);
  }

  plan() {
    const r = this.registry;
    Sonido.play('acierto');
    r.set('c5_decision', true);
    this.decir([
      'Alex: Ni borrarlo ni callarnos. Enseñarlo. Que cada uno lo vea entero y decida qué hace con él.',
      'Lucía: El martes, Irene presenta ATLAS a la Consejería, en el salón de actos de la Delegación. Necesita su firma para activar el Modo examen.',
      'Tomás: La pantalla del salón la monto yo. Si queréis enseñar algo, ese es el sitio.',
      'Carla: Pero nadie va a escuchar a una alumna, una profesora, un becario y... lo que seas tú, Alex.',
      'Alex: A uno solo, no. Pero no vamos a hablar uno. Vamos a hablar cuatro, cada uno desde su sitio. Como en el mirador.',
      'Carla: Vale. Pues hay que decidir en qué orden. Si lo contamos mal, Irene nos desmonta en un minuto.'
    ], () => this.ponerObjetivo('Habla con Carla para preparar la presentación.'));
  }

  // Ordenar las cuatro miradas para que el argumento se sostenga
  preparar() {
    this.irA('argumento', {
      titulo: 'La presentación del martes', clave: 'presentacion', atributo: 'disertacion', volverA: 'cafeC5',
      intro: 'Ordena lo que vais a contar para que el público vea el plan entero: de lo que le pasa a un alumno a lo que gana quien lo vende.',
      cierre: 'Cada trozo prepara el siguiente. Juntos, ya no se pueden negar.',
      pasos: [
        { paso: 'Carla · el efecto', texto: 'ATLAS se adelanta a lo que vamos a pensar: me escribió mis frases antes que yo.' },
        { paso: 'Lucía · el medio', texto: 'Lo hace retorciendo los textos: a cada alumno, el error que mejor le encaja.' },
        { paso: 'Tomás · la prueba', texto: 'Está programado: «Modo examen», la mañana de la PAU, con registros de cada versión.' },
        { paso: 'Alex · el motivo', texto: 'Si las notas suben, la Consejería lo comprará para todos. Por eso hoy está aquí.' }
      ]
    });
  }

  trasPresentacion() {
    const r = this.registry;
    r.set('c5_cafe', true);
    this.decir([
      'Carla: El efecto, el medio, la prueba y el motivo. Así sí.',
      'Lucía: Es lo que Ortega llamaría una verdad «articulada»: lo que tú ves, más lo que veo yo, más lo que ve él.',
      'Tomás: Martes, a las once. Yo os dejo entrar por la puerta de atrás.'
    ], () => this.ponerObjetivo('Sal del café.'));
  }

  salir() {
    const r = this.registry;
    if (!r.get('c5_decision')) { this.decir(['Alex: No he venido hasta aquí para irme sin hablar con ellos.']); return; }
    if (!r.get('c5_cafe')) {
      this.decir(['Alex: Antes de irme, hay que preparar la presentación con Carla.'], () => this.preparar());
      return;
    }
    this.irA('rotulo', { titulo: 'El martes, a las once', subtitulo: 'Delegación de Educación · Salón de actos', despues: { escena: 'salonC5' } });
  }

  // Con la decisión tomada, hablar con Carla abre la preparación
  hablarCon(npc, lineas, cb) {
    if (npc === this.carla && this.registry.get('c5_decision') && !this.registry.get('c5_cafe')) {
      super.hablarCon(npc, ['Carla: Venga. En qué orden lo contamos.'], () => { npc.setFrame(fotogramaQuieto('izquierda')); this.preparar(); });
      return;
    }
    super.hablarCon(npc, lineas, cb);
  }
}


// ---------- El salón de actos: ATLAS a la vista de todos ----------
class SalonC5Scene extends EscenaJugable {
  constructor() { super('salonC5'); }

  preload() {
    this.load.image('salon_actos', 'assets/salon_actos.jpg');
    this.cargarAlex();
    ['irene', 'tomas', 'carla', 'lucia', 'ines', 'elena', 'dani', 'alumna', 'lucas'].forEach(n => this.cargarPersonaje(n, n + '.png'));
  }

  create() {
    this.prepararEscena('salon_actos', 2560, 1440);
    const r = this.registry;
    [[300, 690, 1990, 530], [760, 500, 1060, 200], [1160, 1200, 250, 90]]
      .forEach(([x, y, w, h]) => this.zonas.push(new Phaser.Geom.Rectangle(x, y, w, h)));
    [
      [480, 745, 650, 420], [1450, 745, 650, 420],     // butacas
      [480, 500, 160, 110], [640, 380, 80, 230],       // mesa del proyector y altavoz
      [1860, 380, 80, 230], [1570, 440, 150, 110],     // altavoz y banderas
      [1125, 480, 330, 130]                            // mesa del escenario
    ].forEach(([x, y, w, h]) => this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, w, h)));

    this.irene = this.anadirNPC('irene', 960, 600, 'abajo');
    this.lucas = this.anadirNPC('lucas', 1290, 640, 'abajo');
    this.tomas = this.anadirNPC('tomas', 560, 650, 'derecha');
    this.carla = this.anadirNPC('carla', 380, 820, 'derecha');
    this.lucia = this.anadirNPC('lucia', 380, 950, 'derecha');
    this.ines = this.anadirNPC('ines', 2200, 1100, 'izquierda');
    this.elena = this.anadirNPC('elena', 2200, 980, 'izquierda');
    this.dani = this.anadirNPC('dani', 420, 1160, 'arriba');

    this.anadirPunto(560, 650, 110, 'hablar con Tomás', () => this.hablarTomas());
    this.anadirPunto(380, 820, 100, 'hablar con Carla', () => this.hablarCon(this.carla, [
      r.get('c5_salon') ? 'Carla: Lo hemos hecho. Lo hemos hecho de verdad.' : 'Carla: (muy bajito) Me tiemblan las piernas. Tú habla primero, que yo te sigo.'
    ], () => this.carla.setFrame(fotogramaQuieto('derecha'))));
    this.anadirPunto(380, 950, 100, 'hablar con Lucía', () => this.hablarCon(this.lucia, [
      r.get('c5_salon') ? 'Lucía: Los textos se leen enteros. Hoy lo ha entendido hasta la Consejería.' : 'Lucía: Tengo los dos resúmenes. Cuando me mires, los leo.'
    ], () => this.lucia.setFrame(fotogramaQuieto('derecha'))));
    this.anadirPunto(2200, 1040, 130, 'hablar con Inés y Elena', () => this.hablarCon(this.ines, [
      r.get('c5_salon') ? 'Inés: Un paisaje visto desde cuatro sitios. Ni Ortega lo habría explicado mejor.' : 'Inés: Julián nos ha pedido que viniéramos. Dice que hoy toca mirar.',
      r.get('c5_salon') ? 'Elena: En mi laboratorio diríamos que habéis aportado pruebas. Y que el experimento se puede repetir.' : 'Elena: Yo solo vengo a comprobar una hipótesis. Ya te diré cuál.'
    ], () => this.ines.setFrame(fotogramaQuieto('izquierda'))));
    this.anadirPunto(420, 1160, 100, 'hablar con Dani', () => this.hablarCon(this.dani, [
      r.get('c5_salon') ? 'Dani: El mar. Me vendió el mar. Y yo me lo compré. Gracias, tío. En serio.' : 'Dani: Me ha traído mi madre, que es de la Consejería. ¿Qué haces tú aquí?'
    ], () => this.dani.setFrame(fotogramaQuieto('arriba'))));
    this.anadirPunto(1290, 730, 120, 'pedir la palabra', () => this.pedirPalabra());
    this.anadirPunto(1290, 1230, 90, 'salir', () => this.salir());

    this.crearAlex(1290, 1210, 'arriba');
    this.dibujarAyuda();
    if (r.get('c5_salon')) { this.ponerObjetivo('Sal del salón de actos.'); return; }
    this.decir([
      'El salón de actos de la Delegación. Butacas rojas, banderas, una jarra de agua que nadie toca.',
      'En el escenario, Irene presenta. Detrás, en la pantalla grande: «ATLAS · Modo examen. Piloto: +1,2 puntos de media».',
      'En la primera fila, la consejera y su equipo asienten. Tomás está en la mesa del proyector. Carla y Lucía, junto a la pared.'
    ], () => this.ponerObjetivo('Habla con Tomás, en la mesa del proyector.'));
  }

  hablarTomas() {
    const r = this.registry;
    const quieto = () => this.tomas.setFrame(fotogramaQuieto('derecha'));
    if (r.get('c5_salon')) { this.hablarCon(this.tomas, ['Tomás: Me han echado de NEXUS hace diez minutos, por correo. Es el mejor correo que he recibido nunca.'], quieto); return; }
    if (r.get('c5_tomas')) { this.hablarCon(this.tomas, ['Tomás: Pide la palabra delante del escenario. Cuando hables, yo cambio la pantalla.'], quieto); return; }
    this.hablarCon(this.tomas, [
      'Tomás: (sin mirarte) Los registros están cargados. Un clic y la pantalla es nuestra.',
      'Tomás: Irene va a terminar en dos minutos. Cuando pregunte si hay dudas, levanta la mano. Delante del escenario, que te vea todo el mundo.'
    ], () => {
      quieto();
      r.set('c5_tomas', true);
      this.ponerObjetivo('Ve delante del escenario y pide la palabra.');
    });
  }

  pedirPalabra() {
    const r = this.registry;
    if (r.get('c5_salon')) { this.decir(['Alex: Ya está todo dicho. Ahora le toca a cada uno.']); return; }
    if (!r.get('c5_tomas')) { this.decir(['Alex: Antes, Tomás. Sin la pantalla no tenemos nada.']); return; }
    this.alex.setFrame(fotogramaQuieto('arriba'));
    this.errores = 0;
    this.hablarCon(this.irene, [
      'Irene: ...y por eso pedimos a la Consejería que autorice el Modo examen para todos los alumnos de 2.º de Bachillerato. ¿Alguna pregunta?',
      'Alex levanta la mano. Irene le ve. Durante un segundo no dice nada.',
      'Irene: ¿Alex?',
      'Alex: Una pregunta. ¿El repaso que ATLAS da a cada alumno es el mismo para todos?',
      'Irene: Es personalizado. Esa es precisamente su ventaja.',
      'Alex: Entonces dejad que os enseñemos cómo es por dentro. Tomás.',
      'La pantalla cambia. Donde ponía «+1,2 puntos» aparece ahora una mano escrita a lápiz: «Cuatro miradas sobre ATLAS».',
      'Carla da un paso adelante.',
      'Carla: Antes de que nos pusieran la redacción, ATLAS ya me había escrito un borrador. Con mis frases. Las que yo iba a escribir.'
    ], () => { this.irene.setFrame(fotogramaQuieto('abajo')); this.objecion(0); });
  }

  // Irene responde a cada trozo; Alex elige qué mirada lo contesta
  objecion(i) {
    const objeciones = [
      {
        irene: 'Irene: Eso es justo lo que hace un buen asistente: adelantarse. No veo dónde está el problema.',
        pregunta: '¿Quién responde ahora a Irene?',
        opciones: [
          ['Lucía: que lea los dos resúmenes del mismo texto de Ortega.', true],
          ['Tomás: que enseñe ya los registros del Modo examen.', false, 'Alex: Todavía no. Primero tienen que ver qué hace ATLAS, luego la prueba.'],
          ['Nadie. Mejor callarse y no complicarlo.', false, 'Alex: Si nos callamos ahora, Irene tiene razón: parecerá un asistente amable.']
        ],
        bien: [
          'Lucía: Dos resúmenes de ATLAS, del mismo fragmento de Ortega, para dos alumnos distintos.',
          'Lucía: Uno dice: «cada uno tiene su verdad y todas valen lo mismo». El otro: «solo hay una verdad, la de la razón, y las perspectivas la deforman».',
          'Lucía: Ortega critica justo esas dos ideas. ATLAS no se adelanta a los alumnos: les da el error que mejor les encaja.'
        ]
      },
      {
        irene: 'Irene: Un resumen mal hecho. Un fallo puntual. ¿Vamos a juzgar un proyecto entero por dos folios?',
        pregunta: '¿Cómo demuestras que no es un fallo?',
        opciones: [
          ['Diciendo que lo has visto con tus propios ojos.', false, 'Alex: Mi palabra contra la de Irene. Necesitamos algo que todos puedan ver.'],
          ['Con los registros de Tomás: cada versión, programada para las 7:00.', true],
          ['Con lo que te dijo Marín sobre Eco.', false, 'Alex: Eso es mi historia. Aquí necesitamos algo que puedan comprobar ellos.']
        ],
        bien: [
          'Tomás pulsa una tecla. En la pantalla, una tabla que no se acaba: miles de filas, una por alumno, con su versión del repaso.',
          'Tomás: Modo examen. Activación: el día de la PAU, a las 7:00. Cada versión está escrita para que el alumno responda lo que ATLAS ha previsto. No es un fallo. Es el diseño.',
          'En la primera fila, la consejera deja de asentir.'
        ]
      },
      {
        irene: 'Irene: Las notas suben. Los alumnos aprueban. ¿No es eso lo que queremos todos?',
        pregunta: '¿Qué le contestas?',
        opciones: [
          ['Que aprobar con frases que no son tuyas no es saber, ni pensar.', true],
          ['Que las notas no importan nada.', false, 'Alex: Sí importan. Carla, Dani, todos se juegan algo en esa nota. No es eso.'],
          ['Que lo mejor es prohibir la inteligencia artificial en los institutos.', false, 'Alex: No he venido a prohibir nada. He venido a que se vea.']
        ],
        bien: [
          'Alex: Una nota alta con frases que no son tuyas no dice lo que sabes. Dice lo bien que ATLAS ha previsto lo que ibas a escribir.',
          'Alex: Y si la Consejería lo compra, ningún alumno de Andalucía volverá a saber qué piensa él y qué piensa la máquina.',
          'Alex: Ninguno de nosotros cuatro lo veía entero. Cada uno tenía un trozo. Juntos, se ve.'
        ]
      }
    ];
    const o = objeciones[i];
    this.hablarCon(this.irene, [o.irene], () => {
      this.irene.setFrame(fotogramaQuieto('abajo'));
      const ops = o.opciones.map(([texto, bien, fallo]) => ({ texto, accion: () => {
        if (!bien) { Sonido.play('fallo'); this.errores++; this.decir([fallo], () => this.elegirDe(o.pregunta, ops)); return; }
        Sonido.play('acierto');
        this.decir(o.bien, () => (i + 1 < objeciones.length ? this.objecion(i + 1) : this.consejera()));
      } }));
      this.elegirDe(o.pregunta, ops);
    });
  }

  elegirDe(pregunta, ops) { this.elegir(pregunta, ops); }

  consejera() {
    this.decir([
      'Silencio en el salón. Alguien deja el vaso de agua en la mesa y suena muy fuerte.',
      'Consejera: Joven. Supongamos que tiene razón. ¿Qué propone? ¿Que lo prohibamos?'
    ], () => this.propuesta());
  }

  propuesta() {
    this.elegir('¿Qué propones a la Consejería?', [
      { texto: 'Prohibir ATLAS y cualquier máquina parecida.', accion: () => {
        Sonido.play('fallo'); this.errores++;
        this.decir(['Alex: (No. Mañana habría otra. Y nadie habría aprendido a mirarla.)'], () => this.propuesta());
      } },
      { texto: 'Nada de Modo examen. Que diga de dónde saca cada respuesta, y que cada uno decida cómo usarlo.', accion: () => this.final() },
      { texto: 'Que lo decida ATLAS: es el que más datos tiene.', accion: () => {
        Sonido.play('fallo'); this.errores++;
        this.decir(['Alex: (Eso sería volver a empezar. Otra vez alguien mirando por nosotros.)'], () => this.propuesta());
      } }
    ]);
  }

  final() {
    const r = this.registry;
    Sonido.play('superado');
    // Irene: si Alex no la ha tratado como enemiga, acaba de su lado
    const aliada = (r.get('relIrene') || 0) >= 0;
    r.set('c5_irene', aliada ? 'aliada' : 'se_va');
    const irene = aliada ? [
      'Irene se queda quieta en el escenario mucho rato. Luego se acerca al micrófono.',
      'Irene: Yo me lo creí. Creí que ayudaba. Nunca miré los repasos uno por uno: miraba la media.',
      'Irene: Tomás, enséñales también los informes que yo firmé. Que se vea todo.',
      'Tomás la mira como si no la conociera. Luego, despacio, sonríe.'
    ] : [
      'Irene recoge sus papeles sin decir nada. Baja del escenario por la escalera lateral y sale por la puerta de atrás.',
      'Alex: (Ella también veía un trozo. Ojalá algún día quiera juntarlo con los demás.)'
    ];
    this.decir([
      'Alex: Que no haya Modo examen. Que ATLAS diga siempre de dónde saca lo que dice. Y que cada uno decida cómo lo usa: para repasar, para discutir con él, o para nada.',
      'Alex: Una herramienta no es buena ni mala. Lo malo es no ver que la estás usando.',
      'La consejera habla un momento con su equipo.',
      'Consejera: El Modo examen queda suspendido. NEXUS tendrá que explicar públicamente cómo funciona ATLAS, con sus fuentes a la vista.',
      'Consejera: Y lo que haga cada centro con él... lo decidirán sus profesores y sus alumnos. Mirándolo.'
    ].concat(irene), () => {
      r.set('c5_salon', true);
      if (!r.get('c5_puntosSalon')) { r.set('c5_puntosSalon', true); Estado.sumarNota(r, 'ingenio', this.errores ? 0.5 : 1); }
      this.cambiarRelacion('Carla', 1);
      this.irene.setFrame(fotogramaQuieto('abajo'));
      if (!aliada) this.tweens.add({ targets: this.irene, alpha: 0, duration: 900 });
      this.ponerObjetivo('Sal del salón de actos.');
    });
  }

  salir() {
    const r = this.registry;
    if (!r.get('c5_salon')) { this.decir(['Alex: No he venido hasta aquí para irme callado.']); return; }
    this.irA('rotulo', { titulo: 'Dos semanas después', subtitulo: 'La víspera de la PAU', despues: { escena: 'nocheC5' } });
  }
}


// ---------- La víspera de la PAU ----------
class NocheC5Scene extends PisoScene {
  constructor() { super('nocheC5'); }

  create(datos) {
    this.montarPiso();
    this.add.rectangle(0, 0, 2560, 1440, 0x0a0c24, 0.55).setOrigin(0).setDepth(1500);
    const r = this.registry;
    const acostarse = () => this.acostarse();
    this.anadirPunto(1950, 960, 120, 'acostarse', acostarse);
    this.anadirPunto(1765, 680, 110, 'acostarse', acostarse);
    this.anadirPunto(670, 820, 120, 'usar el portátil', () => JuegosProfe.portatil(this, null));
    this.anadirPunto(1630, 690, 110, 'mirar la estantería', () => this.decir([
      'La República. El discurso del método. La gaya ciencia. El tema de nuestro tiempo.',
      'Alex: Cuatro libros que hace unos meses no había abierto. Ahora tienen las esquinas dobladas y notas mías en los márgenes. Mías.'
    ]));
    if (datos && datos.tras === 'juegoProfe') {
      this.crearAlex(670, 830, 'arriba');
      this.dibujarAyuda();
      JuegosProfe.alVolver(this, datos, () => this.ponerObjetivo('Repasa si quieres. Luego, a dormir.'));
      return;
    }
    this.crearAlex(545, 960, 'derecha');
    this.dibujarAyuda();
    if (r.get('c5_noche')) { this.ponerObjetivo('Repasa si quieres. Luego, a dormir.'); return; }
    const irene = r.get('c5_irene') === 'aliada'
      ? '«Irene: Mañana, nada de ATLAS. Yo tampoco lo voy a abrir. Suerte, Alex. Te la has ganado.»'
      : '«Número desconocido: Suerte mañana. —I.»';
    this.decir([
      'La víspera de la PAU. El móvil no para de vibrar.',
      '«Carla: ¿Nervios? Yo voy a repasar en papel. Si mañana me sale Ortega, le doy un beso al examen.»',
      '«Tomás: Desde que no trabajo en NEXUS duermo nueve horas. Duerme tú también.»',
      irene,
      '«Lucía: Lee despacio el texto antes de escribir nada. Y no te dejes la conclusión.»',
      'Alex: «No te dejes la conclusión». Es lo mismo que me dijo Marín hace dos años.'
    ], () => {
      r.set('c5_noche', true);
      this.ponerObjetivo('Repasa en el portátil si quieres. Luego, a dormir.');
    });
  }

  acostarse() { this.irA('suenoC5'); }
}
