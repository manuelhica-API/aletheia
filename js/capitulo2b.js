// Capítulo 2 · Descartes (segunda parte): cafetería, biblioteca, azotea, NEXUS, sala de servidores y la noche.

// ---------- La cafetería: ATLAS en todos los móviles ----------
const MESAS_CAFETERIA = [[683, 788], [1280, 788], [1860, 788], [930, 1018], [1595, 1018], [2010, 1018]];

class CafeteriaScene extends EscenaJugable {
  constructor() { super('cafeteria'); }

  preload() {
    this.load.image('cafeteria', 'assets/cafeteria.png');
    this.cargarAlex();
    ['carla', 'dani', 'alumno', 'alumna'].forEach(n => this.cargarPersonaje(n, n + '.png'));
  }

  create() {
    this.prepararEscena('cafeteria', 2560, 1440);
    const r = this.registry;
    // El suelo es un trapecio (las paredes laterales van en diagonal): se aproxima por franjas
    for (let y = 640; y < 1190; y += 30) {
      const izq = 430 - 0.248 * (y - 450) + 45, der = 2124 + 0.248 * (y - 450) - 45;
      this.zonas.push(new Phaser.Geom.Rectangle(izq, y, der - izq, 31));
    }
    [[710, 390, 1140, 250], [280, 796, 130, 334], [260, 1040, 90, 150]]
      // Mesa con sus sillas laterales y la del fondo, y aparte la silla de delante
      .concat(...MESAS_CAFETERIA.map(([x, y]) => [[x - 150, y - 110, 300, 175], [x - 50, y + 50, 100, 115]]))
      .forEach(([x, y, w, h]) => this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, w, h)));

    this.carla = this.anadirNPC('carla', 1160, 800, 'derecha');
    this.dani = this.anadirNPC('dani', 1400, 800, 'izquierda');
    this.anadirNPC('alumno', 810, 1030, 'derecha');
    this.anadirNPC('alumna', 1050, 1030, 'izquierda');
    this.anadirNPC('alumna', 1890, 1030, 'derecha');
    this.nico = this.anadirNPC('alumno', 2130, 1030, 'izquierda');
    this.anadirNPC('alumno', 1860, 690, 'abajo');

    this.anadirPunto(1160, 800, 110, 'hablar con Carla', () => this.hablarCarla());
    this.anadirPunto(1400, 800, 110, 'hablar con Dani', () => this.hablarDani());
    this.anadirPunto(930, 1018, 200, 'mirar los móviles de esa mesa', () => this.mirarMoviles());
    this.anadirPunto(1860, 700, 130, 'mirar al chico del fondo', () => this.decir([
      'Un chico de 1.º le pregunta en voz alta a su móvil: «ATLAS, ¿me gusta Lucía?».',
      'El móvil contesta: «Sí. Desde octubre». El chico se pone rojo y asiente.',
      'Alex: ¿Y si ATLAS se equivoca? ¿Él lo sabría?'
    ]));
    this.anadirPunto(1300, 680, 140, 'pedir algo en la barra', () => this.decir([
      'En la barra, un cartel nuevo: «Pide con ATLAS y no hagas cola». Debajo, una cola enorme de gente mirando el móvil.',
      'Alex pide un bocadillo a la antigua: hablando.'
    ]));
    this.anadirPunto(2010, 1018, 200, 'jugar a las cartas con Nico', () => this.cartasNico());
    this.anadirPunto(1280, 1160, 110, 'salir de la cafetería', () => this.salir());

    this.crearAlex(1280, 1130, 'arriba');
    this.dibujarAyuda();
    if (r.get('c2_cafeteria')) { this.ponerObjetivo('Ve a la biblioteca: Marín está allí en el recreo.'); return; }
    this.decir([
      'Recreo. La cafetería está llena, pero hay un silencio raro: casi todo el mundo habla con su móvil, no entre sí.',
      'Alex: Carla y Dani, en la mesa del centro.'
    ], () => this.ponerObjetivo('Siéntate con Carla y Dani.'));
  }

  mirarMoviles() {
    this.registry.set('c2_moviles', true);
    this.decir([
      'Cuatro móviles encima de la mesa. A los cuatro les llega el mismo mensaje del grupo de clase: «¿alguien ha hecho lo de Química?».',
      'Debajo, en cada pantalla, la misma respuesta sugerida por ATLAS, palabra por palabra: «Jaja no, ATLAS lo hace en un segundo».',
      'Los cuatro pulsan «enviar» casi a la vez.',
      'Alex: Cuatro personas. Una sola respuesta.'
    ]);
  }

  hablarCarla() {
    const r = this.registry;
    if (r.get('c2_cafeteria')) {
      this.hablarCon(this.carla, ['Carla: Marín está en la biblioteca, siempre en el recreo. Dice que es el único sitio sin wifi.'], () => this.carla.setFrame(fotogramaQuieto('derecha')));
      return;
    }
    this.hablarCon(this.carla, [
      'Carla: Lo de esta mañana me ha dejado mal. Lo de Filosofía no se lo había dicho a nadie. Ni a mi madre.',
      'Carla: Solo lo pensaba. Y lo escribí una vez en un trabajo de Marín, al final, casi sin querer.',
      'Alex: Entonces ATLAS ha leído tus trabajos.',
      'Carla: Y si sabe lo que pienso... ¿cómo sé que lo que pienso es mío?'
    ], () => this.elegir('¿Qué le dices a Carla?', [
      { texto: 'Que lo dudes ya demuestra que es tuyo.', accion: () => { this.cambiarRelacion('Carla', 1); this.finCarla('Carla: ...Eso suena muy a Marín. Me gusta.'); } },
      { texto: 'Pregúntaselo a ATLAS, él lo sabrá.', accion: () => { this.cambiarRelacion('Carla', -1); this.finCarla('Carla: No tiene gracia, Alex.'); } },
      { texto: 'No lo sé. Pero quiero averiguarlo.', accion: () => this.finCarla('Carla: Pues ya somos dos.') }
    ]));
  }

  finCarla(linea) {
    this.decir([linea,
      'Dani: Qué dramáticos. Yo le he pedido a ATLAS el informe de la práctica de Química y ya está entregado.',
      'Carla: Marín se ha ido a la biblioteca. Va siempre en el recreo. Deberías hablar con él, Alex. Te mira raro desde el primer día.'
    ], () => {
      this.registry.set('c2_cafeteria', true);
      this.carla.setFrame(fotogramaQuieto('derecha'));
      this.ponerObjetivo('Ve a la biblioteca: Marín está allí en el recreo.');
    });
  }

  // Minijuego opcional: «Tumba la carta»
  cartasNico() {
    const r = this.registry;
    const jugar = () => Cartas.abrir(this, (puntos, total) => this.trasCartas(puntos, total));
    if (r.get('c2_cartas')) {
      this.hablarCon(this.nico, ['Nico: ¿Otra? Siempre acaba igual: la última carta no la tumba nadie.'], () => this.elegir('¿Otra partida?', [
        { texto: 'Venga, otra.', accion: jugar },
        { texto: 'Ahora no.', accion: () => {} }
      ]));
      return;
    }
    if (r.get('c2_cartasVisto')) {
      this.hablarCon(this.nico, ['Nico: ¿La revancha?'], () => this.elegir('¿Jugar a «Tumba la carta»?', [
        { texto: 'Juego.', accion: jugar },
        { texto: 'Luego.', accion: () => {} }
      ]));
      return;
    }
    r.set('c2_cartasVisto', true);
    this.hablarCon(this.nico, [
      'Un chico de 2.º A baraja unas cartas caseras, escritas a mano. Se llama Nico.',
      'Nico: ¿Juegas? Es un juego que nos enseñó Marín el año pasado. «Tumba la carta».',
      'Nico: Cada carta dice algo que das por seguro. Tú tienes tres dudas para tumbarla: los sentidos, el sueño y el genio maligno. De menos a más fuerte.',
      'Nico: La gracia es tumbarla con la duda más pequeña que baste. Con un cañón cae cualquier cosa; eso no tiene mérito.',
      'Nico: Y hay una carta trampa. Esa no la ha tumbado nadie. Ni Marín.'
    ], () => this.elegir('¿Juegas con Nico?', [
      { texto: 'Reparte.', accion: jugar },
      { texto: 'Ahora no.', accion: () => this.decir(['Nico: Aquí estaré. El recreo es largo.']) }
    ]));
  }

  trasCartas(puntos, total) {
    const r = this.registry;
    this.nico.setFrame(fotogramaQuieto('izquierda'));
    if (puntos === null) { this.decir(['Nico: ¿Te rajas? La carta trampa te espera.']); return; }
    if (puntos < 7) {
      this.decir(['Nico: ' + String(puntos).replace('.', ',') + ' de ' + total + '. No está mal, pero se puede afinar. ¿La revancha cuando quieras?']);
      return;
    }
    if (r.get('c2_cartas')) {
      this.decir(['Nico: ' + String(puntos).replace('.', ',') + ' de ' + total + '. Tú ya juegas mejor que yo.']);
      return;
    }
    r.set('c2_cartas', true);
    this.decir([
      'Nico: ' + String(puntos).replace('.', ',') + ' de ' + total + '. Vaya. Ni yo afino tanto.',
      'Nico: Toma, quédate la carta trampa. Marín dice que el que la entiende ya no la necesita.',
      'Alex: «Ahora mismo estoy dudando». ¿Y por qué no cae?',
      'Nico: Eso pregúntaselo a él. A mí me lo explicó en la azotea y no me enteré.'
    ], () => {
      this.darObjeto('carta_trampa');
      Estado.sumarNota(r, 'teoria', 0.3);
    });
  }

  hablarDani() {
    this.hablarCon(this.dani, [
      'Dani: Mira. «ATLAS, escribe la conclusión de la práctica de Química». Hecho. Tres párrafos. Con faltas y todo, para que parezca mío.',
      'Alex: ¿Y has puesto 0,125 M?',
      'Dani: ...Ha puesto 0,8. ¿Eso está bien?',
      'Alex: Depende. ¿Lo has comprobado tú?'
    ], () => this.dani.setFrame(fotogramaQuieto('izquierda')));
  }

  salir() {
    if (!this.registry.get('c2_cafeteria')) { this.decir(['Alex: Antes, a ver qué cuentan Carla y Dani.']); return; }
    this.irA('biblioteca');
  }
}


