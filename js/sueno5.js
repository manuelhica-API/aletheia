// Sueño del capítulo 5: la víspera de la PAU.
// Cinco pantallas laterales: la salida de la caverna (Platón), la habitación de la estufa
// (Descartes), el lago de Sils-Maria (Nietzsche), el mirador de la sierra (Ortega) y un camino
// donde los cuatro paisajes se juntan. Cada filósofo hace a Alex una pregunta de repaso.

const FILOSOFO_LADO = { andar: [0, 1, 2, 3], perfil: 4, frente: 5, mano: 6, sonrisa: 7 };

const SUENO_C5 = [
  { id: 'caverna', clave: 'fin_caverna', archivo: 'fin_1_caverna.jpg', tramos: [[0, 2576]], suelo: 600, escala: 0.8, x: 1000, objeto: 'hablar con el anciano' },
  { id: 'estufa', clave: 'fin_estufa', archivo: 'fin_2_estufa.jpg', tramos: [[0, 2576]], suelo: 650, escala: 0.85, x: 900, objeto: 'hablar con Descartes' },
  { id: 'lago', clave: 'fin_lago', archivo: 'fin_3_lago.jpg', tramos: [[0, 2576]], suelo: 650, escala: 0.8, x: 900, objeto: 'hablar con el paseante' },
  { id: 'mirador', clave: 'fin_mirador', archivo: 'fin_4_mirador.jpg', tramos: [[0, 2576]], suelo: 625, escala: 0.8, x: 950, objeto: 'hablar con Ortega' },
  { id: 'suma', clave: 'fin_suma', archivo: 'fin_5_suma.jpg', tramos: [[0, 2576]], suelo: 650, escala: 0.75, x: 1100, objeto: '' }
];

class SuenoC5Scene extends SuenoPantallasScene {
  constructor() { super('suenoC5'); }

  init(datos) {
    this.despues = (datos && datos.despues) || { escena: 'pauC5' };
    this.pantallas = SUENO_C5;
  }

  preload() {
    super.preload();
    [['platon_lado', 'platon_lado.png'], ['nietzsche_lado', 'nietzsche_lado.png'], ['ortega_lado', 'ortega_lado.png']].forEach(([k, f]) => {
      if (!this.textures.exists(k)) this.load.spritesheet(k, 'assets/sueno/' + f, { frameWidth: 280, frameHeight: 400 });
    });
    ['chico', 'chica'].forEach(g => {
      if (!this.textures.exists('eco_lado_' + g)) this.load.spritesheet('eco_lado_' + g, 'assets/sueno/eco_lado_' + g + '.png', { frameWidth: 280, frameHeight: 400 });
    });
  }

  create() {
    super.create();
    this.claveEco = 'eco_lado_' + (this.registry.get('genero') === 'chica' ? 'chica' : 'chico');
  }

  // ---------- Utilidades ----------
  // El filósofo de la pantalla: Platón, Descartes, Nietzsche u Ortega
  ponerFilosofo(clave, x) {
    const frente = clave === 'descartes_lado' ? DESCARTES_LADO.quieto : FILOSOFO_LADO.frente;
    this.fil = this.add.sprite(x, this.p.suelo, clave, frente).setOrigin(0.5, 0.97).setScale(this.p.escala).setDepth(9).setFlipX(clave === 'descartes_lado');
    this.filClave = clave;
    return this.fil;
  }

  fotFil(tipo) {
    if (this.filClave === 'descartes_lado') return { frente: DESCARTES_LADO.quieto, mano: DESCARTES_LADO.explicar, sonrisa: DESCARTES_LADO.hablar }[tipo];
    return FILOSOFO_LADO[tipo];
  }

  habla(lineas, alFinal) {
    if (this.fil) { this.fil.setFrame(this.fotFil('mano')); this.fil.setFlipX(this.alex.x < this.fil.x); }
    this.alex.setFlipX(this.fil && this.fil.x < this.alex.x);
    this.decir(lineas, () => {
      if (this.fil) this.fil.setFrame(this.fotFil('frente'));
      if (alFinal) alFinal();
    });
  }

  entrarComun(clave, lineas) {
    this.hecho = false;
    this.salidaB = false;
    this.fil = null;
    const p = this.p;
    this.ponerFilosofo(clave, p.x + 240);
    this.marca = this.add.circle(p.x, p.suelo - 8, 40, 0xf5d48a, 0.12).setDepth(5);
    this.tweens.add({ targets: this.marca, alpha: 0.35, scale: 1.3, duration: 900, yoyo: true, repeat: -1 });
    this.time.delayedCall(900, () => this.decir(lineas, () => {
      this.bloqueado = false;
      this.ponerObjetivo('Ve hacia lo que brilla.');
    }));
  }

