// Escena 4: la sala de documentos de NEXUS (planta 3) · La identidad falsa

const NOMBRES_FALSOS = {
  chico: ['Daniel Ruiz', 'Hugo Navarro', 'Pablo Vega'],
  chica: ['Lucía Ruiz', 'Marta Navarro', 'Paula Vega']
};

class DocumentosScene extends EscenaJugable {
  constructor() { super('documentos'); }

  preload() {
    this.load.image('documentos', 'assets/documentos.png');
    this.cargarAlex();
    this.cargarPersonaje('marcos', 'marcos.png');
  }

  create(datos) {
    this.prepararEscena('documentos', 2560, 1440);

    // Suelo
    this.zonas.push(new Phaser.Geom.Rectangle(650, 550, 1275, 735));

    // Muebles
    [
      [655, 235, 505, 305],   // estanterías
      [1265, 325, 190, 225],  // fotocopiadora
      [1485, 350, 325, 200],  // mesa de la impresora
      [1810, 560, 125, 460],  // archivador
      [920, 715, 730, 215],   // mesa de trabajo
      [1160, 600, 100, 120],  // silla
      [1065, 900, 445, 325],  // fondo de fotos
      [1245, 1150, 90, 135],  // taburete
      [650, 885, 100, 190]    // papeleras
    ].forEach(([x, y, w, h]) => this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, w, h)));

    // Marcos, junto a la mesa
    this.marcos = this.anadirNPC('marcos', 1740, 780, 'izquierda');
    this.anadirPunto(1740, 780, 130, 'hablar con Marcos', () => this.hablarConMarcos());

    // Detalles
    this.anadirPunto(900, 600, 110, 'mirar las estanterías', () =>
      this.decir(['Cajas de tarjetas en blanco, sellos, tintas, carnés sin nombre...', 'Alex: Esto no es una oficina normal.']));
    this.anadirPunto(1760, 1080, 110, 'mirar el archivador', () =>
      this.decir(['Una etiqueta en el cajón de arriba: «Identidades. Archivo».', 'Alex: ¿Cuánta gente habrá pasado por aquí antes que yo?']));
    this.anadirPunto(1560, 1150, 100, 'mirar el fondo de fotos', () =>
      this.decir(['Una tela blanca, un taburete y una cámara. El rincón de las fotos de carné.']));
    this.anadirPunto(1360, 600, 100, 'mirar la fotocopiadora', () =>
      this.decir(['Un atasco de papel. Alguien ha fotocopiado cien veces la misma hoja: el logo de ATLAS.',
        'Alex: «Responde por ti.» Hasta en la fotocopiadora.'], () => this.registry.set('vioAtlas', true)));
    this.anadirPunto(1640, 600, 110, 'mirar la impresora', () => this.mirarImpresora());
    this.anadirPunto(1060, 690, 100, 'usar el ordenador', () => this.leerCorreo());
    this.anadirPunto(1440, 690, 100, 'usar el ordenador', () => this.abrirArchivo());
    this.anadirPunto(700, 1160, 100, 'salir', () => this.salir());

    const tras = datos && datos.tras;
    const vuelveDeLaFicha = tras === 'ficha';
    if (vuelveDeLaFicha) this.crearAlex(1620, 1000, 'arriba');
    else if (tras === 'correo') this.crearAlex(1060, 680, 'abajo');
    else if (tras === 'archivo') this.crearAlex(1440, 680, 'abajo');
    else this.crearAlex(790, 1190, 'derecha');

    this.dibujarAyuda();

    if (vuelveDeLaFicha) {
      this.trasLaFicha();
    } else if (tras === 'correo' || tras === 'archivo') {
      if (this.registry.get('objetivo')) this.ponerObjetivo(this.registry.get('objetivo'));
      if (tras === 'correo') this.trasElCorreo(); else this.trasElArchivo();
    } else if (this.registry.get('fichaHecha')) {
      this.ponerObjetivo('Vuelve a casa. Sal por la puerta.');
    } else {
      this.decir(['Planta 3. Una sala sin ventanas que huele a tóner.'], () =>
        this.ponerObjetivo('Habla con Marcos.'));
    }
  }

  // ---------- Marcos ----------
  hablarConMarcos() {
    if (this.registry.get('fichaHecha')) {
      this.hablarCon(this.marcos, ['Marcos: Ya está todo. Vete a casa y estudia. Mañana, a clase.']);
      return;
    }

    this.hablarCon(this.marcos, [
      'Marcos: Así que tú eres ' + this.g('el nuevo', 'la nueva') + ' de Irene.',
      'Marcos: Te ponemos en 2.º de Bachillerato, en el instituto de Marín. Si te preguntan, dices que repetiste.',
      'Alex: ¿Por qué repetir?',
      'Marcos: Porque nadie se fija en quien repite. Y porque tienes cara de haber repetido.',
      'Marcos: Ahora, un nombre. El tuyo se queda aquí. ¿Cuál quieres?'
    ], () => {
      const nombres = NOMBRES_FALSOS[this.registry.get('genero') === 'chica' ? 'chica' : 'chico'];
      this.elegir('Elige tu nombre falso', nombres.map(nombre => ({
        texto: nombre,
        accion: () => {
          this.registry.set('nombreFalso', nombre);
          this.decir([
            'Alex: ' + nombre + '.',
            'Marcos: Bien. Desde mañana eres ' + nombre + '. Ni se te ocurra responder a «Alex» en el instituto.',
            'Marcos: Aquí tienes tu ficha de matrícula. Revísala antes de firmar.',
            'Marcos: Si hay un error, el instituto lo verá. Y si el instituto lo ve, NEXUS no te conoce.'
          ], () => this.revisarFicha());
        }
      })));
    });
  }

  revisarFicha() {
    const nombre = this.registry.get('nombreFalso') || 'Daniel Ruiz';
    this.irA('errores', {
      titulo: 'ficha_matricula_2026-27.doc',
      instrucciones: 'Hay tres datos que delatarían tu tapadera. Encuéntralos antes de firmar.',
      campos: [
        { etiqueta: 'Nombre', valor: nombre },
        { etiqueta: 'Fecha de nacimiento', valor: '14/03/2027', error: true, id: 'fecha' },
        { etiqueta: 'Curso', valor: '1.º de Bachillerato', error: true, id: 'curso' },
        { etiqueta: 'Grupo', valor: 'B' },
        { etiqueta: 'Repite curso', valor: 'Sí' },
        { etiqueta: 'Centro de procedencia', valor: 'NEXUS Academy', error: true, id: 'centro' },
        { etiqueta: 'Tutor legal', valor: 'Elena ' + nombre.split(' ')[1] },
        { etiqueta: 'Teléfono de contacto', valor: '600 123 456' },
        { etiqueta: 'Taquilla asignada', valor: '214' }
      ],
      atributo: 'ingenio',
      clave: 'ficha',
      hora: '11:20',
      volverA: 'documentos'
    });
  }

  trasLaFicha() {
    const encontrados = this.registry.get('fichaAciertos') || 0;
    const vioElCentro = this.registry.get('ficha_centro');
    const lineas = [];

    if (encontrados === 3) {
      lineas.push('Marcos: Buen ojo. Con esa ficha, nadie va a sospechar.');
      if (!this.registry.get('fichaTapaderaContada')) { this.registry.set('fichaTapaderaContada', true); this.cambiarTapadera(10); }
    } else {
      lineas.push('Marcos: Se te han escapado cosas. Corrijo lo que veo...');
      if (!vioElCentro) {
        if (!this.registry.get('fichaDelatora')) this.cambiarTapadera(-25);
        this.registry.set('fichaDelatora', true);
        lineas.push('Marcos corrige deprisa y no se da cuenta: en «Centro de procedencia» sigue poniendo NEXUS Academy.');
      }
    }

    lineas.push(
      'Marcos: Toma. Tu tarjeta de acceso y un móvil de empresa. Solo para hablar con nosotros.',
      'Marcos: Mañana, a primera hora, empiezas en el instituto. Vete a casa y repasa un poco de Filosofía.'
    );

    this.hablarCon(this.marcos, lineas, () => {
      this.darObjeto('tarjeta');
      this.darObjeto('movil_empresa');
      this.ponerObjetivo('Vuelve a casa. Sal por la puerta.');
    });
  }

  // ---------- Impresora: la lista de clase ----------
  mirarImpresora() {
    if (this.registry.get('tieneLista')) {
      this.decir(['La bandeja está vacía. La lista ya la tienes tú.']);
      return;
    }
    this.registry.set('tieneLista', true);
    this.decir([
      'En la bandeja de la impresora hay una hoja olvidada: «IES Fuente de la Peña · 2.º de Bachillerato B · Relación de alumnado».',
      'Veinticuatro nombres. Al lado de uno, alguien ha escrito a mano: «Carla Méndez, delegada. Cuidado: se fija en todo».',
      'Al final, un nombre añadido a bolígrafo. El tuyo, el nuevo. Y al lado, un número: 214.',
      'Alex: Mis futuros compañeros. Esto me viene bien.'
    ], () => {
      this.darObjeto('lista_clase');
      this.cambiarTapadera(5);
    });
  }

  // ---------- Ordenadores ----------
  leerCorreo() {
    this.decir(['La sesión de Marcos sigue abierta. Hay un correo en pantalla.'], () =>
      this.irA('visor', {
        titulo: 'Correo NEXUS · Bandeja de entrada',
        hora: this.registry.get('fichaHecha') ? '11:24' : '11:02',
        volverA: 'documentos',
        tras: 'correo',
        paginas: [{
          tipo: 'documento',
          cabecera: [['De', 'Irene Solar'], ['Para', 'Marcos Ibáñez'], ['Asunto', 'Becario para lo de Marín']],
          texto: 'Marcos:\n\nPrepara la identidad para 2.º B. Que sea repetidor: nadie se fija en quien repite.\n\n' +
            'Ojo con Marín. Corrige como en la PAU: disertación, comentario de texto y preguntas de teoría. ' +
            'El primer día siempre lanza la misma pregunta: «¿Podemos fiarnos de lo que vemos?». ' +
            'Si el chaval no sabe responder, lo calará en una semana.\n\n' +
            'Y que nadie del instituto sepa nada de ATLAS antes de septiembre.\n\nIrene'
        }]
      }));
  }

  trasElCorreo() {
    const primeraVez = !this.registry.get('leyoCorreo');
    this.registry.set('leyoCorreo', true);
    this.decir([
      'Alex: «¿Podemos fiarnos de lo que vemos?» Ya sé qué me va a preguntar mañana.',
      'Alex: Y a Irene le preocupa más ATLAS que yo.'
    ], () => { if (primeraVez) this.cambiarTapadera(5); });
  }

  abrirArchivo() {
    this.decir(['Este ordenador tiene abierta una hoja de cálculo. No parece que nadie la esté mirando.'], () =>
      this.irA('visor', {
        titulo: 'identidades_archivo.xls',
        hora: this.registry.get('fichaHecha') ? '11:25' : '11:03',
        volverA: 'documentos',
        tras: 'archivo',
        paginas: [{
          tipo: 'documento',
          titulo: 'Identidades · Archivo',
          tabla: {
            columnas: ['Código', 'Curso', 'Destino', 'Resultado'],
            anchos: [0.16, 0.16, 0.38, 0.30],
            filas: [
              ['B-01', '2023-24', 'Universidad (Madrid)', 'Completado'],
              ['B-02', '2024-25', 'Colegio privado (Sevilla)', 'Completado'],
              ['B-03', '2025-26', 'IES Fuente de la Peña · J. Marín', 'Descubierto'],
              ['B-04', '2026-27', 'IES Fuente de la Peña · J. Marín', 'En curso']
            ]
          },
          texto: 'Nota en B-03: «Retirado a tiempo. Reasignado a NEXUS como becario. Nombre: Tomás».'
        }]
      }));
  }

  trasElArchivo() {
    const primeraVez = !this.registry.get('sabeTomas');
    this.registry.set('sabeTomas', true);
    this.decir([
      'Alex: B-04. En curso. Ese soy yo.',
      'Alex: Y B-03... descubierto por Marín. Tomás.',
      'Alex: Por eso me miraba así. Él ya ha pasado por esto.'
    ], () => { if (primeraVez) Estado.sumarNota(this.registry, 'ingenio', 0.5); this.mostrarAvisos(); });
  }

  // ---------- Salida ----------
  salir() {
    if (!this.registry.get('fichaHecha')) {
      this.decir(['Alex: Primero tengo que hablar con Marcos.']);
      return;
    }
    this.irA('rotulo', { titulo: 'Esa noche...', subtitulo: 'Escena 5 · El piso de Alex', siguiente: 'noche' });
  }
}
