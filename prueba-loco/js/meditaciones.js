// Meditaciones metafísicas, I y II · «Junto al fuego»
// Holanda, invierno. Descartes, ya adulto y en bata, aplica la primera regla del método hasta el final:
// los sentidos, el sueño, el genio maligno... y lo único que resiste: soy, existo, una cosa que piensa.
// Texto: Meditaciones I y II (traducción de los apuntes de clase).

const TM = {
  sentidos: 'Todo lo que he admitido hasta el presente como más seguro y verdadero, lo he aprendido de los sentidos o por los sentidos; ahora bien, he experimentado a veces que tales sentidos me engañaban, y es prudente no fiarse nunca por entero de quienes nos han engañado una vez.',
  sueno: '¡Cuántas veces no me habrá ocurrido soñar, por la noche, que estaba aquí mismo, vestido, junto al fuego, estando en realidad desnudo y en la cama!',
  ilusiones: 'Pero, pensándolo mejor, recuerdo haber sido engañado, mientras dormía, por ilusiones semejantes.',
  indicios: 'Y fijándome en este pensamiento, veo de un modo tan manifiesto que no hay indicios concluyentes ni señales que basten a distinguir con claridad el sueño de la vigilia, que acabo atónito, y mi estupor es tal que casi puede persuadirme de que estoy durmiendo.',
  mates: 'Pues, duerma yo o esté despierto, dos más tres serán siempre cinco, y el cuadrado no tendrá más de cuatro lados; no pareciendo posible que verdades tan patentes puedan ser sospechosas de falsedad o incertidumbre alguna.',
  genio: 'Así pues, supondré que hay, no un verdadero Dios —que es fuente suprema de verdad—, sino cierto genio maligno, no menos artero y engañador que poderoso, el cual ha usado de toda su industria para engañarme.',
  exteriores: 'Pensaré que el cielo, el aire, la tierra, los colores, las figuras, los sonidos y las demás cosas exteriores, no son sino ilusiones y ensueños, de los que él se sirve para atrapar mi incredulidad.',
  mismo: '¿Acaso no soy yo el mismo que duda casi de todo, que entiende, sin embargo, ciertas cosas, que afirma ser ésas solas las verdaderas, que niega todas las demás, que quiere conocer otras, que no quiere ser engañado, que imagina muchas cosas —aun contra su voluntad— y que siente también otras muchas, por mediación de los órganos de su cuerpo?',
  existo: '¿Hay algo de esto que no sea tan verdadero como es cierto que soy, que existo, aun en el caso de que estuviera siempre dormido, y de que quien me ha dado el ser empleara todas sus fuerzas en burlarme?',
  evidente: 'Pues es de suyo tan evidente que soy yo quien duda, entiende y desea, que no hace falta añadir aquí nada para explicarlo.',
  imaginar: 'Y también es cierto que tengo la potestad de imaginar: pues aunque pueda ocurrir que las cosas que imagino no sean verdaderas, con todo, ese poder de imaginar no deja de estar realmente en mí, y forma parte de mi pensamiento.',
  sentir1: 'Por último, también soy yo el mismo que siente, es decir, que recibe y conoce las cosas como a través de los órganos de los sentidos, puesto que, en efecto, veo la luz, oigo el ruido, siento el calor.',
  sentir2: 'Se me dirá, empero, que esas apariencias son falsas, y que estoy durmiendo.',
  sentir3: 'Concedo que así sea: de todas formas, es al menos muy cierto que me parece ver, oír, sentir calor, y eso es propiamente lo que en mí se llama sentir, y, así precisamente considerado, no es otra cosa que «pensar».',
  claridad: 'Por donde empiezo a conocer qué soy con algo más de claridad y distinción que antes.'
};

const NOTAS_M = {
  duda: 'La duda metódica. No es la duda del escéptico, que se queda dudando: es un método para encontrar algo absolutamente cierto. Basta un solo motivo de duda para tratar algo como falso.',
  sentidos: 'Primer motivo de duda: los sentidos. No dice que engañen siempre, sino que, si nos han engañado alguna vez, no pueden ser un fundamento seguro.',
  sueno: 'Segundo motivo: el argumento del sueño. Ahora la duda alcanza a lo más inmediato: que estoy aquí, junto al fuego, con mi cuerpo.',
  indicios: 'No hay ninguna señal segura para distinguir el sueño de la vigilia: mientras soñamos, todo parece igual de real.',
  mates: 'Las matemáticas resisten al sueño porque no dependen de que las cosas existan: dormido o despierto, dos más tres son cinco.',
  genio: 'Tercer motivo, el más radical: un genio maligno, poderoso y engañador. Es una hipótesis: Descartes no cree que exista, la usa para llevar la duda hasta el final, incluso a las matemáticas.',
  exteriores: 'Con el genio, la duda se vuelve hiperbólica, exagerada a propósito: el mundo exterior, mi cuerpo y las matemáticas quedan en suspenso.',
  existo: 'La primera verdad: soy, existo. Aunque me engañe, para ser engañado tengo que existir. En el Discurso lo dirá así: «pienso, luego existo».',
  mismo: 'Qué soy: una cosa que piensa (res cogitans). Y pensar incluye dudar, entender, afirmar, negar, querer, imaginar y sentir.',
  imaginar: 'Aunque lo imaginado no exista, la capacidad de imaginar sí es real, y forma parte de mi pensamiento.',
  sentir: 'Lo que veo puede ser falso; pero que me parece ver es indudable. Sentir, entendido así, es pensar.',
  claridad: 'De aquí saldrá el criterio de verdad: será verdadero todo lo que perciba con la misma claridad y distinción que el «soy, existo».'
};

