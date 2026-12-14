// Capítulo 1 · Escenas 1 y 2: Marín entra en el aula y la convierte en la caverna
// Pasos guardados en 'c1_paso': 0 inicio · 1 disertación oral hecha · 2 sombras hechas · 3 figuras hechas

// Puestos de cada personaje en el aula
const AULA_C1 = {
  puerta: [720, 1000],
  mesaMarin: [1290, 660],
  sitioAlex: [1119, 1000],
  fondoMarin: [1440, 1195],
  mesaFoco: [1290, 1190]
};

class CavernaScene extends EscenaJugable {
  constructor() { super('caverna'); }

  preload() {
    this.load.image('aula', 'assets/aula.png');
    this.cargarAlex();
    ['carla', 'dani', 'alumno', 'alumna', 'marin'].forEach(n => this.cargarPersonaje(n, n + '.png'));
  }

  create(datos) {
    this.prepararEscena('aula', 2560, 1440);
    const r = this.registry;
    const tras = datos && datos.tras;

    // Suelo (igual que en el aula del capítulo 0)
    this.zonas.push(
      new Phaser.Geom.Rectangle(770, 455, 1035, 765),
      new Phaser.Geom.Rectangle(700, 820, 70, 400),
      new Phaser.Geom.Rectangle(758, 455, 30, 105),
      new Phaser.Geom.Rectangle(748, 560, 40, 120),
      new Phaser.Geom.Rectangle(738, 680, 50, 140),
      new Phaser.Geom.Rectangle(1805, 700, 75, 520)
    );
    this.bloqueos.push(new Phaser.Geom.Rectangle(1170, 425, 235, 190));
    [825, 1165, 1505].forEach(x => [690, 855, 1010].forEach(y =>
      this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, 248, 150))));

    // Animaciones de Marín
    DIRECCIONES.forEach((d, i) => {
      if (this.anims.exists('andar-marin-' + d)) return;
      this.anims.create({
        key: 'andar-marin-' + d,
        frames: this.anims.generateFrameNumbers('marin', { start: i * POR_FILA, end: i * POR_FILA + 1 }),
        frameRate: 6, repeat: -1
      });
    });

    // La pizarra: Marín no la borra
    this.add.text(1285, 312, 'Llegas tarde, Alex.', {
      fontFamily: 'Georgia, "Times New Roman", serif', fontStyle: 'italic', fontSize: '52px', color: '#e8efe6'
    }).setOrigin(0.5).setAlpha(0.9).setAngle(-2);

    // La mesa del fondo con el foco y las figuras
    this.crearMesaFoco();

    // Compañeros, en sus sitios y mirando a la pizarra
    this.carla = this.anadirNPC('carla', 1459, 840, 'arriba');
    this.dani = this.anadirNPC('dani', 1119, 880, 'arriba');
    this.alumno = this.anadirNPC('alumno', 1459, 1000, 'arriba');
    this.alumna = this.anadirNPC('alumna', 1119, 745, 'arriba');

    this.oscuridad = this.add.rectangle(0, 0, 2560, 1440, 0x05070c, 0).setOrigin(0).setDepth(1500);
    this.luces = this.add.graphics().setDepth(1501).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0);
    [[1.0, 0.05], [0.8, 0.06], [0.6, 0.07]].forEach(([f, a]) => {
      this.luces.fillStyle(0xe8c48a, a).fillEllipse(1285, 300, 900 * f, 300 * f);
    });
    [[220, 0.05], [150, 0.07], [80, 0.09]].forEach(([rad, a]) => {
      this.luces.fillStyle(0xffd59a, a).fillCircle(1290, 1180, rad);
    });

    this.anadirPunto(AULA_C1.mesaFoco[0], AULA_C1.mesaFoco[1], 140, 'mirar la mesa del fondo', () => this.mirarMesa());
    this.anadirPunto(700, 960, 110, 'salir al patio', () => this.salir());
    this.anadirPunto(1290, 560, 110, 'mirar la mesa de Marín', () => this.mirarMesaMarin());

    const paso = r.get('c1_paso') || 0;
    if (tras === 'sombras') this.trasLasSombras();
    else if (tras === 'figuras') this.trasLasFiguras();
    else if (paso === 0) this.empezar();
    else this.retomar(paso);
    this.dibujarAyuda();
  }

  // ---------- Montaje ----------
  crearMesaFoco() {
    const [x, y] = AULA_C1.mesaFoco;
    const g = this.add.graphics().setDepth(y - 10);
    g.fillStyle(0x6b4a2e).fillRect(x - 70, y - 40, 140, 44);
    g.fillStyle(0x4a321f).fillRect(x - 70, y + 4, 140, 8);
    g.fillStyle(0x2b2b2b).fillRect(x - 64, y - 30, 22, 26);     // foco
    g.fillStyle(0xfff1c9).fillCircle(x - 53, y - 34, 9);
    dibujarFigura(g, 'caballo', x - 15, y - 24, 0.22, FIGURAS.caballo.color);
    dibujarFigura(g, 'jarra', x + 12, y - 24, 0.22, FIGURAS.jarra.color);
    dibujarFigura(g, 'arbol', x + 38, y - 26, 0.24, FIGURAS.arbol.color);
    dibujarFigura(g, 'moneda', x + 60, y - 20, 0.12, FIGURAS.moneda.color);
    this.bloqueos.push(new Phaser.Geom.Rectangle(x - 72, y - 42, 144, 56));
  }

  ponerMarin(x, y, dir) {
    if (!this.marin) {
      this.marin = this.add.sprite(x, y, 'marin', fotogramaQuieto(dir)).setOrigin(0.5, 0.93);
      this.marin.clave = 'marin';
    }
    this.marin.setPosition(x, y).setFrame(fotogramaQuieto(dir)).setDepth(y);
  }

  // Mueve un personaje por una lista de puntos y llama a alFinal al llegar
  caminar(sprite, puntos, alFinal) {
    if (!puntos.length) { sprite.anims.stop(); if (alFinal) alFinal(); return; }
    const [x, y] = puntos[0];
    const dx = x - sprite.x, dy = y - sprite.y;
    const dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'izquierda' : 'derecha') : (dy < 0 ? 'arriba' : 'abajo');
    sprite.anims.play('andar-' + sprite.clave + '-' + dir, true);
    this.tweens.add({
      targets: sprite, x, y, duration: Math.max(150, Math.hypot(dx, dy) / 0.22),
      onUpdate: () => sprite.setDepth(sprite.y),
      onComplete: () => { sprite.setFrame(fotogramaQuieto(dir)); this.caminar(sprite, puntos.slice(1), alFinal); }
    });
  }

  apagarLuces(instantaneo = false) {
    if (!instantaneo) Sonido.play('interruptor');
    const t = instantaneo ? 0 : 1200;
    this.tweens.add({ targets: this.oscuridad, fillAlpha: 0.82, duration: t });
    this.tweens.add({ targets: this.luces, alpha: 1, duration: t });
    this.oscuro = true;
  }

  encenderLuces() {
    this.tweens.add({ targets: this.oscuridad, fillAlpha: 0, duration: 900 });
    this.tweens.add({ targets: this.luces, alpha: 0, duration: 900 });
    this.oscuro = false;
  }

  nombre() { return this.registry.get('nombreFalso') || this.g('Daniel Ruiz', 'Lucía Ruiz'); }

  // ---------- Escena 1: Marín entra ----------
  empezar() {
    this.crearAlex(1060, 520, 'arriba');
    this.ponerMarin(AULA_C1.puerta[0], AULA_C1.puerta[1], 'derecha');
    this.marin.setVisible(false);
    this.bloqueado = true;

    // Rótulo del capítulo
    const t1 = this.add.text(640, 320, 'Capítulo 1', { fontFamily: FUENTE, fontSize: '44px', color: '#f3f4f6' })
      .setOrigin(0.5).setScrollFactor(0).setDepth(4000);
    const t2 = this.add.text(640, 385, 'La caverna', { fontFamily: FUENTE, fontSize: '26px', color: '#9ca3af' })
      .setOrigin(0.5).setScrollFactor(0).setDepth(4000);
    const fondo = this.add.rectangle(0, 0, 1280, 720, 0x0b0f17, 0.92).setOrigin(0).setScrollFactor(0).setDepth(3999);
    this.tweens.add({
      targets: [t1, t2, fondo], alpha: 0, delay: 2200, duration: 700,
      onComplete: () => { [t1, t2, fondo].forEach(o => o.destroy()); this.entraMarin(); }
    });
  }

  entraMarin() {
    this.bloqueado = false;
    this.decir(['La puerta se abre. Un hombre entra sin prisa, con una cartera de cuero bajo el brazo.'], () => {
      this.bloqueado = true;
      this.marin.setVisible(true);
      this.caminar(this.marin, [[790, 1000], [790, 640], AULA_C1.mesaMarin], () => {
        this.marin.setFrame(fotogramaQuieto('arriba'));
        this.time.delayedCall(700, () => {
          this.bloqueado = false;
          this.hablarCon(this.marin, [
            'El hombre mira la pizarra un buen rato. No la borra.',
            'Luego mira a Alex. Un segundo de más.',
            'Marín: Llegas tarde, sí. Pero has llegado.',
            'Marín: Julián Marín, Historia de la Filosofía. Tú eres ' + this.g('nuevo', 'nueva') + '. ¿Cómo te llamas?',
            'Alex: ' + this.nombre() + '.',
            'Marín: ' + this.nombre() + '... (lo repite despacio, como si lo probara) ¿Lo has elegido tú?',
            'Alex: ¿Perdón?',
            'Marín: Nada. Siéntate, ' + this.nombre().split(' ')[0] + '.'
          ], () => this.sentarAlex());
        });
      });
    });
  }

  sentarAlex() {
    this.bloqueado = true;
    this.cameras.main.fadeOut(300);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.alex.setPosition(AULA_C1.sitioAlex[0], AULA_C1.sitioAlex[1]).setDepth(AULA_C1.sitioAlex[1]);
      this.dir = 'arriba';
      this.pararAlex();
      this.alex.setDepth(this.alex.y);
      this.marin.setFrame(fotogramaQuieto('abajo'));
      this.cameras.main.stopFollow();
      this.cameras.main.centerOn(1290, 820);
      this.cameras.main.fadeIn(300);
      this.bloqueado = false;
      this.decir([
        'Marín: Empezamos por la pregunta de siempre. Y como hay alguien ' + this.g('nuevo', 'nueva') + ', empezamos por ' + this.g('él', 'ella') + '.',
        'Marín: ' + this.nombre().split(' ')[0] + ': ¿podemos fiarnos de lo que vemos?'
      ], () => this.disertacionOral());
    });
  }

  // ---------- Prueba 1: disertación en voz alta ----------
  disertacionOral() {
    const r = this.registry;
    const preparada = (r.get('disertacionAciertos') || 0) >= 5 || r.get('leyoCorreo');
    this.puntosOral = 0;
    if (r.get('leyoCorreo')) this.decir(['Alex (para sí): La pregunta del correo de Irene. Menos mal.'], () => this.oralTesis(preparada));
    else this.oralTesis(preparada);
  }

  oralTesis(preparada) {
    this.elegir('Tu tesis', [
      { texto: 'No siempre. Los sentidos a veces nos engañan.', accion: () => this.oralRespuesta(2,
        ['Alex: No siempre. Los sentidos a veces nos engañan.', 'Marín: Una postura matizada. Las más difíciles de defender. Sigue.'], preparada) },
      { texto: 'Sí. Lo que vemos es lo que hay.', accion: () => this.oralRespuesta(1,
        ['Alex: Sí. Lo que vemos es lo que hay.', 'Marín: Valiente. Veremos cuánto te dura.'], preparada) },
      { texto: 'No. Nunca podemos fiarnos de nada.', accion: () => this.oralRespuesta(1,
        ['Alex: No. Nunca podemos fiarnos de nada.', 'Marín: ¿Nada? ¿Ni siquiera de lo que acabas de decir?'], preparada) }
    ]);
  }

  oralRespuesta(puntos, lineas, preparada) {
    this.puntosOral += puntos;
    this.decir(lineas, () => this.oralArgumento(preparada));
  }

  oralArgumento(preparada) {
    const opciones = [
      { texto: 'Una ilusión óptica: dos líneas iguales parecen distintas.', accion: () => this.oralArg(2,
        ['Alex: Con una ilusión óptica dos líneas iguales parecen distintas. Los ojos ya nos han engañado alguna vez.',
         'Marín: Bien. Un caso concreto vale más que diez frases bonitas.']) },
      { texto: 'La caverna de Platón: los prisioneros confunden sombras con cosas.', accion: () => { this.dijoCaverna = true; this.oralArg(2,
        ['Alex: Como en la caverna de Platón. Los prisioneros solo ven sombras y creen que eso es la realidad.',
         'Marín: (sonríe por primera vez) Has dicho caverna.']); } },
      { texto: 'Porque lo dice la ciencia.', accion: () => this.oralArg(0,
        ['Alex: Porque lo dice la ciencia.',
         'Marín: La ciencia también empieza mirando. ¿Y si mira mal? Un argumento de autoridad no es un argumento.']) }
    ];
    if (preparada) {
      opciones.push({ texto: 'Los sentidos son un punto de partida, no una garantía.', accion: () => this.oralArg(3,
        ['Alex: Los sentidos son un punto de partida, no una garantía. Una ilusión engaña al ojo, pero la razón la descubre.',
         'Marín: ...Eso no lo has improvisado. Interesante.']) });
    }
    this.elegir('Tu argumento', opciones);
  }

  oralArg(puntos, lineas) {
    this.puntosOral += puntos;
    this.decir(lineas.concat(['Marín: Te pongo una objeción: sin los sentidos no sabrías nada del mundo. ¿Qué me contestas?']),
      () => this.elegir('Responde a la objeción', [
        { texto: 'Tiene razón. Entonces sí podemos fiarnos.', accion: () => this.oralFin(0,
          ['Alex: Tiene razón. Entonces sí podemos fiarnos.', 'Marín: Acabas de cambiar de tesis por una sola objeción. Eso en un examen se llama suspenso.']) },
        { texto: 'Por eso no hay que tirarlos, sino examinarlos con la razón.', accion: () => this.oralFin(2,
          ['Alex: Por eso no hay que tirarlos, sino examinarlos con la razón.', 'Marín: Reconoces la objeción y la respondes. Así se hace.']) },
        { texto: 'Los sentidos no sirven para nada.', accion: () => this.oralFin(1,
          ['Alex: Los sentidos no sirven para nada.', 'Marín: Exageras. Pero al menos mantienes tu postura.']) }
      ]));
  }

  oralFin(puntos, lineas) {
    this.puntosOral += puntos;
    const r = this.registry;
    const mejor = r.get('mejor_oral') || 0;
    if (this.puntosOral > mejor) {
      Estado.sumarNota(r, 'disertacion', Math.round((this.puntosOral - mejor) * 0.25 * 10) / 10);
      r.set('mejor_oral', this.puntosOral);
    }
    if (this.puntosOral >= 5) this.cambiarRelacion('Marin', 1);
    r.set('c1_paso', 1);
    const cierre = this.dijoCaverna
      ? ['Marín: Has dicho caverna. Pues vamos a ella.']
      : ['Marín: Nadie ha dicho «caverna». Lo digo yo. Vamos a ella.'];
    this.decir(lineas.concat(cierre, [
      'Marín baja las persianas una a una. Después va al fondo de la clase y enciende un foco.',
      'Marín: Todos mirando a la pared. Nadie se da la vuelta.'
    ]), () => {
      this.mostrarAvisos();
      this.empezarCaverna();
    });
  }

  // ---------- La caverna ----------
  empezarCaverna() {
    this.bloqueado = true;
    this.apagarLuces();
    this.caminar(this.marin, [[1790, 650], [1790, 1190], AULA_C1.fondoMarin], () => {
      this.marin.setFrame(fotogramaQuieto('izquierda'));
      this.time.delayedCall(600, () => {
        this.bloqueado = false;
        this.decir(['En la pared, sobre la pizarra, empiezan a moverse sombras.'], () => this.irA('sombras', {
          modo: 'sombras', clave: 'sombras', atributo: 'teoria', minimo: 3, volverA: 'caverna'
        }));
      });
    });
  }

  trasLasSombras() {
    const r = this.registry;
    r.set('c1_paso', Math.max(2, r.get('c1_paso') || 0));
    this.colocarOscuro();
    this.alex.setFrame(fotogramaQuieto('arriba'));
    const n = this.nombre().split(' ')[0];
    this.decir([
      'Marín: Para los prisioneros de Platón, eso es toda la realidad. No conocen otra. Ni la echan de menos.',
      'Marín: Pero imaginad que a uno lo liberan.',
      'Marín: ' + n + ', levántate. Date la vuelta.',
      'Alex se gira. El foco le da de lleno en la cara. Durante un momento no ve nada.'
    ], () => {
      this.cameras.main.flash(700, 255, 244, 214);
      this.cameras.main.startFollow(this.alex, true, 0.12, 0.12);
      this.desbloquearNotas(['dos_mundos']);
      this.ponerObjetivo('Ve al fondo del aula, a la mesa del foco.');
    });
  }

  colocarOscuro() {
    this.crearAlex(AULA_C1.sitioAlex[0], AULA_C1.sitioAlex[1], 'arriba');
    this.ponerMarin(AULA_C1.fondoMarin[0], AULA_C1.fondoMarin[1], 'izquierda');
    this.apagarLuces(true);
  }

  mirarMesa() {
    const r = this.registry;
    const paso = r.get('c1_paso') || 0;
    if (paso < 2) { this.decir(['Una mesa con un foco apagado.']); return; }
    if (paso >= 3) { this.decir(['El caballo de plástico, la jarra, el árbol de cartón y una moneda. Las «cosas» de la caverna.']); return; }
    this.decir(['Sobre la mesa, junto al foco, hay unas figuras. Las sombras salían de aquí.'], () =>
      this.irA('sombras', { modo: 'figuras', clave: 'figuras', atributo: 'teoria', minimo: 3, volverA: 'caverna' }));
  }

  // ---------- Escena 2: detrás del muro ----------
  trasLasFiguras() {
    const r = this.registry;
    r.set('c1_paso', 3);
    this.crearAlex(1180, 1185, 'derecha');
    this.ponerMarin(AULA_C1.fondoMarin[0], AULA_C1.fondoMarin[1], 'izquierda');
    this.apagarLuces(true);
    this.hablarCon(this.marin, [
      'Alex coge el caballo de plástico. En una pata, en letras diminutas: «Made in China».',
      'Marín: Y eso que tienes en la mano, ¿es el caballo? ¿O una copia de una copia?',
      'Marín: Para Platón, todos los caballos que ves, este de plástico y los de verdad, imitan algo que no ves: la Idea de caballo.',
      'Marín: Las cosas participan de las Ideas. Las imitan. Por eso las reconocemos, aunque todas sean distintas.'
    ], () => this.preguntaIdeas());
  }

  // Marín escribe una frase de República VI y pregunta a la clase
  preguntaIdeas() {
    const n = this.nombre().split(' ')[0];
    this.decir([
      'Marín escribe en la pizarra, a la luz del foco: «Las cosas son vistas pero no pensadas; las Ideas, pensadas, mas no vistas».',
      'Marín: República, libro sexto. ¿Qué quiere decir? Dani.',
      'Dani: Que las Ideas también se ven. Pero hay que fijarse mucho.',
      'Marín: Carla.',
      'Carla: Que las cosas en realidad no existen. Solo existen las Ideas.',
      'Marín: Casi. Los dos, casi. ' + n + '.'
    ], () => this.elegir('¿Qué quiere decir la frase?', [
      { texto: 'Que las Ideas se ven si uno se fija lo suficiente.', accion: () => this.respuestaIdeas(0,
        ['Alex: Que las Ideas se ven si uno se fija lo suficiente.', 'Dani: ¡Eso he dicho yo!', 'Marín: Y por eso no es. Ninguna Idea se ve: ni fijándose ni con gafas.']) },
      { texto: 'Lo sensible se ve; las Ideas solo se piensan.', accion: () => this.respuestaIdeas(1,
        ['Alex: Que lo sensible se capta con los sentidos y las Ideas solo con la razón.', 'Marín: Exacto. Ver y pensar son dos caminos distintos, hacia dos mundos distintos.']) },
      { texto: 'Que las cosas no existen: solo existen las Ideas.', accion: () => this.respuestaIdeas(0,
        ['Alex: Que las cosas no existen. Solo las Ideas.', 'Carla: Gracias.', 'Marín: Las cosas existen, pero a medias: nacen, cambian, mueren. Las Ideas son «lo que es» del todo.']) }
    ]));
  }

  respuestaIdeas(bien, lineas) {
    const r = this.registry;
    if (bien && !r.get('ideasBien')) { r.set('ideasBien', true); Estado.sumarNota(r, 'teoria', 0.5); this.cambiarRelacion('Marin', 1); }
    this.decir(lineas.concat([
      'Marín: Os dejo el fragmento en el tablón. Es texto de examen: el de República VI.',
      'Marín: Y ahora, antes de dar la luz, el mapa de la caverna. Yo señalo, vosotros decís qué es.'
    ]), () => { this.alegoria = 0; this.aciertosAlegoria = 0; this.preguntaAlegoria(); });
  }

  // El mapa de la caverna: qué significa cada elemento
  preguntaAlegoria() {
    const preguntas = [
      { el: 'los prisioneros encadenados', o: ['Los alumnos que no han hecho los deberes', 'Nosotros, atados a los sentidos', 'Los esclavos que trabajaban en Atenas'], c: 1,
        mal: 'Somos nosotros. Atados a lo que vemos y a lo que opinan los demás.' },
      { el: 'las sombras de la pared', o: ['Las imágenes: lo menos real', 'Las Ideas, que están en lo más alto', 'Los recuerdos de una vida anterior'], c: 0,
        mal: 'Son lo más bajo de todo: imágenes de imágenes.' },
      { el: 'las figuras y el fuego', o: ['Los dioses que gobiernan el mundo', 'Las matemáticas y sus figuras', 'Las cosas y su luz'], c: 2,
        mal: 'Son las cosas sensibles, iluminadas por una luz que no es la del sol.' },
      { el: 'la subida hacia la salida', o: ['Un castigo para el que desobedece', 'La educación', 'La muerte y el viaje del alma'], c: 1,
        mal: 'Es la educación. Duele, como el foco de antes, pero lleva hacia fuera.' },
      { el: 'el sol de fuera', o: ['La Idea de Bien', 'El poder del que gobierna', 'La razón de cada persona'], c: 0,
        mal: 'Es la Idea de Bien: lo que hace que todo lo demás se vea y exista.' }
    ];
    const q = preguntas[this.alegoria];
    if (!q) { this.finAlegoria(); return; }
    this.elegir('Marín señala ' + q.el + '. ¿Qué representa?', q.o.map((texto, i) => ({ texto, accion: () => {
      this.alegoria++;
      if (i === q.c) { this.aciertosAlegoria++; Sonido.play('acierto'); this.decir(['Marín: Bien.'], () => this.preguntaAlegoria()); }
      else { Sonido.play('fallo'); this.decir(['Marín: No. ' + q.mal], () => this.preguntaAlegoria()); }
    } })));
  }

  finAlegoria() {
    const r = this.registry;
    const mejor = r.get('mejor_alegoria') || 0;
    if (this.aciertosAlegoria > mejor) {
      Estado.sumarNota(r, 'teoria', Math.round((this.aciertosAlegoria - mejor) * 0.2 * 10) / 10);
      r.set('mejor_alegoria', this.aciertosAlegoria);
    }
    this.decir([
      'Marín: ' + this.aciertosAlegoria + ' de 5. ' + (this.aciertosAlegoria >= 4 ? 'Ese mapa ya no se te olvida.' : 'Repásalo: cae en el examen más de lo que crees.'),
      'Dani: Profe, que con la luz apagada me duermo.',
      'Marín: Dani, tú te duermes con la luz encendida.',
      'Alex mira hacia la clase. Todos miran a la pared. Todos menos Carla, que le mira a ' + this.g('él', 'ella') + '.',
      'Marín sube una persiana. La luz del mediodía entra de golpe.',
      'Marín: Lo que viene después en la caverna es salir. ' + this.nombre().split(' ')[0] + ', sal. El sol está fuera.'
    ], () => {
      this.encenderLuces();
      this.desbloquearNotas(['teoria_ideas', 'participacion']);
      this.ponerObjetivo('Sal al patio por la puerta del aula.');
    });
  }

  // ---------- Partida retomada ----------
  retomar(paso) {
    if (paso === 1) {
      this.colocarOscuro();
      this.decir(['Marín: Todos mirando a la pared.'], () => this.irA('sombras', {
        modo: 'sombras', clave: 'sombras', atributo: 'teoria', minimo: 3, volverA: 'caverna'
      }));
    } else if (paso === 2) {
      this.colocarOscuro();
      this.cameras.main.startFollow(this.alex, true, 0.12, 0.12);
      this.ponerObjetivo('Ve al fondo del aula, a la mesa del foco.');
    } else {
      this.crearAlex(1180, 1185, 'derecha');
      this.ponerMarin(AULA_C1.fondoMarin[0], AULA_C1.fondoMarin[1], 'izquierda');
      this.ponerObjetivo('Sal al patio por la puerta del aula.');
    }
  }

  // ---------- Detalles ----------
  mirarMesaMarin() {
    if (!this.oscuro) {
      this.decir(['La cartera de cuero de Marín. Mejor no tocarla delante de todos.']);
      return;
    }
    this.decir([
      'Con la clase a oscuras, nadie mira la mesa del profesor.',
      'Hay una agenda abierta. Con la misma letra que las notas a lápiz: «Día 1: la caverna. Traer foco. Él vendrá».',
      'Alex: «Él vendrá»...'
    ].map(l => l.replace('Él vendrá».', this.g('Él vendrá».', 'Ella vendrá».')).replace('«Él vendrá»...', this.g('«Él vendrá»...', '«Ella vendrá»...'))),
    () => this.registry.set('vioAgenda', true));
  }

  salir() {
    if ((this.registry.get('c1_paso') || 0) < 3) {
      this.decir(['Alex: Marín ha dicho que nadie se mueve. Mejor no salir ahora.']);
      return;
    }
    this.irA('patio');
  }
}
