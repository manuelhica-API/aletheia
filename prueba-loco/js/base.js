// Versión de las imágenes de retratos (para que el navegador no use las viejas)
const VER_IMG = '2026121900';
// «El loco» · Friedrich Nietzsche, La gaya ciencia, §125
// Base común de todas las escenas: personajes, diálogo, notas del profe, movimiento y luz.
// Traducción del pasaje: propia, a partir del original alemán (1882, dominio público).

const FUENTE = '"Helvetica Neue", Helvetica, Arial, sans-serif';
const K = 1.6;                          // los planos se midieron sobre una vista de 1600 px de ancho
const P = (x, y) => [x * K, y * K];
const ESCALA = 0.47;                    // tamaño de los personajes sobre el fondo

// Tamaño de fotograma de cada hoja (3 columnas × 4 filas: abajo, izquierda, derecha, arriba)
const HOJAS = {
  loco: [134, 250], loco_apagado: [134, 250], chico: [115, 252], chica: [109, 244],
  tendero: [179, 262], vecina: [142, 259], caballero: [115, 254],
  tribu_hombre: [155, 247], tribu_mujer: [149, 248], pensador: [173, 244],
  embalsamador: [122, 259], heraclito: [154, 252], platon: [143, 248],
  socrates: [172, 252], simmias: [143, 243], cebes: [135, 249], glaucon: [130, 248], carcelero: [162, 256], geometra: [149, 246],
  descartes_joven: [160, 255], descartes: [141, 236],
  ortega: [120, 251], pintora: [155, 251], pastor: [155, 251], vendedor: [142, 251], astronomo: [124, 251]
};
const FILA = { abajo: 0, izquierda: 1, derecha: 2, arriba: 3 };
const TACTIL = 'ontouchstart' in window || (window.matchMedia && matchMedia('(pointer: coarse)').matches) || /[?&]tactil=1/.test(location.search);
const PULSA = TACTIL ? 'Toca' : 'E';
// Dentro de Aletheia (en el portátil de Alex): se entra directo al juego y al terminar se avisa a Aletheia
const PARAMS = new URLSearchParams(location.search);
const EMBEBIDO = PARAMS.get('embebido') === '1';
// Retrato de cada nombre en los diálogos («Nombre!:» en el guion = gritando)
const RETRATOS = { Loco: 'loco', Vecina: 'vecina', Caballero: 'caballero', Tendero: 'tendero', Manuel: 'profe',
  Cazador: 'tribu_hombre', Recolectora: 'tribu_mujer', Pensador: 'pensador', Embalsamador: 'embalsamador', 'Heráclito': 'heraclito', 'Platón': 'platon',
  'Sócrates': 'socrates', Simmias: 'simmias', Cebes: 'cebes', 'Glaucón': 'glaucon', Carcelero: 'carcelero', 'Geómetra': 'geometra',
  Descartes: 'descartes', Genio: 'genio', Ortega: 'ortega', Pintora: 'pintora', Pastor: 'pastor', Vendedor: 'vendedor', 'Astrónomo': 'astronomo' };
const NOMBRE_PROFE = 'Manuel, el profe';
// Capas recortadas con su silueta (farolas, árboles...) para pasar por detrás: { escena: [{ n, x, y, base }] } en píxeles del fondo
const CAPAS = {};

