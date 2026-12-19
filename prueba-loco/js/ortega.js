// Ortega y Gasset · «Los juegos del profe»
// 1. La sierra: dos miradas al mismo valle (La doctrina del punto de vista, El tema de nuestro tiempo, cap. X)
// 2. La feria: el vendedor de verdades y el astrónomo de la torre (Relativismo y racionalismo, cap. III)
// 3. La habitación y el jardín: de «pienso» a «vivo» (Sobre la historia del ser)
// Los fragmentos de Ortega son los del cuadernillo PAU de Andalucía.

// =====================================================================
// 1 · LA SIERRA
// =====================================================================
const TPV = {
  dos: 'Desde distintos puntos de vista, dos hombres miran el mismo paisaje. Sin embargo, no ven lo mismo. La distinta situación hace que el paisaje se organice ante ambos de distinta manera.',
  termino: 'Lo que para uno ocupa el primer término y acusa con vigor todos sus detalles, para el otro se halla en el último, y queda oscuro y borroso.',
  ocultan: 'Además, como las cosas puestas unas detrás se ocultan en todo o en parte, cada uno de ellos percibirá porciones del paisaje que al otro no llegan.',
  falso: '¿Tendría sentido que cada cual declarase falso el paisaje ajeno? Evidentemente, no; tan real es el uno como el otro.',
  tercero: 'Pero tampoco tendría sentido que, puestos de acuerdo, en vista de no coincidir sus paisajes, los juzgasen ilusorios. Esto supondría que hay un tercer paisaje auténtico, el cual no se halla sometido a las mismas condiciones que los otros dos.',
  arquetipo: 'Ahora bien, ese paisaje arquetipo no existe ni puede existir. La realidad cósmica es tal, que sólo puede ser vista bajo una determinada perspectiva.',
  organiza: 'La perspectiva es uno de los componentes de la realidad. Lejos de ser su deformación, es su organización.',
  absurdo: 'Una realidad que vista desde cualquier punto resultase siempre idéntica es un concepto absurdo.',
  integral: 'La verdad integral sólo se obtiene articulando lo que el prójimo ve con lo que yo veo, y así sucesivamente. Cada individuo es un punto de vista esencial.'
};
const NOTAS_PV = {
  dos: 'El ejemplo es sencillo a propósito: no hace falta filosofía para saber que dos personas en dos sitios no ven lo mismo. Lo filosófico es lo que Ortega saca de ahí.',
  ocultan: 'Cada punto de vista tapa unas cosas y deja ver otras. Por eso ninguno lo ve todo, pero cada uno ve algo que solo se ve desde ahí.',
  falso: 'Primer error que descarta: el del relativista, que diría que el paisaje del otro es falso, o que cada uno tiene «su» paisaje y no hay más que hablar.',
  tercero: 'Segundo error: el del racionalista, que inventa un «tercer paisaje» verdadero, visto desde ningún sitio, del que los otros dos serían copias malas.',
  organiza: 'La idea principal del texto: la perspectiva no deforma la realidad, la organiza. Ver desde un sitio no es un defecto: es la única manera de ver.',
  integral: 'La solución de Ortega: la verdad integral se teje juntando perspectivas. Por eso cada persona, cada pueblo y cada época son «insustituibles».'
};

const SUELO_SIERRA = [[20, 360], [400, 360], [410, 430], [470, 560], [530, 700], [570, 790], [1080, 790], [1130, 640], [1150, 380], [1560, 380], [1590, 900], [10, 900]];
// El acantilado de la pintora, el del pastor, árboles y rocas del borde
const BLOQUES_SIERRA = [[200, 445, 270, 260], [1130, 430, 190, 330], [0, 650, 120, 250], [1300, 560, 150, 90], [1490, 820, 110, 80]];

class SierraScene extends EscenaBase {
  constructor() { super('sierra'); }
  init() { this.yendo = false; this.bloqueado = false; this.fase = 'inicio'; this.visto = new Set(); }

  create() {
    this.montar({ fondo: 'sierra', suelo: SUELO_SIERRA, bloques: BLOQUES_SIERRA, yo: [780, 850, 'arriba'], escala: 0.6 });
    this.pintora = this.npc('pintora', ...P(300, 410), 'derecha');
    this.pastor = this.npc('pastor', ...P(1420, 455), 'izquierda');
    this.ortega = this.personaje('ortega', ...P(860, 840), 'izquierda').setVisible(false);
    this.lienzo = null;

    this.puntos = [
      { quien: this.pintora, r: 230, texto: 'hablar con la pintora', activo: () => ['inicio', 'buscar'].includes(this.fase), accion: () => this.hablarPintora() },
      { quien: this.pastor, r: 230, texto: 'hablar con el pastor', activo: () => ['inicio', 'buscar'].includes(this.fase), accion: () => this.hablarPastor() },
      { x: 330, y: 400, r: 170, texto: 'mirar desde el caballete', activo: () => this.fase === 'buscar' && this.hablado('pintora'), accion: () => this.mirarDesde('pintora') },
      { x: 1380, y: 470, r: 170, texto: 'mirar desde el redil', activo: () => this.fase === 'buscar' && this.hablado('pastor'), accion: () => this.mirarDesde('pastor') },
      { quien: this.ortega, r: 230, texto: 'hablar con el caballero', activo: () => this.fase === 'ortega', accion: () => this.hablarOrtega() }
    ];

    Sonido.iniciar();
    Sonido.callar(0.3);
    Sonido.ambiente('viento', 0.22, 3);
    this.time.delayedCall(800, () => this.decir([
      'Una sierra del sur, a media mañana. Abajo, un valle con un río.',
      'Manuel: Este juego va de un texto de Ortega y Gasset: «El tema de nuestro tiempo». Ortega empieza con un ejemplo muy sencillo. Vamos a vivirlo.',
      'En el saliente de la izquierda, una pintora. En el de la derecha, un pastor con su rebaño. Entre los dos, el valle.'
    ], () => { this.fase = 'buscar'; this.objetivo('Pregunta a la pintora y al pastor qué ven.'); }));
  }

