// Platón, Fedón 74a-75e: «Lo igual en sí» y «Conocer es recordar»
// La celda de Sócrates, el último día. Textos: los de los apuntes de Preparación PAU (trad. de C. García Gual, Gredos).

const TF = {
  igual: 'Sócrates: Examina ya si esto es de este modo. Decimos que existe algo igual. No me refiero a un madero igual a otro madero ni a una piedra con otra piedra ni a ninguna cosa de esa clase, sino a algo distinto, que subsiste al margen de todos esos objetos, lo igual en sí mismo. ¿Decimos que eso es algo, o nada?',
  zeus: 'Simmias: Lo decimos, ¡por Zeus!, y de manera rotunda.',
  sabemos: 'Sócrates: ¿Es que, además, sabemos lo que es?',
  sabemos2: 'Simmias: Desde luego que sí.',
  donde: 'Sócrates: ¿De dónde, entonces, hemos obtenido ese conocimiento? ¿No, por descontado, de las cosas que ahora mismo mencionábamos, de haber visto maderos o piedras o algunos otros objetos iguales, o a partir de esas cosas lo hemos intuido, siendo diferente a ellas?',
  parecen: 'Sócrates: ¿Acaso piedras que son iguales y leños que son los mismos no le parecen algunas veces a uno iguales, y a otro no?',
  parecen2: 'Simmias: En efecto, así pasa.',
  nolomismo: 'Sócrates: Por lo tanto, no es lo mismo esas cosas iguales y lo igual en sí.',
  carece: 'Sócrates: Por tanto, ¿reconocemos que, cuando uno al ver algo piensa: lo que ahora yo veo pretende ser como algún otro de los objetos reales, pero carece de algo y no consigue ser tal como aquél, necesariamente el que piensa esto tuvo que haber logrado ver antes aquello a lo que dice que esto se asemeja?',
  necesariamente: 'Simmias: Necesariamente.',
  sentidos: 'Sócrates: ¿Acaso desde que nacimos veíamos, oíamos, y teníamos los demás sentidos?',
  sentidos2: 'Simmias: Desde luego que sí.',
  antes: 'Sócrates: Por lo tanto, antes de nacer, según parece, nos es necesario haberlo adquirido.',
  antes2: 'Simmias: Eso parece.',
  perdimos: 'Sócrates: Y si es que después de haberlos adquirido antes de nacer, pienso, al nacer los perdimos, y luego al utilizar nuestros sentidos respecto a esas mismas cosas recuperamos los conocimientos que en un tiempo anterior ya teníamos,',
  recordar: 'Sócrates: ¿acaso lo que llamamos aprender no sería recuperar un conocimiento ya familiar? ¿Llamándolo recordar lo llamaríamos correctamente?',
  recordar2: 'Simmias: Desde luego.'
};

const NOTAS_F = {
  igual: '«Lo igual en sí» es una Idea: la igualdad perfecta, que no es ningún madero ni ninguna piedra. Las Ideas son únicas, eternas e inmutables, y existen al margen de las cosas.',
  donde: 'La pregunta clave del fragmento: si los maderos nunca son del todo iguales, el conocimiento de la igualdad perfecta no puede venir de ellos.',
  parecen: 'Las cosas sensibles son relativas: lo que a uno le parece igual, a otro no. La Idea, en cambio, no cambia según quién la mire.',
  carece: 'Para notar que a algo «le falta» para ser igual, hay que conocer antes lo igual. Es como saber que un retrato se parece poco a alguien: necesitas conocer a esa persona.',
  antes: 'Si usamos los sentidos desde que nacimos y ese conocimiento no viene de ellos, lo tuvimos que adquirir antes de nacer. Esto supone la preexistencia del alma.',
  perdimos: 'Al nacer, el alma entra en el cuerpo y olvida. Los sentidos no nos dan el conocimiento, pero lo despiertan: las cosas imitan a las Ideas y nos las recuerdan.',
  recordar: 'Es la teoría de la reminiscencia (anámnesis): aprender es recordar. Y sirve, en el Fedón, como argumento a favor de la inmortalidad del alma.'
};