// =====================================================================
class PortadaScene extends Phaser.Scene {
  constructor() { super('portada'); }
  // Al volver de un juego, la escena se reinicia: hay que soltar los cerrojos de la vez anterior
  init() { this.yendo = false; this.jugando = false; }
  preload() {
    ['plaza', 'calle', 'plazuela', 'iglesia', 'campamento', 'puerto', 'habitacion', 'taller', 'camino', 'celda', 'ideas', 'jardin', 'terrazas', 'estufa', 'estudio', 'dormitorio', 'sierra', 'feria', 'casa_jardin'].forEach(n => this.load.image(n, 'assets/' + n + '.jpg'));
    ['caja', 'muelle', 'ruedas', 'pendulo', 'esfera', 'aguja_hora', 'aguja_min', 'campana', 'martillo', 'bailarina'].forEach(n => this.load.image('pz_' + n, 'assets/pz_' + n + '.png?v=' + VER_IMG));
    Object.entries(HOJAS).forEach(([n, [w, h]]) => this.load.spritesheet(n, 'assets/' + n + '.png', { frameWidth: w, frameHeight: h }));
    ['loco', 'vecina', 'caballero', 'tendero'].forEach(n => {
      this.load.image('retrato_' + n, 'assets/retrato_' + n + '.png?v=' + VER_IMG);
      this.load.image('retrato_' + n + '_grito', 'assets/retrato_' + n + '_grito.png?v=' + VER_IMG);
    });
    this.load.image('retrato_profe', 'assets/retrato_profe.png?v=' + VER_IMG);
    ['barca', 'isla_cartel', 'isla_faro', 'isla_reloj', 'barca_amarrada_0', 'barca_amarrada_1', 'barca_amarrada_2'].forEach(n => this.load.image(n, 'assets/' + n + '.png'));
    ['tribu_hombre', 'tribu_mujer', 'pensador', 'embalsamador', 'heraclito', 'platon', 'socrates', 'simmias', 'cebes', 'glaucon', 'carcelero', 'geometra', 'descartes_joven', 'descartes', 'genio', 'ortega', 'pintora', 'pastor', 'vendedor', 'astronomo'].forEach(n => this.load.image('retrato_' + n, 'assets/retrato_' + n + '.png?v=' + VER_IMG));
    ['genio', 'vendedor', 'astronomo'].forEach(n => this.load.image('retrato_' + n + '_grito', 'assets/retrato_' + n + '_grito.png?v=' + VER_IMG));
    [0, 1, 2].forEach(i => this.load.image('genio_' + i, 'assets/genio_' + i + '.png?v=' + VER_IMG));
    this.load.image('retrato_loco_apagado', 'assets/retrato_loco_apagado.png?v=' + VER_IMG);
    this.load.image('retrato_loco_apagado_grito', 'assets/retrato_loco_apagado_grito.png?v=' + VER_IMG);
    Object.values(CAPAS).forEach(l => l.forEach(c => this.load.image('capa_' + c.n, 'assets/capa_' + c.n + '.png')));
  }
  create() {
    this.cameras.main.resetFX();
    if (EMBEBIDO && !this.registry.get('embebidoIniciado')) {
      this.registry.set('embebidoIniciado', true);
      this.registry.set('quien', PARAMS.get('quien') === 'chica' ? 'chica' : 'chico');
      this.registry.set('postura', null);
      this.registry.set('notas', 0);
      this.add.rectangle(0, 0, 1280, 720, 0x14110f).setOrigin(0);
      const t = this.add.text(640, 360, TACTIL ? 'Toca para empezar' : 'Haz clic para empezar', { fontFamily: FUENTE, fontSize: '30px', color: '#f3e6c8' }).setOrigin(0.5);
      this.tweens.add({ targets: t, alpha: 0.4, duration: 800, yoyo: true, repeat: -1 });
      // Un toque dentro del juego permite que suene el audio
      this.input.once('pointerdown', () => { Sonido.iniciar(); this.scene.start(PARAMS.get('juego') || 'celda'); });
      this.input.keyboard.once('keydown', () => { Sonido.iniciar(); this.scene.start(PARAMS.get('juego') || 'celda'); });
      return;
    }
    this.cameras.main.setAlpha(1);
    // Si se vuelve de terminar un juego, directamente al menú de ese autor (sin volver a elegir personaje)
    if (this.registry.get('enJuego') && this.registry.get('quien')) {
      this.registry.set('enJuego', false);
      const autor = AUTORES.find(a => a.nombre === this.registry.get('autor'));
      Sonido.callar(0.5);
      if (autor) this.menuJuegos(autor); else this.menuAutores();
      return;
    }
    this.add.image(0, 0, 'plaza').setOrigin(0).setScale(0.5).setAlpha(0.35);
    this.add.rectangle(0, 0, 1280, 720, 0x14110f, 0.55).setOrigin(0);
    this.add.text(640, 150, 'LOS JUEGOS DEL PROFE', { fontFamily: FUENTE, fontSize: '56px', fontStyle: 'bold', color: '#f3e6c8' }).setOrigin(0.5).setLetterSpacing(8);
    this.add.text(640, 215, 'Platón · Descartes · Nietzsche · Ortega', { fontFamily: FUENTE, fontSize: '22px', color: '#d6c3a0' }).setOrigin(0.5);
    this.add.text(640, 330, '¿Quién vas a ser?', { fontFamily: FUENTE, fontSize: '22px', color: '#f3e6c8' }).setOrigin(0.5);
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
    this.registry.set('quien', quien);
    // Enlace directo a un autor: ?autor=platon
    const pedido = (new URLSearchParams(location.search).get('autor') || '').toLowerCase();
    const autor = AUTORES.find(a => a.nombre.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '') === pedido);
    if (autor) this.menuJuegos(autor); else this.menuAutores();
  }

  fondoMenu(titulo, sub) {
    this.children.removeAll(true);
    this.add.image(0, 0, 'plaza').setOrigin(0).setScale(0.5).setAlpha(0.3);
    this.add.rectangle(0, 0, 1280, 720, 0x14110f, 0.65).setOrigin(0);
    this.add.text(640, 100, titulo, { fontFamily: FUENTE, fontSize: '30px', fontStyle: 'bold', color: '#f3e6c8' }).setOrigin(0.5).setLetterSpacing(4);
    this.add.text(640, 146, sub, { fontFamily: FUENTE, fontSize: '20px', color: '#a8977a' }).setOrigin(0.5);
  }

  caja(y, titulo, sub, listo, accion) {
    const caja = this.add.rectangle(640, y, 760, 82, 0x1a1512, 0.92).setStrokeStyle(2, listo ? 0xa8977a : 0x4a4036);
    this.add.text(300, y - 22, titulo, { fontFamily: FUENTE, fontSize: '24px', fontStyle: 'bold', color: listo ? '#f3e6c8' : '#6f6250' });
    this.add.text(300, y + 10, listo ? sub : sub + ' · próximamente', { fontFamily: FUENTE, fontSize: '16px', color: listo ? '#d6c3a0' : '#6f6250' });
    if (!listo) return;
    caja.setInteractive({ useHandCursor: true });
    caja.on('pointerover', () => caja.setStrokeStyle(2, 0xe8b04a));
    caja.on('pointerout', () => caja.setStrokeStyle(2, 0xa8977a));
    caja.on('pointerdown', accion);
  }

  menuAutores() {
    this.fondoMenu('LOS JUEGOS DEL PROFE', 'Elige un autor');
    AUTORES.forEach((a, i) => {
      const listos = a.juegos.filter(j => j.escena).length;
      this.caja(236 + i * 92, a.nombre, a.sub + (listos ? ' · ' + listos + (listos === 1 ? ' juego' : ' juegos') : ''), listos > 0, () => { Sonido.elegir(); this.menuJuegos(a); });
    });
  }

  menuJuegos(a) {
    this.registry.set('autor', a.nombre);
    this.fondoMenu('LOS JUEGOS DEL PROFE · ' + a.nombre.toUpperCase(), 'Elige un texto');
    a.juegos.forEach((j, i) => this.caja(236 + i * 92, j.titulo, j.sub, !!j.escena, () => this.jugar(j)));
    const volver = this.add.text(70, 40, '← Autores', { fontFamily: FUENTE, fontSize: '18px', color: '#d6c3a0', backgroundColor: '#1a1512', padding: { x: 12, y: 6 } }).setInteractive({ useHandCursor: true });
    volver.on('pointerdown', () => { Sonido.tic(); this.menuAutores(); });
  }

  jugar(j) {
    if (this.jugando) return;
    this.jugando = true;
    Sonido.elegir();
    this.registry.set('postura', null);
    this.registry.set('notas', 0);
    this.registry.set('enJuego', true);
    this.cameras.main.fadeOut(500, 20, 17, 15);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start(j.escena));
  }
}

