// Discurso del método, II · «La habitación de la estufa»
// Ulm, invierno de 1619. El joven Descartes, soldado sin guerra, encerrado junto a una estufa.
// Un reloj autómata estropeado se arregla aplicando, una a una, las cuatro reglas del método.
// Texto: Discurso del método, parte II (traducción de los apuntes de clase).

const TD = {
  metodo: 'Todo esto fue la causa por la que pensaba que era preciso indagar otro método que, asimilando las ventajas de estos tres, estuviera exento de sus defectos.',
  leyes: 'Y como la multiplicidad de leyes frecuentemente sirve para los vicios, de tal forma que un Estado está mejor regido cuando no existen más que unas pocas leyes que son minuciosamente observadas, de la misma forma, en lugar del gran número de preceptos del cual está compuesta la lógica, estimé que tendría suficiente con los cuatro siguientes, con tal de que tomase la firme y constante resolución de no incumplir ni una sola vez su observancia.',
  primera: 'El primero consistía en no admitir cosa alguna como verdadera si no se la había conocido evidentemente como tal.',
  primera2: 'Es decir, con todo cuidado debía evitar la precipitación y la prevención, admitiendo exclusivamente en mis juicios aquello que se presentara tan clara y distintamente a mi espíritu que no tuviera motivo alguno para ponerlo en duda.',
  segunda: 'El segundo exigía que dividiese cada una de las dificultades a examinar en tantas parcelas como fuera posible y necesario para resolverlas más fácilmente.',
  tercera: 'El tercero requería conducir por orden mis reflexiones comenzando por los objetos más simples y más fácilmente cognoscibles, para ascender poco a poco, gradualmente, hasta el conocimiento de los más complejos, suponiendo inclusive un orden entre aquellos que no se preceden naturalmente los unos a los otros.',
  cuarta: 'Según el último de estos preceptos debería realizar recuentos tan completos y revisiones tan amplias que pudiese estar seguro de no omitir nada.'
};

const NOTAS_D = {
  metodo: 'Los tres son la lógica, el análisis de los geómetras y el álgebra. Descartes busca un método único que se quede con lo mejor de cada uno: la seguridad de las matemáticas, aplicada a todo el saber.',
  leyes: 'La comparación con el Estado: pocas leyes bien cumplidas valen más que muchas. Por eso le bastan cuatro reglas, con una condición: no saltárselas ni una sola vez.',
  primera: 'La regla de la evidencia. Solo es verdadero lo que se presenta de forma clara (presente al espíritu) y distinta (separado de todo lo demás), sin ningún motivo para dudar.',
  primera2: 'Los dos errores: la precipitación es juzgar antes de tiempo, sin haber visto bien; la prevención es juzgar con prejuicios: lo que dicen los maestros, la costumbre, lo que creíamos de niños.',
  segunda: 'La regla del análisis: descomponer lo complejo en partes simples. «Posible y necesario»: hasta llegar a lo simple, ni más ni menos.',
  tercera: 'La regla de la síntesis: el camino inverso, de lo simple a lo complejo, en orden. Y cuando no hay orden natural, se supone uno, como en una demostración de geometría.',
  cuarta: 'La regla de la enumeración: revisar todo el proceso para asegurarse de que no falta nada. Garantiza que el análisis y la síntesis estén completos.',
  universal: 'El método vale para todo porque la razón es una sola. Descartes lo aplicará después a la metafísica: dudará de todo para encontrar una primera verdad evidente.'
};

const SUELO_ESTUFA = [[140, 725], [300, 660], [560, 590], [820, 560], [1460, 690], [1460, 705], [1250, 860], [1220, 900], [460, 900], [330, 800], [140, 742]];
const BLOQUES_ESTUFA = [[205, 640, 100, 85], [370, 575, 50, 60], [435, 520, 120, 90], [515, 520, 305, 90], [855, 560, 135, 90], [850, 560, 350, 70], [1040, 560, 420, 300], [975, 850, 190, 50]];

