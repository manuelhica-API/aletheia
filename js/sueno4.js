// Sueño del capítulo 4: «La circunstancia».
// Seis pantallas en vista lateral. Alex camina con el joven Ortega desde el bosque de
// La Herrería (El Escorial, donde nace «yo soy yo y mi circunstancia») hasta un amanecer
// sobre la sierra, pasando por el Madrid de los años 20, una tertulia y la sala de las creencias.

const ORTEGA_LADO = { andar: [0, 1, 2, 3], perfil: 4, frente: 5, mano: 6, sonrisa: 7 };

const SUENO_C4 = [
  { id: 'herreria', clave: 'ort_herreria', archivo: 'ort_1_herreria.jpg', tramos: [[0, 2576]], suelo: 628, escala: 0.5, x: 1050, objeto: 'hablar con el hombre del libro' },
  { id: 'silla', clave: 'ort_silla', archivo: 'ort_2_silla.jpg', tramos: [[0, 2576]], suelo: 612, escala: 0.5, x: 1150, objeto: 'mirar el valle con Ortega' },
  { id: 'madrid', clave: 'ort_madrid', archivo: 'ort_3_madrid.jpg', tramos: [[0, 2576]], suelo: 608, escala: 0.48, x: 950, objeto: 'mirar el quiosco' },
  { id: 'tertulia', clave: 'ort_tertulia', archivo: 'ort_4_tertulia.jpg', tramos: [[0, 2576]], suelo: 660, escala: 0.55, x: 860, objeto: 'sentarte a la mesa' },
  { id: 'creencias', clave: 'ort_creencias', archivo: 'ort_5_creencias.jpg', tramos: [[0, 2576]], suelo: 640, escala: 0.55, x: 860, objeto: 'tocar los papeles' },
  { id: 'amanecer', clave: 'ort_amanecer', archivo: 'ort_6_amanecer.jpg', tramos: [[0, 2576]], suelo: 615, escala: 0.5, x: 1000, objeto: '' }
];

class SuenoC4Scene extends SuenoPantallasScene {
  constructor() { super('suenoC4'); }

  init(datos) {
    this.despues = (datos && datos.despues) || { escena: 'finC4' };
    this.pantallas = SUENO_C4;
  }

  preload() {
    super.preload();
    if (!this.textures.exists('ortega_lado')) this.load.spritesheet('ortega_lado', 'assets/sueno/ortega_lado.png', { frameWidth: 280, frameHeight: 400 });
    ['chico', 'chica'].forEach(g => {
      if (!this.textures.exists('eco_lado_' + g)) this.load.spritesheet('eco_lado_' + g, 'assets/sueno/eco_lado_' + g + '.png', { frameWidth: 280, frameHeight: 400 });
    });
  }

  create() {
    super.create();
    const g = this.registry.get('genero') === 'chica' ? 'chica' : 'chico';
    this.claveEco = 'eco_lado_' + g;
    if (!this.anims.exists('ortega-andar')) {
      this.anims.create({ key: 'ortega-andar', frames: this.anims.generateFrameNumbers('ortega_lado', { frames: ORTEGA_LADO.andar }), frameRate: 7, repeat: -1 });
    }
  }

  // ---------- Utilidades ----------
  ponerOrtega(x, frame = ORTEGA_LADO.frente) {
    this.ortega = this.add.sprite(x, this.p.suelo, 'ortega_lado', frame).setOrigin(0.5, 0.97).setScale(this.p.escala).setDepth(9);
    return this.ortega;
  }

  hablaOrtega(lineas, alFinal) {
    if (this.ortega) { this.ortega.anims.stop(); this.ortega.setFrame(ORTEGA_LADO.mano); this.ortega.setFlipX(this.alex.x < this.ortega.x); }
    this.alex.setFlipX(this.ortega && this.ortega.x < this.alex.x);
    this.decir(lineas, () => {
      if (this.ortega) this.ortega.setFrame(ORTEGA_LADO.frente);
      if (alFinal) alFinal();
    });
  }

