// Capítulo 2 · El laboratorio de Física y Química (Elena Robles)
// Dos prácticas reales: ensayo a la llama (regla de la evidencia) y valoración ácido-base
// (análisis, síntesis y enumeración). Pasos guardados en 'c2_lab':
// 0 entrar · 1 en el puesto · 2 llama vista (falta el cobalto) · 3 con el vidrio · 4 llama resuelta
// 5 valoración hecha · 6 Marín ha hablado

const LAB = {
  puerta: [2010, 1150],
  puesto: [1145, 935],
  carla: [1015, 935],
  elena: [1535, 650],
  mesaElena: [1470, 600],
  vitrina: [1945, 650]
};

class LaboratorioScene extends EscenaJugable {
  constructor() { super('laboratorio'); }

  preload() {
    this.load.image('laboratorio', 'assets/laboratorio.png');
    this.cargarAlex();
    ['carla', 'dani', 'alumno', 'alumna', 'elena', 'marin'].forEach(n => this.cargarPersonaje(n, n + '.png'));
  }

  create(datos) {
    this.prepararEscena('laboratorio', 2560, 1440);
    const r = this.registry, tras = datos && datos.tras;

    // Suelo y muebles
    this.zonas.push(new Phaser.Geom.Rectangle(480, 560, 1680, 650), new Phaser.Geom.Rectangle(380, 1060, 100, 150));
    [
      [1100, 470, 360, 185],   // mesa de la profesora
      [1015, 560, 80, 75],     // taburete
      [770, 705, 1015, 175],   // mesa 1
      [770, 960, 1015, 175],   // mesa 2
      [290, 590, 180, 480],    // campana de gases
      [1825, 560, 245, 70]     // vitrina de reactivos
    ].forEach(([x, y, w, h]) => this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, w, h)));

    // Personajes
    this.elena = this.anadirNPC('elena', LAB.elena[0], LAB.elena[1], 'abajo');
    this.carla = this.anadirNPC('carla', LAB.carla[0], LAB.carla[1], 'arriba');
    this.dani = this.anadirNPC('dani', 1420, 1190, 'arriba');
    this.alumno = this.anadirNPC('alumno', 1555, 935, 'arriba');
    this.alumna = this.anadirNPC('alumna', 1010, 1190, 'arriba');

    // Lo que se puede mirar
    this.anadirPunto(LAB.elena[0], LAB.elena[1], 120, 'hablar con Elena', () => this.hablarElena());
    this.anadirPunto(LAB.carla[0], LAB.carla[1], 90, 'hablar con Carla', () => this.hablarCarla());
    this.anadirPunto(1420, 1190, 100, 'hablar con Dani', () => this.hablarDani());
    this.anadirPunto(LAB.puesto[0], LAB.puesto[1], 80, 'ir a tu puesto', () => this.usarPuesto());
    this.puntoPuesto = this.puntos[this.puntos.length - 1];
    this.anadirPunto(LAB.vitrina[0], LAB.vitrina[1], 110, 'mirar la vitrina de reactivos', () => this.mirarVitrina());
    this.anadirPunto(LAB.mesaElena[0], LAB.mesaElena[1], 90, 'mirar la bureta', () => this.mirarBureta());
    this.anadirPunto(900, 600, 130, 'mirar la pizarra', () => this.mirarPizarra());
    this.anadirPunto(480, 820, 110, 'mirar la campana de gases', () => this.decir([
      'La campana de gases. Dentro, un frasco de ácido clorhídrico concentrado con la tapa bien cerrada.',
      'Alex: Lo que huele mal o quema, ahí dentro. Entendido.'
    ]));
    this.anadirPunto(2150, 900, 110, 'mirar la ducha de seguridad', () => this.decir([
      'La ducha de emergencia y el lavaojos. Si te salpica un reactivo, quince minutos de agua. Sin discutir.'
    ]));
    this.anadirPunto(1620, 600, 90, 'mirar la tabla periódica', () => this.decir([
      'La tabla periódica. Alguien ha rodeado a lápiz el sodio y el potasio, uno encima del otro: grupo 1, los alcalinos.'
    ]));
    this.anadirPunto(LAB.puerta[0], LAB.puerta[1] + 40, 110, 'salir del laboratorio', () => this.salir());

    this.dibujarAyuda();

    // Posición de Alex según de dónde viene
    if (tras === 'llama1' || tras === 'llama2') this.crearAlex(LAB.puesto[0], LAB.puesto[1], 'arriba');
    else if (tras === 'valoracion') this.crearAlex(1420, 685, 'derecha');
    else this.crearAlex(LAB.puerta[0], LAB.puerta[1], 'arriba');

    this.actualizarPuesto();
    const paso = r.get('c2_lab') || 0;
    if (tras === 'llama1') this.trasLlama1();
    else if (tras === 'llama2') this.trasLlama2();
    else if (tras === 'valoracion') this.trasValoracion();
    else if (paso === 0) this.empezar();
    else this.ponerObjetivoActual();
  }

  paso() { return this.registry.get('c2_lab') || 0; }
  ponerPaso(n) { this.registry.set('c2_lab', n); this.actualizarPuesto(); }

  actualizarPuesto() {
    const p = this.paso();
    this.puntoPuesto.texto = p <= 1 ? 'hacer el ensayo a la llama' : p === 2 ? 'volver al mechero' : p === 3 ? 'mirar la llama con el cobalto' : 'mirar tu puesto';
  }

  ponerObjetivoActual() {
    const p = this.paso();
    this.ponerObjetivo([
      'Ponte en tu puesto, junto a Carla.',
      'Haz el ensayo a la llama en tu mechero.',
      'Coge un vidrio de cobalto de la vitrina.',
      'Mira la llama a través del vidrio de cobalto.',
      'Ve a la mesa de Elena para la valoración.',
      'Habla con Marín.',
      'Sal del laboratorio.'
    ][Math.min(p, 6)]);
  }

  // ---------- Entrada ----------
  empezar() {
    this.decir([
      'Laboratorio de Física y Química. Huele a gas y a lejía. Cuatro mecheros ya encendidos.',
      'Elena: Tú debes de ser la nueva incorporación. Elena Robles, Física y Química.',
      'Elena: Aquí la primera lección es siempre la misma: bata, gafas y el pelo recogido. La ducha y el lavaojos están a la derecha. Los ácidos concentrados, siempre en la campana.',
      'Elena: Tu puesto es el de Carla. Corre, que empezamos.'
    ], () => {
      this.hablarCon(this.elena, ['Elena: Y el móvil, en la mochila. Aquí no se le pregunta nada a ATLAS.'], () => {
        this.mirarHacia(this.elena, { x: this.elena.x, y: this.elena.y + 100 });
        this.ponerPaso(1);
        this.ponerObjetivoActual();
      });
    });
  }

  // ---------- El puesto: ensayo a la llama ----------
  usarPuesto() {
    const p = this.paso();
    if (p <= 1) {
      this.decir([
        'Elena: Primera práctica: ensayo a la llama. Cada pareja tiene una sal sin etiqueta. Hay que averiguar qué metal lleva.',
        'Elena: Al calentarlo, cada metal da a la llama un color propio, como una huella. En la sal, el metal está como catión: un ion con carga positiva, Na⁺, K⁺, Cu²⁺...',
        'Dani: ATLAS ya me lo ha dicho. Sodio. Fin de la práctica.',
        'Elena: ATLAS no ha visto tu llama, Dani. Y tú tampoco, todavía.',
        'Carla: ¿Lo haces tú? A mí el mechero me da un poco de respeto.'
      ], () => this.irA('practica', { modo: 'llama', parte: 1 }));
    } else if (p === 2) {
      this.decir(['Alex: El amarillo lo tapa todo. Necesito algo para ver detrás. Elena ha dicho: la vitrina.']);
    } else if (p === 3) {
      this.decir(['Carla: Vale, otra vez. Ahora con el cristal azul.'], () => this.irA('practica', { modo: 'llama', parte: 2 }));
    } else {
      this.decir(['Tu mechero, ya apagado. En el cuaderno de Carla: «Muestra 4: K⁺ (con restos de Na⁺)».']);
    }
  }

  trasLlama1() {
    this.ponerPaso(2);
    this.decir([
      'Elena: El amarillo del sodio es tan intenso que tapa casi cualquier otro color. Basta una pizca de sodio, una huella de los dedos, para engañar al ojo.',
      'Elena: En la vitrina hay vidrios azules de cobalto. Absorben el amarillo. Mira la llama a través de uno.'
    ], () => this.ponerObjetivoActual());
  }

  mirarVitrina() {
    const p = this.paso();
    if (p === 2) {
      this.decir([
        'La vitrina de reactivos: frascos topacio de ácido, sales en botes etiquetados, una caja de vidrios de cobalto.',
        'Alex coge uno. Visto a través de él, todo el laboratorio se vuelve azul oscuro.'
      ], () => {
        this.darObjeto('vidrio_cobalto');
        this.ponerPaso(3);
        this.ponerObjetivoActual();
      });
    } else {
      this.decir(['La vitrina de reactivos. Hidróxido de sodio, ácido clorhídrico, fenolftaleína, sulfato de cobre... Todo etiquetado. Menos lo que importa.']);
    }
  }

  trasLlama2() {
    this.ponerPaso(4);
    this.decir([
      'Carla: Potasio. Y el amarillo era solo el sodio que estaba de más.',
      'Dani, desde la otra mesa: Pues ATLAS decía sodio.',
      'Elena: ATLAS respondió lo que se ve a primera vista. Y lo que se ve a primera vista, en química, muchas veces engaña.',
      'Alex: (No dar nada por verdadero hasta tenerlo claro. Ni siquiera lo que veo con mis propios ojos.)',
      'Elena: Segunda práctica. Alex, Carla: a mi mesa. Os toca la valoración.'
    ], () => this.ponerObjetivoActual());
  }

  // ---------- La valoración, en la mesa de Elena ----------
  mirarBureta() {
    const p = this.paso();
    if (p < 4) {
      this.decir(['Una bureta de 25 mL (un tubo largo graduado, con una llave abajo) sujeta a un soporte, una pipeta y un erlenmeyer. Elena aún no ha dicho para qué.']);
      return;
    }
    if (p === 4) {
      this.hablarCon(this.elena, [
        'Elena: Segunda práctica: una valoración. Aquí hay ácido clorhídrico, HCl, pero no sabemos su concentración: cuánto ácido hay disuelto en cada litro.',
        'Elena: Para saberlo, le echamos poco a poco una base que sí conocemos: hidróxido de sodio, NaOH, 0,100 M. La base cae desde la bureta, que marca exactamente cuántos mililitros gastas.',
        'Elena: La base neutraliza el ácido. Mientras quede ácido, no pasa nada. Cuando se acaba, la primera gota de base que sobra vuelve rosa el indicador, la fenolftaleína. Ahí se para.',
        'Elena: Si sabes cuánta base has gastado, sabes cuánto ácido había. Y si se te atasca algún nombre, en el cuaderno tienes un glosario.'
      ], () => this.irA('practica', { modo: 'valoracion' }));
      return;
    }
    this.decir(['La bureta, ya lavada. En la pizarra, tu resultado con letra de Elena.']);
  }

  trasValoracion() {
    this.ponerPaso(5);
    const r = this.registry;
    const c = r.get('c2_concentracion') || '0,125';
    this.hablarCon(this.elena, [
      'Elena: ' + c + ' M. Tres medidas concordantes, unidades bien puestas y la reacción ajustada. Así se trabaja.',
      'Elena: Fijaos en lo que habéis hecho: no os habéis fiado de la primera impresión, habéis partido el problema en trozos, los habéis hecho en orden y lo habéis revisado todo antes de dar el resultado.'
    ], () => this.llegaMarin());
  }

  llegaMarin() {
    this.bloqueado = true;
    this.pararAlex();
    DIRECCIONES.forEach((d, i) => {
      if (this.anims.exists('andar-marin-' + d)) return;
      this.anims.create({ key: 'andar-marin-' + d, frames: this.anims.generateFrameNumbers('marin', { start: i * POR_FILA, end: i * POR_FILA + 1 }), frameRate: 6, repeat: -1 });
    });
    this.marin = this.add.sprite(LAB.puerta[0], LAB.puerta[1] + 60, 'marin', fotogramaQuieto('arriba')).setOrigin(0.5, 0.93).setDepth(LAB.puerta[1]);
    this.marin.anims.play('andar-marin-arriba');
    this.tweens.add({
      targets: this.marin, y: 668, duration: 1900, onUpdate: () => this.marin.setDepth(this.marin.y),
      onComplete: () => {
        this.marin.anims.play('andar-marin-izquierda');
        this.tweens.add({
          targets: this.marin, x: 1700, duration: 900, onUpdate: () => this.marin.setDepth(this.marin.y),
          onComplete: () => {
            this.marin.anims.stop();
            this.marin.setFrame(fotogramaQuieto('izquierda'));
            this.bloqueos.push(new Phaser.Geom.Rectangle(1665, 638, 70, 40));
            this.anadirPunto(1700, 668, 110, 'hablar con Marín', () => this.hablarMarin());
            this.bloqueado = false;
            this.ponerObjetivoActual();
            this.hablarMarin();
          }
        });
      }
    });
  }

  hablarMarin() {
    const r = this.registry;
    if (this.paso() >= 6) {
      this.hablarCon(this.marin, ['Marín: Segunda parte del Discurso. Léela despacio. Y luego vuelve a dudar de ella.']);
      return;
    }
    this.hablarCon(this.marin, [
      'Marín: Elena, te robo un segundo a ' + this.g('tu alumno', 'tu alumna') + '.',
      'Marín: He oído el final. No fiarte de lo que parece, dividir el problema, ir de lo simple a lo complejo, revisarlo todo.',
      'Marín: Eso que acabas de hacer tiene nombre. Y autor.',
      'Alex: ¿Química?',
      'Marín: Descartes. Las cuatro reglas del método, Discurso del método, segunda parte. Las escribió en 1637 pensando justo en esto: en cómo no equivocarse.',
      'Marín: Y fíjate en la primera. «No admitir cosa alguna como verdadera si no la conozco evidentemente como tal.»',
      'Marín: Esta mañana, en esa sesión, ATLAS os ha dado muchas respuestas. ¿Cuántas eran evidentes?'
    ], () => this.elegir('¿Qué le contestas?', [
      { texto: 'Ninguna. Solo parecían ciertas.', accion: () => { this.cambiarRelacion('Marin', 1); this.finMarin('Marín: Ya empiezas a dudar. Buena señal.'); } },
      { texto: 'ATLAS no se equivoca nunca.', accion: () => this.finMarin('Marín: Tampoco el sodio, hasta que miraste con cobalto.') },
      { texto: '¿Por qué le importa tanto?', accion: () => { this.cambiarRelacion('Marin', -1); this.finMarin('Marín: Porque alguien tiene que hacerse esa pregunta. Y no va a ser ATLAS.'); } }
    ]));
  }

  finMarin(linea) {
    this.decir([linea, 'Marín te tiende una fotocopia doblada: el texto de las cuatro reglas. Luego se va tan rápido como ha venido.'], () => {
      this.darTexto('desc_reglas');
      this.desbloquearNotas(['autor_descartes', 'metodo']);
      this.registry.set('c2_lab', 6);
      this.marin.setVisible(false);
      this.puntos = this.puntos.filter(p => p.texto !== 'hablar con Marín');
      this.bloqueos = this.bloqueos.filter(b => !(b.x === 1665 && b.y === 638));
      this.ponerObjetivoActual();
    });
  }

  // ---------- Conversaciones y cosas ----------
  hablarElena() {
    const p = this.paso();
    const lineas = p <= 1 ? ['Elena: Tu puesto, con Carla. El mechero ya está encendido.']
      : p <= 3 ? ['Elena: La vitrina de la derecha. Los vidrios azules, en la caja de abajo.']
      : p === 4 ? ['Elena: Ven a mi mesa cuando quieras. La bureta no muerde.']
      : ['Elena: Buen trabajo. Y recuerda: en este laboratorio se piensa antes de mezclar.'];
    this.hablarCon(this.elena, lineas, () => this.mirarHacia(this.elena, { x: this.elena.x, y: this.elena.y + 100 }));
  }

  hablarCarla() {
    const p = this.paso();
    const lineas = p <= 3 ? ['Carla: Yo apunto en el cuaderno y tú quemas cosas. Reparto justo.']
      : p === 4 ? ['Carla: Valoraciones. Las odio. Siempre me paso del rosa.']
      : ['Carla: ¿Desde cuándo Marín baja al laboratorio? Nunca le había visto aquí.'];
    this.hablarCon(this.carla, lineas, () => this.carla.setFrame(fotogramaQuieto('arriba')));
  }

  hablarDani() {
    const p = this.paso();
    const lineas = p <= 3 ? ['Dani: Sodio. Lo dice ATLAS. ¿Para qué vamos a quemar nada?']
      : ['Dani: Vale, lo del potasio ha sido suerte. Pero en la valoración ATLAS te hace la cuenta en un segundo.', 'Alex: Y si la cuenta está mal, ¿cómo lo sabrías?', 'Dani: ...Porque ATLAS no se equivoca.'];
    this.hablarCon(this.dani, lineas, () => this.dani.setFrame(fotogramaQuieto('arriba')));
  }

  mirarPizarra() {
    const p = this.paso();
    this.decir(p < 5
      ? ['En la pizarra: «Práctica 1: ensayo a la llama. Práctica 2: valoración HCl / NaOH. Indicador: fenolftaleína». Y debajo, subrayado dos veces: «Anotad lo que VEIS, no lo que esperáis ver».']
      : ['En la pizarra, Elena ha escrito vuestro resultado: [HCl] = ' + (this.registry.get('c2_concentracion') || '0,125') + ' M. Y al lado: «Evidencia · análisis · orden · revisión».']);
  }

  salir() {
    if (this.paso() < 6) { this.decir(['Elena: ¿Dónde vas? La práctica no ha terminado.']); return; }
    this.irA('rotulo', { titulo: 'Recreo', subtitulo: '', despues: { escena: 'cafeteria' } });
  }
}


