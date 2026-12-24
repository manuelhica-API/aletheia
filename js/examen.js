// El examen de la PAU (capítulo 5).
// Disertación + comentario de texto (tres cuestiones) del autor que elija el jugador.
// La primera opción de cada pregunta es la correcta; se barajan al mostrarlas.
// Lo trabajado durante el juego da «segundas oportunidades»: si el atributo de una parte
// llega a 4, el primer fallo de esa parte se puede corregir.

const EXAMEN_DISERTACION = {
  pregunta: '¿Debemos dejar que la inteligencia artificial piense por nosotros?',
  pasos: [
    { p: 'Introducción. ¿Cómo empiezas?', puntos: 0.5, o: [
      'Defino qué es pensar y planteo el problema: ¿ayuda o sustituto?',
      'Explico con mucho detalle cómo funciona por dentro un modelo de IA.',
      'Empiezo con «Desde el principio de los tiempos, el hombre...».'
    ] },
    { p: 'Tesis. ¿Qué defiendes?', puntos: 0.5, o: [
      'Puede ayudarnos a pensar, pero no puede pensar en nuestro lugar.',
      'La inteligencia artificial es mala y habría que prohibirla.',
      'Si la respuesta es correcta, da igual quién la haya pensado.'
    ] },
    { p: 'Argumento. ¿Con qué razón la sostienes?', puntos: 0.5, o: [
      'Pensar es juzgar desde mi vida: si otro juzga por mí, no es mío.',
      'Lo dice muchísima gente en las redes sociales, así que será verdad.',
      'Las máquinas a veces se equivocan con los datos.'
    ] },
    { p: 'Objeción y respuesta. ¿Qué contraargumento incluyes?', puntos: 0.5, o: [
      '«Sabe más que yo». Pero tener datos no es comprender.',
      'Ninguno: mi tesis es tan clara que no admite objeciones.',
      '«Habrá quien no esté de acuerdo», y paso a la conclusión.'
    ] },
    { p: 'Conclusión. ¿Cómo terminas?', puntos: 0.5, o: [
      'Retomo la tesis y abro una pregunta: cómo usarla sin dejar de pensar.',
      'Añado al final un argumento nuevo, el mejor, que no había salido antes.',
      'Escribo «Y así concluyo mi disertación» y ya.'
    ] }
  ]
};