  entrarComun(lineas, conOrtega = true) {
    this.hecho = false;
    this.salidaB = false;
    this.ortega = null;
    const p = this.p;
    if (conOrtega) this.ponerOrtega(p.x + 150);
    if (p.objeto) {
      this.marca = this.add.circle(p.x, p.suelo - 8, 40, 0xf5d48a, 0.12).setDepth(5);
      this.tweens.add({ targets: this.marca, alpha: 0.35, scale: 1.3, duration: 900, yoyo: true, repeat: -1 });
    }
    this.time.delayedCall(900, () => this.decir(lineas, () => {
      this.bloqueado = false;
      this.ponerObjetivo(p.objeto ? 'Ve hacia lo que brilla.' : 'Camina hacia el borde.');
    }));
  }

  cerrarPaso() {
    this.hecho = true;
    this.bloqueado = false;
    if (this.marca) this.marca.destroy();
    this.salidaB = true;
    this.ponerObjetivo('Sigue hacia la derecha.');
  }

  // Pregunta de cada pantalla. opciones: [[texto, bien, respuestaSiFalla]]
  preguntar(pregunta, opciones, alAcertar) {
    this.elegir(pregunta, opciones.map(([texto, bien, fallo]) => ({ texto, accion: () => {
      if (!bien) { Sonido.play('fallo'); this.hablaOrtega([fallo], () => this.preguntar(pregunta, opciones, alAcertar)); return; }
      Sonido.play('acierto');
      alAcertar();
    } })));
  }

  // ---------- Entradas ----------
  entrar_herreria() {
    this.entrarComun([
      'Alex sueña. Un bosque de robles, dorado de otoño. Niebla baja entre los troncos. Al fondo, enorme y gris, el monasterio de El Escorial.',
      'Bajo un roble, un hombre joven con traje oscuro lee un libro. Levanta la vista como si te estuviera esperando.'
    ]);
  }
  entrar_silla() { this.entrarComun(['Una roca de granito con escalones tallados. Desde arriba, El Escorial se ve pequeño, como un juguete en el valle.']); }
  entrar_madrid() { this.entrarComun(['Una calle de Madrid. Tranvías, farolas, carteles de cine. Por la ropa de la gente, debe de ser 1923.']); }
  entrar_tertulia() { this.entrarComun(['Un café con espejos y humo. En la mesa del centro, libros abiertos, tazas y periódicos. Nadie lleva móvil.']); }
  entrar_creencias() {
    this.entrarComun([
      'Un pasillo azul, sin techo. Por el aire vuelan papeles escritos: ideas, teorías, opiniones.',
      'El suelo, en cambio, son las baldosas de una casa de siempre. Tan familiares que Alex no las había mirado hasta ahora.',
      'Al fondo, apoyado en la pared, alguien con una sudadera gris y un «?» cosido en el pecho: Eco.'
    ], false);
    this.eco = this.add.sprite(this.p.x + 170, this.p.suelo, this.claveEco, 5).setOrigin(0.5, 0.97).setScale(this.p.escala).setDepth(9).setFlipX(true);
  }
  entrar_amanecer() {
    this.hecho = true;
    this.terminado = false;
    this.ortega = null;
    this.ponerOrtega(this.ancho - 560, ORTEGA_LADO.perfil).setFlipX(true);
    this.eco = this.add.sprite(this.ancho - 420, this.p.suelo, this.claveEco, 4).setOrigin(0.5, 0.97).setScale(this.p.escala).setDepth(9).setFlipX(true);
    this.time.delayedCall(900, () => this.decir([
      'La cima de la sierra, sobre un mar de nubes. Amanece.',
      'Ortega y Eco esperan junto a un poste de madera del que salen caminos hacia todas partes.'
    ], () => { this.bloqueado = false; this.ponerObjetivo('Camina hacia ellos.'); }));
  }

  // ---------- Acciones ----------
  usar() {
    if (this.hecho) return;
    this.bloqueado = true;
    this.pararAlex();
    this['usar_' + this.p.id]();
  }

