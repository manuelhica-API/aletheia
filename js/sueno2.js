// Sueños del capítulo 2: varias pantallas en vista lateral que Alex atraviesa una tras otra.
// Sueño A, «Los tres sueños» (con el joven Descartes): el viento · la habitación de las chispas · la biblioteca.
// Cada pantalla es una imagen ancha (2576×1104) que se escala a 720 de alto; algunas se alargan repitiendo tramos.

const DESCARTES_LADO = { andar: [0, 1, 2, 3], quieto: 4, hablar: 5, viento: 6, explicar: 7 };
const ESCALA_FONDO = 720 / 1104;

// Prejuicios que el viento obliga a soltar (la duda de lo aprendido sin examinar)
const PREJUICIOS = [
  { x: 900, texto: '«El sol gira alrededor de la Tierra. Lo ves cada día.»', soltar: true,
    bien: 'Descartes: Eso creían todos mis maestros. Y los ojos lo confirmaban cada mañana. Mira cómo se lo lleva el viento.',
    mal: 'Descartes: ¿Lo has comprobado tú, o te lo enseñaron y tus ojos parecían darte la razón?' },
  { x: 1800, texto: '«Lo dice el libro de texto, así que es verdad.»', soltar: true,
    bien: 'Descartes: A mí me llenaron la cabeza de libros desde niño. Al acabar, solo tenía más dudas que al principio.',
    mal: 'Descartes: Un libro también lo escribió alguien. ¿Has examinado tú sus razones?' },
  { x: 2700, texto: '«Si todo el mundo lo piensa, será cierto.»', soltar: true,
    bien: 'Descartes: La multitud no prueba nada. A veces una verdad la encuentra uno solo antes que todo un pueblo.',
    mal: 'Descartes: Que muchos lo crean solo prueba que muchos lo creen.' },
  { x: 3500, texto: '«ATLAS lo sabe todo. Responde mejor que yo.»', soltar: true,
    bien: 'Descartes: No sé qué es ese ATLAS. Pero si responde por ti, ¿quién está pensando?',
    mal: 'Descartes: ¿Cómo sabes que lo sabe todo? ¿Porque te lo ha dicho él?' },
  { x: 4300, texto: '«Dos más tres son cinco.»', soltar: null,
    bien: 'Descartes: Esa parece más firme: es igual despierto o dormido. Guárdala, de momento. Ya veremos si resiste una duda mayor.',
    mal: 'Descartes: Aún no tienes ningún motivo para dudar de eso. Guárdalo; quizá más adelante lo encuentres.' }
];

// Objetos de la habitación de las chispas (la duda de los sentidos)
const OBJETOS_CHISPAS = [
  { id: 'vaso', x: 250, texto: 'mirar el vaso', lineas: [
    'Un palo metido en un vaso de agua. Se ve doblado, justo donde toca el agua.',
    'Alex lo saca. Está recto. Lo vuelve a meter: doblado otra vez.',
    'Descartes: Los ojos no te mienten siempre. Pero a veces sí. Y no avisan.'
  ] },
  { id: 'vela', x: 715, texto: 'mirar la vela', lineas: [
    'Una vela de cera. Mientras la miras, se derrite: cambia de forma, de color, de olor. Ya no suena si la golpeas.',
    'Alex: Ha cambiado todo lo que veía de ella. Y sigue siendo cera.',
    'Descartes: Entonces lo que sabes de la cera no te lo dan los ojos. Lo comprende tu entendimiento.'
  ] },
  { id: 'ventana', x: 1100, texto: 'mirar por la ventana', lineas: [
    'Por la ventana, a lo lejos, una torre. Parece redonda.',
    'Descartes: Yo he visto torres que de lejos parecían redondas y de cerca eran cuadradas.',
    'Descartes: Y no es prudente fiarse del todo de quien nos ha engañado una vez.'
  ] },
  { id: 'espejo', x: 1450, texto: 'mirarse en el espejo', lineas: [
    'Alex se mira en el espejo. Su reflejo le devuelve la mirada.',
    'Por un instante, el reflejo sonríe un momento antes que él.',
    'Descartes: No mires mucho los espejos de este sueño.'
  ] }
];

