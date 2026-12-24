// Capítulo 5 · segundo tramo: el día de la PAU y el epílogo en la azotea.

// ---------- El aula del examen ----------
class PauC5Scene extends EscenaJugable {
  constructor() { super('pauC5'); }

  preload() {
    this.load.image('aula_pau', 'assets/aula_pau.jpg');
    this.cargarAlex();
    ['elena', 'carla', 'dani', 'alumno', 'alumna'].forEach(n => this.cargarPersonaje(n, n + '.png'));
  }

  create(datos) {
    this.prepararEscena('aula_pau', 2560, 1440);
    const r = this.registry, tras = datos && datos.tras;
    [[300, 640, 1990, 570], [476, 1190, 162, 110]].forEach(([x, y, w, h]) => this.zonas.push(new Phaser.Geom.Rectangle(x, y, w, h)));
    const pupitres = [
      [495, 720, 844, 966, 1219, 1473, 1715, 1943].map(x => [x, 686]),
      [472, 701, 956, 1219, 1480, 1734, 1966].map(x => [x, 848]),
      [682, 947, 1219, 1490, 1753].map(x => [x, 1006])
    ].flat();
    pupitres.forEach(([x, y]) => this.bloqueos.push(new Phaser.Geom.Rectangle(x, y + 20, 124, 120)));
    [[1048, 543, 461, 133], [882, 533, 95, 134], [476, 267, 187, 353], [295, 990, 67, 200]]
      .forEach(([x, y, w, h]) => this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, w, h)));

    this.elena = this.anadirNPC('elena', 1280, 720, 'abajo');
    this.carla = this.anadirNPC('carla', 1150, 1000, 'arriba');
    this.dani = this.anadirNPC('dani', 875, 1175, 'arriba');
    this.alumna = this.anadirNPC('alumna', 1655, 1000, 'izquierda');
    this.alumno = this.anadirNPC('alumno', 2150, 1150, 'arriba');

    this.anadirPunto(1280, 720, 120, 'hablar con la vocal del tribunal', () => this.hablarElena());
    this.anadirPunto(1150, 1000, 100, 'hablar con Carla', () => this.hablarCon(this.carla, [
      r.get('c5_examen') ? 'Carla: Me ha caído Ortega. ¡Ortega! He escrito lo del paisaje con el mirador en la cabeza.' : 'Carla: Si me sale Ortega, me pongo a llorar. De alegría, ¿eh?'
    ], () => this.carla.setFrame(fotogramaQuieto('arriba'))));
    this.anadirPunto(875, 1175, 100, 'hablar con Dani', () => this.hablarCon(this.dani, [
      r.get('c5_examen') ? 'Dani: Ni idea de si he aprobado. Pero lo que he puesto lo he pensado yo. Es rarísimo.' : 'Dani: Esta mañana no he abierto ATLAS. Tenía el dedo encima del icono y... nada. Lo he dejado.'
    ], () => this.dani.setFrame(fotogramaQuieto('arriba'))));
    this.anadirPunto(1655, 1000, 100, 'hablar con la chica', () => this.hablarCon(this.alumna, [
      'Alumna: Soy de otro instituto. ¿Vosotros sois los del salón de actos? Salió en las noticias. Mi profe de Filosofía no habla de otra cosa.'
    ], () => this.alumna.setFrame(fotogramaQuieto('izquierda'))));
    this.anadirPunto(2150, 1150, 100, 'hablar con el chico', () => this.hablarCon(this.alumno, [
      'Alumno: Llevo repasando desde las seis. En papel. Mi madre dice que parezco de su época.'
    ], () => this.alumno.setFrame(fotogramaQuieto('arriba'))));
    this.anadirPunto(1280, 1010, 90, 'sentarte en tu sitio', () => this.sentarse());
    this.anadirPunto(557, 1260, 90, 'salir', () => this.salir());

    if (tras === 'examen') { this.crearAlex(1280, 1010, 'arriba'); this.dibujarAyuda(); this.trasExamen(); return; }
    this.crearAlex(557, 1220, 'arriba');
    this.dibujarAyuda();
    if (r.get('c5_examen')) { this.ponerObjetivo('Sal del aula.'); return; }
    this.decir([
      'Un aula enorme de la facultad. Pupitres en filas, un folio boca abajo en cada uno.',
      'En la mesa del tribunal, alguien conocido ordena los sobres de los exámenes: Elena Robles, la de Física y Química.',
      'Por la ventana entra la luz de la mañana. Huele a nervios y a café de máquina.'
    ], () => this.ponerObjetivo('Busca tu sitio: el pupitre del centro, en la segunda fila.'));
  }

  hablarElena() {
    const r = this.registry;
    const quieta = () => this.elena.setFrame(fotogramaQuieto('abajo'));
    if (r.get('c5_examen')) { this.hablarCon(this.elena, ['Elena: Entregado. Ahora, a descansar. Y a no buscar las respuestas en ninguna pantalla, que te conozco.'], quieta); return; }
    this.hablarCon(this.elena, [
      'Elena: Este año me ha tocado de vocal. ¿Te acuerdas de mi hipótesis del salón de actos?',
      'Elena: Que en cuanto la gente viera cómo funciona ATLAS, dejaría de usarlo a ciegas. Hipótesis confirmada: esta mañana, el aula entera ha dejado los móviles en la mesa sin que se lo pidiera.',
      'Elena: Venga. A tu sitio. Lee el texto entero antes de escribir nada.'
    ], quieta);
  }

  sentarse() {
    const r = this.registry;
    if (r.get('c5_examen')) { this.decir(['Alex: El examen ya está entregado.']); return; }
    this.alex.setFrame(fotogramaQuieto('arriba'));
    this.hablarCon(this.elena, [
      'Elena: Silencio, por favor. Dejad los móviles apagados encima de la mesa. Podéis dar la vuelta al examen.',
      'Alex da la vuelta al folio. Respira. Por primera vez en meses, no hay nadie mirando por encima de su hombro.'
    ], () => {
      this.elena.setFrame(fotogramaQuieto('abajo'));
      this.irA('examenC5', {});
    });
  }

  trasExamen() {
    const r = this.registry, n = r.get('c5_nota') || 0;
    this.decir([
      'Alex deja el bolígrafo. Le duele la mano. Ha escrito hasta la conclusión.',
      n >= 5 ? 'Alex: Creo que ha ido bien. Y si no, al menos lo he escrito yo.' : 'Alex: No ha ido como quería. Pero cada línea es mía. Por algo se empieza.'
    ], () => this.ponerObjetivo('Sal del aula.'));
  }

  salir() {
    const r = this.registry;
    if (!r.get('c5_examen')) { this.decir(['Alex: Primero, el examen. Mi sitio es el del centro, en la segunda fila.']); return; }
    this.irA('rotulo', { titulo: 'Julio', subtitulo: 'Salen las notas de la PAU', despues: { escena: 'epilogoC5' } });
  }
}


