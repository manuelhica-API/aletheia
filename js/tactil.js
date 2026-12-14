// Controles táctiles para jugar en el móvil o la tableta
//
// Solo se activan en pantallas táctiles (o con ?tactil=1 en la dirección, para probarlos en el ordenador).
// No hay botones en pantalla: el jugador usa la propia pantalla.
//  · Arrastrar en la mitad izquierda: mover a Alex (aparece un joystick tenue solo mientras se arrastra).
//  · Tocar: lo mismo que la tecla E (interactuar, pasar diálogos, continuar).
//  · Tocar un botón o una respuesta: funciona como un clic normal.
// Simula las mismas teclas que el teclado (flechas y E), así que el resto del juego no cambia.

const Tactil = {
  activo: false,
  pulsadas: {},
  toque: null,

  iniciar() {
    const forzado = /[?&]tactil=1/.test(location.search);
    const tactil = 'ontouchstart' in window || (window.matchMedia && matchMedia('(pointer: coarse)').matches);
    if (!forzado && !tactil) return;
    this.activo = true;
    this.estilos();
    this.crearJoystick();
    this.crearPantallaCompleta();
    this.crearAvisoGirar();
    this.vigilarTamano();
    // Después de que Phaser procese el toque (escucha en el canvas), lo leemos aquí
    window.addEventListener('pointerdown', e => this.alPulsar(e));
    window.addEventListener('pointermove', e => this.alMover(e));
    window.addEventListener('pointerup', e => this.alSoltar(e));
    window.addEventListener('pointercancel', () => this.cancelar());
  },

  // Al girar el móvil (sobre todo con el juego instalado en la pantalla de inicio), el navegador
  // tarda en dar el tamaño nuevo: se recalcula varias veces para que el juego ocupe toda la pantalla
  vigilarTamano() {
    const ajustar = () => [50, 300, 800].forEach(ms => setTimeout(() => { if (window.game && game.scale) game.scale.refresh(); }, ms));
    window.addEventListener('resize', ajustar);
    window.addEventListener('orientationchange', ajustar);
    if (window.visualViewport) visualViewport.addEventListener('resize', ajustar);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) ajustar(); });
    ajustar();
  },

  // ---------- Teclas simuladas (keyCode: 37-40 flechas, 69 E) ----------
  tecla(tipo, codigo, nombre) {
    const ev = new KeyboardEvent(tipo, { key: nombre, code: nombre, bubbles: true, cancelable: true });
    Object.defineProperty(ev, 'keyCode', { get: () => codigo });
    Object.defineProperty(ev, 'which', { get: () => codigo });
    window.dispatchEvent(ev);
  },

  pulsar(codigo, nombre, abajo) {
    if (!!this.pulsadas[codigo] === abajo) return;
    this.pulsadas[codigo] = abajo;
    this.tecla(abajo ? 'keydown' : 'keyup', codigo, nombre);
  },

  pulsarE() {
    this.pulsar(69, 'e', true);
    setTimeout(() => this.pulsar(69, 'e', false), 60);
  },

  soltarFlechas() {
    [[37, 'ArrowLeft'], [38, 'ArrowUp'], [39, 'ArrowRight'], [40, 'ArrowDown']].forEach(([c, n]) => this.pulsar(c, n, false));
  },

  // ---------- Qué hay debajo del dedo ----------
  escenaArriba() {
    if (!window.game || !game.scene) return null;
    const activas = game.scene.getScenes(true);
    return activas.length ? activas[activas.length - 1] : null;
  },

  esCaminable(escena) {
    return escena && ((typeof EscenaJugable !== 'undefined' && escena instanceof EscenaJugable) ||
      (typeof SuenoScene !== 'undefined' && escena instanceof SuenoScene));
  },

  tocaAlgo(escena) {
    try { return escena.input.hitTestPointer(game.input.activePointer).length > 0; } catch (e) { return false; }
  },

  enJuego(e) { return window.game && e.target === game.canvas; },

  // ---------- Gestos ----------
  alPulsar(e) {
    if (!this.enJuego(e) || this.toque) return;
    const escena = this.escenaArriba();
    const sobreAlgo = escena ? this.tocaAlgo(escena) : false;
    const x = game.scale.transformX(e.pageX);
    this.toque = {
      id: e.pointerId, x0: e.clientX, y0: e.clientY, t0: performance.now(), movido: false, sobreAlgo,
      joystick: !sobreAlgo && this.esCaminable(escena) && x < 640
    };
  },

  alMover(e) {
    const t = this.toque;
    if (!t || e.pointerId !== t.id) return;
    let dx = e.clientX - t.x0, dy = e.clientY - t.y0;
    if (Math.hypot(dx, dy) > 14) t.movido = true;
    if (!t.joystick || !t.movido) return;
    this.mostrarJoystick(t.x0, t.y0);
    const max = 60, d = Math.hypot(dx, dy);
    if (d > max) { dx = dx / d * max; dy = dy / d * max; }
    this.nudo.style.transform = `translate(${dx}px, ${dy}px)`;
    const zona = 16;
    this.pulsar(37, 'ArrowLeft', dx < -zona && Math.abs(dx) > Math.abs(dy) * 0.5);
    this.pulsar(39, 'ArrowRight', dx > zona && Math.abs(dx) > Math.abs(dy) * 0.5);
    this.pulsar(38, 'ArrowUp', dy < -zona && Math.abs(dy) > Math.abs(dx) * 0.5);
    this.pulsar(40, 'ArrowDown', dy > zona && Math.abs(dy) > Math.abs(dx) * 0.5);
  },

  alSoltar(e) {
    const t = this.toque;
    if (!t || e.pointerId !== t.id) return;
    this.toque = null;
    this.soltarFlechas();
    this.ocultarJoystick();
    // Un toque corto, sin arrastrar y sin botón debajo, es la tecla E
    const corto = performance.now() - t.t0 < 450;
    if (corto && !t.movido && !t.sobreAlgo) {
      const escena = this.escenaArriba();
      if (!escena || escena.sys.settings.key === 'movil' || escena.eligiendo) return;
      this.pulsarE();
    }
  },

  cancelar() {
    this.toque = null;
    this.soltarFlechas();
    this.ocultarJoystick();
  },

  // ---------- Joystick tenue (solo mientras se arrastra) ----------
  estilos() {
    const css = document.createElement('style');
    css.textContent = `
      html, body { touch-action: none; -webkit-user-select: none; user-select: none; overscroll-behavior: none; }
      .tc { position: fixed; z-index: 10; -webkit-tap-highlight-color: transparent; }
      .tc-joy { width: 120px; height: 120px; margin: -60px 0 0 -60px; border-radius: 50%; pointer-events: none;
        border: 2px solid rgba(229, 231, 235, 0.22); background: rgba(17, 24, 39, 0.12); display: none; }
      .tc-nudo { position: absolute; left: 50%; top: 50%; width: 46px; height: 46px; margin: -23px 0 0 -23px;
        border-radius: 50%; background: rgba(229, 231, 235, 0.28); }
      .tc-full { left: 50%; transform: translateX(-50%); top: 8px; padding: 6px 10px; border-radius: 8px; background: rgba(17, 24, 39, 0.5);
        color: #e5e7eb; font: 13px "Helvetica Neue", Helvetica, Arial, sans-serif; border: 1px solid rgba(229,231,235,0.3); }
      .tc-ayuda { left: 50%; top: 56px; transform: translateX(-50%); padding: 10px 16px; border-radius: 10px; pointer-events: none;
        background: rgba(17, 24, 39, 0.82); color: #e5e7eb; font: 15px "Helvetica Neue", Helvetica, Arial, sans-serif;
        transition: opacity 0.8s; text-align: center; white-space: nowrap; }
      .tc-girar { inset: 0; display: none; align-items: center; justify-content: center; text-align: center;
        background: #111827; color: #e5e7eb; font: 20px "Helvetica Neue", Helvetica, Arial, sans-serif; padding: 30px; z-index: 20; }
      @media (orientation: portrait) { .tc-girar { display: flex; } }
    `;
    document.head.appendChild(css);
  },

  crearJoystick() {
    this.base = document.createElement('div');
    this.base.className = 'tc tc-joy';
    this.nudo = document.createElement('div');
    this.nudo.className = 'tc-nudo';
    this.base.appendChild(this.nudo);
    document.body.appendChild(this.base);
  },

  mostrarJoystick(x, y) {
    if (this.base.style.display === 'block') return;
    this.base.style.left = x + 'px';
    this.base.style.top = y + 'px';
    this.base.style.display = 'block';
  },

  ocultarJoystick() {
    this.base.style.display = 'none';
    this.nudo.style.transform = '';
  },

  // Una explicación breve la primera vez que se juega en táctil
  ayudaInicial() {
    if (!this.activo || this.ayudaMostrada) return;
    this.ayudaMostrada = true;
    try { if (localStorage.getItem('aletheia_ayuda_tactil')) return; localStorage.setItem('aletheia_ayuda_tactil', '1'); } catch (e) { /* sin almacenamiento */ }
    const a = document.createElement('div');
    a.className = 'tc tc-ayuda';
    a.textContent = 'Arrastra en la mitad izquierda para moverte · Toca la pantalla para interactuar';
    document.body.appendChild(a);
    setTimeout(() => { a.style.opacity = '0'; }, 6000);
    setTimeout(() => a.remove(), 7000);
  },

  // Pantalla completa (Android y tabletas; el iPhone no la permite desde el navegador)
  crearPantallaCompleta() {
    const el = document.documentElement;
    if (!el.requestFullscreen) return;
    const b = document.createElement('div');
    b.className = 'tc tc-full';
    b.textContent = '⤢ Pantalla completa';
    document.body.appendChild(b);
    b.addEventListener('click', () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else el.requestFullscreen().then(() => { if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {}); }).catch(() => {});
    });
    document.addEventListener('fullscreenchange', () => { b.style.display = document.fullscreenElement ? 'none' : ''; });
  },

  crearAvisoGirar() {
    const a = document.createElement('div');
    a.className = 'tc tc-girar';
    a.textContent = 'Gira el móvil para jugar en horizontal.';
    document.body.appendChild(a);
  },

  // ---------- Textos más grandes en el móvil ----------
  // Se llama al montar el diálogo de cada escena
  ajustarDialogo(escena) {
    if (!this.activo) return;
    const grande = escena.registry.get('letraGrande');
    escena.textoDialogo.setFontSize(grande ? 40 : 36);
    if (escena.pista) escena.pista.setText('Toca ▸');
    if (escena.textosEleccion) {
      escena.textosEleccion.forEach((t, i) => t.setFontSize(32).setY(492 + i * 56));
      escena.textoPreguntaEleccion.setFontSize(28);
    }
    this.ayudaInicial();
  },

  // Texto del aviso de interacción: «E · abrir…» con teclado, «abrir…» con el dedo
  prefijo() { return this.activo ? 'Toca · ' : 'E · '; }
};

window.addEventListener('load', () => Tactil.iniciar());