// Las cuatro puertas de la biblioteca: regla de cada puerta, de izquierda a derecha
const PUERTAS_BIBLIOTECA = [
  { x: 1056, regla: 4, texto: 'Hacer recuentos tan completos que no se omita nada.' },
  { x: 1226, regla: 1, texto: 'No admitir nada como verdadero si no es evidente.' },
  { x: 1395, regla: 3, texto: 'Conducir los pensamientos por orden, de lo simple a lo complejo.' },
  { x: 1565, regla: 2, texto: 'Dividir cada dificultad en tantas partes como se pueda.' }
];

const SUENO_A = [
  { id: 'viento', clave: 'sueno_viento', archivo: 'viento.jpg', tramos: [[0, 2180], [370, 2180], [370, 2180], [370, 2576]], suelo: 594 },
  { id: 'chispas', clave: 'sueno_chispas', archivo: 'chispas.jpg', tramos: [[0, 2576]], suelo: 640 },
  { id: 'biblioteca', clave: 'sueno_biblioteca', archivo: 'biblioteca_sueno.jpg', tramos: [[0, 2576]], suelo: 612 }
];

class SuenoPantallasScene extends SuenoScene {
  constructor() { super('suenoA'); }

  init(datos) {
    this.despues = (datos && datos.despues) || { escena: 'sum', datos: { tras: 'suenoA' } };
    this.pantallas = SUENO_A;
  }

  preload() {
    this.pantallas.forEach(p => { if (!this.textures.exists(p.clave + '_src')) this.load.image(p.clave + '_src', 'assets/sueno/' + p.archivo); });
    ['chico', 'chica'].forEach(g => {
      if (!this.textures.exists('alex_lado_' + g)) this.load.spritesheet('alex_lado_' + g, 'assets/sueno/alex_lado_' + g + '.png', { frameWidth: ALEX_LADO.ancho, frameHeight: ALEX_LADO.alto });
    });
    if (!this.textures.exists('descartes_lado')) this.load.spritesheet('descartes_lado', 'assets/sueno/descartes_lado.png', { frameWidth: 280, frameHeight: 400 });
  }

  create() {
    const genero = this.registry.get('genero') === 'chica' ? 'chica' : 'chico';
    this.claveAlex = 'alex_lado_' + genero;
    if (!this.anims.exists('lado-andar-' + genero)) {
      this.anims.create({ key: 'lado-andar-' + genero, frames: this.anims.generateFrameNumbers(this.claveAlex, { frames: ALEX_LADO.andar }), frameRate: 7, repeat: -1 });
    }
    if (!this.anims.exists('descartes-andar')) {
      this.anims.create({ key: 'descartes-andar', frames: this.anims.generateFrameNumbers('descartes_lado', { frames: DESCARTES_LADO.andar }), frameRate: 7, repeat: -1 });
    }
    this.animAndar = 'lado-andar-' + genero;
    this.teclas = this.input.keyboard.createCursorKeys();
    this.teclaE = this.input.keyboard.addKey('E');
    Sonido.ambiente('sueno');
    this.montar(0);
  }

  // Compone la imagen de la pantalla (repitiendo tramos) en una textura del ancho necesario
  textura(p) {
    if (this.textures.exists(p.clave)) return this.textures.get(p.clave).getSourceImage().width;
    const img = this.textures.get(p.clave + '_src').getSourceImage();
    const ancho = Math.round(p.tramos.reduce((s, [a, b]) => s + (b - a), 0) * ESCALA_FONDO);
    const c = this.textures.createCanvas(p.clave, ancho, 720), ctx = c.getContext();
    let x = 0;
    p.tramos.forEach(([a, b]) => {
      const w = (b - a) * ESCALA_FONDO;
      ctx.drawImage(img, a, 0, b - a, 1104, x, 0, w + 1, 720);
      x += w;
    });
    c.refresh();
    return ancho;
  }

  montar(i) {
    this.tweens.killAll();
    this.time.removeAllEvents();
    this.children.removeAll(true);
    this.cameras.main.resetFX();
    this.indice = i;
    const p = this.p = this.pantallas[i];
    this.ancho = this.textura(p);
    this.add.image(0, 0, p.clave).setOrigin(0).setDepth(0);
    this.cameras.main.setBounds(0, 0, this.ancho, 720);
    Bruma.crear(this);

    this.hablando = false;
    this.eligiendo = false;
    this.bloqueado = true;
    this.saliendo = false;
    this.alAvanzar = null;
    this.viento = 0;
    this.distanciaPasos = 0;
    this.puntos = [];
    this.alex = this.add.sprite(170, p.suelo, this.claveAlex, ALEX_LADO.quieto).setOrigin(0.5, 0.97).setScale(0.45).setDepth(10);
    this.descartes = null;
    this.crearInterfaz();
    this.crearEleccion();
    this.cameras.main.fadeIn(900, 0, 0, 0);
    this['entrar_' + p.id]();
  }