// Juegos disponibles por autor (los que no tienen escena aún salen como «próximamente»)
const JUEGOS = [
  { titulo: '§125 · El loco', sub: 'La gaya ciencia · «Dios ha muerto»', escena: 'plaza' },
  { titulo: '§343 · Lo que significa nuestra alegría', sub: 'La gaya ciencia · el ocaso y la aurora', escena: 'ocaso' },
  { titulo: '§110 · Origen del conocimiento', sub: 'La gaya ciencia · los errores que conservan la vida', escena: 'tribu' },
  { titulo: '§355 · Nuestro concepto de «conocimiento»', sub: 'La gaya ciencia · lo familiar y lo extraño', escena: 'conocido' },
  { titulo: 'Crepúsculo de los ídolos', sub: 'La «razón» en la filosofía · la fábula del mundo verdadero', escena: 'taller' }
];
const AUTORES = [
  { nombre: 'Platón', sub: 'Fedón · República VI', juegos: [
    { titulo: 'Fedón · Lo igual en sí', sub: 'La cárcel de Sócrates · conocer es recordar', escena: 'celda' },
    { titulo: 'República VI · El sol y la línea', sub: 'La Idea de Bien y los grados del conocimiento', escena: 'jardin' }
  ] },
  { nombre: 'Descartes', sub: 'Discurso del método · Meditaciones', juegos: [
    { titulo: 'Discurso del método · La habitación de la estufa', sub: 'Un reloj estropeado y las cuatro reglas del método', escena: 'estufa' },
    { titulo: 'Meditaciones · Junto al fuego', sub: 'Los sentidos, el sueño, el genio maligno y el «soy, existo»', escena: 'meditaciones' }
  ] },
  { nombre: 'Nietzsche', sub: 'La gaya ciencia · Crepúsculo de los ídolos', juegos: JUEGOS },
  { nombre: 'Ortega', sub: 'El tema de nuestro tiempo · Sobre la historia del ser', juegos: [
    { titulo: 'La doctrina del punto de vista', sub: 'Dos miradas al mismo valle · el perspectivismo', escena: 'sierra' },
    { titulo: 'Relativismo y racionalismo', sub: 'La feria de las verdades y la torre de cristal', escena: 'feria' },
    { titulo: 'Sobre la historia del ser', sub: 'De «pienso» a «vivo»: la circunstancia', escena: 'casa' }
  ] }
];

// =====================================================================
// Escena base: todo lo que comparten la plaza, las calles y las iglesias
// =====================================================================
class EscenaBase extends Phaser.Scene {

