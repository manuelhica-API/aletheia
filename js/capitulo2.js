// Capítulo 2 · Descartes. Mañana en el piso, la calle con la parada del bus y la sesión de ATLAS en el SUM.

// ---------- La mañana: ¿estoy despierto? ----------
const PRUEBAS_VIGILIA = [
  { id: 'reloj', x: 670, y: 820, radio: 120, texto: 'mirar la hora en el portátil', lineas: [
    'La hora del portátil: 7:02. Alex aparta la vista y vuelve a mirar. 7:02.',
    'Alex: En los sueños los números cambian cada vez que los miras. Aquí no.'
  ] },
  { id: 'libro', x: 1630, y: 690, radio: 110, texto: 'leer el lomo de un libro', lineas: [
    'Alex lee el lomo de un libro, cierra los ojos y lo vuelve a leer. Pone lo mismo.',
    'Alex: En los sueños las letras se mueven. Estas se están quietas.'
  ] },
  { id: 'cajas', x: 790, y: 1100, radio: 190, texto: 'levantar una caja', lineas: [
    'Alex levanta una caja de la mudanza. Pesa lo que tiene que pesar. Le duele un poco la espalda.',
    'Alex: Dolor de espalda. Esto tiene que ser real.'
  ] }
];

class MananaC2Scene extends PisoScene {
  constructor() { super('mananaC2'); }

  create() {
    this.montarPiso();
    const r = this.registry;
    PRUEBAS_VIGILIA.forEach(p => this.anadirPunto(p.x, p.y, p.radio, p.texto, () => this.probar(p)));
    this.anadirPunto(545, 1000, 110, 'salir', () => this.salir());
    this.crearAlex(1950, 990, 'izquierda');
    this.dibujarAyuda();
    if (r.get('c2_despierto')) { this.ponerObjetivo('Sal de casa: hoy hay sesión de ATLAS en el salón de actos.'); return; }
    this.decir([
      '7:00. El despertador.',
      'Alex abre los ojos. El techo, las cajas, la luz gris de la ventana.',
      'Alex: ¿Estoy despierto?',
      'Alex: Anoche, en la cueva, también me parecía todo real. No dudé ni un segundo.',
      'Alex: Vale. Vamos a comprobarlo.'
    ], () => this.ponerObjetivo('Comprueba si estás despierto. (0/3)'));
  }

  probar(p) {
    const r = this.registry;
    const hechas = Estado.lista(r, 'c2_pruebas');
    if (hechas.includes(p.id)) { this.decir([p.lineas[p.lineas.length - 1]]); return; }
    Estado.anadirALista(r, 'c2_pruebas', p.id);
    const n = hechas.length + 1;
    this.decir(p.lineas, () => {
      if (n < 3) { this.ponerObjetivo('Comprueba si estás despierto. (' + n + '/3)'); return; }
      this.decir([
        'Todo supera las pruebas. El reloj, las letras, el peso de las cosas.',
        'Alex: Pero en el sueño de anoche ni se me ocurrió hacer pruebas. Si las hubiera hecho... ¿quién me dice que no las habría pasado también?',
        'Alex: No hay ninguna señal segura. Ninguna.',
        'El móvil vibra: «Sesión de presentación de ATLAS. Salón de actos (SUM), 8:15. Asistencia obligatoria».'
      ], () => {
        r.set('c2_despierto', true);
        this.ponerObjetivo('Sal de casa: hoy hay sesión de ATLAS en el salón de actos.');
      });
    });
  }

  salir() {
    if (!this.registry.get('c2_despierto')) { this.decir(['Alex: Antes quiero estar seguro de algo. De lo que sea.']); return; }
    this.irA('calle');
  }
}


// ---------- La calle: la parada del bus y la verja del instituto ----------
class CalleScene extends EscenaJugable {
  constructor() { super('calle'); }

  preload() {
    this.load.image('calle', 'assets/calle.png');
    this.load.image('calle_delante', 'assets/calle_delante.png');
    this.cargarAlex();
    ['carla', 'dani'].forEach(n => this.cargarPersonaje(n, n + '.png'));
  }