  ponerDescartes(x, frame = DESCARTES_LADO.quieto, mirarIzquierda = true) {
    this.descartes = this.add.sprite(x, this.p.suelo, 'descartes_lado', frame).setOrigin(0.5, 0.97).setScale(0.45).setDepth(9).setFlipX(mirarIzquierda);
    return this.descartes;
  }

  // Descartes camina hasta x
  llevarDescartes(x, alAcabar) {
    const d = this.descartes;
    d.setFlipX(x < d.x);
    d.anims.play('descartes-andar', true);
    this.tweens.add({ targets: d, x, duration: Math.abs(x - d.x) * 6, onComplete: () => {
      d.anims.stop(); d.setFrame(DESCARTES_LADO.quieto); d.setFlipX(this.alex.x < d.x);
      if (alAcabar) alAcabar();
    } });
  }

  hablaDescartes(lineas, alFinal) {
    if (this.descartes) { this.descartes.anims.stop(); this.descartes.setFrame(DESCARTES_LADO.hablar); this.descartes.setFlipX(this.alex.x < this.descartes.x); }
    this.alex.setFlipX(this.descartes && this.descartes.x < this.alex.x);
    this.decir(lineas, () => {
      if (this.descartes && this.descartes.frame.name === DESCARTES_LADO.hablar) this.descartes.setFrame(DESCARTES_LADO.quieto);
      if (alFinal) alFinal();
    });
  }

  // ---------- Elecciones dentro del sueño ----------
  crearEleccion() {
    this.cajaElegir = this.add.rectangle(640, 300, 760, 10, 0x0d1020, 0.95).setStrokeStyle(2, 0x7c83a8).setScrollFactor(0).setDepth(55).setVisible(false);
    this.preguntaElegir = this.add.text(640, 0, '', { fontFamily: FUENTE, fontSize: '24px', color: '#f5d48a', align: 'center', wordWrap: { width: 700 } })
      .setOrigin(0.5, 0).setScrollFactor(0).setDepth(56).setVisible(false);
    this.textosElegir = [0, 1, 2].map(() => this.add.text(640, 0, '', { fontFamily: FUENTE, fontSize: '22px', color: '#e8e6f5', align: 'center', wordWrap: { width: 680 } })
      .setOrigin(0.5, 0).setScrollFactor(0).setDepth(56).setVisible(false).setInteractive({ useHandCursor: true }));
    this.textosElegir.forEach((t, i) => {
      t.on('pointerover', () => { if (this.eligiendo) { this.selElegir = i; this.pintarElegir(); } });
      t.on('pointerdown', () => { if (this.eligiendo) { this.selElegir = i; this.confirmarElegir(); } });
    });
  }

  elegir(pregunta, opciones) {
    this.eligiendo = true;
    this.opcionesElegir = opciones;
    this.selElegir = 0;
    this.pararAlex();
    this.aviso.setVisible(false);
    let y = 150;
    this.preguntaElegir.setText(pregunta).setPosition(640, y).setVisible(true);
    y += this.preguntaElegir.height + 26;
    this.textosElegir.forEach((t, i) => {
      t.setVisible(i < opciones.length);
      if (i < opciones.length) { t.setText(opciones[i].texto).setPosition(640, y); y += t.height + 18; }
    });
    this.cajaElegir.setPosition(640, (130 + y) / 2).setSize(760, y - 110).setVisible(true);
    this.pintarElegir();
  }

  pintarElegir() {
    this.textosElegir.forEach((t, i) => t.setColor(i === this.selElegir ? '#f5d48a' : '#a9a6c4').setText((i === this.selElegir ? '▸ ' : '') + this.opcionesElegir[i]?.texto));
  }

  confirmarElegir() {
    this.eligiendo = false;
    [this.cajaElegir, this.preguntaElegir, ...this.textosElegir].forEach(o => o.setVisible(false));
    Sonido.play('confirmar');
    this.opcionesElegir[this.selElegir].accion();
  }