const SUELO_ESTUDIO = [[215, 600], [800, 458], [1400, 606], [800, 858], [455, 712], [215, 610]];
const BLOQUES_ESTUDIO = [[235, 540, 85, 65], [320, 560, 85, 60], [395, 605, 135, 90], [295, 500, 215, 60], [510, 470, 150, 120], [545, 420, 265, 50], [820, 400, 60, 80], [865, 470, 280, 95], [1105, 470, 115, 115], [1215, 500, 120, 105]];
const BLOQUES_DORMITORIO = [[275, 470, 145, 140], [520, 400, 145, 115], [665, 430, 445, 150], [1120, 450, 220, 165], [950, 540, 140, 190]];
const SUELO_VACIO = [[80, 80], [1520, 80], [1520, 840], [80, 840]];

const CREENCIAS_M = [
  { id: 'sentidos', t: 'Las cosas son como las veo' },
  { id: 'fuego', t: 'Estoy aquí, junto al fuego' },
  { id: 'cuerpo', t: 'Tengo manos, cara y cuerpo' },
  { id: 'mundo', t: 'Hay cielo, tierra y colores' },
  { id: 'suma', t: '2 + 3 = 5' },
  { id: 'cuadrado', t: 'El cuadrado tiene 4 lados' }
];

// Señales para saber si estás despierto
const SENALES = {
  reloj: { sitio: 'estudio', x: 790, y: 520, texto: 'mirar el reloj de pared', r: 'El reloj marca las once y diez. Las agujas no tiemblan. Pero anoche, en sueños, también había un reloj, y también marcaba una hora.' },
  fuego: { sitio: 'estudio', x: 560, y: 615, texto: 'acercar la mano al fuego', r: 'Calienta. Casi quema. Pero en sueños también te has quemado alguna vez, y dolía igual.' },
  vela: { sitio: 'dormitorio', x: 600, y: 560, texto: 'mirar la vela', r: 'La llama tiembla y huele a cera. Clarísima. Tan clara como las velas de los sueños.' },
  ventana: { sitio: 'dormitorio', x: 450, y: 630, texto: 'mirar por la ventana', r: 'Nieva sobre los tejados, igual que en el estudio. ¿O era al revés? ¿Dónde estabas hace un momento?' }
};

const PENSAMIENTOS = ['dudo', 'entiendo', 'afirmo', 'niego', 'quiero', 'imagino'];
const CUERPO = ['mano', 'cara', 'ojos', 'cuerpo', 'sangre'];

class MeditacionesScene extends EscenaBase {
  constructor() { super('meditaciones'); }
  init() {
    this.yendo = false; this.bloqueado = false; this.fase = 'intro'; this.sitio = 'estudio';
    this.vistas = new Set(); this.senales = new Set(); this.pescados = new Set(); this.mareo = 0; this.flotan = [];
  }

  create() {
    RETRATOS.Descartes = 'descartes';
    RETRATOS.Genio = 'genio';
    this.crearGenio();
    this.montar({ fondo: 'estudio', suelo: SUELO_ESTUDIO, bloques: BLOQUES_ESTUDIO, yo: [800, 740, 'arriba'], noche: 0.3, escala: 1.25 });
    this.fondo = this.children.list.find(o => o.texture && o.texture.key === 'estudio');
    // Para «perder el color» se funde por encima una copia en gris del fondo
    ['estudio', 'dormitorio'].forEach(n => this.copiaGris(n));
    this.gris = this.add.image(0, 0, 'estudio_gris').setOrigin(0).setDepth(1).setAlpha(0).setScale(2);
    this.sat = 0;
    this.luces = [];
    this.lucesEstudio();
    this.descartes = this.npc('descartes', ...P(700, 640), 'abajo');
    this.genio = this.add.image(...P(1180, 690), 'genio_0').setOrigin(0.5, 1).setDepth(690 * K).setVisible(false).setScale(0.68);

    this.crearCreencias();

    this.puntos = [
      { quien: this.descartes, r: 230, texto: 'hablar con Descartes', activo: () => this.fase === 'senales' || this.fase === 'hablar', accion: () => this.hablarDescartes() },
      { x: 1150, y: 620, r: 200, texto: 'mirar el cuenco', activo: () => this.sitio === 'estudio' && this.fase === 'sentidos' && !this.vistas.has('cuenco'), accion: () => this.cuenco() },
      { x: 1000, y: 600, r: 190, texto: 'mirar la torre por la ventana', activo: () => this.sitio === 'estudio' && this.fase === 'sentidos' && !this.vistas.has('torre'), accion: () => this.torre() },
      { x: 560, y: 615, r: 210, texto: 'sentarte junto al fuego', activo: () => this.sitio === 'estudio' && this.fase === 'sueno', accion: () => this.dormirse() },
      ...Object.entries(SENALES).map(([id, s]) => ({ x: s.x, y: s.y, r: 200, texto: s.texto, activo: () => this.fase === 'senales' && this.sitio === s.sitio && !this.senales.has(id), accion: () => this.senal(id) })),
      { x: 1280, y: 630, r: 200, texto: 'escribir en la pizarra', activo: () => this.sitio === 'estudio' && this.fase === 'pizarra', accion: () => this.pizarra() }
    ];

    this.porFotograma = (t) => {
      if (this.mareo) this.cameras.main.setRotation(Math.sin(t / 900) * 0.022 * this.mareo);
      if (this.fase === 'pescar') this.moverFlotantes(t);
      if (this.genio.visible) this.genio.setY(this.genio.baseY + Math.sin(t / 500) * 8);
    };

    Sonido.iniciar();
    Sonido.callar(0.3);
    Sonido.ambiente('fuego', 0.3, 3);
    this.time.delayedCall(900, () => this.intro());
  }

