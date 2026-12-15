// §110 «Origen del conocimiento» (La gaya ciencia)
// Un campamento en invierno, hace muchísimo tiempo. La tribu vive gracias a creencias falsas pero útiles.
// Traducción del pasaje: propia, a partir del original alemán (1882, dominio público).

const T110 = {
  inicio: 'Durante inmensos periodos de tiempo, el intelecto no produjo más que errores. Algunos de ellos resultaron útiles y conservaron la especie: quien dio con ellos, o los heredó, luchó con más fortuna por sí mismo y por su descendencia.',
  creencias: 'Esos artículos de fe erróneos, heredados una y otra vez hasta formar casi el fondo de la especie humana, son por ejemplo estos: que hay cosas que duran, que hay cosas iguales, que hay cosas, materias, cuerpos; que una cosa es lo que parece; que nuestra voluntad es libre; que lo que es bueno para mí es también bueno en sí y por sí.',
  tarde: 'Solo muy tarde aparecieron los que negaban y ponían en duda tales tesis. Solo muy tarde apareció la verdad, como la forma más débil del conocimiento.',
  organismo: 'Parecía que no se podía vivir con ella. Nuestro organismo estaba hecho para lo contrario: todas sus funciones superiores, las percepciones de los sentidos y toda clase de sensación, trabajaban con aquellos errores fundamentales, incorporados desde antiguo.',
  normas: 'Más aún: esas tesis se convirtieron, dentro del propio conocimiento, en las normas con las que se medía lo «verdadero» y lo «falso», hasta en las regiones más apartadas de la lógica pura.',
  fuerza: 'Así pues: la fuerza de los conocimientos no reside en su grado de verdad, sino en su antigüedad, en lo incorporados que están, en su carácter de condición de vida.',
  locura: 'Donde vida y conocimiento parecían contradecirse, nunca se luchó en serio: negar y dudar se tenía entonces por locura.',
  eleatas: 'Aquellos pensadores excepcionales, como los eléatas, que aun así sostuvieron lo contrario de los errores naturales, creyeron que era posible vivir también ese contrario: inventaron al sabio como el hombre de lo inmutable, lo impersonal, lo universal.',
  pensador: 'El pensador: ese es ahora el ser en el que el impulso de verdad y aquellos errores que conservan la vida libran su primera lucha, después de que también el impulso de verdad se haya revelado como una fuerza que conserva la vida.',
  pregunta: '¿Hasta qué punto soporta la verdad ser incorporada? Esa es la pregunta, ese es el experimento.'
};

const NOTAS_110 = {
  inicio: 'Fíjate en lo raro de la idea: lo que nos ha mantenido vivos no son verdades, sino errores útiles. El criterio no es la verdad, es la vida.',
  creencias: 'Cada creencia es una pieza de la metafísica: «cosas que duran» es la sustancia; «cosas iguales» son los conceptos; «la voluntad es libre» es la base de la moral. Para Nietzsche, todo eso son errores que nos ayudaron a sobrevivir.',
  tarde: 'La verdad llega tarde y llega débil: no tiene detrás miles de años de costumbre ni está metida en el cuerpo.',
  fuerza: 'La idea clave del texto. Un conocimiento es «fuerte» porque es viejo y porque vivimos según él, no porque sea verdadero. Esto conecta con el perspectivismo: no hay verdades puras, sino interpretaciones al servicio de la vida.',
  eleatas: 'Los eléatas (Parménides, Zenón) dijeron que el ser es uno e inmutable y que el cambio es una ilusión de los sentidos. Es decir, lo contrario de lo que vivimos. Platón heredará esa idea del «sabio» que vive de espaldas a los sentidos.',
  pensador: '«Incorporar» traduce el alemán «einverleiben»: hacer cuerpo, vivir según algo, no solo saberlo. La pregunta es si se puede vivir con la verdad, no solo pensarla.',
  pregunta: 'Nietzsche no da la respuesta: la deja abierta como un experimento. Por eso en este juego no hay una solución correcta, sino un equilibrio entre verdad y vida.'
};