  // ---------- Pantalla 1: el viento ----------
  entrar_viento() {
    this.alex.setFrame(ALEX_LADO.deslumbrado);
    this.prejuicios = PREJUICIOS.map(p => Object.assign({ hecho: false }, p));
    this.cargados = 4;
    this.ponerDescartes(420, DESCARTES_LADO.viento, true);
    // Papeles y hojas que vuela el viento
    this.time.addEvent({ delay: 260, loop: true, callback: () => this.hoja() });
    this.time.delayedCall(1200, () => this.decir([
      'Alex sueña. Una calle de otro siglo, de noche. Un viento furioso sopla de cara, como si quisiera echarle hacia atrás.',
      'Delante, un joven con capa y sombrero se sujeta el sombrero con una mano. Tampoco consigue avanzar.'
    ], () => this.hablaDescartes([
      'Alex: ¿Quién eres?',
      'Descartes: Alguien que también se ha perdido en este viento. Llevo días encerrado en una habitación con una estufa, pensando.',
      'Descartes: Este viento no empuja el cuerpo. Empuja todo lo que cargas sin haberlo examinado: lo que aprendiste de niño, lo que oíste, lo que todo el mundo repite.',
      'Descartes: Si quieres llegar a la iglesia, tendrás que soltar lo que no hayas comprobado tú.'
    ], () => { this.bloqueado = false; this.descartes.setFrame(DESCARTES_LADO.viento); this.ponerObjetivo('Avanza contra el viento hasta la iglesia.'); })));
  }

  hoja() {
    const cam = this.cameras.main;
    const papel = Math.random() < 0.35;
    const h = this.add.rectangle(cam.scrollX + 1320, 80 + Math.random() * 460, papel ? 26 : 12, papel ? 18 : 8, papel ? 0xe8e4d8 : 0xc77a4a, 0.9).setDepth(12);
    this.tweens.add({ targets: h, x: h.x - 1500, y: h.y + (Math.random() - 0.3) * 200, angle: 540 * (Math.random() < 0.5 ? 1 : -1),
      duration: 1600 + Math.random() * 900, onComplete: () => h.destroy() });
  }

  prejuicioEn(x) { return this.prejuicios.find(p => !p.hecho && x >= p.x); }

  plantearPrejuicio(p) {
    this.bloqueado = true;
    this.pararAlex(ALEX_LADO.deslumbrado);
    Sonido.play('papel');
    // Un papel se le pega a Alex con la opinión escrita
    const papel = this.add.rectangle(this.alex.x + 30, this.alex.y - 120, 60, 44, 0xf0ebdd).setDepth(13).setAngle(-8);
    this.papelActual = papel;
    this.descartes.setPosition(this.alex.x + 190, this.p.suelo);
    this.decir(['Una ráfaga. Alex no puede dar un paso más. Lleva encima una idea, pegada como un papel mojado:', p.texto], () => this.elegir(p.texto, [
      { texto: 'Soltarla: nunca la he examinado', accion: () => this.resolverPrejuicio(p, true) },
      { texto: 'Guardarla: es evidente', accion: () => this.resolverPrejuicio(p, false) }
    ]));
  }

  resolverPrejuicio(p, solto) {
    const papel = this.papelActual;
    const bien = p.soltar === null || solto === p.soltar;
    if (!bien) {
      Sonido.play('fallo');
      this.hablaDescartes([p.mal], () => this.elegir(p.texto, [
        { texto: 'Soltarla: nunca la he examinado', accion: () => this.resolverPrejuicio(p, true) },
        { texto: 'Guardarla: es evidente', accion: () => this.resolverPrejuicio(p, false) }
      ]));
      return;
    }
    p.hecho = true;
    if (p.soltar) {
      this.cargados--;
      Sonido.play('acierto');
      this.tweens.add({ targets: papel, x: papel.x - 900, y: papel.y - 200, angle: -720, duration: 1400, onComplete: () => papel.destroy() });
    } else {
      this.tweens.add({ targets: papel, alpha: 0, duration: 600, onComplete: () => papel.destroy() });
    }
    this.hablaDescartes([p.soltar ? p.bien : (solto ? p.mal : p.bien)], () => {
      this.bloqueado = false;
      this.descartes.setFrame(DESCARTES_LADO.viento);
      const quedan = this.prejuicios.filter(q => !q.hecho).length;
      this.ponerObjetivo(quedan ? 'Avanza contra el viento. (' + (5 - quedan) + '/5)' : 'El viento amaina. Entra en la iglesia.');
    });
  }

