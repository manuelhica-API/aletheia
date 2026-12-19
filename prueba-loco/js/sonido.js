// Sonido de la escena, sintetizado en el navegador (sin archivos de audio).
// Ambientes que se encienden y se apagan con fundidos, y efectos sueltos.

const Sonido = {
  ctx: null,
  silenciado: false,
  ambientes: {},

  // Se llama con el primer toque o clic (los navegadores no dejan sonar antes)
  iniciar() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    const c = this.ctx = new C();
    this.salida = c.createGain();
    this.salida.gain.value = this.silenciado ? 0 : 0.9;
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -18; comp.ratio.value = 4;
    this.salida.connect(comp); comp.connect(c.destination);
    // Reverberación sencilla (respuesta al impulso generada)
    this.reverb = c.createConvolver();
    const largo = c.sampleRate * 2.6, ir = c.createBuffer(2, largo, c.sampleRate);
    for (let k = 0; k < 2; k++) {
      const d = ir.getChannelData(k);
      for (let i = 0; i < largo; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / largo, 2.8);
    }
    this.reverb.buffer = ir;
    this.envioReverb = c.createGain(); this.envioReverb.gain.value = 0.6;
    this.envioReverb.connect(this.reverb); this.reverb.connect(this.salida);
    // Ruido reutilizable
    const n = c.sampleRate * 2;
    this.ruidoBuf = c.createBuffer(1, n, c.sampleRate);
    const d = this.ruidoBuf.getChannelData(0);
    let b = 0;
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; b = 0.97 * b + 0.03 * w; d[i] = w * 0.6 + b * 3; }
  },

  alternar() {
    this.silenciado = !this.silenciado;
    if (this.salida) this.salida.gain.setTargetAtTime(this.silenciado ? 0 : 0.9, this.ctx.currentTime, 0.1);
    return !this.silenciado;
  },

  get t() { return this.ctx ? this.ctx.currentTime : 0; },

  // ---------- Piezas básicas ----------
  ruido(dur, { tipo = 'bandpass', frec = 1000, hasta = null, q = 1, vol = 0.2, ataque = 0.005, cuando = 0, reverb = 0 } = {}) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime + cuando;
    const s = c.createBufferSource(); s.buffer = this.ruidoBuf; s.loop = true;
    const f = c.createBiquadFilter(); f.type = tipo; f.Q.value = q;
    f.frequency.setValueAtTime(frec, t);
    if (hasta) f.frequency.exponentialRampToValueAtTime(hasta, t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + ataque);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(this.salida);
    if (reverb) { const r = c.createGain(); r.gain.value = reverb; g.connect(r); r.connect(this.envioReverb); }
    s.start(t, Math.random() * 1.5); s.stop(t + dur + 0.05);
  },

  tono(frec, dur, { tipo = 'sine', vol = 0.15, hasta = null, ataque = 0.005, cuando = 0, reverb = 0, filtro = null } = {}) {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime + cuando;
    const o = c.createOscillator(); o.type = tipo;
    o.frequency.setValueAtTime(frec, t);
    if (hasta) o.frequency.exponentialRampToValueAtTime(hasta, t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + ataque);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let nodo = o;
    if (filtro) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = filtro; o.connect(f); nodo = f; }
    nodo.connect(g); g.connect(this.salida);
    if (reverb) { const r = c.createGain(); r.gain.value = reverb; g.connect(r); r.connect(this.envioReverb); }
    o.start(t); o.stop(t + dur + 0.05);
  },

  // ---------- Ambientes (continuos, con volumen ajustable) ----------
  // Cada ambiente tiene una ganancia propia que se funde hacia el nivel pedido
  ambiente(nombre, nivel, segundos = 2) {
    if (!this.ctx) return;
    let a = this.ambientes[nombre];
    if (!a) { if (nivel <= 0) return; a = this.ambientes[nombre] = this['crear_' + nombre](); }
    a.gain.gain.cancelScheduledValues(this.t);
    a.gain.gain.setTargetAtTime(nivel, this.t, Math.max(0.05, segundos / 3));
    a.nivel = nivel;
  },

  nuevoAmbiente() {
    const g = this.ctx.createGain(); g.gain.value = 0; g.connect(this.salida);
    return { gain: g, nivel: 0 };
  },

  // El murmullo del mercado: muchas sílabas sueltas a distintas alturas
  crear_mercado() {
    const a = this.nuevoAmbiente(), c = this.ctx;
    const base = c.createBufferSource(); base.buffer = this.ruidoBuf; base.loop = true;
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 500; f.Q.value = 0.7;
    const gb = c.createGain(); gb.gain.value = 0.14;
    base.connect(f); f.connect(gb); gb.connect(a.gain); base.start();
    const silaba = () => {
      if (a.nivel > 0.01) {
        const t = c.currentTime, s = c.createBufferSource(); s.buffer = this.ruidoBuf;
        const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 4 + Math.random() * 4;
        bp.frequency.setValueAtTime(350 + Math.random() * 900, t);
        bp.frequency.linearRampToValueAtTime(300 + Math.random() * 900, t + 0.12);
        const g = c.createGain(); const v = 0.09 + Math.random() * 0.12;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09 + Math.random() * 0.12);
        s.connect(bp); bp.connect(g); g.connect(a.gain); s.start(t, Math.random()); s.stop(t + 0.3);
      }
      a.temp = setTimeout(silaba, 35 + Math.random() * 90);
    };
    silaba();
    // Pájaros de vez en cuando
    const pajaro = () => {
      if (a.nivel > 0.3 && this.ambientes.mercado === a) {
        const f0 = 2600 + Math.random() * 1800, n = 2 + Math.floor(Math.random() * 3);
        for (let i = 0; i < n; i++) this.tono(f0, 0.09, { hasta: f0 * (1.2 + Math.random() * 0.4), vol: 0.06 * a.nivel, cuando: i * 0.13, reverb: 0.3 });
      }
      a.temp2 = setTimeout(pajaro, 2500 + Math.random() * 5000);
    };
    pajaro();
    return a;
  },

  // La fuente: agua continua
  crear_fuente() {
    const a = this.nuevoAmbiente(), c = this.ctx;
    const s = c.createBufferSource(); s.buffer = this.ruidoBuf; s.loop = true;
    const f = c.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 1400;
    const f2 = c.createBiquadFilter(); f2.type = 'lowpass'; f2.frequency.value = 5200;
    const g = c.createGain(); g.gain.value = 0.11;
    s.connect(f); f.connect(f2); f2.connect(g); g.connect(a.gain); s.start();
    return a;
  },

  // Viento: ruido grave con ráfagas lentas
  crear_viento() {
    const a = this.nuevoAmbiente(), c = this.ctx;
    const s = c.createBufferSource(); s.buffer = this.ruidoBuf; s.loop = true;
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = 1.6;
    const lfo = c.createOscillator(); lfo.frequency.value = 0.13;
    const lg = c.createGain(); lg.gain.value = 260;
    lfo.connect(lg); lg.connect(f.frequency); lfo.start();
    const g = c.createGain(); g.gain.value = 0.22;
    s.connect(f); f.connect(g); g.connect(a.gain); s.start();
    return a;
  },

  // El mar: oleaje que sube y baja, y alguna gaviota
  crear_mar() {
    const a = this.nuevoAmbiente(), c = this.ctx;
    const s = c.createBufferSource(); s.buffer = this.ruidoBuf; s.loop = true;
    const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900;
    const g = c.createGain(); g.gain.value = 0.12;
    const lfo = c.createOscillator(); lfo.frequency.value = 0.12;
    const lg = c.createGain(); lg.gain.value = 0.09;
    lfo.connect(lg); lg.connect(g.gain); lfo.start();
    s.connect(f); f.connect(g); g.connect(a.gain); s.start();
    const gaviota = () => {
      if (this.ambientes.mar !== a) return;
      if (a.nivel > 0.2) {
        const f0 = 1500 + Math.random() * 500;
        for (let i = 0; i < 2 + Math.floor(Math.random() * 3); i++) this.tono(f0, 0.22, { hasta: f0 * 0.7, tipo: 'triangle', vol: 0.04 * a.nivel, cuando: i * 0.28, reverb: 0.5 });
      }
      a.temp = setTimeout(gaviota, 4000 + Math.random() * 7000);
    };
    a.temp = setTimeout(gaviota, 2000);
    return a;
  },

  // Zumbido grave, inquietante: dos osciladores casi iguales que «baten»
  crear_dron() {
    const a = this.nuevoAmbiente(), c = this.ctx;
    // Además de los graves, armónicos medios para que se oiga en el altavoz del móvil
    a.osc = [55, 55.7, 82.4, 110.3, 164.2].map((fr, i) => {
      const o = c.createOscillator(); o.type = i === 2 ? 'sine' : 'sawtooth'; o.frequency.value = fr;
      const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 520;
      const g = c.createGain(); g.gain.value = i === 2 ? 0.06 : i > 2 ? 0.035 : 0.05;
      o.connect(f); f.connect(g); g.connect(a.gain); o.start();
      return o;
    });
    return a;
  },

  // Latido (para el momento sin arriba ni abajo)
  crear_latido() {
    const a = this.nuevoAmbiente();
    const golpe = () => {
      if (this.ambientes.latido !== a) return;
      if (a.nivel > 0.01) {
        const v = a.nivel;
        this.tonoA(a.gain, 58, 0.16, 0.5 * v, 42); this.tonoA(a.gain, 52, 0.2, 0.35 * v, 38, 0.22);
        // El «toc» del latido, en frecuencias que el móvil sí reproduce
        this.tono(120, 0.14, { tipo: 'triangle', hasta: 70, vol: 0.35 * v });
        this.ruido(0.08, { tipo: 'lowpass', frec: 700, vol: 0.3 * v });
        this.tono(105, 0.16, { tipo: 'triangle', hasta: 62, vol: 0.25 * v, cuando: 0.22 });
        this.ruido(0.08, { tipo: 'lowpass', frec: 600, vol: 0.2 * v, cuando: 0.22 });
      }
      a.temp = setTimeout(golpe, 1050);
    };
    a.temp = setTimeout(golpe, 60);   // después de que el ambiente quede registrado
    return a;
  },

  tonoA(destino, frec, dur, vol, hasta, cuando = 0) {
    const c = this.ctx, t = c.currentTime + cuando;
    const o = c.createOscillator(); o.frequency.setValueAtTime(frec, t); o.frequency.exponentialRampToValueAtTime(hasta, t + dur);
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(destino); o.start(t); o.stop(t + dur + 0.05);
  },

  // Coro grave para el réquiem (acorde menor, voces ligeramente desafinadas)
  crear_coro() {
    const a = this.nuevoAmbiente(), c = this.ctx;
    [110, 130.8, 164.8, 220, 261.6].forEach((fr, i) => [0, 1].forEach(k => {
      const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = fr * (k ? 1.004 : 0.996);
      const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 700; f.Q.value = 3;
      const g = c.createGain(); g.gain.value = 0.018;
      o.connect(f); f.connect(g); g.connect(a.gain);
      const r = c.createGain(); r.gain.value = 0.5; g.connect(r); r.connect(this.envioReverb);
      o.start();
    }));
    return a;
  },

  // Desafina el dron (el mundo se tuerce)
  torcer(si) {
    const a = this.ambientes.dron;
    if (!a) return;
    a.osc.forEach((o, i) => o.detune.setTargetAtTime(si ? (i % 2 ? 60 : -45) : 0, this.t, 0.8));
  },

  // ---------- Efectos sueltos ----------
  paso(madera = false) { this.ruido(0.05, { frec: madera ? 900 : 1700 + Math.random() * 500, q: 0.7, vol: 0.5 }); },
  pasoLoco() { this.ruido(0.06, { frec: 1300 + Math.random() * 300, q: 0.8, vol: 0.55 }); },
  tic() { this.tono(1300, 0.03, { vol: 0.03 }); },
  elegir() { this.tono(660, 0.07, { vol: 0.05, tipo: 'triangle' }); this.tono(990, 0.1, { vol: 0.05, tipo: 'triangle', cuando: 0.06 }); },

  // Una voz: sílabas cortas con la «altura» del personaje
  voz(quien) {
    const alturas = { loco: [130, 0.15], vecina: [260, 0.1], tendero: [115, 0.12], caballero: [175, 0.1], profe: [150, 0.11], narrador: [0, 0],
      tribu_hombre: [105, 0.12], tribu_mujer: [230, 0.1], pensador: [95, 0.12], embalsamador: [140, 0.1], heraclito: [110, 0.12], platon: [125, 0.11],
      socrates: [118, 0.12], simmias: [165, 0.1], cebes: [150, 0.1], glaucon: [175, 0.1], carcelero: [100, 0.12], geometra: [135, 0.1],
      descartes_joven: [150, 0.1], descartes: [128, 0.11], genio: [72, 0.15],
      ortega: [140, 0.1], pintora: [240, 0.1], pastor: [98, 0.12], vendedor: [160, 0.11], astronomo: [120, 0.1] };
    const [f0, v] = alturas[quien] || [180, 0.09];
    if (!f0) return;
    const n = 3 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) {
      const f = f0 * (0.9 + Math.random() * 0.3);
      this.tono(f, 0.07, { tipo: 'sawtooth', vol: v, cuando: i * 0.085, filtro: 900 + Math.random() * 600 });
    }
  },

  // Un grito del loco: golpe grave + voz rasgada + eco
  grito() {
    this.tono(70, 0.9, { hasta: 38, vol: 0.35, reverb: 0.4 });
    this.ruido(0.5, { tipo: 'lowpass', frec: 900, hasta: 200, vol: 0.18, reverb: 0.5 });
    this.ruido(0.45, { frec: 900, hasta: 500, q: 1.5, vol: 0.25, reverb: 0.5 });
    for (let i = 0; i < 5; i++) this.tono(150 + Math.random() * 40, 0.12, { tipo: 'sawtooth', vol: 0.16, cuando: i * 0.09, filtro: 1600, reverb: 0.6 });
  },

  // Risas: «ja ja ja» de varias voces
  risas() {
    [[210, 0], [290, 0.15], [150, 0.32]].forEach(([f0, d]) => {
      const n = 4 + Math.floor(Math.random() * 3);
      for (let i = 0; i < n; i++) this.tono(f0 * (1 - i * 0.04), 0.09, { tipo: 'sawtooth', vol: 0.15, cuando: d + i * 0.15, filtro: 1300, reverb: 0.2 });
    });
  },

  // Barrido de aire (se borra el horizonte)
  barrido() {
    this.ruido(2.4, { frec: 200, hasta: 4200, q: 2.5, vol: 0.45, ataque: 1.2, reverb: 0.5 });
  },

  // El sol se suelta: caída grave y larga
  caidaSol() {
    this.tono(220, 3.5, { hasta: 45, vol: 0.18, ataque: 0.4, tipo: 'triangle', reverb: 0.6 });
    this.tono(330, 3.5, { hasta: 60, vol: 0.08, ataque: 0.6, tipo: 'sine', reverb: 0.6 });
  },

  // Crescendo invertido justo antes de perder el arriba y el abajo
  vertigo() {
    this.ruido(2.2, { tipo: 'highpass', frec: 300, hasta: 6000, vol: 0.22, ataque: 2.0, reverb: 0.3 });
    this.tono(90, 2.2, { hasta: 900, vol: 0.12, ataque: 2.0, tipo: 'sawtooth', filtro: 1600 });
    this.tono(60, 1.6, { hasta: 30, vol: 0.4, cuando: 2.1, reverb: 0.5 });
  },

  // Se enciende una farola
  farola() {
    this.ruido(0.35, { tipo: 'lowpass', frec: 900, hasta: 250, vol: 0.25 });
    this.tono(900, 0.6, { vol: 0.02, reverb: 0.4 });
  },

  // Campana de iglesia: parciales inarmónicos con caída larga
  campana(f0 = 196, vol = 0.12, cuando = 0) {
    [[0.5, 1], [1, 0.8], [1.19, 0.5], [1.56, 0.4], [2, 0.35], [2.66, 0.25], [3.01, 0.15]].forEach(([m, a], i) =>
      this.tono(f0 * m, 6 - i * 0.5, { vol: vol * a, cuando, ataque: 0.003, reverb: 0.7 }));
  },

  // Golpe grande («¡Dios ha muerto!»)
  golpe() {
    this.tono(55, 2.5, { hasta: 30, vol: 0.5, reverb: 0.8 });
    this.ruido(1.2, { tipo: 'lowpass', frec: 300, hasta: 60, vol: 0.3, reverb: 0.8 });
    this.ruido(1.0, { frec: 450, hasta: 150, q: 0.8, vol: 0.3, reverb: 0.8 });
    this.campana(98, 0.2, 0.05);
  },

  // Cristal que se rompe
  cristal() {
    this.ruido(0.08, { tipo: 'highpass', frec: 2500, vol: 0.5 });
    for (let i = 0; i < 22; i++) {
      const d = Math.random() * 0.6;
      this.tono(2500 + Math.random() * 5000, 0.05 + Math.random() * 0.15, { vol: 0.06 + Math.random() * 0.06, cuando: d, reverb: 0.3 });
      if (i % 3 === 0) this.ruido(0.04, { tipo: 'highpass', frec: 4000, vol: 0.15, cuando: d });
    }
    this.tono(120, 0.25, { hasta: 60, vol: 0.2 });
  },

  // Puerta pesada que se cierra
  puerta() {
    this.ruido(0.6, { tipo: 'lowpass', frec: 500, hasta: 120, vol: 0.25, reverb: 0.6 });
    this.tono(65, 0.8, { hasta: 40, vol: 0.4, reverb: 0.6 });
    this.ruido(0.3, { frec: 350, q: 1, vol: 0.3, reverb: 0.5 });
  },

  // Trueno lejano: chasquido y retumbo largo
  trueno() {
    this.ruido(0.35, { tipo: 'lowpass', frec: 1800, hasta: 400, vol: 0.5, reverb: 0.6 });
    this.ruido(3.8, { tipo: 'lowpass', frec: 420, hasta: 70, vol: 0.55, ataque: 0.25, reverb: 0.9 });
    this.ruido(2.6, { frec: 220, hasta: 90, q: 0.7, vol: 0.4, ataque: 0.4, cuando: 0.3, reverb: 0.8 });
    this.tono(48, 3.2, { hasta: 30, vol: 0.4, ataque: 0.3 });
  },

  // Una vela que se apaga: soplo corto
  vela() {
    this.ruido(0.35, { tipo: 'bandpass', frec: 900, hasta: 300, q: 0.8, vol: 0.22, ataque: 0.04 });
    this.tono(700, 0.25, { hasta: 420, vol: 0.03, reverb: 0.5 });
  },

  // La brújula cambia de dirección
  giro() {
    this.ruido(0.5, { frec: 400, hasta: 2600, q: 2, vol: 0.3, ataque: 0.2 });
    this.tono(180, 0.5, { hasta: 360, tipo: 'triangle', vol: 0.12, ataque: 0.15 });
  },

  // Fuego de campamento: un rumor grave que respira, un siseo suave y chasquidos sueltos.
  // Los chasquidos se generan una vez en dos bucles de distinta duración, para que no se note la repetición.
  crear_fuego() {
    const a = this.nuevoAmbiente(), c = this.ctx, sr = c.sampleRate;
    // Rumor: ruido grave filtrado, con un volumen que sube y baja como las llamas
    const s = c.createBufferSource(); s.buffer = this.ruidoBuf; s.loop = true;
    const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 260; f.Q.value = 0.5;
    const g = c.createGain(); g.gain.value = 0.5;
    [[0.37, 0.12], [0.91, 0.08], [2.3, 0.05]].forEach(([fr, prof]) => {
      const o = c.createOscillator(); o.frequency.value = fr;
      const og = c.createGain(); og.gain.value = prof;
      o.connect(og); og.connect(g.gain); o.start();
    });
    s.connect(f); f.connect(g); g.connect(a.gain); s.start();
    // Siseo de la madera: muy suave, solo agudos
    const h = c.createBufferSource(); h.buffer = this.ruidoBuf; h.loop = true; h.playbackRate.value = 1.3;
    const hf = c.createBiquadFilter(); hf.type = 'highpass'; hf.frequency.value = 3500;
    const hg = c.createGain(); hg.gain.value = 0.025;
    h.connect(hf); hf.connect(hg); hg.connect(a.gain); h.start();
    // Respiración de las llamas: un soplo medio que ondula
    const r = c.createBufferSource(); r.buffer = this.ruidoBuf; r.loop = true; r.playbackRate.value = 0.8;
    const rf = c.createBiquadFilter(); rf.type = 'bandpass'; rf.frequency.value = 650; rf.Q.value = 0.7;
    const rg = c.createGain(); rg.gain.value = 0.06;
    [[0.53, 0.03], [1.7, 0.02]].forEach(([fr, prof]) => {
      const o = c.createOscillator(); o.frequency.value = fr;
      const og = c.createGain(); og.gain.value = prof;
      o.connect(og); og.connect(rg.gain); o.start();
    });
    r.connect(rf); rf.connect(rg); rg.connect(a.gain); r.start();
    // Chispazos: muchos crujidos diminutos y agudos, a ritmo irregular (nada de golpes graves)
    const chispas = (seg) => {
      const n = Math.floor(sr * seg), buf = c.createBuffer(1, n, sr), d = buf.getChannelData(0);
      let t = Math.random() * 0.2;
      while (t < seg) {
        const rafaga = Math.random() < 0.35 ? 2 + Math.floor(Math.random() * 6) : 1;
        let tt = t;
        for (let k = 0; k < rafaga; k++) {
          const p0 = Math.floor(tt * sr), largo = Math.floor(sr * (0.0003 + Math.random() * 0.0012));
          const amp = 0.15 + Math.pow(Math.random(), 2) * 0.6;
          for (let q = 0; q < largo && p0 + q < n; q++) d[p0 + q] += (Math.random() * 2 - 1) * amp * Math.exp(-q / (largo * 0.3));
          tt += 0.004 + Math.random() * 0.03;
        }
        t += 0.02 + -Math.log(Math.random()) * 0.16;
      }
      return buf;
    };
    [2.9, 4.3].forEach((seg, k) => {
      const b = c.createBufferSource(); b.buffer = chispas(seg); b.loop = true;
      b.playbackRate.value = k ? 0.93 : 1.07;
      const bf = c.createBiquadFilter(); bf.type = 'highpass'; bf.frequency.value = 1800;
      const bg = c.createGain(); bg.gain.value = 0.14;
      b.connect(bf); bf.connect(bg); bg.connect(a.gain); b.start(this.t + Math.random());
    });
    return a;
  },

  // Canto del gallo («del positivismo»)
  gallo() {
    [[620, 0, 0.12], [880, 0.14, 0.12], [990, 0.3, 0.45], [700, 0.78, 0.25]].forEach(([f, c, d]) =>
      this.tono(f, d, { tipo: 'sawtooth', vol: 0.08, cuando: c, hasta: f * 0.92, filtro: 2200, reverb: 0.3 }));
  },

  // Vendas que se enrollan
  venda() { this.ruido(0.18, { frec: 2400, hasta: 900, q: 1.2, vol: 0.25 }); },

  // Algo que se reconoce: un acorde que se resuelve
  alivio() { [392, 494, 587].forEach((f, i) => this.tono(f, 0.6, { tipo: 'triangle', vol: 0.05, cuando: i * 0.06, reverb: 0.3 })); },

  // Algo que se vuelve extraño: dos notas que no se resuelven
  extranar() { [415, 440].forEach((f, i) => this.tono(f, 0.9, { tipo: 'sine', vol: 0.06, cuando: i * 0.05, reverb: 0.5 })); },

  // Apagar todos los ambientes poco a poco
  callar(segundos = 2) { Object.keys(this.ambientes).forEach(k => this.ambiente(k, 0, segundos)); }
};
