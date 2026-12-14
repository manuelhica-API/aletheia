// Capítulo 1 · Escena 5: el recreo y el departamento de Filosofía
// Pasos en 'c1_paso': 9 recreo · 10 mensaje de Tomás leído · 11 departamento terminado

// Mensaje de Tomás (llega al móvil de empresa)
function mensajeTomas(r) {
  const lineas = ['Mensaje de Tomás en el móvil de empresa:'];
  if (r.get('favorTomas')) lineas.push('«Me debes una. Departamento de Filosofía, puerta 101. Segundo cajón del archivador: carpeta B-03. Tráemela y estamos en paz.»');
  else lineas.push('«Departamento de Filosofía, puerta 101. Segundo cajón del archivador: carpeta B-03. Tráemela. Te interesa tanto como a mí.»');
  lineas.push('«La llave del archivador la esconde en un libro: donde Platón saca a los prisioneros a la luz.»');
  if (r.get('sabeTomas')) lineas.push('Alex: B-03. Su propia ficha. Tomás quiere saber qué escribió Marín de él.');
  else lineas.push('Alex: ¿Cómo sabe Tomás dónde guarda Marín las llaves?');
  return lineas;
}

// Preguntas de Dani antes de su control de Platón
const PREGUNTAS_DANI = [
  { p: 'Dani: ¿Cómo se llama eso de que conocer es recordar?', o: ['Dialéctica', 'Reminiscencia', 'Mayéutica', 'Participación'], c: 1 },
  { p: 'Dani: En la caverna, ¿qué son las sombras?', o: ['Las Ideas', 'Los filósofos', 'Las apariencias', 'La Idea de Bien'], c: 2 },
  { p: 'Dani: ¿Y cuál es la Idea que está por encima de todas?', o: ['La Justicia', 'La Belleza', 'La Igualdad', 'El Bien'], c: 3 }
];

class RecreoScene extends EscenaJugable {
  constructor() { super('recreo'); }

  preload() {
    this.load.image('pasillo', 'assets/pasillo.png');
    this.cargarAlex();
    this.cargarPersonaje('dani', 'dani.png');
  }

  create(datos) {
    this.prepararEscena('pasillo', 2560, 1440);
    const r = this.registry;
    this.zonas.push(
      new Phaser.Geom.Rectangle(10, 495, 2540, 170),
      new Phaser.Geom.Rectangle(1092, 495, 400, 520),
      new Phaser.Geom.Rectangle(1030, 1000, 520, 440)
    );
    this.bloqueos.push(new Phaser.Geom.Rectangle(1410, 470, 205, 40));   // banco

    // Números de las taquillas y cartel del departamento
    [211, 212, 213, 214, 215, 216, 217].forEach((n, i) =>
      this.add.text(352 + i * 64, 296, String(n), {
        fontFamily: 'Helvetica, Arial, sans-serif', fontSize: '15px', fontStyle: 'bold', color: '#3a3f47'
      }).setOrigin(0.5).setAlpha(0.8));
    this.add.rectangle(288, 316, 64, 30, 0xe9e4d6).setStrokeStyle(2, 0x6b7280);
    this.add.text(288, 316, 'Dpto.\nFilosofía', { fontFamily: 'Helvetica, Arial, sans-serif', fontSize: '10px', color: '#3a3f47', align: 'center' }).setOrigin(0.5);

    this.dani = this.anadirNPC('dani', 1520, 560, 'abajo');
    this.anadirPunto(1520, 560, 120, 'hablar con Dani', () => this.hablarConDani());
    this.anadirPunto(544, 540, 90, 'abrir la taquilla 214', () => this.abrirTaquilla());
    this.anadirPunto(190, 540, 110, 'entrar en el departamento', () => this.entrarDepartamento());
    this.anadirPunto(1280, 520, 90, 'entrar en 2.º B', () => { Sonido.play('pomo'); this.decir(['Alex: En el recreo, el aula está cerrada.']); });
    this.ponerTablon('tablon1', 0xfbf7ee, () => this.mirarTablon());

    const tras = datos && datos.tras;
    const paso = r.get('c1_paso') || 0;
    if (tras === 'departamento' || paso >= 11) {
      this.crearAlex(200, 580, 'derecha');
      if (paso >= 11) this.ponerObjetivo('Vuelve a clase cuando suene el timbre.');
    } else if (paso >= 10) {
      this.crearAlex(1290, 620, 'arriba');
      this.ponerObjetivo('Entra en el departamento de Filosofía (puerta 101).');
    } else this.llegar();
    this.dibujarAyuda();
  }

  // ---------- El móvil vibrando dentro de la taquilla 214 ----------
  empezarVibracion() {
    if (this.vibrando) return;
    this.vibrando = true;
    // La puerta de la 214 (un recorte del propio fondo) tiembla un poco
    this.puerta214 = this.add.image(0, 0, 'pasillo').setOrigin(0).setCrop(513, 300, 62, 172).setDepth(5);
    this.ondas = this.add.graphics().setDepth(6);
    this.bzz = this.add.text(640, 372, 'bzz bzz', {
      fontFamily: 'Helvetica, Arial, sans-serif', fontSize: '20px', fontStyle: 'bold italic', color: '#1f2937'
    }).setOrigin(0.5).setDepth(6).setAlpha(0);
    this.eventoVibracion = this.time.addEvent({ delay: 1800, loop: true, callback: () => this.pulsoVibracion() });
    this.pulsoVibracion();
  }

