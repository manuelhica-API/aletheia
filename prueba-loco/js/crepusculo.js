// Crepúsculo de los ídolos: «La "razón" en la filosofía» (§1-6) y «Cómo el "mundo verdadero" acabó convirtiéndose en una fábula»
// Primera parte: el taller del embalsamador de conceptos. Segunda parte: el camino de la fábula, del alba al mediodía.
// Traducción de los pasajes: propia, a partir del original alemán (1889, dominio público). Algunos pasajes, abreviados.

const TC = {
  idiosincrasia: '¿Me preguntáis qué es idiosincrasia en los filósofos? Por ejemplo, su falta de sentido histórico, su odio a la idea misma de devenir, su egipticismo.',
  honor: 'Creen honrar una cosa cuando la deshistorizan, cuando la miran «desde la eternidad», cuando hacen de ella una momia.',
  momias: 'Todo lo que los filósofos han manejado desde hace milenios eran momias conceptuales: de sus manos no salió vivo nada real.',
  matan: 'Matan y rellenan de paja cuando adoran, esos señores idólatras de los conceptos: se vuelven un peligro mortal para todo cuando adoran.',
  muerte: 'La muerte, el cambio, la vejez, igual que la procreación y el crecimiento, son para ellos objeciones, incluso refutaciones. Lo que es no deviene; lo que deviene no es.',
  sentidos: '«Tiene que haber una apariencia, un engaño que nos impide ver lo que es: ¿dónde está el embaucador?». «¡Lo tenemos!», gritan dichosos, «¡es la sensibilidad! Estos sentidos nos engañan sobre el mundo verdadero».',
  heraclito: 'Con el más alto respeto pongo aparte el nombre de Heráclito. Mientras el resto de los filósofos rechazaba el testimonio de los sentidos porque mostraban multiplicidad y cambio, él lo rechazó porque mostraban las cosas como si tuvieran duración y unidad.',
  razon: 'Los sentidos no mienten ni como creían los eléatas ni como creía él: no mienten en absoluto. Lo que hacemos con su testimonio, eso es lo que introduce la mentira: la mentira de la unidad, de la cosa, de la sustancia, de la duración. La «razón» es la causa de que falseemos el testimonio de los sentidos.',
  aparente: 'Pero Heráclito tendrá eternamente razón en que el ser es una ficción vacía. El mundo «aparente» es el único: el «mundo verdadero» no es más que un añadido mentiroso.',
  nariz: '¡Y qué finos instrumentos de observación tenemos en los sentidos! Esta nariz, por ejemplo, de la que ningún filósofo ha hablado todavía con veneración y gratitud, es, por ahora, el más delicado de los instrumentos a nuestra disposición.',
  ciencia: 'Hoy tenemos ciencia exactamente en la medida en que nos hemos decidido a aceptar el testimonio de los sentidos.',
  confundir: 'La otra idiosincrasia de los filósofos no es menos peligrosa: consiste en confundir lo último con lo primero. Ponen al principio lo que viene al final: los «conceptos supremos», es decir, los más generales, los más vacíos, el último humo de la realidad que se evapora.',
  causasui: 'Lo superior no puede haber salido de lo inferior: todo lo de primer rango tiene que ser causa de sí mismo, causa sui. Así llegan a su estupendo concepto de «Dios»: lo último, lo más tenue, lo más vacío, puesto como lo primero.',
  gramatica: 'El lenguaje pertenece, por su origen, a la época de la psicología más rudimentaria. Ve por todas partes agentes y acciones: cree en la voluntad como causa, cree en el «yo» como ser, como sustancia, y proyecta esa fe en la sustancia sobre todas las cosas.',
  dios: '¡La «razón» en el lenguaje: oh, qué vieja embaucadora! Temo que no nos libraremos de Dios mientras sigamos creyendo en la gramática.',
  t1: 'Primera tesis. Las razones por las que se ha llamado «aparente» a este mundo fundamentan, más bien, su realidad. Otra clase de realidad es absolutamente indemostrable.',
  t2: 'Segunda tesis. Los rasgos que se han dado al «verdadero ser» de las cosas son los rasgos del no ser, de la nada. El «mundo verdadero» se ha construido contradiciendo al mundo real.',
  t3: 'Tercera tesis. Inventar fábulas sobre «otro» mundo no tiene sentido, salvo que domine en nosotros un instinto de calumnia y de sospecha contra la vida: entonces nos vengamos de la vida con la fantasmagoría de una vida «mejor».',
  t4: 'Cuarta tesis. Dividir el mundo en uno «verdadero» y otro «aparente», sea a la manera del cristianismo o a la de Kant, es solo un síntoma de vida que decae: de décadence.',
  f1: '1. El mundo verdadero, alcanzable para el sabio, el piadoso, el virtuoso: él vive en él, él es ese mundo. (La forma más antigua de la idea: una versión de «Yo, Platón, soy la verdad».)',
  f2: '2. El mundo verdadero, inalcanzable por ahora, pero prometido al sabio, al piadoso, al virtuoso, «al pecador que hace penitencia». (La idea progresa: se vuelve más sutil, más capciosa, más inalcanzable; se hace cristiana.)',
  f3: '3. El mundo verdadero, inalcanzable, indemostrable, imprometible, pero ya, en cuanto pensado, un consuelo, una obligación, un imperativo. (En el fondo, el viejo sol, pero visto a través de la niebla y el escepticismo; la idea, sublime, pálida, nórdica, de Königsberg.)',
  f4: '4. El mundo verdadero, ¿inalcanzable? En todo caso, no alcanzado. Y, como no alcanzado, desconocido. Por tanto, ni consuela, ni redime, ni obliga: ¿a qué podría obligarnos algo desconocido? (Mañana gris. Primer bostezo de la razón. Canto del gallo del positivismo.)',
  f5: '5. El «mundo verdadero»: una idea que ya no sirve para nada, que ya ni siquiera obliga; una idea inútil, superflua, por tanto refutada: ¡eliminémosla! (Día claro; desayuno; vuelven el buen sentido y la alegría; Platón se pone rojo de vergüenza; jaleo endiablado de todos los espíritus libres.)',
  f6: '6. Hemos eliminado el mundo verdadero: ¿qué mundo ha quedado? ¿El aparente, quizá? ¡No! ¡Con el mundo verdadero hemos eliminado también el aparente! (Mediodía; instante de la sombra más corta; fin del error más largo; punto culminante de la humanidad; INCIPIT ZARATHUSTRA.)'
};

