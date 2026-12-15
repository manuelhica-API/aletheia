// «Tumba la carta»: minijuego opcional de la cafetería (capítulo 2).
// Cada carta es algo que creemos saber. Se tumba con la duda MÁS PEQUEÑA que basta:
// sentidos < sueño < genio maligno. Hay una carta que ninguna duda tumba.

const DUDAS = [
  { id: 'sentidos', nombre: 'Sentidos', texto: 'A veces engañan' },
  { id: 'sueno', nombre: 'Sueño', texto: 'No distingo si estoy despierto' },
  { id: 'genio', nombre: 'Genio maligno', texto: 'Me engaña hasta en lo evidente' },
  { id: 'resiste', nombre: 'Se queda en pie', texto: 'Ninguna duda la tumba' }
];
const NIVEL_DUDA = { sentidos: 0, sueno: 1, genio: 2, resiste: 3 };

const CARTAS_DUDA = [
  { texto: 'La torre del fondo es redonda.', duda: 'sentidos',
    porque: 'Vista de lejos: los sentidos ya engañan con eso. No hace falta más.' },
  { texto: 'El palo metido en el vaso de agua está torcido.', duda: 'sentidos',
    porque: 'Es una ilusión de los sentidos. Basta con la duda más pequeña.' },
  { texto: 'Ese que entra por la puerta del fondo es Dani.', duda: 'sentidos',
    porque: 'De lejos y de pasada: los sentidos se equivocan a menudo con eso.' },
  { texto: 'Estoy en la cafetería, con un bocadillo en la mano.', duda: 'sueno',
    porque: 'Los sentidos no fallan con algo tan cercano. Pero he soñado escenas así de vivas.' },
  { texto: 'Tengo manos y un cuerpo.', duda: 'sueno',
    porque: 'En sueños también creo tener manos. El sueño basta para dudarlo.' },
  { texto: 'Ahora mismo estoy despierto.', duda: 'sueno',
    porque: 'No hay señal segura para distinguir la vigilia del sueño.' },
  { texto: '2 + 3 = 5.', duda: 'genio',
    porque: 'Dormido o despierto, 2 + 3 son 5. Solo un genio que me engañe en todo lo tumba.' },
  { texto: 'Un cuadrado tiene cuatro lados.', duda: 'genio',
    porque: 'Resiste al sueño: es verdad soñando y despierto. Hace falta el genio maligno.' }
];
const CARTA_TRAMPA = { texto: 'Ahora mismo estoy dudando.', duda: 'resiste', trampa: true,
  porque: 'Si el genio me engaña, yo pienso. Si dudo de que dudo, sigo dudando. Esta no cae.' };

