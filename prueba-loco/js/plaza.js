// La plaza del mercado: el paseo, la llegada del loco, el discurso, el silencio y el trueno.

// ---------- Plano de la plaza (coordenadas sobre la vista de 1600 × 900) ----------
const SUELO_PLAZA = [
  [20, 545], [320, 462], [372, 470], [372, 505], [500, 500], [640, 470], [665, 400], [665, 335],
  [945, 335], [945, 400], [965, 470], [1100, 492], [1255, 480], [1262, 440], [1300, 420],
  [1345, 540], [1330, 590], [1295, 605], [1000, 618], [996, 628], [995, 765], [990, 790], [988, 900],
  [617, 900], [614, 790], [608, 640], [600, 612], [300, 604], [150, 598], [20, 590]
];
const BLOQUES_PLAZA = [
  [372, 300, 262, 200],    // puestos de arriba a la izquierda
  [962, 300, 300, 185],    // puestos de arriba a la derecha
  [345, 455, 30, 24],      // farola izquierda
  [315, 640, 290, 160],    // puestos de abajo a la izquierda
  [996, 628, 300, 160],    // puestos de abajo a la derecha
  [942, 786, 22, 18],      // base de la farola de abajo
  [258, 612, 26, 20],      // árbol izquierdo
  [1308, 606, 26, 20]      // árbol derecho
];
CAPAS.plaza = [{"n": "plaza_farola_abajo", "x": 1484, "y": 1004, "base": 1280}, {"n": "plaza_farola_izq", "x": 544, "y": 537, "base": 765}, {"n": "plaza_farola_der", "x": 1955, "y": 537, "base": 765}, {"n": "plaza_arbol_izq", "x": 328, "y": 771, "base": 1005}, {"n": "plaza_arbol_der", "x": 1992, "y": 771, "base": 995}];
const FAROLAS_PLAZA = [[360, 352], [1241, 352], [953, 658]];

// ---------- Notas del profe (explicaciones opcionales) ----------
const NOTAS = {
  linterna: 'Una linterna encendida a pleno día recuerda a Diógenes, el filósofo cínico, que recorría Atenas con un candil en pleno día diciendo «busco un hombre». Buscar con luz lo que nadie ve.',
  matado: 'Ojo: no es un asesinato literal, y tampoco dice solo que Dios «no existe». Habla de una creencia: la fe en Dios, que sostenía la verdad, el bien y el sentido de la vida, ha dejado de funcionar. Y la hemos dejado morir nosotros.',
  horizonte: 'El horizonte es lo que nos orienta: el límite que da sentido a todo el paisaje. Borrarlo es quedarse sin un marco de valores dado de antemano.',
  sol: 'Acuérdate de Platón: el sol de la caverna es la Idea de Bien, lo que ilumina y da sentido a todo lo demás. Nietzsche usa la misma imagen al revés: hemos desencadenado la tierra de su sol.',
  arriba: 'Arriba y abajo: lo superior y lo inferior, lo valioso y lo despreciable. Si cae el fundamento, cae también la jerarquía de valores. Ese vértigo tiene nombre: nihilismo.',
  sepultureros: 'Los sepultureros son quienes siguen con los ritos de un Dios que ya no vive en la cultura. Y la «putrefacción» dice que el proceso es lento: una creencia muerta tarda mucho en descomponerse del todo.',
  dioses: 'Aquí asoma el superhombre: el ser humano capaz de crear sus propios valores en lugar de recibirlos hechos. Nietzsche lo desarrollará en «Así habló Zaratustra».',
  historia: 'La muerte de Dios no es solo una pérdida: también es una oportunidad. Abre una época en la que el ser humano tendrá que crear sus valores. Nietzsche lo llama transvaloración de todos los valores.',
  pronto: 'Como en el §343: el acontecimiento es tan grande que la noticia todavía no ha llegado. La gente sigue viviendo como si nada, pero todo lo que se apoyaba en esa fe, empezando por la moral, acabará cayendo.'
};

class PlazaScene extends EscenaBase {
  constructor() { super('plaza'); }