  hablado(q) { return this.visto.has('hablar_' + q); }

  hablarPintora() {
    if (this.hablado('pintora')) { this.decir(['Pintora: Mira tú mismo desde mi caballete. Está ahí delante.']); return; }
    this.visto.add('hablar_' + 'pintora');
    this.decir([
      'Pintora: ¡Qué valle! Llevo toda la mañana pintándolo. Un pueblo blanco con su torre, el río y un puente de piedra.',
      'Pintora: Eso es el valle. Lo demás son manchas.'
    ], () => this.objetivo('Mira el valle desde el caballete de la pintora.'));
  }

  hablarPastor() {
    if (this.hablado('pastor')) { this.decir(['Pastor: Asómate desde el redil y lo verás.']); return; }
    this.visto.add('hablar_pastor');
    this.decir([
      'Pastor: ¿El valle? Lo conozco desde crío. Un molino, el encinar donde sesteo con las ovejas y los olivares de arriba.',
      'Pastor: ¿Un pueblo? Desde aquí no se ve ningún pueblo. Eso será cosa de la pintora, que se lo inventa.'
    ], () => this.objetivo('Mira el valle desde el redil del pastor.'));
  }

  // La cámara se va a lo que se ve desde ese sitio; lo demás queda fuera
  mirarDesde(q) {
    this.bloqueado = true;
    const cam = this.cameras.main;
    cam.stopFollow();
    const [x, y] = q === 'pintora' ? [600, 480] : [1000, 340];
    cam.pan(x * K, y * K, 1200, 'Sine.easeInOut');
    const lineas = q === 'pintora'
      ? ['Desde el caballete: el pueblo en primer término, nítido. El río, el puente de piedra.', 'El molino queda lejos, pequeño. El encinar, tapado por la roca del pastor.']
      : ['Desde el redil: el molino en primer término, con sus aspas. El encinar, los olivares de la ladera.', 'El pueblo queda abajo, escondido detrás del acantilado de la pintora.'];
    this.time.delayedCall(1300, () => this.decir([
      ...lineas,
      ...(this.visto.size === 2 ? [{ t: TPV.dos, nota: NOTAS_PV.dos }, TPV.termino] : [{ t: TPV.ocultan, nota: NOTAS_PV.ocultan }])
    ], () => {
      cam.pan(this.yo.x, this.yo.y, 900, 'Sine.easeInOut', false, (c, p) => { if (p === 1) { cam.startFollow(this.yo, true, 0.12, 0.12); this.bloqueado = false; this.trasMirar(q); } });
    }));
  }

  trasMirar(q) {
    this.visto.add('mirar_' + q);
    Sonido.alivio();
    if (!(this.visto.has('mirar_pintora') && this.visto.has('mirar_pastor'))) {
      this.objetivo(q === 'pintora' ? 'Ahora mira desde el redil del pastor.' : 'Ahora mira desde el caballete de la pintora.');
      return;
    }
    this.fase = 'disputa';
    this.objetivo('');
    this.decir([
      'Pintora!: ¡Pastor! ¿Qué es eso de que me invento el pueblo?',
      'Pastor!: ¡Y usted qué sabrá del molino, si lo pinta como una mancha!',
      'Los dos te miran. Has estado en los dos sitios.'
    ], () => this.disputa());
  }

  disputa() {
    this.elegir('¿Qué les dices?', Phaser.Utils.Array.Shuffle([
      { texto: 'Cada uno tiene su valle, y punto: no hay nada que discutir.', accion: () => {
        Sonido.extranar();
        this.decir([{ t: TPV.falso, nota: NOTAS_PV.falso }, 'Pintora: Pero es que el valle es uno solo. ¡El río es el mismo río!'], () => this.disputa());
      } },
      { texto: 'Los dos os equivocáis. El valle de verdad es el del mapa, visto desde arriba.', accion: () => {
        Sonido.extranar();
        this.decir([{ t: TPV.tercero, nota: NOTAS_PV.tercero }, 'Pastor: ¿Y quién ha visto ese valle? Yo no me he subido nunca al cielo.'], () => this.disputa());
      } },
      { texto: 'Los dos veis el mismo valle desde sitios distintos. Juntad lo que veis.', accion: () => this.juntar() }
    ]));
  }

