// El móvil de Alex: un smartphone de finales de los 2000 (iconos con brillo, libreta amarilla...)
// Apps: Notas, Apuntes, Textos, Objetivos, Mochila, Contactos, Expediente, Ajustes

const TEL = {
  bx: 455, by: 10, bw: 370, bh: 700,            // carcasa
  sx: 477, sy: 80, sw: 326, sh: 524,            // pantalla
  botonY: 660
};
TEL.cy = TEL.sy + 66;              // inicio del contenido bajo la barra de navegación
TEL.ch = TEL.sh - 66;              // alto del contenido

const APPS = [
  { id: 'notas', nombre: 'Notas', simbolo: '✎', c1: '#ffd36b', c2: '#e0a32a' },
  { id: 'apuntes', nombre: 'Apuntes', simbolo: '¶', c1: '#f3b3c2', c2: '#b9566f' },
  { id: 'textos', nombre: 'Textos', simbolo: '❝', c1: '#efe0bd', c2: '#a3834c' },
  { id: 'objetivos', nombre: 'Objetivos', simbolo: '◎', c1: '#6fc3b8', c2: '#2f7d74' },
  { id: 'mochila', nombre: 'Mochila', simbolo: '▣', c1: '#c79b6f', c2: '#7d5532' },
  { id: 'contactos', nombre: 'Contactos', simbolo: '☺', c1: '#8fb0e0', c2: '#3e62a3' },
  { id: 'expediente', nombre: 'Expediente', simbolo: '▤', c1: '#a6cf7e', c2: '#4f7f2f' },
  { id: 'ajustes', nombre: 'Ajustes', simbolo: '⚙', c1: '#c3c8cf', c2: '#6b717a' }
];

// Hora que marca el móvil en cada lugar
const HORAS_MOVIL = { piso: '7:50', vestibulo: '9:28', sala: '9:45', documentos: '11:15', noche: '23:40', pasillo: '8:05', aula: '8:10', caverna: '8:25', patio: '9:05', azotea: '9:20', recreo: '11:00', departamento: '11:05', salida: '14:30', informe: '22:10', carro: '22:12', correo: '22:14' };

const FUENTE_MOVIL = '"Helvetica Neue", Helvetica, Arial, sans-serif';

// ---------- Texturas dibujadas con degradados (se crean una sola vez) ----------
function rectRedondo(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function texturaCanvas(escena, clave, w, h, dibujar) {
  if (escena.textures.exists(clave)) return;
  const t = escena.textures.createCanvas(clave, w, h);
  dibujar(t.getContext(), w, h);
  t.refresh();
}

function crearTexturasMovil(escena) {
  // Carcasa negra brillante con borde plateado y botón redondo
  texturaCanvas(escena, 'tel_cuerpo', TEL.bw + 16, TEL.bh + 16, (c, w, h) => {
    rectRedondo(c, 2, 2, w - 4, h - 4, 60); c.fillStyle = '#5a5f66'; c.fill();
    rectRedondo(c, 4, 4, w - 8, h - 8, 58); c.fillStyle = '#a3a9b1'; c.fill();
    rectRedondo(c, 8, 8, w - 16, h - 16, 54);
    const g = c.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, '#0b0b0d'); g.addColorStop(0.5, '#1f2126'); g.addColorStop(1, '#0b0b0d');
    c.fillStyle = g; c.fill();
    const brillo = c.createLinearGradient(0, 0, w * 0.7, h * 0.5);
    brillo.addColorStop(0, 'rgba(255,255,255,0.14)'); brillo.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = brillo; c.fill();
    rectRedondo(c, w / 2 - 30, 34, 60, 7, 3.5); c.fillStyle = '#2b2e34'; c.fill();
    const by = TEL.botonY - TEL.by + 8;
    const gb = c.createRadialGradient(w / 2, by - 8, 4, w / 2, by, 30);
    gb.addColorStop(0, '#2c2f35'); gb.addColorStop(1, '#0d0e10');
    c.beginPath(); c.arc(w / 2, by, 29, 0, Math.PI * 2); c.fillStyle = gb; c.fill();
    c.lineWidth = 2; c.strokeStyle = '#2e3137'; c.stroke();
    c.beginPath(); c.arc(w / 2, by, 6, 0, Math.PI * 2); c.fillStyle = '#3a3e45'; c.fill();
  });

  // Fondo de pantalla de inicio
  texturaCanvas(escena, 'tel_fondo', TEL.sw, TEL.sh - 22, (c, w, h) => {
    const g = c.createRadialGradient(w * 0.3, h * 0.2, 10, w * 0.3, h * 0.2, h * 0.9);
    g.addColorStop(0, '#46678a'); g.addColorStop(1, '#121d2a');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
  });

  // Barra de estado
  texturaCanvas(escena, 'tel_estado', TEL.sw, 22, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#3a3a3a'); g.addColorStop(1, '#000');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
  });

  // Base de la pantalla de inicio (donde va el objetivo)
  texturaCanvas(escena, 'tel_dock', TEL.sw, 100, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, 'rgba(255,255,255,0.30)'); g.addColorStop(0.45, 'rgba(255,255,255,0.08)'); g.addColorStop(1, 'rgba(0,0,0,0.45)');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(255,255,255,0.4)'; c.fillRect(0, 0, w, 1);
  });

  // Barra de navegación azul metalizada
  texturaCanvas(escena, 'tel_nav', TEL.sw, 44, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#b0bccd'); g.addColorStop(0.5, '#8999b0'); g.addColorStop(0.51, '#7d8ea6'); g.addColorStop(1, '#6d7f99');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = '#2d3a4d'; c.fillRect(0, h - 1, w, 1);
  });

  // Botón "atrás" con punta
  texturaCanvas(escena, 'tel_atras', 96, 30, (c, w, h) => {
    c.beginPath();
    c.moveTo(12, 1); c.lineTo(w - 6, 1); c.arcTo(w - 1, 1, w - 1, 6, 5); c.lineTo(w - 1, h - 6);
    c.arcTo(w - 1, h - 1, w - 6, h - 1, 5); c.lineTo(12, h - 1); c.lineTo(1, h / 2); c.closePath();
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#8fa0b8'); g.addColorStop(1, '#5f7392');
    c.fillStyle = g; c.fill(); c.strokeStyle = '#3d4d66'; c.lineWidth = 1; c.stroke();
  });

  // Libreta amarilla rayada
  texturaCanvas(escena, 'tel_papel', TEL.sw, TEL.ch, (c, w, h) => {
    c.fillStyle = '#fbf0a9'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#d2c272';
    for (let y = 34; y < h; y += 28) c.fillRect(0, y, w, 1);
    c.fillStyle = '#d9a4a4'; c.fillRect(24, 0, 2, h);
  });

  // Hoja de apuntes: blanca con margen rosa
  texturaCanvas(escena, 'tel_hoja', TEL.sw, TEL.ch, (c, w, h) => {
    c.fillStyle = '#fffdfb'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#f1d3db'; c.fillRect(0, 0, w, 6);
    c.fillStyle = '#e7a6b6'; c.fillRect(22, 0, 1, h);
  });

  // Fondo de rayas verticales (listas agrupadas)
  texturaCanvas(escena, 'tel_rayas', TEL.sw, TEL.ch, (c, w, h) => {
    c.fillStyle = '#c5ccd4'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#cbd2d8';
    for (let x = 0; x < w; x += 7) c.fillRect(x, 0, 3, h);
  });

  // Iconos con brillo
  APPS.forEach(app => {
    texturaCanvas(escena, 'tel_icono_' + app.id, 70, 70, (c) => {
      c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 5; c.shadowOffsetY = 2;
      rectRedondo(c, 3, 2, 64, 64, 14);
      const g = c.createLinearGradient(0, 2, 0, 66);
      g.addColorStop(0, app.c1); g.addColorStop(1, app.c2);
      c.fillStyle = g; c.fill();
      c.shadowColor = 'transparent';
      c.fillStyle = '#ffffff'; c.font = '30px ' + FUENTE_MOVIL; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(app.simbolo, 35, 36);
      // Brillo superior
      c.save(); rectRedondo(c, 3, 2, 64, 64, 14); c.clip();
      c.beginPath(); c.ellipse(35, 2, 52, 34, 0, 0, Math.PI * 2);
      const b = c.createLinearGradient(0, 2, 0, 36);
      b.addColorStop(0, 'rgba(255,255,255,0.6)'); b.addColorStop(1, 'rgba(255,255,255,0.08)');
      c.fillStyle = b; c.fill(); c.restore();
      rectRedondo(c, 3.5, 2.5, 63, 63, 14); c.strokeStyle = 'rgba(255,255,255,0.2)'; c.lineWidth = 1; c.stroke();
    });
  });
}


