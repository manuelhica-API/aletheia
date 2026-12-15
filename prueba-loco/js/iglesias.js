// «Se cuenta que ese mismo día el loco entró en varias iglesias y entonó en ellas su Requiem aeternam Deo...»
// Recorrido: iglesia de la plaza (por dentro) → calle → capilla (por dentro) → plazuela del cementerio → final.

const NOTAS_IGLESIAS = {
  requiem: '«Requiem aeternam» es el comienzo de la misa de difuntos: «dales, Señor, el descanso eterno». El loco la canta… por Dios. Celebra el funeral del que ya ha muerto.',
  tumbas: 'Las iglesias siguen en pie, pero ya no hay un Dios vivo dentro: se han quedado como monumentos funerarios. Es lo que pasa con las costumbres que siguen cuando la creencia que les daba vida ya ha muerto.'
};

// ---------- Interior de iglesia ----------
const SUELO_IGLESIA = [
  [505, 650], [760, 650], [790, 760], [830, 860], [1250, 860], [1320, 830], [1420, 800], [1420, 560], [1400, 330],
  [1300, 300], [1200, 300], [1165, 250], [1090, 245], [1090, 185], [930, 185], [930, 240], [760, 250], [740, 300],
  [580, 300], [520, 285], [440, 330], [390, 390], [300, 420], [220, 450], [200, 560], [230, 640], [330, 720],
  [490, 770], [505, 700]
];
const BLOQUES_IGLESIA = [
  // bancos de la izquierda, de arriba abajo
  [668, 305, 165, 62], [636, 335, 177, 68], [604, 365, 186, 78], [568, 398, 192, 84], [527, 436, 206, 90], [482, 476, 213, 98], [435, 520, 230, 108],
  // bancos de la derecha
  [972, 342, 178, 56], [955, 374, 190, 56], [940, 412, 200, 60], [920, 450, 215, 66], [898, 492, 222, 74], [875, 538, 235, 80], [850, 592, 255, 96],
  [1146, 420, 60, 230],   // columna derecha
  [1122, 700, 56, 40],    // candelabro de delante
  [372, 330, 58, 225],    // columna izquierda
  [528, 380, 52, 40],     // base de la columna del fondo
  [358, 560, 48, 50],     // candelabro de la izquierda
  // muebles de las naves laterales y de la entrada
  [255, 645, 155, 100], [428, 680, 65, 80], [128, 500, 125, 120], [300, 385, 80, 90], [445, 280, 85, 70],
  [838, 770, 65, 80], [938, 790, 165, 80], [1308, 360, 55, 110], [1328, 500, 62, 140], [1348, 700, 95, 130]
];
const VELAS_IGLESIA = [[380, 490], [720, 205], [910, 125], [1090, 135], [1150, 640]];
const LAMPARAS_IGLESIA = [[612, 210], [740, 125], [1063, 125]];

class IglesiaScene extends EscenaBase {
  constructor() { super('iglesia'); }
  init(d) { this.n = (d && d.n) || 1; this.yendo = false; this.bloqueado = false; this.locoListo = false; }

