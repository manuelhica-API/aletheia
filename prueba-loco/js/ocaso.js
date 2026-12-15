// §343 «Lo que significa nuestra alegría» (La gaya ciencia)
// Primera parte: el ocaso en la plaza y la torre que se derrumba. Segunda parte: la aurora y el mar abierto.
// Traducción del pasaje: propia, a partir del original alemán (1882, dominio público).

const T343 = {
  sombras: 'El más grande de los acontecimientos recientes —que «Dios ha muerto», que la fe en el Dios cristiano ha dejado de ser creíble— empieza ya a proyectar sus primeras sombras sobre Europa.',
  pocos: 'Al menos a esos pocos cuya mirada tiene una sospecha lo bastante fuerte y fina para este espectáculo, les parece que se ha puesto algún sol, que alguna vieja y profunda confianza se ha vuelto duda.',
  viejo: 'A ellos, nuestro viejo mundo tiene que parecerles cada día más crepuscular, más receloso, más extraño, «más viejo».',
  noticia: 'Pero, en lo esencial, el acontecimiento es demasiado grande, demasiado lejano, demasiado ajeno a lo que muchos pueden comprender, como para decir que su noticia haya llegado ya.',
  moral: 'Y menos aún que muchos sepan lo que de verdad ha ocurrido: todo lo que, minada esa fe, tendrá que derrumbarse, porque estaba construido sobre ella, apoyado en ella, había crecido dentro de ella. Por ejemplo, toda nuestra moral europea.',
  profeta: 'Esta larga abundancia y sucesión de derribo, destrucción, hundimiento y vuelco que ahora se avecina: ¿quién la adivina hoy lo bastante para hacer de profeta de un oscurecimiento, de un eclipse de sol como probablemente nunca ha habido en la tierra?',
  aurora: 'Nosotros, los filósofos y «espíritus libres», ante la noticia de que «el viejo Dios ha muerto», nos sentimos de hecho iluminados por una nueva aurora.',
  corazon: 'Nuestro corazón se desborda de gratitud, asombro, presentimiento, expectación.',
  horizonte: 'Por fin el horizonte vuelve a parecernos libre, aunque no esté despejado; por fin nuestros barcos pueden volver a zarpar, zarpar a cualquier riesgo; toda audacia del que conoce vuelve a estar permitida.',
  mar: 'El mar, nuestro mar, vuelve a estar abierto. Quizá nunca hubo un mar tan «abierto».'
};

const NOTAS_343 = {
  sombras: 'Fíjate en el «empieza ya». La muerte de Dios no es un instante: es un proceso largo, como una puesta de sol. Sus consecuencias tardarán mucho en notarse del todo.',
  pocos: 'Solo lo ven los que tienen «sospecha en la mirada». Por eso a Nietzsche, junto con Marx y Freud, se le llama uno de los «maestros de la sospecha» (la expresión es del filósofo Paul Ricoeur).',
  moral: 'La clave del texto: si la moral cristiana se apoyaba en Dios, al caer Dios esa moral se queda sin fundamento. No basta con dejar de creer en Dios y conservar la misma moral como si nada.',
  profeta: 'Nietzsche se ve a sí mismo como ese profeta: anuncia el nihilismo, la época en la que los valores supremos pierden su valor.',
  aurora: 'Aquí cambia el tono: para los «espíritus libres», la muerte de Dios no es solo pérdida, también es liberación. Es el paso del nihilismo pasivo (todo se hunde) al activo (podemos crear valores nuevos).',
  mar: 'El mar abierto es la libertad del conocimiento: sin un puerto fijado de antemano y sin un mapa dado desde arriba. Da vértigo... y alegría. Por eso el texto habla de «nuestra alegría».'
};

// =====================================================================
// EL OCASO: la plaza al atardecer y la torre
// =====================================================================
class OcasoScene extends EscenaBase {
  constructor() { super('ocaso'); }
  init() { this.yendo = false; this.bloqueado = false; this.hablados = new Set(); this.torreHecha = false; }