class MovilScene extends Phaser.Scene {
  constructor() { super('movil'); }

  init(datos) { this.desde = datos.desde; }

  create() {
    // Phaser reutiliza la misma escena cada vez que se abre el móvil: hay que reiniciar el estado
    this.cerrando = false;
    this.confirmarBorrado = false;
    crearTexturasMovil(this);
    this.add.rectangle(0, 0, 1280, 720, 0x000000, 0.55).setOrigin(0);
    this.add.image(TEL.bx - 8, TEL.by - 8, 'tel_cuerpo').setOrigin(0);
    this.add.rectangle(TEL.sx, TEL.sy, TEL.sw, TEL.sh, 0x000000).setOrigin(0);

    // Botón de inicio: vuelve a la pantalla principal (o cierra si ya estás en ella)
    this.add.zone(640 - 32, TEL.botonY - 32, 64, 64).setOrigin(0).setInteractive({ useHandCursor: true })
      .on('pointerdown', () => this.botonInicio());

    this.capa = this.add.container(0, 0);
    const forma = this.make.graphics({ add: false });
    forma.fillStyle(0xffffff).fillRect(TEL.sx, TEL.sy, TEL.sw, TEL.sh);
    this.capa.setMask(forma.createGeometryMask());

    // Barra de estado (siempre visible, por encima del contenido)
    this.add.image(TEL.sx, TEL.sy, 'tel_estado').setOrigin(0);
    const est = { fontFamily: FUENTE_MOVIL, fontSize: '12px', color: '#ffffff', fontStyle: 'bold' };
    this.add.text(TEL.sx + 8, TEL.sy + 11, 'Alex ▂▄▆', est).setOrigin(0, 0.5);
    this.add.text(TEL.sx + TEL.sw / 2, TEL.sy + 11, HORAS_MOVIL[this.desde] || '', est).setOrigin(0.5);
    this.add.text(TEL.sx + TEL.sw - 8, TEL.sy + 11, '▮▮▮▯', est).setOrigin(1, 0.5);

    this.pila = [];
    this.teclas = this.input.keyboard.createCursorKeys();
    this.teclaE = this.input.keyboard.addKey('E');
    this.teclaIntro = this.input.keyboard.addKey('ENTER');
    this.teclaEsc = this.input.keyboard.addKey('ESC');
    this.teclaM = this.input.keyboard.addKey('M');
    this.teclaAtras = this.input.keyboard.addKey('BACKSPACE');

    // Rueda del ratón: baja y sube por las listas largas
    this.input.on('wheel', (puntero, objetos, dx, dy) => {
      if (!this.elementos || !this.elementos.length || this.vistaActual().tipo === 'inicio') return;
      const s = Phaser.Math.Clamp(this.seleccion + (dy > 0 ? 1 : -1), 0, this.elementos.length - 1);
      if (s !== this.seleccion) { this.seleccion = s; this.pintar(); }
    });

    this.cameras.main.setAlpha(0);
    this.tweens.add({ targets: this.cameras.main, alpha: 1, duration: 150 });
    this.abrir({ tipo: 'inicio' });
  }

  // ---------- Navegación ----------
  abrir(vista) {
    this.pila.push(vista);
    this.seleccion = 0;
    this.desplazamiento = 0;
    this.pintar();
  }

  atras() {
    if (this.preguntaPendiente()) return;
    if (this.vistaActual().tipo === 'preguntaNota') { this.volverANotas(); return; }
    if (this.pila.length <= 1) { this.cerrar(); return; }
    Sonido.play('toque');
    this.pila.pop();
    this.seleccion = this.vistaActual().seleccion || 0;
    this.desplazamiento = 0;
    this.pintar();
  }

  botonInicio() {
    if (this.preguntaPendiente()) return;
    if (this.pila.length <= 1) { this.cerrar(); return; }
    this.pila = [this.pila[0]];
    this.seleccion = this.pila[0].seleccion || 0;
    this.pintar();
  }

  cerrar() {
    if (this.cerrando) return;
    this.cerrando = true;
    Sonido.play('movil_cerrar');
    this.scene.resume(this.desde);
    this.scene.stop();
  }

  vistaActual() { return this.pila[this.pila.length - 1]; }

  // ---------- Utilidades de dibujo ----------
  limpiar() {
    this.capa.removeAll(true);
    this.elementos = [];
  }

  txt(x, y, texto, opciones = {}) {
    const t = this.add.text(x, y, texto, Object.assign({ fontFamily: FUENTE_MOVIL, fontSize: '16px', color: '#1c1c1e' }, opciones));
    this.capa.add(t);
    return t;
  }

  img(x, y, clave) {
    const i = this.add.image(x, y, clave).setOrigin(0);
    this.capa.add(i);
    return i;
  }

  graf() { const g = this.add.graphics(); this.capa.add(g); return g; }

  // Globo rojo con un número (cosas sin mirar)
  globo(x, y, n) {
    const t = n > 9 ? '9+' : String(n);
    const g = this.graf();
    const w = t.length > 1 ? 30 : 24;
    g.fillStyle(0x000000, 0.25).fillRoundedRect(x - w / 2, y - 11, w, 24, 12);
    g.fillStyle(0xd93a3a).fillRoundedRect(x - w / 2, y - 12, w, 24, 12);
    g.lineStyle(2, 0xffffff).strokeRoundedRect(x - w / 2, y - 12, w, 24, 12);
    this.txt(x, y, t, { fontSize: '13px', fontStyle: 'bold', color: '#ffffff' }).setOrigin(0.5);
  }

  // Abre algo y deja de contarlo como nuevo
  visto(app, id) { Estado.quitarNuevo(this.registry, app, id); }

  // Barra azul con título y botón "atrás"
  barraNav(titulo, textoAtras) {
    this.img(TEL.sx, TEL.sy + 22, 'tel_nav');
    const largo = titulo.length > 14;
    this.txt(TEL.sx + TEL.sw / 2 + 24, TEL.sy + 44, titulo.length > 22 ? titulo.slice(0, 21) + '…' : titulo, {
      fontSize: largo ? '14px' : '17px', fontStyle: 'bold', color: '#ffffff',
      shadow: { offsetX: 0, offsetY: -1, color: 'rgba(0,0,0,0.45)', blur: 0, fill: true }
    }).setOrigin(0.5);
    const b = this.img(TEL.sx + 6, TEL.sy + 29, 'tel_atras').setInteractive({ useHandCursor: true });
    b.on('pointerdown', () => this.atras());
    this.txt(TEL.sx + 6 + 54, TEL.sy + 44, textoAtras, { fontSize: '12px', fontStyle: 'bold', color: '#ffffff' }).setOrigin(0.5);
  }

  pintar() {
    this.limpiar();
    const v = this.vistaActual();
    ({
      inicio: () => this.pantallaInicio(),
      notas: () => this.pantallaNotas(v),
      preguntaNota: () => this.pantallaPreguntaNota(v),
      nota: () => this.pantallaNota(v),
      objetivos: () => this.pantallaObjetivos(),
      mochila: () => this.pantallaMochila(),
      contactos: () => this.pantallaContactos(),
      tarjeta: () => this.pantallaTarjeta(v),
      apuntes: () => this.pantallaApuntes(),
      bloque: () => this.pantallaBloque(v),
      leccion: () => this.pantallaLeccion(v),
      test: () => this.pantallaTest(v),
      modelo: () => this.pantallaModelo(v),
      textos: () => this.pantallaTextos(),
      texto: () => this.pantallaTexto(v),
      expediente: () => this.pantallaExpediente(),
      ajustes: () => this.pantallaAjustes()
    })[v.tipo]();
    this.marcarSeleccion();
  }

  marcarSeleccion() {
    if (!this.elementos.length) return;
    this.seleccion = Phaser.Math.Clamp(this.seleccion, 0, this.elementos.length - 1);
    this.elementos.forEach((e, i) => e.marcar(i === this.seleccion));
  }

