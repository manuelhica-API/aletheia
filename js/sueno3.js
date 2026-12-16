// Sueño del capítulo 3: «El camino del mundo verdadero».
// Seis pantallas en vista lateral que siguen, como recurso narrativo, los pasos de
// «Cómo el "mundo verdadero" acabó convirtiéndose en una fábula» (Crepúsculo de los ídolos),
// aplicados al «yo verdadero» de Alex. Con el martillo de Marín se auscultan los ídolos de cada paso.
// Al mediodía, la hora de la sombra más corta, aparece Eco. Y tiene la cara de Alex.

const ECO_LADO = { andar: [0, 1, 2, 3], perfil: 4, frente: 5, mano: 6, sonrisa: 7 };

const SUENO_C3 = [
  { id: 'templo', clave: 'fab_templo', archivo: 'fab_1_templo.jpg', tramos: [[0, 2576]], suelo: 578, escala: 0.5,
    x: 1000, objeto: 'auscultar el templo',
    voz: ['Una voz baja del templo, tranquila y azul: «Tu yo verdadero existe, Alex. Está aquí arriba, completo, en tu perfil».', '«Solo el sabio llega hasta él. Yo soy ese sabio. Yo soy ATLAS».'],
    paso: 'Primer paso: el mundo verdadero, alcanzable para el sabio. «Yo, Platón, soy la verdad».' },
  { id: 'escalera', clave: 'fab_escalera', archivo: 'fab_2_escalera.jpg', tramos: [[0, 2576]], suelo: 606, escala: 0.5,
    x: 620, objeto: 'auscultar la puerta dorada',
    voz: ['La voz, ahora desde la puerta de arriba: «Todavía no puedes alcanzarlo. Pero obedece, sé un buen alumno, y algún día te lo devolveremos».'],
    paso: 'Segundo paso: inalcanzable por ahora, pero prometido a quien se porta bien. Una promesa para después.' },
  { id: 'niebla', clave: 'fab_niebla', archivo: 'fab_3_niebla.jpg', tramos: [[0, 2576]], suelo: 640, escala: 0.55,
    x: 600, objeto: 'auscultar la farola',
    voz: ['En la niebla no se ve nada. La voz se oye pálida, lejana: «No puedes conocer tu yo verdadero. No lo verás nunca. Pero debes creer que existe».'],
    paso: 'Tercer paso: inalcanzable, indemostrable, pero obligatorio. Un deber sin nada detrás.' },
  { id: 'gallo', clave: 'fab_gallo', archivo: 'fab_4_gallo.jpg', tramos: [[0, 2576]], suelo: 640, escala: 0.55,
    x: 560, objeto: 'escuchar al gallo',
    voz: [],
    paso: 'Cuarto paso: si no se puede conocer, ¿cómo va a obligarme? Amanece. El primer bostezo de la razón.' },
  { id: 'desayuno', clave: 'fab_desayuno', archivo: 'fab_5_desayuno.jpg', tramos: [[0, 2576]], suelo: 625, escala: 0.55,
    x: 1270, objeto: 'auscultar el busto',
    voz: [],
    paso: 'Quinto paso: el mundo verdadero es una idea que ya no sirve para nada. Fuera. Buen humor; Platón, colorado de vergüenza.' },
  { id: 'mediodia', clave: 'fab_mediodia', archivo: 'fab_6_mediodia.jpg', tramos: [[0, 2576]], suelo: 612, escala: 0.55,
    x: 1100, objeto: '',
    voz: [],
    paso: 'Mediodía: el momento de la sombra más corta. Fin del error más largo.' }
];

class SuenoC3Scene extends SuenoPantallasScene {
  constructor() { super('suenoC3'); }

  init(datos) {
    this.despues = (datos && datos.despues) || { escena: 'rotulo', datos: { titulo: 'A la mañana siguiente', subtitulo: '', despues: { escena: 'aulaFinC3' } } };
    this.pantallas = SUENO_C3;
  }

  preload() {
    super.preload();
    ['chico', 'chica'].forEach(g => {
      if (!this.textures.exists('eco_lado_' + g)) this.load.spritesheet('eco_lado_' + g, 'assets/sueno/eco_lado_' + g + '.png', { frameWidth: 280, frameHeight: 400 });
    });
  }