// Juicios sobre por qué el reloj no funciona (regla 1)
const JUICIOS = [
  { id: 'arcon', x: 320, y: 730, marca: [255, 600], texto: 'abrir el arcón',
    hallazgo: 'En el arcón, el «Manual del gremio de relojeros de Augsburgo»: trescientas reglas. Una página está marcada.',
    juicio: 'Cuando un reloj calla, la culpa es siempre de la campana. Así lo enseñan los maestros del gremio desde hace un siglo.', tipo: 'prevencion',
    porque: 'Lo creemos porque lo dicen los maestros, no porque lo hayamos visto. Eso es prevención: un prejuicio heredado.' },
  { id: 'ventana', x: 450, y: 665, marca: [410, 300], texto: 'mirar por la ventana',
    hallazgo: 'Nieva sobre Ulm. Una vecina grita desde la calle que en invierno todos los relojes se paran.',
    juicio: 'En invierno los relojes se paran por el frío. Lo sabe todo el mundo en Ulm, siempre ha sido así.', tipo: 'prevencion',
    porque: 'Es costumbre, no evidencia: «siempre ha sido así». Además, este reloj está al lado de la estufa. Prevención.' },
  { id: 'estufa', x: 690, y: 650, marca: [690, 330], texto: 'mirar junto a la estufa',
    hallazgo: 'Junto a la estufa, la nota que dejó el segundo relojero. Estuvo aquí un minuto, con prisa por cenar.',
    juicio: 'Le eché un vistazo al pasar: le falta aceite. Seguro.', tipo: 'precipitacion',
    porque: 'Un vistazo al pasar no basta: juzgó antes de examinarlo. Eso es precipitación.' },
  { id: 'cama', x: 1010, y: 820, marca: [1230, 560], texto: 'mirar la cama',
    hallazgo: 'En la almohada, un papel garabateado por el propio Descartes, de madrugada.',
    juicio: 'Lo he soñado esta noche: es el muelle. Lo sé. Mañana lo compruebo... o no hace falta.', tipo: 'precipitacion',
    porque: 'Una corazonada medio dormido, sin examinar nada: precipitación. Puede que acierte, pero no lo sabe.' },
  { id: 'reloj', x: 980, y: 670, marca: [1040, 345], texto: 'examinar el reloj',
    hallazgo: 'Miras el reloj tú mismo, despacio, sin prisa y sin que nadie te diga qué tienes que ver.',
    juicio: 'Las agujas no se mueven. La campana no suena. Lo veo ahora mismo, con claridad.', tipo: 'evidente',
    porque: 'Esto sí: lo tienes delante, claro y distinto, sin motivo para dudar. Es lo único que se puede admitir.' }
];

const TIPOS_JUICIO = {
  evidente: 'Lo admito: es evidente',
  precipitacion: 'Lo rechazo: es precipitación',
  prevencion: 'Lo rechazo: es prevención'
};

// Piezas del reloj (coordenadas del dibujo despiezado, en la vista de 1659 px de ancho)
const PIEZAS = {
  caja:       { n: 'La caja',        g: 'soporte', ex: [1265, 805], ar: [640, 300, 0.38], d: 1 },
  muelle:     { n: 'El muelle real', g: 'mueve',   ex: [1250, 1450], ar: [612, 330, 0.17], d: 2 },
  ruedas:     { n: 'Las ruedas',     g: 'mueve',   ex: [885, 1050], ar: [608, 300, 0.21], d: 3 },
  pendulo:    { n: 'El péndulo',     g: 'mueve',   ex: [1000, 1450], ar: [604, 345, 0.2], d: 4 },
  esfera:     { n: 'La esfera',      g: 'marca',   ex: [460, 1255], ar: [598, 285, 0.2], d: 5 },
  aguja_hora: { n: 'La aguja corta', g: 'marca',   ex: [235, 1607], ar: [596, 283, 0.17], d: 7 },
  aguja_min:  { n: 'La aguja larga', g: 'marca',   ex: [175, 1315], ar: [596, 283, 0.2], d: 7 },
  campana:    { n: 'La campana',     g: 'suena',   ex: [887, 585], ar: [668, 108, 0.3], d: 6 },
  martillo:   { n: 'El martillo',    g: 'suena',   ex: [700, 697], ar: [620, 122, 0.27], d: 6 },
  bailarina:  { n: 'La bailarina',   g: 'suena',   ex: [790, 1532], ar: [568, 113, 0.34], d: 8 }
};
const GRUPOS_RELOJ = { mueve: 'Lo que lo mueve', marca: 'Lo que marca la hora', suena: 'Lo que suena', soporte: 'Lo que lo sostiene' };
const ESTADO_PIEZA = {
  caja: 'La caja: madera sana, sin grietas. Está bien.',
  muelle: 'El muelle real: el gancho se ha salido de su sitio. ¡Por eso el reloj no tiene fuerza!',
  ruedas: 'Las ruedas: todos los dientes enteros, los ejes rectos. Están bien.',
  pendulo: 'El péndulo: recto, la lenteja bien sujeta. Está bien.',
  esfera: 'La esfera: limpia, con sus doce números. Está bien.',
  aguja_hora: 'La aguja corta: entera. Está bien.',
  aguja_min: 'La aguja larga: entera. Está bien.',
  campana: 'La campana: suena limpia si la golpeas con el dedo. Está bien.',
  martillo: 'El martillo: su resorte está aplastado. ¡Por eso no llega a golpear la campana!'
};
const AVERIAS = ['muelle', 'martillo'];
// Orden de montaje: dentro de un mismo paso no hay orden natural
const PASOS_MONTAJE = [['caja'], ['muelle'], ['ruedas'], ['pendulo'], ['esfera', 'campana'], ['aguja_hora', 'aguja_min', 'martillo']];
const PORQUE_NO = {
  caja: 'La caja ya está.',
  muelle: 'El muelle necesita la caja, donde se engancha.',
  ruedas: 'Las ruedas no se mueven solas: primero, el muelle que las empuja.',
  pendulo: 'El péndulo regula las ruedas: primero tienen que estar las ruedas.',
  esfera: 'La esfera tapa el mecanismo: si la pones ahora, ya no podrás meter lo de dentro.',
  campana: 'La campana va arriba, pero sin motor no sonará nunca. Primero, lo que mueve el reloj.',
  aguja_hora: 'Las agujas van clavadas en la esfera: primero, la esfera.',
  aguja_min: 'Las agujas van clavadas en la esfera: primero, la esfera.',
  martillo: 'El martillo golpea la campana: sin campana, ¿qué va a golpear?'
};
const INVENTARIO = ['caja', 'muelle', 'ruedas', 'pendulo', 'esfera', 'aguja_hora', 'aguja_min', 'campana', 'martillo', 'bailarina'];

