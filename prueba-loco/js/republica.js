// Platón, República VI (507b-511e): las cosas y las Ideas, el sol y la Idea de Bien, la línea, los geómetras y la dialéctica.
// Un jardín en el Pireo, de noche y al amanecer; después, la colina de las cuatro terrazas.
// Textos: los de los apuntes de Preparación PAU (trad. de C. Eggers Lan, Gredos).

const TR = {
  muchas: 'Sócrates: Que hay muchas cosas bellas, muchas buenas, y así, con cada multiplicidad, decimos que existe y la distinguimos con el lenguaje.',
  muchas2: 'Glaucón: Lo decimos, en efecto.',
  ensi: 'Sócrates: También afirmamos que hay algo Bello en sí y Bueno en sí y, análogamente, respecto de todas aquellas cosas que postulábamos como múltiples; a la inversa, a su vez postulamos cada multiplicidad como siendo una unidad, de acuerdo con una Idea única, y denominamos a cada una «lo que es».',
  ensi2: 'Glaucón: Así es.',
  vistas: 'Sócrates: Y de aquellas cosas decimos que son vistas pero no pensadas, mientras que, por su parte, las ideas son pensadas, mas no vistas.',
  vistas2: 'Glaucón: Indudablemente.',
  luna: 'Sócrates: Bien sabes que los ojos, cuando se los vuelve sobre objetos cuyos colores no están ya iluminados por la luz del día sino por el resplandor de la luna, ven débilmente, como si no tuvieran claridad en la vista.',
  luna2: 'Glaucón: Efectivamente.',
  sol: 'Sócrates: Pero cuando el sol brilla sobre ellos, ven nítidamente, y parece como si estos mismos ojos tuvieran la claridad.',
  sol2: 'Glaucón: Sin duda.',
  alma: 'Sócrates: Del mismo modo piensa así lo que corresponde al alma: cuando fija su mirada en objetos sobre los cuales brilla la verdad y lo que es, intelige, conoce y parece tener inteligencia;',
  oscuro: 'Sócrates: pero cuando se vuelve hacia lo sumergido en la oscuridad, que nace y perece, entonces opina y percibe débilmente con opiniones que la hacen ir de aquí para allá, y da la impresión de no tener inteligencia.',
  oscuro2: 'Glaucón: Eso parece, en efecto.',
  bien: 'Sócrates: Entonces, lo que aporta la verdad a las cosas cognoscibles y otorga al que conoce el poder de conocer, puedes decir que es la Idea del Bien.',
  esencia: 'Sócrates: Y así dirás que a las cosas cognoscibles les viene del Bien no sólo el ser conocidas, sino también de él les llega el existir y la esencia, aunque el Bien no sea esencia, sino algo que se eleva más allá de la esencia en cuanto a dignidad y a potencia.',
  linea: 'Sócrates: Toma ahora una línea dividida en dos partes desiguales; divide nuevamente cada sección según la misma proporción, la del género de lo que se ve y otra la del que se intelige, y tendrás distinta oscuridad y claridad relativas;',
  imagenes: 'Sócrates: así tenemos primeramente, en el género de lo que se ve, una sección de imágenes. Llamo «imágenes» en primer lugar a las sombras, luego a los reflejos en el agua y en todas las cosas que, por su constitución, son densas, lisas y brillantes.',
  imagenes2: 'Glaucón: Me doy cuenta.',
  cosas: 'Sócrates: Pon ahora la otra sección de la que ésta ofrece imágenes, a la que corresponden los animales que viven en nuestro derredor, así como todo lo que crece, y también el género íntegro de cosas fabricadas por el hombre.',
  copia: 'Sócrates: ¿Estás dispuesto a declarar que la línea ha quedado dividida, en cuanto a su verdad y no verdad, de modo tal que lo opinable es a lo cognoscible como la copia es a aquello de lo que es copiado?',
  copia2: 'Glaucón: Estoy muy dispuesto.',
  supuestos: 'Sócrates: Ahora examina si no hay que dividir también la sección de lo inteligible. Por un lado, en la primera parte de ella, el alma, sirviéndose de las cosas antes imitadas como si fueran imágenes, se ve forzada a indagar a partir de supuestos, marchando no hasta un principio sino hacia una conclusión.',
  principio: 'Sócrates: Por otro lado, en la segunda parte, avanza hasta un principio no supuesto, partiendo de un supuesto y sin recurrir a imágenes, efectuando el camino con Ideas mismas y por medio de Ideas.',
  geo1: 'Sócrates: Creo que sabes que los que se ocupan de geometría y de cálculo suponen lo impar y lo par, las figuras y tres clases de ángulos y cosas afines, según lo investigan en cada caso. Como si las conocieran, las adoptan como supuestos, y de ahí en adelante no estiman que deban dar cuenta de ellas ni a sí mismos ni a otros, como si fueran evidentes a cualquiera;',
  geo2: 'Sócrates: antes bien, partiendo de ellas atraviesan el resto de modo consecuente, para concluir en aquello que proponían al examen.',
  geo3: 'Sócrates: Sabes, por consiguiente, que se sirven de figuras visibles y hacen discursos acerca de ellas, aunque no pensando en éstas sino en aquellas cosas a las cuales éstas se parecen, discurriendo en vista al Cuadrado en sí y a la Diagonal en sí, y no en vista de la que dibujan, y así con lo demás.',
  dial1: 'Sócrates: Comprende entonces la otra sección de lo inteligible, cuando afirma que en ella la razón misma aprehende, por medio de la facultad dialéctica, y hace de los supuestos no principios sino realmente supuestos, que son como peldaños y trampolines hasta el principio del todo, que es no supuesto,',
  dial2: 'Sócrates: y, tras aferrarse a él, ateniéndose a las cosas que de él dependen, desciende hasta una conclusión, sin servirse para nada de lo sensible, sino de Ideas, a través de Ideas y en dirección a Ideas hasta concluir en Ideas.',
  cuatro: 'Sócrates: Y ahora aplica a las cuatro secciones estas cuatro afecciones que se generan en el alma; inteligencia, a la suprema; pensamiento discursivo, a la segunda; a la tercera asigna la creencia y la cuarta la conjetura; y ordénalas proporcionadamente, considerando que cuanto más participen de la verdad tanto más participan de la claridad.',
  cuatro2: 'Glaucón: Entiendo, y estoy de acuerdo en ordenarlas como dices.'
};