  // ---------- Pantalla 2: la habitación de las chispas ----------
  entrar_chispas() {
    this.vistos = new Set();
    this.ponerDescartes(560, DESCARTES_LADO.quieto, true);
    // Chispas que flotan
    for (let i = 0; i < 26; i++) {
      const c = this.add.circle(Math.random() * this.ancho, 100 + Math.random() * 450, 2 + Math.random() * 2, 0xffd27a, 0.8).setDepth(11).setBlendMode(Phaser.BlendModes.ADD);
      this.tweens.add({ targets: c, y: c.y - 40 - Math.random() * 60, alpha: 0.1, duration: 1800 + Math.random() * 2200, yoyo: true, repeat: -1, delay: Math.random() * 2000 });
    }
    this.time.delayedCall(900, () => this.hablaDescartes([
      'Dentro de la iglesia no hay iglesia: hay una habitación grande, de noche, llena de chispas que flotan como luciérnagas.',
      'Descartes: Aquí dormía yo, junto a la estufa. Y aquí empecé a desconfiar de mis ojos.',
      'Descartes: Mira las cosas de esta habitación. Todas. Luego dime si te fías de lo que ves.'
    ], () => { this.bloqueado = false; this.ponerObjetivo('Examina las cosas de la habitación. (0/4)'); }));
  }

  mirarObjeto(o) {
    this.vistos.add(o.id);
    if (this.descartes) this.descartes.setX(Phaser.Math.Clamp(o.x + 170, 200, this.ancho - 120));
    this.hablaDescartes(o.lineas, () => {
      if (o.id === 'vela') this.desbloquear(['cera']);
      if (this.vistos.size < 4) { this.ponerObjetivo('Examina las cosas de la habitación. (' + this.vistos.size + '/4)'); return; }
      this.preguntaSentidos();
    });
  }

  preguntaSentidos() {
    this.bloqueado = true;
    this.hablaDescartes(['Descartes: Ya lo has visto. Un palo, una cera, una torre, un reflejo.'], () => this.elegir('Si los sentidos nos engañan alguna vez, ¿qué debemos hacer?', [
      { texto: 'Fiarnos siempre: solo fallan de vez en cuando', accion: () => this.respuestaSentidos(false) },
      { texto: 'No fiarnos del todo de ellos', accion: () => this.respuestaSentidos(true) },
      { texto: 'Usar solo la vista, que es la que no engaña', accion: () => this.respuestaSentidos(false) }
    ]));
  }

  respuestaSentidos(bien) {
    if (!bien) {
      Sonido.play('fallo');
      this.hablaDescartes(['Descartes: ¿Y cómo sabrás cuándo es esa vez? El palo no avisa de que está recto.'], () => this.preguntaSentidos());
      return;
    }
    Sonido.play('acierto');
    this.hablaDescartes([
      'Descartes: Eso pensé yo. Es prudente no fiarse del todo de quien nos ha engañado una vez.',
      'Alex: Vale. Pero hay cosas de las que no puedo dudar. Que estoy aquí. En esta habitación. Hablando contigo.',
      'Descartes: ¿Seguro? ¿Nunca has soñado que estabas en un sitio, tan real como este?',
      'Alex: ...Ahora mismo. Estoy soñando ahora mismo.',
      'Descartes: Pues ahí lo tienes. No hay señales seguras para distinguir la vigilia del sueño.',
      'Descartes: Ven. Todavía nos queda una puerta. Bueno, cuatro.'
    ], () => {
      this.desbloquear(['sueno_vigilia']);
      this.bloqueado = false;
      this.puertaSalida = true;
      this.ponerObjetivo('Sigue a Descartes hacia la derecha.');
      this.llevarDescartes(this.ancho - 160);
    });
  }

  // ---------- Pantalla 3: la biblioteca ----------
  entrar_biblioteca() {
    this.abiertas = 0;
    this.leyoLibro = false;
    this.luces = PUERTAS_BIBLIOTECA.map(pu => this.add.rectangle(pu.x, 383, 140, 415, 0xffe2a0, 0).setDepth(2).setBlendMode(Phaser.BlendModes.ADD));
    this.ponerDescartes(980, DESCARTES_LADO.quieto, true);
    this.time.delayedCall(900, () => this.hablaDescartes([
      'Una biblioteca imposible. Estanterías que suben hasta perderse, libros que flotan, una escalera que no lleva a ninguna parte.',
      'Descartes: La tercera noche soñé con un libro. Ábrelo.'
    ], () => { this.bloqueado = false; this.ponerObjetivo('Lee el libro del atril.'); }));
  }

