// Capítulo 4 · Ortega y Gasset. Segundo tramo:
// la clase de Historia con Inés, NEXUS (Irene y Tomás), la noche en que Alex junta
// las perspectivas, el sueño (sueno4.js) y el cierre del capítulo.

// Los trozos que Alex va reuniendo: cada uno ve ATLAS desde su sitio
const TROZOS_C4 = {
  carla: { quien: 'Carla · desde la clase', texto: 'Antes de escribir mi redacción, ATLAS ya me había mandado un borrador con mis frases. Las que yo iba a escribir.' },
  lucia: { quien: 'Lucía · desde los textos', texto: 'ATLAS resume el mismo texto de Ortega de dos maneras: a unos, «cada uno tiene su verdad»; a otros, «solo hay una verdad, la de la razón».' },
  tomas: { quien: 'Tomás · desde las máquinas', texto: 'Hay una actualización programada para la mañana de la PAU: «Modo examen». Un repaso de última hora distinto para cada alumno.' },
  irene: { quien: 'Irene · desde arriba', texto: 'Si las notas de la PAU suben con ATLAS, la Consejería lo comprará para todos los institutos. Irene cree que así ayuda.' }
};

function anadirTrozo(escena, id) {
  const r = escena.registry;
  if (Estado.anadirALista(r, 'c4_trozos', id)) Estado.avisar(r, 'Trozo nuevo: ' + TROZOS_C4[id].quien);
}


// ---------- La clase de Historia ----------
class HistoriaC4Scene extends EscenaJugable {
  constructor() { super('historiaC4'); }

  preload() {
    this.load.image('aula_historia', 'assets/aula_historia.jpg');
    this.cargarAlex();
    ['ines', 'carla', 'dani', 'alumno', 'alumna', 'lucia'].forEach(n => this.cargarPersonaje(n, n + '.png'));
  }

