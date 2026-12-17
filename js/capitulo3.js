// Capítulo 3 · Nietzsche. «Los ídolos».
// Marín ha desaparecido y ATLAS da su clase. Alex busca a Marín como el loco del §125 busca a Dios,
// encuentra sus preguntas (no sus respuestas), aprende con Lucía que el «yo» es un invento de la gramática,
// ausculta los ídolos con el martillo en el archivo y, en el sueño, descubre quién era Eco.
// Hilo del capítulo: muerto un dios, la tentación es poner otro en su sitio (ATLAS, o el propio Marín).

// ---------- La mañana ----------
class MananaC3Scene extends PisoScene {
  constructor() { super('mananaC3'); }

  create() {
    this.montarPiso();
    const r = this.registry;
    this.anadirPunto(670, 820, 120, 'mirar el portátil', () => this.portatil());
    this.anadirPunto(1630, 690, 110, 'mirar la estantería', () => this.decir([
      'Entre los cuatro libros mal contados hay uno que Alex no recuerda haber comprado: «La gaya ciencia», de Nietzsche.',
      'Alex: Otra cosa que no recuerdo. Ya ni me sorprende.'
    ]));
    this.anadirPunto(545, 1000, 110, 'salir', () => this.salir());
    this.crearAlex(1950, 990, 'izquierda');
    this.dibujarAyuda();
    if (r.get('c3_manana')) { this.ponerObjetivo('Ve al instituto.'); return; }
    this.decir([
      '6:40. Alex no ha vuelto a dormirse.',
      'En el móvil de empresa, dos mensajes.',
      '«ATLAS: Buenos días, Alex. Hoy vas a decir que sí a Irene.»',
      '«Irene: Esta noche quiero tu respuesta. 2.º B empieza a usar ATLAS para todo el lunes. Tú das el primer paso. Sí o no.»',
      'Alex: «Perfil reutilizado. Identidad anterior: borrada». Y ahora quieren que convenza a mi clase de que deje de pensar.',
      'Alex: Primero, Marín. Él sabe quién era yo.'
    ], () => {
      r.set('c3_manana', true);
      this.desbloquearNotas(['autor_nietzsche']);
      this.ponerObjetivo('Ve al instituto.');
    });
  }

  portatil() {
    this.decir([
      'Alex busca «Julián Marín». El primer resultado es de esta misma mañana, de la web del instituto:',
      '«Comunicado: el profesor J. Marín causa baja por tiempo indefinido. Sus clases de Filosofía las impartirá, de forma provisional, el asistente ATLAS».',
      'Alex: ¿Provisional? ATLAS no hace nada de forma provisional.'
    ], () => this.registry.set('c3_comunicado', true));
  }

  salir() { this.irA('aulaC3'); }
}


// ---------- El aula: ATLAS en el lugar de Marín ----------
// Los compañeros se ríen de quien busca a Marín, como la plaza se ríe del loco del §125
const BURLAS = [
  { quien: 'dani', x: 1110, y: 1190, dir: 'arriba', texto: 'preguntar a Dani por Marín', lineas: [
    'Alex: ¿Alguien sabe dónde está Marín?',
    'Dani: ¿Marín? ¿Se ha perdido? ¡Que alguien le ponga un GPS!',
    'Medio aula se ríe.'
  ] },
  { quien: 'alumno', x: 1780, y: 900, dir: 'izquierda', texto: 'preguntar al chico de la ventana', lineas: [
    'Alumno: ¿Se habrá extraviado como un niño? Igual está en la biblioteca, sin wifi, buscando un libro de papel.',
    'Más risas.'
  ] },
  { quien: 'alumna', x: 960, y: 640, dir: 'abajo', texto: 'preguntar a la chica de delante', lineas: [
    'Alumna: ¿O se está escondiendo? ¿Nos tiene miedo? ¿Ha emigrado?',
    'Alumna: Da igual. ATLAS explica mejor. Y no pone exámenes sorpresa.'
  ] },
  { quien: 'carla', x: 1455, y: 650, dir: 'abajo', texto: 'hablar con Carla', lineas: [
    'Carla, en voz baja: No te rías tú también. Ayer por la tarde vi a Marín recogiendo el despacho. Dos hombres de NEXUS con cajas.',
    'Carla: Y hoy nadie dice nada. Como si nunca hubiera estado aquí.',
    'Carla: Lo que más miedo me da no es que se haya ido. Es que a nadie le importa.'
  ] }
];

class AulaC3Scene extends EscenaJugable {
  constructor() { super('aulaC3'); }

  preload() {
    this.load.image('aula', 'assets/aula.png');
    this.cargarAlex();
    ['carla', 'dani', 'alumno', 'alumna'].forEach(n => this.cargarPersonaje(n, n + '.png'));
  }

  create(datos) {
    this.prepararEscena('aula', 2560, 1440);
    const r = this.registry, tras = datos && datos.tras;
    montarAula(this);
    this.pantallaAtlas();

    this.npcs = {};
    BURLAS.forEach(b => {
      this.npcs[b.quien] = this.anadirNPC(b.quien, b.x, b.y, b.dir);
      this.anadirPunto(b.x, b.y, 110, b.texto, () => this.preguntar(b));
    });
    this.anadirPunto(1290, 660, 120, 'mirar la pantalla', () => this.mirarPantalla());
    [850, 1030, 1110, 1470, 1560, 1730].forEach(x => this.anadirPunto(x, 500, 110, 'mirar la pantalla', () => this.mirarPantalla()));
    this.anadirPunto(735, 1010, 100, 'salir al pasillo', () => this.salir());

    this.crearAlex(790, 950, 'derecha');
    this.dibujarAyuda();
    if (tras === 'loco') { this.trasElTexto(); return; }
    if (r.get('c3_aula')) { this.ponerObjetivo('Ve al departamento de Filosofía.'); return; }
    this.decir([
      'Filosofía, primera hora. La mesa de Marín está vacía. En la pizarra, una pantalla nueva, enorme.',
      'ATLAS: Buenos días, 2.º B. Hoy, Nietzsche. Resumen: «Dios ha muerto» significa que la religión ya no es importante. Fin del tema. Preguntas: ninguna.',
      'Nadie levanta la mano. Algunos ya están mirando el móvil.',
      'Alex: Nadie pregunta por Marín.'
    ], () => this.ponerObjetivo('Pregunta por Marín. (0/4)'));
  }

