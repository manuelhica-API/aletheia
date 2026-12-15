// Capítulo 1 · Escena 6: la salida, el carro alado y el informe para Irene
// Pasos en 'c1_paso': 12 salida · 13 en casa · 14 carro alado hecho · 15 informe enviado

// ---------- La salida del instituto ----------
class SalidaScene extends EscenaJugable {
  constructor() { super('salida'); }

  preload() {
    this.load.image('pasillo', 'assets/pasillo.png');
    this.cargarAlex();
  }

  create() {
    this.prepararEscena('pasillo', 2560, 1440);
    const r = this.registry;
    this.zonas.push(
      new Phaser.Geom.Rectangle(10, 495, 2540, 170),
      new Phaser.Geom.Rectangle(1092, 495, 400, 520),
      new Phaser.Geom.Rectangle(1030, 1000, 520, 440)
    );
    this.bloqueos.push(new Phaser.Geom.Rectangle(1410, 470, 205, 40));
    [211, 212, 213, 214, 215, 216, 217].forEach((n, i) =>
      this.add.text(352 + i * 64, 296, String(n), {
        fontFamily: 'Helvetica, Arial, sans-serif', fontSize: '15px', fontStyle: 'bold', color: '#3a3f47'
      }).setOrigin(0.5).setAlpha(0.8));
    // Cartel del departamento sobre la puerta 101 (igual que en el recreo)
    this.add.rectangle(288, 316, 64, 30, 0xe9e4d6).setStrokeStyle(2, 0x6b7280);
    this.add.text(288, 316, 'Dpto.\nFilosofía', { fontFamily: 'Helvetica, Arial, sans-serif', fontSize: '10px', color: '#3a3f47', align: 'center' }).setOrigin(0.5);
    // Luz de media tarde
    this.add.rectangle(0, 0, 2560, 1440, 0xffb066, 0.08).setOrigin(0).setDepth(1500).setBlendMode(Phaser.BlendModes.MULTIPLY);

    this.anadirPunto(544, 540, 90, 'abrir la taquilla 214', () => this.abrirTaquilla());
    this.anadirPunto(1290, 1400, 100, 'salir del instituto', () => this.salir());
    this.ponerTablon('tablon2', 0xe9f0fb, () => {
      const r = this.registry;
      const lineas = [
        'Encima de todo el tablón, una hoja recién grapada con el sello de Jefatura:',
        '«Mañana, a primera hora: sesión de presentación de ATLAS en 2.º B. Asistencia obligatoria».',
        'Alex: Mañana. Por eso Irene tenía tanta prisa con el informe.'
      ];
      if (r.get('pintadaDecidida')) lineas.push('El cartel de ATLAS es otro, nuevo. La pintada de Marín ha desaparecido' + (r.get('respondioPintada') ? ', y tu «Tú» con ella.' : '.'));
      this.decir(lineas, () => r.set('vioSesionAtlas', true));
    });
    this.anadirPunto(190, 540, 110, 'mirar el departamento', () => { Sonido.play('pomo'); this.decir(['La puerta 101 está cerrada con llave.']); });

    if ((r.get('c1_paso') || 0) >= 12) {
      this.crearAlex(1290, 600, 'abajo');
      this.ponerObjetivo(r.get('notaTaquilla2') ? 'Vete a casa.' : 'Recoge tus cosas de la taquilla 214.');
    } else this.llegar();
    this.dibujarAyuda();
  }

  llegar() {
    const r = this.registry;
    r.set('c1_paso', 12);
    this.crearAlex(1290, 600, 'abajo');
    const lineas = [
      'Las clases terminan. Marín no vuelve a aparecer en todo el día.',
      'Carla sale la primera, sin mirar a nadie.'
    ];
    if (r.get('fichaDelatora')) {
      lineas.push(
        'Por megafonía: «Alumnado de nueva incorporación de 2.º B: pasen mañana a primera hora por Jefatura de Estudios».',
        'Alex: NEXUS Academy. En la ficha. Lo han visto.'
      );
    }
    this.decir(lineas, () => this.ponerObjetivo('Recoge tus cosas de la taquilla 214.'));
  }