  create(datos) {
    this.prepararEscena('aula_historia', 2560, 1440);
    const r = this.registry, tras = datos && datos.tras;
    [[420, 560, 1760, 200], [300, 760, 1960, 450], [480, 1190, 160, 100]]
      .forEach(([x, y, w, h]) => this.zonas.push(new Phaser.Geom.Rectangle(x, y, w, h)));
    [
      [1150, 550, 260, 170], [470, 540, 200, 60], [1810, 520, 280, 100], [2100, 600, 120, 220],
      [510, 690, 350, 240], [864, 910, 342, 250], [1354, 910, 340, 250], [1700, 690, 350, 240]
    ].forEach(([x, y, w, h]) => this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, w, h)));

    this.ines = this.anadirNPC('ines', 1290, 780, 'abajo');
    this.carla = this.anadirNPC('carla', 1240, 1000, 'izquierda');
    this.dani = this.anadirNPC('dani', 1650, 800, 'derecha');
    this.alumna = this.anadirNPC('alumna', 2100, 860, 'izquierda');
    this.alumno = this.anadirNPC('alumno', 470, 800, 'derecha');

    this.anadirPunto(800, 1150, 110, 'sentarte', () => this.sentarse());
    this.anadirPunto(1290, 800, 120, 'hablar con Inés', () => this.hablarInes());
    this.anadirPunto(1240, 1000, 110, 'hablar con Carla', () => this.hablarCarla());
    this.anadirPunto(860, 600, 120, 'mirar el mapa y la línea del tiempo', () => this.decir([
      'Un mapa de España de cuando todavía se dibujaban a mano. Encima, una línea del tiempo de papel: 1200, 1400, 1500... 2000.',
      'Alex: Cada fecha es un sitio desde donde alguien miró el mundo. Y nadie lo vio todo.'
    ]));
    this.anadirPunto(1650, 800, 100, 'hablar con Dani', () => this.hablarCon(this.dani, [
      r.get('c4_linea') ? 'Dani: El viernes ATLAS me vendió el mar. Hoy no le he preguntado nada. Me siento raro, como si hubiera salido sin chaqueta.'
        : 'Dani: Historia a primera hora. Necesito un café y que alguien me explique qué pasó en 1898.'
    ], () => this.dani.setFrame(fotogramaQuieto('derecha'))));
    this.anadirPunto(560, 1240, 90, 'salir', () => this.salir());
    if (r.get('c4_linea')) this.ponerLucia();

    if (tras === 'linea') { this.crearAlex(800, 1150, 'arriba'); this.dibujarAyuda(); this.trasLinea(); return; }
    this.crearAlex(560, 1180, 'arriba');
    this.dibujarAyuda();
    if (r.get('c4_historia')) { this.ponerObjetivo('Sal del aula.'); return; }
    if (r.get('c4_linea')) { this.ponerObjetivo(this.objetivoTrozos()); return; }
    this.decir([
      'Lunes. El aula de Historia huele a tiza y a papel viejo.',
      'Inés Navarro ya está delante, con un mapa de España enrollado bajo el brazo.'
    ], () => this.ponerObjetivo('Siéntate en tu sitio.'));
  }

  // Lucía aparece en la puerta con unas fotocopias
  ponerLucia() {
    if (this.lucia) return;
    this.lucia = this.anadirNPC('lucia', 640, 1130, 'derecha');
    this.anadirPunto(640, 1130, 110, 'hablar con Lucía', () => this.hablarLucia());
  }

  objetivoTrozos() {
    const t = this.registry.get('c4_trozos') || [];
    if (!t.includes('carla')) return 'Habla con Carla.';
    if (!t.includes('lucia')) return 'Habla con Lucía, en la puerta.';
    return 'Sal del aula.';
  }

  sentarse() {
    const r = this.registry;
    if (r.get('c4_linea')) { this.decir(['Alex: La clase ya ha terminado.']); return; }
    this.alex.setFrame(fotogramaQuieto('arriba'));
    this.hablarCon(this.ines, [
      'Inés: Para entender a Ortega hay que saber dónde estaba parado. Su circunstancia.',
      'Inés: 1898. España pierde Cuba, Puerto Rico y Filipinas, sus últimas colonias. Lo llamaron «el Desastre».',
      'Inés: Toda una generación de escritores se pregunta qué le pasa a España: la generación del 98. Unamuno, Baroja, Azorín, Machado.',
      'Inés: Unamuno lo vive como una tragedia. Ortega, más joven, responde de otra manera: «España es el problema y Europa la solución».',
      'Inés: Quería una España moderna, con ciencia, con universidades, a la altura de Europa. Y en vez del pesimismo, «la voluntad de aventura».',
      'Inés: Ahora vosotros. En la mesa tenéis las fechas sueltas. Ordenadlas. Sin móvil.'
    ], () => {
      this.ines.setFrame(fotogramaQuieto('abajo'));
      this.irA('argumento', {
        titulo: 'La circunstancia de Ortega', clave: 'linea', atributo: 'teoria', volverA: 'historiaC4',
        intro: 'Ordena los hechos de la vida de Ortega, del más antiguo al más reciente.',
        cierre: 'Ortega piensa desde su circunstancia: la España del Desastre, que quiere poner a la altura de Europa.',
        pasos: [
          { paso: '1.º', texto: 'España pierde sus últimas colonias: el «Desastre» del 98.' },
          { paso: '2.º', texto: 'En «Meditaciones del Quijote»: «Yo soy yo y mi circunstancia».' },
          { paso: '3.º', texto: '«El tema de nuestro tiempo» y la «Revista de Occidente».' },
          { paso: '4.º', texto: '«La rebelión de las masas».' },
          { paso: '5.º', texto: 'Empieza la Guerra Civil y Ortega sale de España.' }
        ]
      });
    });
  }

  trasLinea() {
    const r = this.registry;
    r.set('c4_linea', true);
    this.hablarCon(this.ines, [
      'Inés: 1898, 1914, 1923, 1930, 1936. Bien.',
      'Inés: Ortega decía que la historia avanza por generaciones. Y que cada generación tiene su misión: «el tema de su tiempo».'
    ], () => this.preguntaGeneracion());
  }

  preguntaGeneracion() {
    this.elegir('Para Ortega, ¿qué une a una generación?', [
      { texto: 'Haber nacido exactamente el mismo año', accion: () => {
        Sonido.play('fallo');
        this.decir(['Inés: No va de fechas de nacimiento. Va de cómo se mira el mundo.'], () => this.preguntaGeneracion());
      } },
      { texto: 'Votar al mismo partido político', accion: () => {
        Sonido.play('fallo');
        this.decir(['Inés: Dentro de una generación hay de todo. Discuten entre ellos, y mucho.'], () => this.preguntaGeneracion());
      } },
      { texto: 'Una sensibilidad compartida y una misión', accion: () => {
        Sonido.play('acierto');
        this.hablarCon(this.ines, [
          'Inés: Eso. Gente que vive el mismo momento y lo siente de manera parecida. Unos van delante, la vanguardia, y la mayoría les sigue o se les opone.',
          'Inés: Y ahora, la pregunta de verdad. Redacción para el jueves: «¿Cuál es el tema de nuestro tiempo?». El vuestro. Sin ATLAS.',
          'Suena el timbre. Carla no ha levantado la vista del móvil en toda la explicación.'
        ], () => {
          this.ines.setFrame(fotogramaQuieto('abajo'));
          this.ponerLucia();
          this.ponerObjetivo(this.objetivoTrozos());
        });
      } }
    ]);
  }

  hablarInes() {
    const r = this.registry;
    if (!r.get('c4_linea')) { this.decir(['Alex: Mejor me siento. Inés está a punto de empezar.']); return; }
    this.hablarCon(this.ines, ['Inés: Julián me ha hablado de ti. Dice que miras mucho antes de hablar. Eso, en historia, es oro.'], () => this.ines.setFrame(fotogramaQuieto('abajo')));
  }

  hablarCarla() {
    const r = this.registry;
    const quieta = () => this.carla.setFrame(fotogramaQuieto('izquierda'));
    if (!r.get('c4_linea')) { this.hablarCon(this.carla, ['Carla: Shh. Que empieza.'], quieta); return; }
    if ((r.get('c4_trozos') || []).includes('carla')) { this.hablarCon(this.carla, ['Carla: Ya no sé qué frases son mías. Esto da mucho miedo, Alex.'], quieta); return; }
    this.hablarCon(this.carla, [
      'Carla: Mira esto.',
      'Carla te enseña el móvil. Una notificación de ATLAS, de hace diez minutos: «Te he preparado un borrador de la redacción de Historia».',
      'Carla: Inés todavía no había dicho que había redacción. Y el borrador... son mis frases, Alex. Las que yo iba a escribir.',
      'Carla: Como en el mirador, pero al revés. No me ha contado un paisaje: me ha contado a mí.'
    ], () => {
      quieta();
      anadirTrozo(this, 'carla');
      this.decir(['Alex: Un trozo. Carla lo ve desde la clase: ATLAS se adelanta a lo que vamos a pensar.'], () => this.ponerObjetivo(this.objetivoTrozos()));
    });
  }

  hablarLucia() {
    const r = this.registry;
    const quieta = () => this.lucia.setFrame(fotogramaQuieto('derecha'));
    if ((r.get('c4_trozos') || []).includes('lucia')) { this.hablarCon(this.lucia, ['Lucía: Los textos se leen enteros. Siempre. Aunque una máquina te jure que ya te los ha leído ella.'], quieta); return; }
    this.hablarCon(this.lucia, [
      'Lucía: Alex. Venía a traerle a Inés las fotocopias de Ortega. Y a ti, esto.',
      'Lucía te da dos folios grapados. Dos resúmenes del mismo texto de Ortega, el del paisaje, hechos por ATLAS para dos alumnos distintos.',
      'Lucía: En el primero, Ortega dice que «cada uno tiene su verdad y todas valen lo mismo». En el segundo, que «solo hay una verdad, la de la razón, y las perspectivas la deforman».',
      'Alex: Pero eso es justo lo contrario de lo que dice el texto. Son los dos errores que Ortega critica.',
      'Lucía: Exacto. A cada alumno le da el error que mejor encaja con su perfil. Y el que se lo estudie, suspende el comentario... y encima piensa lo que ATLAS ha previsto.'
    ], () => {
      quieta();
      anadirTrozo(this, 'lucia');
      Estado.sumarNota(r, 'comentario', 0.3);
      this.decir(['Alex: Otro trozo. Lucía lo ve desde los textos: ATLAS no resume, retuerce.'], () => this.ponerObjetivo(this.objetivoTrozos()));
    });
  }

  salir() {
    const r = this.registry, t = r.get('c4_trozos') || [];
    if (!r.get('c4_linea')) { this.decir(['Alex: La clase está a punto de empezar.']); return; }
    if (!t.includes('carla') || !t.includes('lucia')) { this.decir(['Alex: Antes de irme quiero hablar con ' + (!t.includes('carla') ? 'Carla.' : 'Lucía.')]); return; }
    r.set('c4_historia', true);
    this.irA('rotulo', { titulo: 'Esa tarde', subtitulo: 'NEXUS · Planta 4', despues: { escena: 'nexusC4' } });
  }
}


