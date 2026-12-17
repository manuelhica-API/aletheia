// Capítulo 4 · Ortega y Gasset. «La circunstancia».
// Tras el capítulo 3, Alex ya no busca un dios nuevo. Ahora aprende qué hacer después:
// ni una verdad única impuesta (racionalismo, ATLAS como «mirada total»)
// ni «cada uno con su verdad» (relativismo, ATLAS dando a cada uno su burbuja),
// sino juntar perspectivas. Primer tramo: la mañana, la excursión al mirador y el café con Marín.

// ---------- Vista panorámica desde un mirador ----------
// Muestra la foto del valle, recortada según desde dónde se mira (x0..x1 sobre 2560)
function abrirVista(escena, x0, x1, rotulo) {
  const capa = escena.add.container(0, 0).setScrollFactor(0).setDepth(2500);
  capa.add(escena.add.rectangle(0, 0, 1280, 720, 0x0b0d12).setOrigin(0));
  // El trozo visible, centrado en la pantalla; lo demás no se ve desde aquí
  const img = escena.add.image((1280 - (x1 - x0) / 2) / 2 - x0 / 2, 0, 'mirador_vista').setOrigin(0).setScale(0.5).setCrop(x0, 0, x1 - x0, 1440);
  capa.add(img);
  capa.add(escena.add.text(24, 20, rotulo, {
    fontFamily: FUENTE, fontSize: '22px', color: '#f3f4f6', backgroundColor: '#111827cc', padding: { x: 10, y: 4 }
  }));
  capa.setAlpha(0);
  escena.tweens.add({ targets: capa, alpha: 1, duration: 500 });
  return capa;
}

function cerrarVista(escena, capa) {
  escena.tweens.add({ targets: capa, alpha: 0, duration: 400, onComplete: () => capa.destroy() });
}

// Recortes del valle: desde la barandilla se ven los olivares; desde la roca, el pueblo
const VISTA_IZQ = [0, 1420];
const VISTA_DER = [1150, 2560];


// ---------- La mañana ----------
class MananaC4Scene extends PisoScene {
  constructor() { super('mananaC4'); }

  create() {
    this.montarPiso();
    const r = this.registry;
    this.anadirPunto(670, 820, 120, 'mirar el portátil', () => this.decir([
      'En el portátil, la web del instituto: «Excursión de Historia a la sierra. 2.º B. Salida a las 8:30».',
      'Debajo, en letra pequeña: «Se recomienda llevar el asistente ATLAS para describir el paisaje».',
      'Alex: Hasta para mirar el campo quieren que alguien mire por nosotros.'
    ]));
    this.anadirPunto(1630, 690, 110, 'mirar la estantería', () => this.decir([
      'Al lado de «La gaya ciencia» hay ahora otro libro que Alex tampoco recuerda: «El tema de nuestro tiempo», de Ortega y Gasset.',
      'Alex: Este sí lo he abierto. Hay una frase subrayada a lápiz: «La perspectiva es uno de los componentes de la realidad».'
    ]));
    this.anadirPunto(545, 1000, 110, 'salir', () => this.salir());
    this.crearAlex(1950, 990, 'izquierda');
    this.dibujarAyuda();
    if (r.get('c4_inicio')) { this.ponerObjetivo('Sal hacia el autobús de la excursión.'); return; }

    const irene = {
      si: '«Irene: Fase 3. Hoy, en la excursión, que todos usen ATLAS para describir el paisaje. Quiero datos de cada uno.»',
      no: '«Irene: Hablaremos cuando vuelvas de tu excursión. No hagas ninguna tontería, Alex.»',
      pensar: '«Irene: ¿Lo has pensado ya? Hoy, en la excursión, fíjate en cómo usan ATLAS. Luego me cuentas.»'
    }[r.get('c3_respuesta')] || '«Irene: Hoy, en la excursión, fíjate en cómo usan ATLAS. Luego me cuentas.»';
    this.decir([
      'Viernes. Alex se despierta sabiendo una cosa que ayer no sabía: Eco era él.',
      'Alex: Tenía otro nombre, otra letra, otra vida. Y NEXUS la borró como quien vacía una papelera.',
      'En el móvil de empresa, un mensaje:',
      irene,
      'Alex: Marín dijo que me tocaba salvar mi circunstancia. Ni siquiera sé bien qué es una circunstancia.'
    ], () => {
      r.set('c4_inicio', true);
      this.darObjeto('autorizacion_excursion');
      this.desbloquearNotas(['autor_ortega']);
      this.ponerObjetivo('Sal hacia el autobús de la excursión.');
    });
  }