const NOTAS_C = {
  momias: 'Los filósofos «embalsaman» la realidad: la sacan del tiempo para que no cambie, y así la convierten en conceptos muertos. Es la crítica de Nietzsche a la metafísica desde Parménides y Platón.',
  sentidos: 'Si lo verdadero no cambia y los sentidos solo muestran cambio, la conclusión de los filósofos es: los sentidos mienten. Nietzsche le da la vuelta al razonamiento.',
  heraclito: 'Heráclito es el filósofo del devenir («todo fluye»). Nietzsche lo admira, pero le corrige: los sentidos tampoco mienten cuando muestran permanencia.',
  aparente: 'Frase clave para la PAU: el mundo que se cambia y se siente es el único que hay. El «mundo verdadero» es un invento añadido.',
  nariz: 'La broma va en serio: la nariz es un instrumento fino y ningún filósofo la ha respetado. La ciencia avanza cuando se fía de los sentidos y los afina, no cuando los desprecia.',
  confundir: 'Los conceptos más generales (el Ser, el Bien, la Verdad) son los más vacíos: lo que queda cuando quitas todo lo concreto. Y los filósofos los ponen al principio, como si fueran el origen de todo.',
  causasui: '«Causa sui»: causa de sí mismo. Es como se ha definido a Dios. Para Nietzsche es el último humo de la realidad puesto en el primer lugar.',
  gramatica: 'Como la frase necesita sujeto y verbo, creemos que detrás de cada acción hay una cosa que actúa. El ejemplo del rayo es del propio Nietzsche (Genealogía de la moral): el rayo no es algo aparte de su brillar.',
  tesis12: 'Las dos primeras tesis: lo que se usaba para despreciar este mundo (que cambia, que se ve, que se toca) es justo lo que prueba que es real. Y el «mundo verdadero» se fabricó con los rasgos de la nada: inmóvil, sin tiempo, sin cuerpo.',
  tesis34: 'Las dos últimas: inventar un mundo mejor es una venganza contra la vida, un síntoma de vida que decae (décadence). Nietzsche mete en el mismo saco al cristianismo y a Kant.',
  f1: 'Primera etapa: Platón. El mundo verdadero (las Ideas) está al alcance del sabio, que vive en él.',
  f2: 'Segunda: el cristianismo. El mundo verdadero ya no se alcanza en esta vida: se promete para después, al que se arrepiente. Nietzsche lo llama «platonismo para el pueblo».',
  f3: 'Tercera: Kant (Königsberg era su ciudad). El mundo verdadero no se puede conocer ni demostrar, pero se sigue pensando como consuelo y como deber moral.',
  f4: 'Cuarta: el positivismo. Si el mundo verdadero no se conoce, no puede obligarnos a nada. La razón empieza a despertarse: primer bostezo, canto del gallo.',
  f5: 'Quinta: los espíritus libres, el propio Nietzsche de aquellos años. La idea de un mundo verdadero ya no sirve para nada, así que se elimina. Platón se avergüenza.',
  f6: 'Sexta, la clave: si quitamos el mundo verdadero, ya no tiene sentido llamar «aparente» a este, que solo lo era por comparación. Queda un único mundo. A mediodía, la sombra es la más corta: empieza Zaratustra.'
};

