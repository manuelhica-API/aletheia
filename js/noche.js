// Escena 5: el piso de Alex, esa misma noche

const PREGUNTA_USB = [
  {
    q: 'El USB pide una contraseña. La pista: «la rama de la filosofía que se pregunta qué es lo real».',
    o: ['Ética', 'Epistemología', 'Ontología', 'Política'],
    a: 2
  }
];

const ARCHIVOS_USB = ['Herramientas.pdf', 'Platón.pdf', 'Descartes.pdf', 'Nietzsche.pdf', 'Ortega y Gasset.pdf'];

// Puzzle de disertación: ordenar las piezas de un argumento breve
const DISERTACION_SENTIDOS = {
  huecos: ['Tesis', 'Argumento', 'Argumento', 'Objeción', 'Respuesta a la objeción', 'Conclusión'],
  piezas: [
    { papel: 'Tesis', texto: 'No siempre podemos fiarnos de lo que vemos: los sentidos pueden engañarnos.' },
    { papel: 'Argumento', texto: 'Una ilusión óptica nos hace ver distintas dos líneas iguales. Los sentidos ya nos han engañado alguna vez.' },
    { papel: 'Argumento', texto: 'Platón lo ilustra con la caverna: quien solo ha visto sombras las confunde con la realidad.' },
    { papel: 'Objeción', texto: 'Se podría objetar que, sin los sentidos, no sabríamos nada del mundo.' },
    { papel: 'Respuesta a la objeción', texto: 'Es cierto, pero eso no obliga a fiarse de ellos sin más, sino a examinarlos con la razón, como propone Descartes.' },
    { papel: 'Conclusión', texto: 'Por tanto, lo que vemos es un punto de partida, no una garantía: conocer exige revisar lo que parece evidente.' }
  ]
};

class NocheScene extends PisoScene {
  constructor() { super('noche'); }

  create(datos) {
    this.montarPiso();
    this.oscurecer();

    // Cosas con las que interactuar
    this.anadirPunto(670, 820, 120, 'usar el portátil', () => this.usarPortatil());
    this.anadirPunto(1630, 690, 110, 'mirar la estantería', () => this.mirarEstanteria());
    this.anadirPunto(790, 1100, 190, 'mirar las cajas', () =>
      this.decir(['Alex: Tecnología, Historia, Lengua, las fotos de Roma... De todo menos Filosofía.']));
    this.anadirPunto(1950, 960, 120, 'acostarse', () => this.acostarse());   // a los pies de la cama
    this.anadirPunto(1765, 680, 110, 'acostarse', () => this.acostarse());   // lateral de la cama
    this.anadirPunto(545, 1000, 110, 'salir', () =>
      this.decir(['Alex: Es tarde. No voy a ningún sitio.']));

    const tras = datos && datos.tras;
    if (['usb', 'disertacion', 'nota', 'herramientas', 'juegoProfe'].includes(tras)) this.crearAlex(670, 830, 'arriba');
    else this.crearAlex(620, 960, 'derecha');

    this.dibujarAyuda();

    if (tras === 'usb') this.trasElUsb();
    else if (tras === 'disertacion') this.trasLaDisertacion();
    else if (tras === 'nota') this.trasLaNota();
    else if (tras === 'herramientas') this.trasLasHerramientas();
    else if (tras === 'juegoProfe') JuegosProfe.alVolver(this, datos, () => {
      if (this.registry.get('tieneUsb') || this.registry.get('usbSuperada')) this.retomar();
      else this.ponerObjetivo('Busca algo de Filosofía en el piso.');
    });
    else this.retomar();
  }

  // Objetivo según lo que ya se haya hecho (por si se continúa una partida guardada)
  retomar() {
    const r = this.registry;
    if (r.get('disertacionHecha')) this.ponerObjetivo('Vete a dormir.');
    else if (r.get('usbSuperada')) this.ponerObjetivo('Prepara una respuesta para mañana en el portátil.');
    else if (r.get('tieneUsb')) this.ponerObjetivo('Abre el USB en el portátil.');
    else {
      this.decir([
        'Alex: Qué rollo. Si casi no me acuerdo de Filosofía, y mañana tengo que fingir que sí.',
        'Alex: Seguro que tengo algo de Filosofía por aquí. Del instituto, o de la carrera que dejé.'
      ], () => this.ponerObjetivo('Busca algo de Filosofía en el piso.'));
    }
  }