const NOTAS_R = {
  ensi: 'Las muchas cosas bellas frente a lo Bello en sí: es la distinción entre el mundo sensible (muchas cosas, que cambian) y el mundo inteligible (una Idea para cada multiplicidad, que no cambia). A las Ideas las llama «lo que es»: lo plenamente real.',
  vistas: 'Frase clave: las cosas se ven, pero no se piensan; las Ideas se piensan, pero no se ven. Cada mundo tiene su forma de conocimiento: los sentidos y la razón.',
  luna: 'Empieza la analogía del sol. Para ver no bastan los ojos y las cosas: hace falta un tercero, la luz. Con poca luz (la luna), vemos mal.',
  oscuro: 'La analogía aplicada al alma: lo que «nace y perece» es el mundo sensible, y sobre él solo hay opinión (dóxa), que va «de aquí para allá». Sobre lo que es, hay ciencia (epistéme).',
  bien: 'La Idea de Bien es al mundo inteligible lo que el sol al mundo visible: hace que las Ideas se puedan conocer, igual que el sol hace que las cosas se puedan ver.',
  esencia: 'Y más aún: igual que el sol hace crecer las cosas, el Bien hace que las Ideas existan. Está «más allá de la esencia»: es la Idea suprema.',
  linea: 'El símil de la línea: una línea dividida en dos (lo visible y lo inteligible), y cada parte otra vez en dos con la misma proporción. Cuatro tramos, de menos a más verdad y claridad.',
  imagenes: 'Primer tramo: las imágenes (sombras y reflejos). Se conocen por imaginación o conjetura (eikasía). Es lo que verán los prisioneros en la pared de la caverna, en el libro VII.',
  copia: 'Segundo tramo: las cosas (animales, plantas, objetos). Se conocen por creencia (pístis). Las imágenes son copias de las cosas igual que lo opinable es copia de lo cognoscible.',
  geo: 'Tercer tramo: los objetos matemáticos. El pensamiento discursivo (diánoia) parte de supuestos que no demuestra y usa figuras visibles como imágenes, aunque piensa en el Cuadrado en sí.',
  dial: 'Cuarto tramo: las Ideas. La dialéctica (nóesis, inteligencia) usa los supuestos como peldaños para subir hasta el principio no supuesto, la Idea de Bien, y baja de nuevo sin usar nada sensible.'
};

