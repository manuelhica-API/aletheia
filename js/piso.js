// Escena 1: el piso de Alex, por la mañana

class PisoScene extends EscenaJugable {
  constructor(clave = 'piso') { super(clave); }

  preload() {
    this.load.image('piso', 'assets/piso_alex.png');
    this.cargarAlex();
  }

  // Fondo, suelo y muebles del piso (lo usan la escena de día y la de noche)
  montarPiso() {
    this.prepararEscena('piso', 2560, 1440);

    // Suelo del piso
    this.zonas.push(new Phaser.Geom.Rectangle(505, 600, 1600, 665));

    // Muebles que no se pueden atravesar
    [
      [520, 470, 300, 300],   // escritorio y silla
      [840, 630, 220, 330],   // sofá
      [1090, 735, 140, 210],  // mesita
      [1520, 300, 215, 335],  // estantería
      [1805, 440, 290, 465],  // cama
      // cajas de la mudanza (una por una, para poder acercarse a cada caja)
      [585, 1130, 80, 160], [665, 1075, 145, 215], [810, 1135, 55, 155], [865, 1170, 130, 120]
    ].forEach(([x, y, w, h]) => this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, w, h)));
  }

  create(datos) {
    this.montarPiso();

    // Cosas con las que interactuar
    this.anadirPunto(670, 820, 120, 'usar el portátil', () => this.usarPortatil());
    this.anadirPunto(1630, 690, 110, 'mirar la estantería', () =>
      this.decir(['Alex: Cuatro libros mal contados. Ya los ordenaré algún día.']));
    const mirarCama = () => this.decir(['Alex: Cinco minutos más... No. Hoy no.']);
    this.anadirPunto(1950, 960, 120, 'mirar la cama', mirarCama);   // a los pies de la cama
    this.anadirPunto(1765, 680, 110, 'mirar la cama', mirarCama);   // lateral de la cama
    this.anadirPunto(790, 1100, 190, 'mirar las cajas', () => this.mirarCajas());
    this.anadirPunto(545, 1000, 110, 'salir', () => this.salir());

    const vuelveDeLaPrueba = datos && datos.tras === 'nexus';

    if (vuelveDeLaPrueba) {
      this.crearAlex(670, 830, 'arriba');
    } else {
      this.crearAlex(1950, 990, 'izquierda');
    }

    this.dibujarAyuda();

    if (vuelveDeLaPrueba) {
      const a = this.registry.get('nexusAciertos');
      const comentario = a >= 3
        ? `Alex: ${a} de 4. No está mal para alguien que no abre un libro de Filosofía desde el instituto.`
        : `Alex: ${a} de 4... Seguro que alguien en NEXUS se fija en eso.`;
      this.decir([comentario, 'Alex: Son casi las nueve. Tengo que salir ya.'], () => {
        this.desbloquearNotas(['ontologia', 'epistemologia', 'etica', 'politica', 'autor_descartes', 'duda_metodica']);
        this.ponerObjetivo('Sal de casa. Te esperan en NEXUS a las 9:30.');
      });
    } else if (!this.registry.get('introVista')) {
      this.registry.set('introVista', true);
      this.decir([
        '7:40. El móvil vibra encima del escritorio.',
        'Alex: Un correo de NEXUS. «Hoy, 9:30, pregunte por Lucas Ferrer.»',
        'Alex: Y hay algo más: una prueba de Filosofía. ¿Filosofía? Si ni siquiera me acuerdo de lo de 1.º.',
        'Alex: Esto no es un examen de verdad. Es una excusa para ver si puedo pasar por alumno.'
      ], () => this.ponerObjetivo('Haz la prueba en el portátil.'));
    } else if (this.registry.get('nexusHecha')) {
      this.ponerObjetivo('Sal de casa. Te esperan en NEXUS a las 9:30.');
    } else {
      this.ponerObjetivo('Haz la prueba en el portátil.');
    }
  }

  usarPortatil() {
    if (this.registry.get('nexusHecha')) {
      this.decir(['Alex: La prueba ya está enviada. No hay vuelta atrás.']);
      return;
    }
    this.decir(['Alex: Vamos allá. Cuatro preguntas.'], () => this.irA('prueba', {
      titulo: 'NEXUS · Prueba de conocimientos',
      preguntas: PREGUNTAS_NEXUS,
      minimo: 3,
      textoAprobado: 'Pasa la prueba.',
      textoSuspenso: 'Necesita refuerzo.',
      textoSalir: 'Cerrar el portátil',
      atributo: 'teoria',
      clave: 'nexus',
      hora: '7:52',
      volverA: 'piso'
    }));
  }

  salir() {
    if (!this.registry.get('nexusHecha')) {
      this.decir(['Alex: Antes debería hacer esa prueba. Si es de NEXUS, no puedo ignorarla.']);
      return;
    }
    this.decir(['Alex: Allá vamos. ' + this.g('Becario', 'Becaria') + ' en NEXUS.'], () =>
      this.irA('vestibulo'));
  }

  // Recuerdos del bachillerato en las cajas de la mudanza
  mirarCajas() {
    if (this.registry.get('vistoCajas')) {
      this.decir(['Alex: Tecnología, Historia, Lengua... y Roma. Ya habrá tiempo de deshacer las cajas.']);
      return;
    }
    this.registry.set('vistoCajas', true);
    this.decir([
      'Alex: Las cajas de la mudanza. Llevan aquí tres semanas.',
      'En la de arriba asoman unos apuntes con la esquina doblada: Tecnología Industrial, bachillerato tecnológico.',
      'Alex: Circuitos neumáticos, rendimiento de motores... Y yo que pensaba que eso era lo difícil.',
      'Debajo están los de Historia de España, con las fechas subrayadas en tres colores, y los de Lengua y Literatura, llenos de esquemas.',
      'Alex: Me pasé una semana entera con un comentario de Lorca. Y saqué un siete. Un siete.',
      'Entre las hojas se escapa un sobre con fotos del viaje de fin de curso a Roma.',
      'Alex: El Coliseo, la Fontana di Trevi... y todos dormidos en el autobús, con la misma sudadera.',
      'Alex: Parece que fue hace un siglo. Y fue hace un año.'
    ]);
  }
}
