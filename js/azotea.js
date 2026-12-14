// Capítulo 1 · Escena 4: la azotea (noesis, la Idea de Bien y volver a la caverna)
// Pasos en 'c1_paso': 6 en la azotea · 7 conversación con Marín hecha · 8 línea dividida hecha

class AzoteaScene extends EscenaJugable {
  constructor() { super('azotea'); }

  preload() {
    this.load.image('azotea', 'assets/azotea.png');
    this.cargarAlex();
    this.cargarPersonaje('marin', 'marin.png');
  }

  create(datos) {
    this.prepararEscena('azotea', 2560, 1440);
    const r = this.registry;
    const tras = datos && datos.tras;

    // Suelo de la azotea (la caseta de la escalera queda arriba, en el centro)
    this.zonas.push(
      new Phaser.Geom.Rectangle(385, 500, 1795, 735),
      new Phaser.Geom.Rectangle(385, 330, 575, 170),
      new Phaser.Geom.Rectangle(1470, 330, 710, 170),
      new Phaser.Geom.Rectangle(1050, 495, 110, 10)
    );
    [
      [845, 330, 105, 90],    // aire acondicionado de arriba
      [660, 560, 110, 70],    // antena
      [1790, 520, 160, 120],  // depósito de agua
      [475, 780, 145, 115],   // aire acondicionado de la izquierda
      [640, 1020, 85, 70],    // chimenea pequeña
      [2095, 730, 70, 60],    // ventilación derecha
      [1840, 1020, 80, 70]    // ventilación de abajo
    ].forEach(([x, y, w, h]) => this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, w, h)));

    // Luz de mediodía: todo un poco más claro y cálido, y el resplandor del sol arriba a la derecha
    this.add.rectangle(0, 0, 2560, 1440, 0xfff1d0, 0.10).setOrigin(0).setDepth(1500).setBlendMode(Phaser.BlendModes.ADD);
    const sol = this.add.graphics().setScrollFactor(0).setDepth(1501).setBlendMode(Phaser.BlendModes.ADD);
    [[420, 0.04], [300, 0.05], [190, 0.07], [100, 0.10]].forEach(([rad, a]) => sol.fillStyle(0xfff3d6, a).fillCircle(1180, -40, rad));

    this.marin = this.anadirNPC('marin', 1280, 1180, 'abajo');

    this.anadirPunto(1280, 1180, 130, 'hablar con Marín', () => this.hablarConMarin());
    this.anadirPunto(2150, 900, 130, 'mirar al sol', () => this.mirarSol());
    this.anadirPunto(420, 650, 130, 'mirar el instituto desde arriba', () => this.mirarAbajo());
    this.anadirPunto(1100, 540, 90, 'bajar por la escalera', () => this.bajar());

    const paso = r.get('c1_paso') || 0;
    if (tras === 'linea') this.trasLaLinea();
    else if (tras === 'lineaTexto') this.trasElTextoLinea();
    else if (paso >= 8) { this.crearAlex(1100, 560, 'abajo'); this.ponerObjetivo('Baja por la escalera: es la hora del recreo.'); }
    else if (paso === 7) { this.crearAlex(1280, 1060, 'abajo'); this.ponerObjetivo('Habla con Marín para bajar.'); }
    else this.llegar();
    this.dibujarAyuda();
  }

  llegar() {
    this.registry.set('c1_paso', 6);
    this.crearAlex(1100, 560, 'abajo');
    this.cameras.main.flash(1200, 255, 252, 240);
    this.decir([
      'La azotea. El sol de mediodía lo vuelve todo blanco.',
      'Junto a la barandilla, de espaldas, hay alguien mirando la ciudad.'
    ], () => this.ponerObjetivo('Habla con Marín.'));
  }

  // ---------- Opcionales ----------
  mirarSol() {
    if (this.registry.get('miroSol')) {
      this.decir(['Alex: Mejor no. Todavía veo manchas.']);
      return;
    }
    this.registry.set('miroSol', true);
    this.bloqueado = true;
    this.cameras.main.flash(2200, 255, 255, 255);
    this.time.delayedCall(1500, () => {
      this.bloqueado = false;
      this.decir([
        'Alex intenta mirar el sol de frente. No puede. Durante un rato solo ve manchas.',
        'Alex: El prisionero liberado tampoco podía. Primero sombras, luego reflejos, luego las cosas. El sol, lo último.',
        'Alex: Y el sol no es una cosa más: es lo que deja ver todas las demás.'
      ]);
    });
  }

  mirarAbajo() {
    const r = this.registry;
    if (r.get('recuerdo2')) {
      this.decir(['El patio, la fuente, las pistas. Todo parece pequeño desde aquí.']);
      return;
    }
    r.set('recuerdo2', true);
    this.decir([
      'Desde la barandilla se ve el patio entero: la fuente, los bancos, el cuadrado de tiza.',
      'Alex: Esto lo he visto antes. Desde aquí mismo.'
    ], () => this.mostrarRecuerdo([
      'Mucha gente en la azotea. Risas. Alguien saca una foto de grupo con el sol de frente.',
      'Una voz: «¡Los de 2.º B, todos juntos!».',
      'Alex está en la foto. ' + this.g('Seguro', 'Segura') + '. Pero no ve su propia cara.'
    ], () => this.decir(['Alex: Los de 2.º B... ¿Yo?'], () => this.desbloquearNotas(['recuerdo_2']))));
  }

  // Destello del pasado (sepia), igual que en el patio
  mostrarRecuerdo(lineas, alFinal) {
    const capa = this.add.rectangle(0, 0, 1280, 720, 0x5a3c1e, 0).setOrigin(0).setScrollFactor(0).setDepth(2500);
    capa.setBlendMode(Phaser.BlendModes.MULTIPLY);
    const velo = this.add.rectangle(0, 0, 1280, 720, 0xe9d6b0, 0).setOrigin(0).setScrollFactor(0).setDepth(2501);
    this.bloqueado = true;
    this.tweens.add({ targets: capa, fillAlpha: 0.9, duration: 700 });
    this.tweens.add({
      targets: velo, fillAlpha: 0.25, duration: 700, onComplete: () => {
        this.bloqueado = false;
        this.decir(lineas, () => {
          this.bloqueado = true;
          this.tweens.add({ targets: [capa, velo], fillAlpha: 0, duration: 700, onComplete: () => {
            capa.destroy(); velo.destroy(); this.bloqueado = false; alFinal();
          } });
        });
      }
    });
  }

  // ---------- Marín ----------
  hablarConMarin() {
    const r = this.registry;
    const paso = r.get('c1_paso') || 0;
    if (paso >= 8) {
      this.hablarCon(this.marin, ['Marín: Baja. Y recuerda lo que hemos hablado. O, mejor dicho, recuérdalo todo.'],
        () => this.marin.setFrame(fotogramaQuieto('abajo')));
      return;
    }
    if (paso === 7) { this.pedirLinea(); return; }

    const sol = r.get('miroSol')
      ? 'Marín: Has intentado mirar el sol, ¿verdad? Se te nota en los ojos. Nadie puede, al principio.'
      : 'Marín: No mires el sol de frente. Nadie puede, al principio.';
    // Primera parte: Marín sigue de espaldas, mirando la ciudad
    this.dir = this.mirarHacia(this.alex, this.marin);
    this.marin.setFrame(fotogramaQuieto('abajo'));
    this.decir([
      'Marín no se da la vuelta.',
      'Marín: Yo tengo llave. Tú tenías geometría.',
      sol,
      'Marín: Platón compara la Idea de Bien con el sol. Gracias al sol vemos las cosas, y gracias a él crecen y existen.',
      'Marín: El Bien hace lo mismo con las Ideas: las hace conocibles y les da el ser. Es lo más alto que se puede conocer. Lo último que se ve al salir.'
    ], () => this.marinSeGira());
  }

  // Segunda parte: ahora sí se gira y mira a Alex
  marinSeGira() {
    this.hablarCon(this.marin, [
      'Marín se gira por fin.',
      'Marín: Y ahora viene la parte que nadie cuenta. El que ha salido tiene que volver a bajar.',
      'Marín: Cuando vuelve, la oscuridad lo ciega. Los de abajo se ríen de él. Y si pudieran, lo matarían.',
      'Alex: Como a Sócrates. En el 399 antes de Cristo.',
      'Marín: (sonríe) Veo que has abierto tu taquilla.',
      'Marín: Bienvenido otra vez, Alex. Aunque tú todavía no lo recuerdes.'.replace('Bienvenido', this.g('Bienvenido', 'Bienvenida')),
      'Alex se queda helado. Nadie en este instituto debería saber su nombre.'
    ], () => { this.preguntasHechas = []; this.preguntar(); });
  }

  preguntar() {
    const r = this.registry;
    const hechas = this.preguntasHechas;
    const ops = [];
    if (!hechas.includes('quien')) ops.push({ texto: '¿Quién es usted?', accion: () => this.responder('quien', [
      'Alex: ¿Quién es usted?',
      'Marín: Tu profesor de Filosofía. De momento, con eso basta.',
      'Marín: Los profesores somos como el que vuelve a la caverna: no podemos sacar a nadie a la fuerza. Solo girarle la cabeza.'
    ], 0) });
    if (!hechas.includes('repetidor')) ops.push({ texto: 'Yo solo soy un alumno repetidor.', accion: () => this.responder('repetidor', [
      'Alex: Yo solo soy ' + this.g('un alumno repetidor', 'una alumna repetidora') + '.',
      'Marín: Claro. Y yo solo soy un profesor. Así que estamos los dos mintiendo un poco.'
    ], -1) });
    if (!hechas.includes('atlas') && (r.get('leyoCorreo') || r.get('vioAtlas'))) ops.push({ texto: '¿Qué sabe de ATLAS?', accion: () => this.responder('atlas', [
      'Alex: ¿Qué sabe de ATLAS?',
      'Marín: Que promete pensar por nosotros. «Responde por ti», dicen sus anuncios.',
      'Marín: Platón quería que gobernaran los sabios: los que han salido de la caverna y han visto el Bien.',
      'Marín: ATLAS propone el gobierno de los sabios... sin sabios. Sin nadie que haya salido. Solo una máquina que reparte sombras muy bien hechas.',
      'Marín: Y alguien la está probando en una clase de 2.º B. Piénsalo.'
    ], 1) });
    if (!hechas.includes('antes')) ops.push({ texto: '¿Qué pasó hace dos años?', accion: () => this.responder('antes', [
      'Alex: Ha dicho «otra vez». ¿Qué pasó hace dos años?',
      'Marín: Eso tienes que recordarlo tú. Yo solo puedo hacerte preguntas.',
      'Marín: Como Sócrates con el esclavo. Ya has visto que funciona.'
    ], 1) });
    if (hechas.length) ops.push({ texto: 'Nada más.', accion: () => this.finConversacion() });
    this.elegir(hechas.length ? '¿Algo más?' : '¿Qué le dices?', ops.slice(0, 4));
  }

  responder(clave, lineas, relacion) {
    this.preguntasHechas.push(clave);
    this.registry.set('azotea_' + clave, true);
    if (relacion) this.cambiarRelacion('Marin', relacion);
    this.decir(lineas, () => this.preguntar());
  }

  finConversacion() {
    this.registry.set('c1_paso', 7);
    this.decir([
      'Marín: Ahora tienes que volver a bajar. Ese es el trabajo del que ha salido.',
      'Marín: Pero no te dejo bajar sin comprobar que has entendido el camino que acabas de hacer.'
    ], () => { this.desbloquearNotas(['idea_bien']); this.pedirLinea(); });
  }

  pedirLinea() {
    if (!this.registry.get('lineaTextoHecha')) {
      this.decir([
        'Marín saca del bolsillo una fotocopia doblada.',
        'Marín: Antes de dibujarla, léela. República, libro sexto: el símil de la línea. Subraya lo que te pregunte.'
      ], () => this.irA('subrayar', {
        texto: 'rep_linea', preguntas: SUBRAYAR_LINEA, titulo: 'La fotocopia de Marín',
        cierre: 'Cuatro tramos: imágenes, cosas, figuras de los geómetras, Ideas.',
        clave: 'lineaTexto', atributo: 'teoria', volverA: 'azotea'
      }));
      return;
    }
    this.decir(['Marín saca una tiza y traza en el suelo una línea larga, dividida en cuatro tramos.',
      'Marín: Sombras, figuras, el patio, el sol. Ponle nombre a cada tramo.'],
      () => this.irA('linea', { clave: 'linea', atributo: 'teoria', minimo: 1, volverA: 'azotea' }));
  }

  trasElTextoLinea() {
    this.crearAlex(1280, 1060, 'abajo');
    this.marin.setFrame(fotogramaQuieto('arriba'));
    this.darTexto('rep_linea');
    this.hablarCon(this.marin, [
      'Marín: Lo opinable es a lo cognoscible como la copia al modelo. Esa frase sola ya es medio examen.',
      'Marín: Ahora, sin mirar el papel.'
    ], () => this.pedirLinea());
  }

  trasLaLinea() {
    this.registry.set('c1_paso', 8);
    this.crearAlex(1280, 1060, 'abajo');
    this.marin.setFrame(fotogramaQuieto('arriba'));
    this.hablarCon(this.marin, [
      'Marín: Imaginación, creencia, pensamiento, inteligencia. Has subido la línea entera en una mañana. Hay quien tarda una vida.',
      'Marín: Quédate la fotocopia. Por detrás sigue: el sol, la dialéctica. Léelo esta noche.',
      'Suena el timbre del recreo. Abajo, el patio se llena de voces.',
      'Marín: Ve. Y no le cuentes a nadie lo de la azotea.',
      'Marín: Ni siquiera a quien te paga.',
      'Alex: ...',
      'Marín vuelve a mirar la ciudad, como si Alex ya no estuviera.'
    ], () => {
      this.marin.setFrame(fotogramaQuieto('abajo'));
      this.darTexto('rep_sol');
      this.darTexto('rep_dialectica');
      this.ponerObjetivo('Baja por la escalera: es la hora del recreo.');
    });
  }

  bajar() {
    const paso = this.registry.get('c1_paso') || 0;
    if (paso < 8) {
      this.decir([paso < 7 ? 'Alex: Primero, Marín.' : 'Marín: Todavía no. Primero, la línea.']);
      return;
    }
    this.irA('recreo');
  }
}