// Incluye la franja de delante de la cama (la de la paja)
const SUELO_CELDA = [[440, 418], [600, 398], [900, 380], [1155, 462], [1158, 562], [985, 598], [968, 702], [700, 735], [468, 772], [418, 742], [425, 708], [612, 706], [612, 592]];
const BLOQUES_CELDA = [[495, 425, 95, 100]];   // el taburete
const MADEROS = [
  { id: 'A', x: 870, y: 455, igualdad: 97.8, dif: 0.06, texto: 'Tres maderos casi iguales, junto a unas piedras.' },
  { id: 'B', x: 635, y: 555, igualdad: 99.2, dif: 0.025, texto: 'Unos leños cruzados en el suelo.' },
  { id: 'C', x: 975, y: 545, igualdad: 99.7, dif: 0.012, texto: 'Dos palos rectos y tres piedras.' }
];
// Lo que en la celda «recuerda» a cada Idea
const RECUERDOS = [
  { idea: 'Lo Igual en sí', x: 870, y: 455, texto: 'mirar los maderos', ve: 'Los maderos otra vez. Casi iguales... y de pronto lo recuerdas: lo Igual, perfecto, sin «casi».' },
  { idea: 'Lo Bello en sí', x: 740, y: 470, texto: 'mirar la luz de la reja', ve: 'La luz de la mañana entra por la reja y dibuja cuadros en el suelo. Es bella. Y te recuerda algo más bello todavía, que no está aquí.' },
  { idea: 'El Triángulo en sí', x: 975, y: 545, texto: 'mirar las piedras', ve: 'Tres piedras forman casi un triángulo. Torcido. Pero sabes muy bien cómo sería uno perfecto.' },
  { idea: 'Lo Bueno en sí', x: 1120, y: 520, texto: 'mirar la jarra', ve: 'La jarra de agua que los amigos se pasan unos a otros. Un gesto bueno. Te recuerda a lo Bueno mismo.' },
  { idea: 'Lo Justo en sí', quien: 'socrates', texto: 'mirar a Sócrates', ve: 'Sócrates podría haber huido de la cárcel y no lo hizo, para no faltar a las leyes de su ciudad. Un hombre justo. Te recuerda a la Justicia misma.' }
];
const ARGUMENTO_F = [
  'Existe lo igual en sí, distinto de los maderos y las piedras iguales',
  'Las cosas iguales nunca lo son del todo: a uno le parecen iguales y a otro no',
  'Si notamos que les falta algo para ser «lo igual», es que ya conocíamos lo igual',
  'Usamos los sentidos desde que nacimos: ese conocimiento es anterior al nacimiento',
  'Al nacer lo olvidamos: aprender es recuperarlo, es decir, recordar'
];

class CeldaScene extends EscenaBase {
  constructor() { super('celda'); }
  init(datos) {
    this.yendo = false; this.bloqueado = true;
    this.recuerdo = !!(datos && datos.recuerdo);
    this.fase = this.recuerdo ? 'recordar' : 'inicio';
    this.medidos = new Set(); this.opinados = new Set(); this.recordados = new Set();
  }