const SUELO_CAMPAMENTO = [[200, 300], [450, 250], [760, 240], [900, 230], [1020, 240], [1250, 330], [1450, 420], [1500, 500], [1460, 600], [1400, 700], [1350, 760], [1100, 790], [950, 770], [880, 720], [800, 660], [640, 625], [560, 605], [400, 565], [330, 525], [240, 470], [170, 420]];
const BLOQUES_CAMPAMENTO = [[290, 320, 230, 130], [490, 250, 220, 100], [1050, 280, 210, 105], [1210, 410, 220, 115], [1080, 580, 260, 145], [915, 650, 145, 70], [975, 300, 85, 50], [1060, 705, 70, 40], [390, 480, 90, 40]];

// Las creencias heredadas: lo que cuesta a la vida dudar de cada una
const CREENCIAS = {
  iguales: { t: 'Hay cosas iguales', coste: 0.25, duda: 'Si no hay dos cosas iguales, ninguna baya te dice nada de la siguiente.' },
  parece: { t: 'Una cosa es lo que parece', coste: 0.15, duda: 'Si nada es lo que parece, no puedes fiarte de tus ojos ni de tu lengua.' },
  duran: { t: 'Hay cosas que duran', coste: 0.25, duda: 'Si nada dura, el hielo de hoy no es el de ayer. Ya no te atreves a cruzar el río.' },
  cuerpos: { t: 'Hay cosas, materias, cuerpos', coste: 0.2, duda: 'Si no hay cosas ni cuerpos, esas huellas no son de «un ciervo». ¿Qué estás persiguiendo?' },
  libre: { t: 'Nuestra voluntad es libre', coste: 0.1, duda: 'Si tu voluntad no es libre, ¿quién decide salir a cazar mañana?' },
  bueno: { t: 'Lo bueno para mí es bueno en sí', coste: 0.15, duda: 'Si lo bueno para ti no es bueno en sí, el fuego ya no es sagrado para todos.' }
};

class TribuScene extends EscenaBase {
  constructor() { super('tribu'); }
  init() { this.yendo = false; this.bloqueado = false; this.tareas = new Set(); this.hechas = new Set(); this.ganadas = []; this.fase = 'tareas'; }