  juntar() {
    this.fase = 'juntar';
    Sonido.alivio();
    this.decir([
      'Pintora: Entonces... si pinto también lo que ve él, el molino y el encinar...',
      'Pastor: Y yo le digo dónde está todo, que me lo sé de memoria.'
    ], () => {
      // La cámara se aleja hasta ver el valle entero
      // El valle entero, de una vez: lo que ve ella y lo que ve él
      this.bloqueado = true;
      const vista = this.add.image(0, 0, 'sierra').setOrigin(0).setScale(0.5).setScrollFactor(0).setDepth(8800).setAlpha(0);
      this.tweens.add({ targets: vista, alpha: 1, duration: 1200 });
      this.rotulo('El mismo valle', 52, '#f3e6c8', 1400);
      this.time.delayedCall(2000, () => this.decir([
        TPV.arquetipo,
        { t: TPV.organiza, nota: NOTAS_PV.organiza },
        TPV.absurdo
      ], () => this.tweens.add({ targets: vista, alpha: 0, duration: 900, onComplete: () => { vista.destroy(); this.bloqueado = false; this.llegaOrtega(); } })));
    });
  }

  llegaOrtega() {
    this.ortega.setVisible(true).setAlpha(0).setPosition(...P(1000, 860));
    this.tweens.add({ targets: this.ortega, alpha: 1, duration: 600 });
    this.caminar(this.ortega, [P(880, 830)], 90, () => { this.mirarA(this.ortega, this.yo); this.fase = 'ortega'; this.objetivo('Habla con el caballero que sube por el camino.'); });
  }

  hablarOrtega() {
    this.fase = 'fin';
    this.objetivo('');
    this.decir([
      'Ortega: José Ortega y Gasset, para servirle. He visto la discusión desde el camino. Bien resuelta.',
      'Ortega: Yo lo llamo perspectivismo. Ni cada uno con su verdad, ni una verdad desde ninguna parte.',
      { t: TPV.integral, nota: NOTAS_PV.integral }
    ], () => this.elegir('Para Ortega, ¿qué es la perspectiva?', Phaser.Utils.Array.Shuffle([
      { texto: 'Una deformación de la realidad que hay que corregir', accion: () => this.cierre(false) },
      { texto: 'Uno de los componentes de la realidad: su organización', accion: () => this.cierre(true) },
      { texto: 'Una opinión personal sin valor de verdad', accion: () => this.cierre(false) }
    ])));
  }

  cierre(bien) {
    this.decir([
      bien ? 'Ortega: Exacto. La perspectiva no estropea la realidad: es la forma en que la realidad se deja ver.'
        : 'Ortega: No. Esa es justo la idea que critico: la perspectiva no deforma la realidad, la organiza.',
      'Manuel: Fíjate en los dos errores que ha descartado: declarar falso el paisaje ajeno (relativismo) e inventar un tercer paisaje «verdadero» (racionalismo).',
      'Manuel: Y su propuesta: la verdad integral se consigue juntando miradas. Como acabas de hacer.'
    ], () => this.cartelFin('La perspectiva no deforma la realidad.', 'La organiza. Y la verdad se teje juntando miradas.', 6));
  }
}


// =====================================================================
// 2 · LA FERIA DE LAS VERDADES
// =====================================================================
const TRR = {
  relativista: 'Cada individuo posee sus propias convicciones, más o menos duraderas, que son «para» él la verdad. «La» verdad, pues, no existe: no hay más que verdades «relativas» a la condición de cada sujeto. Tal es la doctrina «relativista».',
  suicida: 'Si no existe la verdad, no puede el relativismo tomarse a sí mismo en serio. [...] El relativismo es, a la postre, escepticismo, y el escepticismo, justificado como objeción a toda teoría, es una teoría suicida.',
  fe: 'La fe en la verdad es un hecho radical de la vida humana: si la amputamos queda ésta convertida en algo ilusorio y absurdo.',
  racionalismo: 'Más hondamente fluye desde el Renacimiento por los senos del alma europea la tendencia antagónica: el racionalismo. Siguiendo un procedimiento inverso, el racionalismo, para salvar la verdad, renuncia a la vida.',
  abstracto: 'Habrá que suponer [...] una especie de sujeto abstracto, común al europeo y al chino, al contemporáneo de Pericles y al caballero de Luis XIV. Descartes llamó a ese nuestro fondo común «la razón», y Kant, «el ente racional».',
  espectro: 'De un lado queda todo lo que vital y concretamente somos, nuestra realidad palpitante e histórica. De otro, ese núcleo racional que nos capacita para alcanzar la verdad, pero que, en cambio, no vive, espectro irreal que se desliza inmutable al través del tiempo.',
  antihistorico: 'Desde el punto de vista del racionalismo, la historia, con sus incesantes peripecias, carece de sentido. [...] El racionalismo es antihistórico. [...] No cabe actitud más antihistórica, más antivital.'
};
const NOTAS_RR = {
  relativista: 'Así resume Ortega el relativismo: cada uno tiene «su» verdad. Parece tolerante, pero tiene trampa.',
  suicida: 'La objeción clásica contra el relativismo: si nada es verdad, tampoco lo es la frase «nada es verdad». Se destruye a sí mismo.',
  racionalismo: 'El racionalismo hace lo contrario: salva la verdad, pero a costa de la vida concreta, histórica, de cada uno.',
  abstracto: 'El sujeto del racionalismo es igual en todos los tiempos y lugares: un sujeto sin circunstancia. Ortega cita a Descartes y a Kant.',
  espectro: 'Para Ortega, ese sujeto puro no vive: es un fantasma. Se ha partido a la persona en dos: lo vital por un lado y la razón por otro.',
  antihistorico: 'Si la verdad es invariable, la historia solo sería una lista de errores. Ortega propone lo contrario: una razón vital e histórica.'
};