  create() {
    this.montar({ fondo: 'celda', suelo: SUELO_CELDA, bloques: BLOQUES_CELDA, yo: this.recuerdo ? [820, 600, 'arriba'] : [900, 650, 'arriba'], noche: this.recuerdo ? 0.15 : 0.3, escala: 0.8 });
    this.lampara = this.luz(1145, 315, 0.6, 0.75);
    this.tweens.add({ targets: this.lampara, alpha: 0.5, duration: 260, yoyo: true, repeat: -1 });
    this.rayo = this.add.image(720 * K, 420 * K, 'halo').setDepth(6003).setBlendMode(Phaser.BlendModes.ADD).setScale(1.4, 0.8).setAlpha(0.35);

    this.socrates = this.npc('socrates', ...P(680, 560), 'derecha');
    this.simmias = this.npc('simmias', ...P(770, 665), 'arriba');
    this.cebes = this.npc('cebes', ...P(1060, 505), 'izquierda');
    this.carcelero = this.personaje('carcelero', ...P(1000, 640), 'izquierda').setVisible(false);
    this.platon = this.personaje('platon', ...P(1000, 640), 'izquierda').setVisible(false);

    this.puntos = [
      { quien: this.socrates, r: 150, texto: 'hablar con Sócrates', activo: () => this.fase === 'socrates' || this.fase === 'final' || (this.fase === 'recordar' && !this.recordados.has('Lo Justo en sí')), accion: () => this.hablarSocrates() },
      { quien: this.simmias, r: 150, texto: 'preguntar a Simmias', activo: () => this.fase === 'opinar' && !this.opinados.has('s'), accion: () => this.opinar('s') },
      { quien: this.cebes, r: 150, texto: 'preguntar a Cebes', activo: () => this.fase === 'opinar' && !this.opinados.has('c'), accion: () => this.opinar('c') },
      ...MADEROS.map(m => ({ x: m.x, y: m.y, r: 140, texto: 'comparar los maderos', activo: () => this.fase === 'medir' && !this.medidos.has(m.id), accion: () => this.medir(m) })),
      ...RECUERDOS.filter(r => !r.quien).map(r => ({ x: r.x, y: r.y, r: 140, texto: r.texto, activo: () => this.fase === 'recordar' && !this.recordados.has(r.idea), accion: () => this.recordarIdea(r) }))
    ];

    Sonido.iniciar();
    Sonido.callar(0.3);
    Sonido.ambiente('viento', 0.1, 3);
    if (this.recuerdo) this.empezarRecuerdo();
    else this.time.delayedCall(800, () => this.decir([
      'Atenas, la cárcel. Es el último día de Sócrates: al caer la tarde tendrá que beber la cicuta.',
      'Sus amigos han venido a acompañarle desde primera hora. Entre ellos, Simmias y Cebes, dos jóvenes de Tebas.',
      'Fedón, que también estaba allí, lo contará años después.',
      'Sócrates: ¡Ah, llegas a tiempo! Siéntate. Estábamos hablando de algo que te interesa: de lo que es conocer.'
    ], () => { this.fase = 'socrates'; this.bloqueado = false; this.objetivo('Habla con Sócrates.'); }));
  }

  hablarSocrates() {
    if (this.fase === 'socrates') {
      this.fase = 'pausa';
      this.objetivo('');
      this.decir([
        { t: TF.igual, nota: NOTAS_F.igual },
        TF.zeus, TF.sabemos, TF.sabemos2,
        'Sócrates: Veamos de dónde lo sabemos. Tráeme maderos iguales: en el suelo hay unos cuantos. Compáralos con cuidado.'
      ], () => { this.fase = 'medir'; this.objetivo('Compara los tres grupos de maderos del suelo.'); });
    } else if (this.fase === 'recordar') {
      this.recordarIdea(RECUERDOS[4]);
    } else if (this.fase === 'final') {
      this.fase = 'pausa';
      this.argumento();
    }
  }