  create() {
    this.montar({ fondo: 'campamento', suelo: SUELO_CAMPAMENTO, bloques: BLOQUES_CAMPAMENTO, elipses: [[912, 470, 125, 70]], yo: [780, 600, 'arriba'], noche: 0.3 });
    this.add.rectangle(-100, -100, 1480, 920, 0x9fb4e0, 0.3).setOrigin(0).setScrollFactor(0).setDepth(6001).setBlendMode(Phaser.BlendModes.MULTIPLY);
    this.fuego = this.luz(912, 465, 1.8, 0.85);
    this.tweens.add({ targets: this.fuego, alpha: 0.6, scale: 1.65, duration: 180, yoyo: true, repeat: -1 });
    this.nevar();

    this.cazador = this.npc('tribu_hombre', ...P(700, 390), 'abajo');
    this.recolectora = this.npc('tribu_mujer', ...P(1110, 470), 'izquierda');
    this.pensador = this.personaje('pensador', ...P(960, 245), 'abajo').setVisible(false);
    this.luzAntorcha = this.luz(960, 210, 0.5, 0).setVisible(false);

    this.txtCreencias = this.add.text(24, 76, '', { fontFamily: FUENTE, fontSize: '17px', color: '#f3e6c8', backgroundColor: '#14110fcc', padding: { x: 12, y: 8 }, lineSpacing: 4 })
      .setScrollFactor(0).setDepth(8900).setVisible(false);

    const tarea = (clave) => () => this.tareas.has(clave) && !this.hechas.has(clave);
    this.puntos = [
      { quien: this.recolectora, texto: 'hablar con la recolectora', activo: () => this.fase === 'tareas', accion: () => this.hablarRecolectora() },
      { quien: this.cazador, texto: 'hablar con el cazador', activo: () => this.fase === 'tareas', accion: () => this.hablarCazador() },
      { x: 1380, y: 340, r: 130, texto: 'coger bayas', activo: tarea('bayas'), accion: () => this.hacer('bayas', [
        'Las bayas rojas del arbusto son iguales que las de ayer. Las de ayer alimentaron. Estas también alimentarán.',
        'Parecen dulces. Coges una: es dulce. Una cosa es lo que parece.'
      ], ['iguales', 'parece']) },
      { x: 980, y: 330, r: 110, texto: 'coger leña', activo: tarea('lena'), accion: () => this.hacer('lena', [
        'Coges un brazado de leña y lo echas al fuego. El calor te llega a la cara.',
        'Lo que es bueno para ti tiene que ser bueno en sí: para todos, siempre. El fuego es bueno.'
      ], ['bueno'], () => this.tweens.add({ targets: this.fuego, alpha: 1, duration: 300, yoyo: true })) },
      { x: 780, y: 300, r: 110, texto: 'mirar las huellas', activo: tarea('huellas'), accion: () => this.hacer('huellas', [
        'Huellas en la nieve. Detrás de las huellas tiene que haber algo: una cosa, un cuerpo. Un ciervo.',
        'Y tú decides seguirlo mañana. Nadie te obliga: lo eliges tú.'
      ], ['cuerpos', 'libre']) },
      { x: 430, y: 580, r: 120, texto: 'pisar el hielo', activo: tarea('hielo'), accion: () => this.hacer('hielo', [
        'Pones un pie sobre el río helado. Cruje, pero aguanta.',
        'Ayer aguantó. Es el mismo hielo, el mismo río. Las cosas duran.'
      ], ['duran']) },
      { quien: this.pensador, texto: 'hablar con el pensador', activo: () => this.fase === 'pensador', accion: () => this.hablarPensador() }
    ];

    Sonido.iniciar();
    Sonido.callar(0.3);
    Sonido.ambiente('viento', 0.25, 3);
    Sonido.ambiente('fuego', 0.35, 3);
    this.time.delayedCall(800, () => this.decir([
      'Hace muchísimo tiempo. Mucho antes de las ciudades, de los libros, de los filósofos.',
      'Es invierno. Una tribu pequeña resiste junto al fuego, al pie de una cueva.',
      'Para sobrevivir no hace falta saber la verdad. Hace falta saber qué hacer.'
    ], () => this.objetivo('Habla con la tribu. Ayuda en lo que te pidan.')));
  }

  nevar() {
    if (!this.textures.exists('copo')) {
      const g = this.make.graphics({ add: false });
      g.fillStyle(0xffffff).fillCircle(4, 4, 4);
      g.generateTexture('copo', 8, 8); g.destroy();
    }
    this.add.particles(0, 0, 'copo', {
      x: { min: -100, max: 1380 }, y: -20, lifespan: 9000, speedY: { min: 35, max: 75 }, speedX: { min: -25, max: 15 },
      scale: { min: 0.3, max: 0.9 }, alpha: { start: 0.9, end: 0.5 }, frequency: 70
    }).setScrollFactor(0).setDepth(6004);
  }

  hablarRecolectora() {
    if (!this.tareas.has('bayas')) {
      this.tareas.add('bayas'); this.tareas.add('lena');
      this.decir(['Recolectora: Tú. Hay que comer y hay que mantener el fuego.', 'Recolectora: Ve al arbusto de las bayas rojas, el de la derecha. Y trae leña del montón que hay junto a mi tienda.'],
        () => this.objetivo('Coge bayas y echa leña al fuego.'));
    } else this.decir(['Recolectora: ' + (this.hechas.has('bayas') && this.hechas.has('lena') ? 'Bien. Comida y fuego. Así se aguanta un invierno.' : 'Bayas y leña. No hay más que pensar.')]);
  }

  hablarCazador() {
    if (!this.tareas.has('huellas')) {
      this.tareas.add('huellas'); this.tareas.add('hielo');
      this.decir(['Cazador: Mañana hay que cazar. Mira las huellas junto a la tienda de arriba.', 'Cazador: Y comprueba el río helado, a la izquierda. Si aguanta, podremos cruzar.'],
        () => this.objetivo('Mira las huellas y pisa el hielo del río.'));
    } else this.decir(['Cazador: ' + (this.hechas.has('huellas') && this.hechas.has('hielo') ? 'Mañana cruzamos el río y cazamos el ciervo.' : 'Las huellas, el río. Lo de siempre.')]);
  }