  salir() {
    this.irA('rotulo', { titulo: 'Excursión a la sierra', subtitulo: 'Historia · 2.º B', despues: { escena: 'mirador' } });
  }
}


// ---------- El mirador: dos miradas al mismo valle ----------
class MiradorScene extends EscenaJugable {
  constructor() { super('mirador'); }

  preload() {
    this.load.image('mirador', 'assets/mirador.png');
    this.load.image('mirador_vista', 'assets/mirador_vista.png');
    this.cargarAlex();
    ['ines', 'carla', 'dani', 'alumno', 'alumna'].forEach(n => this.cargarPersonaje(n, n + '.png'));
  }

  create(datos) {
    this.prepararEscena('mirador', 2560, 1440);
    const r = this.registry, tras = datos && datos.tras;

    // Caminos de tierra: el claro del autobús, el tronco, la subida a la barandilla y la de la roca
    [
      [400, 1010, 720, 360], [860, 760, 300, 680],
      [600, 560, 340, 300], [480, 380, 430, 230], [430, 240, 540, 160],
      [1100, 1000, 320, 260], [1380, 940, 360, 220], [1690, 720, 230, 280], [1600, 300, 520, 440]
    ].forEach(([x, y, w, h]) => this.zonas.push(new Phaser.Geom.Rectangle(x, y, w, h)));
    [[520, 1080, 400, 160], [1850, 510, 90, 90], [620, 250, 140, 60]]
      .forEach(([x, y, w, h]) => this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, w, h)));

    this.ines = this.anadirNPC('ines', 1010, 930, 'abajo');
    this.dani = this.anadirNPC('dani', 470, 1310, 'derecha');
    this.alumna = this.anadirNPC('alumna', 560, 1320, 'izquierda');
    this.alumno = this.anadirNPC('alumno', 1080, 1340, 'arriba');
    const carlaArriba = r.get('c4_ines');
    this.carla = carlaArriba ? this.anadirNPC('carla', 1760, 560, 'derecha') : this.anadirNPC('carla', 980, 1150, 'izquierda');

    this.anadirPunto(1010, 960, 110, 'hablar con Inés', () => this.hablarInes());
    this.anadirPunto(690, 330, 110, 'asomarse a la barandilla', () => this.asomarIzq());
    this.anadirPunto(2010, 420, 140, 'asomarse desde la roca', () => this.asomarDer());
    this.anadirPunto(this.carla.x, this.carla.y, 110, 'hablar con Carla', () => this.hablarCarla());
    this.anadirPunto(515, 1310, 110, 'hablar con Dani', () => this.hablarDani());
    this.anadirPunto(1080, 1340, 100, 'hablar con el chico', () => this.hablarCon(this.alumno, [
      'Alumno: Yo he dejado el móvil en el autobús. A ver qué pasa si miro sin que nadie me lo explique.',
      'Alumno: ...Pues que veo un montón de cosas. Y ninguna me la había dicho nadie.'
    ], () => this.alumno.setFrame(fotogramaQuieto('arriba'))));
    this.anadirPunto(720, 1180, 130, 'subir al autobús', () => this.subirBus());

    if (tras === 'paisaje') { this.crearAlex(1700, 620, 'derecha'); this.dibujarAyuda(); this.trasElTexto(); return; }
    this.crearAlex(980, 1260, 'arriba');
    this.dibujarAyuda();
    if (r.get('c4_mirador')) { this.ponerObjetivo('Sube al autobús.'); return; }
    if (r.get('c4_vistaIzq')) { this.ponerObjetivo('Sube a la roca del pino y habla con Carla.'); return; }
    if (r.get('c4_ines')) { this.ponerObjetivo('Asómate a la barandilla del mirador.'); return; }
    this.decir([
      'El autobús se para en una explanada de tierra. Huele a romero y a polvo.',
      'Arriba, dos miradores: uno con barandilla de madera y otro sobre una roca con un pino. Entre los dos, una loma de encinas que los separa.',
      'Inés Navarro, la profesora de Historia, ya está esperando en el cruce de caminos.'
    ], () => this.ponerObjetivo('Habla con Inés.'));
  }

  hablarInes() {
    const r = this.registry;
    if (r.get('c4_mirador')) {
      this.hablarCon(this.ines, ['Inés: Un paisaje es un libro de historia que se lee con los pies. Hoy habéis leído bien.'], () => this.ines.setFrame(fotogramaQuieto('abajo')));
      return;
    }
    if (r.get('c4_ines')) {
      this.hablarCon(this.ines, ['Inés: Tú, a la barandilla. Carla, a la roca del pino. Y luego lo juntáis.'], () => this.ines.setFrame(fotogramaQuieto('abajo')));
      return;
    }
    this.hablarCon(this.ines, [
      'Inés: Inés Navarro, Historia. Bienvenidos a la sierra.',
      'Inés: Ejercicio sencillo. Por parejas. Uno se asoma a la barandilla y el otro a la roca del pino. Cada uno anota lo que ve. Sin móvil.',
      'Inés: Luego juntáis lo que habéis visto. Y no vale preguntarle a ATLAS cómo es el valle: el valle está ahí delante.',
      'Inés: Alex, tú a la barandilla. Carla, a la roca.'
    ], () => {
      r.set('c4_ines', true);
      this.ines.setFrame(fotogramaQuieto('abajo'));
      // Carla sube a su mirador
      this.tweens.add({ targets: this.carla, alpha: 0, duration: 500, onComplete: () => {
        this.carla.setPosition(1760, 560).setDepth(560).setFrame(fotogramaQuieto('derecha'));
        this.bloqueos = this.bloqueos.filter(b => !b.contains(980, 1140));
        this.bloqueos.push(new Phaser.Geom.Rectangle(1725, 530, 70, 40));
        const p = this.puntos.find(q => q.texto === 'hablar con Carla');
        p.x = 1760; p.y = 560;
        this.tweens.add({ targets: this.carla, alpha: 1, duration: 300 });
      } });
      this.ponerObjetivo('Asómate a la barandilla del mirador.');
    });
  }

  asomarIzq() {
    const r = this.registry;
    if (!r.get('c4_ines')) { this.decir(['Alex: Primero, a ver qué quiere Inés.']); return; }
    const capa = abrirVista(this, VISTA_IZQ[0], VISTA_IZQ[1], 'Desde la barandilla');
    const lineas = r.get('c4_vistaIzq')
      ? ['Olivos en hileras, encinas, un valle hondo. Lo mismo que antes. Desde aquí no se ve más.']
      : [
        'Alex se asoma. En primer término, los olivos en hileras, tan cerca que casi se pueden contar.',
        'Más allá, encinas, y el valle que baja y baja.',
        'Alex anota: «Olivares. Encinas. Un valle hondo. Ningún pueblo».',
        'Alex: A la derecha, la loma lo tapa todo. Desde aquí, el valle se acaba ahí.'
      ];
    this.decir(lineas, () => {
      cerrarVista(this, capa);
      if (r.get('c4_vistaIzq')) return;
      r.set('c4_vistaIzq', true);
      this.ponerObjetivo('Sube a la roca del pino y habla con Carla.');
    });
  }

  asomarDer() {
    const r = this.registry;
    if (!r.get('c4_vistaIzq')) { this.decir(['Alex: Este es el mirador de Carla. El mío es el de la barandilla.']); return; }
    const capa = abrirVista(this, VISTA_DER[0], VISTA_DER[1], 'Desde la roca del pino');
    this.decir([
      'Desde la roca, el valle es otro. En primer término, un pueblo blanco con una torre. Una carretera que baja haciendo eses.',
      'Los olivares que Alex veía tan cerca aquí son una mancha borrosa al fondo, a la izquierda.'
    ], () => cerrarVista(this, capa));
  }

  hablarCarla() {
    const r = this.registry;
    if (!r.get('c4_ines')) { this.hablarCon(this.carla, ['Carla: Inés nos va a poner a trabajar. Se le nota en la cara.'], () => this.carla.setFrame(fotogramaQuieto('izquierda'))); return; }
    if (!r.get('c4_vistaIzq')) { this.hablarCon(this.carla, ['Carla: ¡Ve a tu barandilla! Luego comparamos.'], () => this.carla.setFrame(fotogramaQuieto('derecha'))); return; }
    if (r.get('c4_mirador')) { this.hablarCon(this.carla, ['Carla: Lo tuyo y lo mío. Era el mismo valle.'], () => this.carla.setFrame(fotogramaQuieto('derecha'))); return; }
    this.hablarCon(this.carla, [
      'Carla: ¿Qué has anotado tú?',
      'Alex: Olivares, encinas, un valle hondo. Ningún pueblo.',
      'Carla: ¿Ningún pueblo? Pero si es lo primero que se ve. Un pueblo blanco con torre, y una carretera. Olivos, casi ninguno.'
    ], () => this.discutir());
  }

  discutir() {
    this.elegir('Vuestras notas no coinciden. ¿Qué le dices a Carla?', [
      { texto: 'Te equivocas. Desde mi lado no hay pueblo.', accion: () => {
        Sonido.play('fallo');
        this.decir([
          'Carla: ¿Que me equivoco? Ven aquí y míralo tú.',
          'Alex: Si digo que lo suyo es falso porque yo no lo veo, solo estoy contando dónde me he puesto yo.'
        ], () => this.discutir());
      } },
      { texto: 'Lo preguntamos a ATLAS. Él dirá cómo es el valle de verdad.', accion: () => {
        Sonido.play('fallo');
        this.decir([
          'Carla saca el móvil y lo vuelve a guardar.',
          'Carla: ¿Y desde dónde mira ATLAS? Desde ningún sitio. Un valle visto desde ningún sitio no es un valle.',
          'Alex: Un tercer paisaje, el «verdadero», que no ve nadie. Eso no existe.'
        ], () => this.discutir());
      } },
      { texto: 'Los dos vemos algo real. Juntemos lo que vemos.', accion: () => this.juntar() }
    ]);
  }

  juntar() {
    const r = this.registry;
    Sonido.play('acierto');
    this.decir([
      'Alex: Yo veo lo que tú no ves, y tú lo que yo no veo. Por eso mismo los dos vemos algo de verdad.',
      'Carla: Pues pon tu valle al lado del mío.'
    ], () => {
      // Las dos vistas se acercan hasta formar el valle entero
      this.bloqueado = true;
      const capa = this.add.container(0, 0).setScrollFactor(0).setDepth(2500);
      capa.add(this.add.rectangle(0, 0, 1280, 720, 0x0b0d12).setOrigin(0));
      const izq = this.add.image(-140, 0, 'mirador_vista').setOrigin(0).setScale(0.5).setCrop(0, 0, VISTA_IZQ[1], 1440).setAlpha(0.9);
      const der = this.add.image(140, 0, 'mirador_vista').setOrigin(0).setScale(0.5).setCrop(VISTA_DER[0], 0, 2560 - VISTA_DER[0], 1440).setAlpha(0.9);
      capa.add([izq, der]);
      const rot = this.add.text(24, 20, 'Lo que ve Alex + lo que ve Carla', {
        fontFamily: FUENTE, fontSize: '22px', color: '#f3f4f6', backgroundColor: '#111827cc', padding: { x: 10, y: 4 }
      });
      capa.add(rot);
      this.tweens.add({ targets: [izq, der], x: 0, alpha: 1, duration: 1600, ease: 'Sine.easeInOut', onComplete: () => {
        rot.setText('El mismo valle');
        this.bloqueado = false;
        this.decir([
          'Los olivares de Alex y el pueblo de Carla encajan como dos piezas de un mapa.',
          'Ninguno de los dos estaba equivocado. Ninguno lo veía todo.',
          'Inés ha subido detrás de ellos. Lleva una fotocopia en la mano.',
          'Inés: Eso mismo lo escribió Ortega hace cien años. Leedlo aquí, con el valle delante.'
        ], () => {
          r.set('c4_juntar', true);
          this.irA('subrayar', {
            texto: 'orte_paisaje_frag', preguntas: SUBRAYAR_PAISAJE, titulo: 'El tema de nuestro tiempo',
            cierre: 'La perspectiva no deforma la realidad: la organiza. La verdad se teje juntando miradas.',
            clave: 'paisaje', atributo: 'comentario', volverA: 'mirador'
          });
        });
      } });
    });
  }

  trasElTexto() {
    const r = this.registry;
    r.set('c4_mirador', true);
    this.darTexto('orte_punto_vista');
    this.desbloquearNotas(['perspectiva_ortega', 'racionalismo_relativismo']);
    this.decir([
      'Alex: El relativista diría: «cada uno tiene su valle, y ya está». El racionalista: «hay un valle verdadero, y los vuestros son copias malas».',
      'Alex: Y los dos se equivocan. Hay un solo valle. Pero solo se puede ver desde algún sitio.',
      'Carla: Inés ha dicho que volvamos al autobús. Y que Dani lleva diez minutos discutiendo con su móvil.'
    ], () => this.ponerObjetivo('Vuelve al autobús. Dani está junto a él.'));
  }

  hablarDani() {
    const r = this.registry;
    if (!r.get('c4_mirador')) {
      this.hablarCon(this.dani, ['Dani: Yo la redacción se la pido a ATLAS. ¿Para qué voy a subir si me lo describe mejor?'], () => this.dani.setFrame(fotogramaQuieto('derecha')));
      return;
    }
    if (r.get('c4_burbujas')) {
      this.hablarCon(this.dani, ['Dani: El mar. Me dijo que había mar. Qué vergüenza, tío.'], () => this.dani.setFrame(fotogramaQuieto('derecha')));
      return;
    }
    this.hablarCon(this.dani, [
      'Dani: Mira esto. Le he pedido a ATLAS que me describa el valle. Dice que al fondo «se distingue el mar».',
      'Alumna: ¿El mar? A mí me ha dicho que es «el valle más bonito de Andalucía» y que debería hacerme una foto ahí.',
      'Alex coge los dos móviles. La misma pregunta, el mismo sitio. Dos respuestas que no se parecen en nada.',
      'Alex: A cada uno le cuenta el paisaje que quiere oír. Tú, que te aburres, quieres algo espectacular. Ella quiere fotos.',
      'Dani: ¿Y qué tiene de malo?',
      'Alex: Que ya no estáis mirando el valle. Estáis mirando un espejo.'
    ], () => {
      r.set('c4_burbujas', true);
      this.dani.setFrame(fotogramaQuieto('derecha'));
      this.decir([
        'Alex: Eso no es una perspectiva. Una perspectiva se puede juntar con otras. Esto es una burbuja: cada uno encerrado en la suya.',
        'Inés se acerca al autobús, saca un sobre del bolso y se lo da a Alex sin que nadie lo vea.',
        'Inés: Me lo dio un amigo común para ti. Julián dice que no tardes.',
        'Dentro, una tarjeta de un café-librería del centro. Por detrás, a lápiz: «Esta tarde, a las seis. Ven solo. —J. M.».'
      ], () => {
        this.darObjeto('tarjeta_cafe');
        Estado.sumarNota(r, 'ingenio', 0.3);
        this.ponerObjetivo('Sube al autobús.');
      });
    });
  }

  subirBus() {
    const r = this.registry;
    if (!r.get('c4_mirador')) { this.decir(['Alex: Todavía no. Inés nos ha traído aquí por algo.']); return; }
    if (!r.get('c4_burbujas')) { this.decir(['Alex: Dani está discutiendo con su móvil. Antes de subir, voy a ver qué le pasa.']); return; }
    this.irA('rotulo', { titulo: 'Esa tarde, a las seis', subtitulo: 'Un café-librería del centro', despues: { escena: 'cafeC4' } });
  }
}


