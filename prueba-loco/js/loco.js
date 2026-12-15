// «El loco» · Friedrich Nietzsche, La gaya ciencia, §125
// Prueba jugable: vista cenital en 3/4, estética de ilustración plana.
// Traducción del pasaje: propia, a partir del original alemán (1882, dominio público).

const FUENTE = '"Helvetica Neue", Helvetica, Arial, sans-serif';
const K = 1.6;                          // el plano se midió sobre una vista de 1600 px de ancho
const P = (x, y) => [x * K, y * K];
const ESCALA = 0.47;                    // tamaño de los personajes sobre el fondo

// Tamaño de fotograma de cada hoja (3 columnas × 4 filas: abajo, izquierda, derecha, arriba)
const HOJAS = {
  loco: [134, 250], loco_apagado: [134, 250], chico: [115, 252], chica: [109, 244],
  tendero: [179, 262], vecina: [142, 259], caballero: [115, 254]
};
const FILA = { abajo: 0, izquierda: 1, derecha: 2, arriba: 3 };
const TACTIL = 'ontouchstart' in window || (window.matchMedia && matchMedia('(pointer: coarse)').matches) || /[?&]tactil=1/.test(location.search);
const PULSA = TACTIL ? 'Toca' : 'E';
// Retrato de cada nombre en los diálogos («Nombre!:» en el guion = gritando)
const RETRATOS = { Loco: 'loco', Vecina: 'vecina', Caballero: 'caballero', Tendero: 'tendero' };

// ---------- Plano de la plaza (coordenadas sobre la vista de 1600 × 900) ----------
const SUELO = [
  [20, 545], [320, 462], [372, 470], [372, 505], [500, 500], [640, 470], [665, 400], [665, 335],
  [945, 335], [945, 400], [965, 470], [1100, 492], [1255, 480], [1262, 440], [1300, 420],
  [1345, 540], [1330, 590], [1295, 605], [1000, 618], [945, 640], [935, 900], [690, 900],
  [690, 655], [600, 612], [300, 604], [150, 598], [20, 590]
];
const BLOQUES = [
  [372, 300, 262, 200],    // puestos de arriba a la izquierda
  [962, 300, 300, 185],    // puestos de arriba a la derecha
  [345, 455, 30, 24],      // farola izquierda
  [315, 640, 290, 160],    // puestos de abajo a la izquierda
  [996, 628, 300, 160],    // puestos de abajo a la derecha
  [943, 776, 22, 22],      // farola de abajo
  [258, 612, 26, 20],      // árbol izquierdo
  [1308, 606, 26, 20]      // árbol derecho
];
const FUENTE_AGUA = { x: 797, y: 575, rx: 155, ry: 70 };
const FAROLAS = [[360, 352], [1241, 352], [953, 658]];

// =====================================================================
class PortadaScene extends Phaser.Scene {
  constructor() { super('portada'); }
  preload() {
    this.load.image('plaza', 'assets/plaza.jpg');
    Object.entries(HOJAS).forEach(([n, [w, h]]) => this.load.spritesheet(n, 'assets/' + n + '.png', { frameWidth: w, frameHeight: h }));
    ['loco', 'vecina', 'caballero', 'tendero'].forEach(n => {
      this.load.image('retrato_' + n, 'assets/retrato_' + n + '.png');
      this.load.image('retrato_' + n + '_grito', 'assets/retrato_' + n + '_grito.png');
    });
  }
  create() {
    this.add.image(0, 0, 'plaza').setOrigin(0).setScale(0.5).setAlpha(0.35);
    this.add.rectangle(0, 0, 1280, 720, 0x14110f, 0.55).setOrigin(0);
    this.add.text(640, 150, 'EL LOCO', { fontFamily: FUENTE, fontSize: '64px', fontStyle: 'bold', color: '#f3e6c8' }).setOrigin(0.5).setLetterSpacing(8);
    this.add.text(640, 215, 'Friedrich Nietzsche · La gaya ciencia, § 125', { fontFamily: FUENTE, fontSize: '22px', color: '#d6c3a0' }).setOrigin(0.5);
    this.add.text(640, 330, 'Una mañana de mercado. ¿Quién vas a ser?', { fontFamily: FUENTE, fontSize: '22px', color: '#f3e6c8' }).setOrigin(0.5);
    [['chico', 470, 'Él'], ['chica', 810, 'Ella']].forEach(([n, x, t]) => {
      const s = this.add.sprite(x, 520, n, 1).setScale(0.8).setInteractive({ useHandCursor: true });
      const e = this.add.text(x, 600, t, { fontFamily: FUENTE, fontSize: '24px', color: '#f3e6c8' }).setOrigin(0.5);
      s.on('pointerover', () => s.setScale(0.86)); s.on('pointerout', () => s.setScale(0.8));
      s.on('pointerdown', () => this.empezar(n));
      e.setInteractive({ useHandCursor: true }).on('pointerdown', () => this.empezar(n));
    });
    this.add.text(640, 680, TACTIL ? 'Arrastra el dedo para andar · toca la pantalla para hablar y pasar los diálogos' : 'Flechas o WASD para andar · E para hablar y pasar los diálogos', { fontFamily: FUENTE, fontSize: '16px', color: '#a8977a' }).setOrigin(0.5);
    this.input.keyboard.on('keydown-LEFT', () => this.empezar('chico'));
    this.input.keyboard.on('keydown-RIGHT', () => this.empezar('chica'));
  }
  empezar(quien) {
    if (this.yendo) return;
    this.yendo = true;
    Sonido.iniciar();
    Sonido.elegir();
    this.cameras.main.fadeOut(500, 20, 17, 15);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('plaza', { quien }));
  }
}