  leerLibro() {
    this.leyoLibro = true;
    this.hablaDescartes([
      'El libro brilla. En la página, una sola línea en latín: «Quod vitae sectabor iter?».',
      'Descartes: «¿Qué camino seguiré en la vida?». La misma pregunta que me hice yo.',
      'Descartes: Cuatro puertas, cuatro preceptos. Pocas reglas, pero que no se incumplan nunca.',
      'Descartes: Ábrelas en el orden en que hay que pensar. Lee lo que dice cada una.'
    ], () => this.ponerObjetivo('Abre las cuatro puertas en orden. (0/4)'));
  }

  leerPuerta(i) {
    const pu = PUERTAS_BIBLIOTECA[i];
    if (this.luces[i].fillAlpha > 0) { this.decir(['La puerta ya está abierta. Dentro, solo luz.']); return; }
    this.decir(['En la puerta, tallado en la madera: «' + pu.texto + '»'], () => this.elegir('«' + pu.texto + '»', [
      { texto: 'Abrir esta puerta', accion: () => this.abrirPuerta(i) },
      { texto: 'Todavía no', accion: () => {} }
    ]));
  }

  abrirPuerta(i) {
    const pu = PUERTAS_BIBLIOTECA[i];
    if (pu.regla !== this.abiertas + 1) {
      Sonido.play('pomo');
      const pistas = [
        'Descartes: Antes de nada, hay que decidir qué se admite como verdadero.',
        'Descartes: Ya sabes qué aceptar. Ahora, ¿qué haces con un problema demasiado grande?',
        'Descartes: Tienes las partes. ¿En qué orden las recorres?',
        'Descartes: Solo falta asegurarse de no haber olvidado nada.'
      ];
      this.hablaDescartes(['La puerta no cede.', pistas[this.abiertas]]);
      return;
    }
    this.abiertas++;
    Sonido.play('acierto');
    this.tweens.add({ targets: this.luces[i], fillAlpha: 0.35, duration: 700 });
    const nombres = ['La evidencia.', 'El análisis.', 'La síntesis.', 'La enumeración.'];
    if (this.abiertas < 4) {
      this.hablaDescartes(['La puerta se abre. Dentro, solo luz.', 'Descartes: ' + nombres[this.abiertas - 1]],
        () => this.ponerObjetivo('Abre las cuatro puertas en orden. (' + this.abiertas + '/4)'));
      return;
    }
    this.finSuenoA();
  }

  finSuenoA() {
    this.bloqueado = true;
    this.objetivo.setVisible(false);
    if (!this.registry.get('suenoAPuntos')) { this.registry.set('suenoAPuntos', true); Estado.sumarNota(this.registry, 'teoria', 0.4); }
    this.llevarDescartes(this.alex.x + 160, () => this.hablaDescartes([
      'La cuarta puerta se abre y la biblioteca entera se llena de luz.',
      'Descartes: Evidencia, análisis, síntesis, enumeración. Con eso me basta.',
      'Descartes: Ya sé qué camino seguiré: dudar de todo lo que pueda ponerse en duda, hasta encontrar algo que no.',
      'Alex: Ni siquiera me has dicho cómo te llamas.',
      'Descartes: René. Y tú, ¿qué camino seguirás?',
      'Antes de que Alex pueda contestar, alguien le zarandea el hombro.'
    ], () => this.despertarA()));
  }