// Dónde buscar la pieza que falta (regla 4)
const ESCONDITES = [
  { id: 'cama', x: 1010, y: 820, texto: 'mirar debajo de la cama', nada: 'Debajo de la cama, polvo y una bota vieja. Nada más.' },
  { id: 'arcon', x: 320, y: 730, texto: 'revisar el arcón', nada: 'En el arcón, el manual del gremio y unas camisas. Ninguna pieza.' },
  { id: 'alfombra', x: 650, y: 770, texto: 'levantar la alfombra', nada: 'Bajo la alfombra, solo el suelo de tablas.' },
  { id: 'lena', x: 490, y: 650, texto: 'revisar la leña', hallada: true }
];

class EstufaScene extends EscenaBase {
  constructor() { super('estufa'); }
  init() {
    this.yendo = false; this.bloqueado = false; this.fase = 'intro';
    this.juicios = new Set(); this.examinadas = new Set(); this.montadas = new Set(); this.buscados = new Set();
    this.paso = 0;
  }

  create() {
    RETRATOS.Descartes = 'descartes_joven';
    this.montar({ fondo: 'estufa', suelo: SUELO_ESTUFA, bloques: BLOQUES_ESTUFA, yo: [640, 800, 'arriba'], noche: 0.28, escala: 1.3 });
    this.fuego = this.luz(735, 412, 0.9, 0.75);
    this.tweens.add({ targets: this.fuego, alpha: 0.5, scale: 0.85, duration: 220, yoyo: true, repeat: -1, repeatDelay: 140 });
    [[900, 262, 0.32], [1145, 238, 0.32], [1147, 410, 0.32], [1296, 318, 0.32], [1318, 350, 0.25], [397, 588, 0.38]].forEach(([x, y, e]) => this.luz(x, y, e, 0.65));
    this.descartes = this.npc('descartes_joven', ...P(900, 700), 'arriba');

    this.marcas = {};
    this.puntos = [
      { quien: this.descartes, r: 230, texto: 'hablar con Descartes', activo: () => ['hablar', 'ordenar', 'mesa', 'mesa2', 'mesa3'].includes(this.fase), accion: () => this.hablarDescartes() },
      ...JUICIOS.map(j => ({ x: j.x, y: j.y, r: 200, texto: j.texto, activo: () => this.fase === 'juicios' && !this.juicios.has(j.id), accion: () => this.recogerJuicio(j) })),
      ...ESCONDITES.map(e => ({ x: e.x, y: e.y, r: 200, texto: e.texto, activo: () => this.fase === 'buscar' && !this.buscados.has(e.id), accion: () => this.buscar(e) }))
    ];

    // En la mesa: se toca la pieza que haya bajo el dedo (o la más cercana)
    this.input.on('pointerdown', p => this.clicMesa(p));
    this.input.keyboard.on('keydown', e => {
      if (!this.mesa || this.hablando || this.eligiendo) return;
      if (!['e', 'E', ' ', 'Enter'].includes(e.key)) return;
      if (this.modoMesa === 'examinar') { const n = Object.keys(this.imgs).find(n => !this.examinadas.has(n)); if (n) this.tocarPieza(n); }
      if (this.modoMesa === 'poner') this.tocarPieza('bailarina');
      if (this.modoMesa === 'lista' && this.lista) { const t = this.lista.list.find(t => t.clave && !this.revisadas.has(t.clave)); if (t) this.revisar(t.clave, t); }
    });

    Sonido.iniciar();
    Sonido.callar(0.3);
    Sonido.ambiente('fuego', 0.32, 3);
    Sonido.ambiente('viento', 0.1, 3);
    this.time.delayedCall(900, () => this.intro());
  }

  marca(id, x, y) {
    const t = this.add.text(x * K, y * K, '?', { fontFamily: FUENTE, fontSize: '64px', fontStyle: 'bold', color: '#e8b04a' }).setOrigin(0.5).setDepth(6100);
    this.tweens.add({ targets: t, y: t.y - 14, alpha: 0.55, duration: 700, yoyo: true, repeat: -1 });
    this.marcas[id] = t;
  }
  quitarMarca(id) {
    const t = this.marcas[id]; if (!t) return;
    delete this.marcas[id];
    this.tweens.add({ targets: t, alpha: 0, scale: 0.3, duration: 350, onComplete: () => t.destroy() });
  }

