// Escena 6 (final del capítulo 0): el aula 2.º B

class AulaScene extends EscenaJugable {
  constructor() { super('aula'); }

  preload() {
    this.load.image('aula', 'assets/aula.png');
    this.cargarAlex();
    ['carla', 'dani', 'alumno', 'alumna'].forEach(n => this.cargarPersonaje(n, n + '.png'));
  }

  create() {
    this.prepararEscena('aula', 2560, 1440);

    // Suelo (el aula se ensancha un poco hacia abajo)
    this.zonas.push(
      new Phaser.Geom.Rectangle(770, 455, 1035, 765),
      new Phaser.Geom.Rectangle(700, 820, 70, 400),    // junto a la puerta
      // Pasillo junto a la pared izquierda (la pared va en diagonal)
      new Phaser.Geom.Rectangle(758, 455, 30, 105),
      new Phaser.Geom.Rectangle(748, 560, 40, 120),
      new Phaser.Geom.Rectangle(738, 680, 50, 140),
      new Phaser.Geom.Rectangle(1805, 700, 75, 520)    // junto a las ventanas
    );

    // Mesa del profesor y pupitres
    this.bloqueos.push(new Phaser.Geom.Rectangle(1170, 425, 235, 190));
    [825, 1165, 1505].forEach(x => [690, 855, 1010].forEach(y =>
      this.bloqueos.push(new Phaser.Geom.Rectangle(x, y, 248, 150))));

    // Lo escrito en la pizarra
    this.add.text(1285, 312, 'Llegas tarde, Alex.', {
      fontFamily: 'Georgia, "Times New Roman", serif', fontStyle: 'italic',
      fontSize: '52px', color: '#e8efe6'
    }).setOrigin(0.5).setAlpha(0.9).setAngle(-2);

    // Compañeros de clase
    this.carla = this.anadirNPC('carla', 1455, 650, 'abajo');
    this.dani = this.anadirNPC('dani', 1110, 1190, 'arriba');
    this.alumno = this.anadirNPC('alumno', 1780, 900, 'izquierda');
    this.alumna = this.anadirNPC('alumna', 960, 640, 'abajo');

    this.anadirPunto(1455, 650, 110, 'hablar con Carla', () => this.hablarCon(this.carla,
      this.registry.get('carlaSospecha')
        ? ['Carla: «Alex». Qué curioso. En esta clase no hay nadie que se llame así...', 'Carla: ...¿verdad?']
        : ['Carla: Ni idea de quién lo ha escrito. Cuando he llegado, ya estaba.']));
    this.anadirPunto(1110, 1190, 110, 'hablar con Dani', () => this.hablarCon(this.dani,
      ['Dani: Tranqui, ' + this.g('repetidor', 'repetidora') + '. Marín es raro, pero no muerde.',
       'Dani: Bueno. Casi nunca.']));
    this.anadirPunto(1780, 900, 110, 'hablar con el alumno', () => this.hablarCon(this.alumno,
      ['Alumno: Marín siempre llega tarde. Pero hoy ni ha venido.']));
    this.anadirPunto(960, 640, 110, 'hablar con la alumna', () => this.hablarCon(this.alumna,
      ['Alumna: Lo de la pizarra no es de nadie de aquí. He sido la primera en llegar y ya estaba escrito.']));

    // La pizarra
    // Se puede leer desde delante de la mesa del profesor o desde cualquier punto junto a la pizarra
    this.anadirPunto(1290, 660, 120, 'leer la pizarra', () => this.leerPizarra());
    [850, 1030, 1110, 1470, 1560, 1730].forEach(x =>
      this.anadirPunto(x, 500, 110, 'leer la pizarra', () => this.leerPizarra()));

    this.crearAlex(790, 950, 'derecha');
    this.dibujarAyuda();

    this.decir([
      'Suena el timbre. Alex entra en 2.º B.',
      'La mesa del profesor está vacía. En la pizarra, alguien ha escrito algo con tiza.'
    ], () => this.ponerObjetivo('Lee la pizarra.'));
  }

  leerPizarra() {
    if (this.pizarraLeida) return;
    this.pizarraLeida = true;
    const nombre = this.registry.get('nombreFalso') || 'el nombre falso';
    const lineas = [
      'En la pizarra, con letra cuidada: «Llegas tarde, Alex».',
      'Alex: ...Alex. No ' + nombre + '. Alex.',
      'Alex: Nadie en este instituto debería saber mi nombre.'
    ];
    if (this.registry.get('fichaDelatora')) {
      lineas.push('Alex: ¿Habrán visto lo de «NEXUS Academy» en la ficha? No. Imposible. Ha sido demasiado rápido.');
    }
    lineas.push('Alex: Sea quien sea, sabía que iba a venir.');

    // La cámara sube para enseñar la pizarra
    this.cameras.main.stopFollow();
    this.cameras.main.pan(1285, 430, 900, 'Sine.easeInOut');

    this.decir(lineas, () =>
      this.irA('rotulo', {
        titulo: 'Fin del capítulo 0',
        subtitulo: 'Capítulo 1 · La caverna',
        siguiente: 'caverna'
      }));
  }
}
