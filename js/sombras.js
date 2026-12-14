// Capítulo 1 · Las sombras de la caverna y las figuras que las proyectan
// Contiene: dibujarFigura (siluetas y objetos dibujados con código) y SombrasScene

// ---------- Figuras dibujadas con código ----------
// Cada figura ocupa una caja de 100 × 100 unidades; se escala y se coloca con (x, y, escala)
const FIGURAS = {
  caballo: {
    nombre: 'El caballo de plástico', color: 0x8a5a3b,
    poligonos: [[
      [6, 50], [16, 40], [58, 38], [66, 26], [74, 16], [80, 12], [86, 14], [96, 26], [92, 30], [84, 26],
      [80, 40], [78, 54], [76, 84], [70, 84], [68, 60], [40, 60], [36, 84], [30, 84], [30, 60],
      [22, 58], [18, 84], [12, 84], [14, 58], [8, 56], [2, 66], [0, 60]
    ]]
  },
  jarra: {
    nombre: 'La jarra', color: 0x4f7aa8,
    poligonos: [[[40, 12], [60, 12], [60, 30], [74, 42], [78, 62], [72, 82], [60, 90], [40, 90], [28, 82], [22, 62], [26, 42], [40, 30]]],
    asa: true
  },
  pajaro: {
    nombre: 'Las manos de Marín', color: 0xd9a888,
    poligonos: [
      [[36, 56], [14, 48], [18, 68], [38, 64]],                // cola
      [[44, 56], [30, 16], [46, 24], [58, 54]],                // ala de atrás
      [[52, 56], [66, 10], [73, 26], [66, 56]],                // ala de delante
      [[80, 49], [95, 53], [80, 57]]                           // pico
    ],
    elipses: [[54, 60, 46, 20]],
    circulos: [[75, 53, 9]]
  },
  arbol: {
    nombre: 'El árbol de cartón', color: 0x5f8a4a,
    poligonos: [[[45, 56], [55, 56], [57, 94], [43, 94]]],
    circulos: [[50, 34, 24], [30, 48, 18], [70, 48, 18], [50, 54, 16]]
  },
  moneda: {
    nombre: 'La moneda', color: 0xc9a227,
    circulos: [[50, 50, 32]]
  }
};

function dibujarFigura(g, id, x, y, escala, color, alfa = 1) {
  const f = FIGURAS[id];
  const pt = ([px, py]) => ({ x: x + (px - 50) * escala, y: y + (py - 50) * escala });
  g.fillStyle(color, alfa);
  (f.poligonos || []).forEach(p => g.fillPoints(p.map(pt), true));
  (f.elipses || []).forEach(([cx, cy, w, h]) => { const c = pt([cx, cy]); g.fillEllipse(c.x, c.y, w * escala, h * escala); });
  (f.circulos || []).forEach(([cx, cy, r]) => { const c = pt([cx, cy]); g.fillCircle(c.x, c.y, r * escala); });
  if (f.asa) {
    g.lineStyle(7 * escala, color, alfa);
    g.beginPath();
    g.arc(x + 26 * escala, y + 2 * escala, 16 * escala, -Math.PI / 2, Math.PI / 2, false);
    g.strokePath();
  }
}


// ---------- La pared de la caverna ----------
// datos: { modo: 'sombras' | 'figuras', clave, atributo, minimo, volverA }
const RONDAS_SOMBRAS = [
  { figura: 'caballo', opciones: ['Un perro', 'Un caballo', 'Una vaca'], c: 1,
    bien: 'Marín: Eso parece. Y nadie aquí ha visto otra cosa.' },
  { figura: 'jarra', opciones: ['Una botella', 'Una lámpara', 'Una jarra'], c: 2,
    bien: 'Marín: Una jarra. O lo que vosotros llamáis jarra.' },
  { figura: 'pajaro', opciones: ['Un pájaro', 'Un murciélago', 'Una mariposa'], c: 0,
    bien: 'Marín: Un pájaro. Muy bien. Recordad que lo habéis visto.' },
  { figura: 'arbol', opciones: ['Una nube', 'Un árbol', 'Un brócoli'], c: 1,
    bien: 'Dani: Un brócoli gigante. Marín: Un árbol, Dani.' },
  { figura: 'moneda', opciones: ['Una pelota', 'Una moneda', 'Un plato', 'Desde aquí no se puede saber'], c: 3,
    bien: 'Marín: Exacto. Desde la sombra, una pelota, una moneda y un plato son lo mismo.',
    mal: 'Marín: ¿Seguro? Desde aquí, una pelota, una moneda y un plato proyectan la misma sombra.' }
];