  hacer(clave, lineas, creencias, efecto) {
    this.hechas.add(clave);
    if (efecto) efecto();
    this.decir(lineas, () => {
      creencias.forEach((c, i) => this.time.delayedCall(i * 700, () => this.ganar(c)));
      this.time.delayedCall(creencias.length * 700 + 300, () => this.comprobar());
    });
  }

  ganar(c) {
    this.ganadas.push(c);
    Sonido.alivio();
    this.rotulo('Creencia heredada:\n«' + CREENCIAS[c].t + '»', 30, '#e8b04a', 1100);
    this.txtCreencias.setText('Creencias de la tribu\n' + this.ganadas.map(k => '· ' + CREENCIAS[k].t).join('\n')).setVisible(true);
  }

  comprobar() {
    if (this.hechas.size < 4 || this.fase !== 'tareas') {
      if (this.fase === 'tareas') this.objetivo('Te quedan cosas por hacer: ' + ['bayas', 'lena', 'huellas', 'hielo'].filter(k => this.tareas.has(k) && !this.hechas.has(k)).map(k => ({ bayas: 'las bayas', lena: 'la leña', huellas: 'las huellas', hielo: 'el hielo' })[k]).join(', ') + (this.tareas.size < 4 ? '. Y habla con quien no hayas hablado.' : '.'));
      return;
    }
    this.fase = 'transicion';
    this.objetivo('');
    this.bloqueado = true;
    this.tweens.add({ targets: this.oscuridad, fillAlpha: 0.5, duration: 3000 });
    this.decir([
      'Se hace de noche. La tribu come, se calienta y duerme tranquila.',
      'Ninguna de esas seis creencias es verdadera. Pero todas sirven para vivir.',
      { t: T110.inicio, nota: NOTAS_110.inicio },
      { t: T110.creencias, nota: NOTAS_110.creencias },
      'Entonces, de la cueva, sale alguien con una antorcha.'
    ], () => this.salePensador());
  }

  salePensador() {
    this.pensador.setVisible(true).setAlpha(0);
    this.tweens.add({ targets: this.pensador, alpha: 1, duration: 800 });
    this.luzAntorcha.setVisible(true);
    this.tweens.add({ targets: this.luzAntorcha, alpha: 0.7, duration: 800 });
    this.caminar(this.pensador, [P(960, 330), P(1000, 420), P(1000, 560)], 90, () => {
      this.mirar(this.pensador, 'izquierda');
      this.fase = 'pensador';
      this.bloqueado = false;
      this.objetivo('Habla con el pensador, junto al fuego.');
    });
    this.porFotograma = () => { if (this.pensador.visible) this.luzAntorcha.setPosition(this.pensador.x + 22, this.pensador.y - 95); };
  }

  hablarPensador() {
    this.fase = 'experimento';
    this.objetivo('');
    this.decir([
      'Pensador: No me mires así. Vivo en la cueva porque aquí fuera nadie quiere oír lo que digo.',
      { t: T110.tarde, nota: NOTAS_110.tarde },
      T110.organismo,
      T110.normas,
      { t: T110.fuerza, nota: NOTAS_110.fuerza },
      'Pensador: Tus creencias no son fuertes porque sean verdaderas. Son fuertes porque son viejas y porque vives de ellas.',
      'Pensador: Hagamos un experimento. Elige de cuáles quieres dudar. Veremos cuánta verdad aguanta tu vida.'
    ], () => this.abrirExperimento());
  }