  lucesEstudio() {
    this.luces.forEach(l => l.destroy());
    const f = this.luz(400, 490, 1.1, 0.8);
    this.tweens.add({ targets: f, alpha: 0.55, scale: 1, duration: 260, yoyo: true, repeat: -1, repeatDelay: 120 });
    this.luces = [f, ...[[263, 352], [355, 300], [470, 312], [520, 268], [1305, 340], [1105, 380]].map(([x, y]) => this.luz(x, y, 0.3, 0.6))];
  }
  lucesDormitorio() {
    this.luces.forEach(l => l.destroy());
    const v = this.luz(605, 322, 0.55, 0.75);
    this.tweens.add({ targets: v, alpha: 0.5, duration: 200, yoyo: true, repeat: -1, repeatDelay: 300 });
    this.luces = [v];
  }

  // ---------- El genio maligno (dibujado con código mientras no haya hoja) ----------
  crearGenio() {
    const dibujar = (clave, w, h, cara, retrato) => {
      if (this.textures.exists(clave)) return;
      const c = this.textures.createCanvas(clave, w, h), x = c.getContext();
      // Manto de humo
      for (let i = 0; i < 70; i++) {
        const t = i / 70;
        const cx = w / 2 + Math.sin(i * 1.7) * w * 0.22 * (retrato ? 0.8 : t + 0.2);
        const cy = retrato ? h * (0.45 + t * 0.6) : h * (0.18 + t * 0.82);
        const r = (retrato ? w * 0.32 : w * 0.2) * (0.6 + Math.sin(i * 2.3) * 0.25 + t * 0.4);
        const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
        g.addColorStop(0, 'rgba(92,48,128,0.38)'); g.addColorStop(0.6, 'rgba(52,24,82,0.22)'); g.addColorStop(1, 'rgba(30,12,50,0)');
        x.fillStyle = g; x.fillRect(0, 0, w, h);
      }
      // Capucha
      x.fillStyle = 'rgba(28,12,44,0.92)';
      x.beginPath(); x.ellipse(cara[0], cara[1], cara[2] * 1.35, cara[3] * 1.3, 0, 0, Math.PI * 2); x.fill();
      // Máscara
      const [mx, my, rx, ry] = cara;
      const gm = x.createLinearGradient(mx - rx, my - ry, mx + rx, my + ry);
      gm.addColorStop(0, '#f6efe2'); gm.addColorStop(1, '#c9bfae');
      x.fillStyle = gm;
      x.beginPath(); x.ellipse(mx, my, rx, ry, 0, 0, Math.PI * 2); x.fill();
      x.strokeStyle = 'rgba(40,20,50,0.6)'; x.lineWidth = Math.max(1, rx * 0.04); x.stroke();
      // Ojos rasgados
      x.fillStyle = '#1a0a24';
      [-1, 1].forEach(s => {
        x.beginPath();
        x.moveTo(mx + s * rx * 0.12, my - ry * 0.12);
        x.quadraticCurveTo(mx + s * rx * 0.45, my - ry * 0.38, mx + s * rx * 0.72, my - ry * 0.2);
        x.quadraticCurveTo(mx + s * rx * 0.45, my - ry * 0.02, mx + s * rx * 0.12, my - ry * 0.12);
        x.fill();
      });
      x.fillStyle = 'rgba(200,140,255,0.9)';
      [-1, 1].forEach(s => { x.beginPath(); x.arc(mx + s * rx * 0.43, my - ry * 0.18, rx * 0.05, 0, Math.PI * 2); x.fill(); });
      // Sonrisa
      x.strokeStyle = '#1a0a24'; x.lineWidth = Math.max(2, rx * 0.06); x.lineCap = 'round';
      x.beginPath(); x.moveTo(mx - rx * 0.42, my + ry * 0.32); x.quadraticCurveTo(mx, my + ry * 0.68, mx + rx * 0.42, my + ry * 0.32); x.stroke();
      c.refresh();
    };
    dibujar('genio_cuerpo', 230, 360, [115, 78, 34, 44], false);
    dibujar('retrato_genio', 330, 460, [165, 170, 82, 104], true);
  }

  // Poses del genio: 0 quieto, 1 riéndose, 2 brazos abiertos con los hilos
  poseGenio(i, ms) {
    if (!this.textures.exists('genio_' + i)) return;
    this.genio.setTexture('genio_' + i);
    if (this.genioVuelta) this.genioVuelta.remove();
    this.genioVuelta = ms ? this.time.delayedCall(ms, () => this.genio.setTexture('genio_0')) : null;
  }

  // ---------- Lo que sé con certeza ----------
  crearCreencias() {
    const D = 8900, x = 1256, tam = TACTIL ? 21 : 17;
    this.hudC = this.add.container(0, 0).setScrollFactor(0).setDepth(D).setVisible(false);
    this.lineasC = {};
    const titulo = this.add.text(x, 66, 'Lo que doy por cierto', { fontFamily: FUENTE, fontSize: tam + 'px', fontStyle: 'bold', color: '#e8b04a', backgroundColor: '#14110fcc', padding: { x: 10, y: 5 } }).setOrigin(1, 0);
    this.hudC.add(titulo);
    this.yC = 66 + titulo.height + 4;
    CREENCIAS_M.forEach(c => this.lineaC(c.id, c.t, '#f3e6c8'));
  }
  lineaC(id, texto, color) {
    const tam = TACTIL ? 21 : 17;
    const t = this.add.text(1256, this.yC, texto, { fontFamily: FUENTE, fontSize: tam + 'px', color, backgroundColor: '#14110fcc', padding: { x: 10, y: 4 } }).setOrigin(1, 0);
    this.yC += t.height + 2;
    this.hudC.add(t);
    this.lineasC[id] = t;
    return t;
  }
  tachar(ids) {
    ids.forEach((id, i) => {
      const t = this.lineasC[id];
      if (!t || t.tachada) return;
      t.tachada = true;
      this.time.delayedCall(i * 350, () => {
        Sonido.venda();
        const r = this.add.rectangle(t.x - t.width + 8, t.y + t.height / 2, 0, 3, 0xe07a5f).setOrigin(0, 0.5);
        this.hudC.add(r);
        this.tweens.add({ targets: r, width: t.width - 16, duration: 300 });
        this.tweens.add({ targets: t, alpha: 0.45, duration: 300 });
      });
    });
  }
  resistir(ids) { ids.forEach(id => { const t = this.lineasC[id]; this.tweens.add({ targets: t, scale: 1.12, duration: 200, yoyo: true }); t.setColor('#e8b04a'); }); }