  pantallaAtlas(y = 300, escala = 1) {
    const c = this.add.container(1285, y).setDepth(3).setScale(escala);
    const g = this.add.graphics();
    g.fillStyle(0x0e1a2b).fillRect(-280, -110, 560, 220);
    g.lineStyle(4, 0x2c3e55).strokeRect(-280, -110, 560, 220);
    g.fillStyle(0x4f8fd6).fillCircle(-170, -5, 52);
    g.fillStyle(0x0e1a2b).fillCircle(-188, -14, 6).fillCircle(-152, -14, 6);
    g.lineStyle(5, 0x0e1a2b).beginPath().arc(-170, 0, 24, 0.2, Math.PI - 0.2).strokePath();
    c.add(g);
    this.textoPantalla = this.add.text(-90, -60, 'FILOSOFÍA · 2.º B\nHoy: Nietzsche\n«Dios ha muerto» = la religión\nya no es importante.\nPreguntas: ninguna.', {
      fontFamily: FUENTE, fontSize: '22px', color: '#e8eef5', lineSpacing: 6
    });
    c.add(this.textoPantalla);
    this.tweens.add({ targets: g, alpha: 0.85, duration: 1600, yoyo: true, repeat: -1 });
  }

  mirarPantalla() {
    this.decir([
      'ATLAS ha resumido a Nietzsche en una línea. Y la ha subrayado en azul, como si fuera la verdad.',
      'Alex: Marín nunca resumía nada en una línea. Decía que las cosas importantes no caben.'
    ]);
  }

  preguntar(b) {
    const r = this.registry, npc = this.npcs[b.quien];
    if (r.get('c3_aula')) { this.hablarCon(npc, [b.lineas[b.lineas.length - 1]], () => npc.setFrame(fotogramaQuieto(b.dir))); return; }
    Estado.anadirALista(r, 'c3_burlas', b.quien);
    const n = Estado.lista(r, 'c3_burlas').length;
    this.hablarCon(npc, b.lineas, () => {
      npc.setFrame(fotogramaQuieto(b.dir));
      if (n < 4) { this.ponerObjetivo('Pregunta por Marín. (' + n + '/4)'); return; }
      this.estallar();
    });
  }

  // Alex en medio del aula, como el loco en la plaza
  estallar() {
    this.decir([
      'Alex se queda de pie en medio del aula. Las risas siguen. La pantalla azul sonríe.'
    ], () => this.elegir('¿Qué les dices?', [
      { texto: '¡Lo hemos echado entre todos! Cada vez que le preguntamos a ATLAS en vez de pensar.', accion: () => this.grito() },
      { texto: 'Nada. No vale la pena.', accion: () => this.callar() },
      { texto: 'Bah. ATLAS explica mejor.', accion: () => this.rendirse() }
    ]));
  }

  grito() {
    const r = this.registry;
    r.set('c3_grito', true);
    this.cambiarRelacion('Carla', 1);
    this.decir([
      'Alex: ¿Dónde está Marín? ¡Os lo voy a decir: lo hemos echado nosotros! Cada vez que le pedíamos a ATLAS que pensara por nosotros.',
      'Alex: ¿Y ahora qué? ¿Quién nos dice qué está bien y qué está mal? ¿Esa pantalla?',
      'Silencio. Todos le miran. Nadie se ríe ya, pero nadie dice nada.',
      'Alex: ...Llego demasiado pronto. Todavía no os habéis enterado de lo que ha pasado.',
      'En la pantalla aparece una línea nueva: «Alex: participación inadecuada. Notificado a NEXUS».'
    ], () => { this.cambiarTapadera(-10); this.textoParaLeer(); });
  }

  callar() {
    this.decir([
      'Alex se sienta. Las risas se apagan solas, como todo.',
      'Carla le mira un segundo y aparta la vista.'
    ], () => this.textoParaLeer());
  }

  rendirse() {
    this.cambiarRelacion('Carla', -1);
    this.decir([
      'Alex: Bah. ATLAS explica mejor.',
      'En la pantalla, durante un segundo: «Respuesta prevista: 97 %».',
      'Alex siente frío. Era justo lo que ATLAS esperaba que dijera.'
    ], () => { this.cambiarTapadera(5); this.textoParaLeer(); });
  }

  textoParaLeer() {
    this.decir([
      'Al sonar el timbre, Carla le pasa una fotocopia arrugada.',
      'Carla: Marín la repartió el viernes. «Para leer el lunes, sin resúmenes». Es el texto de verdad, no el de la pantalla.'
    ], () => this.irA('subrayar', {
      texto: 'niet_125_frag', preguntas: SUBRAYAR_125, titulo: 'La gaya ciencia, §125',
      cierre: 'Dios ha muerto: y con él, el suelo sobre el que estaba todo lo demás.',
      clave: 'loco', atributo: 'comentario', volverA: 'aulaC3'
    }));
  }

  trasElTexto() {
    const r = this.registry;
    r.set('c3_aula', true);
    this.darTexto('niet_125');
    this.desbloquearNotas(['muerte_dios', 'nihilismo']);
    this.decir([
      'Alex: El loco no busca a Dios porque crea en él. Lo busca porque nadie se da cuenta de lo que significa que ya no esté.',
      'Alex: Sin Dios no hay arriba ni abajo. Y la gente, en vez de pensar, se ríe. O busca otro dios.',
      'Alex mira la pantalla azul.',
      'Alex: Muerto un dios, ponen otro en su sitio.'
    ], () => this.ponerObjetivo('Ve al departamento de Filosofía.'));
  }

  salir() {
    if (!this.registry.get('c3_aula')) { this.decir(['Alex: Antes quiero saber qué ha pasado con Marín.']); return; }
    this.irA('departamentoC3');
  }
}

// Suelo y pupitres del aula de 2.º B (los usan el aula del capítulo 3 y la del final)
function montarAula(e) {
  e.zonas.push(
    new Phaser.Geom.Rectangle(770, 455, 1035, 765),
    new Phaser.Geom.Rectangle(700, 820, 70, 400),
    new Phaser.Geom.Rectangle(758, 455, 30, 105),
    new Phaser.Geom.Rectangle(748, 560, 40, 120),
    new Phaser.Geom.Rectangle(738, 680, 50, 140),
    new Phaser.Geom.Rectangle(1805, 700, 75, 520)
  );
  e.bloqueos.push(new Phaser.Geom.Rectangle(1170, 425, 235, 190));
  [825, 1165, 1505].forEach(x => [690, 855, 1010].forEach(y => e.bloqueos.push(new Phaser.Geom.Rectangle(x, y, 248, 150))));
}


// ---------- El departamento vacío ----------
class DepartamentoC3Scene extends EscenaJugable {
  constructor() { super('departamentoC3'); }

  preload() {
    this.load.image('departamento', 'assets/departamento.png');
    this.cargarAlex();
    this.cargarPersonaje('lucia', 'lucia.png');
  }