const Cartas = {
  // escena: EscenaJugable; alAcabar(puntos, total)
  abrir(escena, alAcabar) {
    const e = escena, P = 3500;
    const mazo = Phaser.Utils.Array.Shuffle(CARTAS_DUDA.slice()).concat([CARTA_TRAMPA]);
    const s = { i: 0, puntos: 0, esperando: false, fin: false, objs: [] };
    const anadir = o => { o.setScrollFactor(0); s.objs.push(o); return o; };
    const estilo = (tam, color) => ({ fontFamily: FUENTE, fontSize: tam + 'px', color });

    e.bloqueado = true;
    e.enCartas = true;
    if (e.pararAlex) e.pararAlex();
    e.aviso.setVisible(false);

    const fondo = anadir(e.add.rectangle(0, 0, 1280, 720, 0x0b0f1a, 0.95).setOrigin(0).setDepth(P).setInteractive());
    anadir(e.add.text(640, 40, 'TUMBA LA CARTA', estilo(26, '#fbbf24')).setOrigin(0.5).setDepth(P + 1).setLetterSpacing(4));
    const marcador = anadir(e.add.text(640, 78, '', estilo(20, '#9ca3af')).setOrigin(0.5).setDepth(P + 1));

    // La carta
    const carta = anadir(e.add.container(640, 250).setDepth(P + 2));
    const gc = e.add.graphics();
    gc.fillStyle(0x000000, 0.35).fillRoundedRect(-196, -116, 400, 240, 14);
    gc.fillStyle(0xf6efe0).fillRoundedRect(-200, -120, 400, 240, 14);
    gc.lineStyle(2, 0x8b6b4a).strokeRoundedRect(-188, -108, 376, 216, 10);
    const textoCarta = e.add.text(0, 0, '', { ...estilo(28, '#1f2430'), align: 'center', wordWrap: { width: 330 } }).setOrigin(0.5);
    const numCarta = e.add.text(-176, -100, '', estilo(16, '#8b6b4a'));
    carta.add([gc, textoCarta, numCarta]);

    // Las cuatro dudas
    const botones = DUDAS.map((d, k) => {
      const x = 190 + k * 300, y = 470;
      const caja = anadir(e.add.rectangle(x, y, 270, 92, 0x111827, 0.96).setStrokeStyle(2, 0x4b5563).setDepth(P + 1).setInteractive({ useHandCursor: true }));
      const t1 = anadir(e.add.text(x, y - 16, (k + 1) + ' · ' + d.nombre, estilo(24, '#f3f4f6')).setOrigin(0.5).setDepth(P + 2));
      const t2 = anadir(e.add.text(x, y + 20, d.texto, estilo(16, '#9ca3af')).setOrigin(0.5).setDepth(P + 2));
      caja.on('pointerover', () => { if (!s.esperando && !s.fin) caja.setStrokeStyle(2, 0xfbbf24); });
      caja.on('pointerout', () => caja.setStrokeStyle(2, 0x4b5563));
      caja.on('pointerdown', () => responder(k));
      return { caja, t1, t2 };
    });

    const comentario = anadir(e.add.text(640, 580, '', { ...estilo(22, '#e5e7eb'), align: 'center', wordWrap: { width: 1080 } }).setOrigin(0.5, 0).setDepth(P + 1));
    const seguir = anadir(e.add.text(1240, 690, '', estilo(20, '#9ca3af')).setOrigin(1, 0.5).setDepth(P + 1));
    const salirTxt = anadir(e.add.text(40, 690, 'Esc · dejarlo', estilo(18, '#6b7280')).setOrigin(0, 0.5).setDepth(P + 1).setInteractive({ useHandCursor: true }));
    salirTxt.on('pointerdown', () => cerrar(false));
    fondo.on('pointerdown', () => { if (s.esperando) siguiente(); });

    const teclas = ev => {
      if (ev.key === 'Escape') { cerrar(false); return; }
      if (s.esperando && (ev.key === 'e' || ev.key === 'E' || ev.key === 'Enter' || ev.key === ' ')) { siguiente(); return; }
      const n = parseInt(ev.key, 10);
      if (n >= 1 && n <= 4) responder(n - 1);
    };
    e.input.keyboard.on('keydown', teclas);

    function pintarMarcador() {
      marcador.setText('Carta ' + Math.min(s.i + 1, mazo.length) + ' de ' + mazo.length + '   ·   ' + String(s.puntos).replace('.', ',') + ' puntos');
    }

    function mostrarCarta() {
      const c = e.cartaActual = mazo[s.i];
      textoCarta.setText('«' + c.texto + '»');
      numCarta.setText(c.trampa ? '?' : String(s.i + 1));
      carta.setPosition(640, 250).setAngle(0).setAlpha(0).setScale(0.9);
      e.tweens.add({ targets: carta, alpha: 1, scale: 1, duration: 260, ease: 'Back.easeOut' });
      comentario.setText(s.i === 0
        ? 'Tumba cada carta con la duda más pequeña que baste. Si usas una más fuerte de la necesaria, cae igual, pero vale medio punto.'
        : '').setColor('#9ca3af');
      seguir.setText('');
      pintarMarcador();
    }

    function responder(k) {
      if (s.esperando || s.fin) return;
      const c = mazo[s.i], elegida = DUDAS[k].id;
      const nE = NIVEL_DUDA[elegida], nC = NIVEL_DUDA[c.duda];
      let titulo, color, puntos;
      if (elegida === c.duda) { puntos = 1; titulo = '¡Bien! '; color = '#86efac'; Sonido.play('acierto'); }
      else if (c.duda !== 'resiste' && elegida !== 'resiste' && nE > nC) { puntos = 0.5; titulo = 'Cae, pero es matar moscas a cañonazos. '; color = '#fcd34d'; Sonido.play('confirmar'); }
      else { puntos = 0; titulo = elegida === 'resiste' ? 'Esta sí se puede tumbar. ' : (c.duda === 'resiste' ? 'No cae. ' : 'Esa duda se queda corta. '); color = '#fca5a5'; Sonido.play('fallo'); }
      s.puntos += puntos;
      s.esperando = true;
      botones[k].caja.setStrokeStyle(3, Phaser.Display.Color.HexStringToColor(color).color);
      const buena = botones[DUDAS.findIndex(d => d.id === c.duda)];
      if (puntos < 1) buena.caja.setStrokeStyle(3, 0x86efac);

      // La carta cae si se ha tumbado; si no, tiembla y se queda
      if (c.duda !== 'resiste' && nE >= nC) {
        e.tweens.add({ targets: carta, angle: Phaser.Math.Between(-24, 24), y: 300, alpha: 0.25, duration: 420, ease: 'Quad.easeIn' });
      } else {
        e.tweens.add({ targets: carta, x: { from: 632, to: 648 }, duration: 60, yoyo: true, repeat: 3, onComplete: () => carta.setX(640) });
      }
      comentario.setText(titulo + c.porque).setColor(color);
      seguir.setText(s.i + 1 < mazo.length ? 'E · siguiente carta ▸' : 'E · ver resultado ▸');
      pintarMarcador();
    }

    function siguiente() {
      botones.forEach(b => b.caja.setStrokeStyle(2, 0x4b5563));
      s.esperando = false;
      s.i++;
      if (s.i < mazo.length) { mostrarCarta(); return; }
      resultado();
    }

    function resultado() {
      s.fin = true;
      botones.forEach(b => [b.caja, b.t1, b.t2].forEach(o => o.setVisible(false)));
      carta.setVisible(false);
      const p = String(s.puntos).replace('.', ',');
      const bien = s.puntos >= 7;
      anadir(e.add.text(640, 250, p + ' de ' + mazo.length, estilo(64, bien ? '#fbbf24' : '#e5e7eb')).setOrigin(0.5).setDepth(P + 1));
      comentario.setY(340).setColor('#d1d5db').setText(bien
        ? 'Sentidos, sueño, genio maligno: cada duda, más fuerte que la anterior. Y una carta que no cae con ninguna.'
        : 'Pista: los sentidos solo engañan con lo lejano o confuso; el sueño, con lo que tengo delante; las matemáticas solo caen con el genio maligno.');
      seguir.setText('E · volver ▸');
      s.esperando = false;
      if (bien) Sonido.play('superado');
      fondo.off('pointerdown');
      fondo.on('pointerdown', () => cerrar(true));
      e.input.keyboard.off('keydown', teclas);
      const fin = ev => { if (['e', 'E', 'Enter', ' ', 'Escape'].includes(ev.key)) { e.input.keyboard.off('keydown', fin); cerrar(true); } };
      e.input.keyboard.on('keydown', fin);
      s.quitarFin = () => e.input.keyboard.off('keydown', fin);
    }

    function cerrar(terminada) {
      if (s.cerrada) return;
      s.cerrada = true;
      e.input.keyboard.off('keydown', teclas);
      if (s.quitarFin) s.quitarFin();
      s.objs.forEach(o => o.destroy());
      e.enCartas = false;
      // Se espera un instante para que la tecla E no active otra cosa al cerrar
      e.time.delayedCall(150, () => {
        // Se «gastan» las pulsaciones pendientes para que no abran el móvil ni otro punto
        [e.teclaE, e.teclaEsc].forEach(t => { if (t) Phaser.Input.Keyboard.JustDown(t); });
        e.bloqueado = false;
        if (alAcabar) alAcabar(terminada ? s.puntos : null, mazo.length);
      });
    }

    mostrarCarta();
  }
};