// =====================================================================
// EL JARDÍN DE CÉFALO, EN EL PIREO: de la luna al sol
// =====================================================================
const SUELO_JARDIN = [[100, 540], [580, 430], [840, 380], [900, 440], [1100, 560], [1250, 560], [1350, 600], [1250, 650], [1220, 700], [1380, 800], [1300, 880], [1000, 880], [900, 830], [840, 780], [560, 780], [440, 860], [220, 860], [240, 720], [480, 700], [470, 620], [250, 580]];
const BLOQUES_JARDIN = [[840, 380, 420, 170], [1010, 690, 110, 130], [1180, 720, 160, 120], [1180, 610, 60, 80]];
const BELLAS = [
  { id: 'fuente', x: 800, y: 720, noche: 'Algo brilla delante de ti. ¿Agua? ¿Piedra? Apenas se distingue.', dia: 'La fuente: el agua salta y cae en cuatro chorros que brillan al sol.' },
  { id: 'olivo', x: 1060, y: 600, noche: 'Una mancha oscura y grande. Quizá un árbol. Quizá no.', dia: 'El olivo, viejísimo, con el tronco retorcido y las hojas plateadas.' },
  { id: 'flores', x: 430, y: 640, noche: 'Huele a algo dulce, pero no ves de dónde viene.', dia: 'Los macizos de lavanda y de rosas, cada flor de un color.' }
];

class JardinScene extends EscenaBase {
  constructor() { super('jardin'); }
  init() { this.yendo = false; this.bloqueado = true; this.fase = 'noche'; this.vistas = new Set(); }

  create() {
    this.montar({ fondo: 'jardin', suelo: SUELO_JARDIN, bloques: BLOQUES_JARDIN, elipses: [[797, 605, 175, 88]], yo: [650, 520, 'abajo'], noche: 0.85, escala: 0.75 });
    this.luna = this.add.rectangle(-100, -100, 1480, 920, 0x6a80c0, 0.35).setOrigin(0).setScrollFactor(0).setDepth(6001).setBlendMode(Phaser.BlendModes.MULTIPLY);
    this.socrates = this.npc('socrates', ...P(560, 470), 'derecha');
    this.glaucon = this.npc('glaucon', ...P(720, 470), 'izquierda');
    this.puntos = [
      ...BELLAS.map(b => ({ x: b.x, y: b.y, r: 160, texto: 'mirar', activo: () => this.fase === 'noche' && !this.vistas.has(b.id), accion: () => this.verNoche(b) })),
      { quien: this.socrates, r: 160, texto: 'hablar con Sócrates', activo: () => this.fase === 'socrates' || this.fase === 'irse', accion: () => this.hablarSocrates() }
    ];
    Sonido.iniciar();
    Sonido.callar(0.3);
    Sonido.ambiente('fuente', 0.3, 3);
    Sonido.ambiente('viento', 0.08, 3);
    this.time.delayedCall(900, () => this.decir([
      'El Pireo, el puerto de Atenas. Casa de Céfalo. Se ha hecho tarde hablando y la conversación sigue en el jardín.',
      'Glaucón: Sócrates, nos has prometido explicarnos qué es el Bien. No te escapes.',
      'Sócrates: Lo intentaré. Pero antes, mira el jardín. Dime qué ves.'
    ], () => { this.bloqueado = false; this.objetivo('Mira tres cosas del jardín.'); }));
  }