  create(datos) {
    this.prepararEscena('departamento', 2560, 1440);
    const r = this.registry, tras = datos && datos.tras;
    this.zonas.push(
      new Phaser.Geom.Rectangle(400, 580, 1760, 660),
      new Phaser.Geom.Rectangle(300, 780, 100, 460),
      new Phaser.Geom.Rectangle(2160, 780, 120, 460)
    );
    [
      [505, 560, 80, 70], [780, 540, 115, 80], [1780, 540, 275, 80], [965, 720, 635, 395],
      [1070, 650, 90, 70], [1395, 650, 90, 70], [1035, 1040, 105, 120], [1380, 1040, 105, 120], [885, 1005, 70, 95]
    ].forEach(([x, y, w, h]) => this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, w, h)));

    // La caja que ha quedado de Marín
    this.cajaMarin = this.add.rectangle(1650, 1110, 110, 80, 0xb08b5b).setStrokeStyle(3, 0x6b5235).setDepth(1110);
    this.add.text(1650, 1110, 'J. M.', { fontFamily: FUENTE, fontSize: '18px', color: '#3d2d1c' }).setOrigin(0.5).setDepth(1111);

    this.anadirPunto(1650, 1020, 120, 'abrir la caja de Marín', () => this.abrirCaja());
    this.anadirPunto(1280, 705, 65, 'mirar la mesa', () => this.mirarMesa());
    this.anadirPunto(1915, 660, 130, 'mirar la estantería', () => this.decir([
      'La estantería de Marín está vacía. Solo queda la marca del polvo donde estaban los libros.',
      'Alex: Se lo han llevado todo. Menos lo que no sabían que importaba.'
    ]));
    this.anadirPunto(915, 870, 100, 'mirar el ordenador', () => this.decir([
      'El ordenador de Marín ya no está. En su lugar, un altavoz con el logo de ATLAS.',
      'ATLAS: ¿Necesitas ayuda con Filosofía, Alex? Puedo responder por ti.',
      'Alex: No.'
    ]));
    this.anadirPunto(330, 860, 100, 'salir al pasillo', () => this.salir());

    if (tras === 'argumento110') { this.crearAlex(1650, 1000, 'abajo'); this.dibujarAyuda(); this.trasElArgumento(); return; }
    this.crearAlex(420, 900, 'derecha');
    this.dibujarAyuda();
    if (r.get('c3_lucia')) { this.ponerObjetivo('Ve a la clase de Lengua de Lucía Ferrer.'); return; }
    if (r.get('c3_caja')) { this.ponerObjetivo('Mira la mesa de Marín.'); return; }
    this.decir([
      'El departamento de Filosofía. Huele a cerrado y a cartón.',
      'Las mesas, vacías. La estantería, vacía. En el suelo, junto a la ventana, queda una caja con unas iniciales: J. M.'
    ], () => this.ponerObjetivo('Busca lo que ha dejado Marín.'));
  }

  abrirCaja() {
    const r = this.registry;
    if (r.get('c3_caja')) { this.decir(['La caja está vacía. Ya tienes lo que Marín dejó.']); return; }
    r.set('c3_caja', true);
    Sonido.play('papel');
    this.decir([
      'Dentro de la caja, casi nada: un martillo pequeño de goma, de los que usan los médicos para los reflejos, y una nota a lápiz.',
      'La letra de Marín: «No te dejo respuestas. Te dejo preguntas».',
      '«Cuando muere un dios, ¿qué hace la gente? Buscar otro».',
      '«Y no me busques a mí para ponerme en su sitio».',
      'Atada al martillo, una etiqueta: «Ausculta los ídolos. Los huecos suenan».',
      'Alex: Quiere que deje de buscarle. Y aun así me deja una pista.'
    ], () => {
      this.darObjeto('martillo_reflejos');
      this.darObjeto('nota_marin_c3');
      this.desbloquearNotas(['martillo']);
      this.ponerObjetivo('Mira la mesa de Marín.');
    });
  }

  mirarMesa() {
    const r = this.registry;
    if (!r.get('c3_caja')) { this.decir(['La mesa de Marín, vacía. Bueno: casi. Debajo del cristal hay un folio. Pero primero, la caja.']); return; }
    if (r.get('argumento110Hecha')) { this.decir(['El esquema del §110, ya ordenado.']); return; }
    this.decir([
      'Bajo el cristal de la mesa, un folio roto en cinco trozos. Otro esquema de Marín, como el del Fedón.',
      'Arriba pone: «§110. ¿Por qué creemos lo que creemos?».'
    ], () => this.irA('argumento', {
      pasos: ARGUMENTO_110, titulo: 'El esquema roto de Marín',
      intro: 'La gaya ciencia, §110: el origen del conocimiento. Pon los trozos en orden.',
      cierre: 'Una creencia no es fuerte por verdadera, sino por vieja y por útil.',
      clave: 'argumento110', atributo: 'teoria', volverA: 'departamentoC3'
    }));
  }

  trasElArgumento() {
    this.darTexto('niet_110');
    this.desbloquearNotas(['verdad_vida']);
    this.decir([
      'Alex: Errores útiles que se heredan hasta que parecen verdades. Que hay cosas iguales. Que hay un yo que no cambia.',
      'Alex: ATLAS también es útil. Por eso nadie lo discute.',
      'Alguien llama a la puerta abierta con los nudillos.'
    ], () => this.llegaLucia());
  }

  llegaLucia() {
    const lucia = this.lucia = this.anadirNPC('lucia', 330, 860, 'derecha');
    this.bloqueos.pop();   // camina: no deja su hueco en la puerta
    this.tweens.add({ targets: lucia, x: 1450, duration: 1800, onComplete: () => {
      lucia.setFrame(fotogramaQuieto('derecha'));
      this.hablarCon(lucia, [
        'Lucía: Tú debes de ser Alex. Lucía Ferrer, Lengua. Era... soy amiga de Julián.',
        'Lucía: Me pidió que te diera algo si un día dejaba de venir. Pero aquí no. Las paredes de este departamento oyen demasiado.',
        'Lucía: Tengo clase con tu grupo ahora. Ven a Lengua y haz como si nada.'
      ], () => {
        this.registry.set('c3_lucia', true);
        this.tweens.add({ targets: lucia, x: 330, duration: 1600, onComplete: () => lucia.setVisible(false) });
        this.ponerObjetivo('Ve a la clase de Lengua de Lucía Ferrer.');
      });
    } });
  }

  salir() {
    if (!this.registry.get('c3_lucia')) { this.decir(['Alex: Marín tiene que haber dejado algo. Él siempre deja algo.']); return; }
    this.irA('lengua');
  }
}


// ---------- La clase de Lengua: el «yo» de la gramática ----------
class LenguaScene extends EscenaJugable {
  constructor() { super('lengua'); }

