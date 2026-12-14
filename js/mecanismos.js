// Puertas, taquillas, cajones y armarios que se abren y se cierran
//
// Cada mueble es un recorte del propio fondo: se tapa el hueco con un color oscuro y el recorte
// se mueve encima (gira sobre la bisagra, se desliza o sale hacia el jugador).
// Coordenadas en píxeles del fondo (2560 × 1440).

const MUEBLES = {
  pasillo: {
    puerta101: { tipo: 'puerta', x: 142, y: 271, w: 99, h: 175, bisagra: 'izq', hueco: 0x23262c },
    puerta2b: { tipo: 'puerta', x: 1230, y: 271, w: 100, h: 175, bisagra: 'izq', hueco: 0x23262c },
    taquilla214: { tipo: 'taquilla', x: 516, y: 302, w: 58, h: 176, bisagra: 'der', hueco: 0x2c3138 }
  },
  patio: {
    puerta: { tipo: 'puerta', x: 1231, y: 270, w: 98, h: 177, bisagra: 'izq', hueco: 0x2a2620 }
  },
  azotea: {
    puerta: { tipo: 'puerta', x: 1054, y: 332, w: 100, h: 165, bisagra: 'izq', hueco: 0x1c1d20 }
  },
  vestibulo: {
    ascensor: { tipo: 'corredera', x: 1176, y: 282, w: 208, h: 222, hueco: 0x8b9199, cabina: true },
    cristal: { tipo: 'corredera', x: 1155, y: 1098, w: 250, h: 200, hueco: 0xa8b2b8 }
  },
  departamento: {
    archivador: { tipo: 'cajon', x: 789, y: 486, w: 80, h: 55, hueco: 0x2b2f35, interior: 0x7c8289 },
    cajon: { tipo: 'cajon', x: 1504, y: 1059, w: 72, h: 45, hueco: 0x3a2618, interior: 0x8a6440 }
  },
  sala: {
    armario: { tipo: 'armario', x: 610, y: 502, w: 212, h: 65, hueco: 0x3b2a1c }
  }
};

// Puerta (o sonido) al ir de una escena a otra: SALIDAS[desde][hacia]
const SALIDAS = {
  piso: { vestibulo: { sonido: 'puerta' } },
  vestibulo: { sala: { mueble: 'ascensor', sonido: 'ascensor' } },
  sala: { documentos: { sonido: 'puerta' } },
  documentos: { rotulo: { sonido: 'puerta' } },
  pasillo: { aula: { mueble: 'puerta2b' } },
  caverna: { patio: { sonido: 'puerta' } },
  patio: { azotea: { mueble: 'puerta' } },
  azotea: { recreo: { mueble: 'puerta' } },
  recreo: { departamento: { mueble: 'puerta101' } },
  departamento: { rotulo: { sonido: 'puerta' } }
};

// Puerta que se cierra detrás de Alex al llegar: LLEGADAS[escena][de dónde viene]
const LLEGADAS = {
  vestibulo: { piso: 'cristal' },
  azotea: { patio: 'puerta' },
  salida: { departamento: 'puerta101' }
};