const SUELO_FERIA = [[0, 430], [880, 410], [1050, 420], [1050, 590], [1380, 610], [1600, 620], [1600, 720], [1120, 720], [1000, 840], [380, 850], [0, 850]];
// El grupo de puestos del centro, las carpas de abajo y el barril
const BLOQUES_FERIA = [[290, 455, 620, 320], [0, 600, 330, 300], [1060, 680, 380, 220], [1520, 630, 80, 70], [960, 455, 80, 50]];

class FeriaScene extends EscenaBase {
  constructor() { super('feria'); }
  init() { this.yendo = false; this.bloqueado = false; this.fase = 'inicio'; this.rebatidosV = 0; this.rebatidosA = 0; }

  create() {
    this.montar({ fondo: 'feria', suelo: SUELO_FERIA, bloques: BLOQUES_FERIA, yo: [700, 820, 'arriba'], noche: 0.25, escala: 0.6 });
    [[110, 260], [245, 270], [430, 255], [585, 245], [890, 420], [1040, 405], [1400, 430], [1500, 750]].forEach(([x, y]) => this.luz(x, y, 0.5, 0.55));
    this.vendedor = this.npc('vendedor', ...P(1180, 610), 'abajo');
    this.astronomo = this.personaje('astronomo', ...P(965, 118), 'abajo').setScale(0.42);
    this.ortega = this.personaje('ortega', ...P(700, 820), 'arriba').setVisible(false);

    this.verdad = this.barra(24, 80, 'Verdad', 0xe8b04a, 0.5);
    this.vida = this.barra(24, 132, 'Vida', 0x8fb87a, 0.5);

    this.puntos = [
      { quien: this.vendedor, r: 240, texto: 'hablar con el vendedor', activo: () => this.fase === 'vendedor', accion: () => this.hablarVendedor() },
      { x: 945, y: 420, r: 170, texto: 'subir a la torre', activo: () => this.fase === 'torre', accion: () => this.subirTorre() },
      { x: 945, y: 420, r: 170, texto: 'la torre (todavía no)', activo: () => this.fase === 'vendedor', accion: () => this.decir(['La puerta de la torre está cerrada. Arriba, alguien mira por un catalejo. Primero, la feria.']) },
      { quien: this.ortega, r: 230, texto: 'hablar con el caballero', activo: () => this.fase === 'ortega', accion: () => this.hablarOrtega() },
      { x: 620, y: 700, r: 160, texto: 'leer los carteles', activo: () => this.fase !== 'fin', accion: () => this.decir([
        'Los carteles de los puestos están en blanco. Al acercarte, cada uno muestra lo que tú querías leer.',
        'Te das cuenta de que a la persona de al lado le muestran otra cosa.'
      ]) }
    ];

    Sonido.iniciar();
    Sonido.callar(0.3);
    Sonido.ambiente('mercado', 0.25, 3);
    this.time.delayedCall(800, () => this.decir([
      'Una feria al anochecer. Farolillos, lonas de colores y carteles en blanco.',
      'Manuel: Este juego va de otro texto de «El tema de nuestro tiempo»: «Relativismo y racionalismo». Dos maneras de equivocarse sobre la verdad.',
      'Manuel: Fíjate en las dos barras: la verdad y la vida. Ortega quiere salvar las dos a la vez.',
      'Vendedor: ¡Verdades a medida! ¡Cada uno la suya! ¡Pasen y vean, que hay para todos!'
    ], () => { this.fase = 'vendedor'; this.objetivo('Habla con el vendedor de verdades, en el escenario de los espejos.'); }));
  }

  hablarVendedor() {
    this.fase = 'debate';
    this.objetivo('');
    this.decir([
      'Vendedor: ¡Bienvenido! Mírese en el espejo. ¿Ve? Esa es su verdad. Solo suya. Nadie se la puede discutir.',
      'Vendedor: Aquí no vendemos «la» verdad, que eso pasó de moda. Vendemos verdades: una para cada cliente.',
      { t: TRR.relativista, nota: NOTAS_RR.relativista }
    ], () => {
      this.vida.poner(0.8);
      this.verdad.poner(0.15);
      Sonido.extranar();
      this.decir(['Mucha vida, muy poca verdad. Tienes que rebatirle.'], () => this.rebatirVendedor());
    });
  }