  abrirTaquilla() {
    const r = this.registry;
    this.abrirMueble('taquilla214');
    if (r.get('notaTaquilla2')) { this.decir(['La taquilla 214, vacía.']); return; }
    r.set('notaTaquilla2', true);
    const cosas = Estado.lista(r, 'taquilla');
    cosas.forEach(id => { Estado.quitarDeLista(r, 'taquilla', id); Estado.anadirALista(r, 'objetos', id); });
    this.decir([
      'Alex abre la taquilla' + (cosas.length ? ' y recoge las cosas de NEXUS.' : '.'),
      'Encima de todo hay otra hoja doblada que esta mañana no estaba.',
      'La misma letra a lápiz: «El que ha visto el sol ya no mira igual las sombras. Cuidado con lo que cuentas».',
      'Alex: Lo que cuento... ¿a Irene?'
    ], () => { this.darObjeto('nota_taquilla2'); this.ponerObjetivo('Vete a casa.'); });
  }

  salir() {
    if (!this.registry.get('notaTaquilla2')) { this.decir(['Alex: Mis cosas siguen en la taquilla.']); return; }
    this.irA('rotulo', { titulo: 'Esa noche', subtitulo: '', siguiente: 'informe' });
  }
}


// ---------- En casa, de noche: el informe ----------
class InformeScene extends PisoScene {
  constructor() { super('informe'); }

  create(datos) {
    this.montarPiso();
    NocheScene.prototype.oscurecer.call(this);   // la misma luz de noche que en el capítulo 0
    const r = this.registry;
    const tras = datos && datos.tras;

    this.anadirPunto(670, 820, 120, 'escribir el informe', () => this.usarPortatil());
    this.anadirPunto(1630, 690, 110, 'mirar la estantería', () =>
      this.decir(['Los apuntes de Platón. Esta mañana eran un idioma raro. Ahora casi se entienden.']));
    this.anadirPunto(790, 1100, 190, 'mirar las cajas', () =>
      this.decir(['Alex: Las fotos de Roma. Me pregunto si en alguna sale Marín.']));
    this.anadirPunto(1950, 960, 120, 'acostarse', () => this.acostarse());
    this.anadirPunto(1765, 680, 110, 'acostarse', () => this.acostarse());
    this.anadirPunto(545, 1000, 110, 'salir', () => this.decir(['Alex: Es tarde. Y todavía tengo deberes. Para NEXUS.']));

    if (tras === 'carro' || tras === 'correo' || tras === 'juegoProfe') this.crearAlex(670, 830, 'arriba');
    else this.crearAlex(620, 960, 'derecha');
    this.dibujarAyuda();

    if (tras === 'carro') this.trasElCarro();
    else if (tras === 'correo') this.trasElCorreo();
    else if (tras === 'juegoProfe') JuegosProfe.alVolver(this, datos, () => this.ponerObjetivo(r.get('c1_paso') >= 15 ? 'Vete a dormir.' : 'Escribe el informe para Irene en el portátil.'));
    else if ((r.get('c1_paso') || 0) < 13) this.llegarACasa();
    else this.ponerObjetivo(r.get('c1_paso') >= 15 ? 'Vete a dormir.' : 'Escribe el informe para Irene en el portátil.');
  }

  llegarACasa() {
    const r = this.registry;
    r.set('c1_paso', 13);
    this.decir([
      'En casa. Las cajas siguen sin abrir. El flexo, encendido.',
      'Bzzz. El móvil de empresa. Un mensaje de Irene: «Informe. Hoy».',
      'Bzzz. Otro. Tomás: «¿La tienes?».'
    ], () => this.contestarTomas());
  }

  contestarTomas() {
    const r = this.registry;
    const llevada = r.get('b03') === 'llevada';
    const opciones = llevada ? [
      { texto: 'Sí. Te la doy mañana.', accion: () => { this.cambiarRelacion('Tomas', 1); r.set('tomasRespuesta', 'verdad');
        this.decir(['Tomás: Gracias. De verdad.', 'Tomás: Y no se la enseñes a Irene.'], () => this.objetivoInforme()); } },
      { texto: 'No la encontré.', accion: () => { r.set('tomasRespuesta', 'mentira');
        this.decir(['Tomás: Ya. Vale.', 'Alex mira la carpeta B-03 dentro de su mochila.'], () => this.objetivoInforme()); } }
    ] : [
      { texto: 'La dejé en su sitio.', accion: () => { this.cambiarRelacion('Tomas', -1); r.set('tomasRespuesta', 'verdad');
        this.decir(['Tomás: ...', 'Tomás: Tú sabrás. Él también te tiene una carpeta a ti, ¿sabes?'], () => this.objetivoInforme()); } },
      { texto: 'No la encontré.', accion: () => { r.set('tomasRespuesta', 'mentira');
        this.decir(['Tomás: ¿Seguro? Estaba donde te dije.'], () => this.objetivoInforme()); } }
    ];
    this.elegir('¿Qué le contestas a Tomás?', opciones);
  }

