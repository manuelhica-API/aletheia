// Piezas comunes a todas las escenas en las que Alex camina

// Cada fila de una hoja de personaje: [paso 1, paso 2, de pie]
const DIRECCIONES = ['abajo', 'izquierda', 'derecha', 'arriba'];
const POR_FILA = 3;
const fotogramaQuieto = dir => DIRECCIONES.indexOf(dir) * POR_FILA + 2;

class EscenaJugable extends Phaser.Scene {

  // ---------- Carga ----------
  cargarPersonaje(clave, archivo) {
    if (!this.textures.exists(clave)) {
      this.load.spritesheet(clave, 'assets/' + archivo, { frameWidth: 150, frameHeight: 150 });
    }
  }

  // Carga las dos versiones de Alex (chico y chica)
  cargarAlex() {
    this.cargarPersonaje('alex_chico', 'alex_chico.png');
    this.cargarPersonaje('alex_chica', 'alex_chica.png');
  }

  // Sprite de Alex elegido en la pantalla de inicio
  claveAlex() {
    return this.registry.get('genero') === 'chica' ? 'alex_chica' : 'alex_chico';
  }

  // Texto en masculino o femenino según el Alex elegido: this.g('el nuevo', 'la nueva')
  g(masculino, femenino) {
    return this.registry.get('genero') === 'chica' ? femenino : masculino;
  }