// =====================================================================
// EL TALLER DE LAS MOMIAS
// =====================================================================
const SUELO_TALLER = [[300, 470], [560, 390], [640, 380], [900, 350], [1100, 400], [1270, 480], [1440, 520], [1450, 600], [1300, 690], [1220, 800], [1050, 820], [880, 880], [620, 880], [400, 760], [260, 700], [200, 620]];
const BLOQUES_TALLER = [[560, 420, 440, 270], [1060, 520, 240, 230], [1330, 460, 120, 100], [355, 610, 75, 130], [610, 760, 250, 140], [880, 770, 300, 130], [1010, 750, 160, 130]];
const VIVOS = [
  { vivo: 'Una flor que se está abriendo', momia: 'LA FLOR\n(en sí)' },
  { vivo: 'Un niño que crece', momia: 'EL HOMBRE\n(esencia)' },
  { vivo: 'Un río que corre', momia: 'EL RÍO\n(siempre el mismo)' }
];
const ESCALERA_CONCEPTOS = ['Este perro que ladra ahora mismo', 'Los perros', 'Los mamíferos', 'Los seres vivos', 'El Ser'];

class TallerScene extends EscenaBase {
  constructor() { super('taller'); }
  init() { this.yendo = false; this.bloqueado = false; this.fase = 'inicio'; }

  create() {
    this.registry.set('notas', this.registry.get('notas') || 0);
    this.montar({ fondo: 'taller', suelo: SUELO_TALLER, bloques: BLOQUES_TALLER, yo: [750, 830, 'arriba'], noche: 0.35 });
    [[392, 615], [848, 292], [1108, 348]].forEach(([x, y], i) => {
      const l = this.luz(x, y, 0.8, 0.75);
      this.tweens.add({ targets: l, alpha: 0.55, duration: 200 + i * 40, yoyo: true, repeat: -1 });
    });
    this.embalsamador = this.npc('embalsamador', ...P(760, 735), 'abajo');
    this.heraclito = this.personaje('heraclito', ...P(1030, 330), 'abajo').setVisible(false);

    const en = f => () => this.fase === f;
    this.puntos = [
      { quien: this.embalsamador, texto: 'hablar con el embalsamador', activo: () => ['inicio', 'sentidos', 'tarros'].includes(this.fase), accion: () => this.hablarEmbalsamador() },
      { x: 780, y: 700, r: 110, texto: 'ir a la mesa de embalsamar', activo: en('mesa'), accion: () => this.abrirMesa() },
      { x: 1380, y: 580, r: 120, texto: 'mirar la vitrina', activo: () => this.fase === 'vitrina' || this.fase === 'abrir', accion: () => this.vitrina() },
      { quien: this.heraclito, texto: 'hablar con Heráclito', activo: () => ['heraclito', 'tesis'].includes(this.fase), accion: () => this.hablarHeraclito() },
      { x: 300, y: 560, r: 130, texto: 'ordenar los tarros', activo: en('ordenar'), accion: () => this.ordenar() },
      { x: 880, y: 700, r: 110, texto: 'leer el pergamino', activo: en('pergamino'), accion: () => this.pergamino() },
      { x: 1050, y: 410, r: 120, texto: 'subir por la escalera', activo: en('subir'), accion: () => { Sonido.puerta(); this.irA('camino'); } }
    ];

    Sonido.iniciar();
    Sonido.callar(0.3);
    Sonido.ambiente('fuego', 0.2, 3);
    Sonido.ambiente('dron', 0.25, 3);
    this.time.delayedCall(800, () => this.decir([
      'Un sótano de piedra, bajo tierra. Huele a resina y a lino viejo.',
      'En las estanterías, cientos de vasijas con etiquetas. En el centro, una mesa larga de piedra.',
      { t: TC.idiosincrasia, nota: null }
    ], () => this.objetivo('Habla con el embalsamador.')));
  }