  cerrarPaso() {
    this.hecho = true;
    this.bloqueado = false;
    if (this.marca) this.marca.destroy();
    if (this.fil) this.fil.setFrame(this.fotFil('sonrisa'));
    this.salidaB = true;
    this.ponerObjetivo('Sigue hacia la derecha.');
  }

  // Dos preguntas de repaso por filósofo. preguntas: [{ p, o: [[texto, bien, fallo]] }]
  repaso(preguntas, i, alAcabar) {
    if (i >= preguntas.length) { alAcabar(); return; }
    const q = preguntas[i];
    const ops = q.o.map(([texto, bien, fallo]) => ({ texto, accion: () => {
      if (!bien) { Sonido.play('fallo'); this.habla([fallo], () => this.repaso(preguntas, i, alAcabar)); return; }
      Sonido.play('acierto');
      this.repaso(preguntas, i + 1, alAcabar);
    } }));
    this.elegir(q.p, ops);
  }

  // ---------- Entradas ----------
  entrar_caverna() {
    this.entrarComun('platon_lado', [
      'Alex sueña. Está dentro de una cueva, junto a un fuego pequeño. En la pared, grabados que parecen sombras.',
      'Fuera, la luz es tan blanca que hace daño. En la boca de la cueva, un anciano con manto azul espera mirando el sol.'
    ]);
  }
  entrar_estufa() { this.entrarComun('descartes_lado', ['Una habitación de madera, caliente. Por la ventana cae la nieve. Papeles con figuras geométricas flotan en el aire, sin caer nunca.']); }
  entrar_lago() { this.entrarComun('nietzsche_lado', ['Un lago quieto entre montañas. Junto a una gran roca con forma de pirámide, un hombre con bigote y bastón pasea mirando el agua.']); }
  entrar_mirador() { this.entrarComun('ortega_lado', ['El mirador de la sierra, al amanecer. Abajo, entre la niebla, El Escorial. Ortega está apoyado en el muro de piedra.']); }

  entrar_suma() {
    this.hecho = true;
    this.terminado = false;
    this.fil = null;
    const p = this.p, base = this.ancho - 1060, d = 190;
    this.grupo = [
      this.add.sprite(base, p.suelo, 'platon_lado', FILOSOFO_LADO.frente),
      this.add.sprite(base + d, p.suelo, 'descartes_lado', DESCARTES_LADO.quieto),
      this.add.sprite(base + 2 * d, p.suelo, 'nietzsche_lado', FILOSOFO_LADO.frente),
      this.add.sprite(base + 3 * d, p.suelo, 'ortega_lado', FILOSOFO_LADO.frente)
    ].map(s => s.setOrigin(0.5, 0.97).setScale(p.escala).setDepth(9));
    this.eco = this.add.sprite(base + 4 * d + 20, p.suelo, this.claveEco, 5).setOrigin(0.5, 0.97).setScale(p.escala).setDepth(9).setFlipX(true);
    this.time.delayedCall(900, () => this.decir([
      'Un solo camino que atraviesa los cuatro paisajes: la cueva, la habitación de la estufa, el lago, la sierra. No hay costuras. Es el mismo amanecer.',
      'Al fondo, esperándote, están los cuatro. Y Eco.'
    ], () => { this.bloqueado = false; this.ponerObjetivo('Camina hacia ellos.'); }));
  }

  // ---------- Acciones ----------
  usar() {
    if (this.hecho) return;
    this.bloqueado = true;
    this.pararAlex();
    this['usar_' + this.p.id]();
  }

  usar_caverna() {
    this.habla([
      'Anciano: Has salido de la cueva. Al principio la luz ciega, ¿verdad? Luego, poco a poco, se empiezan a ver las cosas.',
      'Anciano: Dentro, los prisioneros llaman realidad a las sombras. Las ven pasar, las nombran, hasta apuestan a cuál vendrá después.',
      'Alex: Como con ATLAS. Una pantalla que nos enseña sombras a la medida de cada uno.'
    ], () => this.repaso([
      { p: '¿Qué representan las sombras de la caverna?', o: [
        ['El mundo de las Ideas, que es eterno', false, 'Anciano: No. Las Ideas son lo que está fuera, a la luz del sol. Las sombras son lo más pobre.'],
        ['Las apariencias que tomamos por la realidad', true],
        ['Los recuerdos que el alma trae de otra vida', false, 'Anciano: Eso es la reminiscencia. Las sombras son otra cosa: lo que se ve sin pensar.']
      ] },
      { p: '¿Y qué es el sol, fuera de la caverna?', o: [
        ['La Idea de Bien, que hace visible todo lo demás', true],
        ['El fuego que proyecta las sombras en la pared', false, 'Anciano: El fuego está dentro y es artificial. El sol es lo que ilumina de verdad.'],
        ['La opinión de la mayoría de la gente', false, 'Anciano: La opinión es justo lo que hay dentro. El sol es lo que se alcanza con esfuerzo.']
      ] }
    ], 0, () => this.habla([
      'Anciano: Y el que sale tiene que volver a bajar, a contárselo a los demás. Aunque se rían de él.',
      'Anciano: Tú ya has bajado. Sigue.'
    ], () => this.cerrarPaso())));
  }