  despertarA() {
    Sonido.ambiente(null);
    const blanco = this.add.rectangle(0, 0, 1280, 720, 0xffffff, 0).setOrigin(0).setScrollFactor(0).setDepth(60);
    this.tweens.add({ targets: blanco, fillAlpha: 1, duration: 900, onComplete: () => {
      this.cameras.main.fadeOut(500, 0, 0, 0);
      this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start(this.despues.escena, this.despues.datos));
    } });
  }

  desbloquear(ids) {
    const nuevas = ids.filter(id => CONCEPTOS[id] && Estado.anadirALista(this.registry, 'notas', id));
    nuevas.forEach(id => Estado.avisar(this.registry, 'Nueva nota: ' + CONCEPTOS[id].titulo));
  }

  // ---------- Interacciones y bucle ----------
  puntoCercano() {
    const x = this.alex.x, id = this.p.id;
    if (id === 'viento') {
      if (x > this.ancho - 330 && !this.prejuicios.some(p => !p.hecho)) return { texto: 'entrar en la iglesia', accion: () => this.pasar() };
      return null;
    }
    if (id === 'chispas') {
      const o = OBJETOS_CHISPAS.find(o => Math.abs(o.x - x) < 90);
      if (o) return { texto: o.texto, accion: () => this.mirarObjeto(o) };
      if (this.puertaSalida && x > this.ancho - 260) return { texto: 'seguir a Descartes', accion: () => this.pasar() };
      return null;
    }
    if (id === 'biblioteca') {
      if (Math.abs(x - 841) < 90) return { texto: 'leer el libro', accion: () => this.leerLibro() };
      if (!this.leyoLibro) return null;
      const i = PUERTAS_BIBLIOTECA.findIndex(pu => Math.abs(pu.x - x) < 70);
      if (i >= 0) return { texto: 'leer la puerta', accion: () => this.leerPuerta(i) };
    }
    return null;
  }

  pasar() {
    if (this.saliendo) return;
    this.saliendo = true;
    this.bloqueado = true;
    this.pararAlex();
    this.cameras.main.fadeOut(700, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => this.montar(this.indice + 1));
  }

  update(time, delta) {
    const J = Phaser.Input.Keyboard.JustDown;
    if (this.hablando) { if (J(this.teclaE)) this.siguienteLinea(); return; }
    if (this.eligiendo) {
      const n = this.opcionesElegir.length;
      if (J(this.teclas.up)) { this.selElegir = (this.selElegir + n - 1) % n; this.pintarElegir(); Sonido.play('mover'); }
      if (J(this.teclas.down)) { this.selElegir = (this.selElegir + 1) % n; this.pintarElegir(); Sonido.play('mover'); }
      if (J(this.teclaE)) this.confirmarElegir();
      return;
    }
    if (this.bloqueado) return;

    let dx = 0;
    if (this.teclas.left.isDown) dx = -1; else if (this.teclas.right.isDown) dx = 1;
    const enViento = this.p.id === 'viento';
    const fuerza = enViento ? 25 + 20 * this.cargados : 0;
    let v = 0;
    if (dx) v = dx * (enViento ? 220 : 200) - fuerza;
    else if (enViento) v = -fuerza * 0.5;
    const nx = Phaser.Math.Clamp(this.alex.x + v * delta / 1000, 120, this.ancho - 90);
    const movido = Math.abs(nx - this.alex.x) > 0.3;
    this.alex.x = nx;
    if (dx) {
      this.alex.setFlipX(dx < 0);
      if (enViento && this.cargados > 0 && dx > 0) { this.alex.anims.stop(); this.alex.setFrame(ALEX_LADO.deslumbrado); }
      else this.alex.anims.play(this.animAndar, true);
      this.distanciaPasos += Math.abs(v * delta / 1000);
      if (this.distanciaPasos > 90) { this.distanciaPasos = 0; Sonido.play('paso', { vol: 0.5 }); }
    } else {
      this.pararAlex(enViento && this.cargados > 0 ? ALEX_LADO.deslumbrado : ALEX_LADO.quieto);
    }
    // Descartes acompaña a Alex en el viento
    if (enViento && this.descartes) {
      const objetivo = Math.min(this.alex.x + 190, this.ancho - 160);
      this.descartes.x += (objetivo - this.descartes.x) * Math.min(1, delta / 400);
      this.descartes.setFlipX(false).setFrame(this.cargados > 0 ? DESCARTES_LADO.viento : DESCARTES_LADO.quieto);
    }
    this.cameras.main.scrollX = Phaser.Math.Clamp(this.alex.x - 560, 0, Math.max(0, this.ancho - 1280));

    if (enViento) {
      const p = this.prejuicioEn(this.alex.x);
      if (p) { this.plantearPrejuicio(p); return; }
    }
    const punto = this.puntoCercano();
    if (punto) {
      this.aviso.setText(Tactil.prefijo() + punto.texto).setPosition(this.alex.x, this.alex.y - this.alex.displayHeight - 10).setVisible(true);
      if (J(this.teclaE)) punto.accion();
    } else {
      this.aviso.setVisible(false);
    }
  }
}