  // Capa oscura de noche y luz cálida del flexo del escritorio
  oscurecer() {
    this.add.rectangle(0, 0, 2560, 1440, 0x0b1530, 0.62).setOrigin(0).setDepth(1500);

    const luz = this.add.graphics().setDepth(1501).setBlendMode(Phaser.BlendModes.ADD);
    [[260, 0.05], [190, 0.06], [120, 0.07]].forEach(([r, a]) => {
      luz.fillStyle(0xffc37a, a);
      luz.fillCircle(670, 560, r);
    });

    // Luz de luna por la ventana
    const luna = this.add.graphics().setDepth(1501).setBlendMode(Phaser.BlendModes.ADD);
    luna.fillStyle(0x7fa2d6, 0.06);
    luna.fillRect(1100, 600, 380, 520);
  }

  // ---------- Estantería: los apuntes ----------
  mirarEstanteria() {
    if (this.registry.get('tieneUsb')) {
      this.decir(['Los apuntes siguen ahí. Solo la tapa, una hoja y el hueco donde estaba el USB.']);
      return;
    }
    this.decir([
      'Entre los pocos libros hay unos apuntes encuadernados.',
      'En la tapa: «Historia de la Filosofía · 2.º de Bachillerato · Manuel Higueras y José Manuel Jiménez».',
      'Alex: ¿Y esto? No recuerdo haberlo traído en la mudanza.',
      'Dentro solo hay una hoja y un USB pegado con cinta.',
      'En la hoja, escrito a mano: «La versión completa está en el USB. Contraseña: la rama de la filosofía que se pregunta qué es lo real».'
    ], () => {
      this.registry.set('tieneUsb', true);
      this.darObjeto('apuntes');
      this.darObjeto('usb');
      this.ponerObjetivo('Abre el USB en el portátil.');
    });
  }

  // ---------- Portátil: Puzzle 5 (USB) y disertación, y los juegos del profe ----------
  usarPortatil() {
    const r = this.registry;
    let principal = null;
    if (r.get('disertacionHecha')) principal = null;
    else if (r.get('usbSuperada')) principal = { texto: 'Preparar la respuesta para mañana', accion: () => this.usarPortatilNormal() };
    else if (r.get('tieneUsb')) principal = { texto: 'Abrir el USB', accion: () => this.usarPortatilNormal() };
    JuegosProfe.portatil(this, principal);
  }

  usarPortatilNormal() {
    const r = this.registry;
    if (r.get('disertacionHecha')) {
      this.decir(['Alex: La respuesta está preparada. Ahora, a dormir.']);
      return;
    }
    if (r.get('usbSuperada')) {
      this.prepararDisertacion();
      return;
    }
    if (!r.get('tieneUsb')) {
      this.decir(['Alex: El portátil. Aquí hice la prueba esta mañana. Parece que hace una semana.']);
      return;
    }
    this.decir(['Alex: A ver qué hay en este USB.'], () =>
      this.irA('prueba', {
        titulo: 'USB (E:) · Archivo protegido',
        preguntas: PREGUNTA_USB,
        minimo: 1,
        textoAprobado: 'Contraseña correcta.',
        textoSuspenso: 'Contraseña incorrecta.',
        textoSalir: 'Continuar',
        atributo: 'ingenio',
        clave: 'usb',
        hora: '23:47',
        volverA: 'noche'
      }));
  }