  usar_herreria() {
    this.hablaOrtega([
      'Ortega: Buenos días. Me llamo José Ortega y Gasset. Estoy escribiendo un libro sobre el Quijote. Bueno: sobre España. Bueno: sobre mí.',
      'Ortega: Este bosque es mi circunstancia. Lo que está alrededor de mí: «circum-stantia». Los robles, El Escorial, esta España triste de después del 98.',
      'Ortega: No lo he elegido. Pero es lo mío. Y he escrito aquí una frase que quizá te suene.'
    ], () => this.preguntar('«Yo soy yo y mi circunstancia, y si no la salvo a ella...»', [
      ['...tampoco importa, porque no la he elegido', false, 'Ortega: No la elegí, cierto. Pero vivo en ella. Desentenderme sería abandonarme a mí mismo.'],
      ['...no me salvo yo', true],
      ['...me salvo yo igual, porque el yo es lo primero', false, 'Ortega: Eso diría Descartes. Pero un yo sin mundo no existe: yo soy con mis cosas.']
    ], () => this.hablaOrtega([
      'Ortega: Eso. Yo no soy solo «yo». Soy yo y lo que me rodea, a la vez. Si no me ocupo de mi circunstancia, me pierdo.',
      'Ortega: Ven. Subamos a la roca. Desde arriba se ve mejor... o, mejor dicho, se ve otra cosa.'
    ], () => this.cerrarPaso())));
  }

  usar_silla() {
    this.hablaOrtega([
      'Ortega: Mira el monasterio. Desde aquí parece de juguete. Desde la puerta, una montaña de piedra. Las dos vistas son verdad.',
      'Ortega: La vida es así: siempre desde un sitio. Y además, no nos la dan hecha. Tenemos que hacerla nosotros, a cada momento.',
      'Ortega: Un árbol es árbol sin esfuerzo. El hombre, en cambio, tiene que decidir lo que va a ser.'
    ], () => this.preguntar('Para Ortega, ¿qué es la vida?', [
      ['Un destino ya escrito, que solo hay que cumplir', false, 'Ortega: Si estuviera escrita, no habría que vivirla. Bastaría con leerla.'],
      ['Una sustancia fija, como el alma de Platón', false, 'Ortega: El hombre no tiene naturaleza, como una piedra. Tiene historia.'],
      ['Un quehacer: tener que decidir lo que voy a ser', true]
    ], () => {
      this.desbloquear(['realidad_radical']);
      this.hablaOrtega([
        'Ortega: Un quehacer. Libertad, pero dentro de una circunstancia. Nunca libertad en el vacío.'
      ], () => this.cerrarPaso());
    }));
  }

  usar_madrid() {
    this.hablaOrtega([
      'En el quiosco, el primer número de una revista recién impresa: «Revista de Occidente».',
      'Ortega: La he fundado este año. Y este año también he publicado «El tema de nuestro tiempo».',
      'Ortega: Desde Descartes, Europa ha confiado en una razón pura, igual para todos, fuera del tiempo. Sirve para los astros. No sirve para la vida.',
      'Ortega: Pero tampoco quiero tirar la razón por la ventana, como hacen algunos. Eso sería peor.'
    ], () => this.preguntar('¿Qué propone Ortega frente al racionalismo?', [
      ['Una razón vital, que piense la vida desde dentro', true],
      ['Abandonar la razón y fiarse solo del instinto', false, 'Ortega: Mi doctrina no va contra la razón. Va contra el racionalismo.'],
      ['Una razón aún más pura, sin perspectivas', false, 'Ortega: Eso es lo que critico. Una razón desde ningún sitio es una razón de nadie.']
    ], () => this.hablaOrtega([
      'Ortega: Razón vital. Y como el hombre no tiene naturaleza sino historia, razón histórica: entender cada cosa contando cómo ha llegado a ser.',
      'Ortega: Vamos al café. Allí te espera gente.'
    ], () => this.cerrarPaso())));
  }