  preload() {
    this.load.image('aula_lengua', 'assets/aula_lengua.png');
    this.cargarAlex();
    ['lucia', 'carla', 'dani', 'alumno', 'alumna'].forEach(n => this.cargarPersonaje(n, n + '.png'));
  }

  create(datos) {
    this.prepararEscena('aula_lengua', 2560, 1440);
    const r = this.registry, tras = datos && datos.tras;
    // El suelo es un trapecio: franjas
    for (let y = 600; y < 1200; y += 30) {
      const izq = 400 - 0.233 * (y - 600) + 40, der = 2100 + 0.367 * (y - 600) - 40;
      this.zonas.push(new Phaser.Geom.Rectangle(izq, y, der - izq, 31));
    }
    this.zonas.push(new Phaser.Geom.Rectangle(490, 1180, 140, 80));   // la puerta
    [[470, 540, 370, 80], [840, 520, 80, 80], [1580, 500, 260, 160], [1890, 540, 200, 80]]
      .concat(...[486, 820, 1160, 1496, 1830].map(x => [700, 860, 1000].map(y => [x, y, 240, 120])))
      .forEach(([x, y, w, h]) => this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, w, h)));

    this.pizarra = this.add.text(1290, 345, '', { fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: '34px', color: '#eef2ea', align: 'center', backgroundColor: '#2f4a3a', padding: { x: 18, y: 8 } }).setOrigin(0.5).setDepth(3).setVisible(false);

    this.lucia = this.anadirNPC('lucia', 1290, 610, 'abajo');
    this.carla = this.anadirNPC('carla', 1260, 690, 'arriba');
    this.dani = this.anadirNPC('dani', 1600, 850, 'arriba');
    this.anadirNPC('alumna', 940, 690, 'arriba');
    this.anadirNPC('alumno', 1950, 990, 'arriba');

    this.anadirPunto(1290, 640, 130, 'hablar con Lucía', () => this.hablarLucia());
    this.anadirPunto(1260, 690, 100, 'hablar con Carla', () => this.hablarCarla());
    this.anadirPunto(1600, 850, 100, 'hablar con Dani', () => this.hablarCon(this.dani, [
      'Dani: Lengua sin ATLAS. Lucía no lo deja ni encender. Es como volver a la Edad Media.',
      'Dani: Aunque, oye, por lo menos aquí nadie me dice lo que voy a decir antes de decirlo.'
    ], () => this.dani.setFrame(fotogramaQuieto('arriba'))));
    this.anadirPunto(560, 1200, 90, 'salir', () => this.salir());

    if (tras === 'razon5') { this.crearAlex(1290, 680, 'arriba'); this.dibujarAyuda(); this.trasElTexto(); return; }
    this.crearAlex(560, 1170, 'arriba');
    this.dibujarAyuda();
    if (r.get('c3_lengua')) { this.pizarra.setText('El rayo brilla.').setVisible(true); this.ponerObjetivo(r.get('c3_llave') ? 'Baja al archivo del sótano.' : 'Habla con Lucía.'); return; }
    this.decir([
      'Lengua. Una pizarra de tiza de verdad, y ninguna pantalla. En la mesa de la profesora, un cartel escrito a mano: «Aquí se piensa despacio».',
      'Lucía escribe en la pizarra mientras la clase se sienta.'
    ], () => { this.pizarra.setText('El rayo brilla.').setVisible(true); this.ponerObjetivo('Habla con Lucía.'); });
  }

  hablarLucia() {
    const r = this.registry;
    if (r.get('c3_llave')) { this.hablarCon(this.lucia, ['Lucía: El archivo está en el sótano, al final de la escalera de servicio. Y Alex: lo que encuentres es tuyo. No se lo cuentes a ninguna pantalla.'], () => this.lucia.setFrame(fotogramaQuieto('abajo'))); return; }
    if (r.get('c3_lengua')) { this.charlaLucia(); return; }
    this.hablarCon(this.lucia, [
      'Lucía: Análisis sintáctico. Nada de móviles. «El rayo brilla».',
      'Lucía: Alex, ya que estás de pie: ¿cuál es el sujeto?'
    ], () => this.sintaxis(0));
  }

  sintaxis(i) {
    const P = [
      { p: '«El rayo brilla». ¿Cuál es el sujeto?', ops: [['El rayo', true], ['Brilla', false], ['No tiene sujeto', false]],
        bien: 'Lucía: Bien. Ahora la pregunta trampa.', mal: 'Lucía: Repasa: el sujeto es de quien se dice algo.' },
      { p: 'Pero ¿hay un rayo que, además, brilla? ¿O el rayo es el brillar?', ops: [['El rayo es el brillar: la gramática pone un sujeto detrás', true], ['Hay un rayo quieto que luego se pone a brillar', false]],
        bien: 'Lucía: Exacto. Lo que vemos es un destello. La frase se inventa una «cosa» que lo hace.', mal: 'Lucía: ¿Has visto alguna vez un rayo que no esté brillando?' },
      { p: '«Yo pienso». ¿Qué hace la gramática con el «yo»?', ops: [['Lo convierte en una cosa, una sustancia que piensa', true], ['Nada: el yo existe con total seguridad', false], ['Lo borra de la frase', false]],
        bien: 'Lucía: Eso le reprochaba Nietzsche a Descartes. Del «pienso» saltamos a «hay un yo que piensa», como del brillar al rayo.', mal: 'Lucía: Piensa en el rayo. ¿Qué hace la frase con quien piensa?' }
    ];
    const q = P[i];
    this.elegir(q.p, q.ops.map(([texto, bien]) => ({ texto, accion: () => {
      if (!bien) { Sonido.play('fallo'); this.decir([q.mal], () => this.sintaxis(i)); return; }
      Sonido.play('acierto');
      if (i === 1) this.pizarra.setText('El rayo brilla.\n¿Yo pienso?').setVisible(true);
      this.decir([q.bien], () => {
        if (i < 2) { this.sintaxis(i + 1); return; }
        this.decir([
          'Lucía: Nietzsche lo dice así: «Temo que no vamos a desembarazarnos de Dios porque continuamos creyendo en la gramática».',
          'Lucía: Leedlo vosotros. En papel.'
        ], () => this.irA('subrayar', {
          texto: 'niet_razon5_frag', preguntas: SUBRAYAR_RAZON5, titulo: 'Crepúsculo de los ídolos',
          cierre: 'La gramática pone un «yo» detrás de todo. Y del «yo» sale el «ser».',
          clave: 'razon5', atributo: 'comentario', volverA: 'lengua'
        }));
      });
    } })));
  }

  trasElTexto() {
    const r = this.registry;
    r.set('c3_lengua', true);
    this.pizarra.setText('El rayo brilla.\n¿Yo pienso?').setVisible(true);
    this.darTexto('niet_razon5');
    this.desbloquearNotas(['razon_lenguaje']);
    Estado.sumarNota(r, 'teoria', 0.3);
    this.decir([
      'Suena el timbre. La clase se vacía despacio.',
      'Alex: Si el «yo» es un invento de la gramática... entonces el mío puede reescribirse. Como hizo ATLAS.'
    ], () => this.ponerObjetivo('Habla con Lucía.'));
  }

  charlaLucia() {
    this.hablarCon(this.lucia, [
      'Lucía espera a que salga el último. Entonces saca una llave del bolso.',
      'Lucía: La llave del archivo del sótano. Julián me dijo: «Si un día no estoy, dásela a Alex. Sabrá qué buscar».',
      'Lucía: Y otra cosa. Hace dos años tuve un alumno que firmaba sus redacciones como «Eco». Nunca su nombre. Solo «Eco».',
      'Lucía: Escribía exactamente como tú hablas. Las mismas pausas, los mismos paréntesis. Como si...',
      'Lucía se calla. Mira a Alex un momento de más.',
      'Lucía: Perdona. Cosas mías. Baja al archivo.'
    ], () => {
      this.registry.set('c3_llave', true);
      this.darObjeto('llave_archivo');
      this.lucia.setFrame(fotogramaQuieto('abajo'));
      this.ponerObjetivo('Baja al archivo del sótano.');
    });
  }

  hablarCarla() {
    const r = this.registry;
    if (r.get('c3_carlaLengua')) { this.hablarCon(this.carla, ['Carla: Ya te lo he dicho: lo voy a pensar yo. Sola.'], () => this.carla.setFrame(fotogramaQuieto('arriba'))); return; }
    this.hablarCon(this.carla, [
      'Carla: El lunes, todo con ATLAS. Deberes, trabajos, todo. Lo han mandado por el grupo de familias.',
      'Carla: Tú has gritado en Filosofía. ¿Qué hago yo? ¿Lo uso o no?'
    ], () => this.elegir('¿Qué le dices a Carla?', [
      { texto: 'No me hagas caso a mí tampoco. Piénsalo tú.', accion: () => { this.cambiarRelacion('Carla', 1); r.set('c3_carlaPiensa', true); this.finCarla('Carla: ...Vale. Eso es más difícil que un sí o un no. Pero vale.'); } },
      { texto: 'No lo uses. Haz lo que yo te diga.', accion: () => this.finCarla('Carla: ¿Y qué diferencia hay entre obedecerte a ti y obedecer a ATLAS?') },
      { texto: 'Úsalo. Es más cómodo.', accion: () => { this.cambiarRelacion('Carla', -1); this.finCarla('Carla: Ya. Eso es lo que ATLAS habría dicho.') } }
    ]));
  }

  finCarla(linea) {
    this.registry.set('c3_carlaLengua', true);
    this.decir([linea], () => this.carla.setFrame(fotogramaQuieto('arriba')));
  }

  salir() {
    if (!this.registry.get('c3_llave')) { this.decir(['Alex: Lucía tiene algo para mí. No me voy sin hablar con ella.']); return; }
    this.irA('archivo');
  }
}