  hablarEmbalsamador() {
    if (this.fase === 'inicio') {
      this.fase = 'mesa';
      this.decir([
        'Embalsamador: Bienvenido al taller. Aquí honramos las cosas como se merecen: las sacamos del tiempo.',
        'Embalsamador: Lo que cambia, lo que crece, lo que se muere... eso no es digno de ser. Ven a la mesa. Te enseñaré el oficio.'
      ], () => this.objetivo('Ve a la mesa de embalsamar.'));
    } else if (this.fase === 'sentidos') {
      this.fase = 'vitrina';
      this.decir([
        'Embalsamador: Pero algo nos estorba. Si lo que es no cambia, ¿por qué vemos cambiar todo?',
        { t: TC.sentidos, nota: NOTAS_C.sentidos },
        'Embalsamador: Los tengo bien guardados en la vitrina de la derecha. Que no se escapen.'
      ], () => this.objetivo('Mira la vitrina.'));
    } else if (this.fase === 'tarros') {
      this.fase = 'ordenar';
      this.decir([
        'Embalsamador: ¡Cierre esa vitrina! Mire mejor mis tarros, joven: mis conceptos.',
        'Embalsamador: Póngalos en orden, de lo más real a lo más... elevado. Ya verá qué bien quedan.'
      ], () => this.objetivo('Ordena los tarros de la estantería de la izquierda.'));
    }
  }

  // ---------- La mesa: envolver lo vivo hasta volverlo concepto ----------
  abrirMesa() {
    this.fase = 'envolviendo';
    this.objetivo('');
    this.bloqueado = true;
    const c = this.mesa = this.add.container(0, 0).setScrollFactor(0).setDepth(9200);
    c.add(this.add.rectangle(0, 0, 1280, 720, 0x14110f, 0.92).setOrigin(0));
    c.add(this.add.text(640, 60, 'LA MESA DE EMBALSAMAR', { fontFamily: FUENTE, fontSize: '28px', fontStyle: 'bold', color: '#f3e6c8' }).setOrigin(0.5).setLetterSpacing(6));
    this.txtMesa = this.add.text(640, 104, '', { fontFamily: FUENTE, fontSize: '19px', color: '#d6c3a0', align: 'center' }).setOrigin(0.5);
    c.add(this.txtMesa);
    this.frascos = VIVOS.map((v, i) => {
      const x = 330 + i * 310;
      const g = this.add.graphics();
      const t = this.add.text(x, 360, v.vivo, { fontFamily: FUENTE, fontSize: '22px', fontStyle: 'bold', color: '#c8e0a8', align: 'center', wordWrap: { width: 230 } }).setOrigin(0.5);
      const marco = this.add.rectangle(x, 360, 260, 300, 0x23301f).setStrokeStyle(3, 0x8fb87a);
      c.add([marco, g, t]);
      if (i > 0) [marco, t].forEach(o => o.setAlpha(0.25));
      // Lo vivo se mueve un poco
      const latir = this.tweens.add({ targets: t, scale: 1.06, duration: 700, yoyo: true, repeat: -1 });
      return { x, g, t, marco, latir, vueltas: 0 };
    });
    this.actual = 0;
    this.txtMesa.setText((TACTIL ? 'Toca' : 'Pulsa E') + ' para envolverlo en vendas. Cuatro vueltas.');
    c.setAlpha(0);
    this.tweens.add({ targets: c, alpha: 1, duration: 500 });
    this.alPulsar = () => this.envolver();
    this.alTocar = () => this.envolver();
  }

  envolver() {
    const f = this.frascos[this.actual];
    if (!f || f.vueltas >= 4) return;
    f.vueltas++;
    Sonido.venda();
    const y = 230 + f.vueltas * 52;
    f.g.fillStyle(0xe8dcc0, 0.95).fillRect(f.x - 130, y, 260, 34);
    f.g.lineStyle(2, 0x9c8e70).strokeRect(f.x - 130, y, 260, 34);
    f.g.lineStyle(1, 0xb8aa88).lineBetween(f.x - 130, y + 17, f.x + 130, y + 12);
    if (f.vueltas < 4) return;
    f.latir.stop(); f.t.setScale(1);
    this.time.delayedCall(300, () => {
      f.g.clear();
      f.marco.setFillStyle(0x3a352d).setStrokeStyle(3, 0xa8977a);
      f.t.setText(VIVOS[this.actual].momia).setColor('#e8dcc0');
      this.tweens.add({ targets: f.marco, scaleY: 0.92, duration: 200, yoyo: true });
      Sonido.golpe();
      this.actual++;
      const sig = this.frascos[this.actual];
      if (sig) { [sig.marco, sig.t].forEach(o => this.tweens.add({ targets: o, alpha: 1, duration: 400 })); return; }
      this.alPulsar = null; this.alTocar = null;
      this.txtMesa.setText('Ya no crecen, ya no corren, ya no se abren. Ya «son».');
      this.time.delayedCall(2200, () => this.tweens.add({ targets: this.mesa, alpha: 0, duration: 600, onComplete: () => {
        this.mesa.destroy();
        this.bloqueado = false;
        this.decir([
          'Embalsamador: ¿Ve qué hermosas? Eternas. Nada podrá ya cambiarlas.',
          TC.honor,
          { t: TC.momias, nota: NOTAS_C.momias },
          TC.matan,
          TC.muerte
        ], () => { this.fase = 'sentidos'; this.objetivo('Habla otra vez con el embalsamador.'); });
      } }));
    });
  }