  create() {
    this.montar({ fondo: 'plaza', suelo: SUELO_PLAZA, bloques: BLOQUES_PLAZA, elipses: [[797, 575, 155, 70]], yo: [812, 870, 'arriba'], noche: 0.2 });
    this.add.image(-100, -100, 'bruma_arriba').setOrigin(0).setScrollFactor(0).setDepth(6002).setDisplaySize(1480, 420).setTint(0xffc08a).setAlpha(0.45);
    // Luz de atardecer: naranja que se va oscureciendo
    this.tarde = this.add.rectangle(-100, -100, 1480, 920, 0xff9a5c, 0.62).setOrigin(0).setScrollFactor(0).setDepth(6001).setBlendMode(Phaser.BlendModes.MULTIPLY);
    this.tendero = this.npc('tendero', ...P(470, 525), 'abajo');
    this.vecina = this.npc('vecina', ...P(1080, 525), 'izquierda');
    this.caballero = this.npc('caballero', ...P(930, 690), 'arriba');
    const decirA = (quien, lineas) => () => this.decir(lineas, () => { this.hablados.add(quien); this.comprobar(); });
    this.puntos = [
      { quien: this.tendero, texto: 'hablar con el tendero', accion: decirA('t', ['Tendero: Hoy se ha vendido poco. Mañana será otro día, como siempre.', 'Tendero: ¿Lo de esta mañana? Un pobre hombre. Yo tengo que recoger el puesto.']) },
      { quien: this.vecina, texto: 'hablar con la vecina', accion: decirA('v', ['Vecina: ¿Te has fijado? Hoy ha oscurecido antes.', 'Vecina: Bah, será el otoño. Todos los años igual.']) },
      { quien: this.caballero, texto: 'hablar con el caballero', accion: decirA('c', ['Caballero: ¿El loco de esta mañana? Ya ni me acuerdo. Una anécdota para la sobremesa.', 'Caballero: El mundo sigue exactamente igual que ayer, joven. Mire a su alrededor.']) },
      { x: 655, y: 545, r: 110, texto: 'mirar el suelo', accion: () => this.decir(['Entre los adoquines todavía brillan unos trozos de cristal. Son de la linterna del loco. Nadie los ha barrido.']) },
      { x: 800, y: 475, r: 120, texto: 'mirar el cielo', accion: () => this.decir(['El sol se esconde detrás de la iglesia. La sombra del campanario cruza la plaza entera, cada vez más larga.']) }
    ];
    Sonido.iniciar();
    Sonido.callar(0.3);
    Sonido.ambiente('mercado', 0.3, 3);
    Sonido.ambiente('fuente', 0.4, 3);
    Sonido.ambiente('viento', 0.15, 3);
    this.time.delayedCall(800, () => this.decir([
      'Esa misma tarde. La plaza vuelve a ser la de siempre: se recogen los puestos, se cierran las contraventanas.',
      'Parece que no ha pasado nada.'
    ], () => this.objetivo('Pasea por la plaza. ¿Alguien se ha dado cuenta de lo que ha pasado?')));
  }

  comprobar() {
    if (this.torreHecha || this.hablados.size < 2) return;
    this.torreHecha = true;
    this.objetivo('');
    this.bloqueado = true;
    this.tweens.add({ targets: this.tarde, fillAlpha: 0.8, duration: 4000 });
    this.tweens.add({ targets: this.oscuridad, fillAlpha: 0.3, duration: 4000 });
    Sonido.ambiente('mercado', 0.05, 3);
    this.time.delayedCall(700, () => this.decir([
      'Nadie se ha dado cuenta. Pero el sol se está poniendo, y no es un atardecer cualquiera.',
      { t: T343.sombras, nota: NOTAS_343.sombras },
      { t: T343.pocos, nota: NOTAS_343.pocos },
      T343.viejo,
      T343.noticia
    ], () => this.abrirTorre()));
  }