// ---------- La línea dividida ----------
// Para cada tramo, de abajo arriba: qué se conoce y con qué facultad
const LINEA_TRAMOS = [
  { objeto: 'Sombras y reflejos', facultad: 'Imaginación (eikasia)' },
  { objeto: 'Las cosas y los seres vivos', facultad: 'Creencia (pistis)' },
  { objeto: 'Las figuras matemáticas', facultad: 'Pensamiento (dianoia)' },
  { objeto: 'Las Ideas', facultad: 'Inteligencia (noesis)' }
];
// Orden en que se muestran las opciones en cada paso (para que no coincida con el tramo)
const LINEA_ORDEN = [[2, 0, 3, 1], [3, 2, 1, 0], [1, 3, 0, 2], [0, 2, 3, 1], [3, 1, 2, 0], [2, 3, 1, 0], [1, 0, 3, 2], [0, 3, 1, 2]];

class LineaScene extends Phaser.Scene {
  constructor() { super('linea'); }

  init(datos) { this.datos = datos; }

  create() {
    this.paso = 0;          // 0..7: tramo = paso >> 1; par = objeto, impar = facultad
    this.errores = 0;
    this.seleccion = 0;
    this.terminada = false;
    this.sans = 'Helvetica, Arial, sans-serif';
    this.add.rectangle(0, 0, 1280, 720, 0x6f7276).setOrigin(0);   // el suelo de la azotea
    this.add.rectangle(0, 0, 1280, 720, 0x24272b, 0.55).setOrigin(0);

    // La línea: tramos de distinta longitud (como en Platón: cada parte mayor que la de abajo)
    this.x = 300;
    const alturas = [90, 120, 140, 170];
    let y = 640;
    this.tramos = alturas.map(h => { const t = { y0: y - h, y1: y }; y -= h; return t; });
    this.g = this.add.graphics();
    this.etiquetas = this.tramos.map(t => this.add.text(this.x + 30, (t.y0 + t.y1) / 2, '', {
      fontFamily: this.sans, fontSize: '17px', color: '#f3f4f6', lineSpacing: 3
    }).setOrigin(0, 0.5));
    const mitad = this.tramos[1].y0;
    this.add.text(this.x - 40, (mitad + 640) / 2, 'MUNDO SENSIBLE\nOpinión (doxa)', { fontFamily: this.sans, fontSize: '14px', color: '#c9cdd2', align: 'right', lineSpacing: 4 }).setOrigin(1, 0.5);
    this.add.text(this.x - 40, (this.tramos[3].y0 + mitad) / 2, 'MUNDO INTELIGIBLE\nCiencia (episteme)', { fontFamily: this.sans, fontSize: '14px', color: '#fbe7a1', align: 'right', lineSpacing: 4 }).setOrigin(1, 0.5);

    this.pregunta = this.add.text(700, 150, '', { fontFamily: this.sans, fontSize: '26px', color: '#f3f4f6', wordWrap: { width: 520 }, lineSpacing: 6 });
    this.comentario = this.add.text(700, 560, '', { fontFamily: this.sans, fontSize: '20px', color: '#e8c48a', wordWrap: { width: 520 }, lineSpacing: 4 });
    this.opciones = [];

    this.teclas = this.input.keyboard.createCursorKeys();
    this.teclaE = this.input.keyboard.addKey('E');
    this.teclaIntro = this.input.keyboard.addKey('ENTER');
    this.cameras.main.fadeIn(400);
    this.mostrarPaso();
  }

