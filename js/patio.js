// Capítulo 1 · Escena 3: el patio (dianoia, reminiscencia y el cuadrado del Menón)
// Pasos en 'c1_paso': 4 en el patio · 5 cuadrado resuelto (puerta de la azotea abierta)

// Frases del patio para «¿Opinión o saber?»
const FRASES_DOXA = [
  { texto: '«Dicen que Marín trabajó en una empresa de inteligencia artificial.»', doxa: true,
    porque: 'Un rumor: alguien lo ha oído, nadie lo ha comprobado.' },
  { texto: '«Los ángulos de un triángulo suman 180 grados.»', doxa: false,
    porque: 'Vale para todo triángulo, siempre. No depende de ninguno que veas.' },
  { texto: '«Marín tiene pinta de estar un poco loco.»', doxa: true,
    porque: 'Una impresión. Depende de quién mire y de cuándo.' },
  { texto: '«Si todos los humanos son mortales y Sócrates es humano, Sócrates es mortal.»', doxa: false,
    porque: 'Es necesario: se sigue por razonamiento, no por lo que se ve.' },
  { texto: '«Desde la ventana del aula el patio parece más pequeño.»', doxa: true,
    porque: 'Es apariencia: cambia según desde dónde mires.' },
  { texto: '«El doble de 4 es 8.»', doxa: false,
    porque: 'Verdadero siempre y para cualquiera. Lo sabe la razón, no los ojos.' }
];

class PatioScene extends EscenaJugable {
  constructor() { super('patio'); }

  preload() {
    this.load.image('patio', 'assets/patio.png');
    this.cargarAlex();
    ['dani', 'alumno'].forEach(n => this.cargarPersonaje(n, n + '.png'));
  }