  // cfg: { fondo, suelo: [[x,y]...], bloques: [[x,y,w,h]...], elipses: [[x,y,rx,ry]...], yo: [x,y,dir], noche: 0-1 }
  montar(cfg) {
    this.add.image(0, 0, cfg.fondo).setOrigin(0).setDepth(0);
    this.cameras.main.setBounds(0, 0, 2560, 1440);
    this.cameras.main.setRotation(0);
    this.crearAnimaciones();
    this.suelo = new Phaser.Geom.Polygon(cfg.suelo.map(([x, y]) => new Phaser.Geom.Point(x * K, y * K)));
    this.bloques = (cfg.bloques || []).map(([x, y, w, h]) => new Phaser.Geom.Rectangle(x * K, y * K, w * K, h * K));
    this.elipses = (cfg.elipses || []).map(([x, y, rx, ry]) => new Phaser.Geom.Ellipse(x * K, y * K, rx * 2 * K, ry * 2 * K));
    this.capas = (CAPAS[cfg.fondo] || []).map(c => { const im = this.add.image(c.x, c.y, 'capa_' + c.n).setOrigin(0).setDepth(c.base); im.base = c.base; return im; });
    this.escala = cfg.escala || ESCALA;   // en interiores pequeños los personajes van más grandes
    this.npcs = [];
    this.puntos = [];
    this.giro = 0;
    this.distPasos = 0;
    this.quien = this.registry.get('quien') || 'chico';
    const [yx, yy, ydir] = cfg.yo;
    this.yo = this.personaje(this.quien, ...P(yx, yy), ydir);
    this.cameras.main.startFollow(this.yo, true, 0.12, 0.12);
    this.crearTexturas();
    this.oscuridad = this.add.rectangle(-100, -100, 1480, 920, 0x1d2747, cfg.noche || 0).setOrigin(0).setScrollFactor(0).setDepth(6000).setBlendMode(Phaser.BlendModes.MULTIPLY);
    this.crearInterfaz();
    this.crearControles();
    this.cameras.main.fadeIn(900, 13, 11, 10);
  }

  // Halo de luz fijo en el mundo (farolas, velas...)
  luz(x, y, escala = 1, alfa = 0.7) {
    return this.add.image(x * K, y * K, 'halo').setDepth(6003).setBlendMode(Phaser.BlendModes.ADD).setScale(escala).setAlpha(alfa);
  }