  pintarLinea() {
    const g = this.g, x = this.x, actual = this.paso >> 1;
    g.clear();
    this.tramos.forEach((t, i) => {
      const hecho = i < actual || this.terminada;
      g.lineStyle(i === actual && !this.terminada ? 9 : 6, hecho ? 0xa6cf7e : (i === actual ? 0xfbbf24 : 0xffffff), hecho || i === actual ? 1 : 0.6);
      g.lineBetween(x, t.y0 + 3, x, t.y1 - 3);
      g.lineStyle(3, 0xffffff, 0.9).lineBetween(x - 14, t.y1, x + 14, t.y1);
    });
    g.lineStyle(3, 0xffffff, 0.9).lineBetween(x - 14, this.tramos[3].y0, x + 14, this.tramos[3].y0);
    // El sol en lo alto de la línea
    g.fillStyle(0xfff1c9, 0.9).fillCircle(x, this.tramos[3].y0 - 34, 16);
  }

  mostrarPaso() {
    this.opciones.forEach(o => o.destroy());
    this.opciones = [];
    this.seleccion = 0;
    this.pintarLinea();
    if (this.paso >= 8) return;
    const tramo = this.paso >> 1, faculad = this.paso % 2 === 1;
    const nombres = ['primer', 'segundo', 'tercer', 'cuarto'];
    this.pregunta.setText(faculad
      ? 'Y en ese tramo, ¿con qué se conoce?'
      : 'Tramo ' + (tramo + 1) + ', el ' + nombres[tramo] + ' empezando por abajo. ¿Qué se conoce aquí?');
    const lista = LINEA_TRAMOS.map(t => faculad ? t.facultad : t.objeto);
    LINEA_ORDEN[this.paso].forEach((idx, i) => {
      const o = this.add.text(720, 300 + i * 52, lista[idx], { fontFamily: this.sans, fontSize: '23px', color: '#d1d5db' })
        .setInteractive({ useHandCursor: true });
      o.idx = idx;
      o.base = lista[idx];
      o.on('pointerover', () => { this.seleccion = i; this.pintarOpciones(); });
      o.on('pointerdown', () => { this.seleccion = i; this.responder(); });
      this.opciones.push(o);
    });
    this.pintarOpciones();
  }