  rebatirVendedor() {
    const ops = this.rebatidosV === 0 ? [
      { bien: true, texto: 'Si no hay verdad, tampoco es verdad lo que usted dice.' },
      { bien: false, texto: 'Tiene razón: cada uno tiene la suya.' },
      { bien: false, texto: 'La verdad es la que dice la mayoría.' }
    ] : [
      { bien: true, texto: 'Sin fe en la verdad, la vida se vuelve absurda.' },
      { bien: false, texto: 'La verdad la decide quien paga el espejo.' },
      { bien: false, texto: 'Mejor no pensar en ello.' }
    ];
    this.elegir('¿Qué le contestas al vendedor?', Phaser.Utils.Array.Shuffle(ops.map(o => ({ texto: o.texto, accion: () => {
      if (!o.bien) { Sonido.extranar(); this.decir(['Vendedor: ¡Eso es, eso es! ¡Otra verdad a medida! ¿Se la envuelvo?'], () => this.rebatirVendedor()); return; }
      this.rebatidosV++;
      Sonido.golpe();
      this.cameras.main.shake(200, 0.004);
      if (this.rebatidosV === 1) {
        this.decir([
          'Vendedor!: ¿Cómo que...? ¡Mi verdad es que no hay verdad! ¡Eso es verdad!',
          { t: TRR.suicida, nota: NOTAS_RR.suicida }
        ], () => this.rebatirVendedor());
      } else {
        this.verdad.poner(0.5);
        this.decir([
          TRR.fe,
          'Vendedor!: ¡Váyase! ¡Me espanta a la clientela!',
          'El vendedor tapa los espejos con una lona. Por un momento, la gente mira a su alrededor en vez de a su reflejo.',
          'Arriba, en la torre de cristal, alguien baja el catalejo y te hace una seña para que subas.'
        ], () => { this.fase = 'torre'; this.objetivo('Sube a la torre de cristal.'); });
      }
    } }))));
  }

  subirTorre() {
    this.fase = 'debate';
    this.objetivo('');
    this.bloqueado = true;
    const cam = this.cameras.main;
    cam.stopFollow();
    cam.pan(...P(965, 200), 1400, 'Sine.easeInOut');
    Sonido.paso(true);
    this.yo.setVisible(false);
    this.time.delayedCall(1500, () => {
      this.bloqueado = false;
      this.decir([
        'Subes por la escalera de caracol hasta el mirador de cristal. Desde aquí arriba, la feria parece un tablero.',
        'Astrónomo: Por fin alguien sensato. ¿Ha visto a ese charlatán de abajo? Verdades a medida. Qué vulgaridad.',
        'Astrónomo: Yo no miro desde ningún sitio. Miro con la razón pura, la misma para todos los hombres de todos los tiempos.',
        { t: TRR.racionalismo, nota: NOTAS_RR.racionalismo },
        { t: TRR.abstracto, nota: NOTAS_RR.abstracto }
      ], () => {
        this.verdad.poner(0.95);
        this.vida.poner(0.1);
        Sonido.extranar();
        this.decir(['Ahora hay mucha verdad y casi nada de vida. Tienes que rebatirle también a él.'], () => this.rebatirAstronomo());
      });
    });
  }

  rebatirAstronomo() {
    const ops = this.rebatidosA === 0 ? [
      { bien: true, texto: 'Esa razón suya no vive: es un fantasma sin historia.' },
      { bien: false, texto: 'Tiene razón: la verdad no tiene nada que ver con la vida.' },
      { bien: false, texto: 'La razón no sirve para nada.' }
    ] : [
      { bien: true, texto: 'Si la verdad no cambia, ¿la historia solo sería una lista de errores?' },
      { bien: false, texto: 'Desde aquí arriba, efectivamente, se ve todo.' },
      { bien: false, texto: 'Hay que elegir: o la verdad o la vida.' }
    ];
    this.elegir('¿Qué le contestas al astrónomo?', Phaser.Utils.Array.Shuffle(ops.map(o => ({ texto: o.texto, accion: () => {
      if (!o.bien) { Sonido.extranar(); this.decir(['Astrónomo: Exacto. Siga pensando como yo y llegará lejos. Bueno, a ninguna parte, pero muy lejos.'], () => this.rebatirAstronomo()); return; }
      this.rebatidosA++;
      Sonido.golpe();
      this.cameras.main.shake(200, 0.004);
      if (this.rebatidosA === 1) {
        this.decir([
          'Astrónomo!: ¿Fantasma yo? ¡Yo soy la razón!',
          { t: TRR.espectro, nota: NOTAS_RR.espectro }
        ], () => this.rebatirAstronomo());
      } else {
        this.vida.poner(0.5);
        this.decir([
          { t: TRR.antihistorico, nota: NOTAS_RR.antihistorico },
          'Astrónomo!: ¡Fuera de mi torre! ¡Vuelva a su feria de opiniones!',
          'Bajas la escalera. Abajo te espera un caballero con traje oscuro y un libro bajo el brazo.'
        ], () => {
          const cam = this.cameras.main;
          this.bloqueado = true;
          cam.pan(this.yo.x, this.yo.y, 1200, 'Sine.easeInOut', false, (c, p) => {
            if (p !== 1) return;
            cam.startFollow(this.yo, true, 0.12, 0.12);
            this.bloqueado = false;
            this.yo.setVisible(true);
            this.ortega.setVisible(true).setAlpha(0).setPosition(this.yo.x + 140, this.yo.y);
            this.tweens.add({ targets: this.ortega, alpha: 1, duration: 600 });
            this.mirarA(this.ortega, this.yo);
            this.fase = 'ortega';
            this.objetivo('Habla con el caballero.');
          });
        });
      }
    } }))));
  }