  verNoche(b) {
    this.vistas.add(b.id);
    this.decir([b.noche], () => {
      if (this.vistas.size < 3) { this.objetivo('Mira ' + (3 - this.vistas.size === 1 ? 'una cosa más.' : 'dos cosas más.')); return; }
      this.fase = 'pausa';
      this.objetivo('');
      this.decir([
        'Tienes ojos. Las cosas están ahí. Y, aun así, casi no ves nada.',
        { t: TR.luna, nota: NOTAS_R.luna },
        TR.luna2,
        'Sócrates: Esperemos un poco. Mira hacia el mar.'
      ], () => this.amanecer());
    });
  }

  amanecer() {
    this.bloqueado = true;
    Sonido.ambiente('coro', 0.22, 4);
    this.cameras.main.stopFollow();
    this.cameras.main.pan(1300 * K, 300 * K, 2500, 'Sine.easeInOut');
    const sol = this.add.image(1400 * K, 200 * K, 'halo').setDepth(6005).setBlendMode(Phaser.BlendModes.ADD).setScale(0.5).setAlpha(0);
    this.tweens.add({ targets: sol, y: 90 * K, scale: 3.2, alpha: 0.9, duration: 6000, ease: 'Sine.easeOut' });
    this.tweens.add({ targets: this.oscuridad, fillAlpha: 0, duration: 6000 });
    this.tweens.add({ targets: this.luna, fillAlpha: 0, duration: 5000 });
    this.time.delayedCall(6500, () => {
      this.tweens.add({ targets: sol, alpha: 0.35, duration: 2000 });
      this.cameras.main.pan(this.yo.x, this.yo.y, 1500, 'Sine.easeInOut');
      this.time.delayedCall(1600, () => {
        this.cameras.main.startFollow(this.yo, true, 0.12, 0.12);
        this.bloqueado = false;
        this.decir([
          'Sale el sol. Y de golpe aparecen los colores.',
          TR.sol, TR.sol2,
          ...BELLAS.map(b => b.dia),
          'Cada cosa es bella a su manera. Muchas cosas bellas.',
          TR.muchas, TR.muchas2,
          { t: TR.ensi, nota: NOTAS_R.ensi },
          TR.ensi2
        ], () => this.elegir('Entonces, ¿dónde está lo Bello en sí?', Phaser.Utils.Array.Shuffle([
          { texto: 'En ninguna de ellas: lo Bello en sí se piensa, no se ve', accion: () => this.trasBello(true) },
          { texto: 'En la más bella de todas, que es la fuente', accion: () => this.trasBello(false) },
          { texto: 'En todas a la vez, sumando sus bellezas', accion: () => this.trasBello(false) }
        ])));
      });
    });
  }

  trasBello(bien) {
    this.decir([
      bien ? 'Sócrates: Eso es. Puedes ver muchas cosas bellas, pero lo Bello mismo solo lo puedes pensar.'
        : 'Sócrates: No. Por muy bella que sea, una cosa solo participa de la belleza. Lo Bello en sí no está en ninguna: se piensa.',
      { t: TR.vistas, nota: NOTAS_R.vistas },
      TR.vistas2,
      TR.alma,
      { t: TR.oscuro, nota: NOTAS_R.oscuro },
      TR.oscuro2,
      { t: TR.bien, nota: NOTAS_R.bien },
      { t: TR.esencia, nota: NOTAS_R.esencia },
      'Sócrates: Comprobemos si lo has entendido. Te propongo tres parejas.'
    ], () => { this.analogias = 0; this.analogia(); });
  }