  create() {
    this.montar({ fondo: 'iglesia', suelo: SUELO_IGLESIA, bloques: BLOQUES_IGLESIA, yo: [630, 612, 'arriba'], noche: this.n === 1 ? 0.3 : 0.45 });
    if (this.n === 2) this.add.rectangle(-100, -100, 1480, 920, 0x7f95c8, 0.25).setOrigin(0).setScrollFactor(0).setDepth(6001).setBlendMode(Phaser.BlendModes.MULTIPLY);
    this.velas = VELAS_IGLESIA.map(([x, y]) => this.luz(x, y, 0.55, 0.8));
    this.lamparas = LAMPARAS_IGLESIA.map(([x, y]) => this.luz(x, y, 0.4, 0.55));
    this.velas.concat(this.lamparas).forEach((l, i) => this.tweens.add({ targets: l, alpha: l.alpha * 0.82, duration: 260 + i * 37, yoyo: true, repeat: -1 }));

    this.loco = this.personaje('loco_apagado', ...P(700, 640), 'arriba');
    Sonido.callar(0.5);
    Sonido.ambiente('viento', 0.12, 2);
    this.cameras.main.setZoom(1);

    const entrada = this.n === 1 ? [
      'Dentro, la iglesia está fría y vacía. Huele a cera y a piedra húmeda.',
      'Se cuenta que ese mismo día el loco entró en varias iglesias y entonó en ellas su «Requiem aeternam Deo».'
    ] : [
      'La capilla es más pequeña y más oscura. Alguien ha dejado unas velas encendidas, como si esperara a alguien.',
      'El loco vuelve a avanzar hacia el altar, despacio.'
    ];
    this.time.delayedCall(800, () => this.decir(entrada, () => {
      this.caminar(this.loco, [P(760, 600), P(870, 330), P(960, 268)], 120, () => { this.mirar(this.loco, 'arriba'); this.locoListo = true; });
      this.objetivo('Acércate al altar.');
      this.alMoverse = () => {
        if (this.locoListo && Phaser.Math.Distance.Between(this.yo.x, this.yo.y, this.loco.x, this.loco.y) < 200 && !this.hablando) {
          this.alMoverse = null;
          this.requiem();
        }
      };
    }));
  }

  // El loco canta: las velas se van apagando y la iglesia se queda como una tumba
  requiem() {
    this.objetivo('');
    this.bloqueado = true;
    this.pararYo();
    Sonido.ambiente('coro', 0.9, 3);
    const apagar = () => this.velas.concat(this.lamparas).forEach((l, i) => this.time.delayedCall(900 + i * 1100, () => {
      this.tweens.killTweensOf(l);
      this.tweens.add({ targets: l, alpha: 0, duration: 500 });
      Sonido.vela();
    }));
    const lineas = this.n === 1 ? [
      () => { apagar(); this.tweens.add({ targets: this.oscuridad, fillAlpha: 0.78, duration: 9000 }); },
      { t: 'Delante del altar vacío, el loco empieza a cantar: «Requiem aeternam Deo». Una misa de difuntos. Por Dios.', nota: NOTAS_IGLESIAS.requiem },
      'Mientras canta, las velas se van apagando una a una.',
      'La iglesia se queda a oscuras. Ya no parece una iglesia. Parece una tumba.',
      () => this.entraQuienLoEcha('tendero'),
      'Tendero!: ¡Eh, usted! ¡Fuera de aquí! Yo no piso una iglesia, pero esto no se hace.',
      'El tendero lo agarra del brazo y lo saca a la calle.'
    ] : [
      () => { apagar(); this.tweens.add({ targets: this.oscuridad, fillAlpha: 0.85, duration: 8000 }); },
      'Otra vez el mismo canto: «Requiem aeternam Deo». Más bajo. Casi un susurro.',
      'Las velas se apagan antes que en la primera iglesia. Como si tuvieran prisa.',
      () => this.entraQuienLoEcha('vecina'),
      'Vecina!: ¡Basta ya! Aquí se viene a rezar, no a cantarle a un muerto.',
      'La vecina lo empuja hacia la puerta. Él no se resiste.'
    ];
    this.decir(lineas, () => {
      this.caminar(this.loco, [P(870, 330), P(780, 560), P(700, 640)], 160, () => this.loco.setAlpha(0));
      this.caminar(this.quienEcha, [P(840, 340), P(780, 580), P(700, 650)], 160, () => this.quienEcha.setAlpha(0));
      Sonido.ambiente('coro', 0, 2);
      this.time.delayedCall(2200, () => { Sonido.puerta(); this.irA(this.n === 1 ? 'calle' : 'plazuela'); });
    });
  }

  entraQuienLoEcha(clave) {
    this.quienEcha = this.npc(clave, ...P(700, 640), 'arriba');
    this.quienEcha.setAlpha(0);
    this.tweens.add({ targets: this.quienEcha, alpha: 1, duration: 300 });
    Sonido.puerta();
    this.caminar(this.quienEcha, [P(760, 600), P(840, 340)], 260, () => this.mirarA(this.quienEcha, this.loco));
  }
}