  intro() {
    this.mirarA(this.descartes, this.yo);
    this.decir([
      'Ulm, Alemania. Invierno de 1619.',
      'La guerra se ha detenido por el frío. Un joven soldado francés pasa los días solo, encerrado en una habitación caldeada por una estufa.',
      'Descartes: ¡Ah, una visita! Pasa, pasa, que aquí dentro se está bien. Llevo semanas sin hablar con nadie. Solo pienso.',
      'Descartes: En el colegio me enseñaron mucho. Lógica, geometría, álgebra. Las tres tienen algo bueno... y las tres tienen defectos.',
      { t: 'Descartes: ' + TD.metodo, nota: NOTAS_D.metodo },
      'Descartes: Y mira, para empezar, ese reloj de la mesa. Era mi orgullo: da las horas y una bailarina gira al compás de la campana.',
      'Descartes: Se paró hace un mes. Han venido tres relojeros, cada uno con su manual de cien reglas. Y lo han dejado peor.',
      { t: 'Descartes: ' + TD.leyes, nota: NOTAS_D.leyes },
      'Descartes: Cuatro reglas. Ni una más. Vamos a arreglar el reloj con ellas. ¿Me ayudas?'
    ], () => this.reglaUno());
  }

  reglaUno() {
    this.rotulo('Primera regla · Evidencia', 40, '#e8b04a', 1400);
    this.decir([
      { t: 'Descartes: ' + TD.primera, nota: NOTAS_D.primera },
      { t: 'Descartes: ' + TD.primera2, nota: NOTAS_D.primera2 },
      'Descartes: Por la habitación hay opiniones sobre lo que le pasa al reloj. Recógelas todas. Luego decidimos cuáles admitimos.'
    ], () => {
      this.fase = 'juicios';
      JUICIOS.forEach(j => this.marca(j.id, ...j.marca));
      this.objetivo('Recoge las cinco opiniones sobre el reloj (0/5).');
    });
  }

  recogerJuicio(j) {
    this.juicios.add(j.id);
    this.quitarMarca(j.id);
    Sonido.venda();
    this.decir([j.hallazgo, '«' + j.juicio + '»'], () => {
      if (this.juicios.size < JUICIOS.length) { this.objetivo('Recoge las cinco opiniones sobre el reloj (' + this.juicios.size + '/5).'); return; }
      this.fase = 'ordenar';
      this.objetivo('Lleva las opiniones a Descartes.');
    });
  }

  hablarDescartes() {
    if (this.fase === 'ordenar') { this.fase = 'juzgando'; this.objetivo(''); this.cola_juicios = JUICIOS.slice(); this.juzgar(); return; }
    if (this.fase === 'mesa') return this.abrirMesa('analisis');
    if (this.fase === 'mesa2') return this.abrirMesa('enumerar');
    if (this.fase === 'mesa3') return this.abrirMesa('final');
    this.decir(['Descartes: Sin prisa y sin prejuicios. Es lo único que te pido.']);
  }

  // Regla 1: separar lo evidente de la precipitación y la prevención
  juzgar() {
    const j = this.cola_juicios[0];
    if (!j) {
      this.decir([
        'Descartes: Solo nos queda una cosa: el reloj no anda y no suena. Eso es todo lo que sabemos de verdad.',
        'Descartes: No es mucho. Pero es firme. Y sobre algo firme se puede construir.',
        'Descartes: Ahora, a la mesa. El reloj entero es un problema demasiado grande para pensarlo de golpe.'
      ], () => { this.fase = 'mesa'; this.objetivo('Habla con Descartes para trabajar en la mesa.'); });
      return;
    }
    this.elegir('«' + j.juicio + '»', Object.entries(TIPOS_JUICIO).map(([tipo, texto]) => ({
      texto,
      accion: () => {
        if (tipo === j.tipo) {
          Sonido.alivio();
          this.cola_juicios.shift();
          this.decir([j.porque], () => this.juzgar());
        } else {
          Sonido.extranar();
          this.decir([tipo === 'evidente'
            ? 'Descartes: ¿Evidente? ¿Lo has visto tú, con claridad, sin ningún motivo para dudar? Piénsalo otra vez.'
            : 'Descartes: Hay que rechazarlo, sí... pero fíjate bien en por qué. ¿Prisa o prejuicio?'], () => this.juzgar());
        }
      }
    })));
  }

  // ---------- La mesa de trabajo ----------
  abrirMesa(modo) {
    this.bloqueado = true;
    this.objetivo('');
    this.pararYo();
    const D = 8700;
    const m = this.mesa = this.add.container(0, 0).setScrollFactor(0).setDepth(D);
    const fondo = this.add.rectangle(0, 0, 1280, 720, 0x0d0b0a, 0.75).setOrigin(0);
    const tabla = this.add.rectangle(640, 360, 1240, 680, 0x3a2a1e, 1).setStrokeStyle(3, 0x7a5a3a);
    const vetas = this.add.graphics();
    vetas.lineStyle(2, 0x4a3626, 0.6);
    for (let y = 60; y < 700; y += 34) { vetas.beginPath(); vetas.moveTo(30, y); for (let x = 30; x <= 1250; x += 60) vetas.lineTo(x, y + Math.sin(x / 90 + y) * 4); vetas.strokePath(); }
    m.add([fondo, tabla, vetas]);
    this.capaPiezas = this.add.container(0, 0);
    this.capaEtiquetas = this.add.container(0, 0);
    m.add([this.capaPiezas, this.capaEtiquetas]);
    this.imgs = {};
    this.marcasMesa = [];
    const presentes = INVENTARIO.filter(n => n !== 'bailarina' || this.bailarinaHallada);
    presentes.forEach(n => {
      const im = this.add.image(0, 0, 'pz_' + n);
      im.clave = n;
      this.imgs[n] = im;
      this.capaPiezas.add(im);
    });
    this.colocarMontado(presentes, false);
    m.setAlpha(0);
    this.tweens.add({ targets: m, alpha: 1, duration: 400 });
    this.modoMesa = null;
    if (modo === 'analisis') this.analisis();
    if (modo === 'enumerar') this.enumerar();
    if (modo === 'final') this.colocarBailarina();
  }