  create(datos) {
    this.prepararEscena('patio', 2560, 1440);
    const r = this.registry;
    const tras = datos && datos.tras;

    // Suelo: el patio y el pasillo de entrada (abajo)
    this.zonas.push(
      new Phaser.Geom.Rectangle(200, 460, 2170, 690),
      new Phaser.Geom.Rectangle(1150, 1150, 260, 290)
    );
    // Árboles, bancos, fuente y demás
    [
      [330, 560, 110, 80], [536, 456, 210, 110], [485, 680, 320, 220], [236, 690, 84, 190],
      [232, 914, 56, 80], [370, 1040, 40, 110], [536, 1060, 210, 80], [1726, 416, 130, 124],
      [1880, 430, 156, 70], [2120, 560, 110, 80], [2256, 650, 90, 190], [2256, 874, 90, 190],
      [2060, 1040, 120, 90], [1810, 1062, 210, 80]
    ].forEach(([x, y, w, h]) => this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, w, h)));

    // La placa de la puerta y el cuadrado de tiza en el suelo
    this.add.text(1450, 302, 'Que no entre nadie\nque no sepa geometría', {
      fontFamily: 'Georgia, serif', fontSize: '9px', color: '#3a3f47', align: 'center'
    }).setOrigin(0.5);
    const tiza = this.add.graphics();
    tiza.lineStyle(4, 0xffffff, 0.85).strokeRect(1180, 520, 128, 128);
    tiza.lineStyle(2, 0xffffff, 0.6).lineBetween(1244, 520, 1244, 648).lineBetween(1180, 584, 1308, 584);
    this.add.text(1244, 664, '2', { fontFamily: 'Georgia, serif', fontSize: '20px', color: '#ffffff' }).setOrigin(0.5, 0).setAlpha(0.85);

    // Dani y un compañero, «de camino al baño»
    this.dani = this.anadirNPC('dani', 900, 990, 'derecha');
    this.alumno = this.anadirNPC('alumno', 990, 990, 'izquierda');

    // Puntos de interacción
    this.anadirPunto(1280, 500, 110, 'mirar la puerta', () => this.mirarPuerta());
    this.anadirPunto(1244, 690, 100, 'mirar el cuadrado de tiza', () => this.mirarPuerta());
    this.anadirPunto(640, 930, 130, 'mirar la fuente', () => this.mirarFuente());
    this.anadirPunto(945, 1040, 120, 'hablar con Dani', () => this.hablarConDani());
    this.anadirPunto(1280, 1400, 100, 'volver al aula', () =>
      this.decir(['Alex: Marín ha dicho que salga. No que vuelva.']));

    if (tras === 'cuadrado') this.trasElCuadrado();
    else if (tras === 'geometria') this.trasLaGeometria();
    else if ((r.get('c1_paso') || 0) >= 5) { this.crearAlex(1280, 560, 'arriba'); this.ponerObjetivo('Sube a la azotea.'); }
    else if ((r.get('c1_paso') || 0) === 4) { this.crearAlex(1280, 1100, 'arriba'); this.ponerObjetivo('Encuentra la forma de subir a la azotea.'); }
    else this.llegar();
    this.dibujarAyuda();
  }

  llegar() {
    this.registry.set('c1_paso', 4);
    this.crearAlex(1280, 1380, 'arriba');
    this.cameras.main.flash(900, 255, 250, 235);
    this.decir([
      'Al salir, la luz del patio le da a Alex de lleno. Durante unos segundos solo distingue los reflejos del sol en la fuente.',
      'Alex: Primero sombras. Luego las figuras. Y ahora esto. Me está haciendo salir de la caverna paso a paso.',
      'Alex: «El sol está fuera»... ¿Y dónde está Marín?'
    ], () => this.ponerObjetivo('Encuentra la forma de subir a la azotea.'));
  }

  // ---------- La fuente: los reflejos ----------
  mirarFuente() {
    this.decir([
      'En el agua de la fuente se refleja el cielo, y la fachada del instituto, al revés.',
      'Alex: En la alegoría, el que sale de la caverna no puede mirar el sol de golpe. Primero mira los reflejos en el agua. Luego las cosas. Y al final, el sol.',
      'Alex: Es como el que aprende matemáticas: todavía trabaja con imágenes, con figuras dibujadas, pero ya piensa en algo que no se ve.'
    ], () => this.desbloquearNotas(['linea']));
  }

  // ---------- Dani y los rumores: ¿opinión o saber? ----------
  hablarConDani() {
    const r = this.registry;
    if (r.get('doxaHecha')) {
      this.hablarCon(this.dani, ['Dani: Oye, a lo mejor sí que sabes cosas, ' + this.g('repetidor', 'repetidora') + '.']);
      return;
    }
    this.hablarCon(this.dani, [
      'Dani: Anda, ' + this.g('el nuevo', 'la nueva') + '. A ti también te ha echado, ¿no? Nosotros hemos dicho que íbamos al baño.',
      'Dani: ¿Sabes lo que se dice de Marín? Escucha, que esto es saber de verdad.',
      'Alex: A ver. Vamos a separar lo que se sabe de lo que se dice.'
    ], () => { this.doxa = { i: 0, aciertos: 0 }; this.siguienteFrase(); });
  }

  siguienteFrase() {
    const d = this.doxa;
    if (d.i >= FRASES_DOXA.length) { this.finDoxa(); return; }
    const f = FRASES_DOXA[d.i];
    const responder = esDoxa => {
      const bien = esDoxa === f.doxa;
      if (bien) d.aciertos++;
      Sonido.play(bien ? 'acierto' : 'fallo');
      d.i++;
      this.decir([(bien ? 'Bien. ' : 'No. ') + (f.doxa ? 'Es opinión (doxa). ' : 'Es saber (episteme). ') + f.porque], () => this.siguienteFrase());
    };
    this.elegir(f.texto, [
      { texto: 'Opinión (doxa)', accion: () => responder(true) },
      { texto: 'Saber (episteme)', accion: () => responder(false) }
    ]);
  }

  finDoxa() {
    const r = this.registry;
    const a = this.doxa.aciertos;
    const mejor = r.get('mejor_doxa') || 0;
    if (a > mejor) { Estado.sumarNota(r, 'teoria', Math.round((a - mejor) * 0.25 * 10) / 10); r.set('mejor_doxa', a); }
    r.set('doxaHecha', true);
    this.cambiarRelacion('Dani', 1);
    this.decir([
      a + ' de ' + FRASES_DOXA.length + '.',
      'Alex: Para Platón, la opinión es sobre las cosas que vemos, que cambian. El saber es sobre lo que no cambia: lo que capta la razón.',
      'Dani: Vale, vale. Pero lo de la empresa de inteligencia artificial me lo creo.',
      'Alex (para sí): Yo también. Y eso es lo que me preocupa.'
    ], () => { this.desbloquearNotas(['doxa_episteme']); this.mostrarAvisos(); });
  }

  // ---------- La puerta de la azotea ----------
  mirarPuerta() {
    const r = this.registry;
    if ((r.get('c1_paso') || 0) >= 5) {
      if (!r.get('geometriaHecha')) { this.leerGeometria(); return; }
      this.irA('azotea');
      return;
    }
    const lineas = [];
    if (!this.vioPlaca) {
      this.vioPlaca = true;
      lineas.push(
        'Una puerta metálica con un teclado numérico. Al lado, una placa: «Que no entre nadie que no sepa geometría».',
        'Alex: Eso estaba en la puerta de la Academia de Platón. Lo pone en los apuntes.',
        'En el suelo, delante de la puerta, alguien ha dibujado con tiza un cuadrado de 2 baldosas de lado. Debajo pone: «El doble».'
      );
    } else {
      lineas.push('El cuadrado de tiza sigue ahí. «El doble».');
    }
    this.decir(lineas, () => this.irA('cuadrado', { clave: 'cuadrado', atributo: 'ingenio', minimo: 1, volverA: 'patio' }));
  }

  trasElCuadrado() {
    const r = this.registry;
    r.set('c1_paso', 5);
    this.crearAlex(1280, 560, 'arriba');
    this.mostrarRecuerdo([
      'Una tiza en su mano. Otra tiza, otra vez este mismo cuadrado.',
      'Alguien, detrás de él, dice en voz baja: «No te lo enseño. Lo recuerdas».',
      'La luz cambia. Es otro curso. Es otra vez.'
    ], () => this.decir([
      'Alex: ¿Qué ha sido eso?',
      'Alex: Es como si ya lo supiera. Como si lo hubiera hecho antes.',
      'Alex: En el Menón, Sócrates hace que un esclavo resuelva este mismo problema sin enseñarle nada. Solo le pregunta.',
      'Alex: Para Platón, conocer es recordar. Pero yo no recuerdo haber estado aquí.',
      'Pegada en la puerta con cinta, hay una fotocopia. En el margen, a lápiz: «Lo que dibujaste no era el cuadrado».'
    ], () => {
      this.desbloquearNotas(['reminiscencia', 'recuerdo_1']);
      this.leerGeometria();
    }));
  }

  // Fotocopia de República VI pegada en la puerta: los geómetras piensan en el Cuadrado en sí
  leerGeometria() {
    this.irA('subrayar', {
      texto: 'rep_geometria', preguntas: SUBRAYAR_GEOMETRIA, titulo: 'Fotocopia pegada en la puerta',
      cierre: 'El cuadrado de tiza solo era una ayuda para pensar en el Cuadrado.',
      clave: 'geometria', atributo: 'teoria', volverA: 'patio'
    });
  }

  trasLaGeometria() {
    this.crearAlex(1280, 560, 'arriba');
    this.darTexto('rep_geometria');
    this.decir([
      'Alex: Los geómetras dibujan un cuadrado, pero piensan en el Cuadrado en sí. El de la tiza se borra. El otro, no.',
      'Alex: Por eso el cuadrado del suelo me ha servido para recordar, no para aprender.',
      'La puerta de la azotea está abierta.'
    ], () => this.ponerObjetivo('Sube a la azotea.'));
  }

  // Destello del pasado: el patio se tiñe de sepia mientras dura el recuerdo
  mostrarRecuerdo(lineas, alFinal) {
    const capa = this.add.rectangle(0, 0, 1280, 720, 0x5a3c1e, 0).setOrigin(0).setScrollFactor(0).setDepth(2500);
    capa.setBlendMode(Phaser.BlendModes.MULTIPLY);
    const velo = this.add.rectangle(0, 0, 1280, 720, 0xe9d6b0, 0).setOrigin(0).setScrollFactor(0).setDepth(2501);
    this.bloqueado = true;
    this.tweens.add({ targets: capa, fillAlpha: 0.9, duration: 700 });
    this.tweens.add({
      targets: velo, fillAlpha: 0.25, duration: 700, onComplete: () => {
        this.bloqueado = false;
        this.decir(lineas.map(l => l.replace('detrás de él', this.g('detrás de él', 'detrás de ella'))), () => {
          this.bloqueado = true;
          this.tweens.add({ targets: [capa, velo], fillAlpha: 0, duration: 700, onComplete: () => {
            capa.destroy(); velo.destroy(); this.bloqueado = false; alFinal();
          } });
        });
      }
    });
  }
}