  // ---------- La torre: todo lo que estaba construido sobre la fe, apoyado en ella, crecido dentro de ella ----------
  abrirTorre() {
    const D = 9200;
    const c = this.torre = this.add.container(0, 0).setScrollFactor(0).setDepth(D);
    const cielo = this.add.graphics();
    cielo.fillGradientStyle(0x3b2a4a, 0x3b2a4a, 0xd9825a, 0xd9825a, 1).fillRect(0, 0, 1280, 720);
    cielo.fillStyle(0x2a2118).fillRect(0, 640, 1280, 80);
    c.add(cielo);
    this.solTorre = this.add.circle(1160, 540, 70, 0xffd38a, 1);
    c.add(this.solTorre);
    this.tweens.add({ targets: this.solTorre, y: 700, duration: 14000 });
    c.add(this.add.text(640, 36, 'LA TORRE', { fontFamily: FUENTE, fontSize: '26px', fontStyle: 'bold', color: '#f3e6c8' }).setOrigin(0.5).setLetterSpacing(6));
    this.txtTorre = this.add.text(640, 76, '', { fontFamily: FUENTE, fontSize: '19px', color: '#f3e6c8', align: 'center', wordWrap: { width: 1000 } }).setOrigin(0.5, 0);
    c.add(this.txtTorre);

    const bloque = (x, y, w, h, texto, color, angulo = 0) => {
      const b = this.add.container(x, y).setAngle(angulo);
      const g = this.add.graphics();
      g.fillStyle(color).fillRoundedRect(-w / 2, -h / 2, w, h, 6);
      g.lineStyle(3, 0x1a1512).strokeRoundedRect(-w / 2, -h / 2, w, h, 6);
      b.add(g);
      b.add(this.add.text(0, 0, texto, { fontFamily: FUENTE, fontSize: '17px', fontStyle: 'bold', color: '#1a1512', align: 'center', wordWrap: { width: w - 16 } }).setOrigin(0.5));
      c.add(b);
      return b;
    };
    // Construido sobre ella
    this.piezas = [
      bloque(640, 330, 230, 56, 'El sentido de la vida', 0xd9c79f),
      bloque(530, 392, 220, 56, 'El deber', 0xc9b48a), bloque(750, 392, 220, 56, 'El castigo', 0xc9b48a),
      bloque(530, 454, 220, 56, 'El bien y el mal', 0xbfa77c), bloque(750, 454, 220, 56, 'La culpa', 0xbfa77c),
      bloque(640, 516, 460, 56, 'Toda nuestra moral europea', 0xb89a6c)
    ];
    // Apoyado en ella
    this.apoyos = [
      bloque(330, 520, 150, 150, 'La esperanza en otra vida', 0xa8b8c4, -14),
      bloque(950, 520, 150, 150, 'La autoridad del que manda', 0xa8b8c4, 14)
    ];
    // Crecido dentro de ella: raíces que la atraviesan
    this.raices = this.add.graphics();
    c.add(this.raices);
    this.raices.lineStyle(6, 0x5e7a3a, 1);
    [[520, 600, 470, 470, 560, 340], [760, 600, 820, 470, 720, 340]].forEach(([x0, y0, x1, y1, x2, y2]) => {
      const curva = new Phaser.Curves.QuadraticBezier(new Phaser.Math.Vector2(x0, y0), new Phaser.Math.Vector2(x1, y1), new Phaser.Math.Vector2(x2, y2));
      curva.draw(this.raices, 32);
    });
    this.txtRaices = [
      this.add.text(430, 600, 'La verdad como\nvalor supremo', { fontFamily: FUENTE, fontSize: '15px', color: '#c8e0a8', align: 'center' }).setOrigin(0.5),
      this.add.text(860, 600, 'La compasión', { fontFamily: FUENTE, fontSize: '15px', color: '#c8e0a8' }).setOrigin(0.5)
    ];
    this.txtRaices.forEach(t => c.add(t));
    // La base: la fe
    this.base = bloque(640, 590, 560, 60, 'La fe en el Dios cristiano', 0xe8d9b0);
    this.grietas = this.add.graphics();
    c.add(this.grietas);
    const zona = this.add.zone(640, 590, 560, 60).setInteractive({ useHandCursor: true });
    c.add(zona);
    zona.on('pointerdown', (p, lx, ly, ev) => { ev.stopPropagation(); this.golpearBase(); });

    this.golpes = 0;
    this.txtTorre.setText('Todo esto se sostiene sobre una sola pieza: construido sobre ella, apoyado en ella, crecido dentro de ella.\n' +
      (TACTIL ? 'Toca la base' : 'Pulsa E (o haz clic en la base)') + ' para minarla.');
    c.setAlpha(0);
    this.tweens.add({ targets: c, alpha: 1, duration: 700 });
    this.alPulsar = () => this.golpearBase();
    this.alTocar = () => this.golpearBase();
  }

  golpearBase() {
    if (this.golpes >= 5) return;
    this.golpes++;
    Sonido.ruido(0.25, { tipo: 'lowpass', frec: 600, hasta: 150, vol: 0.4, reverb: 0.4 });
    this.tweens.add({ targets: this.base, x: { from: 634, to: 646 }, duration: 50, yoyo: true, repeat: 2, onComplete: () => this.base.setX(640) });
    // Una grieta más en la base
    const g = this.grietas;
    g.lineStyle(3, 0x1a1512, 1);
    let x = 400 + Math.random() * 480, y = 562;
    g.beginPath(); g.moveTo(x, y);
    for (let i = 0; i < 4; i++) { x += Phaser.Math.Between(-18, 18); y += 14; g.lineTo(x, y); }
    g.strokePath();
    if (this.golpes < 5) { this.txtTorre.setText('La base cruje. (' + this.golpes + '/5)'); return; }
    this.alPulsar = null;
    this.alTocar = null;
    this.derrumbe();
  }

