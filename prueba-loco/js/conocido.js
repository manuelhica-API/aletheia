// §355 «El origen de nuestro concepto de "conocimiento"» (La gaya ciencia)
// Tu habitación, de noche. Primero, lo extraño se reduce a lo conocido. Después, lo conocido se vuelve extraño.
// Traducción del pasaje: propia, a partir del original alemán (1887, dominio público).

const T355 = {
  calle: 'Tomo esta explicación de la calle. Oí a alguien del pueblo decir: «¡Me ha reconocido!».',
  pregunta: 'Y me pregunté: ¿qué entiende el pueblo, en realidad, por conocimiento? ¿Qué quiere cuando quiere «conocimiento»? Nada más que esto: que algo extraño se reduzca a algo conocido.',
  filosofos: 'Y nosotros, los filósofos, ¿hemos entendido por conocimiento algo más? Lo conocido, es decir: aquello a lo que estamos acostumbrados, de modo que ya no nos asombra; nuestra vida diaria, alguna regla en la que estamos metidos, todo aquello en lo que nos sentimos en casa.',
  miedo: '¿No será el instinto del miedo el que nos manda conocer? ¿No será el júbilo del que conoce precisamente el júbilo de haber recuperado el sentimiento de seguridad?',
  idea: 'Aquel filósofo se figuró que el mundo estaba «conocido» cuando lo hubo reducido a la «idea». ¡Ay! ¿No fue así porque la «idea» le era tan conocida, tan habitual? ¿Porque ya apenas le tenía miedo a la «idea»?',
  contentos: 'Cuando encuentran en las cosas, bajo las cosas, tras las cosas, algo que por desgracia nos es muy conocido, por ejemplo nuestra tabla de multiplicar, o nuestra lógica, o nuestro querer y desear, ¡qué felices se ponen enseguida! Porque «lo conocido está conocido»: en eso están todos de acuerdo.',
  interior: 'Incluso los más prudentes creen que lo conocido es, al menos, más fácil de conocer que lo extraño. Que el método exige, por ejemplo, partir del «mundo interior», de los «hechos de la conciencia», porque es el mundo que nos es más conocido.',
  error: '¡Error de errores! Lo conocido es lo habitual, y lo habitual es lo más difícil de «conocer», es decir, de ver como problema, es decir, de ver como extraño, como lejano, como «fuera de nosotros».',
  ciencias: 'La gran seguridad de las ciencias naturales, comparada con la psicología y con la crítica de los elementos de la conciencia, se basa precisamente en que toman lo extraño como objeto. En cambio, querer tomar como objeto lo que no es extraño es algo casi contradictorio y absurdo.'
};

const NOTAS_355 = {
  calle: 'El juego de palabras está en alemán: «erkennen» es conocer y también reconocer a alguien. Nietzsche parte del uso más corriente: conocer es reconocer, identificar algo que ya sabíamos.',
  pregunta: 'La tesis del texto: conocer es reducir lo extraño a lo conocido. No descubrimos nada nuevo: lo traducimos a lo de siempre.',
  miedo: 'Aquí aparece el motivo oculto: el miedo. Conocer sería una forma de tranquilizarnos, igual que en el §110 los errores útiles nos servían para sobrevivir.',
  idea: '«Aquel filósofo» es Platón. Para Nietzsche, reducir el mundo cambiante a Ideas eternas no es descubrir la verdad, sino buscar refugio en algo que no da miedo porque no cambia.',
  interior: '«Los más prudentes» apunta a Descartes: el método empieza por la conciencia, por el «pienso», porque parece lo más seguro y lo más cercano. Nietzsche lo llama el error de los errores.',
  error: 'Lo más cercano es lo más difícil de ver: no lo vemos como problema porque estamos acostumbrados. Para conocer de verdad hay que extrañarse, asombrarse.',
  ciencias: 'Las ciencias naturales van bien porque miran lo extraño, lo de fuera. Estudiar la propia conciencia es casi imposible: es demasiado nuestra, demasiado habitual.'
};

const SUELO_HABITACION = [[380, 768], [380, 560], [705, 560], [712, 400], [1155, 400], [1165, 648], [1222, 652], [1222, 768]];
// Muebles: escritorio, silla, caja de leña, libros del suelo, butaca, libros de delante y la puerta abierta
const BLOQUES_HABITACION = [[855, 300, 290, 165], [955, 360, 110, 160], [770, 370, 95, 85], [815, 450, 70, 45], [450, 650, 165, 110], [620, 690, 115, 75], [905, 570, 200, 200]];