const EXAMEN_AUTORES = [
  {
    id: 'platon', nombre: 'Platón', texto: 'fedon_igual', frases: [0, 1, 2, 3, 4, 5, 6],
    c1: [
      { p: '¿Qué problemas filosóficos plantea el texto?', puntos: 0.5, o: [
        'El de la realidad y el del conocimiento.',
        'El político: quién debe gobernar la ciudad y por qué razón.',
        'El ético: cómo debe vivir el ser humano para ser feliz.'
      ] },
      { p: '¿Dónde está la idea principal?', puntos: 1, o: [
        '«…algo distinto, que subsiste al margen de todos esos objetos, lo igual en sí mismo».',
        '«—Lo decimos, ¡por Zeus! —dijo Simmias—, y de manera rotunda».',
        '«¿Acaso piedras que son iguales y leños que son los mismos no le parecen algunas veces a uno iguales, y a otro no?».'
      ] },
      { p: '¿Cómo explicas esa idea?', puntos: 1, o: [
        'Las cosas iguales imitan la Idea de Igualdad, que solo capta la razón.',
        'La igualdad es una abstracción que la mente saca generalizando lo que ve.',
        'Lo igual es una convención: cada uno llama iguales a las cosas que quiere.'
      ] }
    ],
    c2: [
      { p: '¿Cómo conocemos lo igual en sí, si nunca lo hemos visto?', o: [
        'Por reminiscencia: el alma lo contempló antes de nacer.',
        'Por inducción, comparando muchos casos parecidos.',
        'Porque los sentidos bien educados acaban mostrándolo.'
      ] },
      { p: '¿Qué relación hay entre las cosas sensibles y las Ideas?', o: [
        'Las cosas imitan las Ideas y participan de ellas.',
        'Las Ideas solo existen dentro de las cosas.',
        'Ninguna: son dos mundos sin ningún contacto.'
      ] },
      { p: 'En la analogía de la línea, el conocimiento más alto es…', o: [
        'la dialéctica, que llega a las Ideas.',
        'la creencia, que se fía de las cosas visibles.',
        'la imaginación, que ve sombras y reflejos.'
      ] },
      { p: '¿Cuáles son las tres partes del alma?', o: [
        'Racional, irascible y concupiscible.',
        'La vegetativa, la sensitiva y la intelectiva.',
        'Memoria, entendimiento y voluntad.'
      ] },
      { p: 'En la ciudad ideal, ¿quién debe gobernar?', o: [
        'Los filósofos, porque conocen la Idea de Bien.',
        'Los guerreros, por su valor en la batalla.',
        'Todos los ciudadanos por turnos, elegidos al azar por sorteo.'
      ] }
    ],
    c3: [
      { p: '¿Qué autor moderno también defiende ideas que no proceden de los sentidos?', puntos: 1, o: [
        'Descartes, con sus ideas innatas.',
        'Locke, con su mente como papel en blanco.',
        'Hume, con sus impresiones y copias.'
      ] },
      { p: 'Frente a Platón, el empirismo sostiene que…', puntos: 0.75, o: [
        'todo conocimiento empieza en la experiencia.',
        'las Ideas existen en un mundo aparte.',
        'la razón trae al nacer verdades que no dependen de los sentidos.'
      ] },
      { p: '¿Qué diría Nietzsche del mundo de las Ideas?', puntos: 0.75, o: [
        'Que es una fábula para despreciar este mundo.',
        'Que es la única realidad que de verdad existe.',
        'Que solo Dios puede llegar a conocerlo.'
      ] }
    ]
  },
  {
    id: 'descartes', nombre: 'Descartes', texto: 'desc_med2', frases: [0, 1, 2, 3, 6, 7, 8],
    c1: [
      { p: '¿Qué problemas filosóficos plantea el texto?', puntos: 0.5, o: [
        'El del conocimiento y el del ser humano.',
        'El moral: cómo debo comportarme con los demás.',
        'El político: qué forma de gobierno es la más justa.'
      ] },
      { p: '¿Dónde está la idea principal?', puntos: 1, o: [
        '«…es de suyo tan evidente que soy yo quien duda, entiende y desea…».',
        '«Se me dirá, empero, que esas apariencias son falsas, y que estoy durmiendo».',
        '«…veo la luz, oigo el ruido, siento el calor».'
      ] },
      { p: '¿Cómo explicas esa idea?', puntos: 1, o: [
        'Soy una cosa que piensa: dudar, imaginar y sentir son modos de pensar.',
        'Soy un cuerpo que siente: por eso la duda no alcanza a los sentidos.',
        'Soy lo que los demás perciben de mí cuando me ven actuar.'
      ] }
    ],
    c2: [
      { p: '¿Para qué duda Descartes?', o: [
        'Como método: para encontrar algo indudable.',
        'Para concluir que no podemos saber nada.',
        'Para demostrar que los sentidos nunca fallan.'
      ] },
      { p: '¿Qué hipótesis lleva la duda a su extremo?', o: [
        'La del genio maligno.',
        'La del eterno retorno.',
        'La de la caverna.'
      ] },
      { p: '¿Cuál es la primera verdad indudable?', o: [
        'Pienso, luego existo.',
        'Dios existe y es bueno.',
        'El mundo exterior existe.'
      ] },
      { p: '¿Qué garantiza que lo claro y distinto sea verdadero?', o: [
        'Dios, que es perfecto y no me engaña.',
        'Los sentidos, cuando funcionan bien.',
        'El acuerdo de la mayoría de las personas.'
      ] },
      { p: '¿Cuáles son las tres sustancias?', o: [
        'La cosa pensante, la cosa extensa y Dios.',
        'El alma, la ciudad y el cosmos entero.',
        'La materia, la forma y el movimiento.'
      ] }
    ],
    c3: [
      { p: '¿Qué autor de la Antigüedad también desconfió de los sentidos?', puntos: 1, o: [
        'Platón.',
        'Protágoras.',
        'Epicuro.'
      ] },
      { p: 'Frente a Descartes, Ortega diría que lo primero no es el yo, sino…', puntos: 0.75, o: [
        'mi vida: yo con mi circunstancia.',
        'las cosas, que existen sin mí.',
        'Dios, que crea el mundo y el yo.'
      ] },
      { p: '¿Qué diría Nietzsche de la razón cartesiana?', puntos: 0.75, o: [
        'Que es una perspectiva que se cree absoluta.',
        'Que es el único camino seguro hacia la verdad de las cosas.',
        'Que es un regalo de Dios al hombre.'
      ] }
    ]
  },
  {
    id: 'nietzsche', nombre: 'Nietzsche', texto: 'niet_125', frases: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 25, 26],
    c1: [
      { p: '¿Qué problema filosófico plantea el texto?', puntos: 0.5, o: [
        'El de los valores y el sentido de la vida.',
        'El del conocimiento científico de la naturaleza.',
        'El de la mejor forma de gobierno para un pueblo.'
      ] },
      { p: '¿Dónde está la idea principal?', puntos: 1, o: [
        '«¡Lo hemos matado, vosotros y yo! ¡Todos nosotros somos sus asesinos!».',
        '«El hombre loco saltó hacia ellos y los fulminó con la mirada».',
        '«¿Hacia atrás, hacia un lado, hacia delante, hacia todos los lados?».'
      ] },
      { p: '¿Cómo explicas esa idea?', puntos: 1, o: [
        'Dios fundaba los valores; sin él, sin horizonte, amenaza el nihilismo.',
        'Nietzsche demuestra con argumentos lógicos que Dios no ha existido nunca.',
        'Los de la plaza lloran a Dios porque eran creyentes fervorosos.'
      ] }
    ],
    c2: [
      { p: '¿Qué es el nihilismo?', o: [
        'La pérdida de sentido al caer los valores supremos.',
        'La creencia firme en un mundo más allá.',
        'La confianza ciega en el progreso de la ciencia.'
      ] },
      { p: '¿Qué critica Nietzsche de la moral cristiana?', o: [
        'Que es moral de esclavos y niega la vida.',
        'Que es demasiado alegre, vital y amiga de los placeres del cuerpo.',
        'Que exige demasiado conocimiento.'
      ] },
      { p: '¿Qué es el superhombre?', o: [
        'Quien crea sus valores y afirma la vida.',
        'Un ser humano más fuerte físicamente.',
        'El que obedece las leyes sin dudar nunca.'
      ] },
      { p: '¿Qué es la voluntad de poder?', o: [
        'El impulso de la vida a crecer y superarse.',
        'El deseo de mandar sobre los demás.',
        'La obediencia a lo que dicta la razón.'
      ] },
      { p: '¿Qué pregunta el eterno retorno?', o: [
        'Si querrías repetir tu vida, igual.',
        'Si Dios volverá al final de los tiempos.',
        'Si la historia avanza siempre a mejor.'
      ] }
    ],
    c3: [
      { p: 'Para Nietzsche, ¿qué filósofo antiguo inventa el «mundo verdadero»?', puntos: 1, o: [
        'Platón, con su mundo de las Ideas.',
        'Heráclito, con su fuego que cambia.',
        'Demócrito, con sus átomos y el vacío.'
      ] },
      { p: 'Ortega coincide con Nietzsche en que…', puntos: 0.75, o: [
        'todo conocimiento es desde una perspectiva.',
        'Dios es quien garantiza la verdad.',
        'la razón pura no tiene historia.'
      ] },
      { p: 'Pero, a diferencia de Nietzsche, Ortega cree que…', puntos: 0.75, o: [
        'juntando perspectivas se alcanza la verdad.',
        'no hay verdad de ninguna clase.',
        'solo una de las perspectivas es la verdadera.'
      ] }
    ]
  },
  {
    id: 'ortega', nombre: 'Ortega y Gasset', texto: 'orte_punto_vista', frases: [2, 3, 4, 5],
    c1: [
      { p: '¿Qué problema filosófico plantea el texto?', puntos: 0.5, o: [
        'El del conocimiento y la verdad.',
        'El de la existencia de Dios y su relación con el mundo.',
        'El de la mejor forma de organizar la sociedad.'
      ] },
      { p: '¿Dónde está la idea principal?', puntos: 1, o: [
        '«La perspectiva es uno de los componentes de la realidad. Lejos de ser su deformación, es su organización».',
        '«¿Tendría sentido que cada cual declarase falso el paisaje ajeno?».',
        '«Lo que acontece con la visión corpórea se cumple igualmente en todo lo demás».'
      ] },
      { p: '¿Cómo explicas esa idea?', puntos: 1, o: [
        'Cada punto de vista capta algo real; la verdad se logra juntándolos.',
        'Cada uno tiene su verdad, y todas valen exactamente lo mismo.',
        'Hay un paisaje verdadero, y las perspectivas solo lo deforman.'
      ] }
    ],
    c2: [
      { p: '¿Qué es la realidad radical?', o: [
        'La vida de cada uno: yo y mi circunstancia.',
        'El yo que piensa, separado del mundo.',
        'La materia, que existe aunque no haya nadie.'
      ] },
      { p: '¿Qué propone Ortega frente al racionalismo?', o: [
        'La razón vital, que piensa la vida desde dentro.',
        'Abandonar la razón y fiarse del instinto.',
        'Una razón más pura, sin perspectivas.'
      ] },
      { p: 'Para Ortega, la vida es…', o: [
        'un quehacer: tener que decidir qué seré.',
        'un destino escrito que hay que cumplir.',
        'una naturaleza fija, como la de una piedra.'
      ] },
      { p: '¿Qué son las creencias?', o: [
        'El suelo en el que estamos, sin pensarlo.',
        'Las opiniones que discutimos con otros.',
        'Supersticiones que no tienen ningún valor.'
      ] },
      { p: 'En «La rebelión de las masas», el hombre masa es…', o: [
        'el que no se exige nada y se cree con todo derecho.',
        'el obrero de las fábricas de su tiempo.',
        'el afiliado a un partido político.'
      ] }
    ],
    c3: [
      { p: '¿Qué autor moderno representa el racionalismo que critica Ortega?', puntos: 1, o: [
        'Descartes.',
        'Nietzsche.',
        'Protágoras.'
      ] },
      { p: 'Frente a Ortega, el relativismo de los sofistas sostiene que…', puntos: 0.75, o: [
        'el hombre es la medida: a cada uno, su verdad.',
        'las Ideas son eternas e inmutables.',
        'Dios es la medida de todas las cosas.'
      ] },
      { p: '¿Qué toma Ortega de Nietzsche?', puntos: 0.75, o: [
        'El perspectivismo, sin renunciar a la verdad.',
        'La muerte de Dios como el tema principal de su obra.',
        'El eterno retorno de todas las cosas.'
      ] }
    ]
  }
];