  registrarElemento(zona, marcar, accion, i) {
    const elem = { marcar, accion: () => { Sonido.play('toque'); this.vistaActual().seleccion = i; accion(); } };
    zona.on('pointerover', () => { this.seleccion = i; this.marcarSeleccion(); });
    zona.on('pointerdown', elem.accion);
    this.elementos.push(elem);
  }

  // ---------- Pantalla de inicio ----------
  pantallaInicio() {
    this.img(TEL.sx, TEL.sy + 22, 'tel_fondo');

    APPS.forEach((app, i) => {
      const cx = TEL.sx + 56 + (i % 3) * 107;
      const cy = TEL.sy + 92 + Math.floor(i / 3) * 112;
      const anillo = this.graf();
      this.img(cx - 35, cy - 36, 'tel_icono_' + app.id);
      const n = Estado.sinLeer(this.registry, app.id);
      if (n) this.globo(cx + 30, cy - 32, n);
      this.txt(cx, cy + 44, app.nombre, {
        fontSize: '13px', color: '#ffffff', shadow: { offsetX: 0, offsetY: 1, color: '#000', blur: 2, fill: true }
      }).setOrigin(0.5);
      const z = this.add.zone(cx - 46, cy - 46, 92, 112).setOrigin(0).setInteractive({ useHandCursor: true });
      this.capa.add(z);
      this.registrarElemento(z,
        sel => { anillo.clear(); if (sel) anillo.lineStyle(3, 0xffd36b).strokeRoundedRect(cx - 34, cy - 35, 68, 68, 15); },
        () => this.abrir({ tipo: app.id }), i);
    });

    // Base con el objetivo actual
    const y = TEL.sy + TEL.sh - 100;
    this.img(TEL.sx, y, 'tel_dock');
    const sombra = { offsetX: 0, offsetY: 1, color: '#000', blur: 2, fill: true };
    this.txt(TEL.sx + TEL.sw / 2, y + 20, 'OBJETIVO', { fontSize: '11px', fontStyle: 'bold', color: '#c9d3df', shadow: sombra }).setOrigin(0.5);
    this.txt(TEL.sx + TEL.sw / 2, y + 56, this.registry.get('objetivo') || 'Sin objetivo por ahora.', {
      fontSize: '15px', color: '#ffffff', align: 'center', wordWrap: { width: TEL.sw - 40 }, shadow: sombra
    }).setOrigin(0.5);
  }

  // ---------- Lista sobre la libreta (Notas) ----------
  // Bandeja de notas: «Nuevas» (por archivar) y «Archivadas» (✓ acertada, ↻ para repasar)
  pantallaNotas(v) {
    const r = this.registry;
    v.pestana = v.pestana || (Notas.nuevas(r).length || !Notas.archivadas(r).length ? 'nuevas' : 'archivadas');
    this.img(TEL.sx, TEL.cy, 'tel_papel');
    this.barraNav('Notas', 'Inicio');
    const orden = Object.keys(CONCEPTOS);
    const ordenar = l => l.sort((a, b) => orden.indexOf(a) - orden.indexOf(b));
    const nuevas = ordenar(Notas.nuevas(r)), archivadas = ordenar(Notas.archivadas(r));

    // Pestañas
    const y = TEL.cy + 8, w = (TEL.sw - 40) / 2;
    [['nuevas', 'Nuevas' + (nuevas.length ? ' (' + nuevas.length + ')' : '')], ['archivadas', 'Archivadas']].forEach(([id, texto], i) => {
      const x = TEL.sx + 28 + i * (w + 4), activa = v.pestana === id;
      const g = this.graf();
      g.fillStyle(activa ? 0x8a7533 : 0xf6e7b0).fillRoundedRect(x, y, w, 30, 8);
      g.lineStyle(1, 0xb79c4a).strokeRoundedRect(x, y, w, 30, 8);
      this.txt(x + w / 2, y + 15, texto, { fontSize: '14px', fontStyle: 'bold', color: activa ? '#ffffff' : '#6b5a24' }).setOrigin(0.5);
      const z = this.add.zone(x, y, w, 30).setOrigin(0).setInteractive({ useHandCursor: true });
      this.capa.add(z);
      z.on('pointerdown', () => { if (!activa) { Sonido.play('toque'); v.pestana = id; v.seleccion = 0; this.seleccion = 0; this.pintar(); } });
    });

    const ids = v.pestana === 'nuevas' ? nuevas : archivadas;
    if (!ids.length) {
      const vacio = v.pestana === 'nuevas'
        ? (archivadas.length ? 'No tienes notas nuevas. Las que archives quedan en «Archivadas».' : 'Aún no has apuntado nada. Cada idea filosófica que descubras quedará aquí.')
        : 'Todavía no has archivado ninguna nota. Léela y pulsa «Archivar».';
      this.txt(TEL.sx + 36, TEL.cy + 56, vacio, { fontSize: '16px', color: '#5b4a1f', wordWrap: { width: TEL.sw - 54 }, lineSpacing: 9 });
      return;
    }
    this.lista(ids.map(id => {
      const e = Notas.estado(r, id), c = CONCEPTOS[id];
      let detalle = c.grupo;
      if (e === 'repaso') detalle = 'Repaso · ' + c.grupo;
      else if (e === 'ok' || e === 'ok2') detalle = '✓ ' + c.grupo;
      else if (e === 'fallo') detalle = '↻ Para repasar · ' + c.grupo;
      return { titulo: c.titulo, detalle, nuevo: v.pestana === 'nuevas', accion: () => this.abrir({ tipo: 'nota', id }) };
    }), { estilo: 'papel', arriba: TEL.cy + 46, visibles: 6 });
  }

  pantallaNota(v) {
    const c = CONCEPTOS[v.id];
    this.img(TEL.sx, TEL.cy, 'tel_papel');
    this.barraNav(c.titulo, 'Notas');
    this.txt(TEL.sx + 36, TEL.cy + 8, c.grupo.toUpperCase(), { fontSize: '11px', fontStyle: 'bold', color: '#8a7533' });
    const t = this.txt(TEL.sx + 36, TEL.cy + 21, c.titulo, { fontSize: '20px', fontStyle: 'bold', color: '#2b2416', wordWrap: { width: TEL.sw - 54 } });
    const cuerpo = this.txt(TEL.sx + 36, TEL.cy + 21 + Math.ceil(t.height / 28) * 28 + 6, c.texto, {
      fontSize: '16px', color: '#2b2416', wordWrap: { width: TEL.sw - 54 }, lineSpacing: 9
    });
    if (!Notas.porArchivar(this.registry, v.id)) return;

    // Botón «Archivar»: al pulsarlo sale la pregunta
    const by = TEL.sy + TEL.sh - 54;
    if (cuerpo.y + cuerpo.height > by - 8) cuerpo.setFontSize(14).setLineSpacing(5);
    const repaso = Notas.estado(this.registry, v.id) === 'repaso';
    this.botonPie(TEL.sx + 40, by, TEL.sw - 80, repaso ? 'Repasar ›' : 'Archivar ›', () => {
      if (Notas.tienePregunta(v.id)) {
        const p = Notas.pregunta(this.registry, v.id);
        this.abrir({ tipo: 'preguntaNota', id: v.id, orden: Phaser.Utils.Array.Shuffle([0, 1, 2].slice(0, p.ops.length)) });
      } else {
        Notas.archivarSinPregunta(this.registry, v.id);
        this.pila.pop();
        this.mensaje('Nota archivada');
      }
    }, 0, true);
  }