  pulsoVibracion() {
    // Temblor de la puerta
    this.tweens.add({ targets: this.puerta214, x: { from: -2, to: 2 }, duration: 45, yoyo: true, repeat: 6,
      onComplete: () => this.puerta214.setX(0) });
    // Ondas a los dos lados de la taquilla
    const onda = { r: 0, a: 1 };
    this.tweens.add({
      targets: onda, r: 1, a: 0, duration: 700,
      onUpdate: () => {
        const g = this.ondas;
        g.clear();
        [0, 1, 2].forEach(k => {
          const rad = 22 + k * 18 + onda.r * 18;
          g.lineStyle(4, 0x1f2937, onda.a * (1 - k * 0.25));
          g.beginPath(); g.arc(560, 395, rad, -0.7, 0.7, false); g.strokePath();
          g.beginPath(); g.arc(528, 395, rad, Math.PI - 0.7, Math.PI + 0.7, false); g.strokePath();
        });
      },
      onComplete: () => this.ondas.clear()
    });
    this.tweens.add({ targets: this.bzz, alpha: { from: 0.95, to: 0 }, y: { from: 372, to: 350 }, duration: 900 });
    this.zumbido();
  }

  // Zumbido corto, más fuerte cuanto más cerca está Alex
  zumbido() {
    try {
      const ctx = this.sound.context;
      if (!ctx || ctx.state !== 'running') return;
      const d = this.alex ? Phaser.Math.Distance.Between(this.alex.x, this.alex.y, 544, 520) : 1500;
      const vol = Phaser.Math.Clamp(0.06 * (1 - d / 1600), 0.004, 0.06);
      [0, 0.22].forEach(t0 => {
        const osc = ctx.createOscillator(), gan = ctx.createGain();
        osc.type = 'square';
        osc.frequency.value = 150;
        gan.gain.setValueAtTime(0, ctx.currentTime + t0);
        gan.gain.linearRampToValueAtTime(vol, ctx.currentTime + t0 + 0.02);
        gan.gain.setValueAtTime(vol, ctx.currentTime + t0 + 0.14);
        gan.gain.linearRampToValueAtTime(0, ctx.currentTime + t0 + 0.17);
        osc.connect(gan).connect(ctx.destination);
        osc.start(ctx.currentTime + t0);
        osc.stop(ctx.currentTime + t0 + 0.2);
      });
    } catch (e) { /* sin sonido, no pasa nada */ }
  }

  pararVibracion() {
    if (!this.vibrando) return;
    this.vibrando = false;
    this.eventoVibracion.remove();
    this.ondas.destroy(); this.bzz.destroy(); this.puerta214.destroy();
  }

  movilEnTaquilla() { return Estado.lista(this.registry, 'taquilla').includes('movil_empresa'); }

  llegar() {
    const r = this.registry;
    r.set('c1_paso', 9);
    this.crearAlex(1290, 1300, 'arriba');
    const lineas = ['Recreo. En un minuto los pasillos se vacían. Solo queda Dani, repasando unos apuntes en el banco.'];
    if (this.movilEnTaquilla()) {
      this.empezarVibracion();
      lineas.push('Bzzz. Bzzz. La vibración viene de las taquillas. De la 214.', 'Alex: El móvil de empresa. Lo dejé ahí.');
      this.decir(lineas, () => this.ponerObjetivo('Abre tu taquilla: el móvil de empresa está sonando.'));
    } else {
      lineas.push('Bzzz. El móvil de empresa vibra en el bolsillo de Alex.');
      this.decir(lineas.concat(mensajeTomas(r)), () => this.mensajeLeido());
    }
  }

  abrirTaquilla() {
    const r = this.registry;
    this.abrirMueble('taquilla214');
    if (this.movilEnTaquilla()) {
      this.pararVibracion();
      Estado.quitarDeLista(r, 'taquilla', 'movil_empresa');
      Estado.anadirALista(r, 'objetos', 'movil_empresa');
      this.decir(['Alex abre la taquilla. 3, 9, 9. El móvil de empresa sigue vibrando entre la tarjeta y la nota.']
        .concat(mensajeTomas(r)), () => this.mensajeLeido());
      return;
    }
    this.decir(['La taquilla 214. ' + (Estado.lista(r, 'taquilla').length ? 'Las cosas de NEXUS siguen al fondo.' : 'Casi vacía.')]);
  }

