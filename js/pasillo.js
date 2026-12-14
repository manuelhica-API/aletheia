// Escena 6: el pasillo del instituto

class PasilloScene extends EscenaJugable {
  constructor() { super('pasillo'); }

  preload() {
    this.load.image('pasillo', 'assets/pasillo.png');
    this.cargarAlex();
    this.cargarPersonaje('carla', 'carla.png');
    this.cargarPersonaje('dani', 'dani.png');
  }

  create(datos) {
    this.prepararEscena('pasillo', 2560, 1440);

    this.zonas.push(
      new Phaser.Geom.Rectangle(10, 495, 2540, 170),    // pasillo horizontal
      new Phaser.Geom.Rectangle(1092, 495, 400, 520),   // pasillo de abajo, parte estrecha
      new Phaser.Geom.Rectangle(1030, 1000, 520, 440)   // pasillo de abajo, parte ancha
    );

    const vuelveDelCandado = datos && datos.tras === 'taquilla';
    if (vuelveDelCandado) this.crearAlex(544, 560, 'arriba');
    else this.crearAlex(1290, 1380, 'arriba');

    // Números de las taquillas de la izquierda (la 214 es la de Alex)
    [211, 212, 213, 214, 215, 216, 217].forEach((n, i) =>
      this.add.text(352 + i * 64, 296, String(n), {
        fontFamily: 'Helvetica, Arial, sans-serif', fontSize: '15px', fontStyle: 'bold', color: '#3a3f47'
      }).setOrigin(0.5).setAlpha(0.8));
    this.anadirPunto(544, 540, 90, this.registry.get('sabeTaquilla') ? 'abrir la taquilla 214' : 'mirar las taquillas', () => this.usarTaquilla());
    this.puntoTaquilla = this.puntos[this.puntos.length - 1];

    // Carla y Dani, junto al banco
    this.carla = this.anadirNPC('carla', 1700, 570, 'abajo');
    this.dani = this.anadirNPC('dani', 1830, 590, 'izquierda');
    this.anadirPunto(1700, 570, 120, 'hablar con Carla', () => this.hablarConCarla());
    this.anadirPunto(1830, 590, 110, 'hablar con Dani', () => this.hablarConCarla());

    // Puerta del aula 2.º B
    this.anadirPunto(1290, 520, 110, 'entrar en 2.º B', () => this.entrarEnClase());

    // Tablón de anuncios
    this.ponerTablon('tablon0', 0xf4f1e8, () => this.decir([
      'El tablón de anuncios. El horario de 2.º B, una excursión a Itálica, el club de debate: «Los jueves, en la biblioteca. Trae una opinión. Llévate otra».',
      'Y una hoja nueva de Jefatura de Estudios, con un logo que Alex conoce demasiado bien.',
      '«Proyecto piloto ATLAS. Presentación a las familias en septiembre. Con la colaboración de NEXUS».',
      'Alex: ¿NEXUS ya está aquí dentro? Irene no me dijo nada de esto.'
    ], () => this.registry.set('vioAtlas', true)));

    this.dibujarAyuda();

    if (vuelveDelCandado) {
      if (this.registry.get('objetivo')) this.ponerObjetivo(this.registry.get('objetivo'));
      if (this.registry.get('taquillaSuperada')) this.abrirTaquilla();
      else this.decir(['Alex: Ni idea. Ya lo pensaré.']);
    } else if (this.registry.get('pasilloHablado')) {
      this.ponerObjetivo(this.pendienteGuardar() ? 'Guarda las cosas de NEXUS en la taquilla 214.' : 'Entra en el aula 2.º B.');
    } else {
      this.decir(['Alex: El instituto. Huele exactamente igual que hace dos años.'], () =>
        this.ponerObjetivo('Encuentra el aula 2.º B.'));
    }
  }

  hablarConCarla() {
    if (this.registry.get('pasilloHablado')) {
      this.hablarCon(this.carla, ['Carla: Ha sonado el timbre. ¿No entras?']);
      return;
    }

    this.mirarHacia(this.dani, this.alex);
    this.hablarCon(this.carla, [
      'Carla: ¿Tú no eras ' + this.g('el', 'la') + ' de 2.º B del año pasado?',
      'Carla: Te vi en la lista de repetidores.',
      'Dani: (riéndose) Madre mía, otra vez tú. Qué pena repetir segundo.'
    ], () => this.elegir('¿Qué haces?', [
      ...(this.registry.get('tieneLista') ? [{
        texto: 'Saludarla por su nombre (la lista de clase)',
        accion: () => {
          this.cambiarRelacion('Carla', 1);
          this.cambiarTapadera(5);
          this.decir([
            'Alex: Hola, Carla. Sí, yo otra vez. Este año me toca tenerte de delegada.',
            'Carla se queda un segundo callada. Luego sonríe.',
            'Carla: Pues pórtate bien, que se lo apunto todo al tutor.',
            'Dani: Uy, que ' + this.g('el repetidor', 'la repetidora') + ' viene con los deberes hechos.'
          ], () => this.sonarTimbre());
        }
      }] : []),
      {
        texto: 'Contestarles en voz alta',
        accion: () => {
          this.cambiarRelacion('Dani', 1);
          this.decir([
            'Alex: Joder, con lo mal que lo pasé en segundo de Bachillerato para tener que repetir.',
            'Dani se ríe a carcajadas.',
            'Carla no se ríe. Te mira como si intentara recordar algo.'
          ], () => this.sonarTimbre());
        }
      },
      {
        texto: 'Murmurarlo para ti',
        accion: () => {
          this.registry.set('carlaSospecha', true);
          this.cambiarTapadera(-10);
          this.decir([
            'Alex (para sí): Joder, con lo mal que lo pasé en segundo de Bachillerato para tener que repetir.',
            'Nadie te oye. Pero Carla saca el móvil y escribe algo.'
          ], () => this.sonarTimbre());
        }
      }
    ]));
  }

