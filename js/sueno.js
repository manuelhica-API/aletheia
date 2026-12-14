// Los sueños de Alex: escenas en vista lateral que se juegan cada vez que se va a dormir
//
// Se entra con: irA('sueno', { id: 'pasillo', despues: { escena: 'rotulo', datos: {...} } })
// Cada sueño tiene sus capas de fondo (lejos, medio, cerca), que se repiten en bucle,
// y sus propias cosas con las que interactuar.

const ALEX_LADO = { ancho: 280, alto: 400, andar: [0, 1, 2, 3], quieto: 4, mirarAtras: 5, deslumbrado: 6, sentado: 7 };

// Bruma de sueño: niebla que se mueve despacio, bordes oscuros y color algo apagado
const Bruma = {
  textura(escena) {
    if (escena.textures.exists('bruma_sueno')) return;
    const w = 512, h = 256, c = escena.textures.createCanvas('bruma_sueno', w, h), ctx = c.getContext();
    let semilla = 7;
    const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 42; i++) {
      const x = azar() * w, y = 40 + azar() * (h - 80), r = 40 + azar() * 90, a = 0.10 + azar() * 0.16;
      [x - w, x, x + w].forEach(px => {   // repetida a los lados: se puede poner en bucle sin cortes
        const g = ctx.createRadialGradient(px, y, 0, px, y, r);
        g.addColorStop(0, 'rgba(214,216,240,' + a + ')');
        g.addColorStop(1, 'rgba(214,216,240,0)');
        ctx.fillStyle = g; ctx.fillRect(px - r, y - r, r * 2, r * 2);
      });
    }
    c.refresh();
    const v = escena.textures.createCanvas('vineta_sueno', 1280, 720), vc = v.getContext();
    const g = vc.createRadialGradient(640, 360, 220, 640, 360, 760);
    g.addColorStop(0, 'rgba(6,7,16,0)');
    g.addColorStop(1, 'rgba(6,7,16,0.62)');
    vc.fillStyle = g; vc.fillRect(0, 0, 1280, 720);
    v.refresh();
  },

  crear(escena) {
    Bruma.textura(escena);
    const capa = (alfa, escala, vel, y) => {
      const t = escena.add.tileSprite(0, y, 1280 / escala, 720 / escala, 'bruma_sueno').setOrigin(0)
        .setScale(escala).setScrollFactor(0).setDepth(20).setAlpha(alfa);
      t.vel = vel;
      return t;
    };
    const capas = [capa(0.55, 2.6, 7, -40), capa(0.35, 1.7, -4, 120)];
    escena.add.image(0, 0, 'vineta_sueno').setOrigin(0).setScrollFactor(0).setDepth(21);
    if (escena.brumaUpdate) escena.events.off('update', escena.brumaUpdate);
    escena.brumaUpdate = (t, d) => capas.forEach((c, i) => {
      if (!c.active) return;
      c.tilePositionX += c.vel * d / 1000;
      c.tilePositionY = Math.sin(t / 4000 + i * 2) * 6;
    });
    escena.events.on('update', escena.brumaUpdate);
    // Color algo apagado (solo con WebGL)
    const cam = escena.cameras.main;
    if (cam.postFX) { cam.postFX.clear(); cam.postFX.addColorMatrix().saturate(-0.3, true); }
  }
};

const SUENOS = {
  // Sueño 1 (noche del capítulo 0): el pasillo que no se acaba
  pasillo: {
    capas: [
      { clave: 'sueno_pasillo_fondo', archivo: 'pasillo_fondo.png', factor: 0.35, prof: 0 },
      { clave: 'sueno_pasillo_medio', archivo: 'pasillo_medio.png', factor: 1, prof: 2 },
      { clave: 'sueno_pasillo_frente', archivo: 'pasillo_frente.png', factor: 1.55, prof: 20, alfa: 0.92 }
    ],
    colorFondo: 0x141830,
    suelo: 688,
    ancho: 1623,            // ancho de la capa del medio (se repite)
    puertas: [109, 1071, 1532],   // centro de las puertas dentro de cada repetición
    inicio: 420
  }
};

// Recuerdos borrosos del primer sueño
const RECUERDOS_PASILLO = [
  {
    id: 'tiza', x: 1350, texto: 'mirar el suelo',
    lineas: [
      'En el suelo, un cuadrado de tiza. Alguien lo ha partido por la diagonal.',
      'Al lado, una tiza gastada. Alex la coge. Tiene los dedos blancos, como si la hubiera usado mucho.',
      'Alex: Esto lo he dibujado yo. ¿Cuándo?'
    ]
  },
  {
    id: 'examen', x: 2950, texto: 'coger la hoja',
    lineas: [
      'Un examen corregido a lápiz. Las preguntas se leen bien. El nombre, no: alguien lo ha tachado.',
      'Abajo, con la misma letra de las correcciones: «Falta la conclusión».',
      'Alex: Siempre me falta la conclusión.'
    ]
  },
  {
    id: 'foto', x: 4550, texto: 'coger la foto',
    lineas: [
      'Una foto de grupo en una azotea. Todos sonríen al sol.',
      'Una de las caras está emborronada, como si alguien hubiera pasado el dedo por encima cuando estaba húmeda.',
      'Alex: Esa es la mía. No sé cómo lo sé, pero es la mía.'
    ]
  }
];