  // ---------- El tablón: el fragmento de Marín y el cartel de ATLAS ----------
  mirarTablon() {
    const r = this.registry;
    if (r.get('pintadaDecidida')) {
      this.decir(['La fotocopia de República VI y el cartel de ATLAS. «Y entonces, ¿quién piensa?»' + (r.get('respondioPintada') ? ' Debajo, tu «Tú».' : '')]);
      return;
    }
    this.decir([
      'En el tablón, la fotocopia que Marín prometió en clase: República VI. «Las cosas son vistas pero no pensadas; las Ideas, pensadas, mas no vistas».',
      'Al lado, un cartel nuevo: una cara sonriente, azul, y el lema de ATLAS: «Responde por ti».',
      'Debajo, alguien ha escrito a lápiz. La misma letra de las notas: «Y entonces, ¿quién piensa?».',
      'Alex: Marín.'
    ], () => {
      this.darTexto('rep_ideas');
      const opciones = [
        { texto: 'Dejarlo estar', accion: () => this.decidirPintada('nada', ['Alex: No es asunto mío. Todavía.']) },
        { texto: 'Escribir debajo, a lápiz: «Tú.»', accion: () => this.decidirPintada('responder', ['Alex coge un lápiz y escribe debajo, pequeño: «Tú».', 'Alex: Que lo lea quien tenga que leerlo.']) }
      ];
      if (Estado.lista(r, 'objetos').includes('movil_empresa')) {
        opciones.splice(1, 0, { texto: 'Hacer una foto con el móvil de empresa', accion: () => this.decidirPintada('foto',
          ['Clic. La foto queda en el móvil de NEXUS.', 'Alex: A Irene le va a interesar. ¿O no debería?']) });
      }
      this.elegir('¿Qué haces?', opciones);
    });
  }

  decidirPintada(tipo, lineas) {
    const r = this.registry;
    r.set('pintadaDecidida', true);
    if (tipo === 'foto') r.set('fotoPintada', true);
    if (tipo === 'responder') { r.set('respondioPintada', true); this.cambiarRelacion('Marin', 1); }
    this.decir(lineas);
  }

  mensajeLeido() {
    const r = this.registry;
    if ((r.get('c1_paso') || 0) < 10) r.set('c1_paso', 10);
    this.ponerObjetivo('Entra en el departamento de Filosofía (puerta 101).');
  }

  entrarDepartamento() {
    const paso = this.registry.get('c1_paso') || 0;
    if (paso < 10) { this.decir(['Puerta 101. «Departamento de Filosofía». Alex no tiene nada que hacer ahí. De momento.']); return; }
    if (paso >= 11) { this.decir(['Alex: Mejor no volver a entrar. Ya me he arriesgado bastante.']); return; }
    this.irA('departamento');
  }

  // ---------- Dani pide ayuda ----------
  hablarConDani() {
    const r = this.registry;
    if (r.get('daniAyudado')) {
      this.hablarCon(this.dani, ['Dani: Gracias por lo de antes. Si apruebo, te invito a algo de la máquina.']);
      return;
    }
    this.hablarCon(this.dani, [
      'Dani: Oye, tú que te sabías lo del patio... Tengo un control de Platón después del recreo y no me entero de nada.',
      'Dani: Tres preguntas. Si me las sabes, te debo una.'
    ], () => { this.preguntaDani = 0; this.aciertosDani = 0; this.siguienteDani(); });
  }

  siguienteDani() {
    const i = this.preguntaDani;
    if (i >= PREGUNTAS_DANI.length) { this.finDani(); return; }
    const q = PREGUNTAS_DANI[i];
    this.elegir(q.p, q.o.map((t, k) => ({
      texto: t, accion: () => {
        const bien = k === q.c;
        if (bien) this.aciertosDani++;
        this.preguntaDani++;
        this.decir([bien ? 'Dani: Vale, eso me suena.' : 'Dani: ¿Seguro? En los apuntes pone «' + q.o[q.c] + '».'], () => this.siguienteDani());
      }
    })));
  }

  finDani() {
    const r = this.registry;
    const a = this.aciertosDani;
    const mejor = r.get('mejor_dani') || 0;
    if (a > mejor) { Estado.sumarNota(r, 'teoria', Math.round((a - mejor) * 0.25 * 100) / 100); r.set('mejor_dani', a); }
    r.set('daniAyudado', true);
    this.cambiarRelacion('Dani', 1);
    this.decir([a === 3 ? 'Dani: Las tres. Para ser ' + this.g('repetidor', 'repetidora') + ', sabes un montón.' : 'Dani: Bueno, algo es algo. Gracias.'],
      () => this.mostrarAvisos());
  }
}


// ---------- El departamento de Filosofía ----------
class DepartamentoScene extends EscenaJugable {
  constructor() { super('departamento'); }

  preload() {
    this.load.image('departamento', 'assets/departamento.png');
    this.cargarAlex();
    this.cargarPersonaje('carla', 'carla.png');
  }