  // ---------- La vitrina de los sentidos ----------
  vitrina() {
    if (this.fase === 'vitrina') {
      this.fase = 'esperando';
      this.decir([
        'Dentro de la vitrina, cinco piezas con su cartelito: un ojo de cristal, una oreja de barro, una lengua de cobre, una mano de cera... y una nariz.',
        'Cartel: «Los sentidos. Peligrosos. Engañan sobre el mundo verdadero.»',
        'Se oyen pasos en la escalera. Alguien baja con fuego en la mano.'
      ], () => this.bajaHeraclito());
    } else {
      this.fase = 'tarros';
      Sonido.cristal();
      this.decir([
        'Abres la vitrina. Los sentidos vuelven a sentir: huele a resina, a humo, a piedra mojada.',
        { t: TC.nariz, nota: NOTAS_C.nariz },
        TC.ciencia,
        'Embalsamador: ¡Qué hace! ¡Ciérrela!'
      ], () => this.objetivo('Habla con el embalsamador.'));
    }
  }

  bajaHeraclito() {
    this.heraclito.setVisible(true).setAlpha(0);
    this.tweens.add({ targets: this.heraclito, alpha: 1, duration: 600 });
    this.luzH = this.luz(1030, 300, 0.5, 0.7);
    this.porFotograma = () => { if (this.heraclito.visible) this.luzH.setPosition(this.heraclito.x - 30, this.heraclito.y - 60); };
    this.caminar(this.heraclito, [P(1040, 380), P(1060, 440)], 70, () => {
      this.mirarA(this.heraclito, this.yo);
      this.fase = 'heraclito';
      this.objetivo('Habla con el recién llegado.');
    });
  }

  hablarHeraclito() {
    if (this.fase === 'heraclito') {
      this.fase = 'abrir';
      this.decir([
        'Heráclito: Nadie se baña dos veces en el mismo río. Y aquí abajo pretenden meter el río en un tarro.',
        { t: TC.heraclito, nota: NOTAS_C.heraclito },
        TC.razon,
        { t: TC.aparente, nota: NOTAS_C.aparente },
        'Heráclito: Abre esa vitrina. Los sentidos no mienten.'
      ], () => this.objetivo('Abre la vitrina.'));
    } else if (this.fase === 'tesis') {
      this.fase = 'subir';
      this.decir([
        'Heráclito: Ya lo has visto todo. Te lo resumo en cuatro tesis.',
        TC.t1,
        { t: TC.t2, nota: NOTAS_C.tesis12 },
        TC.t3,
        { t: TC.t4, nota: NOTAS_C.tesis34 },
        'Heráclito: Ahora sube. Arriba te espera una historia: cómo el «mundo verdadero» acabó convirtiéndose en una fábula.'
      ], () => this.objetivo('Sube por la escalera del fondo.'));
    }
  }

  // ---------- Los tarros: de lo más real a lo más vacío ----------
  ordenar() {
    this.fase = 'ordenando';
    this.objetivo('');
    this.colocados = [];
    this.fila = this.add.container(0, 0).setScrollFactor(0).setDepth(9100);
    this.fila.add(this.add.rectangle(640, 120, 1260, 110, 0x14110f, 0.9).setStrokeStyle(2, 0xa8977a));
    this.etiqIzq = this.add.text(30, 72, 'más real', { fontFamily: FUENTE, fontSize: '14px', color: '#c8e0a8' });
    this.etiqDer = this.add.text(1250, 72, 'más vacío', { fontFamily: FUENTE, fontSize: '14px', color: '#a8977a' }).setOrigin(1, 0);
    this.fila.add([this.etiqIzq, this.etiqDer]);
    this.siguienteTarro();
  }