  copiaGris(n) {
    if (this.textures.exists(n + '_gris')) return;
    const src = this.textures.get(n).getSourceImage();
    const w = 1280, h = 720;          // a media resolución: basta para un fundido
    const c = this.textures.createCanvas(n + '_gris', w, h), x = c.getContext();
    x.drawImage(src, 0, 0, w, h);
    const d = x.getImageData(0, 0, w, h), p = d.data;
    for (let i = 0; i < p.length; i += 4) {
      const g = p[i] * 0.3 + p[i + 1] * 0.59 + p[i + 2] * 0.11;
      p[i] = g * 0.92 + 8; p[i + 1] = g * 0.95 + 8; p[i + 2] = g + 12;
    }
    x.putImageData(d, 0, 0);
    c.refresh();
  }
  saturacion(v, ms = 1500) {
    // v: 0 = color normal, -1 = gris del todo
    this.sat = v;
    this.tweens.killTweensOf(this.gris);
    this.tweens.add({ targets: this.gris, alpha: -v, duration: ms });
  }

  // ---------- 0 · Intro ----------
  intro() {
    this.mirarA(this.descartes, this.yo);
    this.decir([
      'Holanda, muchos inviernos después. Un estudio tranquilo, con chimenea y una ventana a la nieve.',
      'Descartes: Pasa. Siéntate si quieres. Hoy por fin tengo tiempo, y nadie que me moleste.',
      'Descartes: Hace años, en una habitación con estufa, me di cuatro reglas. Hoy voy a aplicar la primera hasta el final.',
      'Descartes: No admitiré nada que no sea evidente. Y para no engañarme, trataré como falso todo aquello en lo que encuentre la menor duda.',
      { t: 'Descartes: No lo hago por gusto de dudar. Busco algo, una sola cosa, de la que no se pueda dudar. Si la encuentro, podré construir sobre ella.', nota: NOTAS_M.duda },
      'Descartes: Empecemos por lo que he aprendido con los sentidos. Mira a tu alrededor: el cuenco de agua, la torre de la ventana.'
    ], () => {
      this.hudC.setVisible(true);
      this.fase = 'sentidos';
      this.objetivo('Mira el cuenco de agua y la torre por la ventana.');
    });
  }

  // ---------- 1 · Los sentidos ----------
  cuenco() {
    this.vistas.add('cuenco');
    this.decir(['En el cuenco hay un bastón metido en el agua. Se ve quebrado justo donde entra en el agua.'], () => this.elegir('¿Está roto el bastón?', [
      { texto: 'Sí, lo estoy viendo: está quebrado', accion: () => this.decir(['Lo sacas del agua. Está perfectamente recto. Lo vuelves a meter: otra vez quebrado.', 'Tus ojos te han dicho una cosa falsa, y con toda claridad.'], () => this.trasSentidos()) },
      { texto: 'No lo sé: tengo que sacarlo para comprobarlo', accion: () => this.decir(['Lo sacas del agua. Está recto. Lo que veías era falso, y se veía con toda claridad.'], () => this.trasSentidos()) }
    ]));
  }
  torre() {
    this.vistas.add('torre');
    this.decir([
      'A lo lejos, tras la nieve, la torre de la iglesia. Desde aquí se ve cuadrada.',
      'Pero esta mañana, desde el camino, con niebla, la viste redonda. Hubieras jurado que era redonda.',
      'La misma torre. Dos figuras distintas. Al menos una de las dos veces, los ojos te engañaron.'
    ], () => this.trasSentidos());
  }
  trasSentidos() {
    if (this.vistas.size < 2) { this.objetivo(this.vistas.has('cuenco') ? 'Mira la torre por la ventana.' : 'Mira el cuenco de agua.'); return; }
    this.objetivo('');
    this.decir([
      { t: 'Descartes: ' + TM.sentidos, nota: NOTAS_M.sentidos },
      () => { this.tachar(['sentidos']); this.saturacion(-0.45); },
      'Todo lo que ves pierde algo de color. Sigue ahí, pero ya no te fías de ello.',
      'Descartes: Aun así... hay cosas de las que sería una locura dudar. Que estoy aquí, junto al fuego, en bata, con este papel en la mano.',
      'Descartes: Ven, siéntate un momento junto al fuego conmigo.'
    ], () => { this.fase = 'sueno'; this.objetivo('Siéntate junto al fuego.'); });
  }

  // ---------- 2 · El sueño ----------
  dormirse() {
    this.fase = 'transito';
    this.objetivo('');
    this.decir(['El calor del fuego. El crepitar de la leña. Los párpados pesan...'], () => this.irSitio('dormitorio', () => {
      this.mareo = 1;
      this.decir([
        'Abres los ojos. Una cama con dosel. Luz de luna. ¿Y el fuego?',
        'Descartes: ¿Junto al fuego? Pero si estoy... en el dormitorio, al lado de la cama. ¿O no? ¿Dónde estaba hace un momento?',
        { t: 'Descartes: ' + TM.sueno, nota: NOTAS_M.sueno },
        'Descartes: Necesito una señal que me diga si estoy despierto o dormido. Busca señales: mira las cosas, tócalas... o pellízcame.'
      ], () => { this.fase = 'senales'; this.objetivo('Busca una señal segura de que estás despierto (0/3).'); });
    }));
  }