  pintarOpciones() {
    this.opciones.forEach((o, i) => o.setText((i === this.seleccion ? '▸ ' : '   ') + o.base).setColor(i === this.seleccion ? '#fbbf24' : '#d1d5db'));
  }

  responder() {
    if (this.terminada || !this.opciones.length) return;
    const tramo = this.paso >> 1, faculad = this.paso % 2 === 1;
    const elegido = this.opciones[this.seleccion].idx;
    if (elegido === tramo) {
      if (faculad) {
        const t = LINEA_TRAMOS[tramo];
        this.etiquetas[tramo].setText(t.objeto + '\n' + t.facultad).setColor('#d9f2c4');
      }
      this.comentario.setText('');
      Sonido.play('acierto');
      this.paso++;
      if (this.paso >= 8) { this.terminar(); return; }
      this.mostrarPaso();
    } else {
      this.errores++; Sonido.play('fallo');
      this.comentario.setText(elegido > tramo
        ? 'Marín: Eso está más arriba en la línea. Aún no has llegado ahí.'
        : 'Marín: Eso ya lo has dejado atrás. Está más abajo.');
    }
  }

  terminar() {
    this.terminada = true;
    this.opciones.forEach(o => o.destroy());
    this.opciones = [];
    this.pintarLinea();
    this.pregunta.setText('La línea completa: de las sombras a las Ideas. Cuanto más arriba, más realidad y más verdad.');
    this.comentario.setText('Pulsa E para seguir.');
    this.listoParaSalir = true;
  }

  update() {
    const J = Phaser.Input.Keyboard.JustDown;
    if (this.listoParaSalir) {
      if (J(this.teclaE) || J(this.teclaIntro)) {
        this.listoParaSalir = false;
        this.cameras.main.fadeOut(400);
        this.cameras.main.once('camerafadeoutcomplete', () => terminarPuzzle(this, Math.max(1, 4 - Math.floor(this.errores / 2)), true));
      }
      return;
    }
    const n = this.opciones.length;
    if (n) {
      if (J(this.teclas.up)) { this.seleccion = (this.seleccion + n - 1) % n; this.pintarOpciones(); }
      if (J(this.teclas.down)) { this.seleccion = (this.seleccion + 1) % n; this.pintarOpciones(); }
    }
    if (J(this.teclaE) || J(this.teclaIntro)) this.responder();
  }
}