// ---------- Epílogo: la azotea ----------
class EpilogoC5Scene extends EscenaJugable {
  constructor() { super('epilogoC5'); }

  preload() {
    this.load.image('azotea', 'assets/azotea.png');
    this.cargarAlex();
    ['carla', 'lucia', 'tomas', 'marin', 'irene'].forEach(n => this.cargarPersonaje(n, n + '.png'));
  }

  create() {
    this.prepararEscena('azotea', 2560, 1440);
    const r = this.registry;
    this.zonas.push(
      new Phaser.Geom.Rectangle(385, 500, 1795, 735), new Phaser.Geom.Rectangle(385, 330, 575, 170),
      new Phaser.Geom.Rectangle(1470, 330, 710, 170), new Phaser.Geom.Rectangle(1050, 495, 110, 10)
    );
    [[845, 330, 105, 90], [660, 560, 110, 70], [1790, 520, 160, 120], [475, 780, 145, 115], [640, 1020, 85, 70], [2095, 730, 70, 60], [1840, 1020, 80, 70]]
      .forEach(([x, y, w, h]) => this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, w, h)));
    this.add.rectangle(0, 0, 2560, 1440, 0xff8a4a, 0.16).setOrigin(0).setDepth(1500).setBlendMode(Phaser.BlendModes.MULTIPLY);
    this.add.rectangle(0, 0, 2560, 1440, 0x3a2a6a, 0.14).setOrigin(0).setDepth(1500);

    this.aliada = r.get('c5_irene') === 'aliada';
    this.npcs = {
      carla: this.anadirNPC('carla', 1380, 760, 'izquierda'),
      lucia: this.anadirNPC('lucia', 1180, 900, 'arriba'),
      tomas: this.anadirNPC('tomas', 880, 760, 'derecha'),
      marin: this.anadirNPC('marin', 2050, 900, 'derecha')
    };
    if (this.aliada) this.npcs.irene = this.anadirNPC('irene', 1600, 1000, 'izquierda');
    const nombres = { carla: 'Carla', lucia: 'Lucía', tomas: 'Tomás', marin: 'Marín', irene: 'Irene' };
    Object.keys(this.npcs).forEach(k => {
      const n = this.npcs[k];
      this.anadirPunto(n.x, n.y, 110, 'hablar con ' + nombres[k], () => this.hablar(k));
    });
    this.anadirPunto(1100, 540, 90, 'bajar por la escalera', () => this.bajar());

    this.crearAlex(1100, 560, 'abajo');
    this.dibujarAyuda();
    if (r.get('c5_hecho')) { this.ponerObjetivo('Baja por la escalera.'); return; }
    const n = r.get('c5_nota') || 0;
    const f = String((Math.round(n * 100) / 100).toFixed(2)).replace('.', ',');
    this.decir([
      'Julio. La azotea del instituto, con el sol bajando. Ya no hay clases: solo el ruido de la ciudad y el olor a verano.',
      'En el móvil, la página de la universidad: «Historia de la Filosofía: ' + f + '».',
      n >= 5 ? 'Alex: Aprobada. Con mis frases. Todas.' : 'Alex: No llega. En septiembre, otra vez. Pero esta vez sé lo que me falta, y me lo he dicho yo.',
      'Están todos. Alguien ha subido una nevera con refrescos.'
    ], () => this.ponerObjetivo(this.objetivo()));
  }

  vistos() { return this.registry.get('c5_epilogo') || []; }

  objetivo() {
    const faltan = Object.keys(this.npcs).filter(k => k !== 'marin' && !this.vistos().includes(k));
    return faltan.length ? 'Habla con todos. Marín espera en la barandilla.' : 'Habla con Marín, en la barandilla.';
  }

  hablar(k) {
    const r = this.registry;
    const npc = this.npcs[k];
    const dir = { carla: 'izquierda', lucia: 'arriba', tomas: 'derecha', marin: 'derecha', irene: 'izquierda' }[k];
    const quieto = () => npc.setFrame(fotogramaQuieto(dir));
    if (k === 'marin') { this.hablarMarin(); return; }
    const buena = (r.get('relCarla') || 0) >= 2;
    const lineas = {
      carla: [
        buena ? 'Carla: ¿Sabes qué? El primer día pensé que eras un poco raro. Ahora sé que eras muy raro. Y que me alegro de que vinieras a 2.º B.' : 'Carla: Al final has resultado ser de fiar. No lo tenía nada claro, que lo sepas.',
        'Carla: Uso ATLAS para una cosa: le pido que me lleve la contraria. Si me convence, cambio de opinión. Si no, me reafirmo. Pero decido yo.'
      ],
      lucia: [
        'Lucía: El curso que viene, en Lengua, vamos a leer los resúmenes de ATLAS en clase. Para buscarles los errores.',
        'Lucía: No hay mejor ejercicio de comentario que corregir a una máquina que habla muy seguro de sí misma.'
      ],
      tomas: [
        'Tomás: Me han contratado en la Consejería. Mi trabajo es revisar que ATLAS diga siempre de dónde saca lo que dice.',
        'Tomás: Por primera vez, los tornillos que aprieto son los que hay que apretar.'
      ],
      irene: [
        'Irene: Me pidieron que me fuera de NEXUS. Me fui antes de que terminaran la frase.',
        'Irene: Durante años miré las medias, nunca a las personas. Ahora intento mirar a las personas. Cuesta más. Se aprende más.'
      ]
    }[k];
    this.hablarCon(npc, lineas, () => {
      quieto();
      Estado.anadirALista(r, 'c5_epilogo', k);
      this.ponerObjetivo(this.objetivo());
    });
  }

  hablarMarin() {
    const r = this.registry;
    const quieto = () => this.npcs.marin.setFrame(fotogramaQuieto('derecha'));
    if (r.get('c5_hecho')) { this.hablarCon(this.npcs.marin, ['Marín: Anda, baja. Que la vida es un quehacer, y la tuya acaba de empezar.'], quieto); return; }
    const faltan = Object.keys(this.npcs).filter(x => x !== 'marin' && !this.vistos().includes(x));
    if (faltan.length) { this.hablarCon(this.npcs.marin, ['Marín: Habla antes con los demás. Yo no me voy a ninguna parte. Por fin.'], quieto); return; }
    const irene = this.aliada ? [] : ['Marín: Por cierto. Irene me escribió la semana pasada. Solo una línea: «Tenías razón». Algo es algo.'];
    this.hablarCon(this.npcs.marin, [
      'Marín: Me han devuelto la plaza. El curso que viene vuelvo a dar Historia de la Filosofía. A 2.º B, si me dejan.',
      'Marín: ¿Sabes qué es lo que más me gusta de todo esto? Que no lo has hecho tú solo. Ni yo. Ni Platón, ni Descartes, ni Nietzsche, ni Ortega.',
      'Marín: Lo habéis hecho juntando miradas. Esa es la única manera que conozco de acercarse a la verdad.'
    ].concat(irene, ['Marín: Y ahora te pregunto lo que le pregunto a todos mis alumnos el último día. ¿Qué vas a hacer con ATLAS?']), () => {
      quieto();
      this.elegir('¿Qué vas a hacer con ATLAS?', [
        { texto: 'Usarlo para repasar, sabiendo siempre de dónde saca lo que dice.', accion: () => this.final('repasar') },
        { texto: 'Discutir con él, como Carla. Que me lleve la contraria.', accion: () => this.final('discutir') },
        { texto: 'De momento, nada. Quiero pensar un tiempo sin él.', accion: () => this.final('nada') }
      ]);
    });
  }

  final(tipo) {
    const r = this.registry;
    r.set('c5_atlas', tipo);
    Sonido.play('superado');
    const quieto = () => this.npcs.marin.setFrame(fotogramaQuieto('derecha'));
    this.hablarCon(this.npcs.marin, [
      {
        repasar: 'Marín: Bien. Una herramienta que enseña sus fuentes es una herramienta. Una que las esconde es un oráculo.',
        discutir: 'Marín: Bien. Una máquina que te lleva la contraria vale más que mil que te dan la razón.',
        nada: 'Marín: Bien. Un tiempo sin oráculos. A veces el silencio también es una manera de pensar.'
      }[tipo],
      'Marín: No hay una respuesta buena. Hay la tuya. Y es tuya porque la has pensado tú.',
      'El sol se esconde detrás de los edificios. Alguien pone música. Carla grita: «¡Los de 2.º B, todos juntos!».',
      'Esta vez, en la foto, a Alex sí se le ve la cara.'
    ], () => {
      quieto();
      r.set('c5_hecho', true);
      if (!r.get('c5_puntosFinal')) { r.set('c5_puntosFinal', true); Estado.sumarNota(r, 'ingenio', 0.5); }
      this.ponerObjetivo('Baja por la escalera.');
    });
  }

  bajar() {
    const r = this.registry;
    if (!r.get('c5_hecho')) { this.decir(['Alex: Todavía no. Están todos aquí.']); return; }
    this.irA('rotulo', {
      titulo: 'Fin del capítulo 5', subtitulo: 'La suma de perspectivas',
      despues: { escena: 'rotulo', datos: {
        titulo: 'Aletheia', subtitulo: 'Un juego de Manuel Higueras · Gracias por jugar',
        despues: { escena: 'inicio' }
      } }
    });
  }
}