  // Pregunta al archivar una nota: no se puede salir sin responder
  pantallaPreguntaNota(v) {
    const r = this.registry, c = CONCEPTOS[v.id];
    const p = v.p || (v.p = Notas.pregunta(r, v.id));
    this.img(TEL.sx, TEL.cy, 'tel_papel');
    this.barraNav(c.titulo, 'Notas');
    const x = TEL.sx + 36, w = TEL.sw - 54;
    this.txt(x, TEL.cy + 10, (Notas.estado(r, v.id) === 'repaso' && v.resultado === undefined ? 'REPASO' : 'PREGUNTA').toUpperCase(),
      { fontSize: '11px', fontStyle: 'bold', color: '#8a7533' });
    const q = this.txt(x, TEL.cy + 26, p.p, { fontSize: '17px', fontStyle: 'bold', color: '#2b2416', wordWrap: { width: w }, lineSpacing: 4 });
    let y = q.y + q.height + 16;

    v.orden.forEach((k, i) => {
      const g = this.graf();   // antes que el texto, para quedar debajo
      const t = this.txt(x + 14, y + 12, p.ops[k], { fontSize: '15px', color: '#2b2416', wordWrap: { width: w - 28 }, lineSpacing: 3 });
      const alto = t.height + 24, yy = y;
      const respondida = v.resultado !== undefined;
      const dibujar = sel => {
        g.clear();
        let fondo = 0xfffaf0, borde = sel ? 0x2f6fd6 : 0xc9b673, grosor = sel ? 3 : 1;
        if (respondida && k === 0) { fondo = 0xdcefd2; borde = 0x3f6212; grosor = 2; }
        else if (respondida && k === v.elegida) { fondo = 0xf6d5d0; borde = 0x9a3412; grosor = 2; }
        g.fillStyle(fondo).fillRoundedRect(x, yy, w, alto, 8);
        g.lineStyle(grosor, borde).strokeRoundedRect(x, yy, w, alto, 8);
      };
      if (respondida) { dibujar(false); }
      else {
        const z = this.add.zone(x, yy, w, alto).setOrigin(0).setInteractive({ useHandCursor: true });
        this.capa.add(z);
        this.registrarElemento(z, dibujar, () => this.responderNota(v, k), i);
      }
      y += alto + 10;
    });

    if (v.resultado !== undefined) {
      const bien = v.resultado;
      const texto = bien
        ? '¡Bien! Nota archivada.' + (v.puntos ? ' +' + v.puntos.toFixed(2).replace(/0$/, '').replace('.', ',') + ' Memoria.' : '')
        : 'No era esa. La correcta está en verde. La nota se archiva y volverá más adelante para repasarla.';
      this.txt(x, y + 2, texto, { fontSize: '14px', fontStyle: 'bold', color: bien ? '#3f6212' : '#9a3412', wordWrap: { width: w }, lineSpacing: 3 });
      this.botonPie(TEL.sx + 40, TEL.sy + TEL.sh - 54, TEL.sw - 80, 'Volver a Notas', () => this.volverANotas(), 0, true);
    }
  }

  responderNota(v, k) {
    if (v.resultado !== undefined) return;
    v.elegida = k;
    v.resultado = k === 0;
    v.puntos = Notas.responder(this.registry, v.id, v.resultado);
    Sonido.play(v.resultado ? 'nota' : 'aviso');
    this.seleccion = 0;
    this.pintar();
  }

  // Vuelve a la lista de notas (quitando la nota y la pregunta de la pila)
  volverANotas() {
    while (this.pila.length > 1 && this.vistaActual().tipo !== 'notas') this.pila.pop();
    this.seleccion = this.vistaActual().seleccion || 0;
    this.pintar();
  }

  // Mientras hay una pregunta sin responder no se puede salir de ella
  preguntaPendiente() {
    const v = this.vistaActual();
    if (v.tipo === 'preguntaNota' && v.resultado === undefined) { this.mensaje('Responde primero'); return true; }
    return false;
  }

  // ---------- Textos de la PAU ----------
  pantallaTextos() {
    this.img(TEL.sx, TEL.cy, 'tel_rayas');
    this.barraNav('Textos', 'Inicio');
    const ids = ORDEN_TEXTOS.filter(id => Estado.lista(this.registry, 'textos').includes(id));
    if (!ids.length) {
      this.txt(TEL.sx + 20, TEL.cy + 16, 'Aquí se guardan los fragmentos de los textos de la PAU que vayas encontrando.', {
        fontSize: '15px', color: '#4c566c', wordWrap: { width: TEL.sw - 40 }, lineSpacing: 5 });
      return;
    }
    // Cada texto lleva su autor en el detalle
    const filas = [];
    ids.forEach(id => {
      const t = TEXTOS[id], autor = t.autor || 'Platón';
      filas.push({ titulo: t.titulo, detalle: autor + ' · ' + t.ref.split(',')[0].replace('República', 'Rep.').replace('Discurso del método', 'Discurso'),
        nuevo: Estado.esNuevo(this.registry, 'textos', id),
        accion: () => { this.visto('textos', id); this.abrir({ tipo: 'texto', id, pag: 0 }); } });
    });
    this.lista(filas, { arriba: TEL.cy + 14, visibles: 8 });
  }