// ---------- Las prácticas, en la mesa del laboratorio ----------
// datos: { modo: 'llama', parte: 1 | 2 } o { modo: 'valoracion' }
const COLORES_LLAMA = [
  ['Litio (Li⁺)', 'rojo carmín', 0xd2264a],
  ['Sodio (Na⁺)', 'amarillo anaranjado, muy intenso', 0xffb21e],
  ['Potasio (K⁺)', 'violeta pálido (lila)', 0xb48cff],
  ['Calcio (Ca²⁺)', 'rojo anaranjado', 0xff6a2a],
  ['Estroncio (Sr²⁺)', 'rojo intenso', 0xff2a2a],
  ['Cobre (Cu²⁺)', 'verde azulado', 0x2ad0a0]
];

const GLOSARIO_LLAMA = [
  ['Ensayo a la llama', 'Al calentar una sal, el metal que lleva emite luz de un color propio. Ese color sirve para identificarlo.'],
  ['Catión', 'Ion con carga positiva. En una sal, es el metal: Na⁺ (sodio), K⁺ (potasio), Cu²⁺ (cobre)...'],
  ['Mechero Bunsen', 'Quemador de gas. Bien regulado da una llama azul, casi sin color: así se ve bien el color de la muestra.'],
  ['Hilo de nicrom', 'Alambre de níquel y cromo con mango. Aguanta la llama sin dar color propio. Con él se acerca la muestra.'],
  ['HCl (ácido clorhídrico)', 'Aquí sirve para limpiar el hilo: arrastra los restos de otras muestras.'],
  ['Vidrio de cobalto', 'Cristal azul que absorbe la luz amarilla. Deja ver los colores que el sodio tapa.']
];
const GLOSARIO_VALORACION = [
  ['Valoración', 'Averiguar la concentración de una disolución haciéndola reaccionar con otra cuya concentración sí conocemos.'],
  ['Bureta', 'Tubo largo graduado, con una llave abajo. Permite echar líquido poco a poco y saber cuántos mL has gastado.'],
  ['Enrasar', 'Ajustar el líquido justo a una marca; aquí, al 0,00 mL de la bureta.'],
  ['Pipeta', 'Tubo fino para coger un volumen exacto de líquido (aquí, 10,0 mL de ácido).'],
  ['Erlenmeyer', 'Matraz con forma de cono: se puede agitar sin que se derrame.'],
  ['Indicador (fenolftaleína)', 'Incolora mientras queda ácido; rosa en cuanto sobra un poco de base. Avisa de cuándo parar.'],
  ['Neutralización', 'HCl + NaOH → NaCl + H₂O. El ácido y la base se anulan, molécula a molécula (1 a 1).'],
  ['Molaridad (M)', 'Moles de sustancia en cada litro de disolución. NaOH 0,100 M: 0,100 mol en cada litro.']
];

