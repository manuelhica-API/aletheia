// Pantalla de inicio: logo, menú clásico (Continuar partida / Nueva partida) y elección de Alex

class InicioScene extends Phaser.Scene {
  constructor() { super('inicio'); }

  preload() {
    this.load.image('logo_aletheia', 'assets/logo_aletheia.png');
    this.load.spritesheet('alex_chico', 'assets/alex_chico.png', { frameWidth: 150, frameHeight: 150 });
    this.load.spritesheet('alex_chica', 'assets/alex_chica.png', { frameWidth: 150, frameHeight: 150 });
  }

  create() {
    this.cameras.main.setBackgroundColor('#000000');   // el mismo negro que la animación de entrada
    this.cameras.main.fadeIn(600);
    this.teclas = this.input.keyboard.createCursorKeys();
    this.teclaE = this.input.keyboard.addKey('E');
    this.teclaIntro = this.input.keyboard.addKey('ENTER');
    this.teclaEsc = this.input.keyboard.addKey('ESC');
    this.empezado = false;
    this.grupo = [];
    // Versión visible, para comprobar que no se está jugando una copia antigua guardada en caché
    this.add.text(1270, 712, 'versión 20-12-2026', { fontFamily: FUENTE, fontSize: '13px', color: '#4b5563' }).setOrigin(1, 1).setDepth(50);
    this.partida = Estado.cargar();
    this.hayPartida = !!(this.partida && this.partida.escena);
    this.mostrarMenu();
  }

  limpiar() {
    this.grupo.forEach(o => o.destroy());
    this.grupo = [];
  }

  texto(x, y, t, estilo) {
    const o = this.add.text(x, y, t, Object.assign({ fontFamily: FUENTE, color: '#e5e7eb' }, estilo)).setOrigin(0.5);
    this.grupo.push(o);
    return o;
  }

  ayuda(teclado) {
    this.texto(640, 668, Tactil.activo ? 'Toca una opción' : teclado, { fontSize: '19px', color: '#6b7280' });
  }

  // ---------- Botones del menú (vertical) ----------
  botones(opciones, y0) {
    this.opcionesMenu = opciones;
    this.botonesMenu = opciones.map((op, i) => {
      const y = y0 + i * 92;
      const marco = this.add.rectangle(640, y, 460, 76, 0x0d0d0d).setStrokeStyle(2, 0x3a3a3a)
        .setInteractive({ useHandCursor: true });
      const t = this.add.text(640, y - (op.sub ? 12 : 0), op.texto, {
        fontFamily: 'Georgia, "Times New Roman", serif', fontSize: '26px', color: op.activo === false ? '#4b4b4b' : '#f4ecde',
        padding: { left: 6, right: 6 }
      }).setOrigin(0.5).setLetterSpacing(3);
      this.grupo.push(marco, t);
      if (op.sub) this.grupo.push(this.add.text(640, y + 18, op.sub, { fontFamily: FUENTE, fontSize: '15px', color: op.activo === false ? '#4b4b4b' : '#9a8a72' }).setOrigin(0.5));
      marco.on('pointerover', () => { if (op.activo !== false) { this.seleccion = i; this.pintarMenu(); } });
      marco.on('pointerdown', () => { if (op.activo !== false) { this.seleccion = i; op.accion(); } });
      return marco;
    });
    this.pintarMenu();
  }

  pintarMenu() {
    this.botonesMenu.forEach((b, i) => b.setStrokeStyle(i === this.seleccion ? 2 : 1, i === this.seleccion ? 0xe8be78 : 0x3a3a3a));
  }

  moverMenu(paso) {
    const n = this.opcionesMenu.length;
    let i = this.seleccion;
    do { i = (i + paso + n) % n; } while (this.opcionesMenu[i].activo === false && i !== this.seleccion);
    this.seleccion = i;
    this.pintarMenu();
    Sonido.play('mover');
  }

  // ---------- Menú principal ----------
  mostrarMenu() {
    this.limpiar();
    this.fase = 'menu';
    const logo = this.add.image(640, 196, 'logo_aletheia').setScale(0.68);
    this.grupo.push(logo);

    let sub = 'No hay ninguna partida guardada';
    if (this.hayPartida) {
      const fecha = new Date(this.partida.fecha || Date.now());
      sub = 'Guardada el ' + fecha.toLocaleDateString('es-ES') + ', ' +
        fecha.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
    }
    this.seleccion = this.hayPartida ? 0 : 1;
    this.botones([
      { texto: 'CONTINUAR PARTIDA', sub, activo: this.hayPartida, accion: () => this.continuar() },
      { texto: 'NUEVA PARTIDA', accion: () => (this.hayPartida ? this.confirmarNueva() : this.mostrarEleccion()) }
    ], 470);
    this.ayuda('↑ ↓  para elegir  ·  E  para aceptar');
  }