  cerrarMesa(alFinal) {
    this.tweens.add({ targets: this.mesa, alpha: 0, duration: 400, onComplete: () => {
      this.mesa.destroy(); this.mesa = null; this.imgs = {};
      this.bloqueado = false;
      if (alFinal) alFinal();
    } });
  }

  // Posición en el dibujo despiezado → pantalla
  posDespiece(n) {
    const [x, y] = PIEZAS[n].ex;
    return [(x - 825) * 0.36 + 640, (y - 995) * 0.36 + 318];
  }
  colocarMontado(lista, animar) {
    lista.forEach(n => {
      const im = this.imgs[n], [x, y, s] = PIEZAS[n].ar;
      const giro = n === 'aguja_hora' ? -0.5 : n === 'aguja_min' ? 0.6 : 0;
      im.setDepth(PIEZAS[n].d);
      if (animar) this.tweens.add({ targets: im, x, y, scale: s, rotation: giro, duration: 500, ease: 'Cubic.easeInOut' });
      else im.setPosition(x, y).setScale(s).setRotation(giro);
    });
    this.capaPiezas.sort('depth');
  }
  colocarDespiece(lista, animar, cb) {
    lista.forEach((n, i) => {
      const im = this.imgs[n], [x, y] = this.posDespiece(n);
      const s = 0.36 / 1.056;
      if (animar) this.tweens.add({ targets: im, x, y, scale: s, rotation: 0, duration: 700, delay: i * 90, ease: 'Back.easeOut', onComplete: i === lista.length - 1 ? cb : null });
      else im.setPosition(x, y).setScale(s).setRotation(0);
    });
  }
  etiqueta(x, y, texto, color = '#f3e6c8', tam = 20) {
    const t = this.add.text(x, y, texto, { fontFamily: FUENTE, fontSize: (TACTIL ? tam + 4 : tam) + 'px', fontStyle: 'bold', color, backgroundColor: '#14110fcc', padding: { x: 8, y: 4 } }).setOrigin(0.5);
    this.capaEtiquetas.add(t);
    return t;
  }
  tituloMesa(texto) {
    if (this.txtMesa) this.txtMesa.destroy();
    this.txtMesa = this.add.text(640, 34, texto, { fontFamily: FUENTE, fontSize: TACTIL ? '26px' : '21px', color: '#f3e6c8', backgroundColor: '#14110fdd', padding: { x: 14, y: 8 }, align: 'center', wordWrap: { width: 1100 } }).setOrigin(0.5, 0);
    this.mesa.add(this.txtMesa);
  }