  // Derribo, destrucción, hundimiento, vuelco: todo cae poco a poco, no de golpe
  derrumbe() {
    this.txtTorre.setText('');
    Sonido.golpe();
    this.cameras.main.shake(500, 0.006);
    const palabras = ['Derribo', 'Destrucción', 'Hundimiento', 'Vuelco'];
    const grande = this.add.text(640, 200, '', { fontFamily: FUENTE, fontSize: '54px', fontStyle: 'bold', color: '#f3e6c8' }).setOrigin(0.5).setAlpha(0);
    this.torre.add(grande);
    palabras.forEach((p, i) => this.time.delayedCall(800 + i * 1700, () => {
      grande.setText(p).setAlpha(0).setScale(1.2);
      this.tweens.add({ targets: grande, alpha: 1, scale: 1, duration: 300, yoyo: true, hold: 900 });
      Sonido.ruido(1.2, { tipo: 'lowpass', frec: 500, hasta: 80, vol: 0.35, reverb: 0.7 });
    }));
    // La base se hunde primero
    this.tweens.add({ targets: [this.base, this.grietas], y: '+=80', alpha: 0.2, duration: 1600, ease: 'Quad.easeIn' });
    // Las raíces se rompen
    this.tweens.add({ targets: [this.raices, ...this.txtRaices], alpha: 0, duration: 1200, delay: 900 });
    // Los apoyos se vuelcan hacia fuera
    this.apoyos.forEach((a, i) => this.tweens.add({ targets: a, angle: i ? 80 : -80, x: i ? '+=140' : '-=140', y: '+=120', alpha: 0.15, duration: 1500, delay: 1600, ease: 'Quad.easeIn' }));
    // La moral y todo lo de encima van cayendo, de abajo arriba
    this.piezas.slice().reverse().forEach((pz, i) => this.tweens.add({
      targets: pz, y: '+=' + (260 + i * 30), angle: Phaser.Math.Between(-40, 40), alpha: 0.12,
      duration: 1400, delay: 2600 + i * 700, ease: 'Quad.easeIn', onStart: () => Sonido.ruido(0.3, { tipo: 'lowpass', frec: 400, vol: 0.25 })
    }));
    this.time.delayedCall(8200, () => {
      this.tweens.add({ targets: this.torre, alpha: 0, duration: 900, onComplete: () => { this.torre.destroy(); this.trasDerrumbe(); } });
    });
  }

  trasDerrumbe() {
    this.tweens.add({ targets: this.oscuridad, fillAlpha: 0.6, duration: 3000 });
    Sonido.ambiente('mercado', 0, 2);
    Sonido.ambiente('dron', 0.5, 3);
    this.decir([
      { t: T343.moral, nota: NOTAS_343.moral },
      { t: T343.profeta, nota: NOTAS_343.profeta },
      'En la plaza, nadie ha levantado la vista. El tendero cierra su puesto. La vecina entra en casa.'
    ], () => this.elegir('Si la fe en Dios era la base, ¿qué cae con ella?', Phaser.Utils.Array.Shuffle([
      { texto: 'Todo lo que se apoyaba en ella, empezando por nuestra moral', accion: () => this.trasPregunta(true) },
      { texto: 'Solo las iglesias y las ceremonias religiosas del pueblo', accion: () => this.trasPregunta(false) },
      { texto: 'Nada importante: la gente seguirá viviendo exactamente igual', accion: () => this.trasPregunta(false) }
    ])));
  }

  trasPregunta(bien) {
    this.registry.set('acierto343', bien);
    this.decir([
      bien ? 'Eso es. La moral no se queda en pie sola: estaba construida sobre esa fe.'
        : 'No exactamente. Lo que cae es mucho más que la religión: todo lo que se apoyaba en esa fe, empezando por nuestra moral.',
      'Se hace de noche. Una noche larga.'
    ], () => {
      Sonido.callar(2.5);
      this.irA('puerto');
    });
  }
}