// ---------- El archivo: auscultar los ídolos con el martillo ----------
// Antes de golpear, Alex predice cómo sonará. Lo hueco es lo que se presenta como eterno e indiscutible;
// lo lleno, lo que cambia, envejece y se ve.
const IDOLOS = [
  { id: 'cartel', x: 1110, y: 650, texto: 'auscultar el cartel de NEXUS', hueco: true,
    ver: 'Un cartel de NEXUS: «ATLAS. La verdad, sin dudas».',
    tras: 'Suena a hueco. Una verdad sin dudas, sin historia, que no puede cambiar: una momia conceptual.' },
  { id: 'fotos', x: 1690, y: 650, texto: 'auscultar las fotos de clase', hueco: false,
    ver: 'Fotos de clase de otros años. Caras que crecieron, que se fueron, que ya no están.',
    tras: 'Suena lleno. Lo que cambia, envejece y se va es lo real. Los sentidos no mienten cuando lo muestran.' },
  { id: 'perfil', x: 1490, y: 1040, texto: 'auscultar el archivador de perfiles', hueco: true,
    ver: 'Un archivador nuevo, de NEXUS, entre las estanterías viejas: «Perfiles definitivos de 2.º B».',
    tras: 'Suena a hueco. «Definitivo»: como si una persona no cambiara. Sacar a alguien del tiempo es embalsamarlo.' },
  { id: 'ventana', x: 1870, y: 670, texto: 'auscultar la ventana', hueco: false,
    ver: 'La ventana del sótano. La luz entra a ras de suelo y cambia con las nubes.',
    tras: 'Suena lleno. La luz cambia cada minuto. Es devenir, y es lo único que hay.' },
  { id: 'redacciones', x: 860, y: 1180, texto: 'auscultar la caja de redacciones', hueco: false,
    ver: 'Una caja de redacciones viejas, escritas a mano, llenas de tachones y correcciones.',
    tras: 'Suena lleno. Escritas, corregidas, cambiadas: vivas. Nadie las ha momificado todavía.' },
  { id: 'placa', x: 2040, y: 1000, texto: 'auscultar la placa de la puerta', hueco: true,
    ver: 'Una placa atornillada junto a las cajas: «Lo que dice ATLAS no se discute».',
    tras: 'Suena a hueco. Algo que no puede venir de nada ni ponerse en duda: lo más vacío puesto como lo primero.' }
];

class ArchivoScene extends EscenaJugable {
  constructor() { super('archivo'); }

  preload() {
    this.load.image('archivo', 'assets/archivo.png');
    this.cargarAlex();
  }