  objetivoInforme() { this.ponerObjetivo('Escribe el informe para Irene en el portátil.'); }

  usarPortatil() {
    const paso = this.registry.get('c1_paso') || 0;
    JuegosProfe.portatil(this, paso >= 15 ? null : { texto: 'Escribir el informe para Irene', accion: () => this.usarPortatilNormal() });
  }

  usarPortatilNormal() {
    const r = this.registry;
    const paso = r.get('c1_paso') || 0;
    if (paso >= 15) { this.decir(['El informe ya está enviado. No hay vuelta atrás.']); return; }
    if (paso < 14) {
      this.decir([
        'Alex abre el portátil. El cursor parpadea en un correo en blanco.',
        'Alex: Antes de escribir nada, tengo que aclararme. Tengo la cabeza llena de cosas que tiran cada una hacia un lado.',
        'Alex se acuerda del póster del departamento: un auriga y dos caballos.'
      ], () => this.irA('carro', { clave: 'carro', atributo: 'teoria', minimo: 1, volverA: 'informe' }));
      return;
    }
    this.irA('correo', { volverA: 'informe' });
  }

  trasElCarro() {
    const r = this.registry;
    r.set('c1_paso', Math.max(14, r.get('c1_paso') || 0));
    this.decir([
      'Alex: El auriga tiene que guiar a los dos caballos. Si no, el carro se estrella.',
      'Alex: Vale. Ahora sí. El informe.'
    ], () => { this.desbloquearNotas(['alma_tripartita', 'justicia_platon']); this.irA('correo', { volverA: 'informe' }); });
  }

  trasElCorreo() {
    const r = this.registry;
    r.set('c1_paso', 15);
    const d = r.get('informe') || {};
    const valores = Object.values(d);
    const contados = valores.filter(v => v === 'contar').length;
    const mentiras = valores.filter(v => v === 'mentir').length;
    const callados = valores.filter(v => v === 'callar').length;

    // Consecuencias
    this.cambiarRelacion('Irene', contados > callados ? 1 : (callados > contados && !mentiras && !r.get('pactoSilencio') ? -1 : 0));
    r.set('lealtadMarin', (r.get('lealtadMarin') || 0) + callados + mentiras - contados);
    r.set('mentirasIrene', (r.get('mentirasIrene') || 0) + mentiras);
    if (d.b03 === 'contar') this.cambiarRelacion('Tomas', -2);

    let respuesta;
    if (contados >= 2) respuesta = 'Irene: Buen trabajo. Mañana, sigue. Y no te encariñes con nadie.';
    else if (mentiras >= 2) respuesta = 'Irene: Bien. Mañana, sigue.';
    else respuesta = 'Irene: ¿Esto es todo? Te pago por mirar, Alex. Mañana quiero más.';

    this.decir([
      'Enviado.',
      'Un minuto después, Bzzz. ' + respuesta,
      mentiras ? 'Alex: Se lo ha creído.' : (contados ? 'Alex: Ya está. Ya se lo he contado.' : 'Alex: Por lo menos no he mentido.'),
      'Alex piensa en una historia de los apuntes: el anillo de Giges, que hacía invisible a quien lo llevaba.',
      'Alex: Platón se pregunta si alguien seguiría siendo justo si nadie pudiera verle. Yo soy invisible: nadie sabe quién soy.',
      'Alex: ¿Habría escrito lo mismo si alguien me estuviera mirando?'
    ], () => { this.desbloquearNotas(['giges']); this.ponerObjetivo('Vete a dormir.'); });
  }

  acostarse() {
    if ((this.registry.get('c1_paso') || 0) < 15) {
      this.decir(['Alex: Primero, el informe. Irene no espera.']);
      return;
    }
    this.decir(['Alex apaga la luz. Esta vez se duerme enseguida.'], () =>
      this.irA('suenoCueva', { despues: { escena: 'rotulo', datos: { titulo: 'Fin del capítulo 1', subtitulo: '', despues: { escena: 'rotulo', datos: { titulo: 'Capítulo 2', subtitulo: 'Descartes · El genio maligno', despues: { escena: 'mananaC2' } } } } } }));
  }
}


