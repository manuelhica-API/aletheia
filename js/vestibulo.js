// Escena 2: el vestíbulo de NEXUS

class VestibuloScene extends EscenaJugable {
  constructor() { super('vestibulo'); }

  preload() {
    this.load.image('vestibulo', 'assets/vestibulo.png');
    this.cargarAlex();
    this.cargarPersonaje('lucas', 'lucas.png');
  }

  create(datos) {
    this.prepararEscena('vestibulo', 2560, 1440);

    // Suelo
    this.zonas.push(new Phaser.Geom.Rectangle(545, 525, 1490, 550));

    // Muebles que no se pueden atravesar
    [
      [625, 585, 335, 435],   // mostrador de recepción
      [1035, 895, 170, 150],  // torno izquierdo
      [1370, 895, 175, 150],  // torno derecho
      [1505, 470, 105, 95],   // planta junto al ascensor
      [1660, 720, 295, 185],  // sofá
      [1565, 760, 85, 130],   // planta izquierda del sofá
      [1960, 740, 80, 150],   // planta derecha del sofá
      [1705, 915, 205, 110]   // mesita
    ].forEach(([x, y, w, h]) => this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, w, h)));

    // Lucas Ferrer, delante del mostrador
    this.lucas = this.anadirNPC('lucas', 1050, 760, 'abajo');
    this.anadirPunto(1050, 760, 120, 'hablar con Lucas', () => this.hablarConLucas());

    // Cosas con las que interactuar
    this.anadirPunto(1290, 600, 110, 'llamar al ascensor', () => this.usarAscensor());
    this.anadirPunto(820, 560, 110, 'mirar la pantalla', () => this.mirarPantalla());
    this.crearPantalla();
    this.anadirPunto(1810, 1060, 110, 'mirar el sofá', () =>
      this.decir(['Alex: Un sofá para las visitas. Apuesto a que nadie se sienta nunca.']));
    this.anadirPunto(2010, 700, 100, 'abrir la puerta', () => {
      Sonido.play('pomo');
      this.decir(['Alex: La puerta de la escalera. Cerrada con tarjeta.']);
    });

    const vuelveDelAscensor = datos && datos.tras === 'ascensor';

    if (vuelveDelAscensor) {
      this.crearAlex(1290, 620, 'arriba');
    } else {
      this.crearAlex(1290, 1060, 'arriba');
    }

    this.dibujarAyuda();

    if (vuelveDelAscensor) {
      this.desbloquearNotas(['autor_nietzsche', 'perspectivismo', 'autor_ortega', 'circunstancia']);
      if (this.registry.get('ascensorSuperada')) {
        this.decir(['Las puertas del ascensor se abren.', 'Alex: Planta 4. Allá vamos.'], () =>
          this.irA('sala'));
      } else {
        this.decir(['Alex: Genial. Ni el ascensor se fía de mí.'], () =>
          this.ponerObjetivo('Vuelve a intentarlo en el ascensor.'));
      }
    } else if (this.registry.get('lucasHablado')) {
      this.ponerObjetivo('Sube a la planta 4 en el ascensor.');
    } else {
      this.decir(['Alex: Así que esto es NEXUS. Ese de recepción debe de ser Lucas Ferrer.'], () =>
        this.ponerObjetivo('Habla con Lucas Ferrer en recepción.'));
    }
  }

  // ---------- Lucas ----------
  // ---------- Pantalla de NEXUS en la pared ----------
  // Interior del cristal en el fondo: de (688, 267) a (942, 398)
  crearPantalla() {
    const x = 690, y = 269, w = 250, h = 127;
    this.pantalla = { x, y, w, h, cx: x + w / 2, cy: y + h / 2 };
    this.pantallaFondo = this.add.rectangle(x, y, w, h, 0x0e1a2b).setOrigin(0);
    this.pantallaCapa = this.add.container(0, 0);
    this.diapositivaPantalla(0);
  }

  // Diapositivas del anuncio (la 0 es la que se ve siempre)
  diapositivaPantalla(n) {
    const p = this.pantalla;
    this.pantallaCapa.removeAll(true);
    const sans = 'Helvetica, Arial, sans-serif';
    const t = (dy, texto, tam, color = '#e8eef5', extra = {}) => {
      const o = this.add.text(p.cx, p.cy + dy, texto, Object.assign({
        fontFamily: sans, fontSize: tam + 'px', color, align: 'center', wordWrap: { width: p.w - 24 }
      }, extra)).setOrigin(0.5);
      this.pantallaCapa.add(o);
      return o;
    };
    const fondos = [0x0e1a2b, 0x0b0b0f, 0x0b0b0f, 0xf2f2ef, 0x0b0b0f, 0x0e1a2b];
    this.pantallaFondo.setFillStyle(fondos[n]);
    if (n === 0) { t(-12, 'NEXUS', 30, '#e8eef5', { fontStyle: 'bold', letterSpacing: 6 }); t(22, 'Pensamos contigo.', 14, '#8fb0d6'); }
    if (n === 1) { t(-14, 'NEXUS presenta', 13, '#9aa3ad'); t(14, 'ATLAS', 38, '#ffffff', { fontStyle: 'bold', letterSpacing: 8 }); }
    if (n === 2) { t(0, 'La inteligencia artificial\nmás avanzada jamás creada.', 15, '#ffffff'); }
    if (n === 3) {
      t(-34, 'Escribe tus trabajos.', 14, '#1c1c1e');
      t(-8, 'Elige tus estudios.', 14, '#1c1c1e');
      t(18, 'Responde por ti.', 14, '#1c1c1e', { fontStyle: 'bold' });
      t(44, 'Ya no tendrás que pensarlo dos veces.', 10, '#6b7280');
    }
    if (n === 4) { t(-10, 'ATLAS', 22, '#ffffff', { fontStyle: 'bold', letterSpacing: 6 }); t(20, 'En todos los institutos\na partir de septiembre.', 12, '#c9d3df'); }
    if (n === 5) { t(-12, 'NEXUS', 30, '#e8eef5', { fontStyle: 'bold', letterSpacing: 6 }); t(22, 'Pensamos por ti.', 14, '#8fb0d6'); }
  }

  mirarPantalla() {
    this.registry.set('vioAtlas', true);
    if (this.vistoAnuncio) {
      this.decir(['La pantalla vuelve a mostrar el logo de NEXUS.', 'Alex: «Pensamos contigo.» Ya. O por ti.']);
      return;
    }
    this.decir(['La pantalla muestra el logo de NEXUS y una frase: «Pensamos contigo.»', 'Alex: ...O por mí.'], () => {
      // La cámara se acerca a la pantalla y empieza un anuncio
      this.bloqueado = true;
      this.pararAlex();
      this.objetivo.setVisible(false);
      this.cameras.main.stopFollow();
      this.cameras.main.pan(this.pantalla.cx, this.pantalla.cy + 90, 700, 'Sine.easeInOut');
      const duraciones = [1700, 2000, 2600, 2300, 2300];
      let espera = 900;
      [1, 2, 3, 4, 5].forEach((n, i) => {
        this.time.delayedCall(espera, () => {
          this.pantallaCapa.setAlpha(0);
          this.diapositivaPantalla(n);
          this.tweens.add({ targets: this.pantallaCapa, alpha: 1, duration: 250 });
        });
        espera += duraciones[i];
      });
      this.time.delayedCall(espera, () => {
        this.bloqueado = false;
        this.decir([
          'Alex: «Responde por ti.» Qué detalle.',
          'Alex: Y en septiembre, en todos los institutos. Menudo negocio.',
          'Alex: Primer día de becario y ya me están vendiendo el futuro.'
        ], () => {
          this.vistoAnuncio = true;
          this.diapositivaPantalla(0);
          this.cameras.main.pan(this.alex.x, this.alex.y, 500, 'Sine.easeInOut', false, (cam, avance) => {
            if (avance === 1) cam.startFollow(this.alex, true, 0.12, 0.12);
          });
          if (this.registry.get('objetivo')) this.objetivo.setVisible(true);
        });
      });
    });
  }

  hablarConLucas() {
    if (this.registry.get('lucasHablado')) {
      this.hablarCon(this.lucas, ['Lucas: El ascensor está ahí delante. Planta 4. No la hagas esperar.']);
      return;
    }

    this.hablarCon(this.lucas, [
      'Lucas: ¿Alex? Llegas justo. Da igual, escucha.',
      'Lucas: Eres ' + this.g('becario', 'becaria') + '. Te pagamos lo justo para que no te quejes y lo justo para que no te vayas.'
    ], () => this.elegir('¿Qué le contestas?', [
      {
        texto: 'Gracias por la oportunidad.',
        accion: () => {
          this.cambiarRelacion('Lucas', 1);
          this.decir(['Alex: Gracias por la oportunidad.', 'Lucas: Vaya. ' + this.g('Uno educado', 'Una educada') + '. Eso aquí escasea.'],
            () => this.lucasHablaDeIrene());
        }
      },
      {
        texto: '¿Y cuánto es exactamente «lo justo»?',
        accion: () => {
          this.decir(['Alex: ¿Y cuánto es exactamente «lo justo»?', 'Lucas: Lo que pone en tu contrato. Léelo.'],
            () => this.lucasHablaDeIrene());
        }
      },
      {
        texto: 'Qué motivador.',
        accion: () => {
          this.cambiarRelacion('Lucas', -1);
          this.decir(['Alex: Qué motivador.', 'Lucas apunta algo en su tablet sin levantar la vista.'],
            () => this.lucasHablaDeIrene());
        }
      }
    ]));
  }

  lucasHablaDeIrene() {
    const aciertos = this.registry.get('nexusAciertos') || 0;
    const lineas = aciertos >= 3
      ? ['Lucas: Irene ha visto tu prueba. Dice que no está mal.',
         'Lucas: Pero ella no se fía de nadie. Te hará dos preguntas más en el ascensor.']
      : ['Lucas: Irene ha visto tu prueba. Dice que necesitas refuerzo.',
         'Lucas: Si quieres subir a su planta, tendrás que demostrarle lo contrario. Te espera en el ascensor.'];
    lineas.push('Lucas: Planta 4. Y no la hagas esperar.');

    this.decir(lineas, () => {
      this.registry.set('lucasHablado', true);
      this.ponerObjetivo('Sube a la planta 4 en el ascensor.');
    });
  }

  // ---------- Ascensor (Puzzle 2) ----------
  usarAscensor() {
    if (!this.registry.get('lucasHablado')) {
      this.decir(['Alex: El ascensor pide una tarjeta. Mejor hablo antes con recepción.']);
      return;
    }
    this.decir(['La pantalla del ascensor se enciende: «Identificación por voz. Responda a dos preguntas.»'], () =>
      this.irA('prueba', {
        titulo: 'NEXUS · Control de acceso · Planta 4',
        preguntas: PREGUNTAS_IRENE,
        minimo: 2,
        textoAprobado: 'Acceso concedido. Planta 4.',
        textoSuspenso: 'Acceso denegado.',
        atributo: 'teoria',
        clave: 'ascensor',
      hora: '9:31',
        volverA: 'vestibulo'
      }));
  }
}