  create(datos) {
    this.prepararEscena('archivo', 2560, 1440);
    const r = this.registry, tras = datos && datos.tras;
    this.zonas.push(new Phaser.Geom.Rectangle(300, 560, 1960, 640));
    [
      [260, 440, 200, 720],      // estanterías de la pared izquierda
      [486, 520, 440, 90],       // estanterías del fondo
      [590, 540, 410, 510],      // bloque central de estanterías
      [970, 730, 90, 320],       // pila de paquetes
      [390, 1060, 370, 150],     // cajas de abajo a la izquierda
      [1160, 500, 120, 130],     // cajas del fondo
      [1290, 540, 210, 90],      // estantería del fondo
      [1504, 520, 90, 100], [1774, 500, 110, 130], [1890, 500, 180, 130],   // cajas y archivadores
      [2100, 440, 200, 720],     // estanterías de la pared derecha
      [1456, 700, 444, 230],     // mesa
      [1360, 760, 84, 160],      // carrito
      [1720, 840, 100, 150], [1920, 730, 110, 170],   // sillas
      [1760, 1040, 360, 170],    // cajas de abajo a la derecha
      [1190, 1020, 190, 190]     // la puerta
    ].forEach(([x, y, w, h]) => this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, w, h)));

    // Placa y archivador de NEXUS (añadidos al fondo)
    this.add.rectangle(2040, 1050, 120, 34, 0xdfe6ee).setStrokeStyle(2, 0x51606f).setDepth(1060);
    this.add.text(2040, 1050, 'ATLAS no se discute', { fontFamily: FUENTE, fontSize: '11px', color: '#22303d' }).setOrigin(0.5).setDepth(1061);
    this.add.rectangle(1490, 1110, 100, 70, 0x2c3e55).setStrokeStyle(2, 0x0e1a2b).setDepth(1105);
    this.add.text(1490, 1110, 'NEXUS\nperfiles', { fontFamily: FUENTE, fontSize: '13px', color: '#cfe0f2', align: 'center' }).setOrigin(0.5).setDepth(1106);
    this.bloqueos.push(new Phaser.Geom.Rectangle(1440, 1080, 100, 60));

    IDOLOS.forEach(o => this.anadirPunto(o.x, o.y, 110, o.texto, () => this.auscultar(o)));
    this.anadirPunto(1680, 960, 120, 'mirar los expedientes de la mesa', () => this.mesa());
    this.anadirPunto(1280, 990, 80, 'salir', () => this.salir());

    if (tras === 'razon1') { this.crearAlex(1680, 980, 'arriba'); this.dibujarAyuda(); this.trasElTexto(); return; }
    this.crearAlex(1310, 950, 'arriba');
    this.dibujarAyuda();
    if (r.get('c3_archivo')) { this.ponerObjetivo('Vuelve a casa. Irene espera tu respuesta.'); return; }
    if (this.auscultados() >= IDOLOS.length) { this.ponerObjetivo('Mira los expedientes de la mesa.'); return; }
    this.decir([
      'El archivo del sótano. Estanterías de metal, cajas de cartón, olor a papel viejo. Una sola ventana, a ras de calle.',
      'Y, entre lo viejo, cosas nuevas y brillantes de NEXUS. Como si alguien hubiera venido a ordenar el pasado.',
      'Alex saca el martillo de Marín. «Ausculta los ídolos. Los huecos suenan».'
    ], () => this.ponerObjetivo('Ausculta las cosas del archivo con el martillo. (0/6)'));
  }

  auscultados() { return Estado.lista(this.registry, 'c3_idolos').length; }

  auscultar(o) {
    const r = this.registry;
    if (Estado.lista(r, 'c3_idolos').includes(o.id)) { this.decir([o.tras]); return; }
    this.decir([o.ver], () => this.elegir('Antes de golpear: ¿cómo crees que sonará?', [
      { texto: 'A hueco: es un ídolo', accion: () => this.golpear(o, true) },
      { texto: 'Lleno: es algo vivo', accion: () => this.golpear(o, false) }
    ]));
  }

  golpear(o, prediccion) {
    const r = this.registry;
    this.pararAlex();
    this.bloqueado = true;
    // El golpe: un anillo que se abre desde el objeto
    const anillo = this.add.circle(o.x, o.y - 60, 20).setStrokeStyle(4, o.hueco ? 0x9fc1e8 : 0xe8c48a).setDepth(2000);
    this.tweens.add({ targets: anillo, scale: o.hueco ? 5 : 2, alpha: 0, duration: o.hueco ? 1400 : 500, onComplete: () => anillo.destroy() });
    if (o.hueco) this.cameras.main.shake(250, 0.003);
    Sonido.play(o.hueco ? 'martillo_hueco' : 'martillo_lleno');
    this.time.delayedCall(o.hueco ? 1100 : 500, () => {
      this.bloqueado = false;
      Estado.anadirALista(r, 'c3_idolos', o.id);
      const acierto = prediccion === o.hueco;
      if (acierto) r.set('c3_prediccionesBien', (r.get('c3_prediccionesBien') || 0) + 1);
      const n = this.auscultados();
      this.decir([(acierto ? 'Lo habías pensado bien. ' : 'No era lo que esperabas. ') + o.tras], () => {
        if (n < IDOLOS.length) { this.ponerObjetivo('Ausculta las cosas del archivo con el martillo. (' + n + '/6)'); return; }
        const bien = r.get('c3_prediccionesBien') || 0;
        if (bien >= 5) Estado.sumarNota(r, 'ingenio', 0.5);
        this.darTexto('niet_razon2');
        this.darTexto('niet_razon3');
        this.desbloquearNotas(['sentidos_nietzsche']);
        this.decir([
          'Alex: Lo que se presenta como eterno, definitivo, indiscutible, suena a hueco. Lo que cambia y envejece suena lleno.',
          'Alex: Y yo creía que era al revés.'
        ], () => this.ponerObjetivo('Mira los expedientes de la mesa.'));
      });
    });
  }

  mesa() {
    const r = this.registry;
    if (this.auscultados() < IDOLOS.length) { this.decir(['Expedientes viejos encima de la mesa. Antes, Alex quiere probar el martillo con lo demás.']); return; }
    if (r.get('razon1Hecha')) { this.decir(['El expediente de Eco sigue abierto sobre la mesa.']); return; }
    this.decir([
      'Sobre la mesa, alguien ha dejado abierta una carpeta. Etiqueta: «2.º B. Hace dos años. Expediente: ECO».',
      'Dentro, una fotocopia subrayada a lápiz por Marín. En el margen: «Lo que hacen con vosotros».'
    ], () => this.irA('subrayar', {
      texto: 'niet_razon1_frag', preguntas: SUBRAYAR_RAZON1, titulo: 'Crepúsculo de los ídolos',
      cierre: 'Sacar algo del tiempo para hacerlo eterno es convertirlo en una momia.',
      clave: 'razon1', atributo: 'teoria', volverA: 'archivo'
    }));
  }

  trasElTexto() {
    const r = this.registry;
    this.darTexto('niet_razon1');
    this.darObjeto('expediente_eco');
    this.desbloquearNotas(['egipticismo']);
    this.decir([
      'Debajo de la fotocopia, el expediente de Eco. La foto, arrancada. El nombre, tachado con rotulador negro.',
      'Solo quedan las redacciones, firmadas «Eco». Alex lee la primera línea de una.',
      '«No quiero que nadie me diga quién soy. Ni siquiera yo».',
      'Alex reconoce la letra antes de entender la frase. La forma de las «e». El paréntesis que nunca cierra.',
      'Alex: Esta letra es... como la mía.',
      'Al pie, un sello de NEXUS: «Perfil archivado. Fase 1: completada».',
      'El móvil de empresa vibra.',
      '«Irene: ATLAS dice que estás en el sótano. Sea lo que sea que buscas, no está ahí. Esta noche quiero tu respuesta».'
    ], () => {
      r.set('c3_archivo', true);
      this.ponerObjetivo('Vuelve a casa. Irene espera tu respuesta.');
    });
  }

  salir() {
    if (!this.registry.get('c3_archivo')) { this.decir(['Alex: Todavía no. Marín me ha mandado aquí por algo.']); return; }
    this.irA('nocheC3');
  }
}