  // Regla 2: dividir
  analisis() {
    this.modoMesa = 'esperar';
    this.rotulo('Segunda regla · Análisis', 40, '#e8b04a', 1400);
    this.decir([
      'Descartes: Ahí lo tienes, entero. Así no hay quien lo entienda: es un montón de cosas a la vez.',
      { t: 'Descartes: ' + TD.segunda, nota: NOTAS_D.segunda }
    ], () => this.elegir('¿Cómo dividimos el problema del reloj?', Phaser.Utils.Array.Shuffle([
      { texto: 'Por lo que hace cada parte: lo que lo mueve, lo que marca la hora y lo que suena', accion: () => this.dividir() },
      { texto: 'Mitad de arriba y mitad de abajo', accion: () => this.decir(['Descartes: Eso es cortar, no dividir. Así una rueda acabaría en dos montones. Hay que separar dificultades.'], () => this.analisis2()) },
      { texto: 'No dividirlo: mirarlo entero hasta entenderlo', accion: () => this.decir(['Descartes: Eso hicieron los relojeros. Mirarlo entero es no verlo. Hay que dividir.'], () => this.analisis2()) }
    ])));
  }
  analisis2() {
    this.elegir('¿Cómo dividimos el problema del reloj?', Phaser.Utils.Array.Shuffle([
      { texto: 'Por lo que hace cada parte: lo que lo mueve, lo que marca la hora y lo que suena', accion: () => this.dividir() },
      { texto: 'Mitad de arriba y mitad de abajo', accion: () => this.analisis2() },
      { texto: 'No dividirlo: mirarlo entero hasta entenderlo', accion: () => this.analisis2() }
    ]));
  }
  dividir() {
    Sonido.barrido();
    const lista = Object.keys(this.imgs);
    this.colocarDespiece(lista, true, () => {
      [['mueve', 1110, 470], ['marca', 230, 400], ['suena', 560, 120], ['soporte', 1060, 80]].forEach(([g, x, y]) => this.etiqueta(x, y, GRUPOS_RELOJ[g], '#e8b04a', 18));
      this.modoMesa = 'examinar';
      this.marcarPendientes();
      this.tituloMesa('Ahora cada parte es simple. Toca cada pieza para examinarla (0/9).');
    });
  }
  clicMesa(p) {
    if (!this.mesa || this.hablando || this.eligiendo) return;
    const x = p.x, y = p.y;
    if (this.modoMesa === 'lista' && this.lista) {
      // Toda la fila cuenta, no solo las letras
      const fila = this.lista.list.find(t => t.clave && y > t.y - 6 && y < t.y + t.height + 6 && x > 740 && x < 1210);
      if (fila) this.revisar(fila.clave, fila);
      return;
    }
    if (!['examinar', 'montar', 'poner'].includes(this.modoMesa)) return;
    let mejor = null, area = Infinity;
    Object.values(this.imgs).forEach(im => {
      const b = im.getBounds();
      if (!Phaser.Geom.Rectangle.Contains(b, x, y)) return;
      // Solo cuenta si bajo el dedo hay pieza de verdad (no el hueco transparente)
      const c = Math.cos(-im.rotation), sn = Math.sin(-im.rotation), dx = x - im.x, dy = y - im.y;
      const lx = (dx * c - dy * sn) / im.scaleX + im.width / 2, ly = (dx * sn + dy * c) / im.scaleY + im.height / 2;
      const a = this.textures.getPixelAlpha(Math.floor(lx), Math.floor(ly), im.texture.key);
      const peso = (a > 40 ? 0 : 1e9) + b.width * b.height;
      if (peso < area) { mejor = im; area = peso; }
    });
    if (!mejor) {
      let d = 110;
      Object.values(this.imgs).forEach(im => { const dd = Phaser.Math.Distance.Between(x, y, im.x, im.y); if (dd < d) { d = dd; mejor = im; } });
    }
    if (mejor) this.tocarPieza(mejor.clave);
  }
  marcarPendientes() {
    (this.marcasMesa || []).forEach(m => m.destroy());
    this.marcasMesa = [];
    Object.keys(this.imgs).forEach(n => {
      if (this.examinadas.has(n)) return;
      const im = this.imgs[n];
      const m = this.add.circle(im.x, im.y, 16, 0xe8b04a, 0.85).setStrokeStyle(3, 0x14110f);
      const q = this.add.text(im.x, im.y, '?', { fontFamily: FUENTE, fontSize: '22px', fontStyle: 'bold', color: '#14110f' }).setOrigin(0.5);
      this.tweens.add({ targets: [m, q], scale: 1.25, duration: 600, yoyo: true, repeat: -1 });
      this.capaEtiquetas.add([m, q]);
      this.marcasMesa.push(m, q);
    });
  }
  tocarPieza(n) {
    if (this.hablando || this.eligiendo) return;
    if (this.modoMesa === 'examinar') return this.examinar(n);
    if (this.modoMesa === 'montar') return this.montar_(n);
    if (this.modoMesa === 'poner') return this.ponerBailarina(n);
  }
  examinar(n) {
    const im = this.imgs[n];
    this.tweens.add({ targets: im, scale: im.scale * 1.08, duration: 120, yoyo: true });
    Sonido.tic();
    const nueva = !this.examinadas.has(n);
    this.examinadas.add(n);
    this.marcarPendientes();
    if (nueva) {
      const [x, y] = this.posDespiece(n);
      const averia = AVERIAS.includes(n);
      this.etiqueta(x, y + im.displayHeight / 2 + 4, averia ? '✗ ' + PIEZAS[n].n : '✓', averia ? '#e07a5f' : '#8fb87a', 16);
    }
    this.decir([ESTADO_PIEZA[n] + (AVERIAS.includes(n) ? ' Lo arreglas: ahora sí.' : '')], () => {
      if (AVERIAS.includes(n) && nueva) Sonido.alivio();
      this.marcarPendientes();
      this.tituloMesa('Ahora cada parte es simple. Toca cada pieza para examinarla (' + this.examinadas.size + '/9).');
      if (this.examinadas.size === 9) this.trasAnalisis();
    });
  }
  trasAnalisis() {
    this.modoMesa = 'esperar';
    this.decir([
      'Descartes: ¡Dos averías! El gancho del muelle y el resorte del martillo. Por separado, cada una era facilísima de ver.',
      'Descartes: Una pregunta: ¿seguimos dividiendo? Podríamos desmontar cada rueda, diente a diente...'
    ], () => this.elegir('¿Seguimos dividiendo?', Phaser.Utils.Array.Shuffle([
      { texto: 'No. Cada parte ya es simple: dividir más no es necesario', accion: () => this.sintesis() },
      { texto: 'Sí: cuanto más pequeñas sean las partes, mejor', accion: () => this.decir(['Descartes: «Tantas como fuera posible y necesario». Un diente suelto no nos dice nada nuevo. Ya hemos llegado a lo simple.'], () => this.sintesis()) }
    ])));
  }