// =====================================================================
// EL PUERTO AL AMANECER: bajar al embarcadero y soltar la amarra
// =====================================================================
const SUELO_PUERTO = [[0, 520], [150, 560], [400, 650], [580, 745], [700, 790], [1000, 795], [1300, 785], [1600, 765], [1600, 900], [0, 900]];
const BLOQUES_PUERTO = [[0, 690, 140, 150], [60, 660, 160, 120], [290, 800, 450, 100], [1390, 780, 210, 70], [1360, 790, 120, 60], [600, 830, 260, 70]];

class PuertoScene extends EscenaBase {
  constructor() { super('puerto'); }
  init() { this.yendo = false; this.bloqueado = false; }

  create() {
    this.montar({ fondo: 'puerto', suelo: SUELO_PUERTO, bloques: BLOQUES_PUERTO, yo: [160, 640, 'derecha'], noche: 0.45 });
    this.add.rectangle(-100, -100, 1480, 920, 0xffc89a, 0.3).setOrigin(0).setScrollFactor(0).setDepth(6001).setBlendMode(Phaser.BlendModes.MULTIPLY);
    this.tweens.add({ targets: this.oscuridad, fillAlpha: 0.05, duration: 20000 });
    this.faro = this.luz(1316, 108, 0.6, 0.8);
    this.tweens.add({ targets: this.faro, alpha: 0.3, duration: 1200, yoyo: true, repeat: -1 });
    this.puntos = [
      { x: 1120, y: 790, r: 130, texto: 'subir a la barca', accion: () => this.zarpar() },
      { x: 500, y: 720, r: 120, texto: 'mirar el mar', accion: () => this.decir(['Al fondo, el horizonte empieza a clarear. No está despejado del todo. Pero se ve lejos.']) }
    ];
    Sonido.iniciar();
    Sonido.callar(0.3);
    Sonido.ambiente('mar', 0.35, 4);
    Sonido.ambiente('viento', 0.1, 4);
    this.time.delayedCall(900, () => this.decir([
      'Después de la noche más larga, amanece.',
      'El puerto está en silencio. Las barcas siguen amarradas, esperando.'
    ], () => this.objetivo('Baja al embarcadero de la derecha y sube a una barca.')));
  }

  zarpar() {
    this.objetivo('');
    this.decir(['Sueltas la amarra. La barca se separa del muelle.'], () => { Sonido.callar(2); this.irA('mar'); });
  }
}

// =====================================================================
// LA AURORA: el puerto y el mar abierto (dibujado con código)
// =====================================================================
const ANCHO_MAR = 2560, ALTO_MAR = 3200;
const ISLAS = [
  { x: 640, y: 2050, texto: 'Una isla sin nombre. Alguien ha clavado un cartel: «¿Y si la verdad no fuera lo más valioso de todo?».',
    nota: 'Nietzsche se atreve a preguntar por el valor de la verdad misma: ¿por qué queremos la verdad y no, por ejemplo, la ilusión? Es una de las «audacias del que conoce» que ahora están permitidas.' },
  { x: 1950, y: 1450, texto: 'Un faro apagado. En la puerta, escrito con tiza: «¿Y si los valores los creáramos nosotros?».',
    nota: 'Si no hay un Dios que fije el bien y el mal, los valores son creaciones humanas. La tarea es crear valores nuevos que digan sí a la vida: la transvaloración de todos los valores.' },
  { x: 1000, y: 850, texto: 'Una roca con un reloj de arena enorme. Una inscripción: «¿Y si esta vida tuviera que repetirse eternamente, tal cual?».',
    nota: 'El eterno retorno: Nietzsche lo plantea pocas páginas antes, en el §341 de este mismo libro. ¿Vivirías de forma que quisieras repetir cada instante?' }
];

class MarScene extends EscenaBase {
  constructor() { super('mar'); }
  init() { this.yendo = false; this.bloqueado = true; this.visitadas = new Set(); this.terminado = false; }

  create() {
    this.crearTexturasMar();
    this.agua = this.add.tileSprite(0, 0, ANCHO_MAR, ALTO_MAR, 'agua').setOrigin(0).setDepth(0);
    this.dibujarPuerto();
    this.islas = ISLAS.map((is, i) => this.dibujarIsla(is, i));
    // Horizonte de luz al norte
    const luz = this.add.image(ANCHO_MAR / 2, 0, 'aurora').setOrigin(0.5, 0).setDisplaySize(ANCHO_MAR, 900).setDepth(5).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0.8);
    this.tweens.add({ targets: luz, alpha: 1, duration: 3000, yoyo: true, repeat: -1 });