// ---------- El cuadrado del Menón ----------
// Tres pasos: el área del cuadrado de tiza, cómo duplicarla y el número de la puerta
class CuadradoScene extends Phaser.Scene {
  constructor() { super('cuadrado'); }

  init(datos) { this.datos = datos; }

  create() {
    this.paso = 0;
    this.errores = 0;
    this.seleccion = 0;
    this.clave = '';
    const sans = 'Helvetica, Arial, sans-serif';
    this.sans = sans;
    this.add.rectangle(0, 0, 1280, 720, 0x24272b).setOrigin(0);

    // Las baldosas: cuadrícula de 4 × 4
    this.lado = 90;
    this.ox = 110; this.oy = 140;
    const g = this.add.graphics();
    g.fillStyle(0x8f9194).fillRect(this.ox - 20, this.oy - 20, this.lado * 4 + 40, this.lado * 4 + 40);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      g.fillStyle((i + j) % 2 ? 0xa3a5a8 : 0x9a9c9f).fillRect(this.ox + i * this.lado, this.oy + j * this.lado, this.lado - 2, this.lado - 2);
    }
    this.tiza = this.add.graphics();
    this.add.text(this.ox + this.lado * 2, this.oy + this.lado * 4 + 40, 'Cada baldosa es 1. El cuadrado de tiza mide 2 de lado.', {
      fontFamily: sans, fontSize: '17px', color: '#9ca3af'
    }).setOrigin(0.5, 0);