  // ---------- Montaje de la escena ----------
  prepararEscena(fondo, ancho, alto) {
    this.capasDelante = [];
    this.add.image(0, 0, fondo).setOrigin(0);
    this.claveFondo = fondo;
    this.muebles = {};
    this.muebleAbierto = null;
    this.distanciaPasos = 0;

    this.zonas = [];      // rectángulos donde se puede pisar
    this.bloqueos = [];   // muebles y personas que no se pueden atravesar
    this.puntos = [];     // cosas con las que interactuar (E)
    this.hablando = false;
    this.bloqueado = false;

    ['alex_chico', 'alex_chica'].forEach(clave => {
      if (!this.textures.exists(clave) || this.anims.exists('andar-' + clave + '-abajo')) return;
      DIRECCIONES.forEach((d, i) => {
        this.anims.create({
          key: 'andar-' + clave + '-' + d,
          frames: this.anims.generateFrameNumbers(clave, { start: i * POR_FILA, end: i * POR_FILA + 1 }),
          frameRate: 6,
          repeat: -1
        });
      });
    });

    this.cameras.main.setBounds(0, 0, ancho, alto);
    this.cameras.main.setRoundPixels(true);
    this.cameras.main.fadeIn(400);

    this.teclas = this.input.keyboard.createCursorKeys();
    this.teclaE = this.input.keyboard.addKey('E');
    this.teclaD = this.input.keyboard.addKey('D');

    // Aviso que aparece sobre Alex cuando puede interactuar
    this.aviso = this.add.text(0, 0, '', {
      fontFamily: FUENTE, fontSize: '24px', color: '#fbbf24',
      backgroundColor: '#111827cc', padding: { x: 10, y: 4 }
    }).setOrigin(0.5, 1).setDepth(2000).setVisible(false);

    // Cuadro de diálogo
    this.caja = this.add.rectangle(640, 610, 1200, 170, 0x111827, 0.94)
      .setStrokeStyle(2, 0x9ca3af).setScrollFactor(0).setDepth(3000).setVisible(false);
    this.textoDialogo = this.add.text(80, 550, '', {
      fontFamily: FUENTE, fontSize: '30px', color: '#f3f4f6', wordWrap: { width: 1120 }
    }).setScrollFactor(0).setDepth(3001).setVisible(false);
    this.pista = this.add.text(1200, 670, 'E ▸', {
      fontFamily: FUENTE, fontSize: '22px', color: '#9ca3af'
    }).setOrigin(1, 0.5).setScrollFactor(0).setDepth(3001).setVisible(false);

    // Panel de elecciones (respuestas del jugador)
    this.eligiendo = false;
    this.cajaEleccion = this.add.rectangle(640, 560, 1200, 290, 0x111827, 0.96)
      .setStrokeStyle(2, 0xfbbf24).setScrollFactor(0).setDepth(3000).setVisible(false);
    this.textoPreguntaEleccion = this.add.text(80, 435, '', {
      fontFamily: FUENTE, fontSize: '26px', color: '#9ca3af', wordWrap: { width: 1120 }
    }).setScrollFactor(0).setDepth(3001).setVisible(false);
    this.textosEleccion = [];
    for (let i = 0; i < 4; i++) {
      const t = this.add.text(100, 495 + i * 52, '', {
        fontFamily: FUENTE, fontSize: '28px', color: '#d1d5db'
      }).setScrollFactor(0).setDepth(3001).setVisible(false).setInteractive({ useHandCursor: true });
      t.on('pointerover', () => { if (this.eligiendo) { this.seleccion = i; this.pintarEleccion(); } });
      t.on('pointerdown', () => { if (this.eligiendo) { this.seleccion = i; this.confirmarEleccion(); } });
      this.textosEleccion.push(t);
    }

    // Objetivo actual, arriba a la izquierda
    this.objetivo = this.add.text(30, 24, '', {
      fontFamily: FUENTE, fontSize: '22px', color: '#e5e7eb',
      backgroundColor: '#111827cc', padding: { x: 14, y: 8 }
    }).setScrollFactor(0).setDepth(3000).setVisible(false);

    // Tamaño de letra elegido en Ajustes
    if (this.registry.get('letraGrande')) this.textoDialogo.setFontSize(34);
    Tactil.ajustarDialogo(this);

    // Botón del móvil (arriba a la derecha) y tecla Esc
    this.crearBotonMovil();
    this.teclaEsc = this.input.keyboard.addKey('ESC');
    this.teclaM = this.input.keyboard.addKey('M');
    this.events.off('resume');
    this.events.on('resume', () => { this.input.keyboard.resetKeys(); this.actualizarGloboMovil(false); });

    // Guardado automático al entrar en la escena
    Estado.guardar(this.registry, this.scene.key);

    // Sonido: ambiente del lugar y puerta que se cierra detrás al llegar
    Sonido.ambienteDeEscena(this.scene.key);
    this.time.delayedCall(250, () => Mecanismos.alLlegar(this));

    // Lecciones de Apuntes que la historia acaba de abrir
    Estudio.avisarNuevas(this.registry);

    // Notas falladas que ya toca repasar
    Notas.alEntrarEnEscena(this.registry);

    // Avisos pendientes (notas nuevas, objetos, atributos...)
    this.avisosEnPantalla = 0;
    this.time.delayedCall(600, () => this.mostrarAvisos());
  }

  // ---------- Móvil ----------
  crearBotonMovil() {
    const x = 1222, y = 18;
    const g = this.add.graphics().setScrollFactor(0).setDepth(3000);
    g.fillStyle(0x111827, 0.92).fillRoundedRect(x, y, 42, 66, 9);
    g.lineStyle(2, 0x9ca3af).strokeRoundedRect(x, y, 42, 66, 9);
    g.fillStyle(0x334155).fillRoundedRect(x + 6, y + 9, 30, 44, 3);
    g.fillStyle(0x9ca3af).fillCircle(x + 21, y + 59, 2.5);
    this.add.text(x + 21, y + 84, 'Esc', { fontFamily: FUENTE, fontSize: '15px', color: '#e5e7eb' })
      .setOrigin(0.5).setScrollFactor(0).setDepth(3000);
    this.add.zone(x - 6, y - 4, 54, 100).setOrigin(0).setScrollFactor(0).setDepth(3000)
      .setInteractive({ useHandCursor: true }).on('pointerdown', () => this.abrirMovil());
    this.botonMovil = g;

    // Globo rojo con las cosas sin mirar
    this.globoMovil = this.add.container(x + 40, y + 2).setScrollFactor(0).setDepth(3001);
    this.globoMovilFondo = this.add.circle(0, 0, 13, 0xd93a3a).setStrokeStyle(2, 0x111827);
    this.globoMovilTexto = this.add.text(0, 0, '', { fontFamily: FUENTE, fontSize: '15px', fontStyle: 'bold', color: '#ffffff' }).setOrigin(0.5);
    this.globoMovil.add([this.globoMovilFondo, this.globoMovilTexto]);
    this.sinLeerMostrados = Estado.totalSinLeer(this.registry);
    this.actualizarGloboMovil(false);
  }