// Partes del examen y el atributo que da la segunda oportunidad en cada una
const PARTES_EXAMEN = [
  { id: 'dis', titulo: 'Disertación', atributo: 'disertacion' },
  { id: 'c1', titulo: 'Cuestión 1 · Ideas y problema del texto', atributo: 'comentario' },
  { id: 'c2', titulo: 'Cuestión 2 · Relación con la filosofía del autor', atributo: 'teoria' },
  { id: 'c3', titulo: 'Cuestión 3 · Comparación con otra época', atributo: 'memoria' }
];
const UMBRAL_AYUDA = 4;

class ExamenScene extends Phaser.Scene {
  constructor() { super('examenC5'); }

  init() { this.saliendo = false; }

  create() {
    const r = this.registry;
    this.ayudas = {};
    PARTES_EXAMEN.forEach(p => { this.ayudas[p.id] = Estado.nota(r, p.atributo) >= UMBRAL_AYUDA; });
    this.puntos = { dis: 0, c1: 0, c2: 0, c3: 0 };
    this.add.rectangle(0, 0, 1280, 720, PAPEL.mesa).setOrigin(0);
    this.capa = this.add.container(0, 0);
    this.teclas = this.input.keyboard.addKeys('ONE,TWO,THREE,FOUR,UP,DOWN,ENTER,E,SPACE');
    this.cameras.main.fadeIn(400);
    this.portada();
  }