  sonarTimbre() {
    this.registry.set('pasilloHablado', true);
    this.decir(['Suena el timbre.'], () => this.ponerObjetivo('Entra en el aula 2.º B.'));
  }

  // ---------- Taquilla 214 ----------
  // Cosas de NEXUS que Alex lleva encima y que le delatarían en clase
  cosasDeNexus() {
    const llevo = Estado.lista(this.registry, 'objetos');
    return ['tarjeta', 'movil_empresa', 'libreta'].filter(id => llevo.includes(id));
  }

  pendienteGuardar() { return this.cosasDeNexus().length > 0; }

  // «la tarjeta de acceso, el móvil de empresa y la libreta negra»
  enumerarCosas() {
    const art = { tarjeta: 'la', movil_empresa: 'el', libreta: 'la' };
    const n = this.cosasDeNexus().map(id => art[id] + ' ' + OBJETOS[id].nombre.toLowerCase());
    return n.length > 1 ? n.slice(0, -1).join(', ') + ' y ' + n[n.length - 1] : n[0];
  }

  // Alex recuerda de dónde sacó el número de la taquilla
  recordarNumero() {
    this.registry.set('sabeTaquilla', true);
    this.puntoTaquilla.texto = 'abrir la taquilla 214';
    return this.registry.get('tieneLista')
      ? 'Alex: En la lista de la impresora había un número junto a mi nombre: 214. Parecía el de una taquilla.'
      : 'Alex: En la ficha de matrícula ponía «Taquilla asignada: 214».';
  }

  usarTaquilla() {
    const r = this.registry;
    if (r.get('taquillaSuperada')) { this.abrirTaquilla(); return; }
    const lineas = [];
    if (!r.get('sabeTaquilla')) lineas.push('Una fila de taquillas numeradas, de la 211 a la 217.', this.recordarNumero());
    lineas.push('La 214 tiene un candado de combinación. Grabado en el metal, alguien ha dejado una pista.');
    this.decir(lineas, () => this.irA('candado', {
      combinacion: '399',
      pista: 'Pista grabada en el candado: «El año en que Atenas condenó a muerte a Sócrates» (a. C.)',
      pistaExtra: 'Fue pocos años después de que Atenas perdiera la Guerra del Peloponeso (404 a. C.).',
      clave: 'taquilla',
      atributo: 'ingenio',
      volverA: 'pasillo'
    }));
  }

  abrirTaquilla() {
    const r = this.registry;
    this.abrirMueble('taquilla214');
    if (!r.get('notaTaquilla')) {
      r.set('notaTaquilla', true);
      this.decir([
        'La taquilla se abre. Dentro hay una hoja doblada.',
        'Una nota a lápiz. La misma letra que la del USB:',
        '«' + this.g('Bienvenido', 'Bienvenida') + ' otra vez.»',
        'Alex: ...¿Otra vez?'
      ], () => { this.darObjeto('nota_taquilla'); this.guardarCosas(); });
      return;
    }
    this.guardarCosas();
  }

  guardarCosas() {
    const cosas = this.cosasDeNexus();
    if (!cosas.length) {
      this.decir(['Tu taquilla. Aquí siguen las cosas de NEXUS, a salvo de miradas.']);
      return;
    }
    const enumeracion = this.enumerarCosas();
    this.elegir('¿Guardas las cosas de NEXUS en la taquilla?', [
      {
        texto: 'Guardarlas aquí',
        accion: () => {
          cosas.forEach(id => {
            Estado.quitarDeLista(this.registry, 'objetos', id);
            Estado.anadirALista(this.registry, 'taquilla', id);
          });
          this.decir(['Alex deja al fondo de la taquilla: ' + enumeracion + '.',
            'Alex: Así, si alguien me registra la mochila, solo encontrará apuntes.'], () => {
            this.avisar('Guardado en la taquilla 214');
            if (this.registry.get('pasilloHablado')) this.ponerObjetivo('Entra en el aula 2.º B.');
          });
        }
      },
      { texto: 'Todavía no', accion: () => this.decir(['Alex: Luego. Pero antes de entrar en clase tendré que dejarlas aquí.']) }
    ]);
  }

  entrarEnClase() {
    if (!this.registry.get('pasilloHablado')) {
      this.decir(['Alex: Aún no ha sonado el timbre. Y esos dos de ahí me están mirando.']);
      return;
    }
    if (this.pendienteGuardar()) {
      this.decir([
        'Alex: Espera.',
        'Alex: Llevo encima ' + this.enumerarCosas() + '. Si alguien lo ve, se acabó la tapadera.',
        'Alex: Debería dejar las cosas de NEXUS en algún sitio.',
        this.registry.get('sabeTaquilla') ? 'Alex: La taquilla 214. Es la mía.' : this.recordarNumero()
      ], () => this.ponerObjetivo('Guarda las cosas de NEXUS en la taquilla 214.'));
      return;
    }
    this.irA('aula');
  }
}