  // Actualiza el globo del móvil; si hay algo nuevo, el móvil vibra
  actualizarGloboMovil(avisarCambio = true) {
    if (!this.globoMovil) return;
    const n = Estado.totalSinLeer(this.registry);
    this.globoMovil.setVisible(n > 0);
    this.globoMovilTexto.setText(n > 9 ? '9+' : String(n));
    if (avisarCambio && n > this.sinLeerMostrados) {
      this.tweens.killTweensOf(this.globoMovil);
      this.globoMovil.setScale(0.4);
      this.tweens.add({ targets: this.globoMovil, scale: 1, duration: 320, ease: 'Back.easeOut' });
      this.tweens.add({ targets: this.botonMovil, x: { from: -3, to: 3 }, duration: 45, yoyo: true, repeat: 5,
        onComplete: () => this.botonMovil.setX(0) });
    }
    this.sinLeerMostrados = n;
  }

  abrirMovil() {
    if (this.bloqueado || this.hablando || this.eligiendo) return;
    (this.avisosVisibles || []).forEach(t => t.destroy());
    this.avisosVisibles = [];
    this.avisosEnPantalla = 0;
    this.pararAlex();
    this.aviso.setVisible(false);
    Sonido.play('movil_abrir');
    this.scene.launch('movil', { desde: this.scene.key });
    this.scene.pause();
  }

  // ---------- Avisos emergentes ----------
  avisar(texto) {
    Estado.avisar(this.registry, texto);
    this.mostrarAvisos();
  }

  mostrarAvisos() {
    const pendientes = Estado.lista(this.registry, 'avisos');
    if (this.sys.isActive()) this.actualizarGloboMovil();
    if (!pendientes.length || !this.sys.isActive()) return;
    this.registry.set('avisos', []);
    const primero = pendientes.find(t => !/^Pulsa/.test(t)) || pendientes[0];
    Sonido.play(/nota|^Texto/i.test(primero) ? 'nota' : /^Mochila/.test(primero) ? 'objeto'
      : /^Tapadera -/.test(primero) ? 'tapadera' : 'aviso');
    pendientes.forEach((texto, i) => {
      const fila = this.avisosEnPantalla++;
      this.time.delayedCall(i * 350, () => {
        const y = 128 + (fila % 6) * 52;
        const t = this.add.text(1260, y, texto, {
          fontFamily: FUENTE, fontSize: '20px', color: '#f3f4f6',
          backgroundColor: '#111827ee', padding: { x: 14, y: 8 }
        }).setOrigin(1, 0).setScrollFactor(0).setDepth(3500).setAlpha(0);
        this.avisosVisibles = (this.avisosVisibles || []).concat(t);
        this.tweens.add({ targets: t, alpha: 1, x: 1250, duration: 250 });
        this.tweens.add({
          targets: t, alpha: 0, delay: 2600, duration: 400,
          onComplete: () => { t.destroy(); this.avisosEnPantalla = Math.max(0, this.avisosEnPantalla - 1); }
        });
      });
    });
  }

  // ---------- Progreso de la partida ----------
  desbloquearNotas(ids) {
    const nuevas = ids.filter(id => CONCEPTOS[id] && Estado.anadirALista(this.registry, 'notas', id));
    if (!nuevas.length) return;
    if (nuevas.length === 1) Estado.avisar(this.registry, 'Nueva nota: ' + CONCEPTOS[nuevas[0]].titulo);
    else Estado.avisar(this.registry, nuevas.length + ' notas nuevas en el móvil');
    if (!this.registry.get('pistaMovil')) {
      this.registry.set('pistaMovil', true);
      Estado.avisar(this.registry, 'Pulsa Esc para abrir el móvil');
    }
    this.mostrarAvisos();
  }