  hablarOrtega() {
    this.fase = 'fin';
    this.objetivo('');
    this.verdad.poner(1);
    this.vida.poner(1);
    Sonido.alivio();
    this.decir([
      'Ortega: Ortega y Gasset. Ha bajado usted de la torre con mejor cara que la que tenía en la feria.',
      'Ortega: Abajo, el relativismo: para salvar la vida, renuncia a la verdad. Arriba, el racionalismo: para salvar la verdad, renuncia a la vida.',
      'Ortega: El tema de nuestro tiempo es no renunciar a ninguna de las dos. Convertir la razón pura en razón vital.'
    ], () => this.elegir('¿Qué propone Ortega frente al relativismo y el racionalismo?', Phaser.Utils.Array.Shuffle([
      { texto: 'Una razón vital, que no renuncie ni a la verdad ni a la vida', accion: () => this.cierre(true) },
      { texto: 'Quedarse con el racionalismo, que al menos salva la verdad', accion: () => this.cierre(false) },
      { texto: 'Abandonar la razón y vivir sin buscar la verdad', accion: () => this.cierre(false) }
    ])));
  }

  cierre(bien) {
    this.decir([
      bien ? 'Ortega: Eso. «Mi ideología no va contra la razón. Va solo contra el racionalismo».'
        : 'Ortega: No. Lo que busco es no tener que elegir: una razón que no deje fuera la vida.',
      'Manuel: Apúntatelo para la PAU: el relativismo, para salvar la vida, renuncia a la verdad; el racionalismo, para salvar la verdad, renuncia a la vida.',
      'Manuel: Y la respuesta de Ortega es la razón vital.'
    ], () => this.cartelFin('Ni relativismo ni racionalismo.', 'La razón vital: ni renunciar a la verdad ni renunciar a la vida.', 6));
  }
}


// =====================================================================
// 3 · LA HABITACIÓN Y EL JARDÍN
// =====================================================================
const TSER = {
  existir: 'Para el hombre existir es encontrarse teniendo que ser aquí y ahora. Aquí y ahora, a su vez, son meras abreviaturas simbólicas que designan el mundo en que vivimos, el cual no es cualquiera, no nos es dado elegirlo, sino que es precisamente este de aquí y de ahora.',
  fisica: 'Este mundo no se compone de cuerpos físicos. La física es una ciencia maravillosa, pero no es más que una ciencia. El mundo se compone de todo y solo lo que nos afecta o importa positiva o negativamente. [...] El sentido primordial de ser es ser-nos.',
  flor: 'No se trata, como creía el idealismo subjetivista, de que esta flor nos es porque la vemos ahora o porque ayer pensamos en ella. En tal caso no sería flor, sino «visión-de-flor», «pensamiento-de-flor». Mas la verdad es lo contrario: percibir la flor o pensar en ella es estarnos siendo esta flor efectivamente esta flor.',
  mundo: 'El mundo nos es y nosotros somos al mundo —queramos o no.',
  circunstancia: 'Este carácter en que, por lo pronto, consiste el mundo —su ser-me— me llevó, hace más de treinta años, a buscar otro término con que designarlo [...]. Le llamé circunstancia.',
  dar: 'Antes las circunstancias parecían darse en el mundo («se da la circunstancia...»); ahora es el mundo quien se da en la circunstancia, quien consiste en circunstancias.'
};
const NOTAS_SER = {
  existir: 'Frente al «pienso, luego existo» de Descartes: existir no es pensar encerrado, sino encontrarse en un mundo concreto, aquí y ahora, que no hemos elegido.',
  fisica: 'El mundo de la física es una abstracción. El mundo que vivimos está hecho de lo que nos importa: «ser» es, antes que nada, «ser-nos».',
  flor: 'Crítica al idealismo: la flor no está «dentro» de mi cabeza como una idea. Pero tampoco es una cosa ajena a mí: me es, la vivo.',
  mundo: 'Ni realismo (las cosas sin mí) ni idealismo (yo sin las cosas): el yo y el mundo van juntos. Es la vida como realidad radical.',
  circunstancia: 'Aquí aparece el concepto clave: circunstancia, el mundo en cuanto me afecta. «Yo soy yo y mi circunstancia».'
};

const SUELO_CUARTO = [[160, 575], [500, 410], [650, 475], [720, 520], [850, 575], [780, 620], [430, 795], [170, 650]];
const BLOQUES_CUARTO = [[250, 430, 160, 110], [250, 580, 260, 150], [500, 270, 110, 190], [440, 520, 60, 100]];
const SUELO_HUERTO = [[720, 640], [850, 600], [870, 450], [900, 430], [1260, 400], [1300, 360], [1420, 340], [1420, 420], [1460, 520], [1560, 560], [1570, 700], [1300, 780], [1000, 800], [760, 760]];
const BLOQUES_HUERTO = [[1120, 540, 300, 150], [1080, 300, 110, 120], [890, 330, 140, 90], [850, 430, 70, 120]];