// Lo extraño de la noche y su explicación conocida
const RAREZAS = [
  { id: 'ventana', x: 720, y: 440, marca: [720, 250], texto: 'mirar la ventana',
    susto: 'Algo golpea el cristal desde fuera. Toc. Toc. Toc.',
    opciones: ['Es la rama del almendro, que roza el cristal con el viento, como cada noche', 'No lo sé: algo golpea desde fuera y no consigo verlo'],
    conocido: 'Ah. La rama del almendro. Claro.' },
  { id: 'abrigo', x: 300, y: 660, marca: [235, 560], texto: 'mirar junto al armario',
    susto: 'Junto al armario hay una figura alta, quieta, con sombrero. No se mueve.',
    opciones: ['Una silueta que no reconozco y que no se mueve', 'Es mi abrigo, colgado en el perchero con el sombrero encima'],
    conocido: 'Ah. Tu abrigo y tu sombrero. Solo eso.' },
  { id: 'mesa', x: 1000, y: 480, marca: [1080, 290], texto: 'mirar la mesa',
    susto: 'Una sombra enorme se mueve por la pared, encima de la mesa.',
    opciones: ['Es la llama del quinqué, que tiembla con la corriente de la puerta', 'Una sombra que se mueve sola, sin que nada la proyecte'],
    conocido: 'Ah. El quinqué. La llama tiembla y la sombra baila.' }
];

// Lo conocido que hay que volver extraño
const EXTRANAR = [
  { id: 'cama', x: 580, y: 580, marca: [560, 400], texto: 'mirar la cama',
    extrano: 'Un cajón de madera donde cada noche dejas de existir durante horas', conocido: 'Mi cama de siempre, con la colcha de cuadros que me regalaron' },
  { id: 'ventana', x: 720, y: 440, marca: [720, 250], texto: 'mirar la ventana',
    extrano: 'Un agujero en la pared tapado con arena fundida', conocido: 'La ventana de mi cuarto, la que abro todas las mañanas para ventilar' },
  { id: 'puerta', x: 1000, y: 570, marca: [1000, 640], texto: 'mirar la puerta',
    extrano: 'Una tabla que gira y decide qué está dentro de ti y qué está fuera', conocido: 'La puerta, que chirría un poco al abrirla, como siempre' },
  { id: 'espejo', x: 1180, y: 640, marca: [1380, 470], texto: 'mirarte en el espejo',
    extrano: 'Alguien que imita cada gesto tuyo y a quien nunca has visto de verdad', conocido: 'Soy yo, con la cara de siempre, solo que con sueño' }
];

class ConocidoScene extends EscenaBase {
  constructor() { super('conocido'); }
  init() { this.yendo = false; this.bloqueado = false; this.fase = 'miedo'; this.resueltas = new Set(); this.extranadas = new Set(); }

  create() {
    this.montar({ fondo: 'habitacion', suelo: SUELO_HABITACION, bloques: BLOQUES_HABITACION, yo: [800, 660, 'arriba'], noche: 0.62, escala: 1.25 });
    this.quinque = this.luz(1080, 290, 0.9, 0.75);
    this.tweens.add({ targets: this.quinque, alpha: 0.5, duration: 140, yoyo: true, repeat: -1, repeatDelay: 300 });
    this.vela = this.luz(490, 318, 0.4, 0.7);
    this.cameras.main.setBounds(0, 0, 2560, 1440);

    this.seguridad = this.barra(24, 80, 'Seguridad', 0x8fb87a, 0.1);
    this.asombro = this.barra(24, 132, 'Asombro', 0x7fa6d9, 0);
    this.asombro.ver(false);

    // Marcas de interrogación sobre lo que inquieta
    this.marcas = {};
    const marca = (clave, x, y, color) => {
      const t = this.add.text(x * K, y * K, '?', { fontFamily: FUENTE, fontSize: '64px', fontStyle: 'bold', color }).setOrigin(0.5).setDepth(6100);
      this.tweens.add({ targets: t, y: t.y - 14, alpha: 0.55, duration: 700, yoyo: true, repeat: -1 });
      return t;
    };
    RAREZAS.forEach(r => { this.marcas[r.id] = marca(r.id, ...r.marca, '#e8b04a'); });

    this.platon = this.personaje('platon', ...P(1100, 545), 'abajo').setVisible(false);

    this.puntos = [
      ...RAREZAS.map(r => ({ x: r.x, y: r.y, r: 210, texto: r.texto, activo: () => this.fase === 'miedo' && !this.resueltas.has(r.id), accion: () => this.rareza(r) })),
      { x: 1180, y: 640, r: 210, texto: 'mirarte en el espejo', activo: () => this.fase === 'espejo', accion: () => this.espejo() },
      ...EXTRANAR.map(e => ({ x: e.x, y: e.y, r: 210, texto: e.texto, activo: () => this.fase === 'extranar' && !this.extranadas.has(e.id), accion: () => this.extranar(e) })),
      { quien: this.platon, r: 220, texto: 'hablar con Platón', activo: () => this.fase === 'platon', accion: () => this.hablarPlaton() }
    ];

    Sonido.iniciar();
    Sonido.callar(0.3);
    Sonido.ambiente('viento', 0.18, 3);
    Sonido.ambiente('latido', 0.25, 3);
    this.time.delayedCall(800, () => this.decir([
      'Es de noche y no puedes dormir.',
      'Tu habitación, la de siempre. Pero a oscuras, todo parece distinto.',
      'Hay tres cosas que te inquietan.'
    ], () => this.objetivo('Averigua qué son las tres cosas que te inquietan.')));
    this.time.delayedCall(2500, () => this.golpesVentana());
  }