  create(datos) {
    this.prepararEscena('departamento', 2560, 1440);
    const r = this.registry;
    const tras = datos && datos.tras;

    this.zonas.push(
      new Phaser.Geom.Rectangle(400, 580, 1760, 660),
      new Phaser.Geom.Rectangle(300, 780, 100, 460),
      new Phaser.Geom.Rectangle(2160, 780, 120, 460)
    );
    [
      [505, 560, 80, 70],      // perchero
      [780, 540, 115, 80],     // archivador
      [1780, 540, 275, 80],    // estantería
      [965, 720, 635, 395],    // mesas, con las cajoneras hasta el suelo
      [1070, 650, 90, 70], [1395, 650, 90, 70],       // sillas de arriba
      [1035, 1040, 105, 120], [1380, 1040, 105, 120], // sillas de abajo
      [885, 1005, 70, 95]      // papelera
    ].forEach(([x, y, w, h]) => this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, w, h)));

    this.anadirPunto(838, 660, 100, 'abrir el archivador', () => this.abrirArchivador());
    this.anadirPunto(1915, 660, 130, 'mirar la estantería', () => this.mirarEstanteria());
    this.anadirPunto(1280, 590, 70, 'mirar el póster', () => this.mirarPoster());
    this.anadirPunto(1280, 705, 65, 'mirar los papeles de la mesa', () => this.mirarPapeles());
    this.anadirPunto(915, 870, 100, 'usar el ordenador de Marín', () => this.usarOrdenador());
    this.anadirPunto(1650, 1060, 110, 'abrir el cajón', () => this.abrirCajon());
    this.anadirPunto(330, 860, 100, 'salir al pasillo', () => this.salir());

    if (tras === 'comentario') { this.crearAlex(1280, 690, 'arriba'); this.trasElComentario(); }
    else if (tras === 'argumento') { this.crearAlex(1280, 690, 'arriba'); this.trasElArgumento(); }
    else if (tras === 'login') { this.crearAlex(915, 870, 'derecha'); this.trasElLogin(); }
    else if (tras === 'atlas') { this.crearAlex(915, 870, 'derecha'); this.ponerObjetivoActual(); }
    else this.llegar();
    this.dibujarAyuda();
  }

  ponerObjetivoActual() {
    const r = this.registry;
    if (!r.get('comentarioHecho')) this.ponerObjetivo('Busca la carpeta B-03. Y mira qué hay en la mesa de Marín.');
    else if (!r.get('b03Decidida')) this.ponerObjetivo('Busca la carpeta B-03 en el archivador.');
    else this.ponerObjetivo('Sal del departamento antes de que acabe el recreo.');
  }

  llegar() {
    this.crearAlex(380, 900, 'derecha');
    if (this.registry.get('entroDepartamento')) { this.ponerObjetivoActual(); return; }
    this.registry.set('entroDepartamento', true);
    this.decir([
      'El departamento de Filosofía. Huele a café frío y a papel.',
      'Cuatro mesas, un archivador, una estantería llena de libros. Y en la pared, un póster de un carro tirado por dos caballos alados.',
      'Alex: Diez minutos. Que no entre nadie.'
    ], () => this.ponerObjetivoActual());
  }

  // ---------- La llave en el libro ----------
  mirarEstanteria() {
    const r = this.registry;
    if (r.get('tieneLlaveArchivo')) { this.decir(['La República, libro VII, ya sin la llave dentro.']); return; }
    this.decir(['Libros de Platón, de Descartes, de Nietzsche, de Ortega. Muchos con tiras de papel asomando.',
      'Alex: «Donde Platón saca a los prisioneros a la luz»...'], () => this.elegirLibro());
  }

  elegirLibro() {
    this.elegir('¿Qué libro abres?', [
      { texto: 'Fedón', accion: () => this.libroEquivocado('El Fedón: el texto de la reminiscencia y la inmortalidad del alma. Subrayado entero. Pero sin llave.') },
      { texto: 'Menón', accion: () => this.libroEquivocado('El Menón: el esclavo y el cuadrado. Alex sonríe. Pero aquí no hay llave.') },
      { texto: 'República, libro VII', accion: () => this.libroCorrecto() },
      { texto: 'Banquete', accion: () => this.libroEquivocado('El Banquete: el amor y la Belleza. Bonito, pero sin llave.') }
    ]);
  }

  libroEquivocado(texto) {
    this.fallosLibro = (this.fallosLibro || 0) + 1;
    this.decir([texto]);
  }

  libroCorrecto() {
    const r = this.registry;
    r.set('tieneLlaveArchivo', true);
    if (!this.fallosLibro) Estado.sumarNota(r, 'ingenio', 0.5);
    this.decir([
      'La República. En el libro VII, justo en la página de la alegoría de la caverna, hay una llave pequeña pegada con celo.',
      'Alex: La alegoría de la caverna está en el libro VII de la República. Y Tomás lo sabía.'
    ], () => this.mostrarAvisos());
  }

  // ---------- El archivador y la carpeta B-03 ----------
  abrirArchivador() {
    const r = this.registry;
    if (r.get('b03Decidida')) { this.decir(['El archivador, cerrado otra vez.']); return; }
    if (!r.get('tieneLlaveArchivo')) {
      this.decir(['Un archivador gris de cuatro cajones. Cerrado con llave.', 'Alex: La llave está en un libro, según Tomás.']);
      return;
    }
    this.abrirMueble('archivador');
    this.decir([
      'La llave entra. Primer cajón: exámenes de la PAU de otros años, ordenados por autor.',
      'Segundo cajón: carpetas con códigos. B-01, B-02, B-03.',
      'La B-03 es la ficha de un alumno de 2.º B del curso pasado: Tomás R. Una foto: es él, con un año menos.',
      'Abajo, una nota a lápiz. La misma letra de siempre: «Vino a espiar y se quedó a aprender. Lástima que se lo llevaran».'
    ], () => this.entraCarla());
  }

  entraCarla() {
    const r = this.registry;
    this.carla = this.anadirNPC('carla', 380, 900, 'derecha');
    this.bloqueos.pop();     // Carla está en la puerta, pero no bloquea a Alex
    this.dir = this.mirarHacia(this.alex, this.carla);
    const sospecha = r.get('carlaSospecha');
    this.decir([
      'La puerta se abre.',
      'Carla: ...',
      'Carla: ¿Qué haces tú aquí?'
    ], () => this.elegir('¿Qué le dices a Carla?', [
      { texto: 'Busco a Marín. Me ha dicho que subiera.', accion: () => this.respuestaCarla(sospecha ? -5 : 0, 0,
        sospecha ? 'Carla: Ya. Marín está en la azotea. Como siempre. Tú lo sabrás.' : 'Carla: Pues aquí no está.') },
      { texto: 'Lo mismo que tú.', accion: () => this.respuestaCarla(0, 1,
        'Carla se queda callada un segundo. Luego, casi sonríe: «Touché».') },
      { texto: 'Nada. Ya me iba.', accion: () => this.respuestaCarla(-5, 0, 'Carla: Con una carpeta del archivador en la mano. Ya veo.') }
    ]));
  }

  respuestaCarla(tapadera, relacion, linea) {
    if (tapadera) this.cambiarTapadera(tapadera);
    if (relacion) this.cambiarRelacion('Carla', relacion);
    this.decir([
      linea,
      'Carla deja un sobre cerrado encima de la mesa de Marín. En el sobre pone, a mano: «J. M.».',
      'Carla: Yo no te he visto aquí. Y tú a mí tampoco.',
      'Carla se va sin cerrar la puerta.'
    ], () => {
      this.carla.destroy();
      this.registry.set('vioCarlaDepartamento', true);
      this.elegir('¿Qué haces con la carpeta B-03?', [
        { texto: 'Llevármela para Tomás', accion: () => this.decidirB03('llevada', ['Alex guarda la carpeta B-03 en la mochila.', 'Alex: Estamos en paz, Tomás. O eso espero.']) },
        { texto: 'Dejarla en su sitio', accion: () => this.decidirB03('dejada', ['Alex vuelve a dejar la carpeta en el cajón y cierra el archivador.', 'Alex: Que Tomás se lo pregunte a Marín. Si se atreve.']) }
      ]);
    });
  }

  decidirB03(decision, lineas) {
    const r = this.registry;
    r.set('b03', decision);
    r.set('b03Decidida', true);
    if (decision === 'llevada') this.darObjeto('carpeta_b03');
    this.decir(lineas, () => this.ponerObjetivoActual());
  }

  // ---------- La mesa de Marín: el primer comentario de texto ----------
  mirarPapeles() {
    const r = this.registry;
    if (r.get('comentarioHecho')) { this.decir(['La carpeta «PAU · Textos · Platón», con el texto del Fedón ya comentado.']); return; }
    if (!r.get('argumentoHecha')) {
      this.decir([
        'Encima de la mesa, una carpeta: «PAU · Textos · Platón». Y sobre ella, un folio roto en cinco trozos.',
        'Es un esquema de Marín, a lápiz: el argumento del Fedón, paso a paso. Alguien lo ha roto. O lo ha dejado así a propósito.'
      ], () => this.irA('argumento', {
        pasos: ARGUMENTO_FEDON, titulo: 'El esquema roto de Marín',
        intro: 'Fedón: el argumento de la reminiscencia. Pon los trozos en orden, del punto de partida a la conclusión.',
        cierre: 'De lo igual en sí a «conocer es recordar».',
        clave: 'argumento', atributo: 'teoria', volverA: 'departamento'
      }));
      return;
    }
    this.decir([
      'Encima de la mesa, una carpeta: «PAU · Textos · Platón». Dentro, un texto del Fedón y un folio en blanco que pone «Comentario».',
      'Alex: Si voy a hacerme pasar por alumno de Marín, más vale saber hacer esto.'
    ], () => this.irA('comentario', { clave: 'comentario', atributo: 'comentario', minimo: 1, volverA: 'departamento' }));
  }

  trasElArgumento() {
    this.darTexto('fedon_igual');
    this.darTexto('fedon_recordar');
    this.decir([
      'Alex: Vemos cosas iguales, pero nunca del todo. Si notamos que les falta algo, es que ya sabíamos qué es lo igual.',
      'Alex: Y eso no lo hemos aprendido en esta vida. Conocer es recordar.',
      'Alex: Como el cuadrado del patio.'
    ], () => this.mirarPapeles());
  }

  trasElComentario() {
    const r = this.registry;
    r.set('comentarioHecho', true);
    this.decir([
      'Alex: Primero, el problema y la idea principal. Después, relacionarlo con todo Platón. Y al final, compararlo con otra época.',
      'Alex: Tres cuestiones. Como en la PAU.'
    ], () => { this.desbloquearNotas(['comentario_pau']); this.ponerObjetivoActual(); });
  }

  // ---------- El ordenador de Marín ----------
  usarOrdenador() {
    const r = this.registry;
    if (r.get('loginMarinSuperada')) { this.verArchivosAtlas(); return; }
    this.decir(['Un ordenador viejo, encendido. Pide contraseña. Debajo del teclado, un pósit: «La Idea que está por encima de todas».'],
      () => this.irA('prueba', {
        titulo: 'Inicio de sesión · J. Marín',
        preguntas: [{ q: 'Contraseña (pista: «La Idea que está por encima de todas»)', o: ['VERDAD', 'BELLEZA', 'BIEN', 'JUSTICIA'], a: 2 }],
        minimo: 1,
        textoAprobado: 'Sesión iniciada.',
        textoSuspenso: 'Contraseña incorrecta.',
        textoSalir: 'Continuar',
        atributo: 'ingenio',
        clave: 'loginMarin',
        hora: '11:08',
        volverA: 'departamento'
      }));
  }

  trasElLogin() {
    if (this.registry.get('loginMarinSuperada')) this.verArchivosAtlas();
    else this.decir(['Alex: No era esa. La Idea que está por encima de todas... Está en mis notas.'], () => this.ponerObjetivoActual());
  }

  verArchivosAtlas() {
    this.irA('visor', {
      titulo: 'C:\\MARIN\\ATLAS\\notas.txt',
      hora: '11:09',
      volverA: 'departamento',
      tras: 'atlas',
      paginas: [{
        tipo: 'documento',
        cabecera: [['Archivo', 'notas.txt'], ['Asunto', 'ATLAS · prueba piloto']],
        texto: 'Prueba piloto de ATLAS: IES Fuente de la Peña. Grupo: 2.º B. Inicio previsto: septiembre.\n\n' +
          'Lo que no dicen los anuncios: ATLAS no solo responde. Aprende de cómo responde cada alumno, y después responde por él.\n\n' +
          'Platón quería que gobernaran los que han salido de la caverna. ATLAS quiere que nadie necesite salir.\n\n' +
          'Pendiente: hablar con Eco. Si es que Eco todavía recuerda.'
      }]
    });
    this.registry.set('leyoAtlasMarin', true);
  }

  // ---------- Opcionales ----------
  mirarPoster() {
    this.decir([
      'El póster: un auriga sobre un carro tirado por dos caballos alados. Uno blanco, que tira hacia arriba. Otro negro, que tira hacia abajo.',
      'Alex: El carro alado. Sale en los apuntes: el alma. Ya lo miraré con calma.'
    ]);
  }

  abrirCajon() {
    const r = this.registry;
    if (r.get('recuerdo3')) { this.abrirMueble('cajon'); this.decir(['El cajón de los exámenes antiguos.']); return; }
    r.set('recuerdo3', true);
    this.abrirMueble('cajon');
    this.decir([
      'Un cajón lleno de exámenes antiguos, corregidos a lápiz. Alex pasa las hojas sin pensar.',
      'Hasta que uno le hace parar. La letra de las correcciones es la misma que la de las notas.',
      'Y el nombre del alumno, arriba, es el suyo. El de verdad.'
    ], () => this.mostrarRecuerdo([
      'Un aula. Un examen. Alguien le devuelve la hoja y dice: «Te has dejado la conclusión. Como siempre».',
      'Alex se ríe. Ese «como siempre» le suena de algo.'
    ], () => this.decir(['Alex: Hace dos años. 2.º B. Marín. Yo estuve aquí.'], () => this.desbloquearNotas(['recuerdo_3']))));
  }

  mostrarRecuerdo(lineas, alFinal) {
    const capa = this.add.rectangle(0, 0, 1280, 720, 0x5a3c1e, 0).setOrigin(0).setScrollFactor(0).setDepth(2500);
    capa.setBlendMode(Phaser.BlendModes.MULTIPLY);
    const velo = this.add.rectangle(0, 0, 1280, 720, 0xe9d6b0, 0).setOrigin(0).setScrollFactor(0).setDepth(2501);
    this.bloqueado = true;
    this.tweens.add({ targets: capa, fillAlpha: 0.9, duration: 700 });
    this.tweens.add({
      targets: velo, fillAlpha: 0.25, duration: 700, onComplete: () => {
        this.bloqueado = false;
        this.decir(lineas, () => {
          this.bloqueado = true;
          this.tweens.add({ targets: [capa, velo], fillAlpha: 0, duration: 700, onComplete: () => {
            capa.destroy(); velo.destroy(); this.bloqueado = false; alFinal();
          } });
        });
      }
    });
  }

  salir() {
    const r = this.registry;
    if (!r.get('comentarioHecho') || !r.get('b03Decidida')) {
      this.decir([!r.get('b03Decidida') ? 'Alex: Todavía no he encontrado la carpeta de Tomás.' : 'Alex: Antes, la carpeta de la mesa de Marín. Puede que me sirva.']);
      return;
    }
    r.set('c1_paso', 11);
    this.decir(['Alex sale al pasillo justo cuando suena el timbre. Fin del recreo.'],
      () => this.irA('rotulo', { titulo: 'Escena 6 · El informe', subtitulo: 'Esa tarde, al terminar las clases', siguiente: 'salida' }));
  }
}