  // ---------- Comparar maderos: la igualdad nunca llega al 100 % ----------
  medir(m) {
    this.fase = 'midiendo';
    this.objetivo('');
    this.bloqueado = true;
    const c = this.panel = this.add.container(0, 0).setScrollFactor(0).setDepth(9200);
    c.add(this.add.rectangle(0, 0, 1280, 720, 0x14110f, 0.9).setOrigin(0));
    c.add(this.add.text(640, 70, '¿SON IGUALES?', { fontFamily: FUENTE, fontSize: '28px', fontStyle: 'bold', color: '#f3e6c8' }).setOrigin(0.5).setLetterSpacing(6));
    c.add(this.add.text(640, 112, m.texto, { fontFamily: FUENTE, fontSize: '19px', fontStyle: 'italic', color: '#cfc0a3' }).setOrigin(0.5));
    const g = this.add.graphics();
    const largo = 640;
    const palo = (y, l, color) => {
      g.fillStyle(color).fillRoundedRect(640 - largo / 2, y - 14, l, 28, 12);
      g.lineStyle(3, 0x2a1a10).strokeRoundedRect(640 - largo / 2, y - 14, l, 28, 12);
      for (let k = 0; k < 6; k++) g.lineStyle(1, 0x5a3a22, 0.6).lineBetween(640 - largo / 2 + 40 + k * l / 7, y - 8, 640 - largo / 2 + 70 + k * l / 7, y - 6 + (k % 2) * 8);
    };
    palo(230, largo, 0x9c6b3f);
    palo(300, largo * (1 - m.dif), 0x8f6238);
    g.lineStyle(2, 0xe8b04a, 0.8).lineBetween(640 + largo / 2, 200, 640 + largo / 2, 330);
    c.add(g);
    c.add(this.add.text(640, 400, 'Igualdad', { fontFamily: FUENTE, fontSize: '18px', fontStyle: 'bold', color: '#f3e6c8' }).setOrigin(0.5));
    c.add(this.add.rectangle(340, 430, 600, 26, 0x0d0b0a).setOrigin(0, 0).setStrokeStyle(2, 0xa8977a));
    const barra = this.add.rectangle(343, 433, 0, 20, 0x8fb87a).setOrigin(0, 0);
    const meta = this.add.rectangle(340 + 600, 425, 3, 36, 0xe8b04a).setOrigin(0.5, 0);
    const pct = this.add.text(640, 490, '0 %', { fontFamily: FUENTE, fontSize: '36px', fontStyle: 'bold', color: '#f3e6c8' }).setOrigin(0.5);
    const aviso = this.add.text(640, 560, '', { fontFamily: FUENTE, fontSize: '21px', color: '#e8b04a', align: 'center', wordWrap: { width: 900 } }).setOrigin(0.5);
    c.add([barra, meta, pct, aviso]);
    c.setAlpha(0);
    this.tweens.add({ targets: c, alpha: 1, duration: 400 });
    const obj = { v: 0 };
    Sonido.tic();
    this.tweens.add({ targets: obj, v: m.igualdad, duration: 2200, ease: 'Cubic.easeOut', onUpdate: () => {
      barra.width = 594 * obj.v / 100;
      pct.setText(obj.v.toFixed(1).replace('.', ',') + ' %');
    }, onComplete: () => {
      Sonido.extranar();
      this.tweens.add({ targets: meta, alpha: 0.3, duration: 300, yoyo: true, repeat: 3 });
      aviso.setText('Casi. Pero no llegan: les falta algo para ser del todo iguales.\n' + (TACTIL ? 'Toca para seguir' : 'E para seguir'));
      this.alPulsar = this.alTocar = () => this.cerrarMedida(m);
    } });
  }

  cerrarMedida(m) {
    this.alPulsar = this.alTocar = null;
    this.medidos.add(m.id);
    this.tweens.add({ targets: this.panel, alpha: 0, duration: 400, onComplete: () => {
      this.panel.destroy();
      this.bloqueado = false;
      if (this.medidos.size < 3) { this.fase = 'medir'; this.objetivo('Te quedan ' + (3 - this.medidos.size) + ' grupos de maderos por comparar.'); return; }
      this.fase = 'pausa';
      this.decir([
        'Ninguna pareja llega al cien por cien. Y, sin embargo, sabes perfectamente lo que sería «del todo igual».',
        { t: TF.donde, nota: NOTAS_F.donde },
        TF.parecen
      ], () => { this.fase = 'opinar'; this.objetivo('Pregunta a Simmias y a Cebes si los leños cruzados son iguales.'); });
    } });
  }

  opinar(quien) {
    this.opinados.add(quien);
    const lineas = quien === 's'
      ? ['Simmias: ¿Los leños cruzados? Iguales, sin duda. Desde aquí se ve clarísimo.']
      : ['Cebes: ¿Iguales? Desde aquí el de la izquierda es bastante más largo. Simmias ve lo que quiere ver.'];
    this.decir(lineas, () => {
      if (this.opinados.size < 2) { this.objetivo('Ahora pregunta al otro.'); return; }
      this.fase = 'pausa';
      this.objetivo('');
      this.decir([
        'Los mismos leños, y a uno le parecen iguales y a otro no.',
        { t: TF.parecen2, nota: NOTAS_F.parecen },
        TF.nolomismo
      ], () => this.elegir('Entonces, ¿de dónde sacamos el conocimiento de lo igual?', Phaser.Utils.Array.Shuffle([
        { texto: 'No de los maderos: para ver que no llegan, ya conocíamos lo igual', accion: () => this.trasDonde(true) },
        { texto: 'De ver muchos maderos y quedarnos con la media de todos', accion: () => this.trasDonde(false) },
        { texto: 'De medirlos con cuidado: la regla nos da la igualdad exacta', accion: () => this.trasDonde(false) }
      ])));
    });
  }