  // Si ya hay partida, se avisa antes de empezar otra
  confirmarNueva() {
    this.limpiar();
    this.fase = 'confirmar';
    this.texto(640, 250, '¿Empezar una partida nueva?', { fontFamily: 'Georgia, "Times New Roman", serif', fontSize: '34px', color: '#f4ecde' });
    this.texto(640, 300, 'La partida guardada se perderá al empezar.', { fontSize: '19px', color: '#9a8a72' });
    this.seleccion = 1;
    this.botones([
      { texto: 'SÍ, EMPEZAR DE NUEVO', accion: () => this.mostrarEleccion() },
      { texto: 'VOLVER', accion: () => this.mostrarMenu() }
    ], 420);
    this.ayuda('↑ ↓  para elegir  ·  E  para aceptar');
  }

  continuar() {
    if (this.empezado || !this.hayPartida) return;
    this.empezado = true;
    Sonido.play('confirmar');
    const datos = this.partida.datos || {};
    this.registry.reset();
    Object.keys(datos).forEach(k => this.registry.set(k, datos[k]));
    this.irA(this.partida.escena);
  }

  // ---------- Elección de Alex ----------
  mostrarEleccion() {
    this.limpiar();
    this.fase = 'eleccion';
    this.opciones = ['chico', 'chica'];
    this.seleccion = 0;

    this.texto(640, 150, 'Elige a Alex', { fontFamily: 'Georgia, "Times New Roman", serif', fontSize: '36px', color: '#f4ecde' });

    this.tarjetas = this.opciones.map((op, i) => {
      const x = 500 + i * 280;
      const marco = this.add.rectangle(x, 360, 220, 240, 0x0d0d0d)
        .setStrokeStyle(1, 0x3a3a3a).setInteractive({ useHandCursor: true });
      const spr = this.add.sprite(x, 350, 'alex_' + op, fotogramaQuieto('abajo'));
      const t = this.add.text(x, 460, 'Alex ' + op, { fontFamily: FUENTE, fontSize: '24px', color: '#e5e7eb' }).setOrigin(0.5);
      marco.on('pointerover', () => { this.seleccion = i; this.pintarEleccion(); });
      marco.on('pointerdown', () => { this.seleccion = i; this.empezar(); });
      this.grupo.push(marco, spr, t);
      return marco;
    });

    const volver = this.texto(640, 580, '‹ Volver', { fontSize: '20px', color: '#9a8a72' }).setInteractive({ useHandCursor: true });
    volver.on('pointerdown', () => this.mostrarMenu());
    this.ayuda('← →  para elegir  ·  E  para empezar  ·  Esc  para volver');
    this.pintarEleccion();
  }

  pintarEleccion() {
    this.tarjetas.forEach((t, i) => t.setStrokeStyle(i === this.seleccion ? 2 : 1,
      i === this.seleccion ? 0xe8be78 : 0x3a3a3a));
  }

  empezar() {
    if (this.empezado) return;
    this.empezado = true;
    Sonido.play('confirmar');
    this.registry.reset();
    this.registry.set('genero', this.opciones[this.seleccion]);
    this.registry.set('tapadera', 80);
    this.irA('piso');
  }

  irA(escena) {
    this.cameras.main.fadeOut(500);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start(escena));
  }

  update() {
    const J = Phaser.Input.Keyboard.JustDown;
    const confirmar = J(this.teclaE) || J(this.teclaIntro);
    if (this.fase === 'menu' || this.fase === 'confirmar') {
      if (J(this.teclas.up)) this.moverMenu(-1);
      if (J(this.teclas.down)) this.moverMenu(1);
      if (confirmar) this.opcionesMenu[this.seleccion].accion();
      if (this.fase === 'confirmar' && J(this.teclaEsc)) this.mostrarMenu();
    } else if (this.fase === 'eleccion') {
      if (J(this.teclas.left)) { this.seleccion = 0; this.pintarEleccion(); Sonido.play('mover'); }
      if (J(this.teclas.right)) { this.seleccion = 1; this.pintarEleccion(); Sonido.play('mover'); }
      if (confirmar) this.empezar();
      if (J(this.teclaEsc)) this.mostrarMenu();
    }
  }
}