  // ---------- La analogía del sol: completar las parejas ----------
  analogia() {
    const preguntas = [
      { p: 'El sol es a las cosas visibles lo que ________ es a las Ideas.', ok: 'la Idea de Bien', mal: ['el alma del que conoce', 'la luz de la luna'] },
      { p: 'La luz es a la vista lo que ________ es a la inteligencia.', ok: 'la verdad', mal: ['la opinión', 'la sombra'] },
      { p: 'Ver con la luz de la luna es como ________.', ok: 'opinar sobre lo que nace y perece', mal: ['contemplar las Ideas con la razón', 'no tener ojos en absoluto'] }
    ];
    const q = preguntas[this.analogias];
    if (!q) {
      this.fase = 'irse';
      this.decir(['Sócrates: Muy bien. Y ahora, sube conmigo a la colina. Te voy a enseñar una línea.'], () => this.objetivo('Habla con Sócrates para seguirle.'));
      return;
    }
    this.elegir(q.p, Phaser.Utils.Array.Shuffle([q.ok, ...q.mal].map(t => ({
      texto: t,
      accion: () => {
        if (t === q.ok) { Sonido.alivio(); this.analogias++; this.analogia(); }
        else { Sonido.extranar(); this.decir(['Sócrates: Piénsalo otra vez: cada cosa de lo visible tiene su pareja en lo inteligible.'], () => this.analogia()); }
      }
    }))));
  }

  hablarSocrates() {
    if (this.fase === 'irse') { this.fase = 'pausa'; this.objetivo(''); this.irA('terrazas'); }
  }
}

// =====================================================================
// LA COLINA DE LAS CUATRO TERRAZAS: el símil de la línea
// =====================================================================
// El suelo sigue un poco por encima del dibujo: la explanada blanca se alarga hacia arriba
const SUELO_TERRAZAS = [[0, -260], [1600, -260], [1600, 900], [0, 900]];
const BLOQUES_TERRAZAS = [[330, 600, 600, 90], [1165, 655, 435, 80], [0, 350, 605, 172], [805, 330, 795, 105], [470, 100, 580, 160], [1270, 120, 330, 160], [480, 20, 210, 70], [890, 80, 280, 60], [1270, 100, 330, 60], [930, 430, 420, 132], [1400, 480, 170, 110], [1400, 350, 150, 120], [310, 245, 385, 105], [830, 160, 200, 140], [280, 345, 190, 40], [0, 0, 470, 200], [0, -260, 480, 260], [0, 590, 330, 110]];
const TRAMOS = [
  { id: 'eikasia', nombre: 'Imágenes · conjetura', corto: 'Conjetura', peso: 1, color: 0x6f7f8f },
  { id: 'pistis', nombre: 'Cosas · creencia', corto: 'Creencia', peso: 2, color: 0x8f9f6f },
  { id: 'dianoia', nombre: 'Objetos matemáticos · pensamiento discursivo', corto: 'Pensamiento discursivo', peso: 2, color: 0xc9b48a },
  { id: 'noesis', nombre: 'Ideas · inteligencia', corto: 'Inteligencia', peso: 4, color: 0xf3e6c8 }
];

class TerrazasScene extends EscenaBase {
  constructor() { super('terrazas'); }
  init() { this.yendo = false; this.bloqueado = true; this.fase = 'estanque'; this.tramos = []; }