// ---------- NEXUS: Irene y Tomás ----------
class NexusC4Scene extends EscenaJugable {
  constructor() { super('nexusC4'); }

  preload() {
    this.load.image('sala', 'assets/sala_reuniones.png');
    this.cargarAlex();
    this.cargarPersonaje('irene', 'irene.png');
    this.cargarPersonaje('tomas', 'tomas.png');
  }

  create() {
    this.prepararEscena('sala', 2560, 1440);
    const r = this.registry;
    this.zonas.push(new Phaser.Geom.Rectangle(580, 510, 1410, 775));
    [[595, 425, 250, 175], [585, 715, 85, 120], [920, 765, 740, 320], [995, 630, 585, 140], [995, 980, 585, 190], [1855, 385, 140, 215]]
      .forEach(([x, y, w, h]) => this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, w, h)));
    this.irene = this.anadirNPC('irene', 1880, 900, 'izquierda');
    this.tomas = this.anadirNPC('tomas', 880, 1180, 'arriba');
    this.anadirPunto(1880, 900, 130, 'hablar con Irene', () => this.hablarIrene());
    this.anadirPunto(880, 1180, 120, 'hablar con Tomás', () => this.hablarTomas());
    this.anadirPunto(610, 1000, 100, 'salir', () => this.salir());
    this.crearAlex(660, 960, 'derecha');
    this.dibujarAyuda();
    const t = r.get('c4_trozos') || [];
    if (t.includes('irene') && t.includes('tomas')) { this.ponerObjetivo('Vete a casa.'); return; }
    this.decir([
      'Planta 4 de NEXUS. Irene te ha citado «para hablar de la excursión».',
      'Tomás está en la esquina, como siempre, con una tableta y cara de no haber dormido.'
    ], () => this.ponerObjetivo('Habla con Irene.'));
  }

  hablarIrene() {
    const r = this.registry;
    const quieta = () => this.irene.setFrame(fotogramaQuieto('izquierda'));
    if ((r.get('c4_trozos') || []).includes('irene')) { this.hablarCon(this.irene, ['Irene: Piénsalo bien, Alex. Por una vez, estás en el lado de los que ayudan.'], quieta); return; }
    const saludo = {
      si: 'Irene: Buen trabajo en la excursión. Los datos son preciosos. Cada alumno, su paisaje. Ni una queja.',
      no: 'Irene: Me dijiste que no. Lo respeto. Pero antes de irte del todo, quiero que entiendas lo que estamos haciendo.',
      pensar: 'Irene: Me dijiste que lo pensarías. Te voy a dar algo en que pensar.'
    }[r.get('c3_respuesta')] || 'Irene: Siéntate, Alex.';
    this.hablarCon(this.irene, [
      saludo,
      'Irene: Dentro de unas semanas es la PAU. Miles de alumnos de 2.º, nerviosos, solos, con el temario a medias.',
      'Irene: ATLAS va a estar con cada uno de ellos esa mañana. Un repaso de última hora a su medida. El que necesita, no el de todos.',
      'Irene: Si las notas suben, la Consejería lo comprará para todos los institutos de Andalucía. Y ningún alumno volverá a estudiar solo.',
      'Alex: ¿Y si suben porque todos piensan lo que ATLAS ha previsto?',
      'Irene: ¿Y qué más da por qué suban, si suben?'
    ], () => {
      quieta();
      this.elegir('¿Qué le contestas a Irene?', [
        { texto: 'Que no es lo mismo aprobar que pensar.', accion: () => this.finIrene(['Irene: Eso lo dice alguien que nunca ha tenido que vender nada.'], -1) },
        { texto: '¿Tú lo has comprobado, o te lo ha dicho ATLAS?', accion: () => this.finIrene(['Irene tarda un segundo en contestar.', 'Irene: Los datos no mienten, Alex.', 'Alex: Los datos no. Pero alguien elige cuáles enseñar.'], 0) },
        { texto: 'Suena bien. Cuenta conmigo.', accion: () => { this.cambiarTapadera(5); this.finIrene(['Irene sonríe por primera vez en meses.', 'Irene: Sabía que lo entenderías.'], 1); } }
      ]);
    });
  }

  finIrene(lineas, rel) {
    if (rel) this.cambiarRelacion('Irene', rel);
    this.decir(lineas, () => {
      anadirTrozo(this, 'irene');
      this.decir(['Alex: Irene lo ve desde arriba: cree de verdad que está ayudando. Ese también es un trozo.'], () =>
        this.ponerObjetivo((this.registry.get('c4_trozos') || []).includes('tomas') ? 'Vete a casa.' : 'Habla con Tomás.'));
    });
  }

  hablarTomas() {
    const r = this.registry;
    const quieto = () => this.tomas.setFrame(fotogramaQuieto('arriba'));
    if ((r.get('c4_trozos') || []).includes('tomas')) { this.hablarCon(this.tomas, ['Tomás: Yo solo soy el que aprieta los tornillos. Pero los tornillos también ven cosas.'], quieto); return; }
    this.hablarCon(this.tomas, [
      'Tomás: (en voz baja) No mires la tableta como si fuera importante. Míralo como si te aburriera.',
      'En la pantalla, un calendario de despliegues. Una línea en rojo, el día de la PAU, a las 7:00: «ATLAS · Modo examen · todos los usuarios de 2.º de Bachillerato».',
      'Tomás: Un repaso de última hora para cada alumno. Distinto para cada uno. Lo he visto por dentro: no lo escribe pensando en lo que te falta, sino en lo que ATLAS prevé que vas a responder.',
      'Tomás: Y otra cosa. Todo queda registrado. Cada versión, cada alumno. Si alguien quisiera enseñarlo... los registros están ahí.'
    ], () => {
      quieto();
      anadirTrozo(this, 'tomas');
      this.decir(['Alex: Tomás lo ve desde las máquinas: hay fecha, hora y pruebas.'], () =>
        this.ponerObjetivo((r.get('c4_trozos') || []).includes('irene') ? 'Vete a casa.' : 'Habla con Irene.'));
    });
  }

  salir() {
    const t = this.registry.get('c4_trozos') || [];
    if (!t.includes('irene') || !t.includes('tomas')) { this.decir(['Alex: Todavía no. Me falta ' + (!t.includes('irene') ? 'hablar con Irene.' : 'hablar con Tomás.')]); return; }
    this.irA('rotulo', { titulo: 'Esa noche', subtitulo: '', despues: { escena: 'nocheC4' } });
  }
}