  siguienteTarro() {
    const n = this.colocados.length;
    if (n === ESCALERA_CONCEPTOS.length) { this.voltear(); return; }
    const quedan = ESCALERA_CONCEPTOS.filter(c => !this.colocados.includes(c));
    const pregunta = n === 0 ? '¿Cuál es lo más real, lo más concreto?' : 'Y un paso más general, más vacío, ¿cuál sigue?';
    this.elegir(pregunta, Phaser.Utils.Array.Shuffle(quedan.slice()).map(c => ({
      texto: c,
      accion: () => {
        if (c !== ESCALERA_CONCEPTOS[n]) {
          Sonido.extranar();
          this.cameras.main.shake(150, 0.003);
          this.decir(['No es ese. ' + (n === 0 ? 'Lo más real es lo más concreto: algo que está pasando aquí y ahora.' : 'Cada paso quita un poco de realidad: busca el que es solo un poco más general que «' + this.colocados[n - 1] + '».')], () => this.siguienteTarro());
          return;
        }
        this.colocados.push(c);
        Sonido.alivio();
        const t = this.add.text(140 + n * 250, 124, c, { fontFamily: FUENTE, fontSize: '18px', fontStyle: 'bold', color: '#f3e6c8', align: 'center', wordWrap: { width: 220 } }).setOrigin(0.5).setAlpha(0);
        this.fila.add(t);
        this.tweens.add({ targets: t, alpha: 1 - n * 0.17, duration: 400 });
        t.indice = n;
        this.siguienteTarro();
      }
    })));
  }

  voltear() {
    this.rotulo('«El Ser»: el último humo\nde la realidad que se evapora', 34, '#d6c3a0', 1600);
    this.time.delayedCall(2600, () => this.decir([
      'Embalsamador: ¡Al revés! ¡Lo ha puesto todo al revés!',
      'Embalsamador: Lo más alto tiene que ser lo primero. Lo superior no puede salir de lo inferior.',
      () => {
        Sonido.giro();
        this.fila.list.filter(o => o.indice !== undefined).forEach(t => this.tweens.add({ targets: t, x: 140 + (4 - t.indice) * 250, duration: 1200, ease: 'Cubic.easeInOut' }));
        this.etiqIzq.setText('PRIMERO · causa de todo').setColor('#e8b04a');
        this.etiqDer.setText('lo último').setColor('#a8977a');
      },
      'El embalsamador da la vuelta a la fila: «El Ser» pasa al principio, como causa de todo lo demás.',
      { t: TC.confundir, nota: NOTAS_C.confundir },
      { t: TC.causasui, nota: NOTAS_C.causasui }
    ], () => {
      this.tweens.add({ targets: this.fila, alpha: 0, duration: 600, onComplete: () => this.fila.destroy() });
      this.fase = 'pergamino';
      this.decir(['Embalsamador: Y si no me cree, lea el pergamino del atril. Lo dice la gramática.'], () => this.objetivo('Lee el pergamino del atril.'));
    }));
  }

  // ---------- El pergamino: el rayo y su brillar ----------
  pergamino() {
    this.fase = 'leyendo';
    this.objetivo('');
    this.bloqueado = true;
    const c = this.perg = this.add.container(0, 0).setScrollFactor(0).setDepth(9200);
    c.add(this.add.rectangle(0, 0, 1280, 720, 0x14110f, 0.92).setOrigin(0));
    c.add(this.add.rectangle(640, 360, 900, 420, 0xe8dcc0).setStrokeStyle(4, 0x8a7a5a));
    this.sujeto = this.add.text(560, 360, 'El rayo', { fontFamily: 'Georgia, serif', fontSize: '64px', color: '#2a2118' }).setOrigin(1, 0.5);
    this.verbo = this.add.text(580, 360, 'brilla.', { fontFamily: 'Georgia, serif', fontSize: '64px', color: '#2a2118' }).setOrigin(0, 0.5);
    this.txtPerg = this.add.text(640, 520, (TACTIL ? 'Toca' : 'Pulsa E') + ' para mirar la frase de cerca.', { fontFamily: FUENTE, fontSize: '19px', color: '#5a4a34', align: 'center', wordWrap: { width: 800 } }).setOrigin(0.5);
    c.add([this.sujeto, this.verbo, this.txtPerg]);
    c.setAlpha(0);
    this.tweens.add({ targets: c, alpha: 1, duration: 500 });
    this.pasoPerg = 0;
    this.alPulsar = () => this.avanzarPerg();
    this.alTocar = () => this.avanzarPerg();
  }