const PUERTAS_CERRADAS = ['Cerrada.', 'Cerrada. Detrás, silencio.', 'Esta tampoco se abre.', 'Cerrada. Hay luz de luna en el cristal, nada más.'];

class SuenoScene extends Phaser.Scene {
  constructor(clave = 'sueno') { super(clave); }

  init(datos) {
    this.idSueno = (datos && datos.id) || 'pasillo';
    this.despues = (datos && datos.despues) || { escena: 'rotulo', datos: { titulo: 'A la mañana siguiente...', subtitulo: '', siguiente: 'pasillo' } };
  }

  preload() {
    const s = SUENOS[this.idSueno];
    s.capas.forEach(c => { if (!this.textures.exists(c.clave)) this.load.image(c.clave, 'assets/sueno/' + c.archivo); });
    ['chico', 'chica'].forEach(g => {
      if (!this.textures.exists('alex_lado_' + g)) {
        this.load.spritesheet('alex_lado_' + g, 'assets/sueno/alex_lado_' + g + '.png', { frameWidth: ALEX_LADO.ancho, frameHeight: ALEX_LADO.alto });
      }
    });
    this.load.on('loaderror', () => {});   // si aún no existe la versión chica, se usa la otra
  }

  create() {
    const s = this.s = SUENOS[this.idSueno];
    this.hablando = false;
    this.bloqueado = true;
    this.mirandoRecuerdo = false;
    this.camX = 0;
    this.distanciaPasos = 0;

    this.add.rectangle(0, 0, 1280, 720, s.colorFondo).setOrigin(0).setScrollFactor(0).setDepth(-1);
    this.capas = s.capas.map(c => {
      const t = this.add.tileSprite(0, 0, 1280, 720, c.clave).setOrigin(0).setScrollFactor(0).setDepth(c.prof);
      if (c.alfa) t.setAlpha(c.alfa);
      t.factor = c.factor;
      return t;
    });

    // Alex de perfil
    const genero = this.registry.get('genero') === 'chica' && this.textures.exists('alex_lado_chica') ? 'chica' : 'chico';
    this.claveAlex = 'alex_lado_' + genero;
    if (!this.anims.exists('lado-andar-' + genero)) {
      this.anims.create({ key: 'lado-andar-' + genero, frames: this.anims.generateFrameNumbers(this.claveAlex, { frames: ALEX_LADO.andar }), frameRate: 7, repeat: -1 });
    }
    this.animAndar = 'lado-andar-' + genero;
    this.alex = this.add.sprite(s.inicio, s.suelo, this.claveAlex, ALEX_LADO.mirarAtras).setOrigin(0.5, 0.97).setScale(0.82).setDepth(10);

    Bruma.crear(this);
    this.crearInterfaz();
    this.teclas = this.input.keyboard.createCursorKeys();
    this.teclaE = this.input.keyboard.addKey('E');

    Sonido.ambiente('sueno');
    this.cameras.main.fadeIn(1600, 0, 0, 0);
    this.montarPasillo();
  }

  // ---------- Interfaz: diálogo, aviso de interacción y objetivo ----------
  crearInterfaz() {
    this.caja = this.add.rectangle(640, 610, 1200, 170, 0x0d1020, 0.92).setStrokeStyle(2, 0x7c83a8).setScrollFactor(0).setDepth(50).setVisible(false);
    this.textoDialogo = this.add.text(80, 550, '', { fontFamily: FUENTE, fontSize: '30px', color: '#e8e6f5', wordWrap: { width: 1120 } })
      .setScrollFactor(0).setDepth(51).setVisible(false);
    if (this.registry.get('letraGrande')) this.textoDialogo.setFontSize(34);
    this.pista = this.add.text(1200, 670, 'E ▸', { fontFamily: FUENTE, fontSize: '22px', color: '#7c83a8' }).setOrigin(1, 0.5).setScrollFactor(0).setDepth(51).setVisible(false);
    Tactil.ajustarDialogo(this);
    this.aviso = this.add.text(0, 0, '', { fontFamily: FUENTE, fontSize: '22px', color: '#f5d48a', backgroundColor: '#0d1020cc', padding: { x: 10, y: 4 } })
      .setOrigin(0.5, 1).setDepth(40).setVisible(false);
    this.objetivo = this.add.text(30, 24, '', { fontFamily: FUENTE, fontSize: '20px', color: '#c9c6e0', backgroundColor: '#0d1020bb', padding: { x: 12, y: 7 } })
      .setScrollFactor(0).setDepth(50).setVisible(false);
  }

  decir(lineas, alFinal = null) {
    this.hablando = true;
    this.lineas = lineas;
    this.linea = 0;
    this.alFinal = alFinal;
    this.pararAlex();
    this.aviso.setVisible(false);
    [this.caja, this.textoDialogo, this.pista].forEach(o => o.setVisible(true));
    this.textoDialogo.setText(lineas[0]);
  }

  siguienteLinea() {
    Sonido.play('texto');
    this.linea++;
    if (this.alAvanzar) this.alAvanzar(this.linea);
    if (this.linea >= this.lineas.length) {
      this.hablando = false;
      [this.caja, this.textoDialogo, this.pista].forEach(o => o.setVisible(false));
      const f = this.alFinal;
      this.alFinal = null;
      if (f) f();
      return;
    }
    this.textoDialogo.setText(this.lineas[this.linea]);
  }