  irSitio(sitio, alFinal) {
    this.bloqueado = true;
    Sonido.barrido();
    const cam = this.cameras.main;
    cam.fadeOut(700, 13, 11, 10);
    cam.once('camerafadeoutcomplete', () => {
      this.sitio = sitio;
      this.fondo.setTexture(sitio === 'estudio' ? 'estudio' : 'dormitorio');
      this.gris.setTexture(sitio === 'estudio' ? 'estudio_gris' : 'dormitorio_gris').setScale(2);
      this.bloques = (sitio === 'estudio' ? BLOQUES_ESTUDIO : BLOQUES_DORMITORIO).map(([x, y, w, h]) => new Phaser.Geom.Rectangle(x * K, y * K, w * K, h * K));
      if (sitio === 'estudio') { this.lucesEstudio(); this.oscuridad.fillAlpha = 0.3; Sonido.ambiente('fuego', 0.3, 1); Sonido.ambiente('viento', 0, 1); }
      else { this.lucesDormitorio(); this.oscuridad.fillAlpha = 0.55; Sonido.ambiente('fuego', 0, 1); Sonido.ambiente('viento', 0.15, 1); }
      this.yo.setPosition(...(sitio === 'estudio' ? P(800, 740) : P(700, 745))).setDepth(this.yo.y);
      this.descartes.setPosition(...(sitio === 'estudio' ? P(700, 640) : P(760, 650))).setDepth(this.descartes.y);
      this.mirar(this.yo, 'arriba'); this.mirar(this.descartes, 'abajo');
      // En el sueño los mandos van al revés
      this.giro = sitio === 'dormitorio' && this.fase !== 'fin_sueno' ? 180 : 0;
      cam.fadeIn(700, 13, 11, 10);
      this.time.delayedCall(700, () => { this.bloqueado = false; if (alFinal) alFinal(); });
    });
  }

  senal(id) {
    this.senales.add(id);
    this.decir([SENALES[id].r], () => this.trasSenal());
  }
  hablarDescartes() {
    if (this.fase === 'hablar') return this.trasPizarraHablar();
    if (this.senales.has('pellizco')) { this.decir(['Descartes: ¿Otra vez? Ya me has pellizcado. Busca otra señal.']); return; }
    this.senales.add('pellizco');
    Sonido.golpe();
    this.cameras.main.shake(150, 0.004);
    this.decir(['Descartes: ¡Ay! Duele. Pero también me dolió anoche, cuando soñé que me caía del caballo. Y no me caí de ningún caballo.'], () => this.trasSenal());
  }
  trasSenal() {
    const n = this.senales.size;
    if (n < 3) {
      this.objetivo('Busca una señal segura de que estás despierto (' + n + '/3).');
      // Cada señal te despierta... o te duerme: nunca sabes dónde vas a abrir los ojos
      this.irSitio(this.sitio === 'estudio' ? 'dormitorio' : 'estudio');
      return;
    }
    this.fase = 'fin_sueno';
    this.objetivo('');
    this.decir([
      { t: 'Descartes: ' + TM.ilusiones, nota: null },
      { t: 'Descartes: ' + TM.indicios, nota: NOTAS_M.indicios },
      () => { this.tachar(['fuego', 'cuerpo']); this.saturacion(-0.7); }
    ], () => {
      const seguir = () => {
        this.mareo = 0.4;
        this.decir([
          'Descartes: Ni siquiera sé si tengo este cuerpo. Las manos que veo podrían ser las de un sueño.',
          'Descartes: Pero hay algo que no cambia, sueñe o no. Ven a la pizarra.'
        ], () => { this.fase = 'pizarra'; this.objetivo('Ve a la pizarra.'); });
      };
      if (this.sitio !== 'estudio') this.irSitio('estudio', seguir); else seguir();
    });
  }