  trasDonde(bien) {
    this.decir([
      bien ? 'Sócrates: Eso es. Si notas que les falta algo, es que ya sabías lo que les falta.'
        : 'Sócrates: Piénsalo otra vez. Ningún madero llega a ser del todo igual, y la regla tampoco. Si sabes que les falta algo, es que ya conocías lo igual.',
      { t: TF.carece, nota: NOTAS_F.carece },
      TF.necesariamente,
      TF.sentidos, TF.sentidos2,
      { t: TF.antes, nota: NOTAS_F.antes },
      TF.antes2,
      'Sócrates: Cierra los ojos. Intenta recordar dónde lo aprendiste.'
    ], () => {
      Sonido.ambiente('coro', 0.25, 3);
      this.tweens.add({ targets: this.velo, fillAlpha: 1, duration: 1500, onComplete: () => this.scene.start('ideas') });
      this.velo.setFillStyle(0xfff6e0);
      this.yendo = true;
    });
  }

  // ---------- Después de nacer: las cosas despiertan los recuerdos ----------
  empezarRecuerdo() {
    this.velo.setFillStyle(0xfff6e0).setFillStyle(0xfff6e0, 1);
    this.ranuras = RECUERDOS.map((r, i) => this.add.text(24, 108 + i * 30, '·  ?', { fontFamily: FUENTE, fontSize: '18px', color: '#a8977a', backgroundColor: '#14110fcc', padding: { x: 10, y: 3 } }).setScrollFactor(0).setDepth(8900));
    this.add.text(24, 80, 'Recuerdos', { fontFamily: FUENTE, fontSize: '16px', fontStyle: 'bold', color: '#f3e6c8' }).setScrollFactor(0).setDepth(8900);
    this.tweens.add({ targets: this.velo, fillAlpha: 0, duration: 2000, onComplete: () => this.decir([
      'Abres los ojos. La celda, los amigos, Sócrates. Lo que viste allí arriba se ha borrado.',
      { t: TF.perdimos, nota: NOTAS_F.perdimos },
      'Sócrates: Pero no del todo. Mira a tu alrededor: las cosas de aquí abajo se parecen a lo que viste. Úsalas para recordar.'
    ], () => { this.bloqueado = false; this.objetivo('Mira la celda: busca cinco cosas que te recuerden algo.'); }) });
  }

  recordarIdea(r) {
    this.recordados.add(r.idea);
    const i = RECUERDOS.indexOf(r);
    this.decir([r.ve, () => {
      Sonido.alivio();
      this.cameras.main.flash(500, 255, 246, 224);
      this.rotulo(r.idea, 46, '#fff3d0', 900);
      this.ranuras[i].setText('·  ' + r.idea).setColor('#f3e6c8');
    }, 'Lo recuerdas: ' + r.idea.charAt(0).toLowerCase() + r.idea.slice(1) + '.'], () => {
      if (this.recordados.size < 5) { this.objetivo('Recuerdos: ' + this.recordados.size + ' de 5.'); return; }
      this.fase = 'pausa';
      this.objetivo('');
      this.decir([
        { t: TF.recordar, nota: NOTAS_F.recordar },
        TF.recordar2,
        'Sócrates: Ven. Repasemos juntos el camino que hemos hecho.'
      ], () => { this.fase = 'final'; this.objetivo('Habla con Sócrates.'); });
    });
  }

  // ---------- Ordenar el argumento ----------
  argumento() {
    this.ordenados = [];
    this.fila = this.add.container(0, 0).setScrollFactor(0).setDepth(9100);
    this.siguientePaso();
  }