// ---------- La calle hacia la capilla ----------
const SUELO_CALLE = [
  [640, 900], [995, 900], [990, 820], [960, 760], [950, 690], [955, 600], [960, 520], [975, 420], [995, 330],
  [1015, 285], [1012, 262], [945, 262], [935, 290], [900, 320], [870, 360], [830, 410], [790, 460], [750, 510],
  [715, 560], [690, 600], [640, 630], [560, 650], [450, 650], [330, 640], [270, 620], [245, 560], [250, 470],
  [260, 390], [190, 380], [150, 430], [140, 600], [200, 655], [330, 668], [450, 672], [560, 690], [620, 740]
];
const BLOQUES_CALLE = [[938, 630, 22, 14], [140, 615, 35, 40]];
CAPAS.calle = [{"n": "calle_farola", "x": 1481, "y": 723, "base": 1024}];
const LUCES_CALLE = [[462, 338], [165, 495], [948, 478], [878, 250]];

class CalleScene extends EscenaBase {
  constructor() { super('calle'); }
  init() { this.yendo = false; this.bloqueado = false; }

  create() {
    this.montar({ fondo: 'calle', suelo: SUELO_CALLE, bloques: BLOQUES_CALLE, yo: [760, 880, 'arriba'], noche: 0.55 });
    this.add.rectangle(-100, -100, 1480, 920, 0x8fa6d8, 0.22).setOrigin(0).setScrollFactor(0).setDepth(6001).setBlendMode(Phaser.BlendModes.MULTIPLY);
    this.luces = LUCES_CALLE.map(([x, y]) => this.luz(x, y, 0.8, 0.7));
    this.loco = this.personaje('loco_apagado', ...P(830, 895), 'arriba');
    Sonido.callar(0.5);
    Sonido.ambiente('viento', 0.45, 2);
    // La campana de la capilla llama desde lo alto de la calle
    this.tanido = this.time.addEvent({ delay: 6000, loop: true, callback: () => Sonido.campana(262, 0.07) });
    this.puntos = [
      { x: 556, y: 600, r: 120, texto: 'mirar el pozo', accion: () => this.decir(['Un pozo de piedra. Te asomas: abajo no se ve el fondo. Solo tu voz vuelve, más tarde, desde muy lejos.']) },
      { x: 600, y: 410, r: 130, texto: 'mirar las ventanas', accion: () => this.decir(['Las ventanas están cerradas. Detrás de una se oye a alguien reírse. Nadie se asoma.']) }
    ];
    this.time.delayedCall(800, () => this.decir([
      'Fuera ya es de noche. El loco no vuelve a la plaza: sube calle arriba, hacia la capilla.',
      'No mira atrás. Sabe que lo sigues.'
    ], () => {
      this.objetivo('Sigue al loco calle arriba.');
      this.caminar(this.loco, [P(860, 700), P(880, 600), P(930, 440), P(975, 330), P(985, 290)], 95, () => {
        this.mirar(this.loco, 'arriba');
        this.tweens.add({ targets: this.loco, alpha: 0, duration: 700 });
        Sonido.puerta();
        this.objetivo('El loco ha entrado en la capilla.');
        this.puntos.push({ x: 980, y: 290, r: 110, texto: 'entrar en la capilla', accion: () => { this.tanido.remove(); this.irA('iglesia', { n: 2 }); } });
      });
    }));
  }
}

// ---------- La plazuela del cementerio: el final ----------
const SUELO_PLAZUELA = [
  [690, 900], [940, 900], [940, 760], [990, 700], [1060, 680], [1180, 650], [1260, 600], [1290, 560], [1300, 520],
  [1250, 470], [1200, 420], [1180, 380], [1120, 390], [1060, 430], [1040, 440], [1035, 400], [870, 400], [860, 440],
  [815, 470], [660, 478], [640, 470], [620, 480], [530, 490], [470, 525], [400, 560], [340, 610], [330, 690],
  [560, 690], [640, 720], [690, 760]
];
const BLOQUES_PLAZUELA = [[440, 475, 75, 60], [1185, 630, 30, 22], [580, 690, 28, 14]];
CAPAS.plazuela = [{"n": "plazuela_farola", "x": 912, "y": 840, "base": 1120}, {"n": "plazuela_arbol", "x": 1752, "y": 728, "base": 1048}];