  trasElUsb() {
    if (!this.registry.get('usbSuperada')) {
      this.decir([
        'Alex: Contraseña incorrecta.',
        'Alex: Ética es cómo debemos actuar; epistemología, qué podemos conocer... Lo real era otra cosa.'
      ], () => this.ponerObjetivo('Vuelve a probar la contraseña en el portátil.'));
      return;
    }
    this.decir(['Alex: Ontología: qué es lo que existe de verdad. Eso al menos sí lo recordaba.'], () =>
      this.irA('visor', {
        titulo: 'USB (E:)',
        hora: '23:48',
        volverA: 'noche',
        tras: 'nota',
        paginas: [
          { tipo: 'carpeta', ruta: 'E:\\', archivos: ARCHIVOS_USB, marcado: 'Herramientas.pdf',
            pie: '5 objeto(s). Dentro de Platón.pdf, antes de la primera página, hay algo escaneado.' },
          { tipo: 'nota', texto: 'Pregúntate quién te ha dejado estos apuntes.', pie: 'Platón.pdf · antes de la primera página' }
        ]
      }));
  }

  trasLaNota() {
    this.decir([
      'Alex: ...',
      'Alex: Si ese Marín me pregunta algo mañana, más vale llevar una respuesta preparada.'
    ], () => this.ponerObjetivo('Prepara una respuesta para mañana en el portátil.'));
  }

  prepararDisertacion() {
    this.decir([
      this.registry.get('leyoCorreo')
        ? 'Alex: La pregunta del correo de Irene: ¿podemos fiarnos de lo que vemos? Mejor llevarla preparada.'
        : 'Alex: Algo sencillo. Por ejemplo: ¿podemos fiarnos de lo que vemos?',
      'Alex: Primero, a ver cómo se hacía. En el USB había un archivo de Herramientas.'
    ], () => this.irA('visor', {
      titulo: 'Herramientas.pdf · Visor de documentos',
      hora: '23:58',
      volverA: 'noche',
      tras: 'herramientas',
      paginas: Estudio.paginasHerramientas()
    }));
  }

  trasLasHerramientas() {
    this.decir([
      'Alex: Introducción, desarrollo y conclusión. Y sin una objeción bien refutada, la tesis queda coja.',
      'Alex: Vale. A ordenar las ideas.'
    ], () => this.irA('ordenar', {
      titulo: 'disertacion.txt · Editor de textos',
      instrucciones: '¿Podemos fiarnos de lo que vemos? Ordena las piezas para construir una disertación breve.',
      huecos: DISERTACION_SENTIDOS.huecos,
      piezas: DISERTACION_SENTIDOS.piezas,
      minimo: 4,
      atributo: 'disertacion',
      clave: 'disertacion',
      hora: '0:12',
      volverA: 'noche'
    }));
  }

  trasLaDisertacion() {
    const aciertos = this.registry.get('disertacionAciertos') || 0;
    this.decir([
      aciertos >= 5
        ? 'Alex: Tesis, argumentos, objeción y conclusión. Si me pregunta, tengo algo que decir.'
        : 'Alex: No es perfecto, pero algo es algo. Mejor que quedarme en blanco.',
      'Alex: Les hago fotos a los apuntes de la disertación. Así los llevo encima.',
      'Alex: Mañana, a clase. ' + this.g('Repetidor', 'Repetidora') + ' de 2.º. Quién me lo iba a decir.'
    ], () => {
      Estado.avisar(this.registry, 'Apuntes nuevos: La disertación');
      this.desbloquearNotas(['disertacion']);
      this.ponerObjetivo('Vete a dormir.');
    });
  }

  // ---------- Cama: fin de la escena ----------
  acostarse() {
    const r = this.registry;
    if (!r.get('usbSuperada')) {
      this.decir(['Alex: Todavía no. Necesito repasar algo de Filosofía antes de mañana.']);
      return;
    }
    if (!r.get('disertacionHecha')) {
      this.decir(['Alex: Antes, una respuesta preparada. Por si acaso.']);
      return;
    }
    this.decir(['Alex apaga el flexo. Tarda mucho en dormirse.'], () =>
      this.irA('sueno', { id: 'pasillo', despues: { escena: 'rotulo', datos: { titulo: 'A la mañana siguiente...', subtitulo: 'Escena 6 · El instituto', siguiente: 'pasillo' } } }));
  }
}