  // Regla 3: montar en orden
  sintesis() {
    this.marcasMesa = [];
    this.capaEtiquetas.removeAll(true);
    this.rotulo('Tercera regla · Síntesis', 40, '#e8b04a', 1400);
    this.decir([
      { t: 'Descartes: ' + TD.tercera, nota: NOTAS_D.tercera },
      'Descartes: Montémoslo. Empieza por lo más simple, aquello que no necesita de ninguna otra pieza.'
    ], () => {
      this.modoMesa = 'montar';
      this.paso = 0;
      this.tituloMesa('Monta el reloj en orden: toca la pieza que va ahora.');
    });
  }
  montar_(n) {
    if (this.montadas.has(n)) return;
    const paso = PASOS_MONTAJE[this.paso];
    const im = this.imgs[n];
    if (!paso.includes(n)) {
      Sonido.golpe();
      this.tweens.add({ targets: im, x: im.x + 10, duration: 50, yoyo: true, repeat: 3 });
      this.decir(['Descartes: Todavía no. ' + PORQUE_NO[n]]);
      return;
    }
    this.montadas.add(n);
    Sonido.tic(); Sonido.paso(true);
    this.colocarMontado([n], true);
    const resto = paso.filter(p => !this.montadas.has(p));
    const avisar = paso.length > 1 && resto.length === paso.length - 1 && !this.avisoOrden;
    if (avisar) {
      this.avisoOrden = true;
      this.time.delayedCall(550, () => this.decir([
        'Descartes: ¿Esa antes que ' + (paso.length === 2 ? 'la otra' : 'las otras') + '? Bien. Aquí no hay un orden natural: ninguna depende de la otra.',
        'Descartes: Por eso hay que suponer uno. Lo importante es tener un orden y seguirlo.'
      ]));
    }
    if (resto.length) return;
    this.paso++;
    if (this.paso < PASOS_MONTAJE.length) return;
    this.modoMesa = 'esperar';
    this.time.delayedCall(700, () => this.darCuerda());
  }
  darCuerda() {
    this.tituloMesa('');
    this.txtMesa.setVisible(false);
    this.decir(['Descartes: Montado. Le doy cuerda...'], () => {
      let n = 0;
      const ev = this.time.addEvent({ delay: 500, repeat: 9, callback: () => {
        n++;
        Sonido.tic();
        this.imgs.aguja_min.rotation += 0.35;
        this.imgs.aguja_hora.rotation += 0.03;
        this.imgs.pendulo.rotation = (n % 2 ? 0.12 : -0.12);
        if (n === 10) {
          Sonido.golpe();
          this.cameras.main.shake(180, 0.004);
          this.imgs.pendulo.rotation = 0;
          this.decir([
            '¡Clac! Al llegar la hora, el martillo se levanta... y se queda trabado. La campana no suena.',
            'Descartes: ¿Cómo puede ser? Hemos examinado cada pieza. Las hemos montado en orden.',
            { t: 'Descartes: ' + TD.cuarta, nota: NOTAS_D.cuarta },
            'Descartes: Nos falta revisarlo todo. Hagamos el recuento completo, con el plano del relojero.'
          ], () => this.enumerar());
        }
      } });
    });
  }