  siguientePaso() {
    const n = this.ordenados.length;
    if (n === ARGUMENTO_F.length) { this.tweens.add({ targets: this.fila, alpha: 0, duration: 500, onComplete: () => { this.fila.destroy(); this.finalCelda(); } }); return; }
    const quedan = ARGUMENTO_F.filter(p => !this.ordenados.includes(p));
    this.elegir(n === 0 ? 'Sócrates: ¿Por dónde empezamos?' : 'Sócrates: ¿Y qué viene después?', Phaser.Utils.Array.Shuffle(quedan.slice()).map(p => ({
      texto: p,
      accion: () => {
        if (p !== ARGUMENTO_F[n]) {
          Sonido.extranar();
          this.decir(['Sócrates: No, todavía no. ' + (n === 0 ? 'Empieza por lo que dimos por sentado al principio.' : 'Piensa qué se sigue de «' + ARGUMENTO_F[n - 1].toLowerCase() + '».')], () => this.siguientePaso());
          return;
        }
        this.ordenados.push(p);
        Sonido.alivio();
        const t = this.add.text(40, 40 + n * 30, (n + 1) + '. ' + p, { fontFamily: FUENTE, fontSize: '17px', color: '#f3e6c8', backgroundColor: '#14110fcc', padding: { x: 10, y: 3 } }).setAlpha(0);
        this.fila.add(t);
        this.tweens.add({ targets: t, alpha: 1, duration: 300 });
        this.siguientePaso();
      }
    })));
  }

  finalCelda() {
    this.decir([
      'Sócrates: Así que aprender es recordar. Y si el alma ya existía antes de nacer... quizá no muera conmigo esta tarde.',
      'El sol empieza a bajar. El carcelero asoma por la puerta.',
      () => { this.carcelero.setVisible(true).setAlpha(0); this.tweens.add({ targets: this.carcelero, alpha: 1, duration: 600 }); Sonido.puerta(); },
      'Carcelero: Sócrates... ya es la hora.',
      () => { this.platon.setPosition(...P(1080, 560)).setVisible(true).setAlpha(0); this.tweens.add({ targets: this.platon, alpha: 0.85, duration: 900 }); },
      'Platón: Yo no estaba aquel día. Estaba enfermo. Todo esto me lo contó Fedón, y yo lo escribí.',
      'Manuel: Fíjate en el orden del argumento: las cosas iguales no son lo igual en sí; para notarlo ya hay que conocer lo igual; y ese conocimiento no puede venir de los sentidos, así que es anterior al nacer.',
      'Manuel: Por eso, para Platón, aprender no es meter algo nuevo en la cabeza, sino recordar lo que el alma ya sabía.'
    ], () => { this.velo.setFillStyle(0x0d0b0a, 0); this.cartelFin('Aprender es recordar.', 'Platón, Fedón, 74a-75e', 7); });
  }
}

// =====================================================================
// ANTES DE NACER: el alma entre las Ideas
// =====================================================================
// Incluye las dos escaleras de arriba y las terrazas a las que llevan
const SUELO_IDEAS = [[130, 300], [215, 255], [215, 210], [225, 95], [130, 92], [0, 92], [0, 0], [210, 0], [300, 80], [325, 95], [318, 195], [330, 185], [560, 190], [610, 240], [565, 330], [650, 370], [800, 330], [950, 370], [1030, 330], [1040, 250], [1190, 180], [1290, 165], [1375, 92], [1395, 40], [1420, 0], [1600, 0], [1600, 60], [1475, 95], [1460, 130], [1385, 210], [1420, 250], [1440, 300], [1220, 370], [1200, 420], [1220, 520], [1090, 560], [1210, 630], [1500, 640], [1600, 700], [1600, 900], [1000, 900], [1010, 800], [1120, 690], [950, 610], [800, 660], [650, 610], [560, 640], [540, 800], [520, 900], [0, 900], [0, 700], [300, 650], [560, 590], [560, 520], [390, 480], [380, 420], [550, 360], [420, 330]];
const BLOQUES_IDEAS = [[320, 190, 130, 90], [1160, 180, 140, 90], [110, 560, 110, 150], [1360, 560, 110, 150], [1130, 690, 110, 140], [170, 150, 40, 160], [775, 150, 40, 160]];
const PEDESTALES = [
  { idea: 'Lo Igual en sí', donde: 'las varas de oro, abajo a la derecha', x: 1060, y: 780, ve: 'Dos varas de oro, perfectamente iguales. Ni un pelo de diferencia. No «casi»: iguales.' },
  { idea: 'Lo Bello en sí', donde: 'el círculo dorado, arriba a la izquierda', x: 380, y: 300, ve: 'Un círculo de luz dorada. No es bello por algo: es la Belleza misma, de la que todo lo bello toma su belleza.' },
  { idea: 'El Triángulo en sí', donde: 'la pirámide, abajo a la izquierda', x: 250, y: 700, ve: 'Un triángulo sin una sola imperfección. Ningún dibujo se le ha parecido nunca del todo.' },
  { idea: 'Lo Bueno en sí', donde: 'la esfera de luz, a la derecha', x: 1400, y: 720, ve: 'Una esfera de luz serena. Mirarla da calma, como si todo estuviera en su sitio.' },
  { idea: 'Lo Justo en sí', donde: 'el cubo de mármol, arriba a la derecha', x: 1230, y: 300, ve: 'Un cubo de mármol en perfecto equilibrio: cada cara igual a las demás, nada de más, nada de menos.' }
];