// ---------- La biblioteca: las Meditaciones, Marín y una palabra al margen ----------
const CDU = ['0', '1', '2', '3', '5', '8', '9'];
const CDU_NOMBRES = { 0: 'Generalidades', 1: 'Filosofía. Psicología', 2: 'Religión', 3: 'Ciencias sociales', 5: 'Ciencias naturales', 8: 'Lengua. Literatura', 9: 'Geografía. Historia' };

class BibliotecaScene extends EscenaJugable {
  constructor() { super('biblioteca'); }

  preload() {
    this.load.image('biblioteca', 'assets/biblioteca.png');
    this.cargarAlex();
    this.cargarPersonaje('marin', 'marin.png');
  }

  create(datos) {
    this.prepararEscena('biblioteca', 2560, 1440);
    const r = this.registry, tras = datos && datos.tras;
    this.zonas.push(new Phaser.Geom.Rectangle(460, 490, 1840, 720), new Phaser.Geom.Rectangle(1196, 1180, 170, 60));
    [
      [470, 240, 1240, 250], [250, 300, 200, 780],
      [510, 520, 146, 430], [754, 520, 142, 430], [1004, 520, 140, 430],
      [720, 850, 140, 160], [740, 1010, 380, 190],
      [1394, 560, 320, 180], [1786, 560, 324, 180], [1400, 830, 316, 190], [1800, 830, 326, 190]
    ].forEach(([x, y, w, h]) => this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, w, h)));

    // Rótulos de la CDU en las estanterías de la pared
    CDU.forEach((c, i) => {
      const x = 480 + 87 + i * 175;
      const t = this.add.container(x, 262).setDepth(5);
      const g = this.add.graphics();
      g.fillStyle(0xfbf7ee).fillRoundedRect(-26, -16, 52, 32, 4);
      g.lineStyle(1, 0x8b6b4a).strokeRoundedRect(-26, -16, 52, 32, 4);
      t.add(g);
      t.add(this.add.text(0, 0, c, { fontFamily: 'Georgia, serif', fontSize: '22px', fontStyle: 'bold', color: '#3a2a1a' }).setOrigin(0.5));
      this.anadirPunto(x, 520, 90, 'mirar la estantería ' + c, () => this.mirarEstanteria(c));
    });

    this.marin = this.anadirNPC('marin', 1550, 770, 'arriba');
    this.anadirPunto(1550, 790, 110, 'hablar con Marín', () => this.hablarMarin());
    this.anadirPunto(990, 1000, 120, 'consultar el catálogo', () => this.catalogo());
    this.anadirPunto(1810, 470, 120, 'mirar por la ventana', () => this.decir(['Por la ventana se ve el patio. Desde aquí, los alumnos con el móvil en la mano parecen estatuas.']));
    this.anadirPunto(1280, 1150, 100, 'salir de la biblioteca', () => this.salir());

    if (tras === 'med1') this.crearAlex(1460, 790, 'derecha'); else this.crearAlex(1280, 1150, 'arriba');
    this.dibujarAyuda();
    if (tras === 'med1') { this.trasElTexto(); return; }
    const p = r.get('c2_biblio') || 0;
    if (p === 0) this.decir([
      'La biblioteca. Silencio de verdad. Ni un móvil encima de las mesas.',
      'Marín está en una mesa del fondo, leyendo un libro viejo con un lápiz en la mano.'
    ], () => this.ponerObjetivo('Habla con Marín.'));
    else this.ponerObjetivoActual();
  }

  ponerObjetivoActual() {
    const p = this.registry.get('c2_biblio') || 0;
    this.ponerObjetivo(['Habla con Marín.', 'Busca las Meditaciones de Descartes.', 'Busca las Meditaciones de Descartes.', 'Lleva el libro a Marín.', 'Sal: Marín te espera en la azotea al final de las clases.'][Math.min(p, 4)]);
  }

  hablarMarin() {
    const r = this.registry, p = r.get('c2_biblio') || 0;
    if (p === 0) {
      this.hablarCon(this.marin, [
        'Marín: ' + this.g('El dormilón', 'La dormilona') + ' de la sesión. ¿Has soñado algo interesante?',
        'Alex: Con un tal René. Y con cuatro puertas.',
        'Marín levanta la vista del libro. Por primera vez, parece sorprendido.',
        'Marín: Descartes tuvo tres sueños una noche de 1619. Dicen que de ahí salió todo.',
        'Marín: Esta mañana ATLAS ha dicho lo que ibas a pensar. ¿Sabes quién imaginó algo parecido hace casi cuatrocientos años?',
        'Marín: Búscalo. Meditaciones metafísicas, Meditación primera. Está en esta biblioteca. Sin preguntarle a ATLAS dónde.'
      ], () => { r.set('c2_biblio', 1); this.ponerObjetivoActual(); });
      return;
    }
    if (p < 3) { this.hablarCon(this.marin, ['Marín: El catálogo te dirá dónde. O tu cabeza, si sabes cómo se ordenan los libros.']); return; }
    if (p === 3) {
      this.hablarCon(this.marin, [
        'Marín abre el libro por la Meditación primera. Se detiene un segundo en el margen, donde alguien escribió «Eco». No dice nada.',
        'Marín: Léelo conmigo. Fíjate en cómo va subiendo la duda: primero los sentidos, luego el sueño, y al final...'
      ], () => this.irA('subrayar', {
        texto: 'desc_med1', preguntas: SUBRAYAR_MED1, titulo: 'Meditaciones metafísicas, I',
        cierre: 'La duda sube un escalón cada vez: sentidos, sueño, genio maligno.',
        clave: 'med1', atributo: 'teoria', volverA: 'biblioteca'
      }));
      return;
    }
    this.hablarCon(this.marin, ['Marín: A última hora, en la azotea. Y trae dudas, no respuestas.']);
  }

  catalogo() {
    const r = this.registry, p = r.get('c2_biblio') || 0;
    if (p < 1) { this.decir(['El ordenador del catálogo. Encima, un cartel: «Clasificación Decimal Universal (CDU)».']); return; }
    if (p >= 2) { this.decir(['Catálogo: «Meditaciones metafísicas. Descartes, René. Signatura: 1 DES med».']); return; }
    this.decir([
      'Alex teclea «Descartes». La pantalla se queda en blanco y aparece la cara azul: «ATLAS: ¿Para qué buscar el libro? Te resumo las Meditaciones en tres líneas».',
      'Alex cierra la ventana. El catálogo se ha colgado.',
      'Junto al ordenador, el cartel de la CDU: los libros se ordenan por materias, cada una con un número del 0 al 9.'
    ], () => this.elegir('¿En qué estantería estarán las Meditaciones?', [
      { texto: 'En la 9: Geografía e Historia', accion: () => this.decir(['Alex: No. Es un libro antiguo, pero no es de historia: es filosofía.'], () => this.catalogoOtraVez()) },
      { texto: 'En la 1: Filosofía y Psicología', accion: () => { r.set('c2_biblio', 2); Sonido.play('acierto'); this.decir(['Alex: Filosofía. La estantería del 1.'], () => this.ponerObjetivoActual()); } },
      { texto: 'En la 2: Religión, por lo de Dios', accion: () => this.decir(['Alex: Habla de Dios, pero el libro es de filosofía.'], () => this.catalogoOtraVez()) }
    ]));
  }

  catalogoOtraVez() {
    this.elegir('¿En qué estantería estarán las Meditaciones?', [
      { texto: 'En la 1: Filosofía y Psicología', accion: () => { this.registry.set('c2_biblio', 2); this.decir(['Alex: Eso es. La del 1.'], () => this.ponerObjetivoActual()); } },
      { texto: 'En la 3: Ciencias sociales', accion: () => this.decir(['Alex: Tampoco.'], () => this.catalogoOtraVez()) }
    ]);
  }

  mirarEstanteria(c) {
    const r = this.registry, p = r.get('c2_biblio') || 0;
    if (c !== '1' || p < 1) { this.decir(['Estantería ' + c + ': ' + CDU_NOMBRES[c] + '.']); return; }
    if (p >= 3) { this.decir(['Estantería 1: Filosofía. Platón, Descartes, Nietzsche, Ortega... todos en fila.']); return; }
    this.decir([
      'Estantería 1: Filosofía. Alex recorre los lomos con el dedo: Platón, Aristóteles... Descartes.',
      'Meditaciones metafísicas. Un ejemplar viejo, con la ficha de préstamo pegada dentro.',
      'En el margen de la primera página, alguien ha escrito a lápiz una sola palabra: «Eco».',
      'La letra le resulta extrañamente familiar.'
    ], () => { r.set('c2_biblio', 3); this.darObjeto('libro_meditaciones'); this.ponerObjetivoActual(); });
  }

  trasElTexto() {
    const r = this.registry;
    this.darTexto('desc_med1');
    this.desbloquearNotas(['genio_maligno']);
    this.hablarCon(this.marin, [
      'Marín: Un genio maligno, tan poderoso como engañador, que pone todo su empeño en que te equivoques. Incluso cuando sumas dos más tres.',
      'Marín: Descartes no creía que existiera. Era una hipótesis para llevar la duda hasta el final.',
      'Alex: Pero hoy alguien ha subido a un escenario y nos ha presentado uno.',
      'Marín: Tú lo has dicho, no yo.',
      'Marín: Al final de las clases, sube a la azotea. Te enseñaré qué hizo Descartes cuando ya no podía fiarse de nada.'
    ], () => { r.set('c2_biblio', 4); this.ponerObjetivoActual(); });
  }

  salir() {
    if ((this.registry.get('c2_biblio') || 0) < 4) { this.decir(['Alex: Todavía no he hecho lo que he venido a hacer.']); return; }
    this.irA('rotulo', { titulo: 'Última hora', subtitulo: '', despues: { escena: 'azoteaC2' } });
  }
}