    // La barca
    this.yo = this.add.sprite(1280, 2850, 'barca').setDepth(100).setAngle(0);
    this.vel = new Phaser.Math.Vector2(0, 0);
    this.cameras.main.setBounds(0, 0, ANCHO_MAR, ALTO_MAR);
    this.cameras.main.startFollow(this.yo, true, 0.08, 0.08);
    this.suelo = new Phaser.Geom.Polygon([60, 60, ANCHO_MAR - 60, 60, ANCHO_MAR - 60, 2930, 60, 2930].map((v, i, a) => i % 2 ? null : new Phaser.Geom.Point(v, a[i + 1])).filter(Boolean));
    this.bloques = []; this.elipses = []; this.npcs = []; this.capas = []; this.giro = 0; this.distPasos = 0;
    this.puntos = this.islas.map((is, i) => ({ x: ISLAS[i].x / K, y: (ISLAS[i].y + 90) / K, r: 230, texto: 'acercarte', accion: () => this.visitar(i), activo: () => !this.visitadas.has(i) }));

    // Niebla y luz del amanecer encima de todo
    this.crearTexturas();
    this.niebla = this.add.tileSprite(-100, -100, 1480, 920, 'niebla').setOrigin(0).setScrollFactor(0).setDepth(6002).setAlpha(0.55);
    this.rosa = this.add.rectangle(-100, -100, 1480, 920, 0xffb0a0, 0.35).setOrigin(0).setScrollFactor(0).setDepth(6001).setBlendMode(Phaser.BlendModes.MULTIPLY);
    this.oscuridad = this.add.rectangle(-100, -100, 1480, 920, 0x1d2747, 0.35).setOrigin(0).setScrollFactor(0).setDepth(6000).setBlendMode(Phaser.BlendModes.MULTIPLY);
    this.crearInterfaz();
    this.crearControles();
    this.cameras.main.fadeIn(1500, 13, 11, 10);

    this.porFotograma = (t, d) => {
      this.agua.tilePositionX += 0.15; this.agua.tilePositionY -= 0.25;
      this.niebla.tilePositionX += 0.3; this.niebla.tilePositionY = this.cameras.main.scrollY * 0.3;
      // Cuanto más al norte, más luz
      const avance = Phaser.Math.Clamp(1 - this.yo.y / 2900, 0, 1);
      this.oscuridad.fillAlpha = 0.35 * (1 - avance);
      this.rosa.fillAlpha = 0.35 - 0.2 * avance;
      this.niebla.setAlpha(0.55 - 0.25 * avance);
      if (!this.terminado && !this.hablando && this.visitadas.size >= 2 && this.yo.y < 520) this.final();
    };