class IdeasScene extends EscenaBase {
  constructor() { super('ideas'); }
  init() { this.yendo = false; this.bloqueado = true; this.vistos = new Set(); }

  create() {
    this.montar({ fondo: 'ideas', suelo: SUELO_IDEAS, bloques: BLOQUES_IDEAS, yo: [800, 450, 'abajo'], noche: 0, escala: 0.6 });
    this.velo.setFillStyle(0xfff6e0, 1);
    this.tweens.add({ targets: this.velo, fillAlpha: 0, duration: 2000 });
    // El alma: algo transparente y luminosa, flotando
    this.yo.setAlpha(0.75).setTint(0xfff3d8);
    this.aura = this.add.image(0, 0, 'halo').setBlendMode(Phaser.BlendModes.ADD).setScale(0.6).setAlpha(0.5);
    this.porFotograma = () => { this.aura.setPosition(this.yo.x, this.yo.y - 60).setDepth(this.yo.depth - 1); };
    // Un brillo grande sobre cada Idea que falta por contemplar (se apaga al verla)
    this.brillos = PEDESTALES.map(p => { const l = this.luz(p.x, p.y - 90, 1.1, 0.75); this.tweens.add({ targets: l, alpha: 0.35, scale: 0.9, duration: 1100, yoyo: true, repeat: -1 }); return l; });
    this.puntos = PEDESTALES.map(p => ({ x: p.x, y: p.y, r: 260, texto: 'contemplar', activo: () => !this.vistos.has(p.idea) && !this.naciendo, accion: () => this.contemplar(p) }));

    Sonido.iniciar();
    Sonido.callar(0.5);
    Sonido.ambiente('coro', 0.3, 3);
    this.time.delayedCall(1500, () => this.decir([
      'Antes de nacer.',
      'No tienes cuerpo, o casi. No hay ruido, ni hambre, ni prisa. Solo luz.',
      'Aquí las cosas no se ven con los ojos: se contemplan.'
    ], () => { this.bloqueado = false; this.objetivo('Contempla las cinco Ideas.'); }));
  }

  contemplar(p) {
    this.vistos.add(p.idea);
    const b = this.brillos[PEDESTALES.indexOf(p)];
    this.tweens.killTweensOf(b);
    this.tweens.add({ targets: b, alpha: 0, duration: 800 });
    Sonido.campana(523, 0.06);
    this.rotulo(p.idea, 46, '#8a6a20', 1000);
    this.decir([p.ve], () => {
      if (this.vistos.size < 5) {
        const faltan = PEDESTALES.filter(q => !this.vistos.has(q.idea));
        this.objetivo('Ideas contempladas: ' + this.vistos.size + ' de 5. ' + (faltan.length <= 2 ? 'Te falta: ' + faltan.map(q => q.donde).join('; ') + '.' : ''));
        return;
      }
      this.naciendo = true;
      this.objetivo('');
      this.decir([
        'Lo has visto todo. Lo sabes todo.',
        'Y entonces, nacer.'
      ], () => {
        Sonido.barrido();
        this.cameras.main.shake(1200, 0.004);
        this.velo.setFillStyle(0xfff6e0, 0);
        this.tweens.add({ targets: this.velo, fillAlpha: 1, duration: 2200, onComplete: () => this.scene.start('celda', { recuerdo: true }) });
      });
    });
  }
}