  // ---------- El experimento: dudar de las creencias, con dos barras: verdad y vida ----------
  abrirExperimento() {
    this.bloqueado = true;
    const D = 9200;
    const c = this.exp = this.add.container(0, 0).setScrollFactor(0).setDepth(D);
    c.add(this.add.rectangle(0, 0, 1280, 720, 0x14110f, 0.94).setOrigin(0));
    c.add(this.add.text(640, 40, 'EL EXPERIMENTO', { fontFamily: FUENTE, fontSize: '28px', fontStyle: 'bold', color: '#f3e6c8' }).setOrigin(0.5).setLetterSpacing(6));
    c.add(this.add.text(640, 80, '¿Hasta qué punto soporta la verdad ser incorporada?', { fontFamily: FUENTE, fontSize: '19px', color: '#d6c3a0' }).setOrigin(0.5));
    c.add(this.add.text(640, 108, (TACTIL ? 'Toca' : 'Haz clic o pulsa 1-6 en') + ' las creencias de las que quieras dudar.', { fontFamily: FUENTE, fontSize: '16px', color: '#a8977a' }).setOrigin(0.5));

    this.dudas = new Set();
    const claves = Object.keys(CREENCIAS);
    this.cartas = claves.map((k, i) => {
      const x = 240 + (i % 3) * 400, y = 210 + Math.floor(i / 3) * 150;
      const caja = this.add.rectangle(x, y, 360, 120, 0x2a221b).setStrokeStyle(2, 0xa8977a).setInteractive({ useHandCursor: true });
      const num = this.add.text(x - 166, y - 50, String(i + 1), { fontFamily: FUENTE, fontSize: '14px', color: '#6f6250' });
      const t = this.add.text(x, y - 10, CREENCIAS[k].t, { fontFamily: FUENTE, fontSize: '21px', fontStyle: 'bold', color: '#f3e6c8', align: 'center', wordWrap: { width: 320 } }).setOrigin(0.5);
      const marca = this.add.text(x, y + 36, '', { fontFamily: FUENTE, fontSize: '15px', fontStyle: 'bold', color: '#e8b04a' }).setOrigin(0.5);
      caja.on('pointerdown', (p, lx, ly, ev) => { ev.stopPropagation(); this.alternarDuda(k); });
      c.add([caja, num, t, marca]);
      return { k, caja, t, marca };
    });
    this.txtDuda = this.add.text(640, 470, '', { fontFamily: FUENTE, fontSize: '19px', fontStyle: 'italic', color: '#cfc0a3', align: 'center', wordWrap: { width: 1000 } }).setOrigin(0.5);
    c.add(this.txtDuda);

    // Barras
    const barra = (x, etiqueta, color) => {
      c.add(this.add.text(x, 520, etiqueta, { fontFamily: FUENTE, fontSize: '17px', fontStyle: 'bold', color: '#f3e6c8' }));
      c.add(this.add.rectangle(x, 548, 420, 18, 0x0d0b0a).setOrigin(0).setStrokeStyle(2, 0xa8977a));
      const r = this.add.rectangle(x + 2, 550, 0, 14, color).setOrigin(0);
      c.add(r);
      return r;
    };
    this.barraVerdad = barra(150, 'Verdad', 0xe8d9b0);
    this.barraVida = barra(710, 'Vida (calor, comida, la tribu)', 0xd9733f);
    this.pintarBarras();

    const boton = this.add.text(640, 640, 'Vivir así', { fontFamily: FUENTE, fontSize: '22px', fontStyle: 'bold', color: '#14110f', backgroundColor: '#e8b04a', padding: { x: 22, y: 10 } })
      .setOrigin(0.5).setInteractive({ useHandCursor: true });
    boton.on('pointerdown', (p, lx, ly, ev) => { ev.stopPropagation(); this.cerrarExperimento(); });
    c.add(boton);
    c.add(this.add.text(640, 684, TACTIL ? '' : 'E · vivir así', { fontFamily: FUENTE, fontSize: '14px', color: '#6f6250' }).setOrigin(0.5));

    this.teclasNum = claves.map((k, i) => {
      const t = this.input.keyboard.addKey(49 + i);
      t.on('down', () => { if (this.exp) this.alternarDuda(k); });
      return t;
    });
    c.setAlpha(0);
    this.tweens.add({ targets: c, alpha: 1, duration: 600 });
    this.alPulsar = () => this.cerrarExperimento();
    this.alTocar = () => {};
  }