  limpiar() { this.capa.removeAll(true); this.botones = []; this.alPulsar = null; this.sel = 0; this.actual = null; }

  texto(x, y, t, estilo) {
    const o = this.add.text(x, y, t, Object.assign({ fontFamily: FUENTE, fontSize: '19px', color: '#f3f4f6' }, estilo || {}));
    this.capa.add(o);
    return o;
  }

  // Botones de opción a la derecha: [{ texto, accion }]
  opciones(ops, y0, x = 680, ancho = 560) {
    this.botones = [];
    let y = y0;
    ops.forEach((op, i) => {
      const t = this.add.text(x + 18, y + 12, op.texto, { fontFamily: FUENTE, fontSize: '18px', color: '#e5e7eb', wordWrap: { width: ancho - 36 } });
      const h = t.height + 24;
      const fondo = this.add.rectangle(x, y, ancho, h, 0x1f2937).setOrigin(0).setStrokeStyle(2, 0x4b5563).setInteractive({ useHandCursor: true });
      fondo.on('pointerover', () => { this.sel = i; this.pintar(); });
      fondo.on('pointerdown', () => { this.sel = i; this.confirmar(); });
      this.capa.add([fondo, t]);
      this.botones.push({ fondo, t, op });
      y += h + 12;
    });
    this.sel = 0;
    this.pintar();
    return y;
  }