// ---------- El comentario de texto (formato PAU) ----------
const TEXTO_FEDON = '—Examina ya —dijo él— si esto es de este modo. Decimos que existe algo igual. No me refiero a un madero igual a otro madero ni a una piedra con otra piedra ni a ninguna cosa de esa clase, sino a algo distinto, que subsiste al margen de todos esos objetos, lo igual en sí mismo. ¿Decimos que eso es algo, o nada?\n' +
  '—Lo decimos, ¡por Zeus! —dijo Simmias—, y de manera rotunda.\n' +
  '—¿Es que, además, sabemos lo que es?\n' +
  '—Desde luego que sí —repuso él.\n' +
  '—¿De dónde, entonces, hemos obtenido ese conocimiento? ¿No, por descontado, de las cosas que ahora mismo mencionábamos, de haber visto maderos o piedras o algunos otros objetos iguales, o a partir de esas cosas lo hemos intuido, siendo diferente de ellas? ¿O no te parece que es algo diferente? Examínalo con este enfoque. ¿Acaso piedras que son iguales y leños que son los mismos no le parecen algunas veces a uno iguales, y a otro no?';

const COMENTARIO_C1 = [
  { p: '¿Qué problemas filosóficos aborda el texto?', o: ['El de la justicia y el Estado', 'El de la realidad y el del conocimiento', 'El de la existencia de Dios', 'El de la relación entre alma y cuerpo'], c: 1,
    mal: 'Fíjate en las dos preguntas del texto: qué existe («decimos que existe algo igual») y de dónde viene el conocimiento.' },
  { p: '¿Dónde está la idea principal?', o: ['«Lo decimos, ¡por Zeus!»', '«¿Es que, además, sabemos lo que es?»', '«Algo distinto, que subsiste al margen de todos esos objetos, lo igual en sí mismo»', '«¿Acaso piedras que son iguales no le parecen algunas veces a uno iguales, y a otro no?»'], c: 2,
    mal: 'La idea principal es la tesis: lo que el autor afirma, no lo que pregunta ni lo que responde Simmias.' },
  { p: '«Lo igual en sí mismo» es...', o: ['Dos maderos iguales entre sí', 'Una impresión de los sentidos', 'Lo que opina Simmias', 'La Idea de igualdad'], c: 3,
    mal: 'Platón dice que no se refiere a maderos ni a piedras, sino a algo distinto de todas esas cosas: el mundo inteligible.' },
  { p: 'Más adelante en el Fedón, ¿cómo responde Platón a «de dónde hemos obtenido ese conocimiento»?', o: ['Lo recordamos: reminiscencia', 'De las cosas iguales que vemos', 'De la costumbre', 'De lo que enseñan los maestros'], c: 0,
    mal: 'El texto descarta que venga de las cosas que vemos. Piensa en el patio.' }
];
const COMENTARIO_C2 = ['Dualismo ontológico: los dos mundos', 'Dualismo epistemológico: reminiscencia, dialéctica y la línea',
  'Dualismo antropológico: cuerpo y alma', 'Ética y política: la justicia y el Estado', 'Conclusión: la caverna o la línea, en breve'];