  create() {
    this.montar({ fondo: 'terrazas', suelo: SUELO_TERRAZAS, bloques: BLOQUES_TERRAZAS, elipses: [[380, 770, 300, 75]], yo: [1050, 860, 'arriba'], noche: 0, escala: 0.55 });
    // Encima del dibujo, la explanada continúa: mármol y luz, para que nadie quede cortado
    if (!this.textures.exists('luz_cima')) {
      const c = this.textures.createCanvas('luz_cima', 18, 250), x = c.getContext();
      const gr = x.createLinearGradient(0, 0, 0, 250);
      gr.addColorStop(0, '#fffdf6'); gr.addColorStop(1, '#e0e0d5');
      x.fillStyle = gr; x.fillRect(0, 0, 18, 250); c.refresh();
    }
    this.add.image(480 * K, -260 * K, 'luz_cima').setOrigin(0).setDisplaySize(2560 - 480 * K, 260 * K + 2).setDepth(-1);
    this.add.rectangle(0, -260 * K, 480 * K, 260 * K, 0x6f8f4f).setOrigin(0).setDepth(-1);
    this.cameras.main.setBounds(0, -260 * K, 2560, 1440 + 260 * K);
    this.socrates = this.npc('socrates', ...P(900, 860), 'derecha');
    this.glaucon = this.npc('glaucon', ...P(1180, 860), 'izquierda');
    // Al llegar arriba, empieza solo
    this.alMoverse = () => { if (this.fase === 'cima' && this.yo.y < 60 * K) this.tramo4(); };
    this.geometra = this.npc('geometra', ...P(560, 385), 'izquierda');
    this.cima = this.luz(1000, -120, 2.6, 0);
    this.puntos = [
      { x: 440, y: 860, r: 170, texto: 'mirar el estanque', activo: () => this.fase === 'estanque', accion: () => this.tramo1() },
      { x: 1010, y: 620, r: 150, texto: 'mirar el caballo', activo: () => this.fase === 'caballo', accion: () => this.tramo2() },
      { quien: this.geometra, r: 150, texto: 'hablar con el geómetra', activo: () => this.fase === 'geometra', accion: () => this.tramo3() },
      { x: 1000, y: -60, r: 260, texto: 'mirar hacia arriba', activo: () => this.fase === 'cima', accion: () => this.tramo4() }
    ];
    this.barraLinea();
    Sonido.iniciar();
    Sonido.callar(0.3);
    Sonido.ambiente('viento', 0.15, 3);
    this.time.delayedCall(900, () => this.decir([
      'Una colina con cuatro terrazas, una encima de otra. Arriba del todo, una explanada blanca bajo el sol.',
      { t: TR.linea, nota: NOTAS_R.linea },
      'Sócrates: Empecemos por abajo. Mira el estanque.'
    ], () => { this.bloqueado = false; this.objetivo('Mira el estanque de la primera terraza.'); }));
  }

  // La línea, arriba: se va llenando tramo a tramo (proporciones 1 : 2 : 2 : 4)
  barraLinea() {
    const c = this.linea = this.add.container(0, 0).setScrollFactor(0).setDepth(8900);
    const total = TRAMOS.reduce((s, t) => s + t.peso, 0), ancho = 1000, x0 = 140;
    c.add(this.add.rectangle(x0 - 10, 112, ancho + 20, 50, 0x14110f, 0.85).setOrigin(0, 0.5).setStrokeStyle(2, 0xa8977a));
    let x = x0;
    this.huecos = TRAMOS.map(t => {
      const w = ancho * t.peso / total;
      const r = this.add.rectangle(x + 2, 112, w - 4, 30, t.color, 0.12).setOrigin(0, 0.5).setStrokeStyle(1, 0xa8977a, 0.6);
      const tx = this.add.text(x + w / 2, 112, '?', { fontFamily: FUENTE, fontSize: '14px', fontStyle: 'bold', color: '#a8977a', align: 'center', wordWrap: { width: w - 8 } }).setOrigin(0.5);
      c.add([r, tx]);
      x += w;
      return { r, tx, t };
    });
    c.add(this.add.text(x0, 146, 'lo visible', { fontFamily: FUENTE, fontSize: '13px', color: '#a8977a' }));
    c.add(this.add.text(x0 + ancho, 146, 'lo inteligible', { fontFamily: FUENTE, fontSize: '13px', color: '#a8977a' }).setOrigin(1, 0));
    const corte = x0 + ancho * 3 / total;
    c.add(this.add.rectangle(corte, 112, 3, 44, 0xe8b04a));
  }

  llenar(i) {
    const h = this.huecos[i];
    h.r.setFillStyle(h.t.color, 0.95);
    h.tx.setText(h.t.corto).setColor('#14110f');
    this.tweens.add({ targets: h.r, scaleY: 1.3, duration: 180, yoyo: true });
    Sonido.alivio();
  }

  mover(s, x, y) { s.setPosition(...P(x, y)).setDepth(y * K); }

  tramo1() {
    this.fase = 'pausa';
    this.objetivo('');
    this.decir([
      'En el agua del estanque, el sauce aparece del revés. Más allá, en un charco, la sombra de una nube.',
      { t: TR.imagenes, nota: NOTAS_R.imagenes },
      TR.imagenes2,
      () => this.llenar(0),
      'Sócrates: Sube a la siguiente terraza. Te espero allí.'
    ], () => {
      this.mover(this.socrates, 880, 620); this.mirar(this.socrates, 'abajo');
      this.fase = 'caballo';
      this.objetivo('Sube por la escalera y mira el caballo.');
    });
  }