// ---------- La azotea al atardecer: el cogito ----------
class AzoteaC2Scene extends EscenaJugable {
  constructor() { super('azoteaC2'); }

  preload() {
    this.load.image('azotea', 'assets/azotea.png');
    this.cargarAlex();
    this.cargarPersonaje('marin', 'marin.png');
  }

  create(datos) {
    this.prepararEscena('azotea', 2560, 1440);
    const r = this.registry, tras = datos && datos.tras;
    this.zonas.push(
      new Phaser.Geom.Rectangle(385, 500, 1795, 735), new Phaser.Geom.Rectangle(385, 330, 575, 170),
      new Phaser.Geom.Rectangle(1470, 330, 710, 170), new Phaser.Geom.Rectangle(1050, 495, 110, 10)
    );
    [[845, 330, 105, 90], [660, 560, 110, 70], [1790, 520, 160, 120], [475, 780, 145, 115], [640, 1020, 85, 70], [2095, 730, 70, 60], [1840, 1020, 80, 70]]
      .forEach(([x, y, w, h]) => this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, w, h)));
    // Atardecer
    this.add.rectangle(0, 0, 2560, 1440, 0xff8a4a, 0.16).setOrigin(0).setDepth(1500).setBlendMode(Phaser.BlendModes.MULTIPLY);
    this.add.rectangle(0, 0, 2560, 1440, 0x3a2a6a, 0.18).setOrigin(0).setDepth(1500);

    this.marin = this.anadirNPC('marin', 2050, 900, 'derecha');
    this.anadirPunto(2050, 900, 130, 'hablar con Marín', () => this.hablarMarin());
    this.anadirPunto(1100, 540, 90, 'bajar por la escalera', () => this.bajar());

    if (tras === 'med2') { this.crearAlex(1940, 900, 'derecha'); this.dibujarAyuda(); this.trasElTexto(); return; }
    this.crearAlex(1100, 560, 'abajo');
    this.dibujarAyuda();
    if (r.get('c2_azotea')) { this.ponerObjetivo('Baja: a las cinco te espera Irene en NEXUS.'); return; }
    this.decir([
      'La azotea, con el sol bajando. Todo el instituto se ha ido a casa.',
      'Marín está apoyado en la barandilla del fondo, mirando la ciudad.'
    ], () => this.ponerObjetivo('Habla con Marín.'));
  }

  hablarMarin() {
    const r = this.registry;
    if (r.get('c2_azotea')) { this.hablarCon(this.marin, ['Marín: Ve. Y cuando ATLAS te diga quién eres, acuérdate de quién lo está escuchando.']); return; }
    this.hablarCon(this.marin, [
      'Marín: Descartes llegó al fondo: los sentidos engañan, no sé si sueño, quizá un genio maligno me engaña hasta en las sumas.',
      'Marín: Y justo ahí, en el fondo del pozo, encontró una cuerda.',
      'Marín: Lee. Meditación segunda.'
    ], () => this.irA('subrayar', {
      texto: 'desc_med2', preguntas: SUBRAYAR_MED2, titulo: 'Meditaciones metafísicas, II',
      cierre: 'Aunque todo sea falso, quien duda existe. Y es una cosa que piensa.',
      clave: 'med2', atributo: 'comentario', volverA: 'azoteaC2'
    }));
  }

  trasElTexto() {
    const r = this.registry;
    this.darTexto('desc_med2');
    this.desbloquearNotas(['cogito', 'criterio_verdad']);
    this.hablarCon(this.marin, [
      'Marín: Puede engañarme en todo, menos en una cosa: para engañarme, tengo que existir. Si dudo, pienso. Si pienso, existo.',
      'Marín: Pienso, luego existo. La primera verdad. Y de ella sale una regla: lo que vea con esa misma claridad y distinción, será verdadero.',
      'Alex: ATLAS ha dicho esta mañana que yo iba a responder «de nada». Que no hay nada de lo que no pueda dudar.',
      'Marín: ¿Y es verdad?',
      'Alex: ...Hay una cosa. Que estoy dudando.',
      'Marín sonríe por primera vez en dos días.',
      'Marín: Eso ATLAS no lo puede hacer por ti. Responder, sí. Dudar, no.',
      'El móvil de empresa vibra: «Irene: Hoy, 17:00, planta 4. No llegues tarde».',
      'Marín mira el móvil de reojo y no pregunta nada.'
    ], () => {
      this.elegir('Antes de irte...', [
        { texto: '¿Quién es Eco?', accion: () => this.finAzotea('Marín se queda callado mucho rato. «Alguien que dudaba mejor que nadie. Pregúntaselo a tu memoria, no a mí.»') },
        { texto: 'Gracias por lo de hoy.', accion: () => { this.cambiarRelacion('Marin', 1); this.finAzotea('Marín: No me des las gracias. Dame dudas.'); } },
        { texto: 'Tengo que irme.', accion: () => this.finAzotea('Marín: Lo sé. Cuidado con lo que cuentas allí.') }
      ]);
    });
  }

  finAzotea(linea) {
    this.decir([linea], () => { this.registry.set('c2_azotea', true); this.ponerObjetivo('Baja: a las cinco te espera Irene en NEXUS.'); });
  }

  bajar() {
    if (!this.registry.get('c2_azotea')) { this.decir(['Alex: Marín me está esperando.']); return; }
    this.irA('rotulo', { titulo: '17:00', subtitulo: 'NEXUS, planta 4', despues: { escena: 'nexusC2' } });
  }
}