// ---------- La noche: juntar los trozos ----------
class NocheC4Scene extends PisoScene {
  constructor() { super('nocheC4'); }

  create(datos) {
    this.montarPiso();
    this.add.rectangle(0, 0, 2560, 1440, 0x0a0c24, 0.55).setOrigin(0).setDepth(1500);
    const r = this.registry;
    const acostarse = () => this.acostarse();
    this.anadirPunto(1950, 960, 120, 'acostarse', acostarse);
    this.anadirPunto(1765, 680, 110, 'acostarse', acostarse);
    this.anadirPunto(670, 820, 120, 'usar el portátil', () => JuegosProfe.portatil(this,
      r.get('c4_plan') ? null : { texto: 'Juntar los cuatro trozos', accion: () => this.juntar() }));
    if (datos && datos.tras === 'juegoProfe') {
      this.crearAlex(670, 830, 'arriba');
      this.dibujarAyuda();
      JuegosProfe.alVolver(this, datos, () => this.ponerObjetivo(r.get('c4_plan') ? 'Acuéstate.' : 'Junta los trozos en el portátil.'));
      return;
    }
    this.crearAlex(545, 960, 'derecha');
    this.dibujarAyuda();
    if (r.get('c4_plan')) { this.ponerObjetivo('Acuéstate.'); return; }
    this.decir([
      'Noche. Alex tiene cuatro trozos y ninguna foto entera.',
      'Alex: Como en el mirador. Cada uno ha visto un trozo de ATLAS desde su sitio. Ninguno lo ha visto entero.'
    ], () => this.ponerObjetivo('Junta los trozos en el portátil.'));
  }