  golpesVentana() {
    if (this.resueltas.has('ventana') || this.fase !== 'miedo') return;
    [0, 0.35, 0.7].forEach(c => Sonido.ruido(0.05, { frec: 1100, q: 2, vol: 0.4, cuando: c, reverb: 0.3 }));
    this.time.delayedCall(6000, () => this.golpesVentana());
  }

  rareza(r) {
    this.decir([r.susto], () => this.elegir('¿Qué es?', r.opciones.map(o => ({
      texto: o,
      accion: () => {
        const conocido = !/no (lo sé|reconozco)|se mueve sola/i.test(o);
        if (!conocido) {
          Sonido.extranar();
          this.cameras.main.shake(200, 0.003);
          this.decir(['El miedo no se va. Así no hay quien duerma. Mira otra vez: tiene que ser algo que ya conozcas.']);
          return;
        }
        this.resueltas.add(r.id);
        Sonido.alivio();
        this.tweens.add({ targets: this.marcas[r.id], alpha: 0, scale: 0.3, duration: 400, onComplete: () => this.marcas[r.id].destroy() });
        this.seguridad.poner(this.seguridad.v + 0.3);
        this.rotulo('¡Conocido!', 40, '#8fb87a', 600);
        this.decir([r.conocido], () => this.trasRareza());
      }
    }))));
  }

  trasRareza() {
    if (this.resueltas.size < 3) { this.objetivo('Aún te inquieta' + (this.resueltas.size === 2 ? ' una cosa más.' : 'n dos cosas.')); return; }
    this.fase = 'texto';
    this.objetivo('');
    this.seguridad.poner(1);
    Sonido.ambiente('latido', 0, 3);
    this.tweens.add({ targets: this.oscuridad, fillAlpha: 0.5, duration: 2000 });
    this.decir([
      'Ya está. Todo era lo de siempre. Por fin te sientes seguro.',
      'Te acuerdas de algo que oíste esta mañana en la calle.',
      { t: T355.calle, nota: NOTAS_355.calle },
      { t: T355.pregunta, nota: NOTAS_355.pregunta },
      T355.filosofos,
      { t: T355.miedo, nota: NOTAS_355.miedo },
      'Llaman a la puerta. Tres golpes suaves.'
    ], () => this.entraPlaton());
  }

  entraPlaton() {
    Sonido.puerta();
    this.platon.setVisible(true).setAlpha(0);
    this.tweens.add({ targets: this.platon, alpha: 1, duration: 600 });
    this.caminar(this.platon, [P(1000, 545), P(900, 540)], 80, () => {
      this.mirarA(this.platon, this.yo);
      this.fase = 'platon';
      this.objetivo('Habla con el visitante.');
    });
  }