  ponerObjetivo(texto) { this.objetivo.setText(texto).setVisible(true); }

  pararAlex(frame = ALEX_LADO.quieto) {
    this.alex.anims.stop();
    this.alex.setFrame(frame);
  }

  // ---------- Sueño 1: el pasillo ----------
  montarPasillo() {
    this.recuerdos = RECUERDOS_PASILLO.map(d => Object.assign({ visto: false, dibujo: this.dibujarRecuerdoSuelo(d) }, d));
    this.puertaFinal = null;
    this.intentosPuerta = 0;

    this.time.delayedCall(1200, () => this.decir([
      'Alex sueña.',
      'Un pasillo de instituto, de noche. No recuerda haber llegado hasta aquí.',
      'Alex: Conozco este sitio. O lo conocía.'
    ], () => {
      this.bloqueado = false;
      this.pararAlex();
      this.ponerObjetivo('Sigue el pasillo.');
    }));
  }

  // Lo que se ve en el suelo antes de cogerlo
  dibujarRecuerdoSuelo(d) {
    const g = this.add.graphics().setDepth(5);
    const x = d.x, y = this.s.suelo - 12;
    g.fillStyle(0xf5d48a, 0.12).fillEllipse(x, y + 4, 150, 34);
    if (d.id === 'tiza') {
      g.lineStyle(3, 0xe9e6dc, 0.75);
      g.strokePoints([{ x: x - 80, y: y + 8 }, { x: x - 30, y: y - 10 }, { x: x + 60, y: y - 10 }, { x: x + 20, y: y + 8 }], true);
      g.lineBetween(x - 80, y + 8, x + 60, y - 10);
      g.fillStyle(0xf4f1e8).fillRect(x + 64, y + 2, 16, 5);
    } else if (d.id === 'examen') {
      g.fillStyle(0xe9e4d4).fillPoints([{ x: x - 34, y: y + 8 }, { x: x - 20, y: y - 10 }, { x: x + 34, y: y - 10 }, { x: x + 26, y: y + 8 }], true);
      g.lineStyle(2, 0x8e8a7c, 0.8);
      for (let i = 0; i < 3; i++) g.lineBetween(x - 20 + i * 2, y - 5 + i * 4, x + 22, y - 5 + i * 4);
    } else {
      g.fillStyle(0xf2efe6).fillRect(x - 20, y - 9, 40, 18);
      g.fillStyle(0x6f86a8).fillRect(x - 16, y - 6, 32, 10);
    }
    // destello suave para que se vea desde lejos
    const brillo = this.add.circle(x, y - 6, 6, 0xffe6a8, 0.9).setDepth(6);
    this.tweens.add({ targets: brillo, alpha: 0.2, scale: 1.8, duration: 1100, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    return [g, brillo];
  }

  // Vista grande del recuerdo: empieza borrosa y se aclara mientras Alex lo mira
  mirarRecuerdo(r) {
    r.visto = true;
    r.dibujo[1].destroy();
    r.dibujo[0].setAlpha(0.35);
    Sonido.play(r.id === 'tiza' ? 'objeto' : 'papel');
    this.pararAlex();

    const velo = this.add.rectangle(0, 0, 1280, 720, 0x05060d, 0).setOrigin(0).setScrollFactor(0).setDepth(30);
    const c = this.add.container(640, 270).setScrollFactor(0).setDepth(31).setAlpha(0);
    const g = this.add.graphics();
    c.add(g);
    if (r.id === 'tiza') {
      g.fillStyle(0x6e6a63).fillRect(-230, -150, 460, 300);
      g.lineStyle(7, 0xefece3, 0.9).strokeRect(-130, -110, 220, 220);
      g.lineBetween(-130, 110, 90, -110);
      g.fillStyle(0xf4f1e8).fillRoundedRect(120, 70, 70, 16, 6);
      g.fillStyle(0xffffff, 0.15).fillCircle(150, 60, 22);
    } else if (r.id === 'examen') {
      g.fillStyle(0xf1ecdd).fillRect(-200, -160, 400, 320);
      g.lineStyle(2, 0xb8b2a0);
      for (let i = 0; i < 9; i++) g.lineBetween(-170, -90 + i * 26, 170, -90 + i * 26);
      g.lineStyle(6, 0x3b3b3b, 0.9).lineBetween(-170, -128, 40, -128);
      g.lineStyle(3, 0x555555, 0.7).strokeEllipse(130, 115, 90, 40);
      c.add(this.add.text(-170, -152, 'Nombre:', { fontFamily: 'Georgia, serif', fontSize: '16px', color: '#555' }));
      c.add(this.add.text(70, 104, 'Falta la conclusión', { fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: '15px', color: '#444' }).setOrigin(0.5, 0).setAngle(-4));
    } else {
      g.fillStyle(0xf3f0e7).fillRect(-210, -160, 420, 330);
      g.fillStyle(0x8fb0d6).fillRect(-190, -140, 380, 240);
      g.fillStyle(0xf6e2a5).fillCircle(140, -100, 26);
      g.fillStyle(0x9a958b).fillRect(-190, 40, 380, 60);
      const caras = [];
      for (let i = 0; i < 9; i++) caras.push([-150 + i * 37, i % 2 ? 0 : 12]);
      caras.forEach(([x, y], i) => {
        g.fillStyle([0x4a4f7a, 0x7a4a5a, 0x3f6a5a][i % 3]).fillRoundedRect(x - 15, y + 22, 30, 40, 6);
        g.fillStyle(0xe8c9a8).fillCircle(x, y + 6, 14);
      });
      // la cara emborronada
      g.fillStyle(0x8a8478, 0.95).fillCircle(caras[5][0], caras[5][1] + 6, 17);
      g.fillStyle(0xb5ad9c, 0.6).fillEllipse(caras[5][0] + 6, caras[5][1] + 2, 26, 10);
    }
    let borroso = null;
    if (c.postFX) borroso = c.postFX.addBlur(1, 2, 2, 2.5);
    this.tweens.add({ targets: velo, fillAlpha: 0.55, duration: 500 });
    this.tweens.add({ targets: c, alpha: 1, duration: 600 });

    // Borroso al aparecer; al pasar a la segunda línea, Alex enfoca y se ve el detalle
    this.alAvanzar = n => {
      if (n !== 1) return;
      if (borroso) this.tweens.add({ targets: borroso, strength: 0, duration: 900, ease: 'Sine.easeOut' });
      else c.setAlpha(1);
    };
    this.decir(r.lineas, () => {
      this.alAvanzar = null;
      this.tweens.add({ targets: [velo, c], alpha: 0, duration: 500, onComplete: () => { velo.destroy(); c.destroy(); } });
      const vistos = this.recuerdos.filter(x => x.visto).length;
      if (vistos < this.recuerdos.length) {
        this.ponerObjetivo('Sigue el pasillo. (' + vistos + '/' + this.recuerdos.length + ')');
      } else {
        this.abrirCaminoFinal();
      }
    });
  }

  // Tras los tres recuerdos: una puerta con luz, la de 2.º B
  abrirCaminoFinal() {
    const s = this.s;
    const centro = s.puertas[1];
    const n = Math.ceil((this.alex.x + 900 - centro) / s.ancho);
    const x = n * s.ancho + centro;
    this.puertaFinal = x;

    // Luz cálida detrás del cristal y del montante (se ve por los huecos de la capa del medio)
    const luz = this.add.graphics().setDepth(1);
    luz.fillStyle(0xffc46b, 0.95).fillRect(x - 74, 185, 150, 240);
    luz.fillStyle(0xffe2a6, 0.7).fillRect(x - 36, 290, 72, 100);
    this.tweens.add({ targets: luz, alpha: 0.75, duration: 900, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    const halo = this.add.graphics().setDepth(3).setBlendMode(Phaser.BlendModes.ADD);
    halo.fillStyle(0xffb85c, 0.08).fillEllipse(x, 520, 260, 600);
    halo.fillStyle(0xffb85c, 0.12).fillEllipse(x, this.s.suelo - 6, 240, 40);
    // Cartel «2.º B» en la puerta
    this.add.rectangle(x, 432, 58, 30, 0xd9d4c2).setStrokeStyle(2, 0x4b4a55).setDepth(4);
    this.add.text(x, 432, '2.º B', { fontFamily: FUENTE, fontSize: '16px', fontStyle: 'bold', color: '#2b2a33' }).setOrigin(0.5).setDepth(4);

    this.decir(['Más adelante, una de las puertas tiene luz.'], () => this.ponerObjetivo('Ve hacia la luz.'));
  }

  // ---------- Interacciones ----------
  puntoCercano() {
    const x = this.alex.x;
    const r = this.recuerdos.find(d => !d.visto && Math.abs(d.x - x) < 90);
    if (r) return { texto: r.texto, accion: () => this.mirarRecuerdo(r) };
    if (this.puertaFinal !== null && Math.abs(this.puertaFinal - x) < 110) {
      return { texto: 'abrir la puerta de 2.º B', accion: () => this.puertaDeClase() };
    }
    // Las demás puertas del pasillo: todas cerradas
    const s = this.s;
    const local = ((x % s.ancho) + s.ancho) % s.ancho;
    if (s.puertas.some(p => Math.abs(p - local) < 70)) {
      return { texto: 'probar la puerta', accion: () => {
        Sonido.play('pomo');
        this.decir([PUERTAS_CERRADAS[this.intentosPuerta++ % PUERTAS_CERRADAS.length]]);
      } };
    }
    return null;
  }

  puertaDeClase() {
    this.bloqueado = true;
    this.pararAlex();
    this.decir([
      'Una puerta. 2.º B. Dentro hay luz y se oye una tiza contra la pizarra.',
      'Alex pone la mano en el picaporte.',
      'La tiza se para. Una voz al otro lado, tranquila, conocida:',
      '«Llegas tarde. Otra vez.»'
    ], () => this.despertar());
    this.alAvanzar = n => { if (n === 3) this.pararAlex(ALEX_LADO.mirarAtras); };
  }

  despertar() {
    this.alAvanzar = null;
    this.objetivo.setVisible(false);
    Sonido.ambiente(null);
    Sonido.play('despertador');
    this.cameras.main.shake(500, 0.006);
    const blanco = this.add.rectangle(0, 0, 1280, 720, 0xffffff, 0).setOrigin(0).setScrollFactor(0).setDepth(60);
    this.tweens.add({
      targets: blanco, fillAlpha: 1, duration: 450, onComplete: () => {
        this.cameras.main.fadeOut(700, 0, 0, 0);
        this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start(this.despues.escena, this.despues.datos));
      }
    });
  }

  // ---------- Bucle ----------
  update(time, delta) {
    const J = Phaser.Input.Keyboard.JustDown;
    if (this.hablando) {
      if (J(this.teclaE)) this.siguienteLinea();
      return;
    }
    if (this.bloqueado) return;

    let dx = 0;
    if (this.teclas.left.isDown) dx = -1; else if (this.teclas.right.isDown) dx = 1;
    if (dx) {
      const v = 250 * delta / 1000;
      const nx = this.alex.x + dx * v;
      if (nx < 240) {
        this.alex.x = 240;
        this.pararAlex(ALEX_LADO.mirarAtras);
        this.decir(['Alex: Por ahí no hay nada. Solo oscuridad.']);
        return;
      }
      this.alex.x = nx;
      this.alex.setFlipX(dx < 0);
      this.alex.anims.play(this.animAndar, true);
      this.distanciaPasos += v;
      if (this.distanciaPasos > 118) { this.distanciaPasos = 0; Sonido.play('paso', { vol: 0.6 }); }
    } else {
      this.pararAlex();
    }

    // Cámara y capas (cada capa se mueve a su velocidad y se repite sin fin)
    this.camX = Math.max(0, this.alex.x - 560);
    this.cameras.main.scrollX = this.camX;
    this.capas.forEach(c => { c.tilePositionX = this.camX * c.factor; });

    const p = this.puntoCercano();
    if (p) {
      this.aviso.setText(Tactil.prefijo() + p.texto).setPosition(this.alex.x, this.alex.y - 330).setVisible(true);
      if (J(this.teclaE)) p.accion();
    } else {
      this.aviso.setVisible(false);
    }
  }
}


// ---------- Sueño 2 (final del capítulo 1): la salida de la caverna ----------
// Dos lugares: la cueva (de los prisioneros a la salida) y el exterior de noche (reflejos, cosas, cielo, sol)

const CUEVA_SUELO = [[150, 628], [780, 626], [840, 548], [1010, 546], [1150, 522], [1300, 470], [1440, 385], [1540, 318]];
const EXTERIOR_SUELO = [[220, 508], [700, 512], [1300, 514], [1600, 500]];

const PASOS_FUERA = [
  { id: 'agua', x: 760, texto: 'mirar el agua', lineas: [
    'En el agua se reflejan los árboles y la luna. Siguen siendo imágenes, pero ya de cosas verdaderas.',
    'Alex: Primero los reflejos. Como en la línea de Marín: antes de las Ideas, las matemáticas, que todavía necesitan figuras.'
  ] },
  { id: 'arbol', x: 1160, texto: 'mirar el árbol', lineas: [
    'Alex mira el árbol de frente. Tiene volumen, color, corteza. No es una sombra ni un reflejo: es la cosa misma.',
    'Alex: Esto es lo que había detrás de todas las sombras de árboles de la pared.'
  ] },
  { id: 'cielo', x: 980, texto: 'mirar al cielo', lineas: [
    'La luna y las estrellas. De noche la luz es suave y los ojos se van acostumbrando.',
    'Alex: Ya casi aguanto mirar arriba.'
  ] },
  { id: 'sol', x: 1480, texto: 'mirar el sol', lineas: [
    'Amanece. Alex mira el sol de frente, solo un instante.',
    'Es lo que hace que todo lo demás se vea. Y lo que hace que todo crezca.',
    'Alex: La Idea de Bien. Ahora lo entiendo.',
    'Y entonces se acuerda de los de abajo. Dani, Carla, todos mirando la pared.',
    'Alex: Tengo que volver a por ellos.',
    'Alex: Aunque no me crean. Aunque se rían.'
  ] }
];

class SuenoCuevaScene extends SuenoScene {
  constructor() { super('suenoCueva'); }

  init(datos) {
    this.despues = (datos && datos.despues) || { escena: 'rotulo', datos: { titulo: 'Fin del capítulo 1', subtitulo: 'Capítulo 2 · Descartes: próximamente' } };
  }

  preload() {
    if (!this.textures.exists('sueno_cueva')) this.load.image('sueno_cueva', 'assets/sueno/cueva.jpg');
    if (!this.textures.exists('sueno_exterior')) this.load.image('sueno_exterior', 'assets/sueno/exterior.jpg');
    ['chico', 'chica'].forEach(g => {
      if (!this.textures.exists('alex_lado_' + g)) {
        this.load.spritesheet('alex_lado_' + g, 'assets/sueno/alex_lado_' + g + '.png', { frameWidth: ALEX_LADO.ancho, frameHeight: ALEX_LADO.alto });
      }
    });
    this.load.on('loaderror', () => {});
  }

  create() {
    this.hablando = false;
    this.bloqueado = true;
    this.distanciaPasos = 0;
    this.saliendo = false;
    this.vioFuego = false;
    this.vioPorteadores = false;
    this.alAvanzar = null;
    const genero = this.registry.get('genero') === 'chica' && this.textures.exists('alex_lado_chica') ? 'chica' : 'chico';
    this.claveAlex = 'alex_lado_' + genero;
    if (!this.anims.exists('lado-andar-' + genero)) {
      this.anims.create({ key: 'lado-andar-' + genero, frames: this.anims.generateFrameNumbers(this.claveAlex, { frames: ALEX_LADO.andar }), frameRate: 7, repeat: -1 });
    }
    this.animAndar = 'lado-andar-' + genero;
    this.teclas = this.input.keyboard.createCursorKeys();
    this.teclaE = this.input.keyboard.addKey('E');
    Sonido.ambiente('sueno');
    this.montarCueva();
  }

  // Altura del suelo en cada punto del camino
  sueloEn(x) {
    const c = this.camino;
    if (x <= c[0][0]) return c[0][1];
    for (let i = 1; i < c.length; i++) {
      if (x <= c[i][0]) {
        const t = (x - c[i - 1][0]) / (c[i][0] - c[i - 1][0]);
        return c[i - 1][1] + (c[i][1] - c[i - 1][1]) * t;
      }
    }
    return c[c.length - 1][1];
  }

  limpiarLugar() {
    this.tweens.killAll();
    this.time.removeAllEvents();
    this.children.removeAll(true);
  }

  // Mientras está encadenado, Alex sigue sentado aunque hable
  pararAlex(frame = ALEX_LADO.quieto) {
    if (this.lugar === 'cueva' && (this.fase === 'pared' || this.fase === 'cadenas')) frame = ALEX_LADO.sentado;
    super.pararAlex(frame);
  }

  // ---------- La cueva ----------
  montarCueva() {
    this.lugar = 'cueva';
    this.camino = CUEVA_SUELO;
    this.limites = [150, 1530];
    this.add.image(0, 0, 'sueno_cueva').setOrigin(0).setDepth(0);
    Bruma.crear(this);
    this.cameras.main.setBounds(0, 0, 1680, 720);

    // Sombras que pasan por la pared del fondo
    this.sombras = this.add.graphics().setDepth(1);
    this.figuraPared = 0;
    this.xSombra = 330;
    this.time.addEvent({ delay: 40, loop: true, callback: () => {
      this.xSombra -= 1.1;
      if (this.xSombra < 90) { this.xSombra = 330; this.figuraPared = (this.figuraPared + 1) % 4; }
      const id = ['caballo', 'jarra', 'pajaro', 'arbol'][this.figuraPared];
      this.sombras.clear();
      const a = Math.min(1, (330 - this.xSombra) / 40, (this.xSombra - 90) / 40) * 0.75;
      dibujarFigura(this.sombras, id, this.xSombra, 380, 0.9, 0x1c1812, a);
    } });

    // Fuego que parpadea y luz de la salida
    const fuego = this.add.graphics().setDepth(2).setBlendMode(Phaser.BlendModes.ADD);
    fuego.fillStyle(0xffa040, 0.10).fillEllipse(965, 470, 360, 260);
    fuego.fillStyle(0xffc060, 0.12).fillEllipse(965, 470, 160, 120);
    this.tweens.add({ targets: fuego, alpha: 0.55, duration: 140, yoyo: true, repeat: -1, ease: 'Sine.easeInOut',
      onRepeat: () => { fuego.alpha = 0.7 + Math.random() * 0.3; } });
    const salida = this.add.graphics().setDepth(2).setBlendMode(Phaser.BlendModes.ADD);
    salida.fillStyle(0xfff3d0, 0.10).fillEllipse(1545, 160, 300, 260);
    this.tweens.add({ targets: salida, alpha: 0.5, duration: 2200, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });

    this.deslumbre = this.add.rectangle(0, 0, 1280, 720, 0xfff6e0, 0).setOrigin(0).setScrollFactor(0).setDepth(25);

    this.alex = this.add.sprite(220, this.sueloEn(220), this.claveAlex, ALEX_LADO.sentado)
      .setOrigin(0.5, 0.97).setScale(0.4).setFlipX(true).setDepth(10);
    this.cameras.main.startFollow(this.alex, true, 0.1, 0.1, 0, 60);
    this.crearInterfaz();

    this.fase = 'pared';
    this.tirones = 0;
    this.cameras.main.fadeIn(1800, 0, 0, 0);
    this.time.delayedCall(1400, () => this.decir([
      'Alex sueña. Otra vez la caverna. Pero esta vez no es un aula a oscuras.',
      'Está en el suelo, con los demás. Tiene las manos encadenadas.'
    ], () => this.ponerObjetivo('Mira la pared.')));
  }

  mirarPared() {
    this.fase = 'cadenas';
    this.decir([
      'En la pared pasan sombras: un caballo, una jarra, un pájaro.',
      'A su lado, la voz de Dani: «¡Un caballo! Os lo dije».',
      'Más allá, Carla: «Es una jarra. Siempre ha sido una jarra».',
      'Alex: Son sombras. Si me giro, veré de dónde salen.'
    ], () => this.ponerObjetivo('Suéltate de las cadenas (pulsa E varias veces).'));
  }

  tirarCadena() {
    this.tirones++;
    Sonido.play(this.tirones < 4 ? 'pomo' : 'llave');
    this.cameras.main.shake(120, 0.004);
    this.tweens.add({ targets: this.alex, x: this.alex.x + (this.tirones % 2 ? 4 : -4), duration: 60, yoyo: true });
    if (this.tirones < 4) return;
    this.fase = 'libre';
    this.alex.setFlipX(false);
    this.pararAlex();
    this.decir([
      'La cadena cede. Alex se pone de pie. Le duelen las piernas, como si llevara años sentado.',
      'Nadie más se mueve. Todos siguen mirando la pared.'
    ], () => { this.bloqueado = false; this.ponerObjetivo('Date la vuelta. Mira qué hay detrás.'); });
  }

  // ---------- El exterior ----------
  montarExterior() {
    this.limpiarLugar();
    this.lugar = 'fuera';
    this.camino = EXTERIOR_SUELO;
    this.limites = [220, 1590];
    this.add.image(0, 0, 'sueno_exterior').setOrigin(0).setDepth(0);
    Bruma.crear(this);
    this.cameras.main.setBounds(0, 0, 1680, 720);
    this.noche = this.add.rectangle(0, 0, 1680, 720, 0x0a0820, 0.45).setOrigin(0).setDepth(3);
    this.amanecer = this.add.graphics().setDepth(4).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0);
    for (let i = 8; i >= 1; i--) this.amanecer.fillStyle(i > 3 ? 0xff9a50 : 0xffe0a0, 0.045).fillEllipse(1420, 370, 140 * i, 80 * i);
    this.deslumbre = this.add.rectangle(0, 0, 1280, 720, 0xfff6e0, 0.85).setOrigin(0).setScrollFactor(0).setDepth(25);

    this.alex = this.add.sprite(260, this.sueloEn(260), this.claveAlex, ALEX_LADO.deslumbrado)
      .setOrigin(0.5, 0.97).setScale(0.5).setDepth(10);
    this.cameras.main.startFollow(this.alex, true, 0.1, 0.1, 0, 60);
    this.crearInterfaz();
    this.pasoFuera = 0;
    this.bloqueado = true;
    this.tweens.add({ targets: this.deslumbre, fillAlpha: 0, duration: 2200 });
    this.time.delayedCall(1200, () => this.decir([
      'Fuera. Es de noche, pero después de la cueva hasta la luna parece un foco.',
      'Alex: No puedo mirar nada directamente. Me duelen los ojos.',
      'Alex: Poco a poco. Primero lo que menos brilla.'
    ], () => { this.bloqueado = false; this.pararAlex(); this.ponerObjetivo('Acostumbra los ojos: de lo que menos brilla a lo que más.'); }));
  }

  mirarFuera(paso, i) {
    if (i > this.pasoFuera) {
      // Demasiado pronto: deslumbra y Alex retrocede
      this.pararAlex(ALEX_LADO.deslumbrado);
      Sonido.play('fallo');
      this.deslumbre.fillAlpha = 0.8;
      this.tweens.add({ targets: this.deslumbre, fillAlpha: 0, duration: 900 });
      this.tweens.add({ targets: this.alex, x: this.alex.x - 60, duration: 400, onUpdate: () => { this.alex.y = this.sueloEn(this.alex.x); } });
      this.decir([['Todavía no. Le arden los ojos.', 'Demasiada luz. Alex aparta la vista.', 'Aún no. Primero lo que menos brilla.'][i % 3]]);
      return;
    }
    if (i < this.pasoFuera) { this.decir([paso.lineas[paso.lineas.length - 1]]); return; }
    this.pasoFuera++;
    Sonido.play('acierto');
    this.tweens.add({ targets: this.noche, fillAlpha: 0.45 * (1 - this.pasoFuera / 4), duration: 1500 });
    if (paso.id === 'sol') { this.solFinal(paso); return; }
    this.pararAlex();
    this.decir(paso.lineas, () => this.ponerObjetivo('Sigue acostumbrando los ojos. (' + this.pasoFuera + '/4)'));
  }

  solFinal(paso) {
    this.bloqueado = true;
    this.objetivo.setVisible(false);
    this.tweens.add({ targets: this.amanecer, alpha: 1, duration: 2500 });
    this.pararAlex(ALEX_LADO.deslumbrado);
    this.alAvanzar = n => {
      if (n === 2) this.pararAlex();
      if (n === 4) { this.alex.setFlipX(true); this.pararAlex(ALEX_LADO.mirarAtras); }
    };
    this.decir(paso.lineas, () => { this.alAvanzar = null; this.despertarCueva(); });
  }

  despertarCueva() {
    Sonido.ambiente(null);
    this.cameras.main.fadeOut(1500, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.limpiarLugar();
      this.cameras.main.stopFollow();
      this.cameras.main.setScroll(0, 0);
      this.cameras.main.resetFX();
      this.cameras.main.fadeIn(600, 0, 0, 0);
      this.crearInterfaz();
      this.alex = this.add.sprite(-500, -500, this.claveAlex, 0).setVisible(false);
      this.time.delayedCall(700, () => this.decir([
        'Alex se despierta de golpe. Las 3:12.',
        'El flexo apagado, las cajas, la ventana. Todo parece real. Igual que la cueva hace un momento.',
        'Alex: ¿Estoy despierto?',
        'Alex: ¿Cómo lo sé?'
      ], () => {
        this.registry.set('c1_hecho', true);
        this.cameras.main.fadeOut(800, 0, 0, 0);
        this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start(this.despues.escena, this.despues.datos));
      }));
    });
  }

