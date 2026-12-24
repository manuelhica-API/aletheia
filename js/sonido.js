// Sonido del juego: efectos y ambiente
//
// Todo suena desde el principio con sonidos generados aquí mismo (sin archivos).
// Los sonidos «físicos» (puertas, pasos, cajones...) y los ambientes se pueden sustituir
// por grabaciones reales: basta con poner un .mp3 con su nombre en assets/sonidos/
// (por ejemplo assets/sonidos/puerta_abrir.mp3). Si el archivo existe, suena ese;
// si no, suena el generado.

// Sonidos que se pueden sustituir por un archivo
const SONIDOS_ARCHIVO = [
  'paso', 'paso_madera', 'puerta_abrir', 'puerta_cerrar', 'pomo', 'taquilla_abrir', 'taquilla_cerrar',
  'cajon_abrir', 'cajon_cerrar', 'armario_abrir', 'armario_cerrar', 'ascensor', 'corredera',
  'papel', 'interruptor', 'llave', 'teclado', 'vibrar', 'megafonia',
  'ambiente_pasillo', 'ambiente_aula', 'ambiente_oficina', 'ambiente_patio', 'ambiente_azotea',
  'ambiente_piso', 'ambiente_noche', 'ambiente_departamento'
];

// Ambiente de cada escena (las pantallas de puzles mantienen el del lugar de donde vienen)
const AMBIENTE_ESCENA = {
  piso: 'piso', noche: 'noche', informe: 'noche',
  vestibulo: 'oficina', sala: 'oficina', documentos: 'oficina',
  pasillo: 'pasillo', recreo: 'pasillo', salida: 'pasillo',
  aula: 'aula', caverna: 'aula', departamento: 'departamento',
  patio: 'patio', azotea: 'azotea',
  mananaC3: 'piso', nocheC3: 'noche', aulaC3: 'aula', aulaFinC3: 'aula', departamentoC3: 'departamento', lengua: 'aula', archivo: 'departamento',
  mananaC4: 'piso', mirador: 'patio', cafeC4: 'departamento',
  historiaC4: 'aula', nexusC4: 'oficina', nocheC4: 'noche', finC4: 'piso',
  cafeC5: 'departamento', salonC5: 'oficina', nocheC5: 'noche', pauC5: 'aula', epilogoC5: 'patio'
};

// Frases de los diálogos que llevan sonido
const SONIDOS_TEXTO = [
  [/Bzz/, 'vibrar'],
  [/megafonía/i, 'megafonia'],
  [/puerta se abre/i, 'puerta_abrir'],
  [/llave entra/i, 'llave'],
  [/apaga el flexo|apaga la luz/i, 'interruptor']
];