  hablarPlaton() {
    this.fase = 'texto';
    this.objetivo('');
    this.decir([
      'Platón: Tranquilo, muchacho. Yo también tuve miedo del mundo: todo cambia, todo se escapa, nada se queda quieto.',
      'Platón: Hasta que lo reduje todo a la Idea. La Idea no cambia. La Idea la conozco bien. Desde entonces duermo de maravilla.',
      { t: T355.idea, nota: NOTAS_355.idea },
      'Platón: Y debajo de las cosas encontré números, figuras, lógica... ¡cosas que ya conocía! Qué alegría.',
      T355.contentos,
      () => {
        this.tweens.add({ targets: this.platon, alpha: 0, duration: 800, onComplete: () => this.platon.setVisible(false) });
        Sonido.puerta();
      },
      'Platón se va tan contento como ha venido.'
    ], () => {
      this.fase = 'espejo';
      this.objetivo('Mírate en el espejo.');
    });
  }

  espejo() {
    this.fase = 'texto';
    this.objetivo('');
    this.decir([
      'En el espejo, tú. Lo más conocido de todo: tu cara, lo que piensas, lo que sientes.',
      { t: T355.interior, nota: NOTAS_355.interior },
      { t: T355.error, nota: NOTAS_355.error },
      'Mira otra vez tu habitación. Esta vez, como si no la hubieras visto nunca.'
    ], () => {
      this.fase = 'extranar';
      this.asombro.ver(true);
      this.objetivo('Vuelve extraño lo conocido: la cama, la ventana, la puerta y el espejo.');
      Sonido.ambiente('dron', 0.3, 3);
    });
  }

  extranar(e) {
    const ops = Phaser.Utils.Array.Shuffle([
      { texto: e.extrano, accion: () => {
        this.extranadas.add(e.id);
        Sonido.extranar();
        this.asombro.poner(this.asombro.v + 0.25);
        this.seguridad.poner(this.seguridad.v - 0.22);
        const t = this.add.text(e.marca[0] * K, e.marca[1] * K, '?', { fontFamily: FUENTE, fontSize: '64px', fontStyle: 'bold', color: '#7fa6d9' }).setOrigin(0.5).setDepth(6100).setScale(0.2);
        this.tweens.add({ targets: t, scale: 1, duration: 500, ease: 'Back.easeOut' });
        this.tweens.add({ targets: t, y: t.y - 14, alpha: 0.6, duration: 700, yoyo: true, repeat: -1, delay: 500 });
        this.tweens.add({ targets: this.oscuridad, fillAlpha: this.oscuridad.fillAlpha - 0.08, duration: 800 });
        this.decir(['Nunca lo habías visto así. Se ha vuelto un problema: algo que hay que pensar.'], () => this.trasExtranar());
      } },
      { texto: e.conocido, accion: () => this.decir(['Eso es lo de siempre. Así no ves nada: lo has vuelto a reducir a lo conocido. Prueba otra vez.']) }
    ]);
    this.elegir('¿Cómo lo ves ahora?', ops);
  }

  trasExtranar() {
    if (this.extranadas.size < 4) { this.objetivo('Te quedan ' + (4 - this.extranadas.size) + ' cosas por volver extrañas.'); return; }
    this.fase = 'fin';
    this.objetivo('');
    this.decir([
      'Tu habitación está llena de preguntas. Ya no te sientes tan seguro. Pero por primera vez la estás viendo.',
      { t: T355.ciencias, nota: NOTAS_355.ciencias }
    ], () => this.elegir('¿Por qué, según Nietzsche, lo conocido es lo más difícil de conocer?', Phaser.Utils.Array.Shuffle([
      { texto: 'Porque lo habitual ya no nos parece un problema', accion: () => this.cierre(true) },
      { texto: 'Porque los sentidos siempre engañan sobre lo cercano', accion: () => this.cierre(false) },
      { texto: 'Porque solo las ciencias naturales estudian el mundo interior', accion: () => this.cierre(false) }
    ])));
  }

  cierre(bien) {
    this.decir([
      bien ? 'Eso es. Lo habitual no lo vemos: para conocerlo hay que volverlo extraño.'
        : 'No exactamente. Lo conocido cuesta tanto porque es habitual: ya no lo vemos como problema.',
      'Manuel: Has hecho el camino al revés que Platón. Él convirtió lo extraño en conocido y se quedó tranquilo.',
      'Manuel: Tú has convertido lo conocido en extraño. Da menos seguridad. Pero eso, para Nietzsche, se parece mucho más a conocer.'
    ], () => this.cartelFin('Lo conocido es lo habitual.', 'Y lo habitual es lo más difícil de conocer.', 7));
  }
}