class PlazuelaScene extends EscenaBase {
  constructor() { super('plazuela'); }
  init() { this.yendo = false; this.bloqueado = false; }

  create() {
    this.montar({ fondo: 'plazuela', suelo: SUELO_PLAZUELA, bloques: BLOQUES_PLAZUELA, yo: [760, 880, 'arriba'], noche: 0.6 });
    this.add.rectangle(-100, -100, 1480, 920, 0x8fa6d8, 0.25).setOrigin(0).setScrollFactor(0).setDepth(6001).setBlendMode(Phaser.BlendModes.MULTIPLY);
    this.luz(593, 552, 0.9, 0.75);
    this.tendero = this.npc('tendero', ...P(760, 500), 'abajo');
    this.vecina = this.npc('vecina', ...P(640, 520), 'derecha');
    this.caballero = this.npc('caballero', ...P(1080, 480), 'izquierda');
    this.loco = this.personaje('loco_apagado', ...P(830, 895), 'arriba');
    Sonido.callar(0.5);
    Sonido.ambiente('viento', 0.5, 2);
    this.puntos = [
      { x: 590, y: 500, r: 120, texto: 'mirar el cementerio', accion: () => this.decir(['Tras la verja, unas pocas tumbas. Cruces torcidas. Hojas secas sobre las lápidas.']), activo: () => !this.final }
    ];
    this.time.delayedCall(800, () => this.decir([
      'La última iglesia del pueblo está en una plazuela, junto al cementerio.',
      'Pero esta vez la gente ha llegado antes que él. Lo están esperando.'
    ], () => {
      this.objetivo('Sigue al loco hasta la iglesia.');
      this.caminar(this.loco, [P(815, 700), P(880, 520), P(935, 455)], 95, () => {
        this.mirar(this.loco, 'arriba');
        this.locoListo = true;
      });
      this.alMoverse = () => {
        if (this.locoListo && Phaser.Math.Distance.Between(this.yo.x, this.yo.y, this.loco.x, this.loco.y) < 260 && !this.hablando) {
          this.alMoverse = null;
          this.cerco();
        }
      };
    }));
  }

  // Lo sacan fuera y le piden explicaciones
  cerco() {
    this.final = true;
    this.objetivo('');
    this.bloqueado = true;
    this.pararYo();
    this.caminar(this.tendero, [P(860, 470)], 140, () => this.mirarA(this.tendero, this.loco));
    this.caminar(this.vecina, [P(830, 500)], 140, () => this.mirarA(this.vecina, this.loco));
    this.caminar(this.caballero, [P(1020, 470)], 140, () => this.mirarA(this.caballero, this.loco));
    this.time.delayedCall(1300, () => {
      this.mirar(this.loco, 'abajo');
      this.decir([
        'Caballero: ¿Se puede saber qué hace? Le han echado de dos iglesias esta noche.',
        'Vecina: Cantando misas de difuntos... ¿Por quién, si se puede saber?',
        'Tendero: Por Dios, dice. ¡Por Dios!',
        'Lo sacaron fuera y le pidieron explicaciones. Él respondió siempre lo mismo:',
        () => { Sonido.campana(131, 0.14); },
        { t: 'Loco: ¿Qué son ahora estas iglesias, sino las tumbas y los sepulcros de Dios?', nota: NOTAS_IGLESIAS.tumbas },
        'Nadie contesta. El viento mueve las hojas entre las cruces del cementerio.',
        'El loco se da la vuelta y se marcha calle arriba, solo.'
      ], () => {
        this.caminar(this.loco, [P(1060, 470), P(1190, 410)], 110, () => this.tweens.add({ targets: this.loco, alpha: 0, duration: 900, onComplete: () => this.preguntas() }));
      });
    });
  }