    Sonido.iniciar();
    Sonido.callar(0.5);
    Sonido.ambiente('mar', 0.9, 3);
    Sonido.ambiente('viento', 0.2, 3);
    this.time.delayedCall(1300, () => this.decir([
      'Al amanecer, en el puerto. El cielo empieza a clarear por el norte.',
      { t: T343.aurora, nota: NOTAS_343.aurora },
      T343.corazon
    ], () => {
      this.bloqueado = false;
      this.objetivo('Zarpa. Navega hacia la luz y acércate a lo que encuentres en el mar.');
    }));
  }

  crearTexturasMar() {
    if (!this.textures.exists('agua')) {
      const c = this.textures.createCanvas('agua', 256, 256), x = c.getContext();
      x.fillStyle = '#3f6f84'; x.fillRect(0, 0, 256, 256);
      x.strokeStyle = 'rgba(214,232,236,0.35)'; x.lineWidth = 3; x.lineCap = 'round';
      for (let i = 0; i < 14; i++) {
        const px = Math.random() * 256, py = Math.random() * 256, w = 18 + Math.random() * 26;
        [-256, 0, 256].forEach(ox => [-256, 0, 256].forEach(oy => {
          x.beginPath(); x.moveTo(px + ox, py + oy); x.quadraticCurveTo(px + ox + w / 2, py + oy - 6, px + ox + w, py + oy); x.stroke();
        }));
      }
      c.refresh();
    }
    if (!this.textures.exists('niebla')) {
      const c = this.textures.createCanvas('niebla', 512, 512), x = c.getContext();
      for (let i = 0; i < 40; i++) {
        const px = Math.random() * 512, py = Math.random() * 512, r = 40 + Math.random() * 90;
        [-512, 0, 512].forEach(ox => [-512, 0, 512].forEach(oy => {
          const cx = px + ox, cy = py + oy;
          const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
          g.addColorStop(0, 'rgba(230,226,220,0.35)'); g.addColorStop(1, 'rgba(230,226,220,0)');
          x.fillStyle = g; x.fillRect(cx - r, cy - r, r * 2, r * 2);
        }));
      }
      c.refresh();
    }
    if (!this.textures.exists('aurora')) {
      const c = this.textures.createCanvas('aurora', 16, 256), x = c.getContext();
      const g = x.createLinearGradient(0, 0, 0, 256);
      g.addColorStop(0, 'rgba(255,220,150,0.95)'); g.addColorStop(0.5, 'rgba(255,190,140,0.35)'); g.addColorStop(1, 'rgba(255,180,140,0)');
      x.fillStyle = g; x.fillRect(0, 0, 16, 256); c.refresh();
    }
    if (!this.textures.exists('barca')) {
      const g = this.make.graphics({ x: 0, y: 0, add: false });
      g.fillStyle(0x000000, 0.25).fillEllipse(44, 84, 60, 130);
      g.fillStyle(0x7a4a2a).fillEllipse(40, 78, 54, 124);
      g.lineStyle(4, 0x2a1a10).strokeEllipse(40, 78, 54, 124);
      g.fillStyle(0x9a6438).fillEllipse(40, 82, 38, 100);
      g.fillStyle(0x2a1a10).fillRect(37, 30, 6, 90);
      g.fillStyle(0xf3e6c8).fillTriangle(43, 34, 43, 104, 78, 98);
      g.lineStyle(3, 0x2a1a10).strokeTriangle(43, 34, 43, 104, 78, 98);
      g.generateTexture('barca', 90, 160);
      g.destroy();
    }
  }

  dibujarPuerto() {
    const g = this.add.graphics().setDepth(2);
    g.fillStyle(0x8f8576).fillRect(0, 2960, ANCHO_MAR, 240);
    g.fillStyle(0x6f665a).fillRect(0, 2950, ANCHO_MAR, 18);
    g.lineStyle(3, 0x2a2420);
    for (let x = 0; x < ANCHO_MAR; x += 120) g.strokeRect(x, 2968, 120, 60);
    for (let x = 60; x < ANCHO_MAR; x += 120) g.strokeRect(x, 3028, 120, 60);
    // Barcas amarradas
    [[500, 2860], [820, 2880], [1720, 2870], [2050, 2855]].forEach(([x, y]) => this.add.image(x, y, 'barca').setDepth(3).setAlpha(0.9));
    // Bolardos
    g.fillStyle(0x2a2420);
    for (let x = 200; x < ANCHO_MAR; x += 300) g.fillCircle(x, 2985, 12);
  }

  dibujarIsla(is, i) {
    const g = this.add.graphics().setDepth(4);
    g.fillStyle(0x000000, 0.2).fillEllipse(is.x + 10, is.y + 20, 300, 150);
    g.fillStyle(0xcab98f).fillEllipse(is.x, is.y, 290, 140);
    g.fillStyle(0x8c8a70).fillEllipse(is.x - 10, is.y - 10, 220, 100);
    g.lineStyle(4, 0x2a2420).strokeEllipse(is.x, is.y, 290, 140);
    if (i === 0) { // cartel
      g.fillStyle(0x5a3a22).fillRect(is.x - 6, is.y - 90, 12, 80);
      g.fillStyle(0xe8d9b0).fillRect(is.x - 60, is.y - 120, 120, 50); g.lineStyle(3, 0x2a1a10).strokeRect(is.x - 60, is.y - 120, 120, 50);
    } else if (i === 1) { // faro
      g.fillStyle(0xe8d9b0).fillRect(is.x - 26, is.y - 170, 52, 160);
      g.fillStyle(0xb0483a).fillRect(is.x - 26, is.y - 130, 52, 24); g.fillRect(is.x - 26, is.y - 70, 52, 24);
      g.fillStyle(0x2a2420).fillTriangle(is.x - 36, is.y - 170, is.x + 36, is.y - 170, is.x, is.y - 210);
      g.lineStyle(3, 0x2a1a10).strokeRect(is.x - 26, is.y - 170, 52, 160);
    } else { // reloj de arena
      g.fillStyle(0xe8d9b0).fillTriangle(is.x - 50, is.y - 150, is.x + 50, is.y - 150, is.x, is.y - 80);
      g.fillTriangle(is.x - 50, is.y - 10, is.x + 50, is.y - 10, is.x, is.y - 80);
      g.lineStyle(4, 0x2a1a10).strokeTriangle(is.x - 50, is.y - 150, is.x + 50, is.y - 150, is.x, is.y - 80);
      g.strokeTriangle(is.x - 50, is.y - 10, is.x + 50, is.y - 10, is.x, is.y - 80);
    }
    return g;
  }

  visitar(i) {
    this.visitadas.add(i);
    Sonido.campana(392, 0.05);
    this.decir([{ t: ISLAS[i].texto, nota: ISLAS[i].nota }], () => {
      this.objetivo(this.visitadas.size >= 2 ? 'Sigue hacia el norte, hacia la luz.' : 'Hay más cosas en el mar. Sigue navegando.');
    });
  }

  // La barca: acelera hacia donde marques, con inercia, y gira poco a poco
  moverYo(vx, vy, fuerza, delta) {
    const dt = delta / 1000;
    if (vx || vy) {
      const n = Math.hypot(vx, vy);
      this.vel.x += vx / n * 320 * fuerza * dt;
      this.vel.y += vy / n * 320 * fuerza * dt;
    }
    this.vel.scale(Math.pow(0.55, dt));
    if (this.vel.length() > 260) this.vel.setLength(260);
    const nx = Phaser.Math.Clamp(this.yo.x + this.vel.x * dt, 80, ANCHO_MAR - 80);
    const ny = Phaser.Math.Clamp(this.yo.y + this.vel.y * dt, 120, 2900);
    this.yo.setPosition(nx, ny);
    if (this.vel.length() > 12) {
      const objetivo = Phaser.Math.RadToDeg(Math.atan2(this.vel.x, -this.vel.y));
      this.yo.setAngle(Phaser.Math.Angle.RotateTo(Phaser.Math.DegToRad(this.yo.angle), Phaser.Math.DegToRad(objetivo), 3 * dt) * 180 / Math.PI);
      this.distPasos += this.vel.length() * dt;
      if (this.distPasos > 140) { this.distPasos = 0; Sonido.ruido(0.4, { tipo: 'lowpass', frec: 700, vol: 0.08 }); }
    }
  }

  pararYo() {}

  final() {
    this.terminado = true;
    this.bloqueado = true;
    this.objetivo('');
    Sonido.ambiente('coro', 0.3, 4);
    this.decir([
      { t: T343.horizonte, nota: NOTAS_343.mar },
      T343.mar
    ], () => this.elegir('Y tú, ¿con qué te quedas?', [
      { texto: 'Con el ocaso: se hunde todo lo que nos sostenía', accion: () => this.cierre('Es una parte del texto: el eclipse, el derrumbe. Pero Nietzsche no se queda ahí.') },
      { texto: 'Con la aurora: por fin podemos zarpar hacia lo nuevo', accion: () => this.cierre('Es la otra parte: la alegría de los espíritus libres. Pero no olvida el precio.') },
      { texto: 'Con las dos cosas: es pérdida y liberación a la vez', accion: () => this.cierre('Eso es lo que dice el texto: el mismo acontecimiento es un eclipse para muchos y una aurora para unos pocos.') }
    ]));
  }

  cierre(linea) {
    this.decir([linea, 'Manuel: Y fíjate en el título: «Lo que significa nuestra alegría». No es la alegría de quien tiene todas las respuestas, sino la de quien por fin puede buscarlas.'], () => {
      Sonido.callar(3);
      this.tweens.add({ targets: this.velo, fillAlpha: 1, duration: 1500, onComplete: () => {
        const t = (y, s, tam, c) => this.add.text(640, y, s, { fontFamily: FUENTE, fontSize: tam, color: c, align: 'center', wordWrap: { width: 1000 } }).setOrigin(0.5).setScrollFactor(0).setDepth(9600);
        t(280, 'El mar está abierto.', '44px', '#f3e6c8');
        t(340, 'Quizá nunca hubo un mar tan abierto.', '24px', '#d6c3a0');
        t(430, 'Notas del profe que has abierto: ' + (this.registry.get('notas') || 0) + ' de 9', '20px', '#a8977a');
        t(650, 'Fin · toca o pulsa E para volver al menú', '16px', '#6f6250');
        this.time.delayedCall(800, () => {
          const volver = () => this.scene.start('portada');
          this.input.once('pointerdown', volver);
          this.input.keyboard.once('keydown-E', volver);
        });
      } });
    });
  }
}