  create() {
    super.create();
    const g = this.registry.get('genero') === 'chica' ? 'chica' : 'chico';
    this.claveEco = 'eco_lado_' + g;
    if (!this.anims.exists('eco-andar-' + g)) {
      this.anims.create({ key: 'eco-andar-' + g, frames: this.anims.generateFrameNumbers(this.claveEco, { frames: ECO_LADO.andar }), frameRate: 7, repeat: -1 });
    }
    this.animEco = 'eco-andar-' + g;
  }

  // Al montar cada pantalla: estado común
  entrarComun(lineas) {
    this.hecho = false;
    this.salidaB = false;
    const p = this.p;
    // Marca del objeto con el que se interactúa
    if (p.objeto) {
      this.marca = this.add.circle(p.x, p.suelo - 8, 40, 0xf5d48a, 0.12).setDepth(5);
      this.tweens.add({ targets: this.marca, alpha: 0.35, scale: 1.3, duration: 900, yoyo: true, repeat: -1 });
    }
    this.time.delayedCall(900, () => this.decir(lineas, () => {
      this.bloqueado = false;
      this.ponerObjetivo(p.objeto ? 'Ve hacia ' + (p.id === 'gallo' ? 'el gallo' : 'lo que brilla') + '.' : 'Camina hacia el borde.');
    }));
  }

  entrar_templo() {
    this.entrarComun([
      'Alex sueña. Un camino de piedra al pie de una colina. Arriba, un templo blanco que brilla demasiado.',
      'En la mano, el martillo de Marín. En el bolsillo, la nota: «Ausculta los ídolos».'
    ]);
  }
  entrar_escalera() { this.entrarComun(['Una escalera infinita, hacia las nubes. Gente arrodillada en los escalones, esperando.']); }
  entrar_niebla() { this.entrarComun(['Una ciudad del norte, ahogada en niebla. El sol es una moneda pálida. Todo está borroso.']); }
  entrar_gallo() { this.entrarComun(['Amanece. Gris, frío, pero amanece. La niebla se levanta de los campos.']); }
  entrar_desayuno() { this.entrarComun(['De golpe, una mañana de sol. Un jardín, un desayuno en la hierba, ventanas abiertas. Se oyen risas dentro de la casa.']); }

  entrar_mediodia() {
    this.hecho = true;
    this.time.delayedCall(900, () => this.decir([
      'Mediodía en lo alto de una montaña. El sol, justo encima. Alex mira al suelo: su sombra es casi nada, un charco a sus pies.',
      'Allá abajo, el mar. Abierto. Barcos pequeños en el horizonte.'
    ], () => { this.bloqueado = false; this.ponerObjetivo('Camina hacia el borde.'); }));
  }

  // El martillo en el sueño: siempre suena a hueco
  martillo(alAcabar) {
    this.bloqueado = true;
    this.pararAlex();
    const p = this.p;
    const anillo = this.add.circle(p.x, p.suelo - 120, 30).setStrokeStyle(4, 0x9fc1e8).setDepth(20);
    this.tweens.add({ targets: anillo, scale: 6, alpha: 0, duration: 1500, onComplete: () => anillo.destroy() });
    this.cameras.main.shake(300, 0.004);
    Sonido.play('martillo_hueco');
    this.time.delayedCall(1200, alAcabar);
  }

  usar() {
    const p = this.p;
    if (this.hecho) return;
    if (p.id === 'gallo') { this.gallo(); return; }
    if (p.id === 'desayuno') { this.busto(); return; }
    this.decir(p.voz, () => this.martillo(() => this.decir([
      'Suena a hueco.',
      p.paso
    ], () => this.pregunta())));
  }

  // Una pregunta por paso: Alex piensa por su cuenta
  pregunta() {
    const id = this.p.id;
    const Q = {
      templo: ['ATLAS dice que tu yo verdadero está en su perfil. ¿Qué es eso?', [
        ['Un «mundo verdadero» que solo él puede ver, como las Ideas de Platón', true],
        ['La verdad: ATLAS lo sabe todo de mí', false]]],
      escalera: ['¿Qué te ofrece la voz a cambio de obedecer?', [
        ['Una promesa para después. Mientras tanto, nada', true],
        ['Mi yo verdadero, ahora mismo', false]]],
      niebla: ['Si nunca podrás conocer ese yo verdadero, ¿por qué deberías creer en él?', [
        ['No hay ningún motivo: es un deber vacío', true],
        ['Porque lo dice la voz', false]]]
    }[id];
    this.elegir(Q[0], Q[1].map(([texto, bien]) => ({ texto, accion: () => {
      if (!bien) { Sonido.play('fallo'); this.decir(['El martillo pesa en la mano. Ya sabes cómo ha sonado.'], () => this.pregunta()); return; }
      Sonido.play('acierto');
      this.cerrarPaso();
    } })));
  }