  usar_estufa() {
    this.habla([
      'Descartes: Otra vez tú. La última vez dudábamos de todo, ¿te acuerdas? De los sentidos, de los sueños, hasta de las sumas.',
      'Descartes: Me han contado que tu genio maligno tenía nombre y servidores. Y que ni siquiera tuvo que engañarte: te dio lo que querías oír.'
    ], () => this.repaso([
      { p: '¿Qué es lo único que ni el genio maligno más poderoso podría quitarte?', o: [
        ['La seguridad de que el mundo exterior existe', false, 'Descartes: Del mundo puedo dudar. El genio podría inventármelo entero.'],
        ['Las verdades de las matemáticas', false, 'Descartes: Hasta de que dos y tres sean cinco puede hacerme dudar el genio.'],
        ['Que, mientras dudo, pienso; y si pienso, existo', true]
      ] },
      { p: '¿Cuál es la primera regla de mi método?', o: [
        ['No admitir como verdadero nada que no sea evidente', true],
        ['Dividir cada dificultad en tantas partes como se pueda', false, 'Descartes: Esa es la segunda: el análisis. La primera es la evidencia.'],
        ['Hacer recuentos tan completos que no se omita nada', false, 'Descartes: Esa es la última: la enumeración. La primera es la evidencia.']
      ] }
    ], 0, () => this.habla([
      'Descartes: Evidencia. Claro y distinto. Mañana, en el examen, no escribas nada que no hayas entendido tú.',
      'Descartes: Y ahora vete. Tengo frío, aunque la estufa esté encendida.'
    ], () => this.cerrarPaso())));
  }

  usar_lago() {
    this.habla([
      'Paseante: Llegas a la roca. Aquí se me ocurrió la idea más pesada que he tenido nunca.',
      'Paseante: Friedrich Nietzsche. Y tú eres el que no quiso arrodillarse ante el nuevo dios de las pantallas. Bien.'
    ], () => this.repaso([
      { p: 'Junto a esta roca pensé el eterno retorno. ¿Qué te pregunta?', o: [
        ['Si Dios volverá a nacer cuando la humanidad lo necesite', false, 'Nietzsche: ¡Dios ha muerto! No vuelve. Lo que vuelve es otra cosa.'],
        ['Si querrías vivir tu vida otra vez, igual, una y otra vez', true],
        ['Si la historia avanza siempre hacia algo mejor', false, 'Nietzsche: Eso es fe en el progreso: otra sombra de Dios. El retorno es un círculo.']
      ] },
      { p: 'Muerto Dios, ¿qué hace el superhombre?', o: [
        ['Busca otro dios más fuerte al que obedecer', false, 'Nietzsche: Eso es lo que hacéis con vuestras máquinas. Justo lo contrario.'],
        ['Acepta que nada vale nada y se rinde', false, 'Nietzsche: Eso es el nihilismo pasivo. El superhombre lo atraviesa.'],
        ['Crea sus propios valores y dice sí a la vida', true]
      ] }
    ], 0, () => this.habla([
      'Nietzsche: Crear. No obedecer, ni a Dios, ni a la razón, ni a la máquina. Crear.',
      'Nietzsche: Mañana, cuando escribas, que sea tu voz. Aunque tiemble.'
    ], () => this.cerrarPaso())));
  }

  usar_mirador() {
    this.habla([
      'Ortega: Otra vez en un mirador. Ya sabes que no hay otro modo de mirar el mundo: siempre desde algún sitio.',
      'Ortega: El martes hicisteis algo muy orteguiano. Cuatro puntos de vista, y ninguno sobraba.'
    ], () => this.repaso([
      { p: '¿Cómo se llega a la verdad, según mi perspectivismo?', o: [
        ['Articulando lo que ve cada uno desde su sitio', true],
        ['Aceptando que cada uno tiene la suya y ya está', false, 'Ortega: Eso es relativismo. Sería renunciar a la verdad.'],
        ['Buscando un punto de vista desde ninguna parte', false, 'Ortega: Ese punto de vista no existe. Es la utopía del racionalismo.']
      ] },
      { p: '«Yo soy yo y mi circunstancia...»', o: [
        ['...y por eso nada de lo que hago depende de mí', false, 'Ortega: Al contrario. La circunstancia no decide por mí: me pide que decida.'],
        ['...y si no la salvo a ella no me salvo yo', true],
        ['...y la circunstancia es lo único real', false, 'Ortega: Ni el yo solo ni las cosas solas. Lo real es la vida: yo con mis cosas.']
      ] }
    ], 0, () => this.habla([
      'Ortega: Tu circunstancia, mañana, es un aula, un folio en blanco y un texto. Sálvala.',
      'Ortega: Ven. Al final del camino te esperan.'
    ], () => this.cerrarPaso())));
  }