  tramo2() {
    this.fase = 'pausa';
    this.objetivo('');
    this.decir([
      'Un caballo de verdad, que resopla y mueve la cola. Las cabras, el manzano, el carro. Cosas que viven, que crecen, que alguien ha fabricado.',
      TR.cosas,
      { t: TR.copia, nota: NOTAS_R.copia },
      TR.copia2,
      () => this.llenar(1),
      'Sócrates: Hasta aquí, lo que se ve. Ahora, lo que se piensa. Sube a ver al geómetra.'
    ], () => {
      this.mover(this.socrates, 700, 380); this.mirar(this.socrates, 'derecha');
      this.fase = 'geometra';
      this.objetivo('Sube a la tercera terraza y habla con el geómetra.');
    });
  }

  tramo3() {
    this.fase = 'pausa';
    this.objetivo('');
    this.decir([
      'Geómetra: Calla, que estoy demostrando algo. Mira: dibujo un cuadrado en la arena y trazo su diagonal.',
      TR.supuestos,
      TR.geo1, TR.geo2,
      { t: TR.geo3, nota: NOTAS_R.geo }
    ], () => this.arena());
  }

  // Dibujar en la arena: el cuadrado nunca sale perfecto
  arena() {
    this.bloqueado = true;
    const c = this.panelArena = this.add.container(0, 0).setScrollFactor(0).setDepth(9200);
    c.add(this.add.rectangle(0, 0, 1280, 720, 0x14110f, 0.88).setOrigin(0));
    c.add(this.add.rectangle(640, 350, 760, 440, 0xd9c08a).setStrokeStyle(8, 0x6b4a2a));
    c.add(this.add.text(640, 175, (TACTIL ? 'Toca' : 'Pulsa E') + ' para trazar cada lado', { fontFamily: FUENTE, fontSize: '18px', color: '#f3e6c8' }).setOrigin(0.5));
    const g = this.add.graphics(); c.add(g);
    const pts = [[470, 220], [812, 226], [806, 512], [466, 505], [470, 220]];
    this.trazos = 0;
    const trazar = () => {
      if (this.trazos >= 5) return;
      this.trazos++;
      Sonido.ruido(0.25, { frec: 900, q: 0.8, vol: 0.2 });
      g.clear().lineStyle(6, 0x5a3e22, 0.9);
      for (let i = 0; i < Math.min(this.trazos, 4); i++) {
        g.beginPath(); g.moveTo(...pts[i]);
        const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
        for (let k = 1; k <= 8; k++) g.lineTo(ax + (bx - ax) * k / 8 + Phaser.Math.Between(-4, 4), ay + (by - ay) * k / 8 + Phaser.Math.Between(-4, 4));
        g.strokePath();
      }
      if (this.trazos === 5) {
        g.lineStyle(5, 0x5a3e22, 0.9).lineBetween(470, 220, 806, 512);
        this.alPulsar = this.alTocar = null;
        // El cuadrado perfecto, pensado, encima
        const ideal = this.add.graphics();
        ideal.lineStyle(3, 0xfff3d0, 1).strokeRect(470, 222, 288, 288).lineBetween(470, 222, 758, 510);
        ideal.setAlpha(0); c.add(ideal);
        const txt = this.add.text(640, 625, 'Lo que dibujas: un cuadrado torcido.\nLo que piensas: el Cuadrado en sí.', { fontFamily: FUENTE, fontSize: '22px', color: '#f3e6c8', align: 'center' }).setOrigin(0.5).setAlpha(0);
        c.add(txt);
        this.tweens.add({ targets: [ideal, txt], alpha: 1, duration: 1200, delay: 400 });
        Sonido.campana(523, 0.05, 0.4);
        this.time.delayedCall(3600, () => this.tweens.add({ targets: c, alpha: 0, duration: 500, onComplete: () => { c.destroy(); this.bloqueado = false; this.trasArena(); } }));
      }
    };
    this.alPulsar = this.alTocar = trazar;
  }