class SombrasScene extends Phaser.Scene {
  constructor() { super('sombras'); }

  init(datos) { this.datos = datos; }

  create() {
    const figuras = this.datos.modo === 'figuras';
    this.ronda = 0;
    this.aciertos = 0;
    this.respondida = false;
    this.terminada = false;
    this.seleccion = 0;
    const sans = 'Helvetica, Arial, sans-serif';
    this.sans = sans;

    // Fondo: oscuridad y la pared iluminada por el foco
    this.add.rectangle(0, 0, 1280, 720, 0x07090d).setOrigin(0);
    const pared = this.add.graphics();
    const ancho = figuras ? 560 : 900, cx = figuras ? 330 : 640;
    [[1.0, 0.10], [0.85, 0.12], [0.7, 0.16], [0.55, 0.2]].forEach(([f, a]) => {
      pared.fillStyle(0xe8c48a, a).fillEllipse(cx, 230, ancho * f, 380 * f);
    });
    this.paredX = cx;

    this.sombra = this.add.graphics();
    this.texto = this.add.text(640, 470, '', {
      fontFamily: sans, fontSize: '26px', color: '#e5e7eb', align: 'center', wordWrap: { width: 1100 }
    }).setOrigin(0.5);
    this.respuesta = this.add.text(640, 676, '', {
      fontFamily: sans, fontSize: '22px', color: '#e8c48a', align: 'center', wordWrap: { width: 1150 }
    }).setOrigin(0.5);

    if (figuras) this.crearMesa();
    this.opciones = [];
    this.teclas = this.input.keyboard.createCursorKeys();
    this.teclaE = this.input.keyboard.addKey('E');
    this.teclaIntro = this.input.keyboard.addKey('ENTER');
    this.cameras.main.fadeIn(400);
    this.mostrarRonda();
  }

  // Modo figuras: la mesa del fondo con los objetos reales
  crearMesa() {
    const g = this.add.graphics();
    g.fillStyle(0x3a2a1c).fillRect(650, 300, 600, 16);
    this.objetos = ['caballo', 'jarra', 'arbol', 'moneda', 'pajaro'];
    this.cartas = this.objetos.map((id, i) => {
      const x = 710 + i * 120, y = 250;
      const marco = this.add.graphics();
      const dibujo = this.add.graphics();
      if (id === 'pajaro') {
        // Las manos: dos palmas
        dibujo.fillStyle(FIGURAS.pajaro.color).fillEllipse(x - 12, y, 30, 54).fillEllipse(x + 12, y, 30, 54);
      } else {
        dibujarFigura(dibujo, id, x, y, 0.6, FIGURAS[id].color);
      }
      const t = this.add.text(x, y + 70, FIGURAS[id].nombre.replace('El ', '').replace('La ', '').replace('Las ', ''), {
        fontFamily: this.sans, fontSize: '15px', color: '#d1d5db', align: 'center', wordWrap: { width: 110 }
      }).setOrigin(0.5, 0);
      const z = this.add.zone(x - 55, y - 60, 110, 160).setOrigin(0).setInteractive({ useHandCursor: true });
      z.on('pointerover', () => { if (!this.respondida) { this.seleccion = i; this.pintarSeleccion(); } });
      z.on('pointerdown', () => { this.seleccion = i; this.elegir(); });
      return { marco, x, y, t };
    });
    this.add.text(950, 120, 'La mesa del fondo', { fontFamily: this.sans, fontSize: '18px', color: '#9ca3af' }).setOrigin(0.5);
  }