// =====================================================================
class PlazaScene extends Phaser.Scene {
  constructor() { super('plaza'); }
  init(d) { this.quien = d.quien || 'chico'; }

  create() {
    this.add.image(0, 0, 'plaza').setOrigin(0).setDepth(0);
    this.cameras.main.setBounds(0, 0, 2560, 1440);
    this.crearAnimaciones();

    // Plano
    this.suelo = new Phaser.Geom.Polygon(SUELO.map(([x, y]) => new Phaser.Geom.Point(x * K, y * K)));
    this.bloques = BLOQUES.map(([x, y, w, h]) => new Phaser.Geom.Rectangle(x * K, y * K, w * K, h * K));
    this.fuente = new Phaser.Geom.Ellipse(FUENTE_AGUA.x * K, FUENTE_AGUA.y * K, FUENTE_AGUA.rx * 2 * K, FUENTE_AGUA.ry * 2 * K);

    // Personajes
    this.tendero = this.personaje('tendero', ...P(470, 525), 'abajo');
    this.vecina = this.personaje('vecina', ...P(610, 560), 'derecha');
    this.caballero = this.personaje('caballero', ...P(1080, 525), 'izquierda');
    this.yo = this.personaje(this.quien, ...P(812, 870), 'arriba');
    this.yo.dir = 'arriba';
    this.loco = null;
    this.cameras.main.startFollow(this.yo, true, 0.12, 0.12);

    // Luz: oscuridad (multiplicar), halos (sumar) y bruma que borra el horizonte
    this.crearTexturas();
    this.oscuridad = this.add.rectangle(-100, -100, 1480, 920, 0x1d2747, 0).setOrigin(0).setScrollFactor(0).setDepth(6000).setBlendMode(Phaser.BlendModes.MULTIPLY);
    this.frio = this.add.rectangle(-100, -100, 1480, 920, 0x8fb4ff, 0).setOrigin(0).setScrollFactor(0).setDepth(6001).setBlendMode(Phaser.BlendModes.MULTIPLY);
    this.horizonte = this.add.image(-100, -100, 'bruma_arriba').setOrigin(0).setScrollFactor(0).setDepth(6002).setAlpha(0).setDisplaySize(1480, 480);
    this.farolas = FAROLAS.map(([x, y]) => this.add.image(x * K, y * K, 'halo').setDepth(6003).setBlendMode(Phaser.BlendModes.ADD).setScale(1.1).setAlpha(0));
    this.luzLinterna = this.add.image(0, 0, 'halo').setDepth(6004).setBlendMode(Phaser.BlendModes.ADD).setScale(1.6).setAlpha(0);

    this.crearInterfaz();
    this.crearControles();

    // Estado de la escena
    this.fase = 'paseo';
    this.hablados = new Set();
    this.desorientado = false;
    this.puntos = [
      { quien: this.tendero, texto: 'hablar con el tendero', accion: () => this.hablarTendero(), activo: () => this.fase !== 'loco' && this.fase !== 'perdido' },
      { quien: this.vecina, texto: 'hablar con la vecina', accion: () => this.hablarVecina(), activo: () => this.fase !== 'loco' && this.fase !== 'perdido' },
      { quien: this.caballero, texto: 'hablar con el caballero', accion: () => this.hablarCaballero(), activo: () => this.fase !== 'loco' && this.fase !== 'perdido' },
      { x: 1280, y: 760, r: 120, texto: 'mirar la iglesia', accion: () => this.mirarIglesia(), activo: () => this.fase === 'paseo' },
      { x: 1275, y: 1050, r: 130, texto: 'mirar la fuente', accion: () => this.decir(['La fuente de la plaza. El agua cae igual que todos los días. Las palomas se pelean por las migas del pan.']), activo: () => this.fase === 'paseo' }
    ];

    this.cameras.main.fadeIn(800, 20, 17, 15);
    Sonido.iniciar();
    Sonido.callar(0.3);
    Sonido.ambiente('mercado', 0.8, 2.5);
    Sonido.ambiente('fuente', 0.6, 2.5);
    this.distPasos = 0;
    this.time.delayedCall(700, () => this.decir([
      'Mediodía. Día de mercado. La plaza huele a pan, a fruta madura y a piedra caliente.',
      'Hace sol. Hace tanto sol que nadie ha encendido las farolas desde el invierno.'
    ], () => this.objetivo('Da una vuelta por el mercado. Habla con la gente.')));
  }