// ---------- NEXUS, planta 4: Irene y Tomás ----------
class NexusC2Scene extends EscenaJugable {
  constructor() { super('nexusC2'); }

  preload() {
    this.load.image('sala', 'assets/sala_reuniones.png');
    this.cargarAlex();
    this.cargarPersonaje('irene', 'irene.png');
    this.cargarPersonaje('tomas', 'tomas.png');
  }

  create() {
    this.prepararEscena('sala', 2560, 1440);
    const r = this.registry;
    this.zonas.push(new Phaser.Geom.Rectangle(580, 510, 1410, 775));
    [[595, 425, 250, 175], [585, 715, 85, 120], [920, 765, 740, 320], [995, 630, 585, 140], [995, 980, 585, 190], [1855, 385, 140, 215]]
      .forEach(([x, y, w, h]) => this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, w, h)));
    this.irene = this.anadirNPC('irene', 1880, 900, 'izquierda');
    this.tomas = this.anadirNPC('tomas', 880, 1180, 'arriba');
    this.anadirPunto(1880, 900, 130, 'hablar con Irene', () => this.hablarIrene());
    this.anadirPunto(880, 1180, 120, 'hablar con Tomás', () => this.hablarTomas());
    this.anadirPunto(610, 1000, 100, 'salir', () => this.salir());
    this.crearAlex(660, 960, 'derecha');
    this.dibujarAyuda();
    const p = r.get('c2_nexus') || 0;
    if (p === 0) this.decir(['Planta 4. Irene te espera junto a la ventana. Tomás finge que ordena papeles en una esquina.'], () => this.ponerObjetivo('Habla con Irene.'));
    else this.ponerObjetivo(p === 1 ? 'Habla con Tomás antes de irte.' : 'Baja a la planta -1 con la tarjeta de Tomás.');
  }

  hablarIrene() {
    const r = this.registry;
    if ((r.get('c2_nexus') || 0) >= 1) { this.hablarCon(this.irene, ['Irene: Mañana quiero ese informe. Y Alex: no vuelvas a dormirte en una presentación mía.']); return; }
    this.hablarCon(this.irene, [
      'Irene: Te has dormido en mitad de la demostración. Delante de las familias.',
      'Irene: Pero ATLAS ha acertado contigo. Como con todos. Eso es lo que importa.',
      'Irene: Te necesito para la siguiente fase. Que 2.º B use ATLAS para todo: deberes, trabajos, exámenes de prueba. Tú eres uno de ellos. Si tú lo usas, lo usarán.',
      'Irene: Y Marín. Hoy ha ido a la biblioteca contigo, ¿verdad? ¿De qué habéis hablado?'
    ], () => this.elegir('¿Qué le cuentas a Irene?', [
      { texto: 'De Descartes. Cosas de clase.', accion: () => this.finIrene(['Irene: Descartes. Qué antiguo. ATLAS ya ha leído a Descartes, ¿sabes? Entero. En un segundo.']) },
      { texto: 'Me habló de un genio maligno que nos engaña.', accion: () => { this.cambiarTapadera(-5); this.finIrene(['Irene se queda quieta un segundo de más.', 'Irene: Qué imaginativo. Anótalo en el informe. Con detalle.']); } },
      { texto: 'No hablamos de nada.', accion: () => { this.cambiarRelacion('Irene', -1); this.finIrene(['Irene: ATLAS dice que estuvisteis veinte minutos juntos. Mucho tiempo para no hablar de nada.']); } }
    ]));
  }

  finIrene(lineas) {
    this.decir(lineas.concat(['Irene: Puedes irte. Lucas te acompaña al ascensor.']), () => {
      this.registry.set('c2_nexus', 1);
      this.irene.setFrame(fotogramaQuieto('izquierda'));
      this.ponerObjetivo('Habla con Tomás antes de irte.');
    });
  }

  hablarTomas() {
    const r = this.registry, p = r.get('c2_nexus') || 0;
    if (p === 0) { this.hablarCon(this.tomas, ['Tomás, sin levantar la vista: Ahora no. Primero Irene.']); return; }
    if (p >= 2) { this.hablarCon(this.tomas, ['Tomás: Planta -1. Cinco minutos. Ni uno más.']); return; }
    this.hablarCon(this.tomas, [
      'Tomás, muy bajo: ¿Quieres saber qué sabe ATLAS de ti? No lo que te ha dicho en el escenario. Lo que sabe.',
      'Tomás: Planta -1. La sala de servidores. Con mi tarjeta, el ascensor baja.',
      'Tomás: Yo estuve en 2.º B antes que tú. ¿Te lo había dicho? Y un día dejé de recordar cosas.',
      'Te mete una tarjeta en el bolsillo y vuelve a sus papeles como si nada.'
    ], () => { r.set('c2_nexus', 2); this.darObjeto('tarjeta_tomas'); this.ponerObjetivo('Baja a la planta -1 con la tarjeta de Tomás.'); });
  }

  salir() {
    const p = this.registry.get('c2_nexus') || 0;
    if (p === 0) { this.decir(['Alex: Irene me está esperando.']); return; }
    if (p === 1) { this.decir(['Tomás te hace una seña con la cabeza desde la esquina.']); return; }
    this.irA('servidores');
  }
}