  avanzarPerg() {
    this.pasoPerg++;
    if (this.pasoPerg === 1) {
      Sonido.trueno();
      this.cameras.main.flash(200, 255, 255, 240);
      this.tweens.add({ targets: this.sujeto, y: 250, alpha: 0.55, duration: 900, ease: 'Cubic.easeOut' });
      this.txtPerg.setText('La gramática separa «el rayo» de «brillar», como si hubiera una cosa detrás que hace la acción: un sujeto, una sustancia.');
    } else if (this.pasoPerg === 2) {
      this.tweens.add({ targets: this.sujeto, alpha: 0, duration: 900 });
      this.tweens.add({ targets: this.verbo, x: 470, duration: 900 });
      this.txtPerg.setText('Pero no hay ningún rayo aparte de su brillar. El rayo ES el brillar. La «cosa» de detrás la pone el lenguaje.');
    } else if (this.pasoPerg === 3) {
      this.alPulsar = null; this.alTocar = null;
      this.tweens.add({ targets: this.perg, alpha: 0, duration: 500, onComplete: () => {
        this.perg.destroy();
        this.bloqueado = false;
        this.decir([
          { t: TC.gramatica, nota: NOTAS_C.gramatica },
          TC.dios,
          'Heráclito te hace una seña desde el pie de la escalera.'
        ], () => { this.fase = 'tesis'; this.objetivo('Habla con Heráclito.'); });
      } });
    }
  }
}

// =====================================================================
// EL CAMINO DE LA FÁBULA: seis paradas, del alba al mediodía
// =====================================================================
const SUELO_CAMINO = [[0, 300], [300, 350], [440, 310], [560, 260], [760, 210], [860, 140], [940, 120], [1060, 130], [1150, 210], [1250, 300], [1600, 300], [1600, 900], [0, 900]];
const BLOQUES_CAMINO = [[100, 770, 200, 70], [290, 730, 250, 55], [740, 705, 125, 45], [955, 655, 110, 50], [1060, 615, 140, 50], [540, 670, 210, 150], [480, 410, 170, 170], [495, 575, 145, 45], [960, 260, 110, 230], [545, 170, 150, 160], [990, 100, 30, 40]];
const PARADAS = [
  { x: 640, y: 845, lugar: 'el templo en ruinas', t: 'f1', oscuro: 0.5, sombra: 95 },
  { x: 600, y: 615, lugar: 'la capilla', t: 'f2', oscuro: 0.42, sombra: 80 },
  { x: 990, y: 515, lugar: 'la torre', t: 'f3', oscuro: 0.32, sombra: 62 },
  { x: 650, y: 355, lugar: 'el observatorio', t: 'f4', oscuro: 0.22, sombra: 44 },
  { x: 880, y: 260, lugar: 'el desayuno', t: 'f5', oscuro: 0.08, sombra: 24 },
  { x: 990, y: 155, lugar: 'la cima', t: 'f6', oscuro: 0, sombra: 3 }
];

class CaminoScene extends EscenaBase {
  constructor() { super('camino'); }
  init() { this.yendo = false; this.bloqueado = true; this.parada = 0; this.largoSombra = 120; }

  create() {
    this.montar({ fondo: 'camino', suelo: SUELO_CAMINO, bloques: BLOQUES_CAMINO, yo: [850, 870, 'arriba'], noche: 0.6 });
    this.oscuridad.setFillStyle(0x2b3560, 0.6);
    this.niebla = this.add.rectangle(-100, -100, 1480, 920, 0xdfe4ea, 0).setOrigin(0).setScrollFactor(0).setDepth(6002);
    this.sombra = this.add.ellipse(0, 0, 40, 18, 0x10141c, 0.5).setDepth(1);
    this.platon = this.personaje('platon', ...P(760, 835), 'izquierda');
    this.guia = this.luz(PARADAS[0].x, PARADAS[0].y - 30, 0.6, 0.6);
    this.tweens.add({ targets: this.guia, scale: 0.8, alpha: 0.3, duration: 900, yoyo: true, repeat: -1 });

    this.puntos = PARADAS.map((p, i) => ({ x: p.x, y: p.y, r: 120, texto: i === 0 ? 'hablar con Platón' : 'mirar ' + p.lugar, activo: () => this.parada === i && !this.hablando, accion: () => this.llegar(i) }));
    this.porFotograma = () => this.ponerSombra();

    Sonido.iniciar();
    Sonido.callar(0.3);
    Sonido.ambiente('viento', 0.18, 3);
    this.time.delayedCall(800, () => this.decir([
      'Arriba no hay techo: un camino de tierra sube por la colina. Todavía es de noche.',
      'Historia de un error, en seis paradas. Mira tu sombra: es muy larga.'
    ], () => { this.bloqueado = false; this.objetivo('Sigue el camino. Primera parada: el templo en ruinas.'); }));
  }

