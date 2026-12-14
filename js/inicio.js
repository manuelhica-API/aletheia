// Pantalla de inicio: título, Continuar / Nueva partida y elección de Alex (chico o chica)

class InicioScene extends Phaser.Scene {
  constructor() { super('inicio'); }

  preload() {
    this.load.spritesheet('alex_chico', 'assets/alex_chico.png', { frameWidth: 150, frameHeight: 150 });
    this.load.spritesheet('alex_chica', 'assets/alex_chica.png', { frameWidth: 150, frameHeight: 150 });
  }

  create() {
    this.cameras.main.fadeIn(600);
    this.teclas = this.input.keyboard.createCursorKeys();
    this.teclaE = this.input.keyboard.addKey('E');
    this.teclaIntro = this.input.keyboard.addKey('ENTER');
    this.empezado = false;

    this.add.text(640, 62, 'ἀλήθεια', {
      fontFamily: 'Georgia, "Times New Roman", serif', fontStyle: 'italic', fontSize: '26px', color: '#e8be78'
    }).setOrigin(0.5);
    this.add.text(640, 118, 'ALETHEIA', {
      fontFamily: 'Georgia, "Times New Roman", serif', fontSize: '64px', color: '#f4ecde'
    }).setOrigin(0.5).setLetterSpacing(14);
    this.add.text(640, 178, 'UN JUEGO DE FILOSOFÍA', {
      fontFamily: FUENTE, fontSize: '18px', color: '#9ca3af'
    }).setOrigin(0.5).setLetterSpacing(5);

    this.partida = Estado.cargar();
    if (this.partida && this.partida.escena) this.mostrarMenu();
    else this.mostrarEleccion();
  }

  // ---------- Menú: Continuar / Nueva partida ----------
  mostrarMenu() {
    this.fase = 'menu';
    this.grupo = [];
    this.seleccion = 0;
    const fecha = new Date(this.partida.fecha || Date.now());
    const cuando = fecha.toLocaleDateString('es-ES') + ', ' +
      fecha.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });

    this.opcionesMenu = [
      { texto: 'Continuar', sub: 'Partida guardada el ' + cuando, accion: () => this.continuar() },
      { texto: 'Nueva partida', sub: 'Empieza desde el principio', accion: () => this.limpiar(() => this.mostrarEleccion()) }
    ];
    this.botonesMenu = this.opcionesMenu.map((op, i) => {
      const y = 330 + i * 110;
      const marco = this.add.rectangle(640, y, 520, 90, 0x1f2937).setStrokeStyle(2, 0x4b5563)
        .setInteractive({ useHandCursor: true });
      const t = this.add.text(640, y - 14, op.texto, { fontFamily: FUENTE, fontSize: '28px', color: '#f3f4f6' }).setOrigin(0.5);
      const st = this.add.text(640, y + 20, op.sub, { fontFamily: FUENTE, fontSize: '17px', color: '#9ca3af' }).setOrigin(0.5);
      marco.on('pointerover', () => { this.seleccion = i; this.pintarMenu(); });
      marco.on('pointerdown', () => op.accion());
      this.grupo.push(marco, t, st);
      return marco;
    });
    this.ayuda = this.add.text(640, 620, '↑ ↓  para elegir  ·  E  para aceptar', {
      fontFamily: FUENTE, fontSize: '22px', color: '#9ca3af'
    }).setOrigin(0.5);
    this.grupo.push(this.ayuda);
    this.pintarMenu();
  }

  pintarMenu() {
    this.botonesMenu.forEach((b, i) => b.setStrokeStyle(i === this.seleccion ? 3 : 2,
      i === this.seleccion ? 0xfbbf24 : 0x4b5563));
  }

  limpiar(despues) {
    this.grupo.forEach(o => o.destroy());
    despues();
  }

  continuar() {
    if (this.empezado) return;
    this.empezado = true;
    const datos = this.partida.datos || {};
    this.registry.reset();
    Object.keys(datos).forEach(k => this.registry.set(k, datos[k]));
    this.irA(this.partida.escena);
  }

  // ---------- Elección de Alex ----------
  mostrarEleccion() {
    this.fase = 'eleccion';
    this.opciones = ['chico', 'chica'];
    this.seleccion = 0;

    this.add.text(640, 260, 'Elige a Alex', {
      fontFamily: FUENTE, fontSize: '26px', color: '#e5e7eb'
    }).setOrigin(0.5);

    this.tarjetas = this.opciones.map((op, i) => {
      const x = 500 + i * 280;
      const marco = this.add.rectangle(x, 420, 220, 240, 0x1f2937)
        .setStrokeStyle(2, 0x4b5563).setInteractive({ useHandCursor: true });
      this.add.sprite(x, 410, 'alex_' + op, fotogramaQuieto('abajo'));
      this.add.text(x, 520, 'Alex ' + op, {
        fontFamily: FUENTE, fontSize: '24px', color: '#e5e7eb'
      }).setOrigin(0.5);
      marco.on('pointerover', () => { this.seleccion = i; this.pintarEleccion(); });
      marco.on('pointerdown', () => { this.seleccion = i; this.empezar(); });
      return marco;
    });

    this.add.text(640, 620, '← →  para elegir  ·  E  para empezar', {
      fontFamily: FUENTE, fontSize: '22px', color: '#9ca3af'
    }).setOrigin(0.5);
    this.pintarEleccion();
  }

  pintarEleccion() {
    this.tarjetas.forEach((t, i) => t.setStrokeStyle(i === this.seleccion ? 3 : 2,
      i === this.seleccion ? 0xfbbf24 : 0x4b5563));
  }

  empezar() {
    if (this.empezado) return;
    this.empezado = true;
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
    const confirmar = Phaser.Input.Keyboard.JustDown(this.teclaE) || Phaser.Input.Keyboard.JustDown(this.teclaIntro);
    if (this.fase === 'menu') {
      if (Phaser.Input.Keyboard.JustDown(this.teclas.up)) { this.seleccion = 0; this.pintarMenu(); }
      if (Phaser.Input.Keyboard.JustDown(this.teclas.down)) { this.seleccion = 1; this.pintarMenu(); }
      if (confirmar) this.opcionesMenu[this.seleccion].accion();
    } else {
      if (Phaser.Input.Keyboard.JustDown(this.teclas.left)) { this.seleccion = 0; this.pintarEleccion(); }
      if (Phaser.Input.Keyboard.JustDown(this.teclas.right)) { this.seleccion = 1; this.pintarEleccion(); }
      if (confirmar) this.empezar();
    }
  }
}