  // Ir a otra escena con fundido
  irA(escena, datos) {
    if (this.yendo) return;
    this.yendo = true;
    this.bloqueado = true;
    this.cameras.main.fadeOut(900, 13, 11, 10);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start(escena, datos));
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
    const s = this.add.sprite(x, y, clave, FILA[dir] * 3 + 1).setOrigin(0.5, 1 - 3 / h).setScale(this.escala || ESCALA).setDepth(y);
    s.clave = clave; s.dir = dir;
    return s;
  }

  // Un personaje que no es el jugador y contra el que se choca
  npc(clave, x, y, dir) {
    const s = this.personaje(clave, x, y, dir);
    this.npcs.push(s);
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
    this.tweens.add({ targets: s, x, y, duration: Math.max(1, d / vel * 1000), onUpdate: () => {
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
      const c = this.textures.createCanvas('bruma_arriba', 18, 250), x = c.getContext();
      const g = x.createLinearGradient(0, 0, 0, 250);
      g.addColorStop(0, 'rgba(70,76,92,1)'); g.addColorStop(0.55, 'rgba(70,76,92,0.75)'); g.addColorStop(1, 'rgba(70,76,92,0)');
      x.fillStyle = g; x.fillRect(0, 0, 18, 250); c.refresh();
    }
  }

  // ---------- Interfaz ----------
  crearInterfaz() {
    const D = 9000, sf = o => o.setScrollFactor(0).setDepth(D);
    this.txtObjetivo = sf(this.add.text(24, 20, '', { fontFamily: FUENTE, fontSize: TACTIL ? '26px' : '20px', color: '#f3e6c8', backgroundColor: '#14110fcc', padding: { x: 14, y: 8 }, wordWrap: { width: 900 } })).setVisible(false);
    this.caja = sf(this.add.rectangle(640, TACTIL ? 610 : 616, 1200, TACTIL ? 200 : 172, 0x1a1512, 0.94).setStrokeStyle(2, 0xa8977a)).setVisible(false);
    this.txtNombre = sf(this.add.text(70, TACTIL ? 520 : 542, '', { fontFamily: FUENTE, fontSize: TACTIL ? '25px' : '20px', fontStyle: 'bold', color: '#e8b04a' })).setDepth(D + 1).setVisible(false);
    this.txtDialogo = sf(this.add.text(70, TACTIL ? 554 : 572, '', { fontFamily: FUENTE, fontSize: TACTIL ? '33px' : '26px', color: '#f3e6c8', wordWrap: { width: 1140 }, lineSpacing: TACTIL ? 5 : 6 })).setDepth(D + 1).setVisible(false);
    this.retrato = sf(this.add.image(190, 704, 'retrato_loco').setOrigin(0.5, 1).setScale(0.78)).setDepth(D + 2).setVisible(false);
    this.txtSigue = sf(this.add.text(1214, 688, TACTIL ? '▸' : 'E ▸', { fontFamily: FUENTE, fontSize: TACTIL ? '26px' : '18px', color: '#a8977a' }).setOrigin(1, 0.5)).setDepth(D + 1).setVisible(false);
    this.aviso = this.add.text(0, 0, '', { fontFamily: FUENTE, fontSize: TACTIL ? '28px' : '20px', color: '#e8b04a', backgroundColor: '#14110fcc', padding: TACTIL ? { x: 16, y: 8 } : { x: 10, y: 4 } })
      .setOrigin(0.5, 1).setDepth(8000).setVisible(false).setInteractive({ useHandCursor: true });
    this.aviso.on('pointerdown', (p, lx, ly, ev) => { ev.stopPropagation(); if (this.puntoActivo && !this.hablando && !this.bloqueado) this.usarPunto(this.puntoActivo); });

    // Botón de la nota del profe (aparece en las frases que tienen explicación)
    this.btnProfe = sf(this.add.text(1240, TACTIL ? 490 : 520, TACTIL ? '?  Nota del profe' : '? El profe (Q)', { fontFamily: FUENTE, fontSize: TACTIL ? '30px' : '18px', fontStyle: 'bold', color: '#14110f', backgroundColor: '#e8b04a', padding: TACTIL ? { x: 24, y: 16 } : { x: 12, y: 6 } }).setOrigin(1, 1))
      .setDepth(D + 3).setVisible(false).setInteractive({ useHandCursor: true });
    this.btnProfe.on('pointerdown', (p, lx, ly, ev) => { ev.stopPropagation(); this.abrirNota(); });
    this.panelNota = this.add.container(0, 0).setScrollFactor(0).setDepth(D + 10).setVisible(false);
    const fondoNota = this.add.rectangle(0, 0, 1280, 720, 0x0d0b0a, 0.82).setOrigin(0).setInteractive();
    fondoNota.on('pointerdown', (p, lx, ly, ev) => { ev.stopPropagation(); this.cerrarNota(); });
    const marco = this.add.rectangle(640, 360, 1160, TACTIL ? 480 : 330, 0x1f1914, 1).setStrokeStyle(2, 0xe8b04a);
    this.retratoNota = this.add.image(220, TACTIL ? 590 : 525, 'retrato_profe').setOrigin(0.5, 1).setScale(0.72);
    const nombreNota = this.add.text(400, TACTIL ? 140 : 215, NOMBRE_PROFE, { fontFamily: FUENTE, fontSize: TACTIL ? '26px' : '20px', fontStyle: 'bold', color: '#e8b04a' });
    this.txtNota = this.add.text(400, TACTIL ? 180 : 250, '', { fontFamily: FUENTE, fontSize: TACTIL ? '29px' : '23px', color: '#f3e6c8', wordWrap: { width: 790 }, lineSpacing: TACTIL ? 6 : 7 });
    const cerrar = this.add.text(1200, TACTIL ? 590 : 515, TACTIL ? 'Toca para volver' : 'E · volver', { fontFamily: FUENTE, fontSize: TACTIL ? '22px' : '16px', color: '#a8977a' }).setOrigin(1, 1);
    this.panelNota.add([fondoNota, marco, this.retratoNota, nombreNota, this.txtNota, cerrar]);
    this.teclaQ = this.input.keyboard.addKey('Q');

    // Elecciones
    this.cajaElegir = sf(this.add.rectangle(640, 360, TACTIL ? 1060 : 980, 10, 0x1a1512, 0.96).setStrokeStyle(2, 0xe8b04a)).setVisible(false);
    this.txtPregunta = sf(this.add.text(640, 0, '', { fontFamily: FUENTE, fontSize: TACTIL ? '30px' : '24px', color: '#f3e6c8', align: 'center', wordWrap: { width: 940 } }).setOrigin(0.5, 0)).setDepth(D + 1).setVisible(false);
    this.botones = [0, 1, 2, 3].map(i => {
      const t = sf(this.add.text(640, 0, '', { fontFamily: FUENTE, fontSize: TACTIL ? '28px' : '22px', color: '#d6c3a0', align: 'center', wordWrap: { width: 940 }, padding: TACTIL ? { y: 6 } : {} }).setOrigin(0.5, 0)).setDepth(D + 1).setVisible(false).setInteractive({ useHandCursor: true });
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
    this.toque = null;
    this.joy = null;
    // Joystick tenue: solo se ve mientras se arrastra
    this.joyBase = this.add.circle(0, 0, 62, 0x14110f, 0.22).setStrokeStyle(3, 0xf3e6c8, 0.6).setScrollFactor(0).setDepth(8500).setVisible(false);
    this.joyMando = this.add.circle(0, 0, 26, 0xf3e6c8, 0.6).setScrollFactor(0).setDepth(8501).setVisible(false);

    this.input.on('pointerdown', p => {
      Sonido.iniciar();
      if (this.notaAbierta) { this.cerrarNota(); return; }
      if (this.alTocar) { this.alTocar(); return; }
      if (this.hablando) {
        // Un toque cerca del botón del profe abre la nota (no pasa la línea por error)
        if (this.btnProfe.visible && this.notaActual) {
          const bb = this.btnProfe.getBounds();
          if (p.x > bb.x - 70 && p.x < bb.right + 40 && p.y > bb.y - 50 && p.y < bb.bottom + 45) { this.abrirNota(); return; }
        }
        this.siguienteLinea(); return;
      }
      if (this.eligiendo || this.bloqueado) return;
      this.toque = { x0: p.x, y0: p.y, arrastre: false };
    });
    this.input.on('pointermove', p => {
      const t = this.toque;
      if (!t || !p.isDown) return;
      const dx = p.x - t.x0, dy = p.y - t.y0, d = Math.hypot(dx, dy);
      if (!t.arrastre && d > 14) {
        t.arrastre = true;
        this.joyBase.setPosition(t.x0, t.y0).setVisible(true);
        this.joyMando.setVisible(true);
      }
      if (t.arrastre) {
        const r = Math.min(d, 62);
        this.joyMando.setPosition(t.x0 + dx / d * r, t.y0 + dy / d * r);
        this.joy = d > 8 ? [dx / d, dy / d, Math.min(1, Math.max(0.35, d / 62))] : null;
      }
    });
    const soltar = () => {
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
  // Cada línea puede ser:
  //   · un texto («Nombre: frase», «Nombre!: frase» gritada, o narración)
  //   · un objeto { t: texto, nota: explicación del profe }
  //   · una función, que se ejecuta al llegar a ella
  decir(lineas, alFinal) {
    this.cola = [].concat(...lineas.map(l => this.trocear(l)));
    this.alFinal = alFinal || null;
    this.hablando = true;
    this.notaActual = null;
    this.toque = null; this.joy = null;
    if (this.joyBase) { this.joyBase.setVisible(false); this.joyMando.setVisible(false); }
    this.pararYo();
    this.aviso.setVisible(false);
    this.siguienteLinea();
  }

  // Una frase demasiado larga para la caja se parte en trozos por las frases (la nota va con el primero)
  trocear(l) {
    if (typeof l === 'function') return [l];
    const texto = typeof l === 'object' ? l.t : l;
    const m = texto.match(/^([A-ZÁÉÍÓÚÑ][^:!]{1,22})(!?): (.*)$/s);
    const habla = m && (m[1] in RETRATOS);
    const prefijo = habla ? m[1] + m[2] + ': ' : '', cuerpo = habla ? m[3] : texto;
    const limite = TACTIL ? (habla ? 145 : 200) : (habla ? 185 : 245);
    if (cuerpo.length <= limite) return [l];
    // Primero por frases; solo si una frase no cabe, se parte por «;», «:» o comas
    const frases = [];
    cuerpo.split(/(?<=[.!?…»)]) (?=[«¿¡(A-ZÁÉÍÓÚÑ0-9])/).forEach(f => {
      if (f.length <= limite) { frases.push(f); return; }
      let partes = f.split(/(?<=[;:]) /);
      if (partes.some(p => p.length > limite)) partes = [].concat(...partes.map(p => p.length > limite ? p.split(/(?<=,) /) : [p]));
      let actual = '';
      partes.forEach(p => { if (actual && (actual + ' ' + p).length > limite) { frases.push(actual); actual = p; } else actual = actual ? actual + ' ' + p : p; });
      if (actual) frases.push(actual);
    });
    const trozos = [];
    frases.forEach(f => {
      const ult = trozos.length - 1;
      if (ult >= 0 && (trozos[ult] + ' ' + f).length <= limite) trozos[ult] += ' ' + f;
      else trozos.push(f);
    });
    return trozos.map((t, i) => {
      const s = prefijo + (i > 0 ? '… ' : '') + t;
      return typeof l === 'object' && i === 0 ? { t: s, nota: l.nota } : s;
    });
  }

  siguienteLinea() {
    if (this.notaAbierta) return;
    while (this.cola.length && typeof this.cola[0] === 'function') this.cola.shift()();
    // Si se pasa una frase con nota sin abrirla, la nota sigue disponible en la frase siguiente
    const previa = this.notaActual && !this.notaVista && !this.notaArrastrada ? this.notaActual : null;
    this.notaActual = null;
    this.notaVista = false;
    this.notaArrastrada = false;
    this.btnProfe.setVisible(false);
    if (!this.cola.length) {
      this.hablando = false;
      [this.caja, this.txtNombre, this.txtDialogo, this.txtSigue, this.retrato].forEach(o => o.setVisible(false));
      const f = this.alFinal; this.alFinal = null;
      if (f) f();
      return;
    }
    let l = this.cola.shift();
    if (typeof l === 'object') { this.notaActual = l.nota; l = l.t; }
    if (!this.notaActual && previa) { this.notaActual = previa; this.notaArrastrada = true; }
    let m = l.match(/^([A-ZÁÉÍÓÚÑ][^:!]{1,22})(!?): (.*)$/s);
    // Solo es un personaje si el nombre es de alguien (si no, es narración con dos puntos: «Así pues: ...»)
    if (m && !(m[1] in RETRATOS) && m[1] !== 'Cartel') m = null;
    // Después de romper la linterna, el retrato del loco la lleva apagada
    const quien = m && m[1] === 'Loco' && this.loco && this.loco.clave === 'loco_apagado' ? 'loco_apagado' : m && RETRATOS[m[1]];
    let clave = quien ? 'retrato_' + quien + (m[2] ? '_grito' : '') : null;
    if (clave && !this.textures.exists(clave)) clave = 'retrato_' + quien;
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
    this.txtNombre.setText(m ? (m[1] === 'Manuel' ? NOMBRE_PROFE : m[1]) : '').setX(x0);
    this.txtDialogo.setText(m ? m[3] : l).setX(x0).setWordWrapWidth(1210 - x0).setColor(m ? '#f3e6c8' : '#cfc0a3').setFontStyle(m ? 'normal' : 'italic');
    [this.caja, this.txtNombre, this.txtDialogo, this.txtSigue].forEach(o => o.setVisible(true));
    if (this.notaActual && this.notaArrastrada) this.btnProfe.setVisible(true).setScale(1);
    else if (this.notaActual) {
      this.btnProfe.setVisible(true).setScale(0.6);
      this.tweens.add({ targets: this.btnProfe, scale: 1, duration: 260, ease: 'Back.easeOut' });
      Sonido.tic();
    }
  }

  // ---------- Notas del profe ----------
  abrirNota() {
    if (!this.notaActual || this.notaAbierta) return;
    this.notaAbierta = true;
    this.notaVista = true;
    this.txtNota.setText(this.notaActual);
    this.panelNota.setVisible(true).setAlpha(0);
    this.tweens.add({ targets: this.panelNota, alpha: 1, duration: 200 });
    this.retratoNota.setY(580); this.tweens.add({ targets: this.retratoNota, y: 545, duration: 260, ease: 'Back.easeOut' });
    this.registry.set('notas', (this.registry.get('notas') || 0) + 1);
    Sonido.voz('profe');
  }

  cerrarNota() {
    if (!this.notaAbierta) return;
    this.panelNota.setVisible(false);
    // Se espera un instante para que el mismo toque no pase también la línea
    this.time.delayedCall(120, () => { this.notaAbierta = false; });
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
    const anchoE = TACTIL ? 1060 : 980;
    this.cajaElegir.setSize(anchoE, alto + 30).setPosition(640, 360).setVisible(true);
    this.cajaElegir.setDisplayOrigin(anchoE / 2, (alto + 30) / 2);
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
    const m = 16 * Math.min(1.6, (this.escala || ESCALA) / ESCALA);
    return [x - m, x, x + m].every(px => this.suelo.contains(px, y)
      && !this.bloques.some(b => b.contains(px, y)) && !this.elipses.some(e => e.contains(px, y)))
      && !this.personajesCerca(x, y);
  }

  personajesCerca(x, y) {
    return this.npcs.concat(this.loco ? [this.loco] : []).some(s => s && s.visible && s.alpha > 0.5 && Math.abs(s.x - x) < 34 && Math.abs(s.y - y) < 18);
  }

  pararYo() { if (this.yo) { this.yo.anims.stop(); this.yo.setFrame(FILA[this.yo.dir] * 3 + 1); } }

  // Si estás detrás de un árbol o una farola, se vuelve medio transparente para no perderte
  actualizarCapas() {
    this.capas.forEach(c => {
      const detras = this.yo.y < c.base && this.yo.x > c.x && this.yo.x < c.x + c.width && this.yo.y - 60 > c.y && this.yo.y - 100 < c.y + c.height;
      const objetivo = detras ? 0.5 : 1;
      if (Math.abs(c.alpha - objetivo) > 0.01) c.setAlpha(c.alpha + (objetivo - c.alpha) * 0.2);
    });
  }

  update(time, delta) {
    this.actualizarCapas();
    const J = Phaser.Input.Keyboard.JustDown;
    const pulsaE = J(this.teclaE) || J(this.teclaEsp) || J(this.teclaIntro);
    if (this.notaAbierta) { if (pulsaE || J(this.teclaQ)) this.cerrarNota(); return; }
    if (this.alPulsar && pulsaE) { this.alPulsar(); return; }
    if (this.hablando) {
      if (J(this.teclaQ)) { this.abrirNota(); return; }
      if (pulsaE) this.siguienteLinea();
      return;
    }
    if (this.eligiendo) {
      if (J(this.cursores.down) || J(this.wasd.S)) { this.sel = (this.sel + 1) % this.opciones.length; this.pintarEleccion(); Sonido.tic(); }
      if (J(this.cursores.up) || J(this.wasd.W)) { this.sel = (this.sel + this.opciones.length - 1) % this.opciones.length; this.pintarEleccion(); }
      if (pulsaE) this.confirmarEleccion();
      return;
    }
    if (this.porFotograma) this.porFotograma(time, delta);
    if (this.bloqueado) return;

    // Dirección pedida (teclado o joystick)
    let vx = 0, vy = 0;
    if (this.cursores.left.isDown || this.wasd.A.isDown) vx -= 1;
    if (this.cursores.right.isDown || this.wasd.D.isDown) vx += 1;
    if (this.cursores.up.isDown || this.wasd.W.isDown) vy -= 1;
    if (this.cursores.down.isDown || this.wasd.S.isDown) vy += 1;
    let fuerza = 1;
    if (!vx && !vy && this.joy) { vx = this.joy[0]; vy = this.joy[1]; fuerza = this.joy[2]; }
    // Brújula loca: las direcciones giran
    if ((vx || vy) && this.giro) {
      const a = Phaser.Math.DegToRad(this.giro), c = Math.cos(a), s = Math.sin(a);
      [vx, vy] = [vx * c - vy * s, vx * s + vy * c];
    }
    this.moverYo(vx, vy, fuerza, delta);
    this.despuesDeMover(pulsaE);
  }

  moverYo(vx, vy, fuerza, delta) {
    if (vx || vy) {
      const n = Math.hypot(vx, vy), v = 230 * fuerza * delta / 1000 * Math.sqrt((this.escala || ESCALA) / ESCALA);
      const nx = this.yo.x + vx / n * v, ny = this.yo.y + vy / n * v;
      let movio = false;
      // Si por lo que sea estás en un sitio no pisable, puedes salir andando en cualquier dirección
      const atascado = !this.puedePisar(this.yo.x, this.yo.y);
      if (this.puedePisar(nx, ny) || (atascado && this.suelo.contains(nx, ny))) { this.yo.setPosition(nx, ny); movio = true; }
      else if (vx && this.puedePisar(nx, this.yo.y)) { this.yo.x = nx; movio = true; }
      else if (vy && this.puedePisar(this.yo.x, ny)) { this.yo.y = ny; movio = true; }
      const dir = Math.abs(vx) > Math.abs(vy) ? (vx > 0 ? 'derecha' : 'izquierda') : (vy > 0 ? 'abajo' : 'arriba');
      this.yo.dir = dir;
      if (movio) {
        this.yo.anims.play(this.yo.clave + '-' + dir, true);
        this.distPasos += v;
        if (this.distPasos > 62) { this.distPasos = 0; Sonido.paso(); }
      } else this.pararYo();
      this.yo.setDepth(this.yo.y);
    } else this.pararYo();
  }

  despuesDeMover(pulsaE) {
    // Punto de interacción más cercano
    let mejor = null, dm = 1e9;
    this.puntos.forEach(p => {
      if (p.activo && !p.activo()) return;
      const px = p.quien ? p.quien.x : p.x * K, py = p.quien ? p.quien.y : p.y * K, r = p.r || 120;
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
    } else this.aviso.setVisible(false);
    if (mejor && pulsaE) this.usarPunto(mejor);

    if (this.alMoverse) this.alMoverse();

  }

  usarPunto(p) {
    if (p.quien) { this.mirarA(this.yo, p.quien); this.mirarA(p.quien, this.yo); }
    p.accion();
  }

  // ---------- Piezas comunes de los juegos ----------
  // Barra con etiqueta en la interfaz: devuelve { poner(v 0-1) }
  barra(x, y, etiqueta, color, v = 0) {
    const D = 8900, ancho = 260;
    const t = this.add.text(x, y, etiqueta, { fontFamily: FUENTE, fontSize: '16px', fontStyle: 'bold', color: '#f3e6c8' }).setScrollFactor(0).setDepth(D);
    const fondo = this.add.rectangle(x, y + 24, ancho, 14, 0x14110f, 0.85).setOrigin(0).setStrokeStyle(2, 0xa8977a).setScrollFactor(0).setDepth(D);
    const lleno = this.add.rectangle(x + 2, y + 26, (ancho - 4) * v, 10, color).setOrigin(0).setScrollFactor(0).setDepth(D);
    const b = { v, objetos: [t, fondo, lleno] };
    b.poner = nv => { b.v = Phaser.Math.Clamp(nv, 0, 1); this.tweens.add({ targets: lleno, width: (ancho - 4) * b.v, duration: 600, ease: 'Quad.easeOut' }); };
    b.ver = si => b.objetos.forEach(o => o.setVisible(si));
    return b;
  }

  // Palabra grande que aparece y se va en el centro de la pantalla
  rotulo(texto, tam = 46, color = '#f3e6c8', ms = 1800) {
    const t = this.add.text(640, 300, texto, { fontFamily: FUENTE, fontSize: tam + 'px', fontStyle: 'bold', color, align: 'center', wordWrap: { width: 1100 } })
      .setOrigin(0.5).setScrollFactor(0).setDepth(9400).setAlpha(0).setScale(1.15);
    this.tweens.add({ targets: t, alpha: 1, scale: 1, duration: 400, yoyo: true, hold: ms, onComplete: () => t.destroy() });
  }

  // Al terminar: en Aletheia, se avisa al portátil; si no, al menú de juegos
  volverAlMenu() {
    if (EMBEBIDO && window.parent !== window) {
      window.parent.postMessage({ tipo: 'juegoProfeFin', juego: PARAMS.get('juego'), notas: this.registry.get('notas') || 0 }, '*');
      return;
    }
    this.cameras.main.setRotation(0);
    this.scene.start('portada');
  }

  // Cartel final común a todos los juegos
  cartelFin(titulo, sub, totalNotas) {
    this.bloqueado = true;
    this.objetivo('');
    Sonido.callar(3);
    this.tweens.add({ targets: this.velo, fillAlpha: 1, duration: 1500, onComplete: () => {
      const t = (y, s, tam, c) => this.add.text(640, y, s, { fontFamily: FUENTE, fontSize: tam, color: c, align: 'center', wordWrap: { width: 1000 } }).setOrigin(0.5).setScrollFactor(0).setDepth(9600);
      t(280, titulo, '44px', '#f3e6c8');
      t(345, sub, '24px', '#d6c3a0');
      t(430, 'Notas del profe que has abierto: ' + (this.registry.get('notas') || 0) + ' de ' + totalNotas, '20px', '#a8977a');
      t(650, EMBEBIDO ? (TACTIL ? 'Fin · toca para cerrar el juego' : 'Fin · pulsa E para cerrar el juego') : (TACTIL ? 'Fin · toca para volver al menú' : 'Fin · pulsa E para volver al menú'), '16px', '#6f6250');
      this.time.delayedCall(800, () => {
        const volver = () => this.volverAlMenu();
        this.alTocar = volver;
        this.alPulsar = volver;
      });
    } });
  }
}