const COMENTARIO_C2_ORDEN = [3, 0, 4, 1, 2];   // cómo aparecen desordenados

class ComentarioScene extends Phaser.Scene {
  constructor() { super('comentario'); }

  init(datos) { this.datos = datos; }

  create() {
    this.sans = 'Helvetica, Arial, sans-serif';
    this.fase = 1;          // 1: cuestión 1 · 2: cuestión 2 · 3: cuestión 3 · 4: fin
    this.paso = 0;
    this.errores = 0;
    this.seleccion = 0;
    this.guion = [];
    this.add.rectangle(0, 0, 1280, 720, 0x2a2420).setOrigin(0);   // la mesa

    // La hoja del texto, con el aire de los apuntes de clase
    const g = this.add.graphics();
    g.fillStyle(0x000000, 0.3).fillRect(46, 46, 560, 640);
    g.fillStyle(0xfffdfb).fillRect(40, 40, 560, 640);
    g.fillStyle(0xf1d3db).fillRect(40, 40, 560, 44);
    this.add.text(64, 62, 'TEXTO DE PLATÓN', { fontFamily: this.sans, fontSize: '16px', fontStyle: 'bold', color: '#b9566f' }).setOrigin(0, 0.5);
    this.add.text(576, 62, 'PAU · Fedón, 74a', { fontFamily: this.sans, fontSize: '14px', color: '#b9566f' }).setOrigin(1, 0.5);
    this.add.text(64, 104, TEXTO_FEDON, { fontFamily: 'Georgia, serif', fontSize: '18px', color: '#2a2328', wordWrap: { width: 510 }, lineSpacing: 7 });
    this.add.text(576, 662, 'Trad. de C. García Gual', { fontFamily: this.sans, fontSize: '11px', color: '#9a8a90' }).setOrigin(1, 0.5);

    this.titulo = this.add.text(640, 50, '', { fontFamily: this.sans, fontSize: '15px', fontStyle: 'bold', color: '#e8a5b6' });
    this.pregunta = this.add.text(640, 80, '', { fontFamily: this.sans, fontSize: '22px', color: '#f3f4f6', wordWrap: { width: 600 }, lineSpacing: 5 });
    this.lista = this.add.text(640, 430, '', { fontFamily: this.sans, fontSize: '16px', color: '#a6cf7e', wordWrap: { width: 600 }, lineSpacing: 6 });
    this.comentario = this.add.text(640, 640, '', { fontFamily: this.sans, fontSize: '17px', color: '#e8c48a', wordWrap: { width: 600 }, lineSpacing: 4 }).setOrigin(0, 1);
    this.opciones = [];

    this.teclas = this.input.keyboard.createCursorKeys();
    this.teclaE = this.input.keyboard.addKey('E');
    this.teclaIntro = this.input.keyboard.addKey('ENTER');
    this.cameras.main.fadeIn(400);
    this.mostrar();
  }