  // ---------- Personajes y animación ----------
  crearAnimaciones() {
    Object.keys(HOJAS).forEach(n => Object.entries(FILA).forEach(([dir, f]) => {
      const clave = n + '-' + dir;
      if (this.anims.exists(clave)) return;
      this.anims.create({ key: clave, frames: [0, 1, 2, 1].map(c => ({ key: n, frame: f * 3 + c })), frameRate: 7, repeat: -1 });
    }));
  }

  personaje(clave, x, y, dir) {
    const [, h] = HOJAS[clave];
    const s = this.add.sprite(x, y, clave, FILA[dir] * 3 + 1).setOrigin(0.5, 1 - 3 / h).setScale(ESCALA).setDepth(y);
    s.clave = clave; s.dir = dir;
    return s;
  }

  mirar(s, dir) { s.dir = dir; s.anims.stop(); s.setFrame(FILA[dir] * 3 + 1); }

  mirarA(s, otro) {
    const dx = otro.x - s.x, dy = otro.y - s.y;
    this.mirar(s, Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'derecha' : 'izquierda') : (dy > 0 ? 'abajo' : 'arriba'));
  }

  // Lleva a un personaje por una lista de puntos, andando
  caminar(s, ruta, vel, alAcabar) {
    const [x, y] = ruta[0];
    const dx = x - s.x, dy = y - s.y, d = Math.hypot(dx, dy);
    const dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'derecha' : 'izquierda') : (dy > 0 ? 'abajo' : 'arriba');
    s.dir = dir;
    s.anims.play(s.clave + '-' + dir, true);
    let px = s.x, py = s.y;
    this.tweens.add({ targets: s, x, y, duration: d / vel * 1000, onUpdate: () => {
      s.setDepth(s.y);
      if (s === this.loco) {
        s.dpasos = (s.dpasos || 0) + Math.hypot(s.x - px, s.y - py); px = s.x; py = s.y;
        if (s.dpasos > 60) { s.dpasos = 0; Sonido.pasoLoco(); }
      }
    }, onComplete: () => {
      if (ruta.length > 1) this.caminar(s, ruta.slice(1), vel, alAcabar);
      else { s.anims.stop(); s.setFrame(FILA[dir] * 3 + 1); if (alAcabar) alAcabar(); }
    } });
  }

  // ---------- Texturas generadas ----------
  crearTexturas() {
    if (!this.textures.exists('halo')) {
      const c = this.textures.createCanvas('halo', 256, 256), x = c.getContext();
      const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
      g.addColorStop(0, 'rgba(255,214,140,0.95)'); g.addColorStop(0.3, 'rgba(255,180,90,0.4)'); g.addColorStop(1, 'rgba(255,160,60,0)');
      x.fillStyle = g; x.fillRect(0, 0, 256, 256); c.refresh();
    }
    if (!this.textures.exists('bruma_arriba')) {
      const c = this.textures.createCanvas('bruma_arriba', 16, 256), x = c.getContext();
      const g = x.createLinearGradient(0, 0, 0, 256);
      g.addColorStop(0, 'rgba(70,76,92,1)'); g.addColorStop(0.55, 'rgba(70,76,92,0.75)'); g.addColorStop(1, 'rgba(70,76,92,0)');
      x.fillStyle = g; x.fillRect(0, 0, 16, 256); c.refresh();
    }
  }

  // ---------- Interfaz ----------
  crearInterfaz() {
    const D = 9000, sf = o => o.setScrollFactor(0).setDepth(D);
    this.txtObjetivo = sf(this.add.text(24, 20, '', { fontFamily: FUENTE, fontSize: '20px', color: '#f3e6c8', backgroundColor: '#14110fcc', padding: { x: 14, y: 8 } })).setVisible(false);
    this.caja = sf(this.add.rectangle(640, 616, 1200, 172, 0x1a1512, 0.94).setStrokeStyle(2, 0xa8977a)).setVisible(false);
    this.txtNombre = sf(this.add.text(70, 542, '', { fontFamily: FUENTE, fontSize: '20px', fontStyle: 'bold', color: '#e8b04a' })).setDepth(D + 1).setVisible(false);
    this.txtDialogo = sf(this.add.text(70, 572, '', { fontFamily: FUENTE, fontSize: '26px', color: '#f3e6c8', wordWrap: { width: 1140 }, lineSpacing: 6 })).setDepth(D + 1).setVisible(false);
    this.retrato = sf(this.add.image(190, 704, 'retrato_loco').setOrigin(0.5, 1).setScale(0.78)).setDepth(D + 2).setVisible(false);
    this.txtSigue = sf(this.add.text(1214, 686, TACTIL ? '▸' : 'E ▸', { fontFamily: FUENTE, fontSize: '18px', color: '#a8977a' }).setOrigin(1, 0.5)).setDepth(D + 1).setVisible(false);
    this.aviso = this.add.text(0, 0, '', { fontFamily: FUENTE, fontSize: '20px', color: '#e8b04a', backgroundColor: '#14110fcc', padding: { x: 10, y: 4 } })
      .setOrigin(0.5, 1).setDepth(8000).setVisible(false).setInteractive({ useHandCursor: true });
    this.aviso.on('pointerdown', (p, lx, ly, ev) => { ev.stopPropagation(); if (this.puntoActivo) this.usarPunto(this.puntoActivo); });
    // Elecciones
    this.cajaElegir = sf(this.add.rectangle(640, 360, 980, 10, 0x1a1512, 0.96).setStrokeStyle(2, 0xe8b04a)).setVisible(false);
    this.txtPregunta = sf(this.add.text(640, 0, '', { fontFamily: FUENTE, fontSize: '24px', color: '#f3e6c8', align: 'center', wordWrap: { width: 900 } }).setOrigin(0.5, 0)).setDepth(D + 1).setVisible(false);
    this.botones = [0, 1, 2, 3].map(i => {
      const t = sf(this.add.text(640, 0, '', { fontFamily: FUENTE, fontSize: '22px', color: '#d6c3a0', align: 'center', wordWrap: { width: 880 } }).setOrigin(0.5, 0)).setDepth(D + 1).setVisible(false).setInteractive({ useHandCursor: true });
      t.on('pointerover', () => { if (this.eligiendo) { this.sel = i; this.pintarEleccion(); } });
      t.on('pointerdown', (p, lx, ly, ev) => { ev.stopPropagation(); if (this.eligiendo) { this.sel = i; this.confirmarEleccion(); } });
      return t;
    });
    this.btnSonido = sf(this.add.text(1256, 22, Sonido.silenciado ? 'Sonido: no' : 'Sonido: sí', { fontFamily: FUENTE, fontSize: '16px', color: '#f3e6c8', backgroundColor: '#14110fcc', padding: { x: 10, y: 6 } }).setOrigin(1, 0))
      .setDepth(D + 3).setInteractive({ useHandCursor: true });
    this.btnSonido.on('pointerdown', (p, lx, ly, ev) => { ev.stopPropagation(); Sonido.iniciar(); this.btnSonido.setText(Sonido.alternar() ? 'Sonido: sí' : 'Sonido: no'); });
    this.velo = this.add.rectangle(0, 0, 1280, 720, 0x0d0b0a, 0).setOrigin(0).setScrollFactor(0).setDepth(9500);
  }

  crearControles() {
    this.cursores = this.input.keyboard.createCursorKeys();
    this.wasd = this.input.keyboard.addKeys('W,A,S,D');
    this.teclaE = this.input.keyboard.addKey('E');
    this.teclaEsp = this.input.keyboard.addKey('SPACE');
    this.teclaIntro = this.input.keyboard.addKey('ENTER');
    this.destino = null;
    this.toque = null;
    this.joy = null;
    // Joystick tenue: solo se ve mientras se arrastra
    this.joyBase = this.add.circle(0, 0, 62, 0x14110f, 0.22).setStrokeStyle(3, 0xf3e6c8, 0.6).setScrollFactor(0).setDepth(8500).setVisible(false);
    this.joyMando = this.add.circle(0, 0, 26, 0xf3e6c8, 0.6).setScrollFactor(0).setDepth(8501).setVisible(false);

    this.input.on('pointerdown', p => {
      if (this.hablando) { this.siguienteLinea(); return; }
      if (this.eligiendo || this.bloqueado) return;
      this.toque = { x0: p.x, y0: p.y, arrastre: false };
    });
    this.input.on('pointermove', p => {
      const t = this.toque;
      if (!t || !p.isDown) return;
      const dx = p.x - t.x0, dy = p.y - t.y0, d = Math.hypot(dx, dy);
      if (!t.arrastre && d > 14) {
        t.arrastre = true;
        this.destino = null;
        this.joyBase.setPosition(t.x0, t.y0).setVisible(true);
        this.joyMando.setVisible(true);
      }
      if (t.arrastre) {
        const r = Math.min(d, 62);
        this.joyMando.setPosition(t.x0 + dx / d * r, t.y0 + dy / d * r);
        this.joy = d > 8 ? [dx / d, dy / d, Math.min(1, Math.max(0.35, d / 62))] : null;
      }
    });
    const soltar = p => {
      const t = this.toque;
      this.toque = null;
      this.joy = null;
      this.joyBase.setVisible(false); this.joyMando.setVisible(false);
      if (!t || t.arrastre || this.hablando || this.eligiendo || this.bloqueado) return;
      // Toque corto en cualquier sitio = tecla E: habla o mira lo que haya al lado
      if (this.puntoActivo) this.usarPunto(this.puntoActivo);
    };
    this.input.on('pointerup', soltar);
    this.input.on('pointerupoutside', soltar);
  }

  objetivo(t) { this.txtObjetivo.setText(t).setVisible(!!t); }

  // ---------- Diálogo ----------
  // Cada línea puede ser un texto («Nombre: frase» o narración) o una función que se ejecuta al llegar
  decir(lineas, alFinal) {
    this.cola = lineas.slice();
    this.alFinal = alFinal || null;
    this.hablando = true;
    this.destino = null;
    this.toque = null; this.joy = null;
    if (this.joyBase) { this.joyBase.setVisible(false); this.joyMando.setVisible(false); }
    this.pararYo();
    this.aviso.setVisible(false);
    this.siguienteLinea();
  }

  siguienteLinea() {
    if (this.esperandoEvento) return;
    while (this.cola.length && typeof this.cola[0] === 'function') this.cola.shift()();
    if (!this.cola.length) {
      this.hablando = false;
      [this.caja, this.txtNombre, this.txtDialogo, this.txtSigue, this.retrato].forEach(o => o.setVisible(false));
      const f = this.alFinal; this.alFinal = null;
      if (f) f();
      return;
    }
    const l = this.cola.shift();
    const m = l.match(/^([A-ZÁÉÍÓÚÑ][^:!]{1,22})(!?): (.*)$/s);
    const clave = m && RETRATOS[m[1]] ? 'retrato_' + RETRATOS[m[1]] + (m[2] ? '_grito' : '') : null;
    if (this.saltarVoz) this.saltarVoz = false;
    else if (m) {
      if (m[2] && m[1] === 'Loco') Sonido.grito();
      else if (m[2]) Sonido.risas();
      else Sonido.voz(RETRATOS[m[1]] || 'otro');
    }
    const x0 = clave ? 360 : 70;
    if (clave) {
      const nuevo = this.retrato.texture.key !== clave || !this.retrato.visible;
      this.retrato.setTexture(clave).setVisible(true);
      if (nuevo) { this.retrato.setY(720); this.tweens.add({ targets: this.retrato, y: 704, duration: 160, ease: 'Back.easeOut' }); }
      if (m[2]) this.tweens.add({ targets: this.retrato, x: { from: 184, to: 196 }, duration: 50, yoyo: true, repeat: 3, onComplete: () => this.retrato.setX(190) });
    } else this.retrato.setVisible(false);
    this.txtNombre.setText(m ? m[1] : '').setX(x0);
    this.txtDialogo.setText(m ? m[3] : l).setX(x0).setWordWrapWidth(1210 - x0).setColor(m ? '#f3e6c8' : '#cfc0a3').setFontStyle(m ? 'normal' : 'italic');
    [this.caja, this.txtNombre, this.txtDialogo, this.txtSigue].forEach(o => o.setVisible(true));
  }

  elegir(pregunta, opciones) {
    this.eligiendo = true;
    this.opciones = opciones;
    this.sel = 0;
    this.pararYo();
    this.aviso.setVisible(false);
    this.txtPregunta.setText(pregunta).setVisible(true);
    let alto = this.txtPregunta.height + 40;
    this.botones.forEach((b, i) => {
      b.setVisible(i < opciones.length);
      if (i < opciones.length) { b.setText(opciones[i].texto); alto += b.height + 22; }
    });
    const y0 = 360 - alto / 2;
    this.cajaElegir.setSize(980, alto + 30).setPosition(640, 360).setVisible(true);
    this.cajaElegir.setDisplayOrigin(490, (alto + 30) / 2);
    this.txtPregunta.setY(y0);
    let y = y0 + this.txtPregunta.height + 30;
    this.botones.forEach((b, i) => { if (i < opciones.length) { b.setY(y); y += b.height + 22; } });
    this.pintarEleccion();
  }

  pintarEleccion() {
    this.botones.forEach((b, i) => b.setColor(i === this.sel ? '#e8b04a' : '#d6c3a0').setText((i === this.sel ? '▸ ' : '') + (this.opciones[i] ? this.opciones[i].texto : '')));
  }

  confirmarEleccion() {
    this.eligiendo = false;
    Sonido.elegir();
    [this.cajaElegir, this.txtPregunta, ...this.botones].forEach(o => o.setVisible(false));
    this.opciones[this.sel].accion();
  }

  // ---------- Movimiento ----------
  puedePisar(x, y) {
    const m = 16;
    return [x - m, x, x + m].every(px => this.suelo.contains(px, y)
      && !this.bloques.some(b => b.contains(px, y)) && !this.fuente.contains(px, y))
      && !this.personajesCerca(x, y);
  }

  personajesCerca(x, y) {
    return [this.tendero, this.vecina, this.caballero, this.loco].some(s => s && s.visible && Math.abs(s.x - x) < 34 && Math.abs(s.y - y) < 18);
  }

  pararYo() { if (this.yo) { this.yo.anims.stop(); this.yo.setFrame(FILA[this.yo.dir] * 3 + 1); } }

  update(time, delta) {
    const J = Phaser.Input.Keyboard.JustDown;
    const pulsaE = J(this.teclaE) || J(this.teclaEsp) || J(this.teclaIntro);
    if (this.hablando) { if (pulsaE) this.siguienteLinea(); return; }
    if (this.eligiendo) {
      if (J(this.cursores.down) || J(this.wasd.S)) { this.sel = (this.sel + 1) % this.opciones.length; this.pintarEleccion(); Sonido.tic(); }
      if (J(this.cursores.up) || J(this.wasd.W)) { this.sel = (this.sel + this.opciones.length - 1) % this.opciones.length; this.pintarEleccion(); }
      if (pulsaE) this.confirmarEleccion();
      return;
    }
    if (this.bloqueado) return;

    // Dirección pedida (teclado o toque)
    let vx = 0, vy = 0;
    if (this.cursores.left.isDown || this.wasd.A.isDown) vx -= 1;
    if (this.cursores.right.isDown || this.wasd.D.isDown) vx += 1;
    if (this.cursores.up.isDown || this.wasd.W.isDown) vy -= 1;
    if (this.cursores.down.isDown || this.wasd.S.isDown) vy += 1;
    let fuerza = 1;
    if (!vx && !vy && this.joy) { vx = this.joy[0]; vy = this.joy[1]; fuerza = this.joy[2]; }
    if (vx || vy) { this.destino = null; if (this.desorientado) { vx = -vx; vy = -vy; } }
    else if (this.destino) {
      const dx = this.destino[0] - this.yo.x, dy = this.destino[1] - this.yo.y;
      if (Math.hypot(dx, dy) < 8) this.destino = null; else { vx = dx; vy = dy; }
    }
    if (vx || vy) {
      const n = Math.hypot(vx, vy), v = 230 * fuerza * delta / 1000;
      const nx = this.yo.x + vx / n * v, ny = this.yo.y + vy / n * v;
      let movio = false;
      if (this.puedePisar(nx, ny)) { this.yo.setPosition(nx, ny); movio = true; }
      else if (vx && this.puedePisar(nx, this.yo.y)) { this.yo.x = nx; movio = true; }
      else if (vy && this.puedePisar(this.yo.x, ny)) { this.yo.y = ny; movio = true; }
      else this.destino = null;
      const dir = Math.abs(vx) > Math.abs(vy) ? (vx > 0 ? 'derecha' : 'izquierda') : (vy > 0 ? 'abajo' : 'arriba');
      this.yo.dir = dir;
      if (movio) {
        this.yo.anims.play(this.yo.clave + '-' + dir, true);
        this.distPasos += v;
        if (this.distPasos > 62) { this.distPasos = 0; Sonido.paso(); }
      } else this.pararYo();
      this.yo.setDepth(this.yo.y);
    } else this.pararYo();

    // Punto de interacción más cercano
    let mejor = null, dm = 1e9;
    this.puntos.forEach(p => {
      if (p.activo && !p.activo()) return;
      const px = p.quien ? p.quien.x : p.x, py = p.quien ? p.quien.y : p.y, r = p.r || 120;
      const d = Phaser.Math.Distance.Between(this.yo.x, this.yo.y, px, py);
      if (d < r && d < dm) { dm = d; mejor = p; }
    });
    this.puntoActivo = mejor;
    if (mejor) {
      if (this.aviso.text !== PULSA + ' · ' + mejor.texto) {
        this.aviso.setText(PULSA + ' · ' + mejor.texto);
        this.aviso.input.hitArea.setTo(0, 0, this.aviso.width, this.aviso.height);
      }
      this.aviso.setPosition(this.yo.x, this.yo.y - this.yo.displayHeight - 8).setVisible(true);
    }
    else this.aviso.setVisible(false);
    if (mejor && pulsaE) this.usarPunto(mejor);

    if (this.alMoverse) this.alMoverse();
    if (this.loco && this.luzLinterna.alpha > 0) this.luzLinterna.setPosition(this.loco.x + (this.loco.dir === 'izquierda' ? -36 : 36), this.loco.y - 40);
  }

  usarPunto(p) {
    if (p.quien) { this.mirarA(this.yo, p.quien); this.mirarA(p.quien, this.yo); }
    p.accion();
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
    this.decir(['Alguien entra corriendo en la plaza por la calle de la izquierda.', 'Lleva una linterna encendida. A mediodía. A pleno sol.'], () => {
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
      'Caballero: ¿Se le ha perdido? ¿Como a un niño pequeño?',
      'Vecina: ¿O es que se ha escondido? ¿Nos tiene miedo?',
      'Tendero!: ¡Se habrá embarcado! ¡Habrá emigrado!',
      () => Sonido.risas(),
      'Así gritaban y se reían, todos a la vez.'
    ], () => {
      this.cameras.main.startFollow(this.yo, true, 0.08, 0.08);
      this.bloqueado = false;
      this.puntos.push({ quien: this.loco, r: 150, texto: 'acercarte al loco', accion: () => this.discurso1(), activo: () => this.fase === 'loco' });
      this.objetivo('Acércate al loco.');
    }));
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
      'Loco!: ¡Lo hemos matado! Vosotros y yo. Todos nosotros somos sus asesinos.',
      'Loco: Pero ¿cómo lo hemos hecho? ¿Cómo hemos podido bebernos el mar?',
      () => this.borrarHorizonte(),
      'Loco: ¿Quién nos dio la esponja para borrar el horizonte entero?',
      () => this.soltarSol(),
      'Loco: ¿Qué hicimos cuando desencadenamos esta tierra de su sol? ¿Hacia dónde se mueve ahora? ¿Hacia dónde nos movemos nosotros?',
      () => this.caer(),
      'Loco: ¿Lejos de todos los soles? ¿No estamos cayendo sin parar? ¿Hacia atrás, hacia los lados, hacia delante, hacia todas partes?',
      'Loco!: ¿Hay todavía un arriba y un abajo?'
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
    const cam = this.cameras.main;
    this.balanceo = this.tweens.add({ targets: cam, rotation: { from: -0.035, to: 0.035 }, duration: 2400, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
  }

  // Momento jugable: los controles se invierten. No hay arriba ni abajo.
  perdido() {
    this.fase = 'perdido';
    this.desorientado = true;
    Sonido.vertigo();
    this.time.delayedCall(2000, () => Sonido.ambiente('latido', 1, 1));
    // El loco se aleja un poco, para que haya que volver a él
    // El loco se va al otro lado de la fuente: hay que volver a él con el mundo del revés
    this.locoListo = false;
    this.caminar(this.loco, [P(700, 462), P(905, 466), P(985, 548)], 150, () => { this.mirarA(this.loco, this.yo); this.locoListo = true; });
    this.objetivo('¿Hay todavía un arriba y un abajo? Vuelve junto al loco.');
    this.alMoverse = () => {
      if (this.locoListo && Phaser.Math.Distance.Between(this.yo.x, this.yo.y, this.loco.x, this.loco.y) < 120 && !this.hablando) {
        this.alMoverse = null;
        this.desorientado = false;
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
      'Loco: ¿No oímos todavía el ruido de los sepultureros que entierran a Dios? ¿No olemos todavía la putrefacción divina? También los dioses se pudren.',
      () => { Sonido.golpe(); this.saltarVoz = true; this.cameras.main.shake(400, 0.006); },
      'Loco!: ¡Dios ha muerto! ¡Dios sigue muerto! ¡Y nosotros lo hemos matado!',
      'Loco: ¿Cómo nos consolaremos, los asesinos de todos los asesinos? Lo más sagrado y poderoso que tenía el mundo se ha desangrado bajo nuestros cuchillos.',
      'Loco: ¿Quién nos limpiará esta sangre? ¿Con qué agua podríamos purificarnos? ¿Qué ritos de expiación, qué juegos sagrados tendremos que inventar?',
      'Loco: ¿No es la grandeza de este acto demasiado grande para nosotros? ¿No tendremos que convertirnos nosotros mismos en dioses, solo para parecer dignos de él?',
      'Loco!: ¡Nunca hubo un acto más grande! Y todo el que nazca después de nosotros pertenecerá, por este acto, a una historia más alta que toda la historia habida hasta ahora.'
    ], () => this.silencio());
  }

  // =====================================================================
  // EL SILENCIO Y LA LINTERNA ROTA
  // =====================================================================
  silencio() {
    this.fase = 'final';
    Sonido.torcer(false);
    Sonido.callar(2.5);
    this.bloqueado = true;
    if (this.balanceo) { this.balanceo.stop(); this.tweens.add({ targets: this.cameras.main, rotation: 0, duration: 1200 }); }
    this.decir([
      'Aquí el loco se calla y vuelve a mirar a sus oyentes. También ellos callan y le miran, extrañados.',
      () => this.romperLinterna(),
      'Al fin, arroja su linterna al suelo. El cristal salta en pedazos y la llama se apaga.',
      'Él la recoge sin mirarla.',
      'Loco: Vengo demasiado pronto. No es todavía mi tiempo.',
      'Loco: Este acontecimiento enorme todavía está en camino. Aún no ha llegado a los oídos de los hombres.',
      'Loco: El rayo y el trueno necesitan tiempo. La luz de las estrellas necesita tiempo. Los actos necesitan tiempo para ser vistos y oídos, incluso después de hechos.',
      'Loco!: Este acto está para ellos más lejos que la más lejana de las estrellas... ¡y sin embargo lo han hecho ellos mismos!'
    ], () => this.haciaLaIglesia());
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

  haciaLaIglesia() {
    this.bloqueado = false;
    Sonido.ambiente('viento', 0.3, 3);
    Sonido.campana(196, 0.1);
    this.tanido = this.time.addEvent({ delay: 5200, loop: true, callback: () => Sonido.campana(196, 0.1) });
    this.objetivo('Sigue al loco.');
    this.caminar(this.loco, [P(700, 430), P(805, 405), P(805, 330)], 110, () => {
      this.mirar(this.loco, 'arriba');
      this.puntos.push({ quien: this.loco, texto: 'hablar con el loco', accion: () => this.enLaIglesia(), activo: () => this.fase === 'final' });
    });
  }

  enLaIglesia() {
    this.fase = 'iglesia';
    if (this.tanido) this.tanido.remove();
    Sonido.ambiente('coro', 0.9, 3);
    this.objetivo('');
    this.mirar(this.loco, 'abajo');
    this.decir([
      'Se cuenta que ese mismo día el loco entró en varias iglesias y entonó en ellas su «Requiem aeternam Deo».',
      'Cuando lo echaban fuera y le pedían explicaciones, contestaba siempre lo mismo:',
      'Loco: ¿Qué son ahora estas iglesias, sino las tumbas y los sepulcros de Dios?',
      () => this.mirar(this.loco, 'arriba'),
      () => this.time.delayedCall(1400, () => { Sonido.puerta(); Sonido.ambiente('coro', 0.25, 1.5); }),
      'Entra en la iglesia. La puerta se cierra detrás de él.'
    ], () => {
      this.tweens.add({ targets: this.loco, alpha: 0, duration: 900, onComplete: () => { this.loco.setVisible(false); this.preguntas(); } });
    });
  }

  // =====================================================================
  // PARA PENSAR: dos preguntas
  // =====================================================================
  preguntas() {
    this.elegir('¿Qué quiere decir el loco cuando grita que Dios ha muerto?', Phaser.Utils.Array.Shuffle([
      { texto: 'Que hemos dejado de creer en el fundamento que daba sentido y orden a todo', accion: () => this.trasPregunta1(true) },
      { texto: 'Que un ser divino existió de verdad y la gente del pueblo lo ha asesinado', accion: () => this.trasPregunta1(false, 'No habla de un crimen literal. «Dios» es la creencia que sostenía todo: la verdad, el bien, el sentido.') },
      { texto: 'Que la ciencia ha demostrado que Dios no existe, y por eso ya no importa', accion: () => this.trasPregunta1(false, 'Justo al revés: los burlones creen que no importa. El loco dice que es lo más grave que ha pasado.') }
    ]));
  }

  trasPregunta1(bien, pista) {
    this.aciertos = (bien ? 1 : 0);
    this.decir([bien
      ? 'Eso es. Con Dios cae el suelo de todos los valores: el horizonte, el sol, el arriba y el abajo.'
      : pista + ' Con Dios cae el suelo de todos los valores: el horizonte, el sol, el arriba y el abajo.'],
    () => this.elegir('¿Por qué dice el loco que llega demasiado pronto?', Phaser.Utils.Array.Shuffle([
      { texto: 'Porque la gente aún no comprende lo que significa lo que ella misma ha hecho', accion: () => this.fin(true) },
      { texto: 'Porque la iglesia todavía no ha cerrado y aún quedan creyentes en el pueblo', accion: () => this.fin(false) },
      { texto: 'Porque los burlones todavía no han terminado de reírse de sus preguntas', accion: () => this.fin(false) }
    ])));
  }

  fin(bien) {
    if (bien) this.aciertos++;
    this.decir([
      bien ? 'Exacto. Han matado a Dios, pero siguen viviendo como si nada: no ven el vacío que han abierto.'
        : 'No exactamente. Han matado a Dios, pero siguen viviendo como si nada: no ven el vacío que han abierto.',
      'Esa es la pregunta que Nietzsche nos deja: si ya no hay un sentido dado desde fuera, ¿quién tiene que crearlo?'
    ], () => {
      this.bloqueado = true;
      Sonido.callar(3);
      Sonido.campana(131, 0.12);
      this.tweens.add({ targets: this.velo, fillAlpha: 1, duration: 1500, onComplete: () => {
        const t = (y, s, tam, c) => this.add.text(640, y, s, { fontFamily: FUENTE, fontSize: tam, color: c, align: 'center', wordWrap: { width: 1000 } }).setOrigin(0.5).setScrollFactor(0).setDepth(9600);
        t(290, 'Dios ha muerto.', '44px', '#f3e6c8');
        t(350, '¿Quién encenderá ahora las linternas?', '24px', '#d6c3a0');
        t(450, 'Aciertos: ' + this.aciertos + ' de 2', '20px', '#a8977a');
        t(650, 'Fin de la prueba · toca o pulsa E para volver a empezar', '16px', '#6f6250');
        this.time.delayedCall(800, () => {
          const volver = () => { this.cameras.main.setRotation(0); this.scene.start('portada'); };
          this.input.once('pointerdown', volver);
          this.input.keyboard.once('keydown-E', volver);
        });
      } });
    });
  }
}

window.game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'juego',
  width: 1280,
  height: 720,
  backgroundColor: '#14110f',
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  scene: [PortadaScene, PlazaScene]
});