  pintar() {
    (this.botones || []).forEach((b, i) => {
      b.fondo.setFillStyle(i === this.sel ? 0x374151 : 0x1f2937).setStrokeStyle(2, i === this.sel ? 0xe8a5b6 : 0x4b5563);
    });
  }

  confirmar() {
    if (this.alPulsar) { const f = this.alPulsar; this.alPulsar = null; f(); return; }
    const b = (this.botones || [])[this.sel];
    if (!b || this.esperando) return;
    b.op.accion();
  }

  // Botón «Continuar» (o pulsar E / Intro)
  continuar(y, alPulsar, texto = 'Continuar ▸') {
    this.botones = [];
    const t = this.texto(1240, y, texto, { fontSize: '20px', color: '#e8a5b6' }).setOrigin(1, 0).setInteractive({ useHandCursor: true });
    t.on('pointerdown', () => this.confirmar());
    this.alPulsar = alPulsar;
  }

  update() {
    if (this.saliendo) return;
    const J = Phaser.Input.Keyboard.JustDown, k = this.teclas;
    const n = (this.botones || []).length;
    if (n) {
      if (J(k.UP)) { this.sel = (this.sel + n - 1) % n; this.pintar(); }
      if (J(k.DOWN)) { this.sel = (this.sel + 1) % n; this.pintar(); }
      [k.ONE, k.TWO, k.THREE, k.FOUR].forEach((tk, i) => { if (J(tk) && i < n) { this.sel = i; this.confirmar(); } });
    }
    if (J(k.ENTER) || J(k.E) || J(k.SPACE)) this.confirmar();
  }

  // ---------- Portada ----------
  portada() {
    this.limpiar();
    const r = this.registry;
    this.texto(640, 70, 'Prueba de Acceso a la Universidad', { fontSize: '30px' }).setOrigin(0.5, 0);
    this.texto(640, 116, 'Historia de la Filosofía', { fontSize: '22px', color: '#e8a5b6' }).setOrigin(0.5, 0);
    this.texto(640, 180, 'Una disertación y el comentario de un texto, con tres cuestiones.\nCada parte vale 2,5 puntos.', { fontSize: '19px', color: '#cbd5e1', align: 'center' }).setOrigin(0.5, 0);
    this.texto(640, 270, 'Lo que has trabajado durante el curso', { fontSize: '18px', color: '#fbbf24' }).setOrigin(0.5, 0);
    PARTES_EXAMEN.forEach((p, i) => {
      const a = ATRIBUTOS.find(x => x.id === p.atributo);
      const ok = this.ayudas[p.id];
      this.texto(330, 310 + i * 36, (ok ? '✓ ' : '· ') + p.titulo.split(' · ')[0] + ' — ' + a.nombre + ' ' + String(Estado.nota(r, p.atributo)).replace('.', ','),
        { fontSize: '18px', color: ok ? '#a6cf7e' : '#9ca3af' });
    });
    this.texto(640, 470, 'Con un ✓ (4 o más), el primer fallo de esa parte te deja volver a intentarlo.', { fontSize: '17px', color: '#9ca3af' }).setOrigin(0.5, 0);
    this.continuar(620, () => this.elegirAutor(), 'Empezar el examen ▸');
  }