  gallo() {
    this.bloqueado = true;
    Sonido.play('despertador', { vol: 0.5 });
    this.decir([
      'El gallo canta sobre la valla. Un canto ronco, a destiempo.',
      'Alex: Si mi yo verdadero no se puede conocer... tampoco puede decirme qué hacer. Ni obligarme a nada.'
    ], () => this.elegir('¿Qué te dice el gallo?', [
      { texto: 'Que algo desconocido no puede obligarme', accion: () => { Sonido.play('acierto'); this.decir([this.p.paso], () => this.cerrarPaso()); } },
      { texto: 'Que sigas esperando en la niebla', accion: () => { Sonido.play('fallo'); this.decir(['Alex: No. La niebla ya se está levantando.'], () => this.gallo()); } }
    ]));
  }

  busto() {
    this.bloqueado = true;
    this.decir([
      'Un busto de mármol de un filósofo viejo, medio hundido en la hierba. Tiene cara de Platón. Y una etiqueta de NEXUS en la frente: «Perfil definitivo».'
    ], () => this.martillo(() => {
      // El busto se agrieta
      const g = this.add.graphics().setDepth(21);
      g.lineStyle(3, 0x2a2a2a, 0.9).beginPath().moveTo(this.p.x - 10, this.p.suelo - 170).lineTo(this.p.x + 8, this.p.suelo - 120).lineTo(this.p.x - 6, this.p.suelo - 70).strokePath();
      this.decir([
        'El mármol se raja de arriba abajo. Dentro de la casa, alguien suelta una carcajada. Luego otra. Luego todos.',
        'Alex se ríe también. Un yo verdadero, definitivo, guardado en un perfil: una idea que ya no sirve para nada.',
        this.p.paso
      ], () => this.cerrarPaso());
    }));
  }

  cerrarPaso() {
    this.hecho = true;
    this.bloqueado = false;
    if (this.marca) this.marca.destroy();
    this.salidaB = true;
    this.ponerObjetivo('Sigue hacia la derecha.');
  }

  // ---------- Mediodía: Eco ----------
  llegarBorde() {
    this.bloqueado = true;
    this.pararAlex();
    this.alex.setFlipX(true);
    const eco = this.eco = this.add.sprite(-80, this.p.suelo, this.claveEco, ECO_LADO.perfil).setOrigin(0.5, 0.97).setScale(this.p.escala).setDepth(9);
    eco.anims.play(this.animEco, true);
    this.tweens.add({ targets: eco, x: this.alex.x - 230, duration: 2600, onComplete: () => {
      eco.anims.stop(); eco.setFrame(ECO_LADO.frente);
      this.dialogoEco();
    } });
    this.decir(['Pasos detrás. Alguien sube por el camino. Una sudadera gris, vieja, con un «?» cosido en el pecho. Un lápiz detrás de la oreja.']);
  }

  dialogoEco() {
    const genero = this.registry.get('genero') === 'chica';
    this.decir([
      'Se para delante de Alex. Y Alex se ve a sí ' + (genero ? 'misma' : 'mismo') + '. Dos años más joven, con el pelo más largo. Pero es su cara.',
      'Eco: Hola, Alex. Bueno: hola, yo.',
      'Alex: Eco.',
      'Eco: Así firmaba. Nunca puse mi nombre en nada. No quería que nadie me dijera quién era. Ni siquiera yo.',
      'Eco: Hace dos años dudaba de todo. Hacía demasiadas preguntas en 2.º B. Para NEXUS, eso era un error del sistema.',
      'Eco: Así que me borraron. Y escribieron encima un perfil nuevo, más cómodo, más fácil de predecir. Tú.',
      'Alex: Entonces tú eres mi yo verdadero. El que me quitaron.'
    ], () => this.preguntaEco());
  }