class PracticaScene extends Phaser.Scene {
  constructor() { super('practica'); }

  init(datos) {
    this.datos = datos;
    this.saliendo = false;
    this.errores = 0;
  }

  create() {
    const d = this.datos;
    this.add.rectangle(0, 0, 1280, 720, 0x1b2129).setOrigin(0);
    // Encimera
    this.add.rectangle(0, 560, 640, 160, 0x2d333b).setOrigin(0);
    this.add.rectangle(0, 556, 640, 6, 0x3d444d).setOrigin(0);
    // Cuaderno de laboratorio a la derecha
    const g = this.add.graphics();
    g.fillStyle(0x000000, 0.3).fillRect(668, 34, 584, 656);
    g.fillStyle(0xfbf7ee).fillRect(660, 26, 584, 656);
    g.lineStyle(1, 0xe2d6c0);
    for (let y = 120; y < 670; y += 28) g.lineBetween(676, y, 1228, y);
    g.lineStyle(2, 0xe8a5b6, 0.7).lineBetween(712, 26, 712, 682);
    this.add.text(728, 44, 'CUADERNO DE LABORATORIO', { fontFamily: FUENTE, fontSize: '13px', fontStyle: 'bold', color: '#9a8a90' });
    this.titulo = this.add.text(728, 66, '', { fontFamily: FUENTE, fontSize: '22px', fontStyle: 'bold', color: '#2a2328' });

    this.capa = this.add.container(0, 0);     // contenido del cuaderno (se repinta)
    this.dibujo = this.add.container(0, 0);   // aparato a la izquierda

    this.teclas = this.input.keyboard.createCursorKeys();
    this.teclaE = this.input.keyboard.addKey('E');
    this.teclaIntro = this.input.keyboard.addKey('ENTER');
    this.opciones = [];
    this.sel = 0;

    this.cameras.main.fadeIn(300);
    if (d.modo === 'llama') this.empezarLlama();
    else this.empezarValoracion();
    this.crearGlosario(d.modo === 'llama' ? GLOSARIO_LLAMA : GLOSARIO_VALORACION);
  }