  // ---------- Elegir autor ----------
  elegirAutor() {
    this.limpiar();
    this.texto(60, 50, 'El comentario de texto', { fontSize: '15px', fontStyle: 'bold', color: PAPEL.acento });
    this.texto(60, 80, 'Hoy caen cuatro autores. Elige el texto que vas a comentar.', { fontSize: '22px' });
    this.texto(60, 120, 'Antes, la disertación: es igual para todos.', { fontSize: '18px', color: '#9ca3af' });
    this.opciones(EXAMEN_AUTORES.map(a => ({ texto: a.nombre + ' · ' + TEXTOS[a.texto].ref, accion: () => { this.autor = a; this.disertacion(0); } })), 190, 60, 700);
  }

  // ---------- Pregunta genérica ----------
  // datos: { parte, titulo, pregunta, o: [correcta, ...], puntos, izquierda: fn, siguiente: fn }
  preguntar(d) {
    this.limpiar();
    this.actual = d;
    if (d.izquierda) d.izquierda();
    this.texto(680, 40, d.titulo, { fontSize: '15px', fontStyle: 'bold', color: PAPEL.acento, wordWrap: { width: 560 } });
    const q = this.texto(680, 70, d.pregunta, { fontSize: '21px', wordWrap: { width: 560 } });
    const orden = Phaser.Utils.Array.Shuffle(d.o.map((t, i) => i));
    const fin = this.opciones(orden.map(i => ({ texto: d.o[i], accion: () => this.responder(d, i === 0) })), 70 + q.height + 24);
    this.finOpciones = fin;
  }

  responder(d, bien) {
    if (bien) {
      Sonido.play('acierto');
      this.puntos[d.parte] += d.puntos;
      this.marcar(true);
      this.texto(680, Math.min(this.finOpciones + 6, 620), 'Bien: +' + String(d.puntos).replace('.', ',') + (d.puntos === 1 ? ' punto' : ''), { fontSize: '18px', color: '#a6cf7e' });
      this.continuar(660, d.siguiente);
      return;
    }
    Sonido.play('fallo');
    if (this.ayudas[d.parte]) {
      this.ayudas[d.parte] = false;
      const a = ATRIBUTOS.find(x => x.id === PARTES_EXAMEN.find(p => p.id === d.parte).atributo);
      this.marcar(false);
      this.texto(680, Math.min(this.finOpciones + 6, 600), 'Algo no cuadra... Lo has trabajado (' + a.nombre + '): piénsalo otra vez.', { fontSize: '17px', color: '#fbbf24', wordWrap: { width: 560 } });
      this.continuar(660, () => this.preguntar(d), 'Volver a intentarlo ▸');
      return;
    }
    this.marcar(false);
    this.texto(680, Math.min(this.finOpciones + 6, 590), 'La buena era: ' + d.o[0], { fontSize: '17px', color: '#e8a0a0', wordWrap: { width: 560 } });
    this.continuar(660, d.siguiente);
  }

  marcar(bien) {
    const b = this.botones[this.sel];
    if (b) b.fondo.setFillStyle(bien ? 0x1f3b2a : 0x3b1f24).setStrokeStyle(2, bien ? 0xa6cf7e : 0xe8a0a0);
  }

  // Hoja de la izquierda con un texto
  hoja(titulo, cuerpo, ref) {
    const g = this.add.graphics();
    g.fillStyle(0x000000, 0.3).fillRect(46, 46, 600, 640);
    g.fillStyle(PAPEL.hoja).fillRect(40, 40, 600, 640);
    g.lineStyle(1, PAPEL.borde).strokeRect(40, 40, 600, 640);
    this.capa.add(g);
    this.capa.add(this.add.text(64, 58, ref || '', { fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: '15px', color: '#8a7a70', wordWrap: { width: 550 } }));
    const tt = this.add.text(64, 84, titulo, { fontFamily: 'Georgia, serif', fontSize: '21px', fontStyle: 'bold', color: PAPEL.tinta, wordWrap: { width: 550 } });
    this.capa.add(tt);
    const y0 = 84 + tt.height + 18, alto = 660 - y0;
    const t = this.add.text(64, y0, cuerpo, { fontFamily: 'Georgia, serif', fontSize: '20px', color: PAPEL.tinta, lineSpacing: 7, wordWrap: { width: 552 } });
    // Si el texto es largo, se ajusta para que quepa en la hoja
    for (let s = 20; t.height > alto && s > 12; s--) t.setFontSize((s - 1) + 'px').setLineSpacing(Math.max(2, s - 13));
    this.capa.add(t);
  }