  create() {
    this.yendo = false;
    this.bloqueado = false;
    this.montar({ fondo: 'plaza', suelo: SUELO_PLAZA, bloques: BLOQUES_PLAZA, elipses: [[797, 575, 155, 70]], yo: [812, 870, 'arriba'] });

    this.tendero = this.npc('tendero', ...P(470, 525), 'abajo');
    this.vecina = this.npc('vecina', ...P(610, 560), 'derecha');
    this.caballero = this.npc('caballero', ...P(1080, 525), 'izquierda');
    this.loco = null;

    // Luz: frío, bruma que borra el horizonte, farolas y la linterna del loco
    this.frio = this.add.rectangle(-100, -100, 1480, 920, 0x8fb4ff, 0).setOrigin(0).setScrollFactor(0).setDepth(6001).setBlendMode(Phaser.BlendModes.MULTIPLY);
    this.horizonte = this.add.image(-100, -100, 'bruma_arriba').setOrigin(0).setScrollFactor(0).setDepth(6002).setAlpha(0).setDisplaySize(1480, 480);
    this.farolas = FAROLAS_PLAZA.map(([x, y]) => this.luz(x, y, 1.1, 0));
    this.luzLinterna = this.add.image(0, 0, 'halo').setDepth(6004).setBlendMode(Phaser.BlendModes.ADD).setScale(1.6).setAlpha(0);
    this.crearBrujula();

    this.fase = 'paseo';
    this.hablados = new Set();
    const libre = () => this.fase !== 'loco' && this.fase !== 'perdido';
    this.puntos = [
      { quien: this.tendero, texto: 'hablar con el tendero', accion: () => this.hablarTendero(), activo: libre },
      { quien: this.vecina, texto: 'hablar con la vecina', accion: () => this.hablarVecina(), activo: libre },
      { quien: this.caballero, texto: 'hablar con el caballero', accion: () => this.hablarCaballero(), activo: libre },
      { x: 800, y: 475, r: 120, texto: 'mirar la iglesia', accion: () => this.mirarIglesia(), activo: () => this.fase === 'paseo' },
      { x: 797, y: 656, r: 130, texto: 'mirar la fuente', accion: () => this.decir(['La fuente de la plaza. El agua cae igual que todos los días. Las palomas se pelean por las migas del pan.']), activo: () => this.fase === 'paseo' }
    ];

    // Cada fotograma: la luz sigue a la linterna, y la brújula gira
    this.porFotograma = () => {
      if (this.loco && this.luzLinterna.alpha > 0) this.luzLinterna.setPosition(this.loco.x + (this.loco.dir === 'izquierda' ? -36 : 36), this.loco.y - 40);
    };

    Sonido.iniciar();
    Sonido.callar(0.3);
    Sonido.ambiente('mercado', 0.8, 2.5);
    Sonido.ambiente('fuente', 0.6, 2.5);
    this.time.delayedCall(700, () => this.decir([
      'Mediodía. Día de mercado. La plaza huele a pan, a fruta madura y a piedra caliente.',
      'Hace sol. Hace tanto sol que nadie ha encendido las farolas desde el invierno.'
    ], () => this.objetivo('Da una vuelta por el mercado. Habla con la gente.')));
  }