// ---------- El carro alado: las tres partes del alma ----------
const PENSAMIENTOS_CARRO = [
  { t: '«Con lo que paga NEXUS podría mudarme a un piso mejor.»', parte: 0 },
  { t: '«No pienso dejar que Irene me utilice como utilizó a Tomás.»', parte: 1 },
  { t: '«Antes de decidir nada, tengo que entender qué está pasando.»', parte: 2 },
  { t: '«Me apetece mandarlo todo a paseo y dormir doce horas.»', parte: 0 },
  { t: '«Si Marín tiene razón sobre ATLAS, alguien tiene que plantarse.»', parte: 1 },
  { t: '«¿Qué es lo justo aquí: cumplir con NEXUS o proteger a Marín?»', parte: 2 }
];
const PARTES_ALMA = [
  { nombre: 'El caballo negro', alma: 'Alma concupiscible: los deseos', virtud: 'Templanza', clase: 'Productores' },
  { nombre: 'El caballo blanco', alma: 'Alma irascible: el ánimo, el coraje', virtud: 'Fortaleza (valor)', clase: 'Guardianes' },
  { nombre: 'El auriga', alma: 'Alma racional: la razón', virtud: 'Prudencia (sabiduría)', clase: 'Gobernantes' }
];

class CarroScene extends Phaser.Scene {
  constructor() { super('carro'); }

  init(datos) { this.datos = datos; this.saliendo = false; }

  preload() { this.load.image('departamento', 'assets/departamento.png'); }

  create() {
    this.sans = 'Helvetica, Arial, sans-serif';
    this.i = 0;
    this.errores = 0;
    this.seleccion = 2;
    this.fin = false;
    this.add.rectangle(0, 0, 1280, 720, 0x161b26).setOrigin(0);

    // El póster del departamento, recortado del fondo
    const p = this.add.image(640, 150, 'departamento').setCrop(1100, 235, 360, 230);
    p.setOrigin(0, 0).setPosition(640 - 1100 * 1.15 - 180 * 1.15, 40 - 235 * 1.15).setScale(1.15);
    this.add.text(640, 320, 'Ordena tus pensamientos: ¿quién tira de cada uno?', {
      fontFamily: this.sans, fontSize: '22px', color: '#e5e7eb'
    }).setOrigin(0.5);
    this.pensamiento = this.add.text(640, 380, '', {
      fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: '26px', color: '#fbe7a1', align: 'center', wordWrap: { width: 1000 }
    }).setOrigin(0.5);

    this.botones = PARTES_ALMA.map((parte, k) => {
      const x = 240 + k * 400, y = 470;
      const g = this.add.graphics();
      const t1 = this.add.text(x, y + 26, parte.nombre, { fontFamily: this.sans, fontSize: '22px', fontStyle: 'bold', color: '#f3f4f6' }).setOrigin(0.5);
      const t2 = this.add.text(x, y + 58, parte.alma, { fontFamily: this.sans, fontSize: '16px', color: '#9ca3af', align: 'center', wordWrap: { width: 330 } }).setOrigin(0.5, 0);
      const z = this.add.zone(x - 170, y, 340, 110).setOrigin(0).setInteractive({ useHandCursor: true });
      z.on('pointerover', () => { if (!this.fin) { this.seleccion = k; this.pintar(); } });
      z.on('pointerdown', () => { this.seleccion = k; this.elegir(); });
      return { g, x, y, t1, t2 };
    });
    this.comentario = this.add.text(640, 640, '', { fontFamily: this.sans, fontSize: '19px', color: '#e8c48a', align: 'center', wordWrap: { width: 1100 } }).setOrigin(0.5);

    this.teclas = this.input.keyboard.createCursorKeys();
    this.teclaE = this.input.keyboard.addKey('E');
    this.teclaIntro = this.input.keyboard.addKey('ENTER');
    this.cameras.main.fadeIn(400);
    this.mostrar();
  }

  mostrar() {
    this.pensamiento.setText(PENSAMIENTOS_CARRO[this.i].t + '\n');
    this.pintar();
  }