  // Fragmento de un texto de la PAU para la app Textos
  darTexto(id) {
    if (TEXTOS[id] && Estado.anadirALista(this.registry, 'textos', id)) {
      Estado.marcarNuevo(this.registry, 'textos', id);
      this.avisar('Texto nuevo: ' + TEXTOS[id].ref);
    }
  }

  darObjeto(id) {
    if (OBJETOS[id] && Estado.anadirALista(this.registry, 'objetos', id)) {
      Estado.marcarNuevo(this.registry, 'mochila', id);
      this.avisar('Mochila: ' + OBJETOS[id].nombre);
    }
  }

  cambiarTapadera(puntos) {
    Estado.cambiarTapadera(this.registry, puntos);
    this.mostrarAvisos();
  }

  crearAlex(x, y, dir = 'abajo') {
    this.dir = dir;
    this.alex = this.add.sprite(x, y, this.claveAlex(), fotogramaQuieto(dir)).setOrigin(0.5, 0.93).setDepth(y);
    this.cameras.main.startFollow(this.alex, true, 0.12, 0.12);
  }

  // Recorta un trozo del fondo y lo pone por delante de quien pase por detrás (marquesinas, árboles, farolas...)
  // baseY: la línea del suelo del objeto; quien tenga los pies por encima queda tapado
  // Un trozo del fondo que tapa a Alex cuando pasa por detrás.
  // Si lo tapa, se vuelve medio transparente para que Alex no desaparezca.
  capaDelante(x, y, w, h, baseY) {
    // Si hay un recorte limpio del fondo (solo el objeto, sin el suelo de alrededor), se usa ese
    const clave = this.textures.exists(this.claveFondo + '_delante') ? this.claveFondo + '_delante' : this.claveFondo;
    const capa = this.add.image(0, 0, clave).setOrigin(0).setCrop(x, y, w, h).setDepth(baseY);
    capa.zona = new Phaser.Geom.Rectangle(x, y, w, h);
    capa.alfaBase = 1;
    const setAlpha = capa.setAlpha.bind(capa);
    capa.setAlpha = a => { capa.alfaBase = a; return setAlpha(a); };
    (this.capasDelante = this.capasDelante || []).push(capa);
    return capa;
  }

  transparentarCapas() {
    if (!this.capasDelante || !this.alex) return;
    const a = this.alex, ancho = 40, alto = 150;
    const cuerpo = new Phaser.Geom.Rectangle(a.x - ancho / 2, a.y - alto, ancho, alto);
    this.capasDelante.forEach(c => {
      const tapa = a.y < c.depth && Phaser.Geom.Intersects.RectangleToRectangle(cuerpo, c.zona);
      const objetivo = tapa ? Math.min(c.alfaBase, 0.45) : c.alfaBase;
      if (Math.abs(c.alpha - objetivo) > 0.01) Phaser.GameObjects.Image.prototype.setAlpha.call(c, c.alpha + (objetivo - c.alpha) * 0.25);
    });
  }

  anadirNPC(clave, x, y, dir = 'abajo') {
    const npc = this.add.sprite(x, y, clave, fotogramaQuieto(dir)).setOrigin(0.5, 0.93).setDepth(y);
    npc.clave = clave;
    this.bloqueos.push(new Phaser.Geom.Rectangle(x - 35, y - 30, 70, 40));
    return npc;
  }

  anadirPunto(x, y, radio, texto, accion) {
    this.puntos.push({ x, y, radio, texto, accion });
  }