const COSAS_JARDIN = [
  { id: 'flor', x: 1200, y: 700, r: 200, texto: 'mirar la flor',
    ops: [
      ['Es una idea en mi cabeza: «visión-de-flor»', 'Descartes: Eso. Lo único seguro es mi pensamiento de la flor.', false],
      ['Una cosa que estaría ahí igual aunque nadie existiera', 'Eso es mirarla como un almacén de átomos. Pero esta flor te está oliendo a verano.', false],
      ['Esta flor me es: está aquí, conmigo, y me importa', null, true]
    ], texto_ok: TSER.flor, nota: NOTAS_SER.flor },
  { id: 'pozo', x: 1150, y: 440, r: 170, texto: 'asomarte al pozo',
    ops: [
      ['Un cilindro de piedra de tantos metros de hondo', 'Eso lo diría la física. Pero no es así como el pozo está en tu vida.', false],
      ['El agua con la que riego, y el miedo a caerme dentro', null, true],
      ['Una representación que fabrica mi mente', 'Descartes: ¡Exacto! Ya lo decía yo.', false]
    ], texto_ok: TSER.fisica, nota: NOTAS_SER.fisica },
  { id: 'banco', x: 960, y: 450, r: 170, texto: 'sentarte en el banco',
    ops: [
      ['Me sostiene, y yo descanso en él: nos somos el uno al otro', null, true],
      ['Un objeto que existe aunque yo no exista', 'Eso es mirar el banco desde ninguna parte. Pero tú estás sentado en él.', false],
      ['Si dejo de pensar en él, desaparece', 'Descartes: Bien, bien: primero el yo, luego, si acaso, el banco.', false]
    ], texto_ok: TSER.mundo, nota: NOTAS_SER.mundo }
];

class CasaScene extends EscenaBase {
  constructor() { super('casa'); }
  init() { this.yendo = false; this.bloqueado = false; this.fase = 'cuarto'; this.cosas = new Set(); }

  create() {
    this.montar({ fondo: 'casa_jardin', suelo: SUELO_CUARTO, bloques: BLOQUES_CUARTO, yo: [560, 640, 'arriba'], noche: 0.35, escala: 0.62 });
    this.vela = this.luz(345, 360, 0.6, 0.75);
    this.tweens.add({ targets: this.vela, alpha: 0.5, duration: 160, yoyo: true, repeat: -1, repeatDelay: 400 });
    this.descartes = this.npc('descartes', ...P(330, 560), 'derecha');
    this.ortega = this.personaje('ortega', ...P(760, 470), 'izquierda').setVisible(false);
    this.brillo = this.add.rectangle(...P(680, 420), 90 * K, 220 * K, 0xfff1c0, 0).setDepth(6001).setBlendMode(Phaser.BlendModes.ADD);

    this.puntos = [
      { quien: this.descartes, r: 230, texto: 'hablar con Descartes', activo: () => this.fase === 'cuarto', accion: () => this.hablarDescartes() },
      { x: 175, y: 410, r: 180, texto: 'mirar la ventana tapiada', activo: () => this.fase === 'cuarto', accion: () => this.decir([
        'Las ventanas están tapiadas con tablones. Por las rendijas entra un poco de sol y huele a hierba.',
        'Descartes: Las tapié yo. Los sentidos engañan. Aquí dentro, al menos, sé que pienso.'
      ]) },
      { x: 680, y: 520, r: 170, texto: 'abrir la puerta', activo: () => this.fase === 'puerta', accion: () => this.abrirPuerta() },
      { quien: this.ortega, r: 220, texto: 'hablar con el caballero', activo: () => this.fase === 'ortega', accion: () => this.hablarOrtega() },
      ...COSAS_JARDIN.map(c => ({ x: c.x, y: c.y, r: c.r, texto: c.texto, activo: () => this.fase === 'jardin' && !this.cosas.has(c.id), accion: () => this.cosa(c) })),
      { x: 1360, y: 380, r: 170, texto: 'abrir la verja', activo: () => this.fase === 'verja', accion: () => this.verja() }
    ];

    Sonido.iniciar();
    Sonido.callar(0.3);
    Sonido.ambiente('fuego', 0.2, 3);
    this.time.delayedCall(800, () => this.decir([
      'Una habitación cerrada. Una estufa, una vela, papeles. Las ventanas, tapiadas.',
      'Manuel: Este juego va de «Sobre la historia del ser», un texto de Ortega en el que discute con Descartes y con el idealismo.',
      'Manuel: Descartes se encerró a pensar para encontrar algo indudable. Ortega le va a abrir la puerta.'
    ], () => this.objetivo('Habla con el hombre que escribe junto a la vela.')));
  }

  hablarDescartes() {
    this.decir([
      'Descartes: Silencio, por favor. Pienso, luego existo. Esa es la única certeza que tengo.',
      'Descartes: Del mundo de ahí fuera no estoy seguro. Podría ser un sueño. Así que me quedo aquí, con mis ideas, que son claras y distintas.',
      'Llaman a la puerta. Tres golpes.',
      'Descartes: No abra. Lo de fuera es dudoso.'
    ], () => this.elegir('¿Qué haces?', Phaser.Utils.Array.Shuffle([
      { texto: 'Abrir la puerta: el mundo ya está ahí, aunque no lo haya demostrado', accion: () => { Sonido.alivio(); this.fase = 'puerta'; this.objetivo('Abre la puerta.'); } },
      { texto: 'Quedarme dentro hasta demostrar que el mundo existe', accion: () => this.decir(['Descartes: Sabia decisión. Siéntese. Tardaremos unas meditaciones.', 'Siguen llamando. Fuera se oyen pájaros, y alguien que te espera.'], () => this.hablarDescartes()) }
    ])));
  }