    this.pregunta = this.add.text(560, 140, '', { fontFamily: sans, fontSize: '26px', color: '#f3f4f6', wordWrap: { width: 660 }, lineSpacing: 6 });
    this.comentario = this.add.text(560, 600, '', { fontFamily: sans, fontSize: '21px', color: '#e8c48a', wordWrap: { width: 660 }, lineSpacing: 4 });
    this.opciones = [];

    this.teclas = this.input.keyboard.createCursorKeys();
    this.teclaE = this.input.keyboard.addKey('E');
    this.teclaIntro = this.input.keyboard.addKey('ENTER');
    this.input.keyboard.on('keydown', ev => {
      if (this.paso === 2 && /^[0-9]$/.test(ev.key) && this.clave.length < 3) { this.clave += ev.key; this.pintarTeclado(); }
      if (this.paso === 2 && ev.key === 'Backspace') { this.clave = this.clave.slice(0, -1); this.pintarTeclado(); }
    });
    this.cameras.main.fadeIn(400);
    this.mostrarPaso();
  }

  // Dibuja en tiza: 'base' (2×2), 'lado4', 'lado3' o 'diagonal'
  dibujar(cual) {
    const g = this.tiza, L = this.lado, x0 = this.ox, y0 = this.oy;
    g.clear();
    g.lineStyle(5, 0xffffff, 0.95).strokeRect(x0, y0, 2 * L, 2 * L);
    if (cual === 'lado4') {
      g.fillStyle(0xf0a8a8, 0.25).fillRect(x0, y0, 4 * L, 4 * L);
      g.lineStyle(5, 0xf0a8a8, 0.95).strokeRect(x0, y0, 4 * L, 4 * L);
    } else if (cual === 'lado3') {
      g.fillStyle(0xf0a8a8, 0.25).fillRect(x0, y0, 3 * L, 3 * L);
      g.lineStyle(5, 0xf0a8a8, 0.95).strokeRect(x0, y0, 3 * L, 3 * L);
    } else if (cual === 'diagonal') {
      const c = { x: x0 + 2 * L, y: y0 + 2 * L };
      const pts = [{ x: c.x, y: y0 }, { x: x0 + 4 * L, y: c.y }, { x: c.x, y: y0 + 4 * L }, { x: x0, y: c.y }];
      g.lineStyle(2, 0xffffff, 0.45).strokeRect(x0, y0, 4 * L, 4 * L);
      g.lineStyle(2, 0xffffff, 0.45).lineBetween(c.x, y0, c.x, y0 + 4 * L).lineBetween(x0, c.y, x0 + 4 * L, c.y);
      g.fillStyle(0xa6cf7e, 0.35).fillPoints(pts, true);
      g.lineStyle(5, 0xa6cf7e, 1).strokePoints(pts, true);
    }
  }

  mostrarPaso() {
    this.opciones.forEach(o => o.destroy());
    this.opciones = [];
    this.seleccion = 0;
    if (this.paso === 0) {
      this.dibujar('base');
      this.ponerOpciones('Antes de duplicarlo: ¿cuántas baldosas ocupa el cuadrado de tiza?', ['2 baldosas', '4 baldosas', '8 baldosas']);
    } else if (this.paso === 1) {
      this.ponerOpciones('«El doble». Hay que dibujar un cuadrado que ocupe el doble: 8 baldosas. ¿Cómo lo dibujas?',
        ['Doblando el lado: lado 4', 'Con lado 3', 'Sobre la diagonal del cuadrado pequeño']);
    } else {
      this.pregunta.setText('El teclado de la puerta pide un número. ¿Qué tecleas?');
      this.crearTeclado();
    }
  }

  ponerOpciones(pregunta, textos) {
    this.pregunta.setText(pregunta);
    textos.forEach((t, i) => {
      const o = this.add.text(580, 290 + i * 56, t, { fontFamily: this.sans, fontSize: '24px', color: '#d1d5db' })
        .setInteractive({ useHandCursor: true });
      o.on('pointerover', () => { this.seleccion = i; this.pintarOpciones(); });
      o.on('pointerdown', () => { this.seleccion = i; this.responder(); });
      this.opciones.push(o);
    });
    this.pintarOpciones();
  }

  pintarOpciones() {
    this.opciones.forEach((o, i) => o.setColor(i === this.seleccion ? '#fbbf24' : '#d1d5db')
      .setText((i === this.seleccion ? '▸ ' : '   ') + o.text.replace(/^(▸ |   )/, '')));
  }

  responder() {
    if (this.paso === 0) {
      if (this.seleccion === 1) {
        Sonido.play('acierto');
        this.comentario.setText('Eso es: 2 × 2 = 4 baldosas.');
        this.paso = 1; this.mostrarPaso();
      } else {
        this.errores++;
        this.comentario.setText('Cuenta las baldosas que quedan dentro de la tiza: 2 filas de 2.');
      }
    } else if (this.paso === 1) {
      if (this.seleccion === 0) {
        this.errores++; Sonido.play('fallo'); this.dibujar('lado4');
        this.comentario.setText('Lado 4: 4 × 4 = 16 baldosas. No es el doble, es el cuádruple. Es el mismo error que comete el esclavo del Menón.');
      } else if (this.seleccion === 1) {
        this.errores++; Sonido.play('fallo'); this.dibujar('lado3');
        this.comentario.setText('Lado 3: 3 × 3 = 9 baldosas. Se pasa por una. El lado del doble no es un número entero.');
      } else {
        this.dibujar('diagonal');
        Sonido.play('acierto');
        this.comentario.setText('Cada uno de los cuatro cuadrados de 2 × 2 queda partido por la mitad: 4 mitades de 4 baldosas son 8. El doble.');
        this.paso = 2; this.mostrarPaso();
      }
    } else {
      if (this.clave === '8' || this.clave === '08' || this.clave === '008') {
        this.comentario.setText('Clic. La puerta se abre.').setColor('#a6cf7e');
        Sonido.play('llave');
        this.paso = 3;
        this.time.delayedCall(1200, () => {
          this.cameras.main.fadeOut(400);
          this.cameras.main.once('camerafadeoutcomplete', () => terminarPuzzle(this, Math.max(1, 3 - this.errores), true));
        });
      } else {
        this.errores++; Sonido.play('fallo');
        this.comentario.setText('Pitido. La puerta no se abre. ¿Qué número tiene que ver con el cuadrado nuevo?').setColor('#f0a8a8');
        this.clave = ''; this.pintarTeclado();
      }
    }
  }

  // Teclado numérico de la puerta
  crearTeclado() {
    const x0 = 640, y0 = 250;
    this.pantalla = this.add.text(x0 + 105, y0, '', { fontFamily: 'Courier, monospace', fontSize: '34px', color: '#a6f0a6', backgroundColor: '#10261a', padding: { x: 12, y: 4 }, fixedWidth: 200, align: 'right' }).setOrigin(0.5, 0);
    const teclas = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '←', '0', 'OK'];
    teclas.forEach((t, i) => {
      const x = x0 + (i % 3) * 70, y = y0 + 70 + Math.floor(i / 3) * 58;
      const b = this.add.text(x + 35, y + 24, t, { fontFamily: this.sans, fontSize: '22px', color: '#1c1f24', backgroundColor: '#c9cdd2', padding: { x: 18, y: 8 }, fixedWidth: 62, align: 'center' })
        .setOrigin(0.5).setInteractive({ useHandCursor: true });
      b.on('pointerdown', () => {
        if (t === 'OK') this.responder();
        else if (t === '←') this.clave = this.clave.slice(0, -1);
        else if (this.clave.length < 3) this.clave += t;
        this.pintarTeclado();
      });
      this.opciones.push(b);
    });
    this.add.text(x0 + 105, y0 + 305, 'Teclea con los números y pulsa E', { fontFamily: this.sans, fontSize: '16px', color: '#9ca3af' }).setOrigin(0.5);
    this.pintarTeclado();
  }

  pintarTeclado() { if (this.pantalla) this.pantalla.setText(this.clave || '_'); }

  update() {
    const J = Phaser.Input.Keyboard.JustDown;
    if (this.paso > 2) return;
    if (this.paso < 2) {
      const n = this.opciones.length;
      if (J(this.teclas.up)) { this.seleccion = (this.seleccion + n - 1) % n; this.pintarOpciones(); }
      if (J(this.teclas.down)) { this.seleccion = (this.seleccion + 1) % n; this.pintarOpciones(); }
    }
    if (J(this.teclaE) || J(this.teclaIntro)) this.responder();
  }
}