  // ---------- Interacciones ----------
  puntoCercano() {
    const x = this.alex.x;
    if (this.lugar === 'cueva') {
      if (x < 700) return { texto: 'hablar con los prisioneros', accion: () => this.decir([
        'Alex: ¡Eh! Daos la vuelta. Son sombras. Detrás hay gente moviendo figuras.',
        'Dani, sin apartar la vista: «¿Qué dices? Siéntate, que te pierdes el caballo».',
        'Carla: «Déjale. Siempre ha sido un poco raro».'
      ]) };
      if (x > 760 && x < 900 && !this.vioPorteadores) return { texto: 'mirar por encima del muro', accion: () => {
        this.vioPorteadores = true;
        this.decir([
          'Detrás del muro, un camino. Por él pasan personas con figuras levantadas en palos: un caballo de madera, una jarra, un pájaro.',
          'Detrás de ellas, el fuego. Las sombras de la pared eran esto.',
          'Alex: Y los de abajo discutiendo si era un caballo o una jarra.'
        ], () => this.ponerObjetivo('Sube hacia la luz.'));
      } };
      return null;
    }
    const i = PASOS_FUERA.findIndex(p => Math.abs(p.x - x) < 75);
    if (i >= 0) return { texto: PASOS_FUERA[i].texto, accion: () => this.mirarFuera(PASOS_FUERA[i], i) };
    if (x < 330) return { texto: 'volver a la cueva', accion: () => this.decir(['Alex: Todavía no. Antes quiero ver qué hay aquí fuera.']) };
    return null;
  }