  // Tablón de anuncios del pasillo: un papel nuevo grapado que brilla hasta que se lee
  ponerTablon(claveLeido, color, accion) {
    const leido = () => !!this.registry.get(claveLeido);
    const papel = this.add.rectangle(1062, 300, 30, 40, color).setStrokeStyle(1, 0x6b5d50).setDepth(2).setAngle(4);
    const lineas = this.add.graphics().setDepth(3).setAngle(4).setPosition(1062, 300);
    lineas.fillStyle(0x8b8f99, 0.8);
    [-11, -5, 1, 7, 13].forEach((y, i) => lineas.fillRect(-10, y, i === 0 ? 14 : 20, 2));
    this.add.rectangle(1062, 283, 5, 3, 0x9ca3af).setDepth(3);   // la grapa
    const brillo = this.add.rectangle(1062, 300, 38, 48, 0xfff3c4, 0.5).setDepth(1).setAngle(4).setBlendMode(Phaser.BlendModes.ADD);
    if (leido()) brillo.setVisible(false);
    else this.tweens.add({ targets: brillo, alpha: 0.1, duration: 900, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    this.anadirPunto(1007, 530, 95, 'mirar el tablón', () => {
      Sonido.play('papel');
      this.registry.set(claveLeido, true);
      brillo.setVisible(false);
      accion();
    });
  }

  // Abre un mueble (taquilla, cajón, armario...) que se cierra solo al terminar la conversación
  abrirMueble(id) {
    if (this.muebles[id] && this.muebles[id].abierto) return;
    Mecanismos.abrir(this, id);
    this.muebleAbierto = id;
    this.tiempoMuebleLibre = 0;
  }

  vigilarMueble(delta) {
    if (!this.muebleAbierto) return;
    if (this.hablando || this.eligiendo || this.bloqueado) { this.tiempoMuebleLibre = 0; return; }
    this.tiempoMuebleLibre += delta;
    if (this.tiempoMuebleLibre > 450) {
      Mecanismos.cerrar(this, this.muebleAbierto);
      this.muebleAbierto = null;
    }
  }

  // Tecla D: muestra zonas (verde), bloqueos (rojo) y puntos (amarillo)
  dibujarAyuda() {
    this.debug = this.add.graphics().setDepth(1999).setVisible(false);
    this.debug.lineStyle(4, 0x22c55e);
    this.zonas.forEach(z => this.debug.strokeRectShape(z));
    this.debug.lineStyle(4, 0xef4444);
    this.bloqueos.forEach(b => this.debug.strokeRectShape(b));
    this.debug.lineStyle(4, 0xfbbf24);
    this.puntos.forEach(p => this.debug.strokeCircle(p.x, p.y, p.radio));
  }

  // ---------- Movimiento ----------
  puedePisar(x, y) {
    const m = 22; // medio ancho de los pies
    const dentro = px => this.zonas.some(z => z.contains(px, y));
    const choca = px => this.bloqueos.some(b => b.contains(px, y));
    return dentro(x - m) && dentro(x + m) && !choca(x - m) && !choca(x) && !choca(x + m);
  }

  pararAlex() {
    this.alex.anims.stop();
    this.alex.setFrame(fotogramaQuieto(this.dir));
  }

  mirarHacia(quien, objetivo) {
    const dx = objetivo.x - quien.x;
    const dy = objetivo.y - quien.y;
    let dir;
    if (Math.abs(dx) > Math.abs(dy)) dir = dx < 0 ? 'izquierda' : 'derecha';
    else dir = dy < 0 ? 'arriba' : 'abajo';
    quien.setFrame(fotogramaQuieto(dir));
    return dir;
  }

  // ---------- Diálogos ----------
  decir(lineas, alFinal = null) {
    this.hablando = true;
    this.lineas = lineas;
    this.linea = 0;
    this.alFinal = alFinal;
    this.pararAlex();
    this.aviso.setVisible(false);
    [this.caja, this.textoDialogo, this.pista].forEach(o => o.setVisible(true));
    this.textoDialogo.setText(lineas[0]);
    Sonido.sonidoDeTexto(lineas[0]);
  }

  hablarCon(npc, lineas, alFinal = null) {
    if (CONTACTOS[npc.clave] && Estado.anadirALista(this.registry, 'contactos', npc.clave)) {
      Estado.marcarNuevo(this.registry, 'contactos', npc.clave);
      Estado.avisar(this.registry, 'Contacto nuevo: ' + CONTACTOS[npc.clave].nombre);
      this.mostrarAvisos();
    }
    this.mirarHacia(npc, this.alex);
    this.dir = this.mirarHacia(this.alex, npc);
    this.decir(lineas, alFinal);
  }

  siguienteLinea() {
    Sonido.play('texto');
    this.linea++;
    if (this.linea >= this.lineas.length) {
      this.hablando = false;
      [this.caja, this.textoDialogo, this.pista].forEach(o => o.setVisible(false));
      const f = this.alFinal;
      this.alFinal = null;
      if (f) f();
      return;
    }
    this.textoDialogo.setText(this.lineas[this.linea]);
    Sonido.sonidoDeTexto(this.lineas[this.linea]);
  }

  // ---------- Elecciones ----------
  // opciones: [{ texto: '...', accion: () => {...} }, ...]  (máximo 4)
  elegir(pregunta, opciones) {
    this.eligiendo = true;
    this.opcionesEleccion = opciones;
    this.seleccion = 0;
    this.pararAlex();
    this.aviso.setVisible(false);
    this.cajaEleccion.setVisible(true);
    this.textoPreguntaEleccion.setText(pregunta).setVisible(true);
    this.textosEleccion.forEach((t, i) => t.setVisible(i < opciones.length));
    this.pintarEleccion();
  }

  pintarEleccion() {
    this.opcionesEleccion.forEach((op, i) => {
      const activa = i === this.seleccion;
      this.textosEleccion[i].setText((activa ? '▸  ' : '    ') + op.texto)
        .setColor(activa ? '#fbbf24' : '#d1d5db');
    });
  }

  confirmarEleccion() {
    Sonido.play('confirmar');
    this.eligiendo = false;
    this.cajaEleccion.setVisible(false);
    this.textoPreguntaEleccion.setVisible(false);
    this.textosEleccion.forEach(t => t.setVisible(false));
    this.opcionesEleccion[this.seleccion].accion();
  }

  // Relación con un personaje: suma o resta puntos (se guarda para todo el juego)
  cambiarRelacion(nombre, puntos) {
    const k = 'rel' + nombre;
    this.registry.set(k, (this.registry.get(k) || 0) + puntos);
  }

  ponerObjetivo(texto) {
    const anterior = this.registry.get('objetivo');
    if (anterior && anterior !== texto) Estado.anadirALista(this.registry, 'objetivosHechos', anterior);
    this.registry.set('objetivo', texto);
    this.objetivo.setText('Objetivo: ' + texto).setVisible(true);
  }

  // Cambia de escena con un fundido a negro
  irA(escena, datos = {}) {
    this.bloqueado = true;
    this.pararAlex();
    this.aviso.setVisible(false);
    Mecanismos.alSalir(this, escena, () => {
      this.cameras.main.fadeOut(400);
      this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start(escena, datos));
    });
  }

  // ---------- Bucle de juego ----------
  update(time, delta) {
    if (this.debug && Phaser.Input.Keyboard.JustDown(this.teclaD)) {
      this.debug.setVisible(!this.debug.visible);
    }
    this.vigilarMueble(delta);
    if (this.bloqueado) return;

    if (!this.hablando && !this.eligiendo &&
        (Phaser.Input.Keyboard.JustDown(this.teclaEsc) || Phaser.Input.Keyboard.JustDown(this.teclaM))) {
      this.abrirMovil();
      return;
    }

    if (this.eligiendo) {
      const n = this.opcionesEleccion.length;
      if (Phaser.Input.Keyboard.JustDown(this.teclas.up)) { this.seleccion = (this.seleccion + n - 1) % n; this.pintarEleccion(); Sonido.play('mover'); }
      if (Phaser.Input.Keyboard.JustDown(this.teclas.down)) { this.seleccion = (this.seleccion + 1) % n; this.pintarEleccion(); Sonido.play('mover'); }
      if (Phaser.Input.Keyboard.JustDown(this.teclaE)) this.confirmarEleccion();
      return;
    }

    if (this.hablando) {
      if (Phaser.Input.Keyboard.JustDown(this.teclaE)) this.siguienteLinea();
      return;
    }

    const t = this.teclas;
    let dx = 0, dy = 0;
    if (t.left.isDown) dx = -1; else if (t.right.isDown) dx = 1;
    if (t.up.isDown) dy = -1; else if (t.down.isDown) dy = 1;

    const v = 280 * delta / 1000 * (dx && dy ? 0.707 : 1);
    const nx = this.alex.x + dx * v;
    const ny = this.alex.y + dy * v;
    const antes = this.alex.x + this.alex.y;
    if (this.puedePisar(nx, this.alex.y)) this.alex.x = nx;
    if (this.puedePisar(this.alex.x, ny)) this.alex.y = ny;

    // Pasos: uno cada cierta distancia recorrida
    if (this.alex.x + this.alex.y !== antes) {
      this.distanciaPasos += v;
      if (this.distanciaPasos > 92) {
        this.distanciaPasos = 0;
        Sonido.play(this.claveFondo === 'piso' ? 'paso_madera' : 'paso', { vol: 0.8 });
      }
    }

    if (dx || dy) {
      if (dx) this.dir = dx < 0 ? 'izquierda' : 'derecha';
      else this.dir = dy < 0 ? 'arriba' : 'abajo';
      this.alex.anims.play('andar-' + this.claveAlex() + '-' + this.dir, true);
    } else {
      this.pararAlex();
    }

    // Quien está más abajo se dibuja delante
    this.alex.setDepth(this.alex.y);
    this.transparentarCapas();

    // Punto de interacción más cercano
    let cerca = null, mejor = Infinity;
    this.puntos.forEach(p => {
      const d = Phaser.Math.Distance.Between(this.alex.x, this.alex.y, p.x, p.y);
      if (d < p.radio && d < mejor) { cerca = p; mejor = d; }
    });

    if (cerca) {
      this.aviso.setText(Tactil.prefijo() + cerca.texto).setPosition(this.alex.x, this.alex.y - 150).setVisible(true);
      if (Phaser.Input.Keyboard.JustDown(this.teclaE)) cerca.accion();
    } else {
      this.aviso.setVisible(false);
    }
  }
}

// Pantalla de título entre escenas
class RotuloScene extends Phaser.Scene {
  constructor() { super('rotulo'); }