  trasArena() {
    this.elegir('¿En qué piensa el geómetra mientras dibuja?', Phaser.Utils.Array.Shuffle([
      { texto: 'En el Cuadrado en sí, que solo se capta con el pensamiento', accion: () => this.trasGeo(true) },
      { texto: 'En el cuadrado que acaba de dibujar en la arena', accion: () => this.trasGeo(false) },
      { texto: 'En la sombra que proyecta el cuadrado al sol', accion: () => this.trasGeo(false) }
    ]));
  }

  trasGeo(bien) {
    this.decir([
      bien ? 'Geómetra: Exacto. El de la arena es solo una ayuda: una imagen.'
        : 'Geómetra: ¡No! El de la arena es solo una ayuda, una imagen. Yo pienso en el Cuadrado en sí.',
      'Geómetra: Y no me preguntes por qué un cuadrado tiene cuatro lados iguales. Lo doy por supuesto y sigo.',
      () => this.llenar(2),
      'Sócrates: Ahí está su límite: parte de supuestos y no sube más allá. Ven arriba, al último tramo.'
    ], () => {
      this.mover(this.socrates, 820, -110); this.mirar(this.socrates, 'abajo');
      this.fase = 'cima';
      this.objetivo('Sube a la explanada blanca, arriba del todo.');
    });
  }

  tramo4() {
    this.fase = 'pausa';
    this.objetivo('');
    this.tweens.add({ targets: this.cima, alpha: 0.9, duration: 2000 });
    Sonido.ambiente('coro', 0.3, 3);
    this.decir([
      'Arriba no hay estanques, ni caballos, ni dibujos en la arena. Solo una explanada blanca y mucha luz.',
      { t: TR.principio, nota: null },
      TR.dial1,
      { t: TR.dial2, nota: NOTAS_R.dial },
      () => this.llenar(3),
      'Sócrates: Ya tienes la línea entera. Pero falta lo más importante: qué le pasa al alma en cada tramo.'
    ], () => { this.ordenAfecciones = 0; this.afecciones(); });
  }

  // Asignar a cada tramo su afección, como pide el texto
  afecciones() {
    const orden = [
      { p: '¿Qué afección asignas a la sección suprema?', ok: 'Inteligencia' },
      { p: '¿Y a la segunda?', ok: 'Pensamiento discursivo' },
      { p: '¿Y a la tercera?', ok: 'Creencia' },
      { p: '¿Y a la cuarta, la más baja?', ok: 'Conjetura' }
    ];
    const q = orden[this.ordenAfecciones];
    if (!q) { this.final(); return; }
    const todas = ['Inteligencia', 'Pensamiento discursivo', 'Creencia', 'Conjetura'];
    this.elegir(q.p, todas.map(t => ({
      texto: t,
      accion: () => {
        if (t === q.ok) { Sonido.alivio(); this.ordenAfecciones++; this.afecciones(); }
        else { Sonido.extranar(); this.decir(['Sócrates: Mira la línea de arriba: ¿qué tramo es ese?'], () => this.afecciones()); }
      }
    })));
  }

  final() {
    this.decir([
      { t: TR.cuatro, nota: null },
      TR.cuatro2,
      'Sócrates: Y el sol que ves desde aquí arriba... recuerda lo que te dije en el jardín.',
      'Manuel: Repasa la línea de abajo arriba: imágenes, cosas, objetos matemáticos, Ideas. Conjetura, creencia, pensamiento discursivo, inteligencia. Las dos primeras son opinión (dóxa); las dos últimas, ciencia (epistéme).',
      'Manuel: Y en el libro siguiente, el VII, Platón contará todo esto otra vez con una historia: unos prisioneros en una caverna que solo ven sombras.'
    ], () => this.cartelFin('Cuanto más verdad, más claridad.', 'Platón, República VI, 507b-511e', 11));
  }
}