const Mecanismos = {
  ultimaSalida: null,   // { desde, cerrarAlLlegar }

  datos(escena, id) {
    const fondo = escena.claveFondo;
    return MUEBLES[fondo] && MUEBLES[fondo][id];
  },

  // Recorte del fondo convertido en textura (se crea una vez)
  textura(escena, fondo, id, m, sufijo = '', x = m.x, w = m.w) {
    const clave = 'mueble_' + fondo + '_' + id + sufijo;
    if (!escena.textures.exists(clave)) {
      const src = escena.textures.get(fondo).getSourceImage();
      const lienzo = escena.textures.createCanvas(clave, w, m.h);
      lienzo.context.imageSmoothingEnabled = false;
      lienzo.context.drawImage(src, x, m.y, w, m.h, 0, 0, w, m.h);
      lienzo.refresh();
    }
    return clave;
  },

  // Monta el mueble (cerrado) encima del fondo
  montar(escena, id) {
    escena.muebles = escena.muebles || {};
    if (escena.muebles[id]) return escena.muebles[id];
    const m = this.datos(escena, id);
    if (!m) return null;
    const fondo = escena.claveFondo;
    const prof = m.y + m.h - 2;
    const obj = { m, abierto: false, piezas: [] };

    obj.hueco = escena.add.rectangle(m.x, m.y, m.w, m.h, m.hueco).setOrigin(0).setDepth(prof).setVisible(false);

    if (m.tipo === 'puerta' || m.tipo === 'taquilla') {
      const izq = m.bisagra === 'izq';
      const hoja = escena.add.image(izq ? m.x : m.x + m.w, m.y, this.textura(escena, fondo, id, m)).setOrigin(izq ? 0 : 1, 0).setDepth(prof + 1);
      obj.piezas.push(hoja);
      if (m.tipo === 'taquilla') {   // estante y fondo de la taquilla
        obj.estante = escena.add.rectangle(m.x + 3, m.y + 40, m.w - 6, 4, 0x4b525c).setOrigin(0).setDepth(prof).setVisible(false);
      }
    } else if (m.tipo === 'armario') {
      const mitad = Math.floor(m.w / 2);
      obj.piezas.push(
        escena.add.image(m.x, m.y, this.textura(escena, fondo, id, m, '_i', m.x, mitad)).setOrigin(0, 0).setDepth(prof + 1),
        escena.add.image(m.x + m.w, m.y, this.textura(escena, fondo, id, m, '_d', m.x + mitad, m.w - mitad)).setOrigin(1, 0).setDepth(prof + 1)
      );
      obj.estante = escena.add.rectangle(m.x + 4, m.y + m.h / 2, m.w - 8, 3, 0x5a4330).setOrigin(0).setDepth(prof).setVisible(false);
    } else if (m.tipo === 'corredera') {
      const mitad = Math.floor(m.w / 2);
      const mascara = escena.make.graphics({ add: false }).fillRect(m.x, m.y, m.w, m.h).createGeometryMask();
      obj.piezas.push(
        escena.add.image(m.x, m.y, this.textura(escena, fondo, id, m, '_i', m.x, mitad)).setOrigin(0, 0).setDepth(prof + 1).setMask(mascara),
        escena.add.image(m.x + mitad, m.y, this.textura(escena, fondo, id, m, '_d', m.x + mitad, m.w - mitad)).setOrigin(0, 0).setDepth(prof + 1).setMask(mascara)
      );
      obj.mitad = mitad;
      if (m.cabina) {   // interior del ascensor: pared del fondo, pasamanos y suelo
        obj.estante = escena.add.graphics().setDepth(prof).setVisible(false);
        obj.estante.fillStyle(0xa3aab2).fillRect(m.x, m.y, m.w, m.h);
        obj.estante.fillStyle(0x7d848c).fillRect(m.x, m.y + m.h * 0.78, m.w, m.h * 0.22);
        obj.estante.fillStyle(0x5f6670).fillRect(m.x + 10, m.y + m.h * 0.5, m.w - 20, 5);
        obj.estante.fillStyle(0xe8eef2, 0.5).fillRect(m.x + m.w / 2 - 30, m.y + 6, 60, 4);
      }
    } else if (m.tipo === 'cajon') {
      obj.frente = escena.add.image(m.x, m.y, this.textura(escena, fondo, id, m)).setOrigin(0).setDepth(prof + 3);
      obj.caja = escena.add.graphics().setDepth(prof + 2).setVisible(false);
      obj.piezas.push(obj.frente);
    }
    escena.muebles[id] = obj;
    return obj;
  },

  abrir(escena, id, alTerminar = null, instantaneo = false) {
    const obj = this.montar(escena, id);
    if (!obj) { if (alTerminar) alTerminar(); return; }
    const m = obj.m;
    const dur = instantaneo ? 0 : (m.tipo === 'corredera' ? 650 : m.tipo === 'cajon' ? 260 : 320);
    obj.abierto = true;
    obj.hueco.setVisible(true);
    if (obj.estante) obj.estante.setVisible(true);
    if (!instantaneo) Sonido.play({ puerta: 'puerta_abrir', taquilla: 'taquilla_abrir', armario: 'armario_abrir', cajon: 'cajon_abrir', corredera: 'corredera' }[m.tipo]);

    const fin = () => { if (alTerminar) alTerminar(); };
    if (m.tipo === 'puerta' || m.tipo === 'taquilla' || m.tipo === 'armario') {
      // La hoja gira sobre la bisagra: se estrecha y se oscurece un poco
      escena.tweens.add({ targets: obj.piezas, scaleX: m.tipo === 'puerta' ? 0.16 : 0.22, duration: dur, ease: 'Sine.easeInOut', onComplete: fin });
      obj.piezas.forEach(p => p.setTint(0xb8b8b8));
    } else if (m.tipo === 'corredera') {
      escena.tweens.add({ targets: obj.piezas[0], x: m.x - obj.mitad + 6, duration: dur, ease: 'Sine.easeInOut' });
      escena.tweens.add({ targets: obj.piezas[1], x: m.x + m.w - 6, duration: dur, ease: 'Sine.easeInOut', onComplete: fin });
    } else if (m.tipo === 'cajon') {
      // El cajón sale hacia el jugador: el frente baja y se ve el interior con carpetas
      const sale = Math.round(m.h * 0.75);
      obj.caja.clear();
      obj.caja.fillStyle(m.interior).fillRect(m.x + 2, m.y + 4, m.w - 4, sale);
      [0xe8e1cf, 0xd9cfa8, 0xc9d3dc].forEach((c, i) => obj.caja.fillStyle(c).fillRect(m.x + 8 + i * 4, m.y + 6 + i * 5, m.w - 22, 4));
      obj.caja.fillStyle(0x000000, 0.25).fillRect(m.x + 2, m.y + 4, m.w - 4, 3);
      obj.caja.setVisible(true);
      obj.caja.y = -sale;
      escena.tweens.add({ targets: obj.frente, y: m.y + sale, duration: dur, ease: 'Sine.easeOut', onComplete: fin });
      escena.tweens.add({ targets: obj.caja, y: 0, duration: dur, ease: 'Sine.easeOut' });
    }
  },

  cerrar(escena, id, alTerminar = null) {
    const obj = escena.muebles && escena.muebles[id];
    if (!obj || !obj.abierto) { if (alTerminar) alTerminar(); return; }
    const m = obj.m;
    obj.abierto = false;
    const dur = m.tipo === 'corredera' ? 650 : m.tipo === 'cajon' ? 240 : 300;
    const sonido = { puerta: 'puerta_cerrar', taquilla: 'taquilla_cerrar', armario: 'armario_cerrar', cajon: 'cajon_cerrar', corredera: 'corredera' }[m.tipo];
    const fin = () => {
      obj.hueco.setVisible(false);
      if (obj.estante) obj.estante.setVisible(false);
      if (obj.caja) obj.caja.setVisible(false);
      obj.piezas.forEach(p => p.clearTint());
      if (m.tipo !== 'corredera' && m.tipo !== 'cajon') Sonido.play(sonido);
      if (alTerminar) alTerminar();
    };
    if (m.tipo === 'corredera' || m.tipo === 'cajon') Sonido.play(sonido);
    if (m.tipo === 'puerta' || m.tipo === 'taquilla' || m.tipo === 'armario') {
      escena.tweens.add({ targets: obj.piezas, scaleX: 1, duration: dur, ease: 'Sine.easeIn', onComplete: fin });
    } else if (m.tipo === 'corredera') {
      escena.tweens.add({ targets: obj.piezas[0], x: m.x, duration: dur, ease: 'Sine.easeInOut' });
      escena.tweens.add({ targets: obj.piezas[1], x: m.x + obj.mitad, duration: dur, ease: 'Sine.easeInOut', onComplete: fin });
    } else if (m.tipo === 'cajon') {
      escena.tweens.add({ targets: obj.frente, y: m.y, duration: dur, ease: 'Sine.easeIn', onComplete: fin });
      escena.tweens.add({ targets: obj.caja, y: -Math.round(m.h * 0.75), duration: dur, ease: 'Sine.easeIn' });
    }
  },

  // Al salir por una puerta: se abre (o suena) y después se cambia de escena
  alSalir(escena, destino, continuar) {
    const s = SALIDAS[escena.scene.key] && SALIDAS[escena.scene.key][destino];
    this.ultimaSalida = { desde: escena.scene.key, cerrar: !!s };
    if (!s) { continuar(); return; }
    if (s.mueble && this.datos(escena, s.mueble)) {
      if (s.sonido === 'ascensor') {
        Sonido.play('ascensor');
        escena.time.delayedCall(450, () => this.abrir(escena, s.mueble, () => escena.time.delayedCall(250, continuar)));
      } else {
        this.abrir(escena, s.mueble, () => escena.time.delayedCall(120, continuar));
      }
      return;
    }
    Sonido.play('puerta_abrir');
    escena.time.delayedCall(250, continuar);
  },

  // Al llegar: la puerta por la que se entra se cierra detrás (o solo suena)
  alLlegar(escena) {
    const u = this.ultimaSalida;
    this.ultimaSalida = null;
    if (!u) return;
    const id = LLEGADAS[escena.scene.key] && LLEGADAS[escena.scene.key][u.desde];
    if (id && this.datos(escena, id)) {
      this.abrir(escena, id, null, true);
      escena.time.delayedCall(550, () => this.cerrar(escena, id));
    } else if (u.cerrar) {
      escena.time.delayedCall(350, () => Sonido.play('puerta_cerrar', { vol: 0.8 }));
    }
  }
};