  create() {
    this.prepararEscena('calle', 2560, 1440);
    const r = this.registry;
    this.zonas.push(new Phaser.Geom.Rectangle(0, 600, 2560, 375), new Phaser.Geom.Rectangle(1960, 540, 220, 70));
    [
      [320, 880, 360, 40],    // base de la marquesina (por detrás se puede pasar)
      [270, 900, 24, 30],     // poste de la parada
      [735, 860, 215, 50],    // banco
      [995, 860, 60, 40],     // papelera
      [1095, 915, 40, 35],    // farola
      [110, 845, 70, 45],     // tronco del naranjo 1
      [1630, 845, 70, 45],    // tronco del naranjo 2
      [1800, 590, 30, 30],    // señal
      [1830, 860, 730, 120]   // jardinera
    ].forEach(([x, y, w, h]) => this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, w, h)));
    // Lo que tapa a Alex cuando pasa por detrás
    this.capaDelante(305, 645, 385, 285, 915).setAlpha(0.6);    // marquesina de cristal: se ve a través
    this.capaDelante(255, 670, 50, 270, 925);     // poste de la parada
    this.capaDelante(0, 520, 265, 370, 885);      // naranjo 1
    this.capaDelante(1530, 520, 265, 370, 885);   // naranjo 2
    this.capaDelante(1080, 615, 75, 340, 948);    // farola
    this.capaDelante(725, 780, 235, 130, 905);    // banco

    this.dibujarCartelAtlas();
    this.dibujarParada();

    this.carla = this.anadirNPC('carla', 2070, 640, 'abajo');
    this.dani = this.anadirNPC('dani', 1500, 930, 'izquierda');
    this.anadirPunto(2070, 640, 110, 'hablar con Carla', () => this.hablarCarla());
    this.anadirPunto(1500, 930, 100, 'hablar con Dani', () => this.hablarDani());
    this.anadirPunto(500, 800, 130, 'mirar la marquesina', () => this.decir([
      'La marquesina. En el horario, alguien ha escrito con rotulador: «¿Y si el bus no existe?».',
      'Alex: Muy gracioso. Justo hoy.'
    ]));
    this.anadirPunto(640, 620, 110, 'mirar la panadería', () => this.decir([
      'La panadería. Huele a pan recién hecho de verdad, de los que no se pueden descargar.',
      'Alex: Si esto es un sueño, está muy bien hecho.'
    ]));
    this.anadirPunto(1330, 630, 130, 'mirar el cartel', () => this.decir([
      'Un cartel enorme sobre la persiana: una cara azul sonriente y una frase: «ATLAS. Responde por ti».',
      'Alex: Responde por mí. ¿Y yo qué hago, mientras?'
    ]));
    this.anadirPunto(2070, 590, 90, 'entrar en el instituto', () => this.entrar());

    this.crearAlex(560, 920, 'derecha');
    this.dibujarAyuda();

    // El autobús se va
    if (!r.get('c2_calle')) {
      r.set('c2_calle', true);
      const bus = this.add.container(560, 1090).setDepth(5);
      const g = this.add.graphics();
      g.fillStyle(0x2f6f8f).fillRoundedRect(-280, -80, 560, 150, 18);
      g.fillStyle(0xbfd9e8).fillRect(-250, -60, 400, 54);
      g.fillStyle(0x1f2a33).fillCircle(-170, 72, 26).fillCircle(170, 72, 26);
      g.fillStyle(0xf4d06f).fillRect(210, -60, 50, 30);
      bus.add(g);
      bus.add(this.add.text(235, -45, '4', { fontFamily: FUENTE, fontSize: '22px', fontStyle: 'bold', color: '#1f2a33' }).setOrigin(0.5));
      this.tweens.add({ targets: bus, x: 3200, duration: 3500, ease: 'Sine.easeIn', delay: 400 });
      this.decir([
        'La línea 4 te deja delante del instituto. El autobús se aleja calle abajo.',
        'Alex: Calle, panadería, naranjos. Todo en su sitio.',
        'Alex: Como en un decorado bien hecho.'
      ], () => this.ponerObjetivo('Entra en el instituto.'));
    } else {
      this.ponerObjetivo('Entra en el instituto.');
    }
  }

  dibujarCartelAtlas() {
    const c = this.add.container(1333, 470).setDepth(2);
    const g = this.add.graphics();
    g.fillStyle(0x0e1a2b).fillRect(-120, -80, 240, 160);
    g.fillStyle(0x4f8fd6).fillCircle(0, -18, 34);
    g.fillStyle(0x0e1a2b).fillCircle(-12, -24, 4).fillCircle(12, -24, 4);
    g.lineStyle(4, 0x0e1a2b).beginPath().arc(0, -14, 16, 0.2, Math.PI - 0.2).strokePath();
    c.add(g);
    c.add(this.add.text(0, 32, 'ATLAS', { fontFamily: FUENTE, fontSize: '26px', fontStyle: 'bold', color: '#e8eef5' }).setOrigin(0.5));
    c.add(this.add.text(0, 58, 'Responde por ti.', { fontFamily: FUENTE, fontSize: '14px', color: '#8fb0d6' }).setOrigin(0.5));
  }

  dibujarParada() {
    const c = this.add.container(282, 672).setDepth(3);
    const g = this.add.graphics();
    g.fillStyle(0x2f6f8f).fillRoundedRect(-30, -22, 60, 44, 4);
    c.add(g);
    c.add(this.add.text(0, -8, 'BUS', { fontFamily: FUENTE, fontSize: '12px', fontStyle: 'bold', color: '#ffffff' }).setOrigin(0.5));
    c.add(this.add.text(0, 9, 'Línea 4', { fontFamily: FUENTE, fontSize: '10px', color: '#ffffff' }).setOrigin(0.5));
  }

  hablarCarla() {
    this.hablarCon(this.carla, [
      'Carla: ¡Por fin! ¿Vienes a lo de ATLAS? Salón de actos, primera hora. Van a venir hasta las familias.',
      'Carla: Mi madre dice que es «el futuro de la educación». Mi padre dice que es «el fin de la educación». Cenamos muy a gusto.',
      'Carla: Te guardo sitio. Primera fila, a la derecha.'
    ], () => this.carla.setFrame(fotogramaQuieto('abajo')));
  }

  hablarDani() {
    this.hablarCon(this.dani, [
      'Dani: ATLAS me ha dicho a qué hora salir para no esperar el bus. Cero minutos de espera. El futuro.',
      'Alex: ¿Y si te dice que no vayas a clase?',
      'Dani: Pues tendrá sus motivos.'
    ], () => this.dani.setFrame(fotogramaQuieto('izquierda')));
  }

  entrar() { this.irA('sum'); }
}