  // =====================================================================
  // PARA PENSAR: dos preguntas y el final
  // =====================================================================
  preguntas() {
    this.elegir('¿Qué quiere decir el loco cuando grita que Dios ha muerto?', Phaser.Utils.Array.Shuffle([
      { texto: 'Que hemos dejado de creer en el fundamento que daba sentido y orden a todo', accion: () => this.trasPregunta1(true) },
      { texto: 'Que un ser divino existió de verdad y la gente del pueblo lo ha asesinado', accion: () => this.trasPregunta1(false, 'No habla de un crimen literal. «Dios» es la creencia que sostenía todo: la verdad, el bien, el sentido.') },
      { texto: 'Que la ciencia ha demostrado que Dios no existe, y por eso ya no importa', accion: () => this.trasPregunta1(false, 'Justo al revés: los burlones creen que no importa. El loco dice que es lo más grave que ha pasado.') }
    ]));
  }

  trasPregunta1(bien, pista) {
    this.aciertos = (bien ? 1 : 0);
    this.decir([bien
      ? 'Eso es. Con Dios cae el suelo de todos los valores: el horizonte, el sol, el arriba y el abajo.'
      : pista + ' Con Dios cae el suelo de todos los valores: el horizonte, el sol, el arriba y el abajo.'],
    () => this.elegir('¿Por qué dice el loco que llega demasiado pronto?', Phaser.Utils.Array.Shuffle([
      { texto: 'Porque la gente aún no comprende lo que significa lo que ella misma ha hecho', accion: () => this.fin(true) },
      { texto: 'Porque la iglesia todavía no ha cerrado y aún quedan creyentes en el pueblo', accion: () => this.fin(false) },
      { texto: 'Porque los burlones todavía no han terminado de reírse de sus preguntas', accion: () => this.fin(false) }
    ])));
  }

  fin(bien) {
    if (bien) this.aciertos++;
    const postura = this.registry.get('postura');
    const tuya = {
      risa: 'Tú te reíste con los demás. Como ellos, quizá tampoco te habías enterado de lo que había pasado.',
      silencio: 'Tú no te reíste, pero tampoco preguntaste. Te quedaste mirando, como quien ve pasar una tormenta lejana.',
      pregunta: 'Tú fuiste el único que le preguntó qué buscaba. Quizá por eso te miraba a ti.'
    }[postura];
    this.decir([
      bien ? 'Exacto. Han matado a Dios, pero siguen viviendo como si nada: no ven el vacío que han abierto.'
        : 'No exactamente. Han matado a Dios, pero siguen viviendo como si nada: no ven el vacío que han abierto.',
      ...(tuya ? [tuya] : []),
      'Manuel: Esa es la pregunta que Nietzsche nos deja: si ya nadie nos da un sentido hecho desde fuera, ¿quién tiene que crearlo?'
    ], () => {
      this.bloqueado = true;
      Sonido.callar(3);
      Sonido.campana(131, 0.12);
      this.tweens.add({ targets: this.velo, fillAlpha: 1, duration: 1500, onComplete: () => {
        const t = (y, s, tam, c) => this.add.text(640, y, s, { fontFamily: FUENTE, fontSize: tam, color: c, align: 'center', wordWrap: { width: 1000 } }).setOrigin(0.5).setScrollFactor(0).setDepth(9600);
        const notas = this.registry.get('notas') || 0;
        t(260, 'Dios ha muerto.', '44px', '#f3e6c8');
        t(320, '¿Quién encenderá ahora las linternas?', '24px', '#d6c3a0');
        t(420, 'Aciertos: ' + this.aciertos + ' de 2', '20px', '#a8977a');
        t(452, 'Notas del profe que has abierto: ' + notas + ' de 11', '20px', '#a8977a');
        t(650, 'Fin · toca o pulsa E para volver a empezar', '16px', '#6f6250');
        this.time.delayedCall(800, () => {
          const volver = () => { this.cameras.main.setRotation(0); this.scene.start('portada'); };
          this.input.once('pointerdown', volver);
          this.input.keyboard.once('keydown-E', volver);
        });
      } });
    });
  }
}

window.game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'juego',
  width: 1280,
  height: 720,
  backgroundColor: '#14110f',
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  scene: [PortadaScene, PlazaScene, IglesiaScene, CalleScene, PlazuelaScene]
});