// ---------- Planta -1: la sala de servidores de ATLAS ----------
class ServidoresScene extends EscenaJugable {
  constructor() { super('servidores'); }

  preload() {
    this.load.image('servidores', 'assets/servidores.png');
    this.cargarAlex();
  }

  create(datos) {
    this.prepararEscena('servidores', 2560, 1440);
    const r = this.registry, tras = datos && datos.tras;
    this.zonas.push(new Phaser.Geom.Rectangle(460, 450, 1840, 770));
    [
      [560, 280, 165, 220], [1830, 280, 165, 220], [1030, 400, 400, 150],
      [360, 480, 105, 310], [270, 820, 110, 310], [2096, 480, 104, 310], [2180, 820, 110, 310],
      [560, 600, 560, 160], [516, 760, 540, 130], [480, 890, 640, 230],
      [1440, 600, 556, 160], [1504, 760, 540, 130], [1440, 890, 640, 230],
      [1180, 1050, 200, 200]
    ].forEach(([x, y, w, h]) => this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, w, h)));
    // El núcleo de ATLAS late detrás del cristal
    const nucleo = this.add.graphics().setDepth(3).setBlendMode(Phaser.BlendModes.ADD);
    nucleo.fillStyle(0x6ad0ff, 0.10).fillEllipse(1270, 300, 520, 240);
    nucleo.fillStyle(0x9ae2ff, 0.10).fillEllipse(1270, 300, 220, 120);
    this.tweens.add({ targets: nucleo, alpha: 0.4, duration: 1400, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });

    this.anadirPunto(1230, 600, 140, 'mirar las pantallas', () => this.mirarPantallas());
    this.anadirPunto(960, 520, 110, 'acercarse al cristal', () => this.decir([
      'Detrás del cristal, tres columnas de luz azul unidas por tubos. Zumban. Es lo más parecido a un corazón que Alex ha visto en una máquina.',
      'Alex: Aquí está. Lo que piensa por nosotros.'
    ]));
    this.anadirPunto(1280, 990, 110, 'salir', () => this.salir());
    this.crearAlex(1280, 990, 'arriba');
    this.dibujarAyuda();
    if (tras === 'perfil') { this.trasElPerfil(); return; }
    if (r.get('c2_servidores')) { this.ponerObjetivo('Sal antes de que te vean.'); return; }
    this.decir([
      'Planta -1. Frío. Un zumbido continuo. Filas y filas de servidores con lucecitas azules y verdes.',
      'Alex: Cinco minutos, ha dicho Tomás.'
    ], () => this.ponerObjetivo('Mira las pantallas del puesto de control.'));
  }

  mirarPantallas() {
    if (this.registry.get('c2_servidores')) { this.decir(['Las pantallas siguen mostrando tu perfil. Mejor no tocar nada más.']); return; }
    const nombre = this.registry.get('nombreFalso') || this.g('Daniel Ruiz', 'Lucía Ruiz');
    this.irA('visor', {
      titulo: 'ATLAS · Perfiles · 2.º B', hora: '17:42', volverA: 'servidores', tras: 'perfil',
      paginas: [{
        tipo: 'documento', titulo: 'Perfil: ' + nombre + ' (2.º B)',
        tabla: {
          columnas: ['Pregunta', 'Respuesta prevista', 'Confianza'],
          anchos: [0.36, 0.44, 0.2],
          filas: [
            ['¿De qué no puedes dudar?', '«De nada. Todo puede ser falso»', '97 %'],
            ['¿Usarás ATLAS para los deberes?', '«Sí»', '91 %'],
            ['¿Contarás lo de Marín a NEXUS?', '«Sí, con detalle»', '88 %'],
            ['¿Recuerdas 2.º B, hace dos años?', '«No»', '99 %']
          ],
          marcada: 3
        },
        texto: 'Nota interna: perfil reutilizado. Identidad anterior: ██████. Memoria del periodo anterior: borrada (fase 1). No reactivar.'
      }, {
        tipo: 'documento', titulo: 'Proyecto ATLAS · Fases',
        cabecera: [['Fase 1', 'Recoger datos: exámenes, trabajos, mensajes'], ['Fase 2', 'Predecir las respuestas de cada alumno'], ['Fase 3', 'Responder por el alumno']],
        texto: 'Objetivo de la fase 3: que el alumno deje de notar la diferencia entre lo que piensa y lo que ATLAS responde por él.'
      }]
    });
  }

  trasElPerfil() {
    this.registry.set('c2_servidores', true);
    this.decir([
      'Alex se queda mirando la última fila: «¿Recuerdas 2.º B, hace dos años? Respuesta prevista: No. 99 %».',
      'Alex: «Perfil reutilizado». «Identidad anterior»: tachada. «Memoria borrada».',
      'La foto del sueño. El examen con su nombre de verdad. La tiza en el patio. La letra del margen de las Meditaciones, la que le resultaba familiar.',
      'Alex: No me engañaba la memoria. Me la quitaron.',
      'Al fondo, una puerta. Pasos. Alguien baja.'
    ], () => this.ponerObjetivo('Sal antes de que te vean.'));
  }

  salir() {
    if (!this.registry.get('c2_servidores')) { this.decir(['Alex: Antes quiero ver qué sabe ATLAS de mí.']); return; }
    this.irA('rotulo', { titulo: 'Esa noche', subtitulo: '', despues: { escena: 'nocheC2' } });
  }
}