  // Botón «? Glosario» (o tecla M): explica el material y los conceptos de la práctica
  crearGlosario(lista) {
    const bg = this.add.graphics().setDepth(20);
    bg.fillStyle(0x385487).fillRoundedRect(500, 20, 130, 32, 8);
    this.add.text(565, 36, '? Glosario', { fontFamily: FUENTE, fontSize: '15px', fontStyle: 'bold', color: '#ffffff' }).setOrigin(0.5).setDepth(21);
    this.add.zone(500, 20, 130, 32).setOrigin(0).setDepth(22).setInteractive({ useHandCursor: true }).on('pointerdown', () => this.alternarGlosario());
    const c = this.glosario = this.add.container(0, 0).setDepth(30).setVisible(false);
    const g = this.add.graphics();
    g.fillStyle(0x0d1020, 0.97).fillRoundedRect(20, 60, 612, 520, 10);
    g.lineStyle(1, 0x7c83a8).strokeRoundedRect(20, 60, 612, 520, 10);
    c.add(g);
    c.add(this.add.text(40, 74, 'GLOSARIO DEL LABORATORIO', { fontFamily: FUENTE, fontSize: '13px', fontStyle: 'bold', color: '#fbbf24' }));
    let y = 100;
    lista.forEach(([termino, def]) => {
      const t1 = this.add.text(40, y, termino, { fontFamily: FUENTE, fontSize: '15px', fontStyle: 'bold', color: '#f3f4f6' });
      const t2 = this.add.text(40, y + 20, def, { fontFamily: FUENTE, fontSize: '14px', color: '#c7ccd6', wordWrap: { width: 570 }, lineSpacing: 2 });
      c.add([t1, t2]);
      y += 26 + t2.height + 8;
    });
    c.add(this.add.text(612, 566, 'M o clic · cerrar', { fontFamily: FUENTE, fontSize: '12px', color: '#7c83a8' }).setOrigin(1, 1));
    c.add(this.add.zone(20, 60, 612, 520).setOrigin(0).setInteractive().on('pointerdown', () => this.alternarGlosario()));
    this.teclaM = this.input.keyboard.addKey('M');
  }

  alternarGlosario() { this.glosario.setVisible(!this.glosario.visible); }

  // Etiqueta pequeña con una línea que señala una pieza del aparato
  etiqueta(x, y, texto, hx, hy) {
    const g = this.add.graphics();
    g.lineStyle(2, 0x8b97a8, 0.9);
    g.beginPath(); g.moveTo(x + (x < hx ? 4 : -4), y + 9); g.lineTo(hx, hy); g.strokePath();
    g.fillStyle(0x8b97a8).fillCircle(hx, hy, 3);
    const t = this.add.text(x, y, texto, { fontFamily: FUENTE, fontSize: '13px', color: '#aeb8c4', backgroundColor: '#1b2129' }).setOrigin(x < hx ? 1 : 0, 0);
    this.dibujo.add([g, t]);
  }

  // ---------- Utilidades del cuaderno ----------
  limpiar() { this.capa.removeAll(true); this.opciones = []; this.sel = 0; this.alPulsarE = null; this.alPulsarIntro = null; }

  t(x, y, texto, op = {}) {
    const o = this.add.text(x, y, texto, Object.assign({ fontFamily: FUENTE, fontSize: '18px', color: '#2a2328', wordWrap: { width: 500 }, lineSpacing: 5 }, op));
    this.capa.add(o);
    return o;
  }

  // Botones de opción en el cuaderno; devuelve la y final
  ponerOpciones(y, lista, alElegir) {
    this.opciones = lista.map((texto, i) => {
      const g = this.add.graphics();
      const t = this.add.text(746, y + 12, texto, { fontFamily: FUENTE, fontSize: '17px', color: '#2a2328', wordWrap: { width: 460 }, lineSpacing: 3 });
      const h = t.height + 24, yy = y;
      const z = this.add.zone(730, yy, 492, h).setOrigin(0).setInteractive({ useHandCursor: true });
      this.capa.add([g, t, z]);
      const op = { g, t, y: yy, h, estado: null, i };
      op.dibujar = () => {
        g.clear();
        const fondo = op.estado === 'bien' ? 0xdcefd2 : op.estado === 'mal' ? 0xf6d5d0 : op.estado === 'marcada' ? 0xe5ecfa : 0xffffff;
        g.fillStyle(fondo).fillRoundedRect(730, yy, 492, h, 8);
        const sel = this.sel === i && !this.bloqueado;
        g.lineStyle(sel ? 3 : 1, sel ? 0x2f6fd6 : 0xc9b9a3).strokeRoundedRect(730, yy, 492, h, 8);
      };
      z.on('pointerover', () => { this.sel = i; this.repintarOpciones(); });
      z.on('pointerdown', () => { this.sel = i; this.repintarOpciones(); alElegir(i); });
      y += h + 10;
      return op;
    });
    this.alPulsarE = () => alElegir(this.sel);
    this.repintarOpciones();
    return y;
  }

  repintarOpciones() { this.opciones.forEach(o => o.dibujar()); }

  // Botón principal (Continuar, Comprobar...)
  boton(texto, accion, y = 626) {
    const g = this.add.graphics();
    g.fillStyle(0xb9566f).fillRoundedRect(1002, y, 220, 42, 8);
    const t = this.add.text(1112, y + 21, texto, { fontFamily: FUENTE, fontSize: '17px', fontStyle: 'bold', color: '#ffffff' }).setOrigin(0.5);
    const z = this.add.zone(1002, y, 220, 42).setOrigin(0).setInteractive({ useHandCursor: true }).on('pointerdown', () => accion());
    this.capa.add([g, t, z]);
    if (!this.opciones.length) this.alPulsarE = accion;
  }

  comentario(y, texto, color = '#7a2f45') {
    return this.t(730, y, texto, { fontSize: '16px', color, fontStyle: 'bold', wordWrap: { width: 490 } });
  }

  // Elena habla en una tira abajo a la izquierda
  elena(texto) {
    if (this.tira) this.tira.destroy();
    const c = this.add.container(0, 0);
    const g = this.add.graphics();
    g.fillStyle(0x0d1020, 0.92).fillRoundedRect(24, 590, 600, 106, 10);
    g.lineStyle(1, 0x7c83a8).strokeRoundedRect(24, 590, 600, 106, 10);
    const t = this.add.text(44, 604, texto, { fontFamily: FUENTE, fontSize: '17px', color: '#f3f4f6', wordWrap: { width: 560 }, lineSpacing: 4 });
    c.add([g, t]);
    this.tira = c;
  }