// ---------- El café-librería: Marín ----------
class CafeC4Scene extends EscenaJugable {
  constructor() { super('cafeC4'); }

  preload() {
    this.load.image('cafe_libreria', 'assets/cafe_libreria.png');
    this.cargarAlex();
    this.cargarPersonaje('marin', 'marin.png');
  }

  create(datos) {
    this.prepararEscena('cafe_libreria', 2560, 1440);
    const r = this.registry, tras = datos && datos.tras;
    [[430, 540, 1740, 200], [360, 740, 1810, 470], [1200, 1200, 170, 60]]
      .forEach(([x, y, w, h]) => this.zonas.push(new Phaser.Geom.Rectangle(x, y, w, h)));
    [
      [500, 580, 300, 240],     // la mesa de la lámpara verde
      [1010, 560, 300, 230],    // mesa del fondo
      [1450, 520, 150, 170],    // carrito de libros
      [1600, 490, 580, 230],    // la barra
      [1960, 660, 190, 110],    // taburetes
      [800, 790, 310, 250], [1440, 780, 300, 260], [410, 890, 310, 270], [1830, 870, 310, 270],
      [1080, 990, 70, 200]      // perchero
    ].forEach(([x, y, w, h]) => this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, w, h)));

    this.marin = this.anadirNPC('marin', 860, 760, 'izquierda');
    this.anadirPunto(860, 760, 120, 'hablar con Marín', () => this.hablarMarin());
    this.anadirPunto(1720, 760, 120, 'mirar la barra', () => this.decir([
      'Detrás de la barra, una cafetera antigua y un cartel escrito a mano: «Aquí no hay wifi. Hablen entre ustedes».'
    ]));
    this.anadirPunto(1180, 580, 100, 'mirar las estanterías', () => this.decir([
      'Libros viejos, con el lomo roto de tanto abrirlos. Ortega, Zambrano, Unamuno, Machado.',
      'Alex: Aquí todos los libros han pasado por muchas manos. Ninguno te dice lo que quieres oír.'
    ]));
    this.anadirPunto(1285, 1190, 90, 'salir', () => this.salir());

    if (tras === 'ser') { this.crearAlex(980, 760, 'izquierda'); this.dibujarAyuda(); this.trasElTexto(); return; }
    this.crearAlex(1285, 1150, 'arriba');
    this.dibujarAyuda();
    if (r.get('c4_cafe')) { this.ponerObjetivo('Sal del café.'); return; }
    this.decir([
      'Un café-librería con suelo de baldosas y olor a papel viejo. A esta hora, casi vacío.',
      'En la mesa del rincón, bajo una lámpara verde, un hombre lee el periódico. En papel.',
      'Es Marín.'
    ], () => this.ponerObjetivo('Habla con Marín.'));
  }

  hablarMarin() {
    const r = this.registry;
    const quieto = () => this.marin.setFrame(fotogramaQuieto('izquierda'));
    if (r.get('c4_cafe')) { this.hablarCon(this.marin, ['Marín: Irene, Tomás, Carla, Lucía. Cada uno ve un trozo. Junta los trozos, Alex.'], quieto); return; }
    if (r.get('c4_marin')) { this.leccion(); return; }
    this.hablarCon(this.marin, [
      'Marín: Siéntate. Aquí no hay pantallas. El dueño es un viejo amigo y desconfía de todo lo que tenga enchufe.',
      'Alex: Te fuiste sin decir nada.',
      'Marín: Me dieron a elegir. O me iba callado, o hacían público un expediente sobre mí. Falso, claro, pero muy bien hecho.',
      'Marín: Y pensé que, si me iba, ATLAS creería que el juego había terminado. Que dejaría de vigilarte.',
      'Alex: Eco. Era yo.',
      'Marín: Hace dos años, un alumno mío descubrió que ATLAS no da a todos la misma respuesta. Lo publicó en el blog del instituto, firmado «Eco».',
      'Marín: Al día siguiente, NEXUS se lo llevó. Nombre nuevo, recuerdos de usar y tirar y un contrato de becario. Y te mandaron a vigilarme a mí.'
    ], () => {
      quieto();
      this.elegir('¿Qué le dices a Marín?', [
        { texto: '¿Por qué no me lo dijiste desde el principio?', accion: () => this.respuesta('Marín: Porque si te lo decía yo, era mi verdad, no la tuya. Tenías que verlo desde tu sitio.') },
        { texto: 'Me has usado, igual que NEXUS.', accion: () => this.respuesta('Marín: Puede. Pero yo te dejé preguntas. NEXUS te dio respuestas. Esa es toda la diferencia, y no es pequeña.') },
        { texto: 'Da igual. Dime qué tengo que hacer.', accion: () => this.respuesta('Marín: No. Esa es la única respuesta que no te voy a dar nunca.') }
      ]);
    });
  }

  respuesta(linea) {
    this.registry.set('c4_marin', true);
    this.decir([linea], () => this.leccion());
  }

  leccion() {
    const quieto = () => this.marin.setFrame(fotogramaQuieto('izquierda'));
    this.hablarCon(this.marin, [
      'Marín: Hoy has estado en un mirador, ¿verdad? Inés me lo ha contado. Ya sabes que se ve desde algún sitio.',
      'Marín: Ahora, lo otro. ¿Te acuerdas de Descartes, encerrado en su habitación con la estufa?',
      'Marín: «Pienso, luego existo». Como si el yo pudiera estar solo, sin mundo, dentro de su cabeza.'
    ], () => { quieto(); this.preguntaRadical(); });
  }

  preguntaRadical() {
    this.elegir('Para Ortega, ¿qué es lo primero que hay, lo que no admite duda?', [
      { texto: 'El yo que piensa, encerrado en su cabeza', accion: () => {
        Sonido.play('fallo');
        this.decir(['Marín: Eso es Descartes. El idealismo: primero el yo, y luego, si acaso, el mundo.'], () => this.preguntaRadical());
      } },
      { texto: 'Mi vida: yo con mis cosas, las dos a la vez', accion: () => {
        Sonido.play('acierto');
        this.decir([
          'Marín: Eso. Ni primero el yo ni primero las cosas. Lo primero es vivir: yo, ocupándome del mundo. «Vivo, luego existo».',
          'Marín: Toma. Esto lo escribió Ortega pensando en Platón, pero vale para ti. Léelo mientras me termino el café.'
        ], () => this.irA('subrayar', {
          texto: 'orte_ser_frag', preguntas: SUBRAYAR_SER, titulo: 'Sobre la historia del ser',
          cierre: 'El mundo nos es, y nosotros somos al mundo. A ese mundo, Ortega lo llamó circunstancia.',
          clave: 'ser', atributo: 'comentario', volverA: 'cafeC4'
        }));
      } },
      { texto: 'Las cosas, que existen aunque yo no esté', accion: () => {
        Sonido.play('fallo');
        this.decir(['Marín: Eso es el realismo de siempre: el mundo como un almacén de cosas, conmigo o sin mí.'], () => this.preguntaRadical());
      } }
    ]);
  }

  trasElTexto() {
    const r = this.registry;
    const quieto = () => this.marin.setFrame(fotogramaQuieto('izquierda'));
    this.darTexto('orte_ser');
    this.desbloquearNotas(['realidad_radical', 'circunstancia']);
    this.hablarCon(this.marin, [
      'Marín: «Yo soy yo y mi circunstancia, y si no la salvo a ella no me salvo yo».',
      'Marín: Tu circunstancia es NEXUS, ATLAS, 2.º B, este barrio. No la elegiste. Pero dentro de ella siempre hay un margen para decidir.',
      'Alex: Hoy, en la excursión, ATLAS le ha dicho a Dani que desde la sierra se ve el mar. Y a otra chica, que se hiciera una foto.',
      'Marín: Eso es lo que descubrió Eco. ATLAS ya no da a todos la misma verdad. A cada uno le da la suya: un paisaje a medida.',
      'Marín: Y a la vez se presenta como la mirada que lo ve todo. Las dos trampas a la vez: el relativismo para cada uno, el racionalismo para todos.',
      'Marín: Nadie puede ver ATLAS entero desde un solo sitio. Ni yo.',
      'Marín: Irene lo ve desde arriba. Tomás, desde las máquinas. Carla, desde la clase. Lucía, desde los textos. Cada uno tiene un trozo.'
    ], () => {
      quieto();
      this.elegir('¿Qué le contestas?', [
        { texto: 'Juntaré sus miradas. A mi manera.', accion: () => { this.cambiarRelacion('Marin', 1); this.cierre('Marín: Eso es. Y no me lo cuentes a mí primero. Cuéntaselo a ellos.'); } },
        { texto: '¿Y si alguno no quiere ayudarme?', accion: () => this.cierre('Marín: Entonces también eso es un trozo del paisaje. Escúchalo igual.') },
        { texto: 'Hazlo tú. Tú sabes más que yo.', accion: () => this.cierre('Marín: Sé más de libros. De tu circunstancia, sabes tú. Esto no lo puedo hacer desde mi silla.') }
      ]);
    });
  }

  cierre(linea) {
    const r = this.registry;
    this.decir([
      linea,
      'Marín deja unas monedas en la mesa, dobla el periódico y se pone el abrigo.',
      'Marín: El lunes tenéis Historia con Inés. Atiende: la historia también es una manera de mirar.'
    ], () => {
      r.set('c4_cafe', true);
      if (!r.get('c4_puntosCafe')) { r.set('c4_puntosCafe', true); Estado.sumarNota(r, 'teoria', 0.3); }
      this.marin.setFrame(fotogramaQuieto('abajo'));
      this.ponerObjetivo('Sal del café.');
    });
  }

  salir() {
    if (!this.registry.get('c4_cafe')) { this.decir(['Alex: No he venido hasta aquí para irme sin hablar con él.']); return; }
    this.irA('rotulo', {
      titulo: 'Capítulo 4 · continuará', subtitulo: 'Próximamente: la clase de Historia, NEXUS y el sueño',
      despues: { escena: 'inicio' }
    });
  }
}