  // Divide un texto en páginas que caben en la pantalla; la última, las claves
  paginasTexto(id) {
    const t = TEXTOS[id], paginas = [];
    let actual = '';
    t.frases.forEach(f => {
      const sep = /^—|^\[/.test(f) ? '\n' : ' ';
      if (actual && (actual + sep + f).length > 520) { paginas.push(actual); actual = f; }
      else actual = actual ? actual + sep + f : f;
    });
    if (actual) paginas.push(actual);
    paginas.push(null);   // página de claves
    return paginas;
  }

  pantallaTexto(v) {
    const t = TEXTOS[v.id], paginas = this.paginasTexto(v.id), total = paginas.length;
    this.img(TEL.sx, TEL.cy, 'tel_hoja');
    this.barraNav(t.titulo, 'Textos');
    const ancho = { wordWrap: { width: TEL.sw - 52 } };
    this.txt(TEL.sx + 34, TEL.cy + 14, t.ref.toUpperCase() + ' · ' + (v.pag + 1) + '/' + total, { fontSize: '11px', fontStyle: 'bold', color: '#a3834c' });
    if (paginas[v.pag] !== null) {
      this.txt(TEL.sx + 34, TEL.cy + 34, paginas[v.pag], Object.assign({ fontFamily: 'Georgia, serif', fontSize: '15px', color: '#2a2328', lineSpacing: 4 }, ancho));
      if (v.pag === total - 2) this.txt(TEL.sx + TEL.sw - 18, TEL.sy + TEL.sh - 66, t.trad, { fontSize: '10px', color: '#9a8a90' }).setOrigin(1, 1);
    } else {
      let y = TEL.cy + 34;
      this.txt(TEL.sx + 34, y, 'Claves del texto', Object.assign({ fontSize: '18px', fontStyle: 'bold', color: '#7a5a2a' }, ancho));
      y += 32;
      t.claves.forEach(([termino, def]) => {
        const a = this.txt(TEL.sx + 34, y, termino, Object.assign({ fontSize: '15px', fontStyle: 'bold', color: '#2a2328' }, ancho));
        const b = this.txt(TEL.sx + 34, a.y + a.height + 2, def, Object.assign({ fontSize: '14px', color: '#4a4048', lineSpacing: 3 }, ancho));
        y = b.y + b.height + 12;
      });
    }
    const y = TEL.sy + TEL.sh - 54, w = (TEL.sw - 46) / 2;
    let i = 0;
    const cambiar = paso => { v.pag = Phaser.Math.Clamp(v.pag + paso, 0, total - 1); this.seleccion = 0; this.pintar(); };
    if (v.pag > 0) this.botonPie(TEL.sx + 16, y, w, '‹ Anterior', () => cambiar(-1), i++);
    if (v.pag < total - 1) this.botonPie(TEL.sx + 30 + w, y, w, v.pag === total - 2 ? 'Claves ›' : 'Siguiente ›', () => cambiar(1), i++, true);
  }

  // ---------- Listas genéricas ----------
  // filas: [{ titulo, detalle, colorDetalle, accion }]; estilo: 'papel' | 'grupo'
  lista(filas, { estilo = 'grupo', arriba = TEL.cy + 14, visibles = 8 } = {}) {
    const alto = estilo === 'papel' ? 56 : 46;
    if (estilo === 'papel' && arriba === TEL.cy + 14) { arriba = TEL.cy + 6; visibles = 7; }
    if (this.seleccion >= this.desplazamiento + visibles) this.desplazamiento = this.seleccion - visibles + 1;
    if (this.seleccion < this.desplazamiento) this.desplazamiento = this.seleccion;

    const x = estilo === 'papel' ? TEL.sx + 26 : TEL.sx + 10;
    const w = estilo === 'papel' ? TEL.sw - 26 : TEL.sw - 20;
    const nVis = Math.min(visibles, filas.length - this.desplazamiento);

    if (estilo === 'grupo') {
      const g = this.graf();
      g.fillStyle(0xffffff).fillRoundedRect(x, arriba, w, nVis * alto, 9);
      g.lineStyle(1, 0xa8b0bc).strokeRoundedRect(x, arriba, w, nVis * alto, 9);
    }

    filas.forEach((f, i) => {
      const pos = i - this.desplazamiento;
      if (pos < 0 || pos >= visibles) {
        // Fila fuera de la pantalla: cuenta para moverse con las flechas, pero no se dibuja
        this.elementos.push({ marcar: () => {}, accion: () => { this.vistaActual().seleccion = i; f.accion(); } });
        return;
      }
      const y = arriba + pos * alto;
      const fondo = this.graf();
      if (estilo === 'grupo' && pos < nVis - 1) this.graf().fillStyle(0xd9dde3).fillRect(x + 10, y + alto - 1, w - 10, 1);
      if (f.nuevo) this.graf().fillStyle(0xd93a3a).fillCircle(x + 9, estilo === 'papel' ? y + 21 : y + alto / 2, 4.5);
      const titulo = this.txt(x + (f.nuevo ? 20 : 12), estilo === 'papel' ? y + 10 : y + alto / 2, f.titulo, {
        fontSize: estilo === 'papel' ? '18px' : '16px', fontStyle: 'bold', color: estilo === 'papel' ? '#2b2416' : '#1c1c1e'
      }).setOrigin(0, estilo === 'papel' ? 0 : 0.5);
      let detalle;
      if (estilo === 'papel') {
        detalle = this.txt(x + 12, y + 33, f.detalle || '', { fontSize: '12px', color: '#8a7533' });
      } else {
        detalle = this.txt(x + w - 12, y + alto / 2, (f.detalle || '') + '  ›', {
          fontSize: '14px', color: f.colorDetalle || '#385487'
        }).setOrigin(1, 0.5);
      }
      const z = this.add.zone(x, y, w, alto).setOrigin(0).setInteractive({ useHandCursor: true });
      this.capa.add(z);
      this.registrarElemento(z, sel => {
        fondo.clear();
        if (sel) {
          fondo.fillStyle(0x2f6fd6).fillRect(x + 1, y + 1, w - 2, alto - 2);
          titulo.setColor('#ffffff'); detalle.setColor('#ffffff');
        } else {
          titulo.setColor(estilo === 'papel' ? '#2b2416' : '#1c1c1e');
          detalle.setColor(estilo === 'papel' ? '#8a7533' : (f.colorDetalle || '#385487'));
        }
      }, f.accion, i);
    });

    if (filas.length > visibles) {
      this.txt(TEL.sx + TEL.sw / 2, TEL.sy + TEL.sh - 14, `${this.seleccion + 1} de ${filas.length}`, {
        fontSize: '12px', color: estilo === 'papel' ? '#8a7533' : '#4c566c'
      }).setOrigin(0.5);
    }
  }

  // Título de grupo sobre el fondo de rayas
  etiquetaGrupo(y, texto) {
    this.txt(TEL.sx + 20, y, texto, {
      fontSize: '14px', fontStyle: 'bold', color: '#4c566c',
      shadow: { offsetX: 0, offsetY: 1, color: '#ffffff', blur: 0, fill: true }
    });
  }

  // ---------- Objetivos ----------
  pantallaObjetivos() {
    this.img(TEL.sx, TEL.cy, 'tel_rayas');
    this.barraNav('Objetivos', 'Inicio');

    this.etiquetaGrupo(TEL.cy + 12, 'Ahora');
    const actual = this.registry.get('objetivo') || 'Sin objetivo por ahora.';
    const g = this.graf();
    const t = this.txt(TEL.sx + 24, TEL.cy + 46, actual, { fontSize: '15px', wordWrap: { width: TEL.sw - 48 } });
    g.fillStyle(0xffffff).fillRoundedRect(TEL.sx + 10, TEL.cy + 34, TEL.sw - 20, t.height + 24, 9);
    g.lineStyle(1, 0xa8b0bc).strokeRoundedRect(TEL.sx + 10, TEL.cy + 34, TEL.sw - 20, t.height + 24, 9);

    let y = TEL.cy + 34 + t.height + 40;
    this.etiquetaGrupo(y, 'Hecho');
    y += 22;
    const hechos = Estado.lista(this.registry, 'objetivosHechos').reverse().slice(0, 6);
    if (!hechos.length) { this.txt(TEL.sx + 20, y + 6, 'Todavía nada.', { fontSize: '14px', color: '#4c566c' }); return; }
    const caja = this.graf();
    const y0 = y;
    hechos.forEach((h, i) => {
      const fila = this.txt(TEL.sx + 24, y + 10, '✓  ' + h, { fontSize: '13px', color: '#3a4150', wordWrap: { width: TEL.sw - 48 } });
      y += fila.height + 20;
      if (i < hechos.length - 1) this.graf().fillStyle(0xd9dde3).fillRect(TEL.sx + 20, y - 1, TEL.sw - 30, 1);
    });
    caja.fillStyle(0xffffff).fillRoundedRect(TEL.sx + 10, y0, TEL.sw - 20, y - y0, 9);
    caja.lineStyle(1, 0xa8b0bc).strokeRoundedRect(TEL.sx + 10, y0, TEL.sw - 20, y - y0, 9);
  }

  // ---------- Mochila ----------
  pantallaMochila() {
    this.img(TEL.sx, TEL.cy, 'tel_rayas');
    this.barraNav('Mochila', 'Inicio');
    const ids = Estado.lista(this.registry, 'objetos');
    const guardados = Estado.lista(this.registry, 'taquilla');
    if (!ids.length && !guardados.length) {
      this.txt(TEL.sx + 20, TEL.cy + 20, 'La mochila está vacía. Bueno, casi: unas llaves y un paquete de chicles.', {
        fontSize: '15px', color: '#4c566c', wordWrap: { width: TEL.sw - 40 }
      });
      return;
    }
    this.lista(ids.map(id => ({
      titulo: OBJETOS[id].nombre, detalle: '', nuevo: Estado.esNuevo(this.registry, 'mochila', id),
      accion: () => this.visto('mochila', id) || this.abrir({ tipo: 'tarjeta', titulo: OBJETOS[id].nombre, etiqueta: 'OBJETO', texto: OBJETOS[id].texto, volver: 'Mochila' })
    })).concat(guardados.map(id => ({
      titulo: OBJETOS[id].nombre, detalle: 'Taquilla', colorDetalle: '#7a8496',
      accion: () => this.abrir({ tipo: 'tarjeta', titulo: OBJETOS[id].nombre, etiqueta: 'EN LA TAQUILLA 214', texto: OBJETOS[id].texto, volver: 'Mochila' })
    }))));
  }

  // ---------- Contactos ----------
  pantallaContactos() {
    this.img(TEL.sx, TEL.cy, 'tel_rayas');
    this.barraNav('Contactos', 'Inicio');
    const ids = Estado.lista(this.registry, 'contactos');
    if (!ids.length) {
      this.txt(TEL.sx + 20, TEL.cy + 20, 'Sin contactos. Habla con la gente para conocerla.', { fontSize: '15px', color: '#4c566c', wordWrap: { width: TEL.sw - 40 } });
      return;
    }
    const colores = { 'Buena': '#3f6212', 'Neutral': '#385487', 'Tensa': '#9a3412', 'Desconfía de ti': '#9a3412' };
    this.lista(ids.map(id => {
      const c = CONTACTOS[id];
      const rel = Estado.relacion(this.registry, id);
      let extra = '';
      if (id === 'tomas' && this.registry.get('favorTomas')) extra = 'Le debes un favor.';
      if (id === 'irene' && this.registry.get('pactoSilencio')) extra = 'Pacto de silencio: no puedes contar nada a nadie.';
      return {
        titulo: c.nombre, detalle: rel, colorDetalle: colores[rel], nuevo: Estado.esNuevo(this.registry, 'contactos', id),
        accion: () => this.visto('contactos', id) || this.abrir({ tipo: 'tarjeta', titulo: c.nombre, etiqueta: 'CONTACTO', texto: c.texto, rel, colorRel: colores[rel], extra, volver: 'Contactos' })
      };
    }));
  }

  // Tarjeta blanca (detalle de contacto u objeto)
  pantallaTarjeta(v) {
    this.img(TEL.sx, TEL.cy, 'tel_rayas');
    this.barraNav(v.titulo, v.volver);
    const x = TEL.sx + 14, w = TEL.sw - 28, y = TEL.cy + 18;
    const g = this.graf();
    const etiqueta = this.txt(x + 18, y + 18, v.etiqueta, { fontSize: '11px', fontStyle: 'bold', color: '#7a8496' });
    const nombre = this.txt(x + 18, y + 34, v.titulo, { fontSize: '22px', fontStyle: 'bold', wordWrap: { width: w - 36 } });
    let yy = nombre.y + nombre.height + 10;
    g.fillStyle(0x8999b0).fillRect(x + 18, yy, 40, 3);
    yy += 16;
    const texto = this.txt(x + 18, yy, v.texto, { fontSize: '15px', color: '#3a4150', wordWrap: { width: w - 36 }, lineSpacing: 4 });
    yy = texto.y + texto.height + 14;
    if (v.rel) {
      this.txt(x + 18, yy, 'Relación: ', { fontSize: '15px', color: '#3a4150' });
      this.txt(x + 92, yy, v.rel, { fontSize: '15px', fontStyle: 'bold', color: v.colorRel || '#385487' });
      yy += 28;
    }
    if (v.extra) {
      const e = this.txt(x + 18, yy, v.extra, { fontSize: '14px', color: '#92400e', wordWrap: { width: w - 36 } });
      yy = e.y + e.height + 10;
    }
    g.fillStyle(0x000000, 0.12).fillRoundedRect(x + 2, y + 3, w, yy - y + 10, 12);
    g.fillStyle(0xffffff).fillRoundedRect(x, y, w, yy - y + 10, 12);
    g.lineStyle(1, 0xa8b0bc).strokeRoundedRect(x, y, w, yy - y + 10, 12);
  }

  // ---------- Expediente: boletín de notas ----------
  pantallaExpediente() {
    this.img(TEL.sx, TEL.cy, 'tel_rayas');
    this.barraNav('Expediente', 'Inicio');
    const x = TEL.sx + 12, w = TEL.sw - 24, y = TEL.cy + 12;
    const g = this.graf();
    g.fillStyle(0x000000, 0.12).fillRoundedRect(x + 2, y + 3, w, 330, 8);
    g.fillStyle(0xfffdf6).fillRoundedRect(x, y, w, 330, 8);
    g.lineStyle(1, 0xa8b0bc).strokeRoundedRect(x, y, w, 330, 8);

    this.txt(x + 16, y + 14, 'BOLETÍN DE CALIFICACIONES', { fontSize: '12px', fontStyle: 'bold', color: '#7a8496' });
    const nombre = this.registry.get('nombreFalso');
    this.txt(x + 16, y + 32, nombre ? nombre + ' (Alex)' : 'Alex', { fontSize: '17px', fontStyle: 'bold' });
    g.fillStyle(0x1f3f8f).fillRect(x + 16, y + 60, w - 32, 2);

    ATRIBUTOS.forEach((a, i) => {
      const fy = y + 72 + i * 51;
      const nota = Estado.nota(this.registry, a.id);
      this.txt(x + 16, fy, a.nombre, { fontSize: '16px', fontStyle: 'bold' });
      this.txt(x + 16, fy + 20, a.texto, { fontSize: '12px', color: '#6b7280' });
      this.txt(x + w - 16, fy + 4, nota.toFixed(1).replace('.', ','), {
        fontSize: '24px', fontStyle: 'bold', color: '#1f3f8f'
      }).setOrigin(1, 0);
      if (i < ATRIBUTOS.length - 1) g.fillStyle(0xe5e1d6).fillRect(x + 16, fy + 43, w - 32, 1);
    });

    // Tapadera
    const t = Estado.tapadera(this.registry);
    const ty = y + 344;
    const color = t >= 70 ? 0x3f6212 : t >= 40 ? 0xb45309 : 0x9a3412;
    g.fillStyle(0x000000, 0.12).fillRoundedRect(x + 2, ty + 3, w, 86, 8);
    g.fillStyle(0xffffff).fillRoundedRect(x, ty, w, 86, 8);
    g.lineStyle(1, 0xa8b0bc).strokeRoundedRect(x, ty, w, 86, 8);
    this.txt(x + 16, ty + 12, 'TAPADERA', { fontSize: '12px', fontStyle: 'bold', color: '#7a8496' });
    this.txt(x + 16, ty + 30, Estado.estadoTapadera(t), { fontSize: '18px', fontStyle: 'bold', color: '#' + color.toString(16).padStart(6, '0') });
    this.txt(x + w - 16, ty + 32, t + ' %', { fontSize: '15px', color: '#6b7280' }).setOrigin(1, 0);
    g.fillStyle(0xe5e1d6).fillRoundedRect(x + 16, ty + 62, w - 32, 8, 4);
    g.fillStyle(color).fillRoundedRect(x + 16, ty + 62, (w - 32) * t / 100, 8, 4);
  }

  // ---------- Apuntes: estudio para la PAU ----------
  pantallaApuntes() {
    this.img(TEL.sx, TEL.cy, 'tel_rayas');
    this.barraNav('Apuntes', 'Inicio');
    this.etiquetaGrupo(TEL.cy + 12, 'Para la PAU');
    const r = this.registry;
    this.lista(APUNTES.map(b => {
      if (!Estudio.abierto(r, b)) {
        return { titulo: b.titulo, detalle: b.cerrado || 'Bloqueado', colorDetalle: '#8b93a3',
          accion: () => this.mensaje('Se abre más adelante') };
      }
      return { titulo: b.titulo, detalle: Estudio.hechas(r, b) + '/' + b.lecciones.length,
        nuevo: b.lecciones.some((l, i) => Estudio.pendiente(r, b, i)),
        accion: () => this.abrir({ tipo: 'bloque', id: b.id }) };
    }), { arriba: TEL.cy + 36 });
    this.txt(TEL.sx + 20, TEL.cy + 36 + APUNTES.length * 46 + 14,
      'Fotos de los apuntes de Manuel Higueras y José Manuel Jiménez. Los bloques se abren a medida que avanza la historia.',
      { fontSize: '13px', color: '#4c566c', wordWrap: { width: TEL.sw - 40 }, lineSpacing: 3 });
  }

  pantallaBloque(v) {
    const r = this.registry, b = Estudio.bloque(v.id);
    this.img(TEL.sx, TEL.cy, 'tel_rayas');
    this.barraNav(b.titulo, 'Apuntes');

    // Cabecera: pregunta del bloque y práctica acumulada
    const x = TEL.sx + 10, w = TEL.sw - 20, y = TEL.cy + 12;
    const g = this.graf();
    const t = this.txt(x + 14, y + 12, b.subtitulo, { fontSize: '15px', fontStyle: 'bold', color: '#7a2f45', wordWrap: { width: w - 28 } });
    const ganado = Estudio.ganado(r, b);
    const p = this.txt(x + 14, t.y + t.height + 8, 'Práctica: ' + ganado.toFixed(1).replace('.', ',') + ' de ' + b.tope.toFixed(1).replace('.', ',') + ' en ' +
      ATRIBUTOS.find(a => a.id === b.atributo).nombre, { fontSize: '12px', color: '#6b7280' });
    const barraY = p.y + p.height + 6;
    const alto = barraY + 18 - y;
    g.fillStyle(0xffffff).fillRoundedRect(x, y, w, alto, 9);
    g.lineStyle(1, 0xa8b0bc).strokeRoundedRect(x, y, w, alto, 9);
    g.fillStyle(0xf1e4e8).fillRoundedRect(x + 14, barraY, w - 28, 6, 3);
    if (ganado > 0) g.fillStyle(0xb9566f).fillRoundedRect(x + 14, barraY, Math.max(6, (w - 28) * ganado / b.tope), 6, 3);

    const filas = b.lecciones.map((l, i) => {
      const n = (i + 1) + '. ' + l.titulo;
      if (!Estudio.disponible(r, b, i)) return { titulo: n, detalle: l.cuando || 'Bloqueada', colorDetalle: '#8b93a3', accion: () => this.mensaje(l.cuando ? 'Se abre en la historia' : 'Supera la anterior') };
      const m = Estudio.mejor(r, l.id);
      return { titulo: n, detalle: Estudio.superada(r, l.id) ? '✓ ' + m + '/3' : (m ? m + '/3' : 'Nueva'),
        colorDetalle: Estudio.superada(r, l.id) ? '#3f6212' : '#b9566f', nuevo: !Estudio.superada(r, l.id),
        accion: () => this.abrir({ tipo: 'leccion', bloque: b.id, i, pag: 0 }) };
    });
    const libre = Estudio.modeloDisponible(r, b);
    filas.push({ titulo: 'Modelo resuelto', detalle: libre ? '' : 'Bloqueado', colorDetalle: libre ? '#385487' : '#8b93a3',
      accion: () => libre ? this.abrir({ tipo: 'modelo', bloque: b.id, pag: 0 }) : this.mensaje('Supera las lecciones') });
    this.lista(filas, { arriba: y + alto + 14 });
  }

  // Botón de pie de página (rectángulo con relieve suave)
  botonPie(x, y, w, texto, accion, i, principal = false) {
    const g = this.graf();
    const t = this.txt(x + w / 2, y + 19, texto, { fontSize: '15px', fontStyle: 'bold', color: principal ? '#ffffff' : '#7a2f45' }).setOrigin(0.5);
    const dibujar = sel => {
      g.clear();
      g.fillStyle(principal ? 0xb9566f : 0xffffff).fillRoundedRect(x, y, w, 38, 8);
      g.lineStyle(sel ? 3 : 1, sel ? 0x2f6fd6 : 0xc98a9b).strokeRoundedRect(x, y, w, 38, 8);
    };
    const z = this.add.zone(x, y, w, 38).setOrigin(0).setInteractive({ useHandCursor: true });
    this.capa.add(z);
    this.registrarElemento(z, dibujar, accion, i);
  }

  cambiarPagina(v, total, paso) {
    const nueva = Phaser.Math.Clamp(v.pag + paso, 0, total - 1);
    if (nueva === v.pag) return;
    v.pag = nueva;
    v.seleccion = paso > 0 ? 1 : 0;
    this.seleccion = v.pag === 0 ? 0 : v.seleccion;
    this.pintar();
  }

  pantallaLeccion(v) {
    const b = Estudio.bloque(v.bloque), l = b.lecciones[v.i];
    const total = l.paginas.length;
    this.img(TEL.sx, TEL.cy, 'tel_hoja');
    this.barraNav(l.titulo, 'Volver');
    this.txt(TEL.sx + 34, TEL.cy + 16, 'LECCIÓN ' + (v.i + 1) + ' · PÁGINA ' + (v.pag + 1) + ' DE ' + total,
      { fontSize: '11px', fontStyle: 'bold', color: '#b9566f' });
    const pag = l.paginas[v.pag];
    const ancho = { wordWrap: { width: TEL.sw - 52 } };
    const tit = this.txt(TEL.sx + 34, TEL.cy + 36, pag.titulo, Object.assign({ fontSize: '19px', fontStyle: 'bold', color: '#7a2f45' }, ancho));
    const cuerpo = this.txt(TEL.sx + 34, tit.y + tit.height + 10, pag.texto, Object.assign({ fontSize: '15px', color: '#2a2328', lineSpacing: 5 }, ancho));
    let y0 = cuerpo.y + cuerpo.height + 16;
    if (pag.formulas) {
      this.graf().fillStyle(0xf1d3db).fillRect(TEL.sx + 34, y0, TEL.sw - 52, 1);
      this.txt(TEL.sx + 34, y0 + 8, pag.formulas.length > 1 ? 'FÓRMULAS ÚTILES' : 'FÓRMULA ÚTIL', { fontSize: '10px', fontStyle: 'bold', color: '#b9566f' });
      y0 += 26;
      pag.formulas.forEach(f => {
        const ft = this.txt(TEL.sx + 34, y0, '«' + f + '»', Object.assign({ fontSize: '13px', fontStyle: 'italic', color: '#5a4650', lineSpacing: 3 }, ancho));
        y0 += ft.height + 8;
      });
    }

    const y = TEL.sy + TEL.sh - 54, w = (TEL.sw - 46) / 2;
    let i = 0;
    if (v.pag > 0) this.botonPie(TEL.sx + 16, y, w, '‹ Anterior', () => this.cambiarPagina(v, total, -1), i++);
    if (v.pag < total - 1) this.botonPie(TEL.sx + 30 + w, y, w, 'Siguiente ›', () => this.cambiarPagina(v, total, 1), i++, true);
    else this.botonPie(TEL.sx + 30 + w, y, w, 'Comprobar', () => this.abrir({ tipo: 'test', bloque: b.id, leccion: v.i, n: 0, aciertos: 0 }), i++, true);
  }

  pantallaTest(v) {
    const b = Estudio.bloque(v.bloque), l = b.lecciones[v.leccion];
    this.img(TEL.sx, TEL.cy, 'tel_rayas');
    this.barraNav('Comprobación', 'Salir');
    if (v.n >= l.test.length) { this.resultadoTest(v, b, l); return; }

    const q = l.test[v.n];
    const x = TEL.sx + 10, w = TEL.sw - 20;
    this.etiquetaGrupo(TEL.cy + 12, 'Pregunta ' + (v.n + 1) + ' de ' + l.test.length);
    const g = this.graf();
    const t = this.txt(x + 14, TEL.cy + 46, q.p, { fontSize: '16px', fontStyle: 'bold', wordWrap: { width: w - 28 }, lineSpacing: 3 });
    g.fillStyle(0xffffff).fillRoundedRect(x, TEL.cy + 34, w, t.height + 24, 9);
    g.lineStyle(1, 0xa8b0bc).strokeRoundedRect(x, TEL.cy + 34, w, t.height + 24, 9);

    let y = TEL.cy + 34 + t.height + 40;
    const respondida = v.elegida !== undefined;
    q.o.forEach((op, i) => {
      const fondo = this.graf();
      const letra = 'abc'[i] + ')  ';
      const ot = this.txt(x + 16, y + 12, letra + op, { fontSize: '15px', color: '#1c1c1e', wordWrap: { width: w - 32 } });
      const h = ot.height + 24, y0 = y;
      let color = 0xffffff, borde = 0xa8b0bc;
      if (respondida && i === q.c) { color = 0xe3f1d8; borde = 0x3f6212; }
      else if (respondida && i === v.elegida) { color = 0xf7dcd5; borde = 0x9a3412; }
      const dibujar = sel => {
        fondo.clear();
        fondo.fillStyle(color).fillRoundedRect(x, y0, w, h, 9);
        fondo.lineStyle(sel && !respondida ? 3 : 1, sel && !respondida ? 0x2f6fd6 : borde).strokeRoundedRect(x, y0, w, h, 9);
      };
      if (respondida) dibujar(false);
      else {
        const z = this.add.zone(x, y0, w, h).setOrigin(0).setInteractive({ useHandCursor: true });
        this.capa.add(z);
        this.registrarElemento(z, dibujar, () => {
          v.elegida = i;
          if (i === q.c) v.aciertos++;
          v.seleccion = 0;
          this.seleccion = 0;
          this.pintar();
        }, i);
      }
      y += h + 10;
    });

    if (respondida) {
      const bien = v.elegida === q.c;
      this.txt(x + 4, y + 2, bien ? 'Correcto.' : 'No. La respuesta correcta está en verde.', {
        fontSize: '14px', fontStyle: 'bold', color: bien ? '#3f6212' : '#9a3412'
      });
      const ultima = v.n === l.test.length - 1;
      this.botonPie(TEL.sx + 16, TEL.sy + TEL.sh - 54, TEL.sw - 32, ultima ? 'Ver resultado' : 'Siguiente pregunta', () => {
        v.n++; delete v.elegida; v.seleccion = 0; this.seleccion = 0; this.pintar();
      }, 0, true);
    }
  }

  resultadoTest(v, b, l) {
    const r = this.registry;
    if (v.puntos === undefined) {
      const antes = b.lecciones.map((ll, i) => Estudio.disponible(r, b, i));
      const modeloAntes = Estudio.modeloDisponible(r, b);
      v.puntos = Estudio.registrar(r, b, l.id, v.aciertos);
      v.abre = null;
      const j = b.lecciones.findIndex((ll, i) => !antes[i] && Estudio.disponible(r, b, i));
      if (j >= 0) v.abre = (j + 1) + '. ' + b.lecciones[j].titulo;
      else if (!modeloAntes && Estudio.modeloDisponible(r, b)) v.abre = 'Modelo resuelto';
    }
    const x = TEL.sx + 14, w = TEL.sw - 28, y = TEL.cy + 18;
    const superada = v.aciertos >= 2;
    const g = this.graf();
    this.txt(x + 18, y + 16, 'RESULTADO', { fontSize: '11px', fontStyle: 'bold', color: '#7a8496' });
    this.txt(x + 18, y + 32, v.aciertos + ' de ' + l.test.length, { fontSize: '30px', fontStyle: 'bold', color: '#1f3f8f' });
    const estado = this.txt(x + 18, y + 72, superada ? 'Lección superada.' : 'Te hacen falta 2 aciertos. Repasa la lección y vuelve a intentarlo.', {
      fontSize: '15px', fontStyle: 'bold', color: superada ? '#3f6212' : '#9a3412', wordWrap: { width: w - 36 }
    });
    let yy = estado.y + estado.height + 12;
    const lineas = [];
    if (v.puntos > 0) lineas.push('+' + v.puntos.toFixed(1).replace('.', ',') + ' ' + ATRIBUTOS.find(a => a.id === b.atributo).nombre);
    else if (Estudio.ganado(r, b) >= b.tope) lineas.push('Has llegado al tope de práctica de este bloque.');
    else lineas.push('Sin mejora sobre tu mejor marca (' + Estudio.mejor(r, l.id) + '/3).');
    if (v.abre) lineas.push('Se abre: ' + v.abre);
    lineas.forEach(s => {
      const tt = this.txt(x + 18, yy, s, { fontSize: '14px', color: '#3a4150', wordWrap: { width: w - 36 } });
      yy += tt.height + 6;
    });
    g.fillStyle(0x000000, 0.12).fillRoundedRect(x + 2, y + 3, w, yy - y + 12, 12);
    g.fillStyle(0xffffff).fillRoundedRect(x, y, w, yy - y + 12, 12);
    g.lineStyle(1, 0xa8b0bc).strokeRoundedRect(x, y, w, yy - y + 12, 12);

    const by = TEL.sy + TEL.sh - 54, bw = (TEL.sw - 46) / 2;
    this.botonPie(TEL.sx + 16, by, bw, 'Repasar', () => { this.pila.pop(); this.vistaActual().pag = 0; this.seleccion = 0; this.pintar(); }, 0);
    this.botonPie(TEL.sx + 30 + bw, by, bw, 'Continuar', () => { this.pila.splice(-2, 2); this.seleccion = 0; this.pintar(); }, 1, true);
  }

  pantallaModelo(v) {
    const b = Estudio.bloque(v.bloque), m = b.modelo;
    const total = m.partes.length + 1;
    this.img(TEL.sx, TEL.cy, 'tel_hoja');
    this.barraNav(m.titulo, 'Volver');
    this.txt(TEL.sx + 34, TEL.cy + 16, 'PÁGINA ' + (v.pag + 1) + ' DE ' + total, { fontSize: '11px', fontStyle: 'bold', color: '#b9566f' });
    const ancho = { wordWrap: { width: TEL.sw - 52 } };
    if (v.pag === 0) {
      const t = this.txt(TEL.sx + 34, TEL.cy + 40, m.pregunta, Object.assign({ fontSize: '18px', fontStyle: 'bold', color: '#7a2f45', lineSpacing: 4 }, ancho));
      this.txt(TEL.sx + 34, t.y + t.height + 18,
        m.intro || 'Una disertación de examen, párrafo a párrafo. En cada página verás qué función cumple el párrafo dentro de la estructura.\n\nFíjate sobre todo en cómo cada argumento lleva al lado su objeción.',
        Object.assign({ fontSize: '15px', color: '#2a2328', lineSpacing: 5 }, ancho));
    } else {
      const parte = m.partes[v.pag - 1];
      this.txt(TEL.sx + 34, TEL.cy + 38, parte.etiqueta.toUpperCase(), { fontSize: '13px', fontStyle: 'bold', color: '#7a2f45' });
      const n = this.txt(TEL.sx + 34, TEL.cy + 58, parte.nota, Object.assign({ fontSize: '13px', fontStyle: 'italic', color: '#8a6f78' }, ancho));
      this.txt(TEL.sx + 34, n.y + n.height + 12, parte.texto, Object.assign({ fontSize: '14px', color: '#2a2328', lineSpacing: 4 }, ancho));
    }
    const y = TEL.sy + TEL.sh - 54, w = (TEL.sw - 46) / 2;
    let i = 0;
    if (v.pag > 0) this.botonPie(TEL.sx + 16, y, w, '‹ Anterior', () => this.cambiarPagina(v, total, -1), i++);
    if (v.pag < total - 1) this.botonPie(TEL.sx + 30 + w, y, w, 'Siguiente ›', () => this.cambiarPagina(v, total, 1), i++, true);
  }

  // ---------- Ajustes ----------
  pantallaAjustes() {
    this.img(TEL.sx, TEL.cy, 'tel_rayas');
    this.barraNav('Ajustes', 'Inicio');
    const grande = !!this.registry.get('letraGrande');
    this.lista([
      { titulo: 'Volumen', detalle: Sonido.nombreVolumen(),
        accion: () => { Sonido.cambiarVolumen(); this.pintar(); } },
      { titulo: 'Sonido ambiente', detalle: Sonido.ajustes.ambiente ? 'Sí' : 'No',
        accion: () => { Sonido.cambiarAmbiente(); this.pintar(); } },
      { titulo: 'Letra de diálogos', detalle: grande ? 'Grande' : 'Normal',
        accion: () => { this.registry.set('letraGrande', !grande); this.pintar(); } },
      { titulo: 'Guardar partida', detalle: '',
        accion: () => { Estado.guardar(this.registry, this.desde); this.mensaje('Partida guardada'); } },
      { titulo: 'Volver al título', detalle: '',
        accion: () => this.volverAlTitulo() },
      { titulo: this.confirmarBorrado ? '¿Seguro? Pulsa otra vez' : 'Borrar partida', detalle: '', colorDetalle: '#9a3412',
        accion: () => {
          if (!this.confirmarBorrado) { this.confirmarBorrado = true; this.pintar(); return; }
          Estado.borrar();
          this.confirmarBorrado = false;
          this.mensaje('Partida borrada');
        } }
    ]);
    this.txt(TEL.sx + 20, TEL.cy + 14 + 6 * 46 + 14,
      'La partida se guarda sola cada vez que cambias de lugar.', { fontSize: '13px', color: '#4c566c', wordWrap: { width: TEL.sw - 40 } });
  }

  mensaje(texto) {
    this.pintar();
    const g = this.graf();
    g.fillStyle(0x000000, 0.75).fillRoundedRect(TEL.sx + TEL.sw / 2 - 90, TEL.sy + 230, 180, 56, 12);
    const t = this.txt(TEL.sx + TEL.sw / 2, TEL.sy + 258, texto, { fontSize: '16px', fontStyle: 'bold', color: '#ffffff' }).setOrigin(0.5);
    this.tweens.add({ targets: [g, t], alpha: 0, delay: 1200, duration: 400 });
  }

  volverAlTitulo() {
    Estado.guardar(this.registry, this.desde);
    this.scene.stop(this.desde);
    this.scene.start('inicio');
  }

  // ---------- Teclado ----------
  update() {
    const J = Phaser.Input.Keyboard.JustDown;
    if (J(this.teclaEsc) || J(this.teclaAtras) || (J(this.teclaM) && this.pila.length === 1)) { this.atras(); return; }
    if (!this.elementos || !this.elementos.length) return;

    const v = this.vistaActual();
    if (v.tipo === 'leccion' || v.tipo === 'modelo') {
      const total = v.tipo === 'leccion' ? Estudio.bloque(v.bloque).lecciones[v.i].paginas.length : Estudio.bloque(v.bloque).modelo.partes.length + 1;
      if (J(this.teclas.right)) { this.cambiarPagina(v, total, 1); return; }
      if (J(this.teclas.left)) { this.cambiarPagina(v, total, -1); return; }
    }
    const enRejilla = v.tipo === 'inicio';
    const n = this.elementos.length;
    let s = this.seleccion;
    if (enRejilla) {
      if (J(this.teclas.right)) s = (s + 1) % n;
      if (J(this.teclas.left)) s = (s + n - 1) % n;
      if (J(this.teclas.down)) s = Math.min(n - 1, s + 3);
      if (J(this.teclas.up)) s = Math.max(0, s - 3);
    } else {
      if (J(this.teclas.down)) s = Math.min(n - 1, s + 1);
      if (J(this.teclas.up)) s = Math.max(0, s - 1);
    }
    if (s !== this.seleccion) {
      this.seleccion = s;
      if (enRejilla) this.marcarSeleccion(); else this.pintar();
    }
    if (J(this.teclaE) || J(this.teclaIntro)) this.elementos[this.seleccion].accion();
  }
}