  abrirPuerta() {
    this.fase = 'ortega';
    this.objetivo('');
    Sonido.puerta();
    this.tweens.add({ targets: this.brillo, fillAlpha: 0.14, duration: 900 });
    this.tweens.add({ targets: this.oscuridad, fillAlpha: 0.1, duration: 1500 });
    Sonido.ambiente('fuego', 0, 2);
    Sonido.ambiente('viento', 0.12, 2);
    this.ortega.setVisible(true).setAlpha(0);
    this.tweens.add({ targets: this.ortega, alpha: 1, duration: 700 });
    this.time.delayedCall(800, () => { this.mirarA(this.ortega, this.yo); this.objetivo('Habla con el caballero de la puerta.'); });
  }

  hablarOrtega() {
    this.fase = 'pasar';
    this.decir([
      'Ortega: Buenos días. Perdone que interrumpa la meditación. Vengo a sacarlo a tomar el aire.',
      'Ortega: Este señor de la vela cree que lo primero es pensar. Yo creo que lo primero es vivir. Y vivir es estar aquí fuera, con las cosas.',
      { t: TSER.existir, nota: NOTAS_SER.existir },
      'Ortega: Salga al jardín. Mire las cosas. No como un físico ni como un idealista: como alguien que vive entre ellas.'
    ], () => {
      // Al cruzar la puerta se aparece en el arranque del camino de grava
      this.irJardin();
    });
  }

  irJardin() {
    this.bloqueado = true;
    this.cameras.main.fadeOut(600, 13, 11, 10);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.suelo = new Phaser.Geom.Polygon(SUELO_HUERTO.map(([x, y]) => new Phaser.Geom.Point(x * K, y * K)));
      this.bloques = BLOQUES_HUERTO.map(([x, y, w, h]) => new Phaser.Geom.Rectangle(x * K, y * K, w * K, h * K));
      this.npcs = this.npcs.filter(n => n !== this.descartes);
      this.yo.setPosition(...P(800, 690)).setDepth(P(800, 690)[1]);
      this.mirar(this.yo, 'derecha');
      this.ortega.setPosition(...P(880, 640));
      this.mirar(this.ortega, 'abajo');
      this.oscuridad.fillAlpha = 0;
      this.brillo.setVisible(false);
      this.descartes.setPosition(...P(700, 560));
      this.mirar(this.descartes, 'derecha');
      Sonido.ambiente('viento', 0.18, 2);
      this.cameras.main.fadeIn(800, 13, 11, 10);
      this.bloqueado = false;
      this.fase = 'jardin';
      this.decir(['Fuera hace sol. Descartes se ha asomado a la puerta, desconfiado.'], () => this.objetivo('Mira tres cosas del jardín: la flor, el pozo y el banco.'));
    });
  }

  cosa(c) {
    this.elegir('¿Qué es para ti?', Phaser.Utils.Array.Shuffle(c.ops.map(([texto, fallo, bien]) => ({ texto, accion: () => {
      if (!bien) { Sonido.extranar(); this.decir([fallo, 'Prueba otra vez: ¿cómo está eso en tu vida?']); return; }
      this.cosas.add(c.id);
      Sonido.alivio();
      this.rotulo('Me es', 44, '#8fb87a', 500);
      this.decir([{ t: c.texto_ok, nota: c.nota }], () => this.trasCosa());
    } }))));
  }

  trasCosa() {
    if (this.cosas.size < 3) { this.objetivo(this.cosas.size === 2 ? 'Te queda una cosa del jardín por mirar.' : 'Te quedan dos cosas del jardín por mirar.'); return; }
    this.fase = 'verja';
    this.decir([
      'Ortega: ¿Lo ve? El mundo no es una colección de cosas ahí fuera, ni una película dentro de su cabeza. Es lo que le afecta, lo que le importa.',
      { t: TSER.circunstancia, nota: NOTAS_SER.circunstancia },
      'Ortega: Detrás de la verja está la calle. Y la ciudad, y el país, y la época. También eso es su circunstancia.'
    ], () => this.objetivo('Abre la verja.'));
  }

  verja() {
    this.fase = 'fin';
    this.objetivo('');
    Sonido.puerta();
    this.decir([
      'La verja se abre a una calle con gente, carros y voces.',
      TSER.dar,
      'Descartes sale despacio de la habitación, parpadeando por la luz.',
      'Descartes: Hum. Tendré que revisar mis meditaciones.'
    ], () => this.elegir('Para Ortega, ¿qué es la circunstancia?', Phaser.Utils.Array.Shuffle([
      { texto: 'El mundo en cuanto me afecta e importa', accion: () => this.cierre(true) },
      { texto: 'Las cosas tal como son sin mí', accion: () => this.cierre(false) },
      { texto: 'Las ideas que tengo del mundo', accion: () => this.cierre(false) }
    ])));
  }

  cierre(bien) {
    this.decir([
      bien ? 'Ortega: Eso. «Yo soy yo y mi circunstancia, y si no la salvo a ella no me salvo yo».'
        : 'Ortega: No. La circunstancia no son las cosas sin mí, ni mis ideas: es el mundo en cuanto me es, en cuanto me afecta.',
      'Manuel: Para la PAU: ni realismo (primero las cosas) ni idealismo (primero el yo que piensa). Lo primero es la vida: yo con mi circunstancia.',
      'Manuel: Frente al «pienso, luego existo», Ortega dice «vivo, luego existo».'
    ], () => this.cartelFin('El mundo nos es, y nosotros somos al mundo.', 'Ortega lo llamó circunstancia.', 5));
  }
}