  pintar() {
    this.botones.forEach((b, k) => {
      b.g.clear();
      b.g.fillStyle(0x1f2937).fillRoundedRect(b.x - 170, b.y, 340, 110, 10);
      b.g.lineStyle(k === this.seleccion ? 3 : 1, k === this.seleccion ? 0xfbbf24 : 0x4b5563).strokeRoundedRect(b.x - 170, b.y, 340, 110, 10);
    });
  }

  elegir() {
    if (this.fin) { this.salir(); return; }
    const p = PENSAMIENTOS_CARRO[this.i];
    if (this.seleccion !== p.parte) {
      this.errores++; Sonido.play('fallo');
      this.comentario.setText(p.parte === 0 ? 'Eso es un deseo: placer, dinero, comodidad. Tira el caballo negro.'
        : p.parte === 1 ? 'Eso es orgullo, indignación, coraje. Tira el caballo blanco.'
        : 'Eso es pensar antes de actuar. Es el auriga.');
      return;
    }
    this.comentario.setText('');
    Sonido.play('acierto');
    this.i++;
    if (this.i < PENSAMIENTOS_CARRO.length) { this.mostrar(); return; }
    this.resumen();
  }

  // Al final: las virtudes, la justicia y el Estado
  resumen() {
    this.fin = true;
    this.pensamiento.setText('Cada parte del alma tiene su virtud. La justicia es que cada una haga lo suyo, con el auriga al mando.\nEn el Estado ideal pasa lo mismo: cada clase hace su función y gobiernan los sabios.');
    this.pensamiento.setFontSize(20).setY(390);
    this.botones.forEach((b, k) => {
      const parte = PARTES_ALMA[k];
      b.t2.setText(parte.alma + '\nVirtud: ' + parte.virtud + '\nEn el Estado: ' + parte.clase).setColor('#d9f2c4');
      b.g.clear();
      b.g.fillStyle(0x1f2937).fillRoundedRect(b.x - 170, b.y, 340, 150, 10);
      b.g.lineStyle(1, 0x6b7280).strokeRoundedRect(b.x - 170, b.y, 340, 150, 10);
    });
    this.comentario.setText('Pulsa E para volver al portátil.').setY(668);
  }

  salir() {
    if (this.saliendo) return;
    this.saliendo = true;
    this.cameras.main.fadeOut(400);
    this.cameras.main.once('camerafadeoutcomplete', () => terminarPuzzle(this, Math.max(1, 4 - Math.floor(this.errores / 2)), true));
  }

  update() {
    const J = Phaser.Input.Keyboard.JustDown;
    if (!this.fin) {
      if (J(this.teclas.left)) { this.seleccion = (this.seleccion + 2) % 3; this.pintar(); }
      if (J(this.teclas.right)) { this.seleccion = (this.seleccion + 1) % 3; this.pintar(); }
    }
    if (J(this.teclaE) || J(this.teclaIntro)) this.elegir();
  }
}


// ---------- El correo para Irene (Windows 95) ----------
// Cada hallazgo se puede contar, callar o mentir. El texto del correo se va escribiendo solo.
function hallazgosInforme(r) {
  const h = [{ id: 'nombre', tema: 'Marín sabe tu nombre de verdad',
    contar: 'Marín sabe mi nombre de verdad. Lo escribió en la pizarra antes de que yo llegara.',
    mentir: 'Marín no sospecha nada. Para él soy un repetidor más.' }];
  if (r.get('azotea_atlas') || r.get('leyoAtlasMarin')) h.push({ id: 'atlas', tema: 'Lo que Marín sabe de ATLAS',
    contar: 'Marín conoce ATLAS. Sabe que la prueba piloto es en 2.º B, y está en contra.',
    mentir: 'Marín no ha dicho nada que tenga que ver con NEXUS.' });
  if (r.get('b03Decidida')) h.push({ id: 'b03', tema: 'Tomás y la carpeta B-03',
    contar: 'Tomás me pidió que sacara su ficha (B-03) del departamento de Marín.',
    mentir: 'En el departamento de Filosofía no hay nada que destacar.' });
  if (r.get('fotoPintada')) h.push({ id: 'pintada', tema: 'La pintada en el cartel de ATLAS',
    contar: 'Alguien ha escrito «Y entonces, ¿quién piensa?» en el cartel de ATLAS. Creo que fue Marín. Tengo foto.',
    mentir: 'El cartel de ATLAS sigue en el tablón, sin incidentes.' });
  if (r.get('vioCarlaDepartamento')) h.push({ id: 'carla', tema: 'Carla y el sobre para Marín',
    contar: 'Una alumna, Carla Méndez, le deja sobres a Marín. Puede que trabaje con él.',
    mentir: 'Los alumnos no saben nada de esto.' });
  return h;
}