// ---------- El salón de actos (SUM): la presentación de ATLAS ----------
const SUM = {
  puerta: [1280, 1000],
  asiento: [1480, 800],
  pantalla: { x: 1090, y: 216, w: 380, h: 194 }
};

class SumScene extends EscenaJugable {
  constructor() { super('sum'); }

  preload() {
    this.load.image('sum', 'assets/sum.png');
    this.cargarAlex();
    ['carla', 'dani', 'alumno', 'alumna', 'marin', 'irene', 'lucas', 'elena'].forEach(n => this.cargarPersonaje(n, n + '.png'));
  }

  create(datos) {
    this.prepararEscena('sum', 2560, 1440);
    const r = this.registry, tras = datos && datos.tras;
    this.zonas.push(
      new Phaser.Geom.Rectangle(400, 620, 1760, 590),
      new Phaser.Geom.Rectangle(260, 800, 140, 410),
      new Phaser.Geom.Rectangle(2160, 800, 130, 410)
    );
    [
      [740, 470, 1080, 210],    // escenario
      [630, 370, 90, 230],      // altavoz izquierdo
      [1845, 370, 90, 230],     // altavoz derecho
      [1230, 640, 90, 130],     // proyector
      [480, 740, 640, 400],     // sillas de la izquierda
      [1520, 740, 600, 400],    // sillas de la derecha (menos el asiento del pasillo)
      [1150, 1040, 270, 200]    // la puerta
    ].forEach(([x, y, w, h]) => this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, w, h)));

    // Rótulo sobre la puerta
    const rot = this.add.container(1280, 1232).setDepth(4);
    const g = this.add.graphics();
    g.fillStyle(0x1f2a33).fillRoundedRect(-150, -20, 300, 40, 6);
    rot.add(g);
    rot.add(this.add.text(0, 0, 'Salón de actos (SUM)', { fontFamily: FUENTE, fontSize: '20px', fontStyle: 'bold', color: '#e8eef5' }).setOrigin(0.5));

    this.crearPantalla();
    this.oscuridad = this.add.rectangle(0, 0, 2560, 1440, 0x05070c, 0).setOrigin(0).setDepth(1500);

    const despues = tras === 'suenoA';
    // Público: compañeros sentados y profesores
    this.carla = this.anadirNPC('carla', 1560, 800, 'arriba');
    this.dani = this.anadirNPC('dani', 1640, 800, 'arriba');
    if (!despues) {
      this.anadirNPC('alumno', 996, 800, 'arriba');
      this.anadirNPC('alumna', 916, 900, 'arriba');
      this.anadirNPC('alumno', 1720, 900, 'arriba');
      this.anadirNPC('alumna', 596, 1000, 'arriba');
      this.anadirNPC('alumno', 1880, 1000, 'arriba');
      this.marin = this.anadirNPC('marin', 1470, 1180, 'arriba');
      this.elena = this.anadirNPC('elena', 2220, 960, 'izquierda');
      this.irene = this.anadirNPC('irene', 950, 560, 'abajo');
      this.lucas = this.anadirNPC('lucas', 1340, 560, 'abajo');
      this.anadirPunto(1470, 1180, 100, 'hablar con Marín', () => this.hablarCon(this.marin, [
        'Marín: Yo me quedo de pie, al fondo. Por si hay que salir corriendo.',
        'Marín: Fíjate bien en lo que hace esa máquina. No en lo que dice: en lo que hace.'
      ], () => this.marin.setFrame(fotogramaQuieto('arriba'))));
      this.anadirPunto(2220, 960, 100, 'hablar con Elena', () => this.hablarCon(this.elena, [
        'Elena: Elena Robles, Física y Química. Nos han obligado a venir a todos. Luego os veo en el laboratorio.'
      ], () => this.elena.setFrame(fotogramaQuieto('izquierda'))));
      this.anadirPunto(1640, 800, 90, 'hablar con Dani', () => this.hablarCon(this.dani, [
        'Dani: Primera fila. Quiero ver si ATLAS me puede hacer los deberes de Historia.'
      ], () => this.dani.setFrame(fotogramaQuieto('arriba'))));
      this.anadirPunto(1290, 700, 140, 'mirar la pantalla', () => this.decir([
        'En la pantalla, una cara azul que sonríe sin parar. Debajo: «Responde por ti».'
      ]));
      this.anadirPunto(SUM.asiento[0] - 50, SUM.asiento[1], 80, 'sentarte con Carla', () => this.sentarse());
    }
    this.anadirPunto(SUM.puerta[0], SUM.puerta[1], 110, 'salir del salón de actos', () => this.salir());

    if (despues) {
      this.crearAlex(SUM.asiento[0] - 40, SUM.asiento[1] + 10, 'arriba');
      this.dibujarAyuda();
      this.trasElSueno();
      return;
    }
    this.crearAlex(SUM.puerta[0], SUM.puerta[1], 'arriba');
    this.dibujarAyuda();
    this.decir([
      'El salón de actos está lleno. Familias en las últimas filas, alumnos delante, profesores de pie por los lados.',
      'En el escenario, alguien que conoces muy bien: Irene Solar. Y Lucas, a su lado, con su tablet.',
      'Alex: (Irene. Aquí. Que no se note que la conozco.)'
    ], () => this.ponerObjetivo('Siéntate con Carla: primera fila, a la derecha.'));
  }

  crearPantalla() {
    const p = SUM.pantalla;
    this.pantallaFondo = this.add.rectangle(p.x, p.y, p.w, p.h, 0x0e1a2b).setOrigin(0).setDepth(1);
    this.pantallaCapa = this.add.container(0, 0).setDepth(2);
    this.diapositiva('inicio');
  }

  diapositiva(n, a, b) {
    const p = SUM.pantalla, cx = p.x + p.w / 2, cy = p.y + p.h / 2;
    this.pantallaCapa.removeAll(true);
    const t = (dy, texto, tam, color = '#e8eef5', extra = {}) => {
      const o = this.add.text(cx, cy + dy, texto, Object.assign({ fontFamily: FUENTE, fontSize: tam + 'px', color, align: 'center', wordWrap: { width: p.w - 30 } }, extra)).setOrigin(0.5);
      this.pantallaCapa.add(o);
    };
    if (n === 'inicio') {
      const g = this.add.graphics();
      g.fillStyle(0x4f8fd6).fillCircle(cx, cy - 30, 34);
      g.fillStyle(0x0e1a2b).fillCircle(cx - 12, cy - 36, 4).fillCircle(cx + 12, cy - 36, 4);
      g.lineStyle(4, 0x0e1a2b).beginPath().arc(cx, cy - 26, 16, 0.2, Math.PI - 0.2).strokePath();
      this.pantallaCapa.add(g);
      t(28, 'ATLAS', 30, '#ffffff', { fontStyle: 'bold' });
      t(60, 'Responde por ti.', 15, '#8fb0d6');
    } else {
      t(-52, a, 15, '#8fb0d6', { fontStyle: 'bold' });
      t(14, b, 19, '#ffffff');
    }
  }

  sentarse() {
    this.bloqueado = true;   // solo durante el giro de cámara
    this.pararAlex();
    this.alex.setPosition(SUM.asiento[0] - 40, SUM.asiento[1] + 10).setDepth(SUM.asiento[1] + 10);
    this.dir = 'arriba';
    this.alex.setFrame(fotogramaQuieto('arriba'));
    this.objetivo.setVisible(false);
    this.cameras.main.stopFollow();
    this.cameras.main.pan(1280, 470, 900, 'Sine.easeInOut');
    this.tweens.add({ targets: this.oscuridad, fillAlpha: 0.45, duration: 1200 });
    this.time.delayedCall(1300, () => this.sesion());
  }

  sesion() {
    this.bloqueado = false;   // con «bloqueado» no se podría pasar el diálogo
    const lineas = [
      'Las luces bajan. En la pantalla, la cara azul sonríe.',
      'Irene: Buenos días, familias. Buenos días, 2.º B. Soy Irene Solar, de NEXUS. Hoy os presento a ATLAS.',
      'Irene: ATLAS os conoce. Ha leído vuestros exámenes, vuestros trabajos, cómo escribís, cómo dudáis. Por eso puede responder por vosotros.',
      'Irene: Vamos a probarlo. Dani Morales: piensa una pregunta de Historia. No la digas.',
      'En la pantalla aparece: «Dani va a preguntar cuándo empezó la Guerra Civil. Respuesta: 1936».',
      'Dani: ...Hala. Era esa.',
      'Aplausos en las filas de las familias.',
      'Irene: Carla Méndez. ¿Qué vas a estudiar el año que viene?',
      'En la pantalla: «Carla va a decir Medicina. Aunque duda entre Medicina y Filosofía».',
      'Carla, en voz baja: Eso no se lo he dicho a nadie.',
      'Irene te mira. Una décima de segundo, nada más. Luego, a la sala: «Una más. Alguien de los nuevos».',
      'En la pantalla: «Pregunta para Alex: ¿de qué no puedes dudar?».',
      'Y antes de que abras la boca: «Alex va a responder: de nada. Todo puede ser falso».',
      'Era exactamente lo que ibas a decir.',
      'Al fondo, Marín tose. Muy fuerte.',
      'Irene: ATLAS. Responde por ti.',
      'Aplausos. La sala a oscuras, el zumbido del proyector, la noche sin dormir...',
      'Los aplausos se alejan. Se te cierran los ojos.'
    ];
    const pasos = {
      4: ['DANI · PREGUNTA DE HISTORIA', '¿Cuándo empezó la Guerra Civil?\n1936'],
      8: ['CARLA · EL AÑO QUE VIENE', 'Medicina.\n(Duda: Filosofía)'],
      11: ['ALEX · PREGUNTA', '¿De qué no puedes dudar?'],
      12: ['ALEX VA A RESPONDER', '«De nada.\nTodo puede ser falso.»'],
      15: null
    };
    this.alAvanzar = n => {
      if (n === 15) this.diapositiva('inicio');
      else if (pasos[n]) this.diapositiva('texto', pasos[n][0], pasos[n][1]);
      if (n === 16) this.tweens.add({ targets: this.oscuridad, fillAlpha: 0.85, duration: 2500 });
    };
    this.diapositiva('inicio');
    this.decir(lineas, () => {
      this.alAvanzar = null;
      this.registry.set('c2_sesion', true);
      this.irA('suenoA');
    });
  }

  siguienteLinea() {
    super.siguienteLinea();
    if (this.alAvanzar && this.hablando) this.alAvanzar(this.indiceLinea());
  }

  indiceLinea() { return this.linea; }

  trasElSueno() {
    this.decir([
      'Alguien te zarandea. La luz encendida, el salón casi vacío.',
      'Carla: Eh. ¡Eh! Te has dormido en plena demostración. Irene Solar te ha mirado fatal.',
      'Alex: He soñado con... un tal René. Y con cuatro puertas.',
      'Carla: Lo que tú digas. ¿Y qué ibas a contestar tú? Cuando ATLAS ha dicho «de nada».'
    ], () => this.elegir('¿Qué le contestas a Carla?', [
      { texto: 'Lo mismo que ATLAS. Por eso me ha dado miedo.', accion: () => this.finSum('Carla: A mí también. Lo de Filosofía no lo sabía ni mi madre.') },
      { texto: 'No lo sé. Pero quiero pensarlo yo.', accion: () => { this.cambiarRelacion('Carla', 1); this.finSum('Carla: Pues piénsalo rápido, que llegamos tarde a Química.'); } },
      { texto: 'Da igual. ATLAS acierta siempre.', accion: () => this.finSum('Carla: Ya. Eso es lo que me preocupa.') }
    ]));
  }

  finSum(linea) {
    this.decir([linea, 'Carla: Venga, al laboratorio. Elena no perdona los retrasos.'], () => {
      this.ponerObjetivo('Ve al laboratorio de Física y Química.');
    });
  }

  salir() {
    if (!this.registry.get('c2_sesion')) { this.decir(['Alex: La sesión es obligatoria. Y Marín está en la puerta.']); return; }
    this.irA('laboratorio');
  }
}