// ---------- La noche: a dormir ----------
class NocheC2Scene extends PisoScene {
  constructor() { super('nocheC2'); }

  create(datos) {
    this.montarPiso();
    this.add.rectangle(0, 0, 2560, 1440, 0x0a0c24, 0.55).setOrigin(0).setDepth(1500);
    const acostarse = () => this.acostarse();
    this.anadirPunto(1950, 960, 120, 'acostarse', acostarse);
    this.anadirPunto(1765, 680, 110, 'acostarse', acostarse);
    this.anadirPunto(670, 820, 120, 'usar el portátil', () => JuegosProfe.portatil(this, { texto: 'Buscar «Eco» en internet', accion: () => this.buscarEco() }));
    if (datos && datos.tras === 'juegoProfe') {
      this.crearAlex(670, 830, 'arriba');
      this.dibujarAyuda();
      JuegosProfe.alVolver(this, datos, () => this.ponerObjetivo('Acuéstate.'));
      return;
    }
    this.crearAlex(545, 960, 'derecha');
    this.dibujarAyuda();
    const lineas = [
      'Medianoche. El piso a oscuras.',
      'Alex: ATLAS sabe lo que voy a responder. Me borraron dos años. Mi jefa quiere que convenza a mi clase de que deje de pensar.',
      'Alex: ¿De qué puedo estar seguro ya?'
    ];
    if (this.registry.get('vioReelProfe')) lineas.push('Alex: En el portátil están los juegos del profe. Igual tiene alguno de Descartes.');
    this.decir(lineas, () => this.ponerObjetivo('Acuéstate.'));
  }

  buscarEco() {
    this.decir([
      'Alex busca «Eco» en el portátil. Nada. Busca su nombre real y «2.º B». Nada.',
      'Alex: Como si no hubiera existido. Pero yo dudo de eso. Y si dudo...'
    ]);
  }

  acostarse() {
    this.decir(['Alex se tumba sin quitarse la ropa. Mira el techo. El techo parece de verdad. Todo parece de verdad.'], () => this.irA('suenoB'));
  }
}