const Sonido = {
  ctx: null,
  buffers: {},
  ambienteActual: null,
  nodosAmbiente: null,
  ajustes: { efectos: 1, ambiente: true },

  // ---------- Arranque ----------
  iniciar() {
    try {
      const guardado = JSON.parse(localStorage.getItem('conspiracion_sonido') || 'null');
      if (guardado) Object.assign(this.ajustes, guardado);
    } catch (e) { /* sin almacenamiento: ajustes por defecto */ }

    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    this.ctx = new Ctx();
    this.salida = this.ctx.createGain();
    this.salida.connect(this.ctx.destination);
    this.bus = this.ctx.createGain();             // efectos
    this.bus.connect(this.salida);
    this.busAmbiente = this.ctx.createGain();     // ambiente
    this.busAmbiente.connect(this.salida);
    this.aplicarAjustes();

    // El navegador no deja sonar nada hasta que el jugador toca una tecla o hace clic
    const despertar = () => { if (this.ctx.state !== 'running') this.ctx.resume(); };
    window.addEventListener('keydown', despertar);
    window.addEventListener('pointerdown', despertar);

    // Ruido blanco para soplos, roces y ambientes
    const n = this.ctx.sampleRate * 2;
    this.ruidoBlanco = this.ctx.createBuffer(1, n, this.ctx.sampleRate);
    const d = this.ruidoBlanco.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;

    this.cargarArchivos();
  },

  cargarArchivos() {
    SONIDOS_ARCHIVO.forEach(id => {
      fetch('assets/sonidos/' + id + '.mp3')
        .then(r => (r.ok ? r.arrayBuffer() : Promise.reject()))
        .then(datos => this.ctx.decodeAudioData(datos))
        .then(buffer => {
          this.buffers[id] = buffer;
          // Si ya estaba sonando el ambiente generado, se cambia por el archivo
          if (id === 'ambiente_' + this.ambienteActual) { const a = this.ambienteActual; this.ambienteActual = null; this.ambiente(a); }
        })
        .catch(() => {});
    });
  },

  // ---------- Ajustes (desde el móvil) ----------
  aplicarAjustes() {
    if (!this.ctx) return;
    this.bus.gain.value = this.ajustes.efectos;
    this.busAmbiente.gain.value = this.ajustes.ambiente ? Math.max(this.ajustes.efectos, 0.5) : 0;
    try { localStorage.setItem('conspiracion_sonido', JSON.stringify(this.ajustes)); } catch (e) { /* nada */ }
  },

  nombreVolumen() {
    return { 1: 'Alto', 0.6: 'Medio', 0.3: 'Bajo', 0: 'Apagado' }[this.ajustes.efectos] || 'Alto';
  },

  cambiarVolumen() {
    const pasos = [1, 0.6, 0.3, 0];
    this.ajustes.efectos = pasos[(pasos.indexOf(this.ajustes.efectos) + 1) % pasos.length];
    this.aplicarAjustes();
    this.play('confirmar');
  },

  cambiarAmbiente() {
    this.ajustes.ambiente = !this.ajustes.ambiente;
    this.aplicarAjustes();
  },

  // ---------- Reproducir ----------
  play(id, opciones = {}) {
    if (!this.ctx || this.ctx.state !== 'running' || !this.ajustes.efectos) return;
    const vol = opciones.vol === undefined ? 1 : opciones.vol;
    if (this.buffers[id]) {
      const s = this.ctx.createBufferSource();
      s.buffer = this.buffers[id];
      s.playbackRate.value = opciones.tono || (0.95 + Math.random() * 0.1);
      const g = this.ctx.createGain();
      g.gain.value = vol;
      s.connect(g).connect(this.bus);
      s.start();
      return;
    }
    const f = this.sint[id];
    if (f) f.call(this, this.ctx.currentTime, vol, opciones);
  },

  // Sonido de una línea de diálogo, si la frase lo pide
  sonidoDeTexto(texto) {
    const s = SONIDOS_TEXTO.find(([re]) => re.test(texto));
    if (s) this.play(s[1]);
  },

  // ---------- Piezas para generar sonidos ----------
  tono(t, frec, dur, { tipo = 'sine', vol = 0.1, ataque = 0.005, hasta = null, destino = null } = {}) {
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = tipo;
    o.frequency.setValueAtTime(frec, t);
    if (hasta) o.frequency.exponentialRampToValueAtTime(hasta, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + ataque);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(destino || this.bus);
    o.start(t);
    o.stop(t + dur + 0.05);
  },

  ruido(t, dur, { filtro = 'lowpass', frec = 1000, hasta = null, q = 1, vol = 0.1, ataque = 0.004, destino = null } = {}) {
    const s = this.ctx.createBufferSource();
    s.buffer = this.ruidoBlanco;
    const f = this.ctx.createBiquadFilter();
    f.type = filtro;
    f.frequency.setValueAtTime(frec, t);
    if (hasta) f.frequency.exponentialRampToValueAtTime(hasta, t + dur);
    f.Q.value = q;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + ataque);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(destino || this.bus);
    s.start(t, Math.random() * 1.5);
    s.stop(t + dur + 0.05);
  },

  // ---------- Sonidos generados ----------
  sint: {
    // Interfaz
    texto(t, v) { this.tono(t, 1250, 0.03, { vol: 0.025 * v }); },
    mover(t, v) { this.tono(t, 880, 0.025, { vol: 0.03 * v }); },
    confirmar(t, v) { this.tono(t, 660, 0.06, { vol: 0.05 * v, tipo: 'triangle' }); this.tono(t + 0.06, 990, 0.09, { vol: 0.05 * v, tipo: 'triangle' }); },
    aviso(t, v) { this.tono(t, 1046, 0.25, { vol: 0.04 * v, tipo: 'triangle' }); this.tono(t + 0.08, 1568, 0.35, { vol: 0.03 * v, tipo: 'triangle' }); },
    nota(t, v) { [784, 988, 1175].forEach((f, i) => this.tono(t + i * 0.08, f, 0.3, { vol: 0.04 * v, tipo: 'triangle' })); },
    objeto(t, v) { this.tono(t, 523, 0.08, { vol: 0.05 * v, tipo: 'triangle' }); this.tono(t + 0.07, 784, 0.18, { vol: 0.05 * v, tipo: 'triangle' }); },
    tapadera(t, v) { this.tono(t, 330, 0.15, { vol: 0.05 * v, tipo: 'triangle' }); this.tono(t + 0.13, 247, 0.3, { vol: 0.05 * v, tipo: 'triangle' }); },
    acierto(t, v) { this.tono(t, 784, 0.08, { vol: 0.05 * v, tipo: 'triangle' }); this.tono(t + 0.08, 1175, 0.2, { vol: 0.05 * v, tipo: 'triangle' }); },
    fallo(t, v) { this.tono(t, 220, 0.12, { vol: 0.05 * v, tipo: 'square', hasta: 196 }); this.tono(t + 0.12, 165, 0.22, { vol: 0.04 * v, tipo: 'square' }); },
    superado(t, v) { [523, 659, 784, 1046].forEach((f, i) => this.tono(t + i * 0.09, f, 0.35, { vol: 0.045 * v, tipo: 'triangle' })); },
    titulo(t, v) { this.tono(t, 196, 1.6, { vol: 0.05 * v, ataque: 0.4 }); this.tono(t, 294, 1.6, { vol: 0.03 * v, ataque: 0.5 }); },

    // Móvil
    movil_abrir(t, v) { this.tono(t, 2000, 0.015, { vol: 0.05 * v, tipo: 'square' }); this.tono(t + 0.03, 880, 0.08, { vol: 0.03 * v }); this.tono(t + 0.09, 1320, 0.12, { vol: 0.03 * v }); },
    movil_cerrar(t, v) { this.tono(t, 1320, 0.08, { vol: 0.03 * v }); this.tono(t + 0.07, 880, 0.12, { vol: 0.03 * v }); },
    toque(t, v) { this.tono(t, 2200, 0.012, { vol: 0.05 * v, tipo: 'square' }); },
    vibrar(t, v) {
      for (let i = 0; i < 2; i++) {
        this.tono(t + i * 0.32, 150, 0.22, { vol: 0.06 * v, tipo: 'square', ataque: 0.02 });
        this.ruido(t + i * 0.32, 0.22, { frec: 250, vol: 0.04 * v, ataque: 0.02 });
      }
    },
    megafonia(t, v) { [659, 523, 392].forEach((f, i) => this.tono(t + i * 0.45, f, 0.9, { vol: 0.05 * v, tipo: 'triangle', ataque: 0.01 })); },

    // Windows 95
    click95(t, v) { this.ruido(t, 0.02, { filtro: 'highpass', frec: 3000, vol: 0.06 * v }); },
    teclado(t, v) { for (let i = 0; i < 5; i++) this.ruido(t + i * 0.07 + Math.random() * 0.03, 0.02, { filtro: 'bandpass', frec: 2500, q: 2, vol: 0.06 * v }); },

    // Físicos
    paso(t, v, o) {
      const f = o.madera ? 260 : 420;
      this.ruido(t, 0.07, { frec: f * (0.9 + Math.random() * 0.2), vol: 0.09 * v, q: 2 });
    },
    paso_madera(t, v) { this.sint.paso.call(this, t, v, { madera: true }); },
    puerta_abrir(t, v) {
      this.ruido(t, 0.05, { filtro: 'highpass', frec: 2500, vol: 0.08 * v });       // picaporte
      this.tono(t + 0.06, 170, 0.45, { tipo: 'sawtooth', vol: 0.012 * v, hasta: 240, ataque: 0.1 }); // bisagra
      this.ruido(t + 0.06, 0.5, { filtro: 'bandpass', frec: 500, q: 0.7, vol: 0.03 * v, ataque: 0.15 });
    },
    puerta_cerrar(t, v) {
      this.ruido(t, 0.18, { frec: 180, vol: 0.25 * v, q: 1.5 });                    // golpe
      this.ruido(t + 0.02, 0.05, { filtro: 'highpass', frec: 2500, vol: 0.06 * v }); // pestillo
    },
    // El martillo de Nietzsche: lo hueco resuena largo y grave; lo lleno suena seco
    martillo_hueco(t, v) {
      this.ruido(t, 0.03, { filtro: 'highpass', frec: 2500, vol: 0.12 * v });
      [180, 271, 397].forEach((f, i) => this.tono(t + 0.005, f, 1.6 - i * 0.3, { tipo: 'sine', vol: (0.09 - i * 0.02) * v, hasta: f * 0.97 }));
      this.ruido(t, 0.9, { filtro: 'bandpass', frec: 260, q: 8, vol: 0.05 * v });
    },
    martillo_lleno(t, v) {
      this.ruido(t, 0.05, { filtro: 'bandpass', frec: 900, q: 2, vol: 0.18 * v });
      this.tono(t, 140, 0.12, { tipo: 'triangle', vol: 0.08 * v, hasta: 90 });
    },
    pomo(t, v) { for (let i = 0; i < 3; i++) this.ruido(t + i * 0.09, 0.04, { filtro: 'bandpass', frec: 1800, q: 3, vol: 0.12 * v }); },
    taquilla_abrir(t, v) {
      this.ruido(t, 0.04, { filtro: 'highpass', frec: 3000, vol: 0.08 * v });
      this.tono(t + 0.04, 620, 0.3, { tipo: 'triangle', vol: 0.025 * v });
      this.ruido(t + 0.04, 0.25, { filtro: 'bandpass', frec: 1400, q: 4, vol: 0.05 * v });
    },
    taquilla_cerrar(t, v) {
      this.ruido(t, 0.25, { filtro: 'bandpass', frec: 900, q: 2, vol: 0.18 * v });
      this.tono(t, 340, 0.45, { tipo: 'triangle', vol: 0.04 * v });
      this.tono(t, 517, 0.35, { tipo: 'triangle', vol: 0.02 * v });
    },
    cajon_abrir(t, v) { this.ruido(t, 0.32, { filtro: 'bandpass', frec: 700, hasta: 1300, q: 1.5, vol: 0.09 * v, ataque: 0.05 }); },
    cajon_cerrar(t, v) {
      this.ruido(t, 0.22, { filtro: 'bandpass', frec: 1200, hasta: 700, q: 1.5, vol: 0.08 * v, ataque: 0.04 });
      this.ruido(t + 0.22, 0.12, { frec: 250, vol: 0.18 * v });
    },
    armario_abrir(t, v) { this.ruido(t, 0.04, { filtro: 'highpass', frec: 2500, vol: 0.05 * v }); this.ruido(t + 0.04, 0.35, { filtro: 'bandpass', frec: 600, q: 1, vol: 0.03 * v, ataque: 0.1 }); },
    armario_cerrar(t, v) { this.ruido(t, 0.12, { frec: 300, vol: 0.14 * v }); },
    ascensor(t, v) {
      this.tono(t, 1318, 1.1, { vol: 0.05 * v, tipo: 'sine' });
      this.tono(t + 0.25, 1046, 1.3, { vol: 0.045 * v, tipo: 'sine' });
      this.ruido(t + 0.5, 0.9, { frec: 350, vol: 0.05 * v, ataque: 0.2 });
    },
    corredera(t, v) { this.ruido(t, 0.8, { frec: 500, vol: 0.05 * v, ataque: 0.25 }); },
    papel(t, v) { for (let i = 0; i < 3; i++) this.ruido(t + i * 0.06, 0.08, { filtro: 'highpass', frec: 2500 + i * 500, vol: 0.05 * v }); },
    interruptor(t, v) { this.ruido(t, 0.03, { filtro: 'bandpass', frec: 1500, q: 2, vol: 0.2 * v }); },
    despertador(t, v) {
      for (let k = 0; k < 2; k++) for (let i = 0; i < 4; i++) this.tono(t + k * 0.7 + i * 0.12, 2093, 0.07, { tipo: 'square', vol: 0.05 * v, ataque: 0.003 });
    },
    llave(t, v) {
      for (let i = 0; i < 3; i++) this.ruido(t + i * 0.05, 0.03, { filtro: 'bandpass', frec: 3200, q: 4, vol: 0.08 * v });
      this.ruido(t + 0.3, 0.06, { filtro: 'bandpass', frec: 1200, q: 2, vol: 0.15 * v });
    }
  },

  // ---------- Ambiente ----------
  ambienteDeEscena(clave) {
    if (clave in AMBIENTE_ESCENA) this.ambiente(AMBIENTE_ESCENA[clave]);
  },

  ambiente(id) {
    if (!this.ctx || id === this.ambienteActual) return;
    this.ambienteActual = id;
    const t = this.ctx.currentTime;

    // Fundido de salida del anterior
    if (this.nodosAmbiente) {
      const viejo = this.nodosAmbiente;
      viejo.gain.gain.setTargetAtTime(0, t, 0.4);
      setTimeout(() => { viejo.fuentes.forEach(f => { try { f.stop(); } catch (e) { /* ya parado */ } }); viejo.gain.disconnect(); clearInterval(viejo.reloj); }, 2500);
      this.nodosAmbiente = null;
    }
    if (!id) return;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0, t);
    gain.gain.setTargetAtTime(1, t + 0.3, 0.6);
    gain.connect(this.busAmbiente);
    const nodos = { gain, fuentes: [], reloj: null };
    this.nodosAmbiente = nodos;

    const archivo = this.buffers['ambiente_' + id];
    if (archivo) {
      const s = this.ctx.createBufferSource();
      s.buffer = archivo; s.loop = true;
      const g = this.ctx.createGain(); g.gain.value = 0.35;
      s.connect(g).connect(gain); s.start();
      nodos.fuentes.push(s);
      return;
    }

    // Ambientes generados: capas de ruido filtrado, algún zumbido y detalles sueltos
    const capa = (filtro, frec, q, vol, lfo = 0, prof = 0) => {
      const s = this.ctx.createBufferSource();
      s.buffer = this.ruidoBlanco; s.loop = true;
      const f = this.ctx.createBiquadFilter(); f.type = filtro; f.frequency.value = frec; f.Q.value = q;
      const g = this.ctx.createGain(); g.gain.value = vol;
      s.connect(f).connect(g).connect(gain);
      s.start(t, Math.random());
      nodos.fuentes.push(s);
      if (lfo) {
        const o = this.ctx.createOscillator(); o.frequency.value = lfo;
        const og = this.ctx.createGain(); og.gain.value = prof;
        o.connect(og).connect(g.gain); o.start(t);
        nodos.fuentes.push(o);
      }
      return f;
    };
    const zumbido = (frec, vol) => {
      const o = this.ctx.createOscillator(); o.frequency.value = frec;
      const g = this.ctx.createGain(); g.gain.value = vol;
      o.connect(g).connect(gain); o.start(t);
      nodos.fuentes.push(o);
    };
    const pajaros = () => {
      nodos.reloj = setInterval(() => {
        if (Math.random() < 0.45 && this.ctx.state === 'running') {
          const t0 = this.ctx.currentTime;
          const base = 2400 + Math.random() * 1200;
          const n = 2 + Math.floor(Math.random() * 3);
          for (let i = 0; i < n; i++) this.tono(t0 + i * 0.11, base, 0.07, { vol: 0.008, hasta: base * 1.25, destino: gain });
        }
      }, 2600);
    };

    ({
      pasillo: () => { capa('bandpass', 450, 0.8, 0.05, 0.23, 0.02); capa('bandpass', 900, 1.2, 0.02, 0.37, 0.012); },
      aula: () => { capa('bandpass', 500, 0.9, 0.025, 0.19, 0.01); zumbido(100, 0.003); },
      oficina: () => { capa('lowpass', 260, 0.7, 0.06); zumbido(120, 0.004); },
      departamento: () => {
        capa('lowpass', 220, 0.7, 0.035);
        nodos.reloj = setInterval(() => {   // el reloj de pared
          if (this.ctx.state === 'running') this.ruido(this.ctx.currentTime, 0.02, { filtro: 'bandpass', frec: 3500, q: 6, vol: 0.02, destino: gain });
        }, 1000);
      },
      patio: () => { capa('bandpass', 1100, 0.5, 0.018, 0.11, 0.008); capa('lowpass', 180, 0.7, 0.03); pajaros(); },
      azotea: () => { const f = capa('lowpass', 450, 1.2, 0.09, 0.09, 0.05); const o = this.ctx.createOscillator(); o.frequency.value = 0.07; const og = this.ctx.createGain(); og.gain.value = 250; o.connect(og).connect(f.frequency); o.start(t); nodos.fuentes.push(o); pajaros(); },
      piso: () => { capa('lowpass', 200, 0.7, 0.02); pajaros(); },
      sueno: () => {
        zumbido(55, 0.02); zumbido(82.4, 0.012); zumbido(110.5, 0.006);
        capa('bandpass', 700, 0.6, 0.02, 0.08, 0.015);
      },
      noche: () => { capa('lowpass', 160, 0.7, 0.018); zumbido(50, 0.006); zumbido(100, 0.003); }
    })[id]();
  }
};

Sonido.iniciar();