  ponerSombra() {
    this.sombra.setPosition(this.yo.x + this.largoSombra / 2, this.yo.y - 2).setSize(36 + this.largoSombra, 18).setDepth(this.yo.depth - 1);
  }

  llegar(i) {
    const p = PARADAS[i];
    this.parada = -1;
    this.objetivo('');
    const efectos = [
      () => {},
      () => Sonido.campana(220, 0.1),
      () => { this.tweens.add({ targets: this.niebla, fillAlpha: 0.38, duration: 1500 }); Sonido.ambiente('viento', 0.3, 2); },
      () => { this.tweens.add({ targets: this.niebla, fillAlpha: 0, duration: 1500 }); Sonido.gallo(); },
      () => {
        this.platon.setPosition(...P(930, 270)).setVisible(true).setAlpha(1).setTint(0xff9a9a);
        this.mirarA(this.platon, this.yo);
        Sonido.risas();
      },
      () => { Sonido.ambiente('viento', 0.05, 3); Sonido.ambiente('coro', 0.3, 3); }
    ];
    efectos[i]();
    this.tweens.add({ targets: this.oscuridad, fillAlpha: p.oscuro, duration: 2500 });
    this.tweens.add({ targets: this, largoSombra: p.sombra, duration: 2500, onUpdate: () => this.ponerSombra() });
    const extra = i === 0 ? ['Platón: Yo, Platón, soy la verdad. El mundo verdadero está aquí, al alcance del sabio.'] : i === 4 ? ['Platón se ha puesto rojo de vergüenza. Alrededor, los espíritus libres desayunan y hacen un jaleo endiablado.'] : [];
    this.time.delayedCall(i === 0 ? 0 : 600, () => this.decir(extra.concat([{ t: TC[p.t], nota: NOTAS_C[p.t] }]), () => this.trasParada(i)));
  }

  trasParada(i) {
    if (i === 0) this.tweens.add({ targets: this.platon, alpha: 0, duration: 900, onComplete: () => this.platon.setVisible(false) });
    if (i === 4) this.tweens.add({ targets: this.platon, alpha: 0, duration: 1200, delay: 800, onComplete: () => this.platon.setVisible(false) });
    if (i === 5) { this.final(); return; }
    this.parada = i + 1;
    const sig = PARADAS[i + 1];
    this.guia.setPosition(sig.x * K, (sig.y - 30) * K);
    this.objetivo('Siguiente parada: ' + sig.lugar + '.');
  }

  final() {
    this.guia.setVisible(false);
    this.rotulo('INCIPIT ZARATHUSTRA', 54, '#f3e6c8', 2200);
    this.time.delayedCall(3200, () => this.decir([
      'Mediodía. Tu sombra casi ha desaparecido. Desde la cima se ve todo el camino: no hay otro mundo detrás de este.'
    ], () => this.elegir('¿Por qué, al eliminar el mundo verdadero, desaparece también el aparente?', Phaser.Utils.Array.Shuffle([
      { texto: 'Porque «aparente» solo tenía sentido frente a uno «verdadero»', accion: () => this.cierre(true) },
      { texto: 'Porque los sentidos demuestran que todo era una ilusión', accion: () => this.cierre(false) },
      { texto: 'Porque la ciencia moderna ha sustituido a los dos mundos', accion: () => this.cierre(false) }
    ]))));
  }

  cierre(bien) {
    this.decir([
      bien ? 'Eso es. Sin un mundo «verdadero» con el que compararlo, este deja de ser «aparente»: es el único que hay.'
        : 'No. La clave es que «aparente» solo significaba algo comparado con el mundo «verdadero». Si quitas uno, el otro pierde su nombre.',
      'Manuel: Seis paradas: Platón, el cristianismo, Kant, el positivismo, los espíritus libres y Zaratustra. Es una historia de la filosofía en una página.',
      'Manuel: Y fíjate en la luz. Empieza de noche y acaba a mediodía, cuando la sombra es más corta. Para Nietzsche, el error más largo termina ahí.'
    ], () => this.cartelFin('Mediodía.', 'El instante de la sombra más corta.', 16));
  }
}