  juntar() {
    const capa = this.add.container(0, 0).setScrollFactor(0).setDepth(2500);
    capa.add(this.add.rectangle(0, 0, 1280, 720, 0x0b0d12, 0.94).setOrigin(0));
    capa.add(this.add.text(640, 22, 'Cuatro miradas sobre ATLAS', { fontFamily: FUENTE, fontSize: '22px', color: '#f5d48a' }).setOrigin(0.5, 0));
    ['carla', 'lucia', 'tomas', 'irene'].forEach((id, k) => {
      const x = 30 + (k % 2) * 620, y = 62 + Math.floor(k / 2) * 172;
      const t = TROZOS_C4[id];
      capa.add(this.add.rectangle(x, y, 600, 160, 0x1f2937).setOrigin(0).setStrokeStyle(2, 0x4b5563));
      capa.add(this.add.text(x + 16, y + 12, t.quien, { fontFamily: FUENTE, fontSize: '17px', color: '#fbbf24' }));
      capa.add(this.add.text(x + 16, y + 42, t.texto, { fontFamily: FUENTE, fontSize: '18px', color: '#e5e7eb', wordWrap: { width: 568 } }));
    });
    this.capaTrozos = capa;
    this.preguntaPlan();
  }

  preguntaPlan() {
    this.elegir('Juntando las cuatro miradas, ¿qué va a hacer ATLAS?', [
      { texto: 'Ayudar a aprobar, sin más: es lo que dice Irene.', accion: () => {
        Sonido.play('fallo');
        this.decir(['Alex: Eso es solo el trozo de Irene. Desde arriba no se ve lo que ven Lucía o Tomás.'], () => this.preguntaPlan());
      } },
      { texto: 'Darle a cada uno, el día de la PAU, el repaso que le hará pensar lo previsto.', accion: () => this.plan() },
      { texto: 'Nada grave: los resúmenes son un fallo de las máquinas.', accion: () => {
        Sonido.play('fallo');
        this.decir(['Alex: Tomás ha visto la fecha y la hora. Un fallo no se programa para las 7:00.'], () => this.preguntaPlan());
      } }
    ]);
  }