  // ---------- 3 · La pizarra ----------
  abrirPizarra() {
    const D = 8700;
    const p = this.panelPiz = this.add.container(0, 0).setScrollFactor(0).setDepth(D);
    const velo = this.add.rectangle(0, 0, 1280, 720, 0x0d0b0a, 0.6).setOrigin(0);
    const marco = this.add.rectangle(640, 270, 720, 430, 0x6b4a2e).setStrokeStyle(4, 0x3a2a1e);
    const losa = this.add.rectangle(640, 270, 680, 390, 0x26302b);
    const tiza = { fontFamily: 'Georgia, "Times New Roman", serif', fontSize: '76px', color: '#ecebe4', fontStyle: 'italic' };
    this.txtSuma = this.add.text(560, 170, '2 + 3 =', tiza).setOrigin(0.5);
    this.txtRes = this.add.text(740, 170, '', tiza).setOrigin(0.5);
    this.figura = this.add.graphics();
    this.txtLados = this.add.text(820, 350, '', { ...tiza, fontSize: '44px' }).setOrigin(0.5);
    p.add([velo, marco, losa, this.txtSuma, this.txtRes, this.figura, this.txtLados]);
    p.setAlpha(0); this.tweens.add({ targets: p, alpha: 1, duration: 400 });
  }
  dibujarFigura(lados, progreso = 1) {
    const g = this.figura; g.clear(); g.lineStyle(5, 0xecebe4, 0.95);
    const cx = 560, cy = 350, r = 82, pts = [];
    for (let i = 0; i <= lados; i++) { const a = -Math.PI / 2 + Math.PI / lados + i * 2 * Math.PI / lados; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
    const n = Phaser.Math.Clamp(Math.ceil(lados * progreso), 1, lados);
    g.beginPath(); g.moveTo(...pts[0]); for (let i = 1; i <= n; i++) g.lineTo(...pts[i]); g.strokePath();
  }
  tizar(t, texto) {
    Sonido.ruido(0.35, { frec: 3200, q: 2, vol: 0.18 });
    t.setText(texto).setAlpha(0); this.tweens.add({ targets: t, alpha: 1, duration: 350 });
  }
  pizarra() {
    this.fase = 'pizarraAbierta';
    this.objetivo('');
    this.bloqueado = true;
    this.abrirPizarra();
    this.elegir('Dos más tres...', Phaser.Utils.Array.Shuffle([
      { texto: 'Cinco', accion: () => this.suma(true) },
      { texto: 'Depende de si estoy dormido', accion: () => this.suma(false) },
      { texto: 'Seis', accion: () => this.suma(false) }
    ]));
  }
  suma(bien) {
    if (!bien) { this.decir(['Descartes: Piénsalo bien. En sueños, ¿cuánto suman dos y tres?'], () => this.elegir('Dos más tres...', [{ texto: 'Cinco', accion: () => this.suma(true) }])); return; }
    this.tizar(this.txtRes, '5');
    let k = 0;
    this.time.addEvent({ delay: 120, repeat: 4, callback: () => { k++; this.dibujarFigura(4, k / 4); if (k === 1) Sonido.ruido(0.5, { frec: 3000, q: 2, vol: 0.15 }); } });
    this.time.delayedCall(800, () => {
      this.tizar(this.txtLados, '4 lados');
      this.decir([
        { t: 'Descartes: ' + TM.mates, nota: NOTAS_M.mates },
        () => this.resistir(['suma', 'cuadrado'])
      ], () => this.decir([
        'Descartes: Esto resiste. Dormido o despierto. Y sin embargo...',
        'Descartes: Sin embargo, ¿y si alguien, muy poderoso, se empeñara en engañarme precisamente cuando sumo?'
      ], () => this.apareceGenio()));
    });
  }

  // ---------- 4 · El genio maligno ----------
  apareceGenio() {
    Sonido.trueno();
    Sonido.ambiente('dron', 0.3, 2);
    Sonido.torcer(true);
    this.cameras.main.flash(400, 120, 60, 170);
    this.genio.baseY = P(0, 690)[1];
    this.genio.setVisible(true).setAlpha(0).setX(P(1180, 0)[0]);
    this.tweens.add({ targets: this.genio, alpha: 0.95, duration: 900 });
    this.tweens.add({ targets: this.panelPiz, alpha: 0.85, duration: 300 });
    this.time.delayedCall(700, () => this.decir([
      () => this.poseGenio(1, 2500),
      'Genio!: Ja, ja, ja. ¿Cinco? ¿Estás seguro?',
      () => { this.poseGenio(2); this.tizar(this.txtRes, '6'); this.txtRes.setColor('#c9a0ff'); },
      () => { let k = 0; this.time.addEvent({ delay: 110, repeat: 4, callback: () => { k++; this.dibujarFigura(5, k / 5); } }); this.tizar(this.txtLados, '5 lados'); this.txtLados.setColor('#c9a0ff'); },
      'Genio: Ahora suman seis. Y el cuadrado tiene cinco lados. Siempre los tuvo: era yo quien te hacía contar cuatro.',
      { t: 'Descartes: ' + TM.genio, nota: NOTAS_M.genio },
      { t: 'Descartes: ' + TM.exteriores, nota: NOTAS_M.exteriores },
      () => this.tachar(['mundo', 'suma', 'cuadrado'])
    ], () => this.disolver()));
  }
  disolver() {
    this.tweens.add({ targets: this.panelPiz, alpha: 0, duration: 600, onComplete: () => this.panelPiz.destroy() });
    Sonido.vertigo();
    this.fase = 'vacio';
    this.cameras.main.setBackgroundColor('#120c1a');
    this.tweens.killTweensOf(this.gris);
    this.tweens.add({ targets: [this.fondo, this.gris], alpha: 0, duration: 2600 });
    this.luces.forEach(l => { this.tweens.killTweensOf(l); this.tweens.add({ targets: l, alpha: 0, duration: 1500 }); });
    this.tweens.add({ targets: this.oscuridad, fillAlpha: 0, duration: 2000 });
    Sonido.ambiente('fuego', 0, 2);
    this.mareo = 1;
    // Motas de humo violeta
    for (let i = 0; i < 46; i++) {
      const m = this.add.circle(Phaser.Math.Between(100, 2460), Phaser.Math.Between(100, 1340), Phaser.Math.Between(3, 9), 0x8a5cc0, 0).setDepth(5);
      this.tweens.add({ targets: m, alpha: { from: 0, to: 0.5 }, y: m.y - 120, duration: Phaser.Math.Between(3000, 6000), yoyo: true, repeat: -1, delay: Phaser.Math.Between(0, 3000) });
    }
    this.time.delayedCall(2700, () => {
      this.suelo = new Phaser.Geom.Polygon(SUELO_VACIO.map(([x, y]) => new Phaser.Geom.Point(x * K, y * K)));
      this.bloques = [];
      this.giroLoco();
      this.decir([
        'Ya no hay estudio. Ni suelo, ni fuego, ni nieve. Solo una niebla violeta, el genio... y alguien que duda.',
        'Genio: ¿Tus piernas? Te las presto yo. Intenta andar, a ver adónde llegas.'
      ], () => {
        this.bloqueado = false;
        this.objetivo('Todo es dudoso. Acércate al genio y contéstale.');
        this.puntos.push({ x: 1180, y: 690, r: 260, texto: 'contestar al genio', activo: () => this.fase === 'vacio', accion: () => this.cogito() });
      });
    });
  }
  giroLoco() {
    if (this.fase !== 'vacio') return;
    const opciones = [90, 180, 270, 135, 225].filter(g => g !== this.giro);
    this.giro = Phaser.Utils.Array.GetRandom(opciones);
    Sonido.giro();
    this.time.delayedCall(3200, () => this.giroLoco());
  }

  // ---------- 5 · Soy, existo ----------
  cogito() {
    this.fase = 'cogito';
    this.objetivo('');
    this.decir([
      () => this.poseGenio(2),
      'Genio: Te engaño en todo. En lo que ves, en lo que sumas, en lo que tocas. No te queda nada.'
    ], () => this.elegir('¿Qué le contestas?', Phaser.Utils.Array.Shuffle([
      { texto: 'Tienes razón: no hay nada cierto', accion: () => this.decir(['Genio: Eso es. Ríndete. ... Aunque, un momento: ¿quién se rinde, si no hay nadie?'], () => this.cogito2()) },
      { texto: 'Si me engañas, yo tengo que existir', accion: () => this.existo() },
      { texto: 'Lo mejor será dejar de pensar', accion: () => this.decir(['Genio: Muy bien, no pienses. ... Pero para decidir no pensar, has tenido que pensarlo. ¿Quién lo ha pensado?'], () => this.cogito2()) }
    ])));
  }
  cogito2() {
    this.elegir('¿Qué le contestas?', [{ texto: 'Si me engañas, yo tengo que existir', accion: () => this.existo() }]);
  }
  existo() {
    this.poseGenio(0);
    this.giro = 0;
    this.mareo = 0;
    this.cameras.main.setRotation(0);
    Sonido.torcer(false);
    Sonido.campana(262, 0.14); Sonido.campana(392, 0.1, 0.15);
    this.rotulo('Soy, existo.', 64, '#e8b04a', 2200);
    const t = this.lineaC('existo', 'Soy, existo', '#e8b04a');
    t.setScale(0.3); this.tweens.add({ targets: t, scale: 1, duration: 500, ease: 'Back.easeOut' });
    this.tweens.add({ targets: this.genio, alpha: 0.55, duration: 800 });
    this.decir([
      'Descartes: ¡Eso es! Que me engañe cuanto quiera. Para ser engañado, tengo que ser algo.',
      { t: 'Descartes: ' + TM.existo, nota: NOTAS_M.existo },
      'Sin darte cuenta, tus pies han vuelto a obedecerte.',
      'Descartes: Ya sé que soy. Pero ¿qué soy? No puedo decir «un cuerpo»: el cuerpo lo ha puesto en duda el genio.',
      'Descartes: Mira lo que flota en la niebla. Quédate solo con lo que no me pueden quitar.'
    ], () => this.empezarPesca());
  }
  empezarPesca() {
    this.fase = 'pescar';
    const pal = PENSAMIENTOS.map(p => ({ p, piensa: true })).concat(CUERPO.map(p => ({ p, piensa: false })));
    Phaser.Utils.Array.Shuffle(pal).forEach((o, i) => this.soltarPalabra(o, i));
    this.objetivo('Recoge lo que eres: lo que no te puede quitar el genio (0/7). Esquiva lo demás.');
  }
  soltarPalabra(o, i) {
    const ang = i / 11 * Math.PI * 2, r = 420 + (i % 3) * 150;
    const cx = 800 * K, cy = 520 * K;
    const t = this.add.text(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r * 0.6, o.p, { fontFamily: 'Georgia, serif', fontSize: '46px', fontStyle: 'italic', color: '#efe6ff', stroke: '#2a1640', strokeThickness: 6 }).setOrigin(0.5).setDepth(5000).setAlpha(0);
    this.tweens.add({ targets: t, alpha: 1, duration: 600, delay: i * 120 });
    t.o = o; t.bx = t.x; t.by = t.y; t.fase = Math.random() * 6;
    this.flotan.push(t);
  }
  moverFlotantes(time) {
    this.flotan.forEach(t => {
      if (t.cogida) return;
      t.x = t.bx + Math.sin(time / 1300 + t.fase) * 70;
      t.y = t.by + Math.cos(time / 1100 + t.fase) * 40;
      if (this.hablando || this.eligiendo) return;
      if (Math.abs(t.x - this.yo.x) < 70 && Math.abs(t.y - (this.yo.y - this.yo.displayHeight * 0.5)) < this.yo.displayHeight * 0.55) this.coger(t);
    });
  }
  coger(t) {
    if (t.o.especial) return this.cogerSiento(t);
    t.cogida = true;
    const o = t.o;
    if (!o.piensa) {
      Sonido.cristal();
      this.poseGenio(1, 1800);
      this.tweens.add({ targets: t, alpha: 0, scale: 1.6, duration: 400, onComplete: () => t.destroy() });
      this.decir(['Genio!: ¿' + o.p.charAt(0).toUpperCase() + o.p.slice(1) + '? Eso es del cuerpo. Eso te lo puedo falsear cuando quiera.']);
      return;
    }
    Sonido.alivio();
    this.pescados.add(o.p);
    const n = this.pescados.size;
    this.tweens.add({ targets: t, alpha: 0, y: t.y - 60, duration: 500, onComplete: () => t.destroy() });
    const piensa = this.lineasC.piensa || this.lineaC('piensa', '', '#e8b04a');
    piensa.setText('Pienso: ' + Array.from(this.pescados).join(', '));
    const lineas = {
      1: [{ t: 'Descartes: ' + TM.mismo, nota: NOTAS_M.mismo }],
      3: [{ t: 'Descartes: ' + TM.evidente, nota: null }],
      5: [{ t: 'Descartes: ' + TM.imaginar, nota: NOTAS_M.imaginar }]
    }[n];
    const seguir = () => {
      this.objetivo('Recoge lo que eres: lo que no te puede quitar el genio (' + n + '/7). Esquiva lo demás.');
      if (n === PENSAMIENTOS.length) this.siento();
    };
    if (lineas) this.decir(lineas, seguir); else seguir();
  }

  // ---------- 6 · Sentir es pensar ----------
  siento() {
    this.decir([
      'En la niebla aparece una última palabra, más cálida que las otras.',
      'Genio: Esa no. «Siento» es de los sentidos, y los sentidos son míos. No hay fuego, no hay luz: estás soñando.'
    ], () => {
      this.soltarPalabra({ p: 'siento', piensa: true, especial: true }, 0);
      const t = this.flotan[this.flotan.length - 1];
      t.bx = this.yo.x + 260; t.by = this.yo.y - 160;
      t.setColor('#ffd9a0');
      t.o.especial = true;
      this.objetivo('Recoge «siento».');
      this.cogerEspecial = t;
    });
  }
}

// La palabra «siento» abre el final
MeditacionesScene.prototype.cogerSiento = function (t) {
  t.cogida = true;
  this.tweens.add({ targets: t, alpha: 0, scale: 1.5, duration: 500, onComplete: () => t.destroy() });
  this.objetivo('');
  this.decir([
    { t: 'Descartes: ' + TM.sentir1, nota: null },
    'Genio: ' + TM.sentir2
  ], () => this.elegir('¿Qué le contestas al genio?', Phaser.Utils.Array.Shuffle([
    { texto: 'Puede que no haya fuego. Pero me parece sentir calor, y eso es pensar', accion: () => this.vuelveLaLuz() },
    { texto: 'Tienes razón: sentir no es mío', accion: () => this.decir(['Descartes: Espera. Que el fuego sea falso, de acuerdo. Pero que me parece sentir calor... eso no me lo puede quitar nadie.'], () => this.vuelveLaLuz()) }
  ])));
};
MeditacionesScene.prototype.vuelveLaLuz = function () {
  this.fase = 'final';
  this.pescados.add('siento');
  this.lineasC.piensa.setText('Pienso: ' + Array.from(this.pescados).join(', '));
  Sonido.campana(262, 0.14); Sonido.campana(330, 0.1, 0.2); Sonido.campana(392, 0.1, 0.4);
  Sonido.ambiente('dron', 0, 3);
  this.tweens.add({ targets: this.genio, alpha: 0, duration: 1500, onComplete: () => this.genio.setVisible(false) });
  this.flotan.forEach(t => { if (t.active) this.tweens.add({ targets: t, alpha: 0, duration: 800 }); });
  this.decir([
    { t: 'Descartes: ' + TM.sentir3, nota: NOTAS_M.sentir },
    () => {
      this.suelo = new Phaser.Geom.Polygon(SUELO_ESTUDIO.map(([x, y]) => new Phaser.Geom.Point(x * K, y * K)));
      this.bloques = BLOQUES_ESTUDIO.map(([x, y, w, h]) => new Phaser.Geom.Rectangle(x * K, y * K, w * K, h * K));
      this.yo.setPosition(...P(800, 740)); this.descartes.setPosition(...P(700, 640));
      this.cameras.main.flash(900, 255, 230, 190);
      this.tweens.add({ targets: this.fondo, alpha: 1, duration: 2200 });
      this.lucesEstudio();
      this.tweens.add({ targets: this.oscuridad, fillAlpha: 0.3, duration: 2000 });
      this.saturacion(0, 2500);
      Sonido.ambiente('fuego', 0.3, 3);
      this.lineaC('cosa', 'Soy una cosa que piensa', '#e8b04a');
    },
    'El estudio vuelve. El fuego, la nieve en la ventana, la pizarra.',
    'Descartes: Me parece ver la luz. Puede que todo esto sea un sueño. Pero que me lo parece, eso es seguro. Y eso soy yo: una cosa que piensa.',
    { t: 'Descartes: ' + TM.claridad, nota: NOTAS_M.claridad },
    'Descartes: Ya tengo mi primera verdad. Lo demás, el mundo, el cuerpo, las matemáticas, tendré que recuperarlo desde aquí. Pero esa es otra meditación.'
  ], () => this.elegir('¿Por qué el genio no puede engañar a Descartes en que existe?', Phaser.Utils.Array.Shuffle([
    { texto: 'Porque para ser engañado hay que existir', accion: () => this.cierreM(true) },
    { texto: 'Porque Dios no permitiría un engaño tan grande', accion: () => this.cierreM(false) },
    { texto: 'Porque los sentidos le muestran que tiene cuerpo', accion: () => this.cierreM(false) }
  ])));
};
MeditacionesScene.prototype.cierreM = function (bien) {
  this.decir([
    bien ? 'Eso es. Cuanto más le engaña, más claro queda que hay alguien a quien engañar.'
      : 'No. Dios todavía no ha aparecido y el cuerpo está en duda. Es más sencillo: para ser engañado, hay que existir.',
    'Manuel: Fíjate en el camino: sentidos, sueño, genio. Cada duda era más fuerte que la anterior, y te quitaba más cosas.',
    'Manuel: Y al final, lo que queda no es una cosa del mundo, sino el propio acto de dudar. Esa es la primera verdad de Descartes.'
  ], () => this.cartelFin('Soy, existo.', 'Una cosa que duda, entiende, afirma, niega, quiere, imagina y siente.', 12));
};