// ---------- La noche: la respuesta a Irene y los juegos del profe ----------
class NocheC3Scene extends PisoScene {
  constructor() { super('nocheC3'); }

  create(datos) {
    this.montarPiso();
    this.add.rectangle(0, 0, 2560, 1440, 0x0a0c24, 0.55).setOrigin(0).setDepth(1500);
    const r = this.registry;
    const acostarse = () => this.acostarse();
    this.anadirPunto(1950, 960, 120, 'acostarse', acostarse);
    this.anadirPunto(1765, 680, 110, 'acostarse', acostarse);
    this.anadirPunto(670, 820, 120, 'usar el portátil', () => JuegosProfe.portatil(this,
      r.get('c3_respuesta') ? null : { texto: 'Responder a Irene', accion: () => this.responder() }));
    if (datos && datos.tras === 'juegoProfe') {
      this.crearAlex(670, 830, 'arriba');
      this.dibujarAyuda();
      JuegosProfe.alVolver(this, datos, () => this.ponerObjetivo(r.get('c3_respuesta') ? 'Acuéstate.' : 'Responde a Irene en el portátil.'));
      return;
    }
    this.crearAlex(545, 960, 'derecha');
    this.dibujarAyuda();
    if (r.get('c3_respuesta')) { this.ponerObjetivo('Acuéstate.'); return; }
    const lineas = [
      'Noche. El piso a oscuras. En el portátil, un mensaje sin leer de Irene: «¿Sí o no?».',
      'Alex: Marín se ha ido. Me ha dejado preguntas y un martillo. Y una letra que se parece demasiado a la mía.'
    ];
    if (r.get('vioReelProfe')) lineas.push('Alex: Y en el portátil, los juegos de aquel profe. Tiene unos de Nietzsche.');
    this.decir(lineas, () => this.ponerObjetivo('Responde a Irene en el portátil.'));
  }

  responder() {
    const r = this.registry;
    this.decir([
      'Alex abre el correo de Irene. Debajo del mensaje, ATLAS ya ha escrito una respuesta en gris, sugerida: «Sí. Cuenta conmigo».',
      'Solo hay que pulsar «enviar».'
    ], () => this.elegir('¿Qué le respondes a Irene?', [
      { texto: 'Enviar la sugerencia: «Sí. Cuenta conmigo».', accion: () => this.respuesta('si') },
      { texto: 'Borrarla y escribir: «No».', accion: () => this.respuesta('no') },
      { texto: 'Borrarla y escribir: «Lo pensaré yo. Mañana lo sabrás».', accion: () => this.respuesta('pensar') }
    ]));
  }

  respuesta(tipo) {
    const r = this.registry;
    r.set('c3_respuesta', tipo);
    const lineas = {
      si: ['Enviado. Al momento, ATLAS: «Respuesta prevista: sí. Precisión: 100 %».', 'Alex se queda mirando la pantalla. No sabe si lo ha decidido él.'],
      no: ['Enviado. Irene tarda tres segundos en contestar: «Qué decepción. Mañana hablamos». ATLAS no dice nada.', 'Alex: Por lo menos esa no la había previsto.'],
      pensar: ['Enviado. ATLAS parpadea: «Respuesta no prevista. Recalculando perfil».', 'Irene: «No tienes hasta mañana, Alex. Pero vale. Mañana».']
    }[tipo];
    if (tipo === 'si') this.cambiarTapadera(10);
    if (tipo === 'no') this.cambiarTapadera(-15);
    if (tipo === 'pensar') { this.cambiarTapadera(-5); Estado.sumarNota(r, 'disertacion', 0.3); }
    this.decir(lineas, () => this.ponerObjetivo('Acuéstate.'));
  }

  acostarse() {
    if (!this.registry.get('c3_respuesta')) { this.decir(['Alex: Irene está esperando. Antes de dormir, le tengo que responder. Lo que sea.']); return; }
    this.decir(['Alex se tumba. «No quiero que nadie me diga quién soy. Ni siquiera yo». La frase le da vueltas hasta que se duerme.'], () => this.irA('suenoC3'));
  }
}


// ---------- La mañana siguiente: el aula, sin dioses nuevos ----------
class AulaFinC3Scene extends EscenaJugable {
  constructor() { super('aulaFinC3'); }

  preload() {
    this.load.image('aula', 'assets/aula.png');
    this.cargarAlex();
    ['carla', 'dani', 'alumno', 'alumna'].forEach(n => this.cargarPersonaje(n, n + '.png'));
  }

  create(datos) {
    this.prepararEscena('aula', 2560, 1440);
    const r = this.registry, tras = datos && datos.tras;
    montarAula(this);
    AulaC3Scene.prototype.pantallaAtlas.call(this, 255, 0.72);
    this.textoPantalla.setText('FILOSOFÍA · 2.º B\nDesde el lunes:\nATLAS responde por ti.\nPreguntas: ninguna.');
    this.carla = this.anadirNPC('carla', 1455, 650, 'abajo');
    this.dani = this.anadirNPC('dani', 1110, 1190, 'arriba');
    this.alumna = this.anadirNPC('alumna', 960, 640, 'abajo');
    this.alumno = this.anadirNPC('alumno', 1780, 900, 'izquierda');
    this.tiza = this.add.text(1285, 372, '', { fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: '30px', color: '#eef2ea', align: 'center' }).setOrigin(0.5).setDepth(4);

    this.anadirPunto(1290, 660, 120, 'escribir en la pizarra', () => this.pizarra());
    [1030, 1110, 1470, 1560].forEach(x => this.anadirPunto(x, 500, 110, 'escribir en la pizarra', () => this.pizarra()));
    this.anadirPunto(1455, 650, 100, 'hablar con Carla', () => this.compi('carla'));
    this.anadirPunto(1110, 1190, 100, 'hablar con Dani', () => this.compi('dani'));
    this.anadirPunto(960, 640, 100, 'hablar con la chica de delante', () => this.compi('alumna'));
    this.anadirPunto(1780, 900, 100, 'hablar con el chico de la ventana', () => this.compi('alumno'));

    this.crearAlex(790, 950, 'derecha');
    this.dibujarAyuda();
    if (tras === 'final343') { this.final(); return; }
    if (r.get('c3_hecho')) { this.irA('rotulo', { titulo: 'Capítulo 4 · La circunstancia', subtitulo: 'Ortega y Gasset', despues: { escena: 'mananaC4' } }); return; }
    if (r.get('c3_pizarra')) { this.tiza.setText('¿Y tú qué piensas?'); this.ponerObjetivo('Habla con tus compañeros. (' + Estado.lista(r, 'c3_compis').length + '/4)'); return; }
    this.decir([
      'Primera hora. La pantalla azul ya está encendida cuando Alex entra.',
      'Alex no se sienta. Va directo a la pizarra. Debajo de la pantalla todavía queda un trozo de pizarra de verdad.'
    ], () => this.ponerObjetivo('Escribe en la pizarra.'));
  }