  update(time, delta) {
    const J = Phaser.Input.Keyboard.JustDown;
    if (this.hablando) { if (J(this.teclaE)) this.siguienteLinea(); return; }

    // Encadenado: mirar la pared y tirar de la cadena
    if (this.lugar === 'cueva' && (this.fase === 'pared' || this.fase === 'cadenas')) {
      if (!J(this.teclaE) || this.bloqueadoPorIntro()) return;
      if (this.fase === 'pared') this.mirarPared(); else this.tirarCadena();
      return;
    }
    if (this.bloqueado) return;

    let dx = 0;
    if (this.teclas.left.isDown) dx = -1; else if (this.teclas.right.isDown) dx = 1;
    const x = this.alex.x;
    // En la cuesta, cuanto más luz, más despacio y más deslumbrado
    const luz = this.lugar === 'cueva' ? Phaser.Math.Clamp((x - 1120) / 400, 0, 1) : 0;
    if (this.lugar === 'cueva') this.deslumbre.fillAlpha = luz * 0.75;

    if (dx) {
      const v = (this.lugar === 'cueva' ? 150 : 170) * (1 - luz * 0.55) * delta / 1000;
      const nx = Phaser.Math.Clamp(x + dx * v, this.limites[0], this.limites[1]);
      this.alex.x = nx;
      this.alex.y = this.sueloEn(nx);
      this.alex.setFlipX(dx < 0);
      if (luz > 0.35 && dx > 0) { this.alex.anims.stop(); this.alex.setFrame(ALEX_LADO.deslumbrado); }
      else this.alex.anims.play(this.animAndar, true);
      this.distanciaPasos += v;
      if (this.distanciaPasos > 70) { this.distanciaPasos = 0; Sonido.play('paso', { vol: 0.5, tono: 0.8 }); }
    } else {
      this.pararAlex(luz > 0.35 ? ALEX_LADO.deslumbrado : ALEX_LADO.quieto);
    }
    // Escala: en la cuesta Alex se aleja y se ve más pequeño
    if (this.lugar === 'cueva') this.alex.setScale(0.4 - Phaser.Math.Clamp((this.alex.x - 1150) / 400, 0, 1) * 0.08);

    // Momentos automáticos de la cueva
    if (this.lugar === 'cueva') {
      if (!this.vioFuego && this.alex.x > 900) {
        this.vioFuego = true;
        this.pararAlex(ALEX_LADO.deslumbrado);
        this.decir(['El fuego. Después de tanto tiempo a oscuras, duele mirarlo.', 'Alex: Esto era la luz de las sombras. Un fuego, nada más.'],
          () => this.ponerObjetivo('Sube hacia la luz.'));
        return;
      }
      if (this.alex.x >= this.limites[1] - 2 && !this.saliendo) {
        this.saliendo = true;
        this.bloqueado = true;
        this.tweens.add({ targets: this.deslumbre, fillAlpha: 1, duration: 900, onComplete: () => this.montarExterior() });
        return;
      }
    }

    const p = this.puntoCercano();
    if (p) {
      this.aviso.setText(Tactil.prefijo() + p.texto).setPosition(this.alex.x, this.alex.y - this.alex.displayHeight - 10).setVisible(true);
      if (J(this.teclaE)) p.accion();
    } else {
      this.aviso.setVisible(false);
    }
  }

  bloqueadoPorIntro() { return !this.objetivo.visible; }
}