  usar_tertulia() {
    this.hablaOrtega([
      'Ortega se sienta y te señala una silla. Alex le cuenta, a trompicones, lo de ATLAS: los paisajes a medida, los repasos, la mañana de la PAU.',
      'Ortega remueve el café un buen rato.',
      'Ortega: En mi tiempo temíamos a las masas: gente que no quiere pensar por sí misma y exige que todo se le dé hecho.',
      'Ortega: Vuestra máquina hace algo más fino: le da a cada uno la sensación de ser único... mientras piensa lo mismo que estaba previsto.',
      'Ortega: Cada generación tiene su tema, su misión. Quizá la vuestra sea esa: volver a mirar desde vuestro sitio, y juntar las miradas.'
    ], () => this.preguntar('Para Ortega, ¿qué es una generación?', [
      ['Personas nacidas exactamente el mismo año', false, 'Ortega: No es cosa de fechas exactas. Es cosa de sensibilidad.'],
      ['Un grupo con la misma sensibilidad ante el mundo y una misión', true],
      ['Los que piensan lo mismo en política', false, 'Ortega: Dentro de una generación se discute muchísimo. Lo común es el momento, no las opiniones.']
    ], () => this.hablaOrtega([
      'Ortega: Eso. Y fíjate: no todos la ven a la vez. Unos van delante. El resto les sigue... o no.',
      'Ortega: Sigue sin mí un trecho. Alguien que conoces te espera en un sitio raro.'
    ], () => this.cerrarPaso())));
  }

  usar_creencias() {
    const items = [
      ['Que el suelo te va a sostener al dar el próximo paso', 'creencia'],
      ['Una teoría sobre Ortega que leíste anoche', 'idea'],
      ['Que mañana saldrá el sol', 'creencia'],
      ['Una opinión sobre la PAU que discutiste con Carla', 'idea']
    ];
    this.eco.setFrame(6);
    this.decir([
      'Eco: Hola otra vez. Ortega distinguía entre ideas y creencias. Las ideas las tenemos: se nos ocurren, las discutimos. Son estos papeles que vuelan.',
      'Eco: En las creencias, en cambio, estamos. Son el suelo. Ni las pensamos: contamos con ellas.',
      'Eco: Clasifica conmigo. ¿Papel o suelo?'
    ], () => this.clasificar(items, 0));
  }

  clasificar(items, i) {
    if (i >= items.length) { this.finCreencias(); return; }
    const [texto, tipo] = items[i];
    const ops = [
      { texto: 'Idea: un papel que vuela', accion: () => this.respuestaCreencia(items, i, tipo === 'idea') },
      { texto: 'Creencia: el suelo que piso', accion: () => this.respuestaCreencia(items, i, tipo === 'creencia') }
    ];
    this.elegir('«' + texto + '»', i % 2 ? ops.reverse() : ops);
  }

  respuestaCreencia(items, i, bien) {
    if (!bien) { Sonido.play('fallo'); this.decir(['Eco: Piénsalo: ¿lo discutes, o simplemente cuentas con ello sin darte cuenta?'], () => this.clasificar(items, i)); return; }
    Sonido.play('acierto');
    this.clasificar(items, i + 1);
  }

  finCreencias() {
    this.eco.setFrame(5);
    this.decir([
      'Eco: ¿Y ATLAS? Al principio era una idea: una herramienta nueva, que se discutía.',
      'Eco: Ahora es suelo. Nadie lo piensa: se cuenta con él, como con la luz o el agua. Por eso es tan difícil de ver.',
      'Eco: Cuando una creencia se rompe, debajo queda un hueco. Y es en ese hueco donde se empieza a pensar.'
    ], () => this.elegir('«Las ideas se tienen; en las creencias...»', [
      { texto: '...se discute', accion: () => { Sonido.play('fallo'); this.decir(['Eco: Las que se discuten son las ideas.'], () => this.finCreencias()); } },
      { texto: '...se duda', accion: () => { Sonido.play('fallo'); this.decir(['Eco: Si ya dudas de ella, ha dejado de ser creencia.'], () => this.finCreencias()); } },
      { texto: '...se está', accion: () => {
        Sonido.play('acierto');
        this.eco.setFrame(7);
        this.decir(['Eco: Se está. Mañana vas a enseñarles a todos el suelo que pisan. Ven, que amanece.'], () => this.cerrarPaso());
      } }
    ]));
  }