  hojaTexto() {
    const a = this.autor, tx = TEXTOS[a.texto];
    let cuerpo = '', ant = null;
    a.frases.forEach(i => { if (ant !== null && i !== ant + 1) cuerpo += ' […] '; else if (cuerpo) cuerpo += ' '; cuerpo += tx.frases[i]; ant = i; });
    this.hoja(tx.titulo, cuerpo, tx.ref + (tx.trad ? ' · ' + tx.trad : ''));
  }

  // ---------- Disertación ----------
  disertacion(i) {
    const pasos = EXAMEN_DISERTACION.pasos;
    if (i >= pasos.length) { this.cuestion('c1', 0); return; }
    const s = pasos[i];
    this.preguntar({
      parte: 'dis', titulo: 'Disertación · ' + (i + 1) + ' de ' + pasos.length, pregunta: s.p, o: s.o, puntos: s.puntos,
      izquierda: () => this.hoja(EXAMEN_DISERTACION.pregunta,
        'Escribe una disertación de 400 palabras como máximo.\n\nDefine los términos, defiende una tesis con argumentos, recoge al menos una objeción y respóndela, y cierra con una conclusión.\n\nPuedes apoyarte en autores de la historia de la filosofía.',
        'Primera parte'),
      siguiente: () => this.disertacion(i + 1)
    });
  }

  // ---------- Comentario ----------
  cuestion(c, i) {
    const lista = this.autor[c];
    if (i >= lista.length) {
      const sig = { c1: 'c2', c2: 'c3' }[c];
      if (sig) this.cuestion(sig, 0); else this.resultado();
      return;
    }
    const q = lista[i];
    const parte = PARTES_EXAMEN.find(p => p.id === c);
    this.preguntar({
      parte: c, titulo: parte.titulo + ' · ' + (i + 1) + ' de ' + lista.length, pregunta: q.p, o: q.o,
      puntos: q.puntos || 0.5,
      izquierda: () => this.hojaTexto(),
      siguiente: () => this.cuestion(c, i + 1)
    });
  }

  // ---------- Resultado ----------
  resultado() {
    this.limpiar();
    const r = this.registry, p = this.puntos;
    const total = Math.round((p.dis + p.c1 + p.c2 + p.c3) * 100) / 100;
    r.set('c5_nota', total);
    r.set('c5_autor', this.autor.id);
    r.set('c5_examen', true);
    const f = v => (Math.round(v * 100) / 100).toFixed(2).replace('.', ',');
    this.texto(640, 60, 'Has entregado el examen', { fontSize: '30px' }).setOrigin(0.5, 0);
    this.texto(640, 108, 'Comentario: ' + this.autor.nombre, { fontSize: '20px', color: '#e8a5b6' }).setOrigin(0.5, 0);
    PARTES_EXAMEN.forEach((pa, i) => {
      this.texto(360, 180 + i * 46, pa.titulo, { fontSize: '19px', color: '#cbd5e1' });
      this.texto(920, 180 + i * 46, f(p[pa.id]) + ' / 2,50', { fontSize: '19px' }).setOrigin(1, 0);
    });
    this.texto(360, 390, 'Tu nota', { fontSize: '24px', color: '#fbbf24' });
    this.texto(920, 386, f(total), { fontSize: '30px', color: '#fbbf24' }).setOrigin(1, 0);
    this.texto(640, 470, total >= 5 ? 'La nota oficial sale en julio. Pero tú ya sabes lo que has escrito.' : 'Hoy no ha salido como querías. Hay convocatoria extraordinaria, y ahora sabes por dónde empezar.',
      { fontSize: '18px', color: '#9ca3af', align: 'center', wordWrap: { width: 900 } }).setOrigin(0.5, 0);
    Sonido.play(total >= 5 ? 'superado' : 'fallo');
    this.continuar(640, () => this.salir(), 'Salir del aula ▸');
  }

  salir() {
    if (this.saliendo) return;
    this.saliendo = true;
    this.cameras.main.fadeOut(500);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('pauC5', { tras: 'examen' }));
  }
}