  // Regla 4: recuento completo
  enumerar() {
    this.rotulo('Cuarta regla · Enumeración', 40, '#e8b04a', 1400);
    this.modoMesa = 'lista';
    const D = 8800;
    this.lista = this.add.container(0, 0).setScrollFactor(0).setDepth(D);
    const alto = TACTIL ? 52 : 44;
    const caja = this.add.rectangle(975, 80, 470, 70 + INVENTARIO.length * alto, 0xe9dcc0, 1).setOrigin(0.5, 0).setStrokeStyle(3, 0x7a5a3a);
    const tit = this.add.text(975, 98, 'Plano del relojero: piezas', { fontFamily: FUENTE, fontSize: TACTIL ? '24px' : '20px', fontStyle: 'bold', color: '#3a2a1e' }).setOrigin(0.5, 0);
    this.lista.add([caja, tit]);
    this.revisadas = new Set();
    INVENTARIO.forEach((n, i) => {
      const y = 145 + i * alto;
      const t = this.add.text(770, y, '☐  ' + PIEZAS[n].n, { fontFamily: FUENTE, fontSize: TACTIL ? '26px' : '21px', color: '#3a2a1e' });
      t.clave = n;
      this.lista.add(t);
    });
    this.tituloMesa('Repasa el plano pieza a pieza: toca cada línea para comprobar que está en el reloj.');
    this.txtMesa.setVisible(true).setX(330).setWordWrapWidth(560).setOrigin(0.5, 0);
  }
  revisar(n, t) {
    if (this.hablando || this.revisadas.has(n)) return;
    this.revisadas.add(n);
    const esta = !!this.imgs[n];
    Sonido.tic();
    t.setText((esta ? '☑  ' : '☒  ') + PIEZAS[n].n).setColor(esta ? '#2f5a2a' : '#a03a2a');
    if (esta) this.tweens.add({ targets: this.imgs[n], alpha: 0.4, duration: 150, yoyo: true });
    if (!esta) {
      Sonido.extranar();
      this.decir([
        'En el plano, en lo alto del reloj, hay una figurita sobre una rueda dentada: la bailarina. En la mesa no está.',
        'Descartes: ¡La bailarina! Su rueda es la que suelta el martillo. Sin ella, se traba. Ni siquiera la teníamos en la lista de lo que había que examinar.'
      ], () => this.trasRevisar());
      return;
    }
    this.trasRevisar();
  }
  trasRevisar() {
    if (this.revisadas.size < INVENTARIO.length) return;
    this.decir(['Descartes: Todo lo demás está. Solo falta ella. Tiene que estar en algún sitio de esta habitación. Búscala tú, yo vigilo la estufa.'], () => {
      this.lista.destroy();
      this.cerrarMesa(() => {
        this.fase = 'buscar';
        this.objetivo('Busca la bailarina por la habitación.');
      });
    });
  }
  buscar(e) {
    this.buscados.add(e.id);
    Sonido.venda();
    if (!e.hallada) {
      const quedan = ESCONDITES.filter(x => !this.buscados.has(x.id)).length;
      this.decir([e.nada], () => this.objetivo('Busca la bailarina por la habitación. Revisa todos los rincones.' + (quedan === 1 ? ' Queda uno.' : '')));
      return;
    }
    this.bailarinaHallada = true;
    Sonido.alivio();
    this.decir([
      'Entre los troncos, a un palmo de la boca de la estufa, algo brilla. ¡La bailarina! Un poco más y acaba en el fuego.',
      'Algún relojero la dejó aquí, con las prisas.'
    ], () => { this.fase = 'mesa3'; this.objetivo('Lleva la bailarina a Descartes.'); });
  }
  colocarBailarina() {
    const b = this.imgs.bailarina;
    b.setPosition(1000, 560).setScale(0.5);
    this.modoMesa = 'poner';
    this.tituloMesa('Toca la bailarina para ponerla en su sitio.');
  }
  ponerBailarina(n) {
    if (n !== 'bailarina') return;
    this.modoMesa = 'esperar';
    this.colocarMontado(['bailarina'], true);
    this.txtMesa.setVisible(false);
    this.time.delayedCall(800, () => this.decir(['Descartes: Ahora sí. Cuerda...'], () => {
      let n = 0;
      this.time.addEvent({ delay: 450, repeat: 5, callback: () => {
        n++; Sonido.tic();
        this.imgs.aguja_min.rotation += 0.35;
        this.imgs.pendulo.rotation = n % 2 ? 0.12 : -0.12;
        if (n === 6) this.suena();
      } });
    }));
  }
  suena() {
    this.imgs.pendulo.rotation = 0;
    [0, 1.4, 2.8].forEach(c => Sonido.campana(392, 0.16, c));
    this.tweens.add({ targets: this.imgs.martillo, rotation: -0.25, duration: 120, yoyo: true, repeat: 2, repeatDelay: 1160 });
    this.tweens.add({ targets: this.imgs.campana, x: '+=3', duration: 40, yoyo: true, repeat: 20 });
    this.tweens.add({ targets: this.imgs.bailarina, scaleX: -this.imgs.bailarina.scaleX, duration: 350, yoyo: true, repeat: 5, ease: 'Sine.easeInOut' });
    this.time.delayedCall(4600, () => this.cerrarMesa(() => this.final()));
  }

  final() {
    this.fase = 'fin';
    this.objetivo('');
    this.decir([
      'Descartes: ¡Suena! Y gira, ¡mírala!',
      'Descartes: Evidencia, análisis, síntesis, enumeración. Cuatro reglas, y ni una sola vez nos las hemos saltado.',
      { t: 'Descartes: Y si sirven para un reloj, ¿por qué no para todo lo demás? La razón es una sola. El método también.', nota: NOTAS_D.universal },
      'Descartes: Algún día aplicaré la primera regla hasta el final. A todo lo que creo saber. Aunque me quede sin nada... hasta encontrar algo de lo que no se pueda dudar.',
      'Descartes: Pero eso será otro invierno. Esta noche me voy a dormir. Tengo la sensación de que voy a tener sueños muy raros.'
    ], () => this.elegir('¿Qué regla os hizo encontrar la bailarina?', Phaser.Utils.Array.Shuffle([
      { texto: 'La enumeración', accion: () => this.cierre(true) },
      { texto: 'El análisis', accion: () => this.cierre(false) },
      { texto: 'La evidencia', accion: () => this.cierre(false) }
    ])));
  }
  cierre(bien) {
    this.decir([
      bien ? 'Eso es. El recuento completo descubrió lo que el análisis no había visto: que faltaba una pieza.'
        : 'No exactamente. Fue la enumeración: al repasar todo el plano, apareció la pieza que nadie había contado.',
      'Manuel: Fíjate en que la primera regla os dejó casi sin nada: solo «el reloj no funciona». Pero era algo firme.',
      'Manuel: Esa es la idea de Descartes: empezar por algo indudable y construir desde ahí, paso a paso. Como en geometría.'
    ], () => this.cartelFin('Cuatro reglas, sin saltarse ninguna.', 'Evidencia, análisis, síntesis y enumeración.', 8));
  }
}