  // Brújula: la flecha marca hacia dónde te lleva «arriba»
  crearBrujula() {
    const c = this.brujula = this.add.container(1170, 150).setScrollFactor(0).setDepth(8800).setVisible(false);
    const g = this.add.graphics();
    g.fillStyle(0x14110f, 0.75).fillCircle(0, 0, 62);
    g.lineStyle(3, 0xf3e6c8, 0.9).strokeCircle(0, 0, 62);
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, r1 = i % 2 ? 50 : 44;
      g.lineStyle(2, 0xf3e6c8, 0.6).lineBetween(Math.sin(a) * r1, -Math.cos(a) * r1, Math.sin(a) * 58, -Math.cos(a) * 58);
    }
    g.fillStyle(0xe8b04a).fillTriangle(0, -46, -11, 6, 11, 6);
    g.fillStyle(0x6f6250).fillTriangle(0, 40, -11, 6, 11, 6);
    c.add(g);
    c.add(this.add.text(0, -84, '↑ = ?', { fontFamily: FUENTE, fontSize: '16px', color: '#f3e6c8' }).setOrigin(0.5));
  }

  // =====================================================================
  // EL PASEO: la gente del mercado
  // =====================================================================
  contar(quien) {
    this.hablados.add(quien);
    if (this.fase === 'paseo' && this.hablados.size >= 2) this.time.delayedCall(900, () => this.llegaElLoco());
  }

  hablarTendero() {
    if (this.fase !== 'paseo') { this.decir(['Tendero: ' + (this.fase === 'final' ? '...' : 'Mira ese. Se le ha ido la cabeza del todo.')]); return; }
    this.decir([
      'Tendero: ¡Manzanas, peras, calabazas! Del huerto a la plaza, sin pasar por la iglesia.',
      'Tendero: ¿Misa? Hace años que no piso una. Ni yo ni medio pueblo. El domingo es para dormir, que el lunes se madruga.',
      'Tendero: Mi padre rezaba antes de cada cosecha. Yo miro el cielo, sí: por si llueve.'
    ], () => { this.mirar(this.tendero, 'abajo'); this.contar('tendero'); });
  }

  hablarVecina() {
    if (this.fase !== 'paseo') { this.decir(['Vecina: ' + (this.fase === 'final' ? '...' : 'Pobre hombre. Con lo listo que era.')]); return; }
    this.decir([
      'Vecina: ¿Has visto qué día? Ni una nube. Así da gusto.',
      'Vecina: Dicen que antes la gente vivía con miedo: al infierno, al castigo, al juicio final...',
      'Vecina: Ahora ya no. Ahora sabemos más. Vivimos más tranquilos. ¿O no?'
    ], () => { this.mirar(this.vecina, 'derecha'); this.contar('vecina'); });
  }

  hablarCaballero() {
    if (this.fase !== 'paseo') { this.decir([(this.fase === 'final' ? 'Caballero: ...' : 'Caballero!: ¡Qué espectáculo! Esto hay que contarlo en el casino.')]); return; }
    this.decir([
      'Caballero: Joven, estamos en el siglo del ferrocarril y del telégrafo. La ciencia lo explica todo.',
      'Caballero: Lo de Dios estaba bien para cuando no sabíamos por qué llueve. Ya no hace falta.',
      'Caballero: Lo hemos dejado atrás, como quien deja un abrigo viejo. Y aquí seguimos, tan contentos.'
    ], () => { this.mirar(this.caballero, 'izquierda'); this.contar('caballero'); });
  }

  mirarIglesia() {
    this.decir([
      'La iglesia. La puerta está abierta, pero dentro no hay nadie. Solo el olor a cera y a piedra fría.',
      'Desde la plaza se ve el campanario. El reloj se paró hace meses y nadie lo ha arreglado.'
    ]);
  }

  // =====================================================================
  // LLEGA EL LOCO
  // =====================================================================
  llegaElLoco() {
    this.fase = 'loco';
    this.bloqueado = true;
    this.pararYo();
    this.objetivo('');
    this.loco = this.personaje('loco', ...P(30, 560), 'derecha');
    Sonido.ambiente('mercado', 0.45, 2);
    this.luzLinterna.setAlpha(0.55);
    this.cameras.main.stopFollow();
    this.cameras.main.pan(P(500, 520)[0], P(500, 520)[1], 1400, 'Sine.easeInOut');
    this.decir([
      '¿No habéis oído hablar de aquel loco que, en pleno día, encendió una linterna, corrió al mercado y gritaba sin parar...?',
      { t: 'Alguien entra corriendo en la plaza. Lleva una linterna encendida. A mediodía. A pleno sol.', nota: NOTAS.linterna }
    ], () => {
      this.caminar(this.loco, [P(330, 520), P(560, 560), P(650, 535)], 200, () => {
        this.mirar(this.loco, 'derecha');
        this.decir(['Loco!: ¡Busco a Dios! ¡Busco a Dios!'], () => this.burlas());
      });
    });
  }

  burlas() {
    // Los burlones se acercan
    this.caminar(this.caballero, [P(1000, 525), P(880, 470), P(735, 468)], 160, () => this.mirarA(this.caballero, this.loco));
    this.caminar(this.vecina, [P(615, 600)], 120, () => this.mirarA(this.vecina, this.loco));
    this.caminar(this.tendero, [P(555, 528)], 120, () => this.mirarA(this.tendero, this.loco));
    this.time.delayedCall(2600, () => this.decir([
      'Allí había muchos que no creían en Dios. El loco les hizo reír mucho.',
      'Caballero: ¿Es que se le ha perdido?',
      'Tendero: ¿Se ha extraviado como un niño pequeño?',
      'Vecina: ¿O es que se ha escondido? ¿Nos tiene miedo?',
      'Tendero!: ¡Se habrá embarcado! ¡Habrá emigrado!',
      () => Sonido.risas(),
      'Así gritaban y se reían, todos a la vez.'
    ], () => this.tuPostura()));
  }

  // Idea 2: ¿qué haces tú mientras todos se ríen?
  tuPostura() {
    const callado = this.quien === 'chica' ? 'callada' : 'callado';
    const seguir = () => {
      this.cameras.main.startFollow(this.yo, true, 0.08, 0.08);
      this.bloqueado = false;
      this.puntos.push({ quien: this.loco, r: 150, texto: 'acercarte al loco', accion: () => this.discurso1(), activo: () => this.fase === 'loco' });
      this.objetivo('Acércate al loco.');
    };
    this.elegir('Todos se ríen del loco. ¿Y tú?', [
      { texto: 'Te ríes con ellos', accion: () => { this.registry.set('postura', 'risa'); Sonido.risas();
        this.decir(['Te ríes. Es fácil reírse cuando se ríe todo el mundo.'], seguir); } },
      { texto: 'Te quedas ' + callado, accion: () => { this.registry.set('postura', 'silencio');
        this.decir(['No dices nada. Ni te ríes ni le defiendes. Miras.'], seguir); } },
      { texto: 'Le preguntas qué busca de verdad', accion: () => { this.registry.set('postura', 'pregunta');
        this.mirarA(this.yo, this.loco); this.mirarA(this.loco, this.yo);
        this.decir(['Te acercas y le preguntas, en voz baja, qué está buscando de verdad.', 'El loco te mira un segundo, muy fijo. No te contesta todavía.'], seguir); } }
    ]);
  }

  // =====================================================================
  // EL DISCURSO: la luz se va mientras habla
  // =====================================================================
  discurso1() {
    this.fase = 'discurso';
    this.objetivo('');
    this.mirarA(this.loco, this.yo);
    this.decir([
      () => Sonido.ambiente('mercado', 0.15, 2),
      'El loco salta en medio de ellos y los atraviesa con la mirada.',
      'Loco!: ¿Adónde se ha ido Dios? ¡Yo os lo voy a decir!',
      { t: 'Loco!: ¡Lo hemos matado! Vosotros y yo. Todos nosotros somos sus asesinos.', nota: NOTAS.matado },
      'Loco: Pero ¿cómo lo hemos hecho? ¿Cómo hemos podido bebernos el mar?',
      () => this.borrarHorizonte(),
      { t: 'Loco: ¿Quién nos dio la esponja para borrar el horizonte entero?', nota: NOTAS.horizonte },
      () => this.soltarSol(),
      { t: 'Loco: ¿Qué hicimos cuando desencadenamos esta tierra de su sol? ¿Hacia dónde se mueve ahora? ¿Hacia dónde nos movemos nosotros?', nota: NOTAS.sol },
      () => this.caer(),
      'Loco: ¿Lejos de todos los soles? ¿No estamos cayendo sin parar? ¿Hacia atrás, hacia los lados, hacia delante, hacia todas partes?',
      { t: 'Loco!: ¿Hay todavía un arriba y un abajo?', nota: NOTAS.arriba }
    ], () => this.perdido());
  }

  borrarHorizonte() {
    Sonido.barrido();
    Sonido.ambiente('mercado', 0.05, 3);
    this.tweens.add({ targets: this.horizonte, alpha: 0.9, duration: 2500 });
  }

  soltarSol() {
    Sonido.caidaSol();
    Sonido.ambiente('mercado', 0, 4);
    Sonido.ambiente('fuente', 0.25, 4);
    Sonido.ambiente('dron', 0.7, 4);
    Sonido.ambiente('viento', 0.4, 4);
    this.tweens.add({ targets: this.oscuridad, fillAlpha: 0.32, duration: 3000 });
    this.tweens.add({ targets: this.frio, fillAlpha: 0.25, duration: 3000 });
  }

  caer() {
    Sonido.ambiente('viento', 0.8, 3);
    Sonido.torcer(true);
    this.balanceo = this.tweens.add({ targets: this.cameras.main, rotation: { from: -0.035, to: 0.035 }, duration: 2400, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
  }

  // Idea 4: la brújula loca. Las direcciones cambian solas cada pocos segundos.
  perdido() {
    this.fase = 'perdido';
    Sonido.vertigo();
    this.time.delayedCall(2000, () => Sonido.ambiente('latido', 1, 1));
    this.brujula.setVisible(true).setScale(0);
    this.tweens.add({ targets: this.brujula, scale: 1, duration: 400, ease: 'Back.easeOut' });
    const cambiar = () => {
      const opciones = [90, 180, 270, 135, 225].filter(g => g !== this.giro);
      this.giro = Phaser.Utils.Array.GetRandom(opciones);
      Sonido.giro();
      this.tweens.add({ targets: this.brujula, rotation: Phaser.Math.DegToRad(this.giro) + Math.PI * 2 * (Math.random() < 0.5 ? 1 : -1), duration: 650, ease: 'Cubic.easeOut' });
    };
    cambiar();
    this.cambioBrujula = this.time.addEvent({ delay: 2700, loop: true, callback: cambiar });

    // El loco se va al otro lado de la fuente: hay que volver a él con el mundo girando
    this.locoListo = false;
    this.caminar(this.loco, [P(700, 462), P(905, 466), P(985, 548)], 150, () => { this.mirarA(this.loco, this.yo); this.locoListo = true; });
    this.objetivo('¿Hay todavía un arriba y un abajo? Vuelve junto al loco. La brújula marca adónde te lleva «arriba».');
    this.alMoverse = () => {
      if (this.locoListo && Phaser.Math.Distance.Between(this.yo.x, this.yo.y, this.loco.x, this.loco.y) < 120 && !this.hablando) {
        this.alMoverse = null;
        this.giro = 0;
        this.cambioBrujula.remove();
        this.tweens.add({ targets: this.brujula, scale: 0, duration: 300, onComplete: () => this.brujula.setVisible(false) });
        Sonido.ambiente('latido', 0, 1.5);
        this.discurso2();
      }
    };
  }

  discurso2() {
    this.fase = 'discurso';
    this.objetivo('');
    this.mirarA(this.loco, this.yo); this.mirarA(this.yo, this.loco);
    this.decir([
      () => { Sonido.ambiente('dron', 1, 4); Sonido.ambiente('viento', 0.9, 4); Sonido.ambiente('fuente', 0, 4);
        this.tweens.add({ targets: this.oscuridad, fillAlpha: 0.62, duration: 4000 }); this.tweens.add({ targets: this.luzLinterna, alpha: 0.95, scale: 2, duration: 4000 }); },
      'Loco: ¿No vamos errando como a través de una nada infinita? ¿No sentimos el aliento del espacio vacío?',
      'Loco: ¿No hace más frío? ¿No viene continuamente la noche, y más noche?',
      () => this.farolas.forEach((f, i) => { this.tweens.add({ targets: f, alpha: 0.75, duration: 900, delay: i * 400 }); this.time.delayedCall(i * 400, () => Sonido.farola()); }),
      'Loco: ¿No hay que encender linternas a mediodía?',
      { t: 'Loco: ¿No oímos todavía el ruido de los sepultureros que entierran a Dios? ¿No olemos todavía la putrefacción divina? También los dioses se pudren.', nota: NOTAS.sepultureros },
      () => { Sonido.golpe(); this.saltarVoz = true; this.cameras.main.shake(400, 0.006); },
      'Loco!: ¡Dios ha muerto! ¡Dios sigue muerto! ¡Y nosotros lo hemos matado!',
      'Loco: ¿Cómo nos consolaremos, los asesinos de todos los asesinos? Lo más sagrado y poderoso que tenía el mundo se ha desangrado bajo nuestros cuchillos.',
      'Loco: ¿Quién nos limpiará esta sangre? ¿Con qué agua podríamos purificarnos? ¿Qué ritos de expiación, qué juegos sagrados tendremos que inventar?',
      // Idea 6: el profe se cuela en el juego
      () => this.apareceProfe(),
      'Manuel: Perdona que me cuele. ¿Has oído lo que acaba de decir? «¿Qué juegos sagrados tendremos que inventar?»',
      'Manuel: Pues fíjate: estás jugando a uno. Si ya nadie nos da los valores hechos, habrá que crearlos nosotros. Hasta los juegos.',
      'Manuel: Sigue, sigue, que el loco no ha terminado.',
      () => this.seVaProfe(),
      { t: 'Loco: ¿No es la grandeza de este acto demasiado grande para nosotros? ¿No tendremos que convertirnos nosotros mismos en dioses, solo para parecer dignos de él?', nota: NOTAS.dioses },
      { t: 'Loco!: ¡Nunca hubo un acto más grande! Y todo el que nazca después de nosotros pertenecerá, por este acto, a una historia más alta que toda la historia habida hasta ahora.', nota: NOTAS.historia }
    ], () => this.silencio());
  }

  // El juego «se para» un momento: todo se congela y entra el profe
  apareceProfe() {
    this.tweens.pauseAll();
    Sonido.ambiente('dron', 0.15, 0.4); Sonido.ambiente('viento', 0.1, 0.4);
    Sonido.tic();
    this.congelado = this.add.rectangle(-100, -100, 1480, 920, 0xf3e6c8, 0).setOrigin(0).setScrollFactor(0).setDepth(8900).setBlendMode(Phaser.BlendModes.MULTIPLY);
    this.congelado.setFillStyle(0xb0a890, 1);
    this.cameras.main.flash(250, 243, 230, 200);
  }

  seVaProfe() {
    if (this.congelado) this.congelado.destroy();
    this.tweens.resumeAll();
    this.cameras.main.flash(200, 243, 230, 200);
    Sonido.ambiente('dron', 1, 1.5); Sonido.ambiente('viento', 0.9, 1.5);
  }

  // =====================================================================
  // EL SILENCIO, LA LINTERNA ROTA, EL RAYO Y EL TRUENO
  // =====================================================================
  silencio() {
    this.fase = 'final';
    Sonido.torcer(false);
    Sonido.callar(2.5);
    this.bloqueado = true;
    if (this.balanceo) { this.balanceo.stop(); this.tweens.add({ targets: this.cameras.main, rotation: 0, duration: 1200 }); }
    const postura = this.registry.get('postura');
    const tuyo = {
      risa: 'Por un momento, sus ojos se quedan en ti. Hace un rato tú también te reías.',
      silencio: 'Tú tampoco dices nada. Igual que antes.',
      pregunta: 'Luego te mira a ti, como si fueras el único que ha preguntado algo de verdad.'
    }[postura];
    this.decir([
      'Aquí el loco se calla y vuelve a mirar a sus oyentes. También ellos callan y le miran, extrañados.',
      ...(tuyo ? [tuyo] : []),
      () => this.romperLinterna(),
      'Al fin, arroja su linterna al suelo. El cristal salta en pedazos y la llama se apaga.',
      'Él la recoge sin mirarla.',
      { t: 'Loco: Vengo demasiado pronto. No es todavía mi tiempo.', nota: NOTAS.pronto },
      'Loco: Este acontecimiento enorme todavía está en camino. Aún no ha llegado a los oídos de los hombres.'
    ], () => this.rayoYTrueno());
  }

  romperLinterna() {
    const x = this.loco.x + (this.loco.dir === 'izquierda' ? -30 : 30), y = this.loco.y;
    this.loco.setTexture('loco_apagado', this.loco.frame.name);
    this.loco.clave = 'loco_apagado';
    Sonido.cristal();
    this.tweens.killTweensOf(this.luzLinterna);
    this.tweens.add({ targets: this.luzLinterna, alpha: 0, duration: 250 });
    for (let i = 0; i < 16; i++) {
      const t = this.add.triangle(x, y - 10, 0, 0, 6, 2, 2, 7, 0xd8e6f0, 0.9).setDepth(y + 1);
      this.tweens.add({ targets: t, x: x + Phaser.Math.Between(-60, 60), y: y + Phaser.Math.Between(-6, 22), angle: Phaser.Math.Between(-180, 180),
        duration: Phaser.Math.Between(300, 600), ease: 'Quad.easeOut' });
    }
    this.cameras.main.shake(180, 0.004);
  }

  // Idea 5: un relámpago en silencio. Hay que tocar cuando llegue el trueno.
  rayoYTrueno() {
    this.bloqueado = true;
    const destello = this.add.rectangle(-100, -100, 1480, 920, 0xeef3ff, 0).setOrigin(0).setScrollFactor(0).setDepth(8600);
    this.tweens.add({ targets: destello, fillAlpha: { from: 0.9, to: 0 }, duration: 700, ease: 'Expo.easeOut', onComplete: () => {
      this.tweens.add({ targets: destello, fillAlpha: { from: 0.5, to: 0 }, duration: 400, delay: 80 });
    } });
    this.objetivo('Un relámpago. Ni un ruido. ' + (TACTIL ? 'Toca la pantalla' : 'Pulsa E') + ' cuando oigas el trueno.');
    this.t0 = this.time.now;
    this.oido = false;
    this.esperandoTrueno = true;
    this.intentos = 0;
    const espera = Phaser.Math.Between(3600, 5200);
    this.time.delayedCall(espera, () => {
      Sonido.trueno();
      this.oido = true;
      this.tTrueno = this.time.now;
      this.time.delayedCall(5000, () => this.trasTrueno());
    });
    const pulsar = () => {
      if (!this.oido) {
        this.intentos++;
        this.flotante('Todavía no se oye nada...');
        Sonido.tic();
        return;
      }
      this.trasTrueno();
    };
    this.alPulsar = pulsar;
    this.alTocar = pulsar;
  }

  flotante(texto) {
    const t = this.add.text(640, 300, texto, { fontFamily: FUENTE, fontSize: '24px', color: '#f3e6c8', backgroundColor: '#14110fcc', padding: { x: 14, y: 8 } })
      .setOrigin(0.5).setScrollFactor(0).setDepth(9100);
    this.tweens.add({ targets: t, y: 260, alpha: 0, duration: 1400, delay: 400, onComplete: () => t.destroy() });
  }

  trasTrueno() {
    if (!this.esperandoTrueno) return;
    this.esperandoTrueno = false;
    this.alPulsar = null;
    this.alTocar = null;
    this.objetivo('');
    const seg = ((this.tTrueno - this.t0) / 1000).toFixed(1).replace('.', ',');
    this.decir([
      'Entre el rayo y el trueno han pasado ' + seg + ' segundos. El rayo ya había caído, y tú todavía no lo sabías.' +
        (this.intentos ? ' Por eso tocabas antes de tiempo.' : ''),
      'Loco: El rayo y el trueno necesitan tiempo. La luz de las estrellas necesita tiempo. Los actos necesitan tiempo para ser vistos y oídos, incluso después de hechos.',
      'Loco!: Este acto está para ellos más lejos que la más lejana de las estrellas... ¡y sin embargo lo han hecho ellos mismos!'
    ], () => this.haciaLaIglesia());
  }

  haciaLaIglesia() {
    this.bloqueado = false;
    Sonido.ambiente('viento', 0.3, 3);
    Sonido.campana(196, 0.1);
    this.tanido = this.time.addEvent({ delay: 5200, loop: true, callback: () => Sonido.campana(196, 0.1) });
    this.objetivo('Sigue al loco.');
    this.caminar(this.loco, [P(700, 430), P(805, 405), P(805, 330)], 110, () => {
      this.mirar(this.loco, 'arriba');
      this.tweens.add({ targets: this.loco, alpha: 0, duration: 700 });
      Sonido.puerta();
      this.objetivo('El loco ha entrado en la iglesia. Síguelo.');
      this.puntos.push({ x: 805, y: 345, r: 110, texto: 'entrar en la iglesia', accion: () => {
        if (this.tanido) this.tanido.remove();
        this.irA('iglesia', { n: 1 });
      }, activo: () => this.fase === 'final' });
    });
  }
}