  // ---------- Los cuatro juntos ----------
  llegarFinal() {
    this.bloqueado = true;
    this.pararAlex();
    this.alex.setFlipX(false);
    const [platon, descartes, nietzsche, ortega] = this.grupo;
    this.decir([
      'Platón: Yo te enseñé a desconfiar de las sombras.',
      'Descartes: Yo, a no aceptar nada que no fuera evidente para ti.',
      'Nietzsche: Yo, a no arrodillarte ante ningún dios nuevo.',
      'Ortega: Y yo, a mirar desde tu sitio y a juntar tu mirada con la de los demás.',
      'Platón: No estamos de acuerdo en casi nada, ¿sabes?',
      'Nietzsche: En nada.',
      'Ortega: Por eso hace falta escucharnos a todos.'
    ], () => {
      [platon, nietzsche, ortega].forEach(s => s.setFrame(FILOSOFO_LADO.sonrisa));
      descartes.setFrame(DESCARTES_LADO.hablar);
      this.eco.setFrame(6);
      this.decir([
        'Eco da un paso adelante. Lleva la sudadera gris con el «?» en el pecho.',
        'Eco: Yo me voy a quedar aquí. Ya no me necesitas para hacer preguntas: las haces tú solo.',
        'Eco: Una cosa antes de irme. Mañana te van a preguntar quién eres en cada línea que escribas. ¿Qué vas a contestar?'
      ], () => this.preguntaFinal());
    });
  }

  preguntaFinal() {
    // No hay respuesta mala: es la de Alex
    this.elegir('Eco te mira. ¿Quién eres?', [
      { texto: 'Alguien que todavía está aprendiendo a mirar.', accion: () => this.final('mirar') },
      { texto: 'Alex. El de antes y el de ahora, los dos.', accion: () => this.final('ambos') },
      { texto: 'No lo sé del todo. Pero lo voy a decidir yo.', accion: () => this.final('decidir') }
    ]);
  }

  final(tipo) {
    const r = this.registry;
    r.set('c5_quien', tipo);
    Sonido.play('superado');
    if (!r.get('c5_suenoPuntos')) { r.set('c5_suenoPuntos', true); Estado.sumarNota(r, 'teoria', 0.5); Estado.sumarNota(r, 'memoria', 0.5); }
    this.eco.setFrame(7);
    const blanco = this.add.rectangle(0, 0, this.ancho, 720, 0xfffbe8, 0).setOrigin(0).setDepth(30);
    this.decir([
      { mirar: 'Eco: Mirar ya es mucho. Casi nadie lo hace.', ambos: 'Eco: Los dos. Me gusta. A mí no me borraste: me llevaste contigo.', decidir: 'Eco: Esa es la mejor respuesta que podías dar. Es la única que nadie puede dar por ti.' }[tipo],
      'Eco sonríe y echa a andar por el camino, hacia la cueva. Los cuatro filósofos se van cada uno por su lado, discutiendo.',
      'El sol sale del todo sobre los cuatro paisajes.'
    ], () => this.tweens.add({ targets: blanco, fillAlpha: 1, duration: 1800, onComplete: () => this.despertar() }));
  }

  despertar() {
    this.registry.set('c5_sueno', true);
    this.cameras.main.fadeOut(900, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('rotulo', { titulo: 'El día de la PAU', subtitulo: 'Facultad de Filosofía y Letras · 8:30', despues: { escena: this.despues.escena, datos: this.despues.datos } }));
  }

  puntoCercano() {
    const x = this.alex.x, p = this.p;
    if (p.id === 'suma') {
      if (!this.bloqueado && !this.terminado && x > this.ancho - 1250) { return { texto: 'hablar con ellos', accion: () => { this.terminado = true; this.llegarFinal(); } }; }
      return null;
    }
    if (!this.hecho && p.objeto && Math.abs(x - p.x) < 110) return { texto: p.objeto, accion: () => this.usar() };
    if (this.salidaB && x > this.ancho - 280) return { texto: 'seguir', accion: () => { this.salidaB = false; this.pasar(); } };
    return null;
  }
}