  pizarra() {
    const r = this.registry;
    if (r.get('c3_pizarra')) { this.decir(['En la pizarra, con la letra de Alex. La de Eco.']); return; }
    this.elegir('¿Qué escribes debajo de la pantalla?', [
      { texto: '«Seguidme: yo sé la verdad sobre ATLAS».', accion: () => this.decir([
        'Alex coge la tiza. Y se para.',
        'Alex: No. Eso es lo mismo que dice la pantalla. Un dios nuevo, con mi cara.'
      ], () => this.pizarra()) },
      { texto: '«ATLAS miente. Apagadlo».', accion: () => this.decir([
        'Alex: Si les digo qué pensar, solo cambio una pantalla por otra.'
      ], () => this.pizarra()) },
      { texto: '«¿Y tú qué piensas?».', accion: () => {
        r.set('c3_pizarra', true);
        Sonido.play('acierto');
        this.tiza.setText('¿Y tú qué piensas?');
        this.decir([
          'Alex escribe despacio, con su letra. La de Eco.',
          '«¿Y tú qué piensas?».',
          'No es una respuesta. Es una pregunta. Y nadie puede contestarla por otro.'
        ], () => this.ponerObjetivo('Habla con tus compañeros. (0/4)'));
      } }
    ]);
  }

  // Cada uno decide por su cuenta: unos sí y otros no
  compi(id) {
    const r = this.registry;
    if (!r.get('c3_pizarra')) { this.decir(['Alex: Primero, la pizarra.']); return; }
    const npc = { carla: this.carla, dani: this.dani, alumna: this.alumna, alumno: this.alumno }[id];
    const dir = { carla: 'abajo', dani: 'arriba', alumna: 'abajo', alumno: 'izquierda' }[id];
    const piensa = r.get('c3_carlaPiensa');
    const lineas = {
      carla: piensa
        ? ['Carla: Lo he pensado. Yo sola, como me dijiste. Voy a hacer los trabajos sin ATLAS. A lo mejor saco peor nota.', 'Carla: Pero serán míos. Y lo de Filosofía el año que viene... también lo voy a decidir yo.']
        : ['Carla: ¿«Y tú qué piensas»? Pues no lo sé. Llevo dos días sin saber qué pienso.', 'Carla: Pero por lo menos ahora me lo pregunto. Algo es algo.'],
      dani: ['Dani: Muy bonito lo de la pizarra. Yo voy a seguir usando ATLAS, ¿eh? Es comodísimo.', 'Dani: ...Aunque ahora, cuando me responde, me fastidia un poco no haberlo pensado yo antes. Gracias por eso, pesado.'],
      alumna: ['Alumna: Ayer me reí de ti. Lo del loco.', 'Alumna: Esta noche he buscado el texto. El de verdad, no el resumen. Tenías razón: no cabe en una línea.'],
      alumno: ['Alumno: Yo no sé si quiero pensar por mi cuenta. Da miedo. Es como salir de casa sin mapa.', 'Alex: Es justo eso.', 'Alumno: ...Ya. Me lo pensaré. Por mi cuenta, digo.']
    }[id];
    this.hablarCon(npc, lineas, () => {
      npc.setFrame(fotogramaQuieto(dir));
      Estado.anadirALista(r, 'c3_compis', id);
      const n = Estado.lista(r, 'c3_compis').length;
      if (n < 4) { this.ponerObjetivo('Habla con tus compañeros. (' + n + '/4)'); return; }
      this.decir([
        'Unos sí, otros no. Nadie ha seguido a Alex. Cada uno ha hecho su propio camino, o ha empezado a buscarlo.',
        'En la mesa vacía de Marín, alguien ha dejado una fotocopia. Otra vez su letra a lápiz: «Para leer en voz alta. Sin mí».'
      ], () => this.irA('subrayar', {
        texto: 'niet_343_frag', preguntas: SUBRAYAR_343, titulo: 'La gaya ciencia, §343',
        cierre: 'El mar está abierto. Cada uno con su barco.',
        clave: 'final343', atributo: 'comentario', volverA: 'aulaFinC3'
      }));
    });
  }

  final() {
    const r = this.registry;
    this.tiza.setText('¿Y tú qué piensas?');
    this.darTexto('niet_343');
    this.desbloquearNotas(['espiritus_libres']);
    r.set('c3_hecho', true);
    if (!r.get('c3_puntosFinal')) { r.set('c3_puntosFinal', true); Estado.sumarNota(r, 'teoria', 0.5); }
    const lineas = [
      'Alex lee el texto en voz alta, delante de la pantalla apagada. Alguien la ha desenchufado. Nadie dice quién.',
      'Alex: «Por fin nuestras naves pueden otra vez zarpar... el mar, nuestro mar, está otra vez abierto».',
      'Alex: Muerto un dios, no hace falta poner otro. Ni ATLAS. Ni Marín. Ni yo.'
    ];
    const resp = r.get('c3_respuesta');
    if (resp === 'si') lineas.push('El móvil de empresa vibra: «Irene: Buen trabajo, Alex. Lunes, fase 3». Alex lo apaga. Esa respuesta la escribió ATLAS, no él. Todavía puede corregirla.');
    else if (resp === 'no') lineas.push('El móvil de empresa vibra: «Irene: Tenemos que hablar. Hoy». Alex no contesta. Por primera vez, no tiene miedo.');
    else lineas.push('El móvil de empresa vibra: «Irene: ¿Y bien?». Alex escribe: «Todavía lo estoy pensando. Es lo que hacemos aquí».');
    lineas.push('En el móvil personal, un mensaje de un número desconocido: «Bien hecho, Eco. Ahora te toca salvar tu circunstancia. —J. M.».');
    this.decir(lineas, () => this.irA('rotulo', {
      titulo: 'Fin del capítulo 3', subtitulo: 'Los ídolos',
      despues: { escena: 'rotulo', datos: { titulo: 'Capítulo 4 · La circunstancia', subtitulo: 'Ortega y Gasset', despues: { escena: 'mananaC4' } } }
    }));
  }
}