  // ---------- El amanecer ----------
  llegarFinal() {
    const r = this.registry;
    this.bloqueado = true;
    this.pararAlex();
    this.ortega.setFrame(ORTEGA_LADO.frente);
    this.eco.setFrame(5);
    this.decir([
      'Ortega: Desde aquí arriba se ven todos los caminos. Pero solo se puede andar uno cada vez.',
      'Ortega: La verdad entera no la tiene nadie. Ni yo, ni tu profesor, ni tu máquina. Se teje juntando lo que cada uno ve desde su sitio.',
      'Eco: Lo que ve Carla, lo que ve Lucía, lo que ve Tomás. Hasta lo que ve Irene. Y lo que ves tú.'
    ], () => this.preguntaFinal());
  }

  preguntaFinal() {
    this.elegir('Ortega te mira: «¿Y qué vas a hacer con tu máquina?»', [
      { texto: 'Destruirla. Sin ATLAS, todos libres.', accion: () => { Sonido.play('fallo'); this.decir([
        'Ortega: ¿Y después? Mañana alguien fabricaría otra. Destruir no enseña a mirar.'
      ], () => this.preguntaFinal()); } },
      { texto: 'Enseñar a todos lo que hace, y que cada uno decida cómo usarla.', accion: () => this.final() },
      { texto: 'Nada. Cada uno tiene su verdad.', accion: () => { Sonido.play('fallo'); this.decir([
        'Ortega: Eso es renunciar a la verdad para no complicarse la vida. Relativismo con buena conciencia.'
      ], () => this.preguntaFinal()); } }
    ]);
  }

  final() {
    const r = this.registry;
    Sonido.play('superado');
    if (!r.get('c4_suenoPuntos')) { r.set('c4_suenoPuntos', true); Estado.sumarNota(r, 'teoria', 0.5); }
    this.desbloquear(['circunstancia']);
    if (TEXTOS.orte_relativismo && Estado.anadirALista(r, 'textos', 'orte_relativismo')) {
      Estado.marcarNuevo(r, 'textos', 'orte_relativismo'); Estado.avisar(r, 'Texto nuevo: ' + TEXTOS.orte_relativismo.ref);
    }
    this.ortega.setFrame(ORTEGA_LADO.sonrisa);
    this.eco.setFrame(7);
    const blanco = this.add.rectangle(0, 0, this.ancho, 720, 0xfffbe8, 0).setOrigin(0).setDepth(30);
    this.decir([
      'Ortega: Eso. Ni una verdad impuesta desde ninguna parte, ni cada uno encerrado en la suya. Mirar, juntar, decidir.',
      'Ortega se despide con una leve inclinación y echa a andar por uno de los caminos. Eco por otro.',
      'El sol sale del todo. Alex elige un camino. El suyo.'
    ], () => this.tweens.add({ targets: blanco, fillAlpha: 1, duration: 1800, onComplete: () => this.despertarC4() }));
  }

  despertarC4() {
    this.registry.set('c4_sueno', true);
    this.cameras.main.fadeOut(900, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start(this.despues.escena, this.despues.datos));
  }

  puntoCercano() {
    const x = this.alex.x, p = this.p;
    if (p.id === 'amanecer') {
      if (!this.bloqueado && !this.terminado && x > this.ancho - 760) { return { texto: 'hablar con ellos', accion: () => { this.terminado = true; this.llegarFinal(); } }; }
      return null;
    }
    if (!this.hecho && p.objeto && Math.abs(x - p.x) < 110) return { texto: p.objeto, accion: () => this.usar() };
    if (this.salidaB && x > this.ancho - 280) return { texto: 'seguir', accion: () => { this.salidaB = false; this.pasar(); } };
    return null;
  }
}