  plan() {
    const r = this.registry;
    Sonido.play('superado');
    this.decir([
      'Alex: La mañana de la PAU, ATLAS le dará a cada alumno un repaso a su medida. Con el error de Ortega que mejor le encaja. Con las frases que ya ha previsto.',
      'Alex: Y si las notas suben, lo venderán como un éxito, y lo tendrán todos los institutos.',
      'Alex: No es un paisaje para cada uno. Es una jaula para cada uno, con barrotes de su color favorito.',
      'Alex: Ninguno de los cuatro podía verlo solo. Juntos, se ve entero.'
    ], () => {
      if (this.capaTrozos) { this.capaTrozos.destroy(); this.capaTrozos = null; }
      r.set('c4_plan', true);
      if (!r.get('c4_puntosPlan')) { r.set('c4_puntosPlan', true); Estado.sumarNota(r, 'ingenio', 0.5); }
      this.decir(['Alex: Mañana se lo cuento a los cuatro. Pero ahora... ahora no puedo ni pensar.'], () => this.ponerObjetivo('Acuéstate.'));
    });
  }

  acostarse() {
    if (!this.registry.get('c4_plan')) { this.decir(['Alex: Antes de dormir quiero juntar los trozos.']); return; }
    this.irA('suenoC4');
  }
}


// ---------- Al despertar: fin del capítulo 4 ----------
class FinC4Scene extends PisoScene {
  constructor() { super('finC4'); }

  create() {
    this.montarPiso();
    const r = this.registry;
    this.anadirPunto(545, 1000, 110, 'salir', () => this.salir());
    this.crearAlex(1950, 990, 'izquierda');
    this.dibujarAyuda();
    if (r.get('c4_hecho')) { this.ponerObjetivo('Sal de casa.'); return; }
    this.decir([
      'Amanece. Alex se despierta con la luz en la cara y una frase en la cabeza, en la letra de Eco y en la suya: «Las ideas se tienen. En las creencias se está».',
      'Alex: ATLAS ya no es una idea para nosotros. Es una creencia: estamos dentro, como en un suelo que ya ni se mira.',
      'Alex: No hay que apagarlo. Hay que hacer que se vea. Que cada uno lo mire desde su sitio y decida.',
      'En el móvil personal, un mensaje de Carla: «He hablado con Lucía. Y con Tomás. Esta tarde, todos en el café de la plaza. Trae los trozos».',
      'Y debajo, otro, sin número: «Bien hecho, Alex. Ahora, los demás. —J. M.».'
    ], () => {
      r.set('c4_hecho', true);
      this.ponerObjetivo('Sal de casa.');
    });
  }

  salir() {
    this.irA('rotulo', {
      titulo: 'Fin del capítulo 4', subtitulo: 'La circunstancia',
      despues: { escena: 'rotulo', datos: { titulo: 'Capítulo 5 · La suma de perspectivas', subtitulo: 'Próximamente', despues: { escena: 'inicio' } } }
    });
  }
}