class CorreoScene extends Phaser.Scene {
  constructor() { super('correo'); }

  init(datos) { this.datos = datos; this.saliendo = false; }

  create() {
    this.hallazgos = hallazgosInforme(this.registry);
    this.i = 0;
    this.decisiones = {};
    this.parrafos = ['Irene:', ''];
    escritorio95(this, 'Correo NEXUS · Nuevo mensaje', '22:14');
    const v = ventana95(this, 90, 20, 1100, 645, 'Correo NEXUS · Nuevo mensaje');
    this.v = v;
    const g = this.add.graphics();
    texto95(this, v.x + 10, v.y + 12, 'Para:', { fontSize: '19px', color: '#404040' });
    texto95(this, v.x + 100, v.y + 12, 'Irene Solar', { fontSize: '19px' });
    texto95(this, v.x + 10, v.y + 44, 'Asunto:', { fontSize: '19px', color: '#404040' });
    texto95(this, v.x + 100, v.y + 44, 'Informe · Día 1', { fontSize: '19px', fontStyle: 'bold' });
    campo95(g, v.x + 6, v.y + 80, v.w - 12, 300);
    this.cuerpo = texto95(this, v.x + 22, v.y + 94, '', { fontSize: '19px', wordWrap: { width: v.w - 50 }, lineSpacing: 5 });

    this.pregunta = texto95(this, v.x + 10, v.y + 400, '', { fontSize: '21px', fontStyle: 'bold', wordWrap: { width: v.w - 20 } });
    this.ayuda = texto95(this, v.x + 10, v.y + 436, '', { fontSize: '17px', color: '#404040', wordWrap: { width: v.w - 20 } });
    const by = v.y + v.h - 60;
    this.botones = [
      new Boton95(this, v.x + 10, by, 200, 46, 'Contarlo', () => this.decidir('contar'), '20px'),
      new Boton95(this, v.x + 222, by, 200, 46, 'Callarlo', () => this.decidir('callar'), '20px'),
      new Boton95(this, v.x + 434, by, 200, 46, 'Mentir', () => this.decidir('mentir'), '20px')
    ];
    this.enviar = new Boton95(this, v.x + v.w - 190, by, 180, 46, 'Enviar', () => this.mandar(), '20px').setActivo(false);
    this.teclas = this.input.keyboard.createCursorKeys();
    this.cameras.main.fadeIn(300);
    this.mostrar();
  }

  mostrar() {
    this.cuerpo.setText(this.parrafos.join('\n') + (this.i < this.hallazgos.length ? '_' : ''));
    if (this.i >= this.hallazgos.length) {
      this.pregunta.setText('El informe está listo.');
      this.ayuda.setText('Nadie te ve escribir esto. Pulsa «Enviar» cuando quieras.');
      this.botones.forEach(b => b.setActivo(false));
      this.enviar.setActivo(true);
      return;
    }
    const h = this.hallazgos[this.i];
    this.pregunta.setText('(' + (this.i + 1) + '/' + this.hallazgos.length + ')  ' + h.tema + '. ¿Qué haces?');
    this.ayuda.setText('Contarlo: Irene lo sabrá.   Callarlo: no lo menciono.   Mentir: escribo otra cosa.');
  }

  decidir(tipo) {
    Sonido.play('teclado');
    const h = this.hallazgos[this.i];
    this.decisiones[h.id] = tipo;
    if (tipo === 'contar') this.parrafos.push(h.contar);
    if (tipo === 'mentir') this.parrafos.push(h.mentir);
    this.i++;
    if (this.i >= this.hallazgos.length) this.parrafos.push('', 'Mañana, más.', 'Alex');
    this.mostrar();
  }

  mandar() {
    if (this.saliendo) return;
    this.saliendo = true;
    this.registry.set('informe', this.decisiones);
    this.cameras.main.fadeOut(400);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start(this.datos.volverA, { tras: 'correo' }));
  }
}