  mostrarRonda() {
    const figuras = this.datos.modo === 'figuras';
    const r = RONDAS_SOMBRAS[this.ronda];
    this.respondida = false;
    this.seleccion = 0;
    this.sombra.clear();
    dibujarFigura(this.sombra, r.figura, this.paredX, 230, figuras ? 2.4 : 3.0, 0x1c1812);

    this.respuesta.setText('');
    this.opciones.forEach(o => o.destroy());
    this.opciones = [];

    if (figuras) {
      this.texto.setText('Sombra ' + (this.ronda + 1) + ' de 5 · ¿Qué objeto de la mesa la proyecta?');
    } else {
      this.texto.setText('Sombra ' + (this.ronda + 1) + ' de 5 · ¿Qué es?');
      r.opciones.forEach((op, i) => {
        const t = this.add.text(640, 520 + i * 36, op, {
          fontFamily: this.sans, fontSize: '24px', color: '#d1d5db'
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });
        t.on('pointerover', () => { if (!this.respondida) { this.seleccion = i; this.pintarSeleccion(); } });
        t.on('pointerdown', () => { this.seleccion = i; this.elegir(); });
        this.opciones.push(t);
      });
    }
    this.pintarSeleccion();
  }

  pintarSeleccion() {
    if (this.datos.modo === 'figuras') {
      this.cartas.forEach((c, i) => {
        c.marco.clear();
        if (i === this.seleccion) c.marco.lineStyle(3, 0xfbbf24).strokeRoundedRect(c.x - 55, c.y - 60, 110, 160, 10);
      });
      return;
    }
    const r = RONDAS_SOMBRAS[this.ronda];
    this.opciones.forEach((t, i) => {
      const sel = i === this.seleccion;
      let color = sel ? '#fbbf24' : '#d1d5db';
      if (this.respondida) color = i === r.c ? '#a6cf7e' : (sel ? '#f0a8a8' : '#6b7280');
      t.setText((sel && !this.respondida ? '▸ ' : '') + r.opciones[i]).setColor(color);
    });
  }

  elegir() {
    if (this.terminada) return;
    if (this.respondida) { this.siguiente(); return; }
    const r = RONDAS_SOMBRAS[this.ronda];
    let bien;
    if (this.datos.modo === 'figuras') {
      bien = this.objetos[this.seleccion] === r.figura;
      this.respuesta.setText(bien
        ? (r.figura === 'moneda' ? 'Alex: Una moneda. Ahora sí se puede saber.' : 'Alex: ' + FIGURAS[r.figura].nombre + '. Desde aquí se ve todo.')
        : 'No era esa. Era ' + FIGURAS[r.figura].nombre.toLowerCase() + '.');
    } else {
      bien = this.seleccion === r.c;
      this.respuesta.setText(bien ? r.bien : (r.mal || 'Marín: ¿Seguro? Mírala otra vez... Era ' + r.opciones[r.c].toLowerCase() + '.'));
    }
    if (bien) this.aciertos++;
    Sonido.play(bien ? 'acierto' : 'fallo');
    this.respondida = true;
    this.pintarSeleccion();
    this.texto.setText(this.texto.text + '   (E para seguir)');
  }

  siguiente() {
    this.ronda++;
    if (this.ronda < RONDAS_SOMBRAS.length) { this.mostrarRonda(); return; }
    this.terminada = true;
    this.cameras.main.fadeOut(500);
    this.cameras.main.once('camerafadeoutcomplete', () =>
      terminarPuzzle(this, this.aciertos, this.aciertos >= (this.datos.minimo || 3)));
  }

  update() {
    const J = Phaser.Input.Keyboard.JustDown;
    const n = this.datos.modo === 'figuras' ? this.objetos.length : RONDAS_SOMBRAS[this.ronda] ? RONDAS_SOMBRAS[this.ronda].opciones.length : 0;
    if (!this.respondida && n) {
      const atras = this.datos.modo === 'figuras' ? this.teclas.left : this.teclas.up;
      const adelante = this.datos.modo === 'figuras' ? this.teclas.right : this.teclas.down;
      if (J(atras)) { this.seleccion = (this.seleccion + n - 1) % n; this.pintarSeleccion(); }
      if (J(adelante)) { this.seleccion = (this.seleccion + 1) % n; this.pintarSeleccion(); }
    }
    if (J(this.teclaE) || J(this.teclaIntro)) this.elegir();
  }
}
