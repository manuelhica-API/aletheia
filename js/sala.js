// Escena 3: la sala de reuniones de NEXUS (planta 4)

const APUNTES_MARIN = [
  { texto: 'Todo lo que llamamos realidad podría ser una sombra en la pared.', autor: 'Platón' },
  { texto: 'Pienso, luego existo.', autor: 'Descartes' },
  { texto: 'Un hecho es solo una interpretación que ha vencido.', autor: 'Nietzsche' },
  { texto: 'No podemos vivir fuera de nuestras circunstancias.', autor: 'Ortega y Gasset' }
];

class SalaScene extends EscenaJugable {
  constructor() { super('sala'); }

  preload() {
    this.load.image('sala', 'assets/sala_reuniones.png');
    this.cargarAlex();
    this.cargarPersonaje('irene', 'irene.png');
    this.cargarPersonaje('tomas', 'tomas.png');
  }

  create(datos) {
    this.prepararEscena('sala', 2560, 1440);

    // Suelo
    this.zonas.push(new Phaser.Geom.Rectangle(580, 510, 1410, 775));

    // Muebles
    [
      [595, 425, 250, 175],   // aparador
      [585, 715, 85, 120],    // papelera
      [920, 765, 740, 320],   // mesa
      [995, 630, 585, 140],   // sillas de arriba
      [995, 980, 585, 190],   // sillas de abajo
      [1855, 385, 140, 215]   // planta
    ].forEach(([x, y, w, h]) => this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, w, h)));

    // Personajes
    this.irene = this.anadirNPC('irene', 1880, 900, 'izquierda');
    this.anadirPunto(1880, 900, 130, 'hablar con Irene', () => this.hablarConIrene());

    this.tomas = this.anadirNPC('tomas', 880, 1180, 'arriba');
    this.anadirPunto(880, 1180, 120, 'hablar con Tomás', () => this.hablarConTomas());

    // Puerta (pared izquierda)
    this.anadirPunto(610, 1000, 100, 'salir', () => this.salir());

    // Detalles
    this.anadirPunto(720, 640, 110, 'abrir el armario', () => this.abrirArmario());
    this.anadirPunto(1280, 560, 130, 'mirar la pantalla', () =>
      this.decir(['Una pantalla apagada. En el reflejo, Alex ve a Irene mirándole sin pestañear.']));

    const vuelveDeLosApuntes = datos && datos.tras === 'apuntes';
    if (vuelveDeLosApuntes) this.crearAlex(1700, 900, 'derecha');
    else this.crearAlex(660, 960, 'derecha');

    this.dibujarAyuda();

    if (vuelveDeLosApuntes) {
      this.trasLosApuntes();
    } else if (this.registry.get('apuntesHecha')) {
      this.ponerObjetivo('Baja a la planta 3 a ver a Marcos. Sal por la puerta.');
    } else {
      this.decir(['Irene: Alex. Pasa. Te esperaba.',
        'Irene: Y si ves por ahí una libreta negra, es mía. Llevo toda la mañana buscándola.'], () =>
        this.ponerObjetivo('Habla con Irene, junto a la ventana.'));
    }
  }

  // ---------- Irene ----------
  hablarConIrene() {
    if (Estado.lista(this.registry, 'objetos').includes('libreta') && !this.registry.get('libretaDevuelta')) {
      this.devolverLibreta();
      return;
    }
    if (this.registry.get('apuntesHecha')) {
      this.hablarCon(this.irene, ['Irene: Marcos te espera en la planta 3. No le hagas esperar a él tampoco.']);
      return;
    }

    this.hablarCon(this.irene, [
      'Irene: Julián Marín. Profesor de Filosofía en un instituto. Lleva meses haciendo preguntas que no le corresponden.',
      'Irene: Vas a entrar en su clase como ' + this.g('alumno', 'alumna') + ' de 2.º de Bachillerato. Quiero saber qué enseña, qué dice a sus alumnos y qué tiene en sus apuntes.',
      'Alex: ¿Y por qué hace falta entrar en un instituto para eso?',
      'Irene: Porque hay un proyecto nuestro que él ha empezado a estudiar. Y no me gusta que nos estudien desde fuera.'
    ], () => this.elegir('¿Qué le respondes?', [
      {
        texto: 'Acepto. ¿Cuándo empiezo?',
        accion: () => {
          this.cambiarRelacion('Irene', 1);
          this.decir(['Alex: Acepto. ¿Cuándo empiezo?', 'Irene sonríe. Es la primera vez que lo hace.', 'Irene: Mañana.'],
            () => this.entregarApuntes());
        }
      },
      {
        texto: '¿Qué proyecto?',
        accion: () => {
          this.cambiarRelacion('Irene', -1);
          this.cambiarRelacion('Tomas', 1);
          this.registry.set('sabeEco', true);
          this.decir(['Alex: ¿Qué proyecto?', 'Irene: Se llama Eco. Y es todo lo que necesitas saber.',
            'Al oír el nombre, Tomás se queda muy quieto.'],
            () => this.entregarApuntes());
        }
      },
      {
        texto: 'Por ese sueldo, no sé yo...',
        accion: () => {
          this.registry.set('pactoSilencio', true);
          this.cambiarTapadera(5);
          this.decir(['Alex: Por ese sueldo, no sé yo...',
            'Irene: Te lo subo. A cambio, silencio absoluto: no le cuentas nada a nadie mientras dure la misión.',
            'Alex: Trato hecho.'],
            () => this.entregarApuntes());
        }
      }
    ]));
  }

  // ---------- Armario: la libreta de Irene ----------
  abrirArmario() {
    const r = this.registry;
    this.abrirMueble('armario');
    if (r.get('libretaEncontrada')) {
      this.decir(['Alex: Carpetas vacías, un cable HDMI y un paraguas olvidado. Nada más.']);
      return;
    }
    r.set('libretaEncontrada', true);
    this.decir([
      'Alex abre el armario. Carpetas vacías, un cable HDMI, un paraguas...',
      'Y, al fondo, una libreta negra con las iniciales I. S. en la tapa.',
      'Alex: I. S. Irene Solar.',
      'Alex no debería abrirla. La abre. En la primera página, una sola palabra subrayada dos veces: «Eco».',
      'Alex: ...Mejor se la devuelvo.'
    ], () => this.darObjeto('libreta'));
  }

  devolverLibreta() {
    const r = this.registry;
    r.set('libretaDevuelta', true);
    Estado.quitarDeLista(r, 'objetos', 'libreta');
    this.cambiarRelacion('Irene', 1);
    this.hablarCon(this.irene, [
      'Alex: ¿Es esta su libreta? Estaba en el armario.',
      'Irene la coge rápido. La hojea un segundo, como si comprobara algo.',
      'Irene: ...Gracias. No sabes lo que me habría costado perderla.',
      'Por primera vez, su voz suena menos fría.'
    ], () => {
      this.avisar('Irene: la relación mejora');
      if (!r.get('apuntesHecha')) this.ponerObjetivo('Habla con Irene, junto a la ventana.');
    });
  }

  entregarApuntes() {
    this.decir([
      'Irene: Antes de irte, estudia esto. Son fragmentos de los apuntes de Marín.',
      'Irene: Quiero que sepas de quién habla en cada uno. Si no lo entiendes a él, no me sirves de nada.'
    ], () => this.irA('emparejar', {
      titulo: 'dossier_marin.doc',
      instrucciones: 'Une cada fragmento de los apuntes con el filósofo del que habla.',
      pares: APUNTES_MARIN,
      minimo: 3,
      atributo: 'comentario',
      clave: 'apuntes',
      hora: '9:48',
      volverA: 'sala'
    }));
  }

  trasLosApuntes() {
    const aciertos = this.registry.get('apuntesAciertos') || 0;
    this.desbloquearNotas(['autor_platon', 'caverna', 'cogito', 'comentario']);
    this.darObjeto('dossier');

    const final = () => this.hablarCon(this.irene, [
      aciertos === 4 ? 'Irene: Bien. Sin errores. Empiezo a pensar que no me he equivocado contigo.'
                     : 'Irene: Suficiente. Por ahora.',
      'Irene: Marcos te espera en la planta 3. Te dará tu nueva identidad.'
    ], () => this.ponerObjetivo('Baja a la planta 3 a ver a Marcos. Sal por la puerta.'));

    if (aciertos < 3) {
      this.registry.set('favorTomas', true);
      this.cambiarRelacion('Tomas', 1);
      this.hablarCon(this.tomas, [
        'Tomás se acerca y te habla en voz baja, sin mirarte.',
        'Tomás: Platón, Descartes, Nietzsche, Ortega. En ese orden.',
        'Tomás: Me debes una. Y algún día te la pediré.'
      ], final);
    } else {
      final();
    }
  }

  // ---------- Tomás ----------
  hablarConTomas() {
    if (this.registry.get('apuntesHecha')) {
      this.hablarCon(this.tomas, this.registry.get('favorTomas')
        ? ['Tomás: No te olvides de que me debes una.']
        : ['Tomás: Suerte en el instituto. La vas a necesitar.']);
      return;
    }
    this.hablarCon(this.tomas, [
      'Tomás: (en voz baja) Tú eres ' + this.g('el nuevo', 'la nueva') + ', ¿no?',
      'Tomás: Un consejo: no le hagas demasiadas preguntas a Irene. Aquí las preguntas tienen precio.'
    ]);
  }

  // ---------- Salida ----------
  salir() {
    if (!this.registry.get('apuntesHecha')) {
      this.decir(['Alex: Mejor no me voy sin hablar con Irene.']);
      return;
    }
    this.irA('documentos');
  }
}