  salir(tras) {
    if (this.saliendo) return;
    this.saliendo = true;
    this.cameras.main.fadeOut(300);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('laboratorio', { tras }));
  }

  update(time, delta) {
    const J = Phaser.Input.Keyboard.JustDown;
    if (this.opciones.length && !this.bloqueado) {
      if (J(this.teclas.down)) { this.sel = (this.sel + 1) % this.opciones.length; this.repintarOpciones(); }
      if (J(this.teclas.up)) { this.sel = (this.sel + this.opciones.length - 1) % this.opciones.length; this.repintarOpciones(); }
    }
    if (this.teclaM && J(this.teclaM)) this.alternarGlosario();
    if (this.modoBureta) { this.actualizarBureta(delta); return; }
    if (J(this.teclaIntro) && this.alPulsarIntro && !this.bloqueado) { this.alPulsarIntro(); return; }
    if ((J(this.teclaE) || J(this.teclaIntro)) && this.alPulsarE && !this.bloqueado) this.alPulsarE();
  }

  // =====================================================================
  // ENSAYO A LA LLAMA
  // =====================================================================
  empezarLlama() {
    this.titulo.setText('Práctica 1 · Ensayo a la llama');
    this.dibujarMechero();
    if (this.datos.parte === 2) this.llamaCobalto();
    else this.llamaLimpiar();
  }

  dibujarMechero() {
    const g = this.add.graphics();
    // Mechero Bunsen
    g.fillStyle(0x6b7280).fillRect(290, 400, 40, 160);
    g.fillStyle(0x4b5563).fillRect(282, 470, 56, 14);
    g.fillStyle(0x374151).fillRoundedRect(240, 548, 140, 16, 6);
    g.fillStyle(0x9a3412).fillRect(170, 540, 74, 10);   // goma del gas
    this.dibujo.add(g);
    // Llama: dos capas que cambian de color
    this.llamaExt = this.add.ellipse(310, 330, 70, 150, 0x6aa5ff, 0.55);
    this.llamaInt = this.add.ellipse(310, 360, 34, 80, 0x2f5fd6, 0.8);
    this.dibujo.add([this.llamaExt, this.llamaInt]);
    this.tweens.add({ targets: [this.llamaExt, this.llamaInt], scaleY: 1.06, scaleX: 0.95, duration: 140, yoyo: true, repeat: -1 });
    // Hilo de nicrom con su mango
    this.hilo = this.add.container(470, 250);
    const h = this.add.graphics();
    h.fillStyle(0x8b5e3c).fillRoundedRect(40, -8, 120, 16, 6);
    h.lineStyle(3, 0xc8c8c8).lineBetween(40, 0, -110, 60);
    h.lineStyle(3, 0xc8c8c8).strokeCircle(-114, 62, 6);
    this.hilo.add(h);
    this.dibujo.add(this.hilo);
    this.add.text(34, 30, 'Mechero Bunsen · hilo de nicrom · muestra 4 (sin etiqueta)', { fontFamily: FUENTE, fontSize: '15px', color: '#9aa3ad' });
    this.etiqueta(230, 470, 'mechero Bunsen', 290, 490);
    this.etiqueta(220, 230, 'llama', 280, 290);
    this.etiqueta(520, 200, 'hilo de nicrom', 565, 244);
  }

  colorLlama(color, alfa = 0.75) {
    this.llamaExt.setFillStyle(color, alfa);
    this.llamaInt.setFillStyle(Phaser.Display.Color.ValueToColor(color).lighten(25).color, 0.9);
  }

  acercarHilo(alAcabar) {
    this.tweens.add({ targets: this.hilo, x: 420, y: 270, duration: 600, ease: 'Sine.easeInOut', onComplete: alAcabar });
  }

  llamaLimpiar() {
    this.limpiar();
    this.t(730, 116, 'El hilo de nicrom tiene restos de otras prácticas. Antes de tomar la muestra, ¿qué haces con él?');
    this.ponerOpciones(210, [
      'Lo paso por un papel limpio y listo',
      'Lo mojo en HCl y lo paso por la llama hasta que no dé color',
      'Nada: si está brillante, está limpio'
    ], i => this.responderLimpiar(i));
    this.elena('Elena: Primero, el hilo de nicrom: es el alambre con el que acercas la muestra a la llama. El ensayo solo vale si lo único que arde es tu muestra.');
  }

  responderLimpiar(i) {
    if (this.bloqueado) return;
    if (i !== 1) {
      this.errores++;
      Sonido.play('fallo');
      this.opciones[i].estado = 'mal'; this.repintarOpciones();
      this.acercarHilo(() => this.colorLlama(0xff9a3c));
      this.elena('Elena: Mira la llama: ya da color y aún no has cogido muestra. Lo que queda en el hilo se mezclaría con tu resultado. El ácido arrastra esos restos; la llama los quema.');
      return;
    }
    Sonido.play('acierto');
    this.bloqueado = true;
    this.opciones[1].estado = 'bien'; this.repintarOpciones();
    this.acercarHilo(() => {
      this.colorLlama(0xff9a3c);
      this.time.delayedCall(700, () => { this.colorLlama(0x6aa5ff, 0.55); this.elena('Elena: Llama azul, sin color. Hilo limpio. Ahora, la muestra.'); });
      this.time.delayedCall(1900, () => { this.bloqueado = false; this.llamaMuestra(); });
    });
  }

  llamaMuestra() {
    this.limpiar();
    this.hilo.setPosition(470, 250);
    this.t(730, 116, 'Tomas un poco de la muestra 4 con el hilo y lo acercas a la llama.');
    this.boton('Acercar a la llama', () => {
      this.limpiar();
      this.acercarHilo(() => {
        this.colorLlama(0xffb21e, 0.9);
        Sonido.play('aviso');
        this.t(730, 116, 'La llama se vuelve de un amarillo anaranjado intenso, y no se va.');
        this.t(730, 196, '¿Qué catión hay en la muestra?', { fontStyle: 'bold' });
        this.ponerOpciones(244, [
          'Sodio: la llama es amarilla',
          'Aún no lo sé con seguridad',
          'Cobre: tiene un brillo verdoso'
        ], i => this.responderMuestra(i));
      });
    }, 210);
  }

  responderMuestra(i) {
    if (this.bloqueado) return;
    this.bloqueado = true;
    this.opciones[i].estado = i === 1 ? 'bien' : 'mal';
    this.repintarOpciones();
    if (i === 1) {
      Sonido.play('acierto');
      this.elena('Elena: Bien. Que algo parezca sodio no es lo mismo que saber que es sodio.');
    } else {
      this.errores++;
      Sonido.play('fallo');
      this.elena(i === 0 ? 'Elena: ¿Lo sabes, o lo parece? El amarillo del sodio es tan fuerte que puede estar tapando otro color.'
        : 'Elena: ¿Verde? Mira otra vez. Lo que ves es amarillo. Y ojo: ese amarillo puede estar tapando algo.');
    }
    this.time.delayedCall(2600, () => {
      this.limpiar();
      this.t(730, 116, 'Anotación', { fontSize: '14px', fontStyle: 'bold', color: '#9a8a90' });
      this.t(730, 140, 'Llama amarilla intensa y persistente. Puede haber sodio, pero el amarillo del sodio tapa otros colores. No se puede concluir todavía.');
      this.bloqueado = false;
      this.boton('Buscar el cobalto', () => this.terminarLlama(1));
    });
  }

  llamaCobalto() {
    this.limpiar();
    this.colorLlama(0xffb21e, 0.9);
    this.hilo.setPosition(420, 270);
    this.t(730, 116, 'Vuelves a acercar la muestra a la llama y la miras a través del vidrio de cobalto.');
    this.boton('Mirar a través del vidrio', () => {
      this.limpiar();
      // El vidrio azul delante de la llama
      const vidrio = this.add.rectangle(310, 320, 260, 300, 0x1f3fbf, 0).setStrokeStyle(4, 0x8fb0ff, 0);
      this.dibujo.add(vidrio);
      this.tweens.add({ targets: vidrio, fillAlpha: 0.55, strokeAlpha: 0.9, duration: 600 });
      this.time.delayedCall(500, () => this.colorLlama(0xb48cff, 0.9));
      this.t(730, 116, 'El amarillo desaparece. A través del cristal azul, la llama es de un violeta pálido, casi lila.');
      this.t(730, 196, '¿Qué catión hay en la muestra?', { fontStyle: 'bold' });
      this.ponerOpciones(244, [
        'Solo sodio, sin otro catión',
        'Potasio con restos de sodio',
        'Litio, por el tono violeta'
      ], i => this.responderCobalto(i));
    }, 210);
  }

  responderCobalto(i) {
    if (this.bloqueado) return;
    if (i !== 1) {
      this.errores++;
      Sonido.play('fallo');
      this.opciones[i].estado = 'mal'; this.repintarOpciones();
      this.elena(i === 0 ? 'Elena: El cobalto se ha comido el amarillo del sodio. Si solo hubiera sodio, ahora no verías nada.'
        : 'Elena: El litio da un rojo carmín, no violeta. Compara con la tabla.');
      this.mostrarTablaLlama();
      return;
    }
    Sonido.play('acierto');
    this.bloqueado = true;
    this.opciones[1].estado = 'bien'; this.repintarOpciones();
    this.mostrarTablaLlama();
    this.elena('Elena: Potasio. El amarillo solo era una impureza de sodio. Y era lo único que se veía.');
    this.time.delayedCall(2600, () => {
      this.limpiar();
      this.t(730, 116, 'Conclusión', { fontSize: '14px', fontStyle: 'bold', color: '#9a8a90' });
      this.t(730, 140, 'Muestra 4: K⁺ (con restos de Na⁺). El color amarillo de la primera llama engañaba.');
      this.t(730, 250, 'Regla 1 · Evidencia', { fontSize: '15px', fontStyle: 'bold', color: '#b9566f' });
      this.t(730, 276, 'No dar nada por verdadero hasta conocerlo con claridad, sin precipitarse.', { fontSize: '17px', fontStyle: 'italic' });
      this.bloqueado = false;
      this.boton('Volver al puesto', () => this.terminarLlama(2));
    });
  }

  mostrarTablaLlama() {
    if (this.tablaLlama) return;
    const c = this.add.container(0, 0);
    const g = this.add.graphics();
    g.fillStyle(0xfbf7ee, 0.97).fillRoundedRect(24, 70, 250, 250, 8);
    c.add(g);
    c.add(this.add.text(38, 80, 'COLORES A LA LLAMA', { fontFamily: FUENTE, fontSize: '12px', fontStyle: 'bold', color: '#9a8a90' }));
    COLORES_LLAMA.forEach(([ion, color, hex], i) => {
      const y = 106 + i * 35;
      g.fillStyle(hex).fillCircle(46, y + 10, 9);
      c.add(this.add.text(62, y, ion, { fontFamily: FUENTE, fontSize: '13px', fontStyle: 'bold', color: '#2a2328' }));
      c.add(this.add.text(62, y + 15, color, { fontFamily: FUENTE, fontSize: '12px', color: '#5a4650' }));
    });
    this.tablaLlama = c;
  }

  terminarLlama(parte) {
    const r = this.registry;
    if (parte === 2 && !r.get('llamaPuntos')) {
      r.set('llamaPuntos', true);
      Estado.sumarNota(r, 'ingenio', this.errores === 0 ? 0.5 : 0.3);
    }
    this.salir('llama' + parte);
  }

  // =====================================================================
  // VALORACIÓN ÁCIDO-BASE
  // =====================================================================
  empezarValoracion() {
    this.titulo.setText('Práctica 2 · Valoración ácido-base');
    this.erroresFase = 0;
    this.dibujarMontaje();
    this.fase1Analisis();
  }

  dibujarMontaje() {
    const g = this.add.graphics();
    // Soporte y pinza
    g.fillStyle(0x374151).fillRect(150, 540, 260, 14);
    g.fillStyle(0x6b7280).fillRect(176, 60, 10, 480);
    g.fillStyle(0x6b7280).fillRect(186, 150, 90, 8);
    this.dibujo.add(g);
    // Bureta: tubo con escala (0 arriba, 25 abajo)
    this.bur = { x: 290, y0: 70, y1: 400 };   // y del 0 y del 25 mL
    const b = this.add.graphics();
    b.fillStyle(0xe8f1f8, 0.25).fillRect(278, 60, 24, 350);
    b.lineStyle(2, 0xc9d6e2).strokeRect(278, 60, 24, 350);
    for (let v = 0; v <= 25; v++) {
      const y = this.yBureta(v);
      b.lineStyle(1, 0xc9d6e2).lineBetween(302, y, v % 5 ? 308 : 314, y);
      if (v % 5 === 0) this.dibujo.add(this.add.text(318, y - 7, String(v), { fontFamily: FUENTE, fontSize: '12px', color: '#9aa3ad' }));
    }
    b.fillStyle(0xc9d6e2).fillRect(282, 410, 16, 18);    // llave
    b.fillStyle(0xc9d6e2).fillRect(266, 416, 48, 6);
    b.fillStyle(0xc9d6e2).fillTriangle(284, 428, 296, 428, 290, 446);
    this.dibujo.add(b);
    this.liquido = this.add.graphics();
    this.dibujo.add(this.liquido);
    // Erlenmeyer
    this.erlen = this.add.graphics();
    this.dibujo.add(this.erlen);
    this.gota = this.add.circle(290, 452, 4, 0xdfeaf3).setVisible(false);
    this.dibujo.add(this.gota);
    this.lectura = this.add.text(380, 200, '', { fontFamily: FUENTE, fontSize: '22px', fontStyle: 'bold', color: '#f3f4f6' });
    this.dibujo.add(this.lectura);
    this.add.text(34, 30, 'Bureta: NaOH 0,100 M · Erlenmeyer: 10,0 mL de HCl', { fontFamily: FUENTE, fontSize: '15px', color: '#9aa3ad' });
    this.etiqueta(150, 110, 'bureta (con NaOH)', 278, 130);
    this.etiqueta(150, 196, 'soporte', 181, 240);
    this.etiqueta(150, 404, 'llave', 268, 419);
    this.etiqueta(400, 470, 'erlenmeyer (HCl + indicador)', 330, 515);
    this.volumen = 0;
    this.pintarMontaje(0, 0);
  }

  yBureta(v) { return this.bur.y0 + (this.bur.y1 - this.bur.y0) * v / 25; }

  // Pinta la bureta y el matraz; rosa: 0 incoloro · 0-1 rosa pasajero · 1 rosa pálido · 2 fucsia
  pintarMontaje(v, rosa) {
    this.liquido.clear();
    this.liquido.fillStyle(0xdfeaf3, 0.85).fillRect(280, this.yBureta(v), 20, this.yBureta(25) - this.yBureta(v) + 8);
    const e = this.erlen;
    e.clear();
    const color = rosa >= 2 ? 0xd0187a : rosa >= 1 ? 0xf6b6d2 : rosa > 0 ? Phaser.Display.Color.Interpolate.ColorWithColor(
      Phaser.Display.Color.ValueToColor(0xeef4f8), Phaser.Display.Color.ValueToColor(0xf6b6d2), 100, rosa * 100) : 0xeef4f8;
    const col = typeof color === 'number' ? color : Phaser.Display.Color.GetColor(color.r, color.g, color.b);
    const alto = 40 + Math.min(v, 25) * 0.9;
    e.fillStyle(col, 0.95).fillTriangle(230, 540, 350, 540, 290, 540 - alto * 2.2);
    e.fillStyle(0x1b2129).fillRect(220, 470, 140, 540 - alto - 470 > 0 ? 540 - alto - 470 : 0);
    e.lineStyle(3, 0xc9d6e2).strokeTriangle(226, 542, 354, 542, 290, 452);
    e.fillStyle(0x1b2129).fillRect(276, 452, 28, 30);
    e.lineStyle(3, 0xc9d6e2).strokeRect(276, 452, 28, 30);
    this.lectura.setText(v.toFixed(2).replace('.', ',') + ' mL');
  }

  // ---------- Fase 1: análisis ----------
  fase1Analisis() {
    this.limpiar();
    this.t(730, 110, 'Regla 2 · Análisis', { fontSize: '14px', fontStyle: 'bold', color: '#b9566f' });
    this.t(730, 134, 'Marca las TRES partes que necesitas para saber cuánto ácido hay en cada litro.');
    this.marcadas = new Set();
    const partes = [
      ['Calcular cuánta base he gastado, en moles: n = M · V', true],
      ['Medir la temperatura del laboratorio antes de empezar, por si influye', false],
      ['Saber en qué proporción reaccionan: HCl + NaOH → NaCl + H₂O (1 a 1)', true],
      ['Pesar el erlenmeyer vacío para saber cuánto líquido le cabe', false],
      ['Pasar de moles de ácido a concentración: M = n / V', true],
      ['Pedirle el resultado a ATLAS y comprobar que suena razonable', false]
    ];
    this.partes = partes;
    this.ponerOpciones(212, partes.map(p => p[0]), i => {
      if (this.bloqueado) return;
      Sonido.play('toque');
      if (this.marcadas.has(i)) this.marcadas.delete(i); else this.marcadas.add(i);
      this.opciones[i].estado = this.marcadas.has(i) ? 'marcada' : null;
      this.repintarOpciones();
    });
    this.boton('Comprobar', () => this.comprobarAnalisis());
    this.alPulsarIntro = () => this.comprobarAnalisis();
    this.elena('Elena: Antes de tocar nada, piensa qué necesitas. Si sé cuánta base gasto y en qué proporción reacciona, sé cuánto ácido había. Pulsa las partes para marcarlas.');
  }

  comprobarAnalisis() {
    if (this.bloqueado) return;
    const bien = [0, 2, 4];
    const ok = this.marcadas.size === 3 && bien.every(i => this.marcadas.has(i));
    if (!ok) {
      this.erroresFase++;
      Sonido.play('fallo');
      this.opciones.forEach((o, i) => { if (this.marcadas.has(i) && !this.partes[i][1]) o.estado = 'mal'; });
      this.repintarOpciones();
      this.elena(this.marcadas.size !== 3 ? 'Elena: Son tres partes, ni más ni menos.' : 'Elena: Hay algo marcado que no te acerca a la concentración. Desmárcalo.');
      return;
    }
    Sonido.play('acierto');
    this.bloqueado = true;
    this.opciones.forEach((o, i) => { o.estado = this.partes[i][1] ? 'bien' : null; });
    this.repintarOpciones();
    this.elena('Elena: Eso es. Cuánta base, en qué proporción y cuánto ácido por litro. Tres problemas pequeños en vez de uno grande.');
    this.time.delayedCall(2400, () => { this.bloqueado = false; this.fase2Sintesis(); });
  }

  // ---------- Fase 2: síntesis (orden de los pasos) ----------
  fase2Sintesis() {
    this.limpiar();
    this.t(730, 110, 'Regla 3 · Síntesis', { fontSize: '14px', fontStyle: 'bold', color: '#b9566f' });
    this.t(730, 134, 'Ordena el procedimiento, de lo primero a lo último. Pulsa los pasos en orden.');
    this.pasos = [
      'Llenar la bureta con NaOH y enrasar (nivel justo en 0,00 mL)',
      'Medir 10,0 mL de HCl con la pipeta y echarlos al erlenmeyer',
      'Añadir 2 o 3 gotas de fenolftaleína, el indicador',
      'Abrir la llave y dejar caer NaOH, agitando el erlenmeyer',
      'Cerrar la llave con el primer rosa pálido que no se va',
      'Leer en la bureta cuántos mL de NaOH has gastado'
    ];
    this.orden = Phaser.Utils.Array.Shuffle([0, 1, 2, 3, 4, 5]);
    this.siguientePaso = 0;
    this.ponerOpciones(186, this.orden.map(k => this.pasos[k]), i => this.elegirPaso(i));
    this.elena('Elena: Ahora el orden. De lo más simple a lo más complejo: cada paso necesita el anterior.');
  }

  elegirPaso(i) {
    if (this.bloqueado) return;
    const op = this.opciones[i], k = this.orden[i];
    if (op.estado === 'bien') return;
    if (k !== this.siguientePaso) {
      this.erroresFase++;
      Sonido.play('fallo');
      const pistas = [
        'Elena: Antes de nada, la bureta tiene que estar lista: llena de base y con el nivel justo en el cero.',
        'Elena: ¿Qué valoras, si aún no hay ácido en el erlenmeyer?',
        'Elena: Sin indicador no verás cuándo parar.',
        'Elena: Primero hay que añadir la base, ¿no?',
        'Elena: ¿Cómo vas a parar si aún no ha cambiado de color?',
        'Elena: Leer el volumen es lo último.'
      ];
      this.elena(pistas[this.siguientePaso]);
      return;
    }
    Sonido.play('acierto');
    op.estado = 'bien';
    op.t.setText((this.siguientePaso + 1) + '. ' + op.t.text);
    this.repintarOpciones();
    this.siguientePaso++;
    if (this.siguientePaso === this.pasos.length) {
      this.bloqueado = true;
      this.elena('Elena: Perfecto. Ahora hazlo de verdad. Y tres veces: una medida sola no demuestra nada.');
      this.time.delayedCall(2400, () => { this.bloqueado = false; this.fase3Valorar(); });
    }
  }

  // ---------- Fase 3: valorar (tres medidas) ----------
  fase3Valorar() {
    this.medidas = this.medidas || [];
    this.limpiar();
    this.volumen = 0;
    this.punto = 12.45 + Math.random() * 0.1;     // punto de equivalencia de esta medida (~12,5 mL)
    this.pintarMontaje(0, 0);
    this.t(730, 110, 'Medida ' + (this.medidas.length + 1) + ' de 3', { fontSize: '14px', fontStyle: 'bold', color: '#b9566f' });
    this.t(730, 134, 'Mantén pulsado «Abrir la llave» (o la tecla E) para dejar caer NaOH. Si al caer aparece un rosa que se va al agitar, aún queda ácido: sigue, cada vez más despacio. Para con el primer rosa pálido que se queda.', { fontSize: '17px' });
    this.tablaMedidas(300);

    // Botones: abrir la llave (mantener), una gota, anotar
    const mk = (x, w, texto, color) => {
      const g = this.add.graphics();
      g.fillStyle(color).fillRoundedRect(x, 560, w, 46, 8);
      const tt = this.add.text(x + w / 2, 583, texto, { fontFamily: FUENTE, fontSize: '16px', fontStyle: 'bold', color: '#ffffff' }).setOrigin(0.5);
      const z = this.add.zone(x, 560, w, 46).setOrigin(0).setInteractive({ useHandCursor: true });
      this.capa.add([g, tt, z]);
      return z;
    };
    const abrir = mk(730, 160, 'Abrir la llave', 0x385487);
    abrir.on('pointerdown', () => { this.grifo = true; });
    abrir.on('pointerup', () => { this.grifo = false; });
    abrir.on('pointerout', () => { this.grifo = false; });
    mk(900, 140, 'Una gota', 0x5a6b85).on('pointerdown', () => this.echar(0.05));
    mk(1050, 172, 'Parar y anotar', 0xb9566f).on('pointerdown', () => this.anotar());
    this.t(730, 618, 'E mantenida: abrir · G: una gota · Intro: anotar', { fontSize: '13px', color: '#9a8a90' });
    this.teclaG = this.teclaG || this.input.keyboard.addKey('G');
    this.modoBureta = true;
    this.grifo = false;
    this.rosaPasajero = 0;
    this.elena('Elena: Al principio puedes abrir con alegría. Cuando el rosa empiece a tardar en irse, estás cerca del final: gota a gota.');
  }

  tablaMedidas(y) {
    this.t(730, y, 'Medidas', { fontSize: '14px', fontStyle: 'bold', color: '#9a8a90' });
    [0, 1, 2].forEach(i => {
      const m = this.medidas[i];
      this.t(730, y + 26 + i * 28, (i + 1) + '.ª  ' + (m !== undefined ? m.toFixed(2).replace('.', ',') + ' mL' : '—'), { fontSize: '17px' });
    });
  }

  echar(ml) {
    if (!this.modoBureta || this.bloqueado) return;
    this.volumen = Math.min(25, this.volumen + ml);
    // Rosa pasajero donde cae la base, cada vez más duradero al acercarse al punto final
    const falta = this.punto - this.volumen;
    if (falta > 0 && falta < 1.5) this.rosaPasajero = Math.min(0.9, this.rosaPasajero + (1.5 - falta) * 0.35 * ml * 10);
    this.gota.setVisible(true).setPosition(290, 452);
    this.tweens.add({ targets: this.gota, y: 500, duration: 150, onComplete: () => this.gota.setVisible(false) });
  }

  actualizarBureta(delta) {
    const J = Phaser.Input.Keyboard.JustDown;
    if (this.bloqueado) return;
    const abierto = this.grifo || this.teclaE.isDown;
    if (abierto) this.echar(0.9 * delta / 1000);
    if (J(this.teclaG)) this.echar(0.05);
    if (J(this.teclaIntro)) this.anotar();
    // El rosa pasajero se va con la agitación
    this.rosaPasajero = Math.max(0, this.rosaPasajero - delta / 1000 * 0.6);
    let rosa = this.rosaPasajero;
    if (this.volumen >= this.punto + 0.3) rosa = 2;
    else if (this.volumen >= this.punto) rosa = 1;
    this.pintarMontaje(this.volumen, rosa);
  }

  anotar() {
    if (this.bloqueado) return;
    const v = this.volumen;
    if (v < this.punto) {
      Sonido.play('fallo');
      this.elena(v < 1 ? 'Elena: Aún no has añadido nada.' : 'Elena: Sigue incoloro. Aún no has llegado al punto final: el rosa tiene que quedarse.');
      return;
    }
    this.modoBureta = false;
    this.grifo = false;
    if (v >= this.punto + 0.3) {
      this.erroresFase++;
      Sonido.play('fallo');
      this.bloqueado = true;
      this.elena('Elena: Fucsia. Te has pasado: esa medida no vale. Se tira y se repite. Le pasa a todo el mundo.');
      this.time.delayedCall(2600, () => { this.bloqueado = false; this.fase3Valorar(); });
      return;
    }
    Sonido.play('acierto');
    this.medidas.push(Math.round(v * 20) / 20);
    this.bloqueado = true;
    if (this.medidas.length < 3) {
      this.elena('Elena: Rosa pálido. Anotado: ' + this.medidas[this.medidas.length - 1].toFixed(2).replace('.', ',') + ' mL. Otra vez, con 10,0 mL nuevos de ácido.');
      this.time.delayedCall(2400, () => { this.bloqueado = false; this.fase3Valorar(); });
    } else {
      this.time.delayedCall(800, () => { this.bloqueado = false; this.fase4Enumeracion(); });
    }
  }

  // ---------- Fase 4: enumeración (revisar) y cálculo ----------
  fase4Enumeracion() {
    this.limpiar();
    const m = this.medidas;
    const dif = Math.max(...m) - Math.min(...m);
    this.t(730, 110, 'Regla 4 · Enumeración', { fontSize: '14px', fontStyle: 'bold', color: '#b9566f' });
    this.tablaMedidas(134);
    if (dif > 0.15) {
      // Se repite la medida que más se aleja
      const media = m.reduce((a, b) => a + b, 0) / 3;
      const peor = m.reduce((p, x, i) => Math.abs(x - media) > Math.abs(m[p] - media) ? i : p, 0);
      this.t(730, 260, 'Las tres medidas no concuerdan: hay ' + dif.toFixed(2).replace('.', ',') + ' mL de diferencia. Revisar es también repetir lo que no encaja.');
      this.elena('Elena: Una de las tres se aleja de las otras. Repítela.');
      this.boton('Repetir la ' + (peor + 1) + '.ª', () => { this.medidas.splice(peor, 1); this.fase3Valorar(); });
      return;
    }
    this.vMedio = m.reduce((a, b) => a + b, 0) / 3;
    this.cMolar = 0.100 * this.vMedio / 10.0;
    this.cConcentracion = this.cMolar.toFixed(3).replace('.', ',');
    this.calculoMoles();
  }

  // Paso 1 de la cuenta: moles de NaOH gastados (con el volumen en litros)
  calculoMoles() {
    this.limpiar();
    const fm = x => x.toFixed(x < 0.01 ? 5 : x < 1 ? 4 : 2).replace('.', ',') + ' mol';
    const vmL = this.vMedio.toFixed(2).replace('.', ','), vL = (this.vMedio / 1000).toFixed(5).replace('.', ',');
    this.t(730, 110, 'La cuenta · Paso 1 de 2', { fontSize: '14px', fontStyle: 'bold', color: '#b9566f' });
    this.t(730, 134, 'Volumen medio de NaOH gastado: ' + vmL + ' mL = ' + vL + ' L  (1 L = 1000 mL)');
    this.t(730, 196, '¿Cuántos moles de NaOH has gastado?  n = M · V', { fontStyle: 'bold' });
    const n = 0.100 * this.vMedio / 1000;
    const ops = Phaser.Utils.Array.Shuffle([[fm(n), true], [fm(0.100 * this.vMedio), false], [fm(n * 10), false]]);
    this.ponerOpciones(240, ops.map(o => o[0]), i => {
      if (this.bloqueado) return;
      if (!ops[i][1]) {
        this.erroresFase++; Sonido.play('fallo');
        this.opciones[i].estado = 'mal'; this.repintarOpciones();
        this.elena('Elena: Molaridad por volumen, y el volumen en litros: 0,100 mol/L · ' + vL + ' L.');
        return;
      }
      Sonido.play('acierto');
      this.bloqueado = true;
      this.opciones[i].estado = 'bien'; this.repintarOpciones();
      this.nMoles = fm(n);
      this.elena('Elena: Eso es: ' + fm(n) + ' de NaOH. Como reaccionan 1 a 1, había los mismos moles de HCl.');
      this.time.delayedCall(2400, () => { this.bloqueado = false; this.calculoConcentracion(); });
    });
    this.elena('Elena: Ahora la cuenta, en dos pasos. Primero, cuánta base has gastado. Ojo: en la fórmula, el volumen va en litros.');
  }

  // Paso 2: concentración del ácido
  calculoConcentracion() {
    this.limpiar();
    const c = this.cMolar;
    const f = x => x.toFixed(x < 0.1 ? 4 : 3).replace('.', ',') + ' M';
    this.t(730, 110, 'La cuenta · Paso 2 de 2', { fontSize: '14px', fontStyle: 'bold', color: '#b9566f' });
    this.t(730, 134, 'Moles de HCl = moles de NaOH = ' + this.nMoles + '\nVolumen de ácido: 10,0 mL = 0,0100 L');
    this.t(730, 218, '¿Cuál es la concentración del HCl?  M = n / V', { fontStyle: 'bold' });
    const ops = this.opcionesCalculo = Phaser.Utils.Array.Shuffle([[f(c), true], [f(c / 10), false], [f(c * 10), false]]);
    this.ponerOpciones(262, ops.map(o => o[0]), i => this.responderCalculo(i));
    this.elena('Elena: Último paso: los moles de ácido, entre los litros de ácido que pusiste en el erlenmeyer.');
  }

  responderCalculo(i) {
    if (this.bloqueado) return;
    if (!this.opcionesCalculo[i][1]) {
      this.erroresFase++;
      Sonido.play('fallo');
      this.opciones[i].estado = 'mal'; this.repintarOpciones();
      this.elena('Elena: Repasa: ' + this.nMoles + ' entre 0,0100 L. Los dos en las mismas unidades: moles y litros.');
      return;
    }
    Sonido.play('acierto');
    this.bloqueado = true;
    this.opciones[i].estado = 'bien'; this.repintarOpciones();
    this.elena('Elena: ' + this.cConcentracion + ' mol en cada litro de ácido. Exacto.');
    this.time.delayedCall(2400, () => {
      this.limpiar();
      this.t(730, 110, 'Revisión final', { fontSize: '14px', fontStyle: 'bold', color: '#b9566f' });
      [
        '✓  Reacción ajustada: proporción 1 a 1',
        '✓  Volúmenes pasados a litros',
        '✓  Tres medidas concordantes',
        '✓  Resultado con sus unidades: ' + this.cConcentracion + ' M'
      ].forEach((l, k) => this.t(730, 140 + k * 34, l, { fontSize: '17px' }));
      this.t(730, 300, '«Hacer recuentos tan completos y revisiones tan amplias que pudiese estar seguro de no omitir nada.»', { fontStyle: 'italic', fontSize: '16px', color: '#5a4650' });
      this.bloqueado = false;
      this.boton('Entregar a Elena', () => this.terminarValoracion());
    });
  }

  terminarValoracion() {
    const r = this.registry;
    r.set('c2_concentracion', this.cConcentracion);
    if (!r.get('valoracionPuntos')) {
      r.set('valoracionPuntos', true);
      Estado.sumarNota(r, 'ingenio', this.erroresFase === 0 ? 0.5 : this.erroresFase <= 2 ? 0.4 : 0.3);
    }
    this.salir('valoracion');
  }
}