  alternarDuda(k) {
    const carta = this.cartas.find(c => c.k === k);
    if (this.dudas.has(k)) {
      this.dudas.delete(k);
      carta.caja.setFillStyle(0x2a221b).setStrokeStyle(2, 0xa8977a);
      carta.marca.setText('');
      carta.t.setColor('#f3e6c8');
      this.txtDuda.setText('');
      Sonido.tic();
    } else {
      this.dudas.add(k);
      carta.caja.setFillStyle(0x1a1512).setStrokeStyle(3, 0xe8b04a);
      carta.marca.setText('DUDO');
      carta.t.setColor('#8a7c66');
      this.txtDuda.setText(CREENCIAS[k].duda);
      Sonido.extranar();
    }
    this.pintarBarras();
  }

  valores() {
    const verdad = this.dudas.size / 6;
    const vida = Math.max(0, 1 - [...this.dudas].reduce((s, k) => s + CREENCIAS[k].coste, 0));
    return [verdad, vida];
  }

  pintarBarras() {
    const [verdad, vida] = this.valores();
    this.tweens.add({ targets: this.barraVerdad, width: 416 * verdad, duration: 400 });
    this.tweens.add({ targets: this.barraVida, width: 416 * vida, duration: 400 });
    this.tweens.add({ targets: this.fuego, scale: 0.6 + 1.2 * vida, duration: 600 });
  }

  cerrarExperimento() {
    if (!this.exp) return;
    const [verdad, vida] = this.valores();
    this.alPulsar = null; this.alTocar = null;
    this.teclasNum.forEach(t => { t.removeAllListeners(); this.input.keyboard.removeKey(t); });
    Sonido.elegir();
    this.tweens.add({ targets: this.exp, alpha: 0, duration: 500, onComplete: () => { this.exp.destroy(); this.exp = null; } });
    this.registry.set('verdad110', Math.round(verdad * 100));
    let lineas;
    if (!this.dudas.size) lineas = [
      'No has dudado de nada. La tribu duerme tranquila, el fuego arde.',
      'Pensador: Vives muy bien. Pero no sabes nada que no supieran tus abuelos.'
    ];
    else if (vida <= 0.35) lineas = [
      'Has dudado de casi todo. Ya no sabes si el hielo aguanta, si las bayas alimentan, si eres tú quien decide.',
      'Cazador: ¡Está loco! ¡Dice que el río no es el mismo río!',
      { t: T110.locura, nota: null },
      'Pensador: Eso les pasó a los eléatas. Quisieron vivir lo contrario de lo que el cuerpo sabe.',
      { t: T110.eleatas, nota: NOTAS_110.eleatas }
    ];
    else lineas = [
      'Has dudado de algunas cosas, no de todas. El fuego sigue encendido, aunque más bajo.',
      'Recolectora: No entiendo lo que haces. Pero mientras sigas trayendo leña...',
      'Pensador: Un poco de verdad, un poco de vida. Ese es el equilibrio que nadie había intentado.',
      { t: T110.eleatas, nota: NOTAS_110.eleatas }
    ];
    this.time.delayedCall(600, () => this.decir(lineas.concat([
      { t: T110.pensador, nota: NOTAS_110.pensador },
      { t: T110.pregunta, nota: NOTAS_110.pregunta }
    ]), () => this.pregunta()));
  }

  pregunta() {
    this.elegir('Según el texto, ¿de qué depende la fuerza de un conocimiento?', Phaser.Utils.Array.Shuffle([
      { texto: 'De su antigüedad y de que vivamos según él', accion: () => this.cierre(true) },
      { texto: 'De su grado de verdad, comprobado por la lógica', accion: () => this.cierre(false) },
      { texto: 'De que lo defiendan los más sabios y prudentes de la tribu', accion: () => this.cierre(false) }
    ]));
  }

  cierre(bien) {
    this.decir([
      bien ? 'Eso es: la fuerza está en lo viejo y lo incorporado, no en lo verdadero.'
        : 'No. Nietzsche dice lo contrario: la fuerza no está en la verdad, sino en la antigüedad y en estar incorporado como condición de vida.',
      'Manuel: Fíjate en que este texto le da la vuelta a la pregunta de siempre. No pregunta «¿qué es verdad?», sino «¿cuánta verdad podemos vivir?».',
      'Manuel: Y lo deja abierto. Tú acabas de hacer el experimento.'
    ], () => this.cartelFin('¿Hasta qué punto soporta la verdad ser incorporada?', 'Esa es la pregunta, ese es el experimento.', 7));
  }
}