  create(datos) {
    this.cameras.main.fadeIn(500);
    if (/^Escena|^Capítulo|^Fin/.test(datos.titulo || '')) { Sonido.ambiente(null); Sonido.play('titulo'); }
    this.add.text(640, 330, datos.titulo || '', {
      fontFamily: FUENTE, fontSize: '40px', color: '#f3f4f6'
    }).setOrigin(0.5);
    this.add.text(640, 395, datos.subtitulo || '', {
      fontFamily: FUENTE, fontSize: '24px', color: '#9ca3af'
    }).setOrigin(0.5);

    // Si hay escena siguiente, se continúa con E
    this.despues = datos.despues || null;
    this.siguiente = datos.siguiente || (this.despues && this.despues.escena) || null;
    this.saliendo = false;
    this.teclaE = this.input.keyboard.addKey('E');
    if (this.siguiente) {
      this.add.text(640, 620, 'Pulsa E para continuar', {
        fontFamily: FUENTE, fontSize: '20px', color: '#6b7280'
      }).setOrigin(0.5);
    }
  }

  update() {
    if (this.siguiente && !this.saliendo && Phaser.Input.Keyboard.JustDown(this.teclaE)) {
      this.saliendo = true;
      this.cameras.main.fadeOut(500);
      this.cameras.main.once('camerafadeoutcomplete', () => this.despues
        ? this.scene.start(this.despues.escena, this.despues.datos || {})
        : this.scene.start(this.siguiente));
    }
  }
}