  mostrar() {
    this.opciones.forEach(o => o.destroy());
    this.opciones = [];
    this.seleccion = 0;
    if (this.fase === 1) {
      const q = COMENTARIO_C1[this.paso];
      this.titulo.setText('CUESTIÓN 1 · Ideas y problema filosófico del texto  (' + (this.paso + 1) + '/4)');
      this.pregunta.setText(q.p);
      this.ponerOpciones(q.o.map((t, i) => ({ t, i })));
    } else if (this.fase === 2) {
      this.titulo.setText('CUESTIÓN 2 · Relaciona el texto con la filosofía del autor');
      this.pregunta.setText('Ordena tu guion. Se empieza enlazando con la cuestión 1. ¿Qué va ahora?');
      const restantes = COMENTARIO_C2_ORDEN.filter(i => !this.guion.includes(i));
      this.ponerOpciones(restantes.map(i => ({ t: COMENTARIO_C2[i], i })));
      this.lista.setText(this.guion.map((i, k) => (k + 1) + '. ' + COMENTARIO_C2[i]).join('\n'));
    } else if (this.fase === 3) {
      this.titulo.setText('CUESTIÓN 3 · Compara con otra época');
      this.pregunta.setText('Aquí se compara cómo trata el problema otra corriente de otra época. En tus apuntes, Platón se confronta con el vitalismo de Nietzsche, que rechaza el mundo de las Ideas.\n\nTodavía no conoces a Nietzsche. Esta cuestión se abrirá cuando lo conozcas.');
      this.lista.setText('');
      this.comentario.setText('Pulsa E para terminar.');
    }
  }