  preguntaEco() {
    this.eco.setFrame(ECO_LADO.frente);
    this.decir(['Eco niega con la cabeza.', 'Eco: Y ahora vas a querer recuperarme, ¿verdad? Guardarme en algún sitio como tu «yo de verdad».'], () =>
      this.elegir('¿Qué haces con Eco?', [
        { texto: 'Vuelve tú. Sé tú el verdadero Alex.', accion: () => { Sonido.play('fallo'); this.decir([
          'Eco: ¿Ves? Otro mundo verdadero. Un yo de antes, perfecto, quieto, que espera en algún sitio. Una momia con mi cara.',
          'Eco: No hay un rayo detrás del brillar, Alex. Tampoco hay un yo de verdad escondido detrás de ti.'
        ], () => this.preguntaEco()); } },
        { texto: 'Que me diga ATLAS cuál de los dos soy.', accion: () => { Sonido.play('fallo'); this.decir([
          'Eco se ríe. Igual que te ríes tú.',
          'Eco: Eso es buscarse otro dios. Ya te lo dijo Marín: cuando muere uno, la gente busca otro.'
        ], () => this.preguntaEco()); } },
        { texto: 'Ninguno de los dos es el verdadero. Me hago yo, a partir de hoy.', accion: () => this.finEco() }
      ]));
  }

  finEco() {
    const r = this.registry;
    Sonido.play('superado');
    if (!r.get('c3_suenoPuntos')) { r.set('c3_suenoPuntos', true); Estado.sumarNota(r, 'teoria', 0.5); }
    this.desbloquear(['mundo_verdadero']);
    ['niet_razon4', 'niet_razon6'].forEach(id => {
      if (TEXTOS[id] && Estado.anadirALista(r, 'textos', id)) { Estado.marcarNuevo(r, 'textos', id); Estado.avisar(r, 'Texto nuevo: ' + TEXTOS[id].ref); }
    });
    this.eco.setFrame(ECO_LADO.mano);
    this.decir([
      'Eco sonríe. Te tiende la mano.',
      'Eco: Eso. Con el mundo verdadero, también se va el aparente. Ya no hay dos: no hay un Alex de verdad y otro de mentira. Solo este. El que va a decidir mañana.',
      'Eco: Yo fui una manera de ser tú. Tú vas a ser otra. Las dos valen.',
      'Alex le da la mano. Está caliente. Es la suya.'
    ], () => this.elegir('Una última pregunta de Eco: con el «mundo verdadero», ¿qué otro mundo desaparece?', [
      { texto: 'El aparente: ya no hay dos mundos, solo este', accion: () => this.mediodia() },
      { texto: 'Ninguno: el aparente sigue siendo falso', accion: () => { Sonido.play('fallo'); this.decir(['Eco: Si ya no hay mundo verdadero, ¿falso respecto a qué?'], () => this.finEcoPregunta()); } }
    ]));
  }

  finEcoPregunta() {
    this.elegir('Con el «mundo verdadero», ¿qué otro mundo desaparece?', [
      { texto: 'El aparente: ya no hay dos mundos, solo este', accion: () => this.mediodia() }
    ]);
  }

  mediodia() {
    Sonido.play('acierto');
    this.eco.setFrame(ECO_LADO.sonrisa);
    const blanco = this.add.rectangle(0, 0, this.ancho, 720, 0xfffbe8, 0).setOrigin(0).setDepth(30);
    this.decir([
      'Mediodía. La sombra más corta. Alex mira a su lado: Eco ya no está. Bueno: está. Un poco en cada cosa que Alex va a decidir.',
      'En el aire, escrito a lápiz con la letra de los dos: «Incipit Zaratustra». Aquí empieza algo.'
    ], () => this.tweens.add({ targets: blanco, fillAlpha: 1, duration: 1800, onComplete: () => this.despertarC3() }));
  }

  despertarC3() {
    this.registry.set('c3_sueno', true);
    this.cameras.main.fadeOut(900, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start(this.despues.escena, this.despues.datos));
  }

  puntoCercano() {
    const x = this.alex.x, p = this.p;
    if (p.id === 'mediodia') {
      if (!this.eco && x > this.ancho - 420) return { texto: 'asomarte al borde', accion: () => this.llegarBorde() };
      return null;
    }
    if (!this.hecho && p.objeto && Math.abs(x - p.x) < 110) return { texto: p.objeto, accion: () => this.usar() };
    if (this.salidaB && x > this.ancho - 280) return { texto: 'seguir', accion: () => { this.salidaB = false; this.pasar(); } };
    return null;
  }
}