  ponerOpciones(items) {
    const y0 = this.pregunta.y + this.pregunta.height + 26;
    let y = y0;
    items.forEach((it, k) => {
      const o = this.add.text(660, y, it.t, { fontFamily: this.sans, fontSize: '18px', color: '#d1d5db', wordWrap: { width: 560 } })
        .setInteractive({ useHandCursor: true });
      o.idx = it.i; o.base = it.t;
      o.on('pointerover', () => { this.seleccion = k; this.pintar(); });
      o.on('pointerdown', () => { this.seleccion = k; this.responder(); });
      this.opciones.push(o);
      y += o.height + 14;
    });
    if (this.fase === 2) this.lista.setY(Math.max(430, y + 10));
    this.pintar();
  }

  pintar() {
    this.opciones.forEach((o, k) => o.setText((k === this.seleccion ? '▸ ' : '   ') + o.base).setColor(k === this.seleccion ? '#fbbf24' : '#d1d5db'));
  }

  responder() {
    if (this.fase === 3) { this.fase = 4; this.salir(); return; }
    if (!this.opciones.length) return;
    const elegido = this.opciones[this.seleccion].idx;
    if (this.fase === 1) {
      const q = COMENTARIO_C1[this.paso];
      if (elegido === q.c) {
        Sonido.play('acierto');
        this.comentario.setText('');
        this.paso++;
        if (this.paso >= COMENTARIO_C1.length) { this.fase = 2; this.comentario.setText('Cuestión 1 hecha.'); }
        this.mostrar();
      } else { this.errores++; Sonido.play('fallo'); this.comentario.setText(q.mal); }
    } else if (this.fase === 2) {
      const esperado = this.guion.length;
      if (elegido === esperado) {
        this.guion.push(elegido);
        Sonido.play('acierto');
        this.comentario.setText('');
        if (this.guion.length === COMENTARIO_C2.length) { this.fase = 3; this.lista.setText(''); }
        this.mostrar();
      } else {
        this.errores++; Sonido.play('fallo');
        this.comentario.setText(esperado === 0
          ? 'Empieza por lo que trata el texto: la realidad, los dos mundos.'
          : 'Así lo ordenan tus apuntes: ontología, epistemología, antropología, ética y política, y una conclusión breve.');
      }
    }
  }

  salir() {
    this.cameras.main.fadeOut(400);
    this.cameras.main.once('camerafadeoutcomplete', () => terminarPuzzle(this, Math.max(1, 4 - Math.floor(this.errores / 2)), true));
  }

  update() {
    const J = Phaser.Input.Keyboard.JustDown;
    const n = this.opciones.length;
    if (n) {
      if (J(this.teclas.up)) { this.seleccion = (this.seleccion + n - 1) % n; this.pintar(); }
      if (J(this.teclas.down)) { this.seleccion = (this.seleccion + 1) % n; this.pintar(); }
    }
    if (this.fase < 4 && (J(this.teclaE) || J(this.teclaIntro))) this.responder();
  }
}
