// Pantallas de puzzle con aspecto de escritorio retro de los 90
// Contiene: piezas de interfaz retro, PruebaScene (test), EmparejarScene y ErroresScene

// ---------- Piezas de interfaz retro ----------
const R95 = {
  gris: 0xc0c0c0,
  grisClaro: 0xdfdfdf,
  grisOscuro: 0x808080,
  blanco: 0xffffff,
  negro: 0x000000,
  azul: 0x000080,
  azulClaro: 0x1084d0,
  escritorio: 0x008080,
  fuente: '"MS Sans Serif", "Microsoft Sans Serif", Tahoma, Geneva, Verdana, sans-serif'
};

// Relieve de 2 px: hacia fuera (botón, ventana) o hacia dentro (campo, botón pulsado)
function relieve95(g, x, y, w, h, hundido = false) {
  const [a, b, c, d] = hundido
    ? [R95.grisOscuro, R95.negro, R95.blanco, R95.grisClaro]
    : [R95.grisClaro, R95.blanco, R95.negro, R95.grisOscuro];
  g.fillStyle(a).fillRect(x, y, w, 2).fillRect(x, y, 2, h);
  g.fillStyle(b).fillRect(x + 2, y + 2, w - 4, 2).fillRect(x + 2, y + 2, 2, h - 4);
  g.fillStyle(c).fillRect(x, y + h - 2, w, 2).fillRect(x + w - 2, y, 2, h);
  g.fillStyle(d).fillRect(x + 2, y + h - 4, w - 4, 2).fillRect(x + w - 4, y + 2, 2, h - 4);
}

function texto95(escena, x, y, texto, opciones = {}) {
  return escena.add.text(x, y, texto, Object.assign({
    fontFamily: R95.fuente, fontSize: '22px', color: '#000000'
  }, opciones));
}

// Campo blanco hundido (o del color que se indique)
function campo95(g, x, y, w, h, color = R95.blanco) {
  g.fillStyle(color).fillRect(x, y, w, h);
  relieve95(g, x, y, w, h, true);
}

// Fondo de escritorio con barra de tareas
function escritorio95(escena, tituloTarea, hora) {
  escena.add.rectangle(0, 0, 1280, 720, R95.escritorio).setOrigin(0);

  const g = escena.add.graphics();
  g.fillStyle(R95.gris).fillRect(0, 680, 1280, 40);
  g.fillStyle(R95.grisClaro).fillRect(0, 680, 1280, 2);
  g.fillStyle(R95.blanco).fillRect(0, 682, 1280, 2);

  // Botón de inicio (decorativo)
  g.fillStyle(R95.gris).fillRect(6, 686, 110, 30);
  relieve95(g, 6, 686, 110, 30, false);
  texto95(escena, 61, 701, 'Inicio', { fontSize: '18px', fontStyle: 'bold' }).setOrigin(0.5);

  // Tarea abierta (pulsada)
  g.fillStyle(0xd4d4d4).fillRect(124, 686, 320, 30);
  relieve95(g, 124, 686, 320, 30, true);
  const t = tituloTarea.length > 30 ? tituloTarea.slice(0, 29) + '…' : tituloTarea;
  texto95(escena, 136, 701, t, { fontSize: '16px', fontStyle: 'bold' }).setOrigin(0, 0.5);

  // Reloj
  relieve95(g, 1160, 686, 114, 30, true);
  texto95(escena, 1217, 701, hora || '', { fontSize: '17px' }).setOrigin(0.5);
}

// Ventana con barra de título azul. Devuelve el área de contenido
function ventana95(escena, x, y, w, h, titulo) {
  const g = escena.add.graphics();
  g.fillStyle(R95.gris).fillRect(x, y, w, h);
  relieve95(g, x, y, w, h, false);

  g.fillGradientStyle(R95.azul, R95.azulClaro, R95.azul, R95.azulClaro, 1);
  g.fillRect(x + 6, y + 6, w - 12, 34);
  texto95(escena, x + 16, y + 23, titulo, { fontSize: '20px', fontStyle: 'bold', color: '#ffffff' }).setOrigin(0, 0.5);

  // Botones decorativos de la barra de título
  ['_', '□', '×'].forEach((s, i) => {
    const bx = x + w - 108 + i * 32 + (i === 2 ? 4 : 0);
    g.fillStyle(R95.gris).fillRect(bx, y + 11, 28, 24);
    relieve95(g, bx, y + 11, 28, 24, false);
    texto95(escena, bx + 14, y + 22, s, { fontSize: '16px', fontStyle: 'bold' }).setOrigin(0.5);
  });

  return { x: x + 20, y: y + 56, w: w - 40, h: h - 76 };
}

// Botón con relieve que se hunde al pulsarlo
class Boton95 {
  constructor(escena, x, y, w, h, texto, alPulsar, tamano = '22px') {
    Object.assign(this, { escena, x, y, w, h, alPulsar });
    this.anchoMinimo = w;
    this.derecha = x + w;
    this.activo = true;
    this.g = escena.add.graphics();
    this.texto = texto95(escena, x + w / 2, y + h / 2, texto, { fontSize: tamano }).setOrigin(0.5);
    this.zona = escena.add.zone(x, y, w, h).setOrigin(0).setInteractive({ useHandCursor: true });
    this.zona.on('pointerdown', () => { if (this.activo) this.pintar(true); });
    this.zona.on('pointerout', () => this.pintar(false));
    this.zona.on('pointerup', () => {
      if (!this.activo) return;
      Sonido.play('click95');
      this.pintar(false);
      this.alPulsar();
    });
    this.pintar(false);
  }

  pintar(hundido) {
    this.g.clear();
    this.g.fillStyle(R95.gris).fillRect(this.x, this.y, this.w, this.h);
    relieve95(this.g, this.x, this.y, this.w, this.h, hundido);
    this.texto.setPosition(this.x + this.w / 2 + (hundido ? 1 : 0), this.y + this.h / 2 + (hundido ? 1 : 0));
  }

  setActivo(activo) {
    this.activo = activo;
    this.texto.setColor(activo ? '#000000' : '#808080');
    return this;
  }

  // Cambia el texto y ensancha el botón si hace falta (crece hacia la izquierda)
  setTexto(t) {
    this.texto.setText(t);
    this.w = Math.max(this.anchoMinimo, Math.ceil(this.texto.width) + 56);
    this.x = this.derecha - this.w;
    this.zona.setPosition(this.x, this.y).setSize(this.w, this.h);
    if (this.zona.input) this.zona.input.hitArea.setSize(this.w, this.h);
    this.pintar(false);
    return this;
  }

  setVisible(v) {
    this.g.setVisible(v);
    this.texto.setVisible(v);
    this.zona.setVisible(v);
    if (v) this.zona.setInteractive(); else this.zona.disableInteractive();
    return this;
  }
}

// Guarda el resultado de un puzzle, suma nota al atributo y vuelve a la escena de origen.
// Cada acierto nuevo vale 0,5 puntos del atributo (repetir un puzzle solo suma si se mejora).
function terminarPuzzle(escena, aciertos, superada) {
  const d = escena.datos;
  Sonido.play(superada ? 'superado' : 'fallo');
  const r = escena.registry;
  r.set(d.clave + 'Hecha', true);
  r.set(d.clave + 'Aciertos', aciertos);
  r.set(d.clave + 'Superada', superada);

  if (d.atributo) {
    const mejor = r.get('mejor_' + d.clave) || 0;
    if (aciertos > mejor) {
      r.set('mejor_' + d.clave, aciertos);
      Estado.sumarNota(r, d.atributo, (aciertos - mejor) * 0.5);
    }
  }
  escena.scene.start(d.volverA, { tras: d.clave });
}


// ---------- Test de opción múltiple ----------
// Datos: titulo, preguntas, minimo, textoAprobado, textoSuspenso, textoSalir, clave, volverA, hora
class PruebaScene extends Phaser.Scene {
  constructor() { super('prueba'); }

  init(datos) { this.datos = datos; }

  create() {
    const d = this.datos;
    this.preguntas = d.preguntas;
    this.indice = 0;
    this.aciertos = 0;
    this.seleccion = null;
    this.bloqueado = false;
    this.terminada = false;

    escritorio95(this, d.titulo, d.hora);
    const v = ventana95(this, 120, 30, 1040, 630, d.titulo);
    this.v = v;

    this.textoPregunta = texto95(this, v.x, v.y + 4, '', { fontSize: '26px', wordWrap: { width: v.w } });

    // Marco del grupo de respuestas
    const g = this.add.graphics();
    const gy = v.y + 118;
    g.lineStyle(2, R95.grisOscuro).strokeRect(v.x, gy, v.w, 290);
    g.lineStyle(2, R95.blanco).strokeRect(v.x + 2, gy + 2, v.w, 290);
    const leyenda = texto95(this, v.x + 14, gy - 12, ' Respuesta ', { fontSize: '18px', backgroundColor: '#c0c0c0' });
    this.marcoRespuestas = [g, leyenda];

    // Opciones con botón de radio
    this.opciones = [];
    for (let i = 0; i < 4; i++) {
      const y = gy + 30 + i * 64;
      const radio = this.add.graphics();
      const etiqueta = texto95(this, v.x + 76, y + 16, '', { fontSize: '24px' }).setOrigin(0, 0.5);
      const zona = this.add.zone(v.x + 20, y - 4, v.w - 40, 46).setOrigin(0).setInteractive({ useHandCursor: true });
      zona.on('pointerdown', () => this.elegir(i));
      this.opciones.push({ radio, etiqueta, zona, cx: v.x + 46, cy: y + 16 });
    }

    this.textoFeedback = texto95(this, v.x, v.y + 440, '', { fontSize: '24px', wordWrap: { width: v.w } });
    this.textoProgreso = texto95(this, v.x, v.y + v.h - 26, '', { fontSize: '18px', color: '#404040' }).setOrigin(0, 0.5);

    this.boton = new Boton95(this, v.x + v.w - 220, v.y + v.h - 50, 220, 46, 'Aceptar', () => this.aceptar());

    // Teclado: flechas para elegir, E o Intro para aceptar
    this.teclas = this.input.keyboard.createCursorKeys();
    this.teclaE = this.input.keyboard.addKey('E');
    this.teclaIntro = this.input.keyboard.addKey('ENTER');

    this.cameras.main.fadeIn(250);
    this.mostrarPregunta();
  }

  pintarRadios() {
    this.opciones.forEach((op, i) => {
      op.radio.clear();
      if (!op.etiqueta.visible) return;
      op.radio.fillStyle(R95.blanco).fillCircle(op.cx, op.cy, 12);
      op.radio.lineStyle(2, R95.grisOscuro).strokeCircle(op.cx, op.cy, 12);
      if (this.seleccion === i) op.radio.fillStyle(R95.negro).fillCircle(op.cx, op.cy, 5);
    });
  }

  mostrarPregunta() {
    const p = this.preguntas[this.indice];
    this.seleccion = null;
    this.textoFeedback.setText('');
    this.textoPregunta.setText(p.q);
    this.textoProgreso.setText(`Pregunta ${this.indice + 1} de ${this.preguntas.length}`);
    this.opciones.forEach((op, i) => op.etiqueta.setText(p.o[i]).setVisible(true).setColor('#000000'));
    this.boton.setTexto('Aceptar').setActivo(false);
    this.pintarRadios();
  }

  elegir(i) {
    if (this.bloqueado || this.terminada) return;
    this.seleccion = i;
    this.boton.setActivo(true);
    this.pintarRadios();
  }

  aceptar() {
    if (this.terminada) { terminarPuzzle(this, this.aciertos, this.aciertos >= this.datos.minimo); return; }
    if (this.bloqueado || this.seleccion === null) return;

    this.bloqueado = true;
    this.boton.setActivo(false);
    const p = this.preguntas[this.indice];
    const correcta = p.a === this.seleccion;
    if (correcta) this.aciertos++;
    Sonido.play(correcta ? 'acierto' : 'fallo');

    this.opciones[p.a].etiqueta.setColor('#006400');
    if (!correcta) this.opciones[this.seleccion].etiqueta.setColor('#a00000');
    this.textoFeedback.setColor(correcta ? '#006400' : '#a00000')
      .setText(correcta ? '✔  Correcto.' : '✖  Incorrecto. La respuesta era: ' + p.o[p.a] + '.');

    this.time.delayedCall(1400, () => {
      this.bloqueado = false;
      this.indice++;
      if (this.indice < this.preguntas.length) this.mostrarPregunta();
      else this.mostrarResultado();
    });
  }

  mostrarResultado() {
    const d = this.datos;
    const aprobado = this.aciertos >= d.minimo;
    this.opciones.forEach(op => { op.etiqueta.setVisible(false); op.zona.disableInteractive(); });
    this.pintarRadios();
    this.marcoRespuestas.forEach(o => o.setVisible(false));
    this.textoPregunta.setText('Resultado');
    this.textoProgreso.setText('');
    this.textoFeedback.setColor('#000000').setText(
      `${this.aciertos} de ${this.preguntas.length} respuestas correctas.\n\n` +
      (aprobado ? (d.textoAprobado || 'Superada.') : (d.textoSuspenso || 'No superada.'))
    );
    this.textoFeedback.setY(this.v.y + 90);
    this.boton.setTexto(d.textoSalir || 'Continuar').setActivo(true);
    this.terminada = true;
  }

  update() {
    if (Phaser.Input.Keyboard.JustDown(this.teclaE) || Phaser.Input.Keyboard.JustDown(this.teclaIntro)) {
      if (this.boton.activo) this.aceptar();
      return;
    }
    if (this.bloqueado || this.terminada) return;
    const n = this.preguntas[this.indice].o.length;
    if (Phaser.Input.Keyboard.JustDown(this.teclas.down)) this.elegir(this.seleccion === null ? 0 : (this.seleccion + 1) % n);
    if (Phaser.Input.Keyboard.JustDown(this.teclas.up)) this.elegir(this.seleccion === null ? n - 1 : (this.seleccion + n - 1) % n);
  }
}


// ---------- Emparejar fragmentos con autores ----------
// Datos: titulo, instrucciones, pares [{ texto, autor }], minimo, clave, volverA, hora
class EmparejarScene extends Phaser.Scene {
  constructor() { super('emparejar'); }

  init(datos) { this.datos = datos; }

  create() {
    const d = this.datos;
    this.pares = d.pares;
    this.asignados = this.pares.map(() => null);
    this.seleccionado = 0;
    this.comprobado = false;

    escritorio95(this, d.titulo, d.hora);
    const v = ventana95(this, 80, 30, 1120, 630, d.titulo);

    texto95(this, v.x, v.y, d.instrucciones, { fontSize: '20px', wordWrap: { width: v.w } });

    // Fragmentos (izquierda)
    this.filas = this.pares.map((p, i) => {
      const y = v.y + 44 + i * 112;
      const g = this.add.graphics();
      const texto = texto95(this, v.x + 16, y + 12, '«' + p.texto + '»', { fontSize: '21px', wordWrap: { width: 620 } });
      const asignado = texto95(this, v.x + 16, y + 66, '', { fontSize: '19px', color: '#000080' });
      this.add.zone(v.x, y, 660, 96).setOrigin(0).setInteractive({ useHandCursor: true })
        .on('pointerdown', () => this.elegirFragmento(i));
      return { g, texto, asignado, x: v.x, y };
    });

    // Autores (derecha), mezclados
    texto95(this, v.x + 720, v.y + 44, 'Autores', { fontSize: '19px', color: '#404040' });
    Phaser.Utils.Array.Shuffle(this.pares.map(p => p.autor)).forEach((autor, i) => {
      new Boton95(this, v.x + 720, v.y + 80 + i * 100, 340, 56, autor, () => this.elegirAutor(autor), '22px');
    });

    this.textoEstado = texto95(this, v.x, v.y + v.h - 26, 'Elige un fragmento y después su autor.', { fontSize: '18px', color: '#404040' })
      .setOrigin(0, 0.5);
    this.boton = new Boton95(this, v.x + v.w - 220, v.y + v.h - 50, 220, 46, 'Comprobar', () => this.pulsarBoton()).setActivo(false);

    this.teclaE = this.input.keyboard.addKey('E');
    this.teclaIntro = this.input.keyboard.addKey('ENTER');
    this.cameras.main.fadeIn(250);
    this.pintarFilas();
  }

  pintarFilas(resultados = null) {
    this.filas.forEach((f, i) => {
      let fondo = R95.blanco, color = '#000000', colorAsignado = '#000080';
      if (resultados) {
        fondo = resultados[i] ? 0xc8ecc8 : 0xf2cccc;
        colorAsignado = resultados[i] ? '#006400' : '#a00000';
      } else if (i === this.seleccionado) {
        fondo = R95.azul; color = '#ffffff'; colorAsignado = '#ffffff';
      }
      f.g.clear();
      campo95(f.g, f.x, f.y, 660, 96, fondo);
      f.texto.setColor(color);
      f.asignado.setColor(colorAsignado);
    });
  }

  elegirFragmento(i) {
    if (this.comprobado) return;
    this.seleccionado = i;
    this.pintarFilas();
  }

  elegirAutor(autor) {
    if (this.comprobado || this.seleccionado === null) return;
    this.asignados[this.seleccionado] = autor;
    this.filas[this.seleccionado].asignado.setText('→ ' + autor);

    const siguiente = this.asignados.indexOf(null);
    this.seleccionado = siguiente >= 0 ? siguiente : null;
    if (siguiente < 0) {
      this.boton.setActivo(true);
      this.textoEstado.setText('Pulsa Comprobar, o cambia algún autor.');
    }
    this.pintarFilas();
  }

  pulsarBoton() {
    if (this.comprobado) {
      terminarPuzzle(this, this.aciertos, this.aciertos >= this.datos.minimo);
      return;
    }
    if (this.asignados.indexOf(null) >= 0) return;
    this.comprobado = true;
    const resultados = this.pares.map((p, i) => this.asignados[i] === p.autor);
    this.aciertos = resultados.filter(Boolean).length;
    this.pintarFilas(resultados);
    this.textoEstado.setText(`${this.aciertos} de ${this.pares.length} correctas.`);
    this.boton.setTexto('Continuar');
  }

  update() {
    if ((Phaser.Input.Keyboard.JustDown(this.teclaE) || Phaser.Input.Keyboard.JustDown(this.teclaIntro)) && this.boton.activo) {
      this.pulsarBoton();
    }
  }
}


// ---------- Buscar errores en un documento ----------
// Datos: titulo, instrucciones, campos [{ etiqueta, valor, error, id }], clave, volverA, hora
class ErroresScene extends Phaser.Scene {
  constructor() { super('errores'); }

  init(datos) { this.datos = datos; }

  create() {
    const d = this.datos;
    this.campos = d.campos;
    this.marcados = this.campos.map(() => false);
    this.comprobado = false;

    escritorio95(this, d.titulo, d.hora);
    const v = ventana95(this, 120, 30, 1040, 630, d.titulo);

    // Barra de menú decorativa
    texto95(this, v.x, v.y - 6, 'Archivo    Edición    Ver    Insertar    Formato    Ayuda', { fontSize: '18px' });
    texto95(this, v.x, v.y + 26, d.instrucciones, { fontSize: '20px', wordWrap: { width: v.w } });

    // Hoja blanca
    const alto = this.campos.length > 8 ? 44 : 50;
    const arriba = v.y + 66;
    const hoja = this.add.graphics();
    campo95(hoja, v.x, arriba, v.w, this.campos.length * alto + 20);

    this.filas = this.campos.map((c, i) => {
      const y = arriba + 10 + i * alto;
      const g = this.add.graphics();
      texto95(this, v.x + 24, y + alto / 2, c.etiqueta, { fontSize: '19px', color: '#606060' }).setOrigin(0, 0.5);
      const valor = texto95(this, v.x + 330, y + alto / 2, c.valor, { fontSize: '23px' }).setOrigin(0, 0.5);
      const marca = texto95(this, v.x + v.w - 24, y + alto / 2, '', { fontSize: '20px', color: '#a00000' }).setOrigin(1, 0.5);
      this.add.zone(v.x + 4, y, v.w - 8, alto).setOrigin(0).setInteractive({ useHandCursor: true })
        .on('pointerdown', () => this.alternar(i));
      return { g, valor, marca, x: v.x + 4, y, w: v.w - 8, h: alto };
    });

    this.textoEstado = texto95(this, v.x, v.y + v.h - 26, 'Haz clic en los datos que estén mal.', { fontSize: '18px', color: '#404040' })
      .setOrigin(0, 0.5);
    this.boton = new Boton95(this, v.x + v.w - 220, v.y + v.h - 50, 220, 46, 'Comprobar', () => this.pulsarBoton());

    this.teclaE = this.input.keyboard.addKey('E');
    this.teclaIntro = this.input.keyboard.addKey('ENTER');
    this.cameras.main.fadeIn(250);
  }

  pintarFila(i, color) {
    const f = this.filas[i];
    f.g.clear();
    if (color !== null) f.g.fillStyle(color).fillRect(f.x, f.y, f.w, f.h);
  }

  alternar(i) {
    if (this.comprobado) return;
    this.marcados[i] = !this.marcados[i];
    this.pintarFila(i, this.marcados[i] ? 0xf2cccc : null);
    this.filas[i].marca.setText(this.marcados[i] ? '✖ mal' : '');
  }

  pulsarBoton() {
    if (this.comprobado) {
      // Guarda qué errores concretos se encontraron
      this.campos.forEach((c, i) => {
        if (c.error && c.id) this.registry.set(this.datos.clave + '_' + c.id, this.marcados[i]);
      });
      terminarPuzzle(this, this.encontrados, this.encontrados === this.total);
      return;
    }

    this.comprobado = true;
    this.encontrados = 0;
    this.total = this.campos.filter(c => c.error).length;

    this.campos.forEach((c, i) => {
      const f = this.filas[i];
      if (c.error && this.marcados[i]) {
        this.encontrados++;
        this.pintarFila(i, 0xc8ecc8);
        f.marca.setText('✔ bien visto').setColor('#006400');
      } else if (c.error) {
        this.pintarFila(i, 0xf6e3b4);
        f.marca.setText('se te pasó').setColor('#8a5a00');
      } else if (this.marcados[i]) {
        this.pintarFila(i, null);
        f.marca.setText('estaba bien').setColor('#606060');
      }
    });

    this.textoEstado.setText(`Has encontrado ${this.encontrados} de ${this.total} errores.`);
    this.boton.setTexto('Continuar');
  }

  update() {
    if (Phaser.Input.Keyboard.JustDown(this.teclaE) || Phaser.Input.Keyboard.JustDown(this.teclaIntro)) {
      this.pulsarBoton();
    }
  }
}


// ---------- Ordenar las piezas de una disertación ----------
// Datos: titulo, instrucciones, huecos ['Tesis', 'Argumento', ...], piezas [{ texto, papel }],
//        minimo, atributo, clave, volverA, hora
class OrdenarScene extends Phaser.Scene {
  constructor() { super('ordenar'); }

  init(datos) { this.datos = datos; }

  create() {
    const d = this.datos;
    this.huecos = d.huecos;
    this.piezas = Phaser.Utils.Array.Shuffle(d.piezas.map((p, i) => Object.assign({ id: i }, p)));
    this.colocadas = this.huecos.map(() => null);   // pieza (id) en cada hueco
    this.comprobado = false;

    escritorio95(this, d.titulo, d.hora);
    const v = ventana95(this, 40, 20, 1200, 650, d.titulo);
    this.v = v;
    texto95(this, v.x, v.y - 4, d.instrucciones, { fontSize: '19px', wordWrap: { width: v.w } });

    const ancho = (v.w - 30) / 2;
    const alto = 66;
    const arriba = v.y + 58;
    texto95(this, v.x, arriba - 26, 'Piezas', { fontSize: '17px', color: '#404040' });
    texto95(this, v.x + ancho + 30, arriba - 26, 'Tu disertación', { fontSize: '17px', color: '#404040' });

    // Piezas sueltas (izquierda)
    this.filasPiezas = this.piezas.map((p, i) => {
      const y = arriba + i * (alto + 6);
      const g = this.add.graphics();
      const t = texto95(this, v.x + 12, y + alto / 2, p.texto, { fontSize: '16px', wordWrap: { width: ancho - 24 } }).setOrigin(0, 0.5);
      this.add.zone(v.x, y, ancho, alto).setOrigin(0).setInteractive({ useHandCursor: true })
        .on('pointerdown', () => this.colocar(i));
      return { g, t, x: v.x, y, w: ancho, h: alto };
    });

    // Huecos de la disertación (derecha)
    this.filasHuecos = this.huecos.map((papel, i) => {
      const x = v.x + ancho + 30;
      const y = arriba + i * (alto + 6);
      const g = this.add.graphics();
      const etiqueta = texto95(this, x + 10, y + 6, (i + 1) + '. ' + papel, { fontSize: '14px', color: '#000080', fontStyle: 'bold' });
      const t = texto95(this, x + 10, y + 24, '', { fontSize: '15px', wordWrap: { width: ancho - 20 } });
      this.add.zone(x, y, ancho, alto).setOrigin(0).setInteractive({ useHandCursor: true })
        .on('pointerdown', () => this.quitar(i));
      return { g, etiqueta, t, x, y, w: ancho, h: alto };
    });

    this.textoEstado = texto95(this, v.x, v.y + v.h - 26, 'Haz clic en una pieza para colocarla en el siguiente hueco. Clic en un hueco para devolverla.',
      { fontSize: '16px', color: '#404040' }).setOrigin(0, 0.5);
    this.boton = new Boton95(this, v.x + v.w - 200, v.y + v.h - 50, 200, 46, 'Comprobar', () => this.pulsarBoton()).setActivo(false);

    this.teclaE = this.input.keyboard.addKey('E');
    this.teclaIntro = this.input.keyboard.addKey('ENTER');
    this.cameras.main.fadeIn(250);
    this.pintar();
  }

  pintar(resultados = null) {
    this.filasPiezas.forEach((f, i) => {
      const usada = this.colocadas.includes(i);
      f.g.clear();
      campo95(f.g, f.x, f.y, f.w, f.h, usada ? 0xd4d4d4 : R95.blanco);
      f.t.setColor(usada ? '#9a9a9a' : '#000000');
    });
    this.filasHuecos.forEach((f, i) => {
      let color = R95.blanco;
      if (resultados) color = resultados[i] ? 0xc8ecc8 : 0xf2cccc;
      f.g.clear();
      campo95(f.g, f.x, f.y, f.w, f.h, color);
      const pieza = this.colocadas[i];
      f.t.setText(pieza === null ? '' : this.piezas[pieza].texto);
    });
  }

  colocar(i) {
    if (this.comprobado || this.colocadas.includes(i)) return;
    const hueco = this.colocadas.indexOf(null);
    if (hueco < 0) return;
    this.colocadas[hueco] = i;
    this.boton.setActivo(this.colocadas.indexOf(null) < 0);
    this.pintar();
  }

  quitar(hueco) {
    if (this.comprobado || this.colocadas[hueco] === null) return;
    this.colocadas[hueco] = null;
    this.boton.setActivo(false);
    this.pintar();
  }

  pulsarBoton() {
    if (this.comprobado) {
      terminarPuzzle(this, this.aciertos, this.aciertos >= this.datos.minimo);
      return;
    }
    if (this.colocadas.indexOf(null) >= 0) return;
    this.comprobado = true;
    const resultados = this.huecos.map((papel, i) => this.piezas[this.colocadas[i]].papel === papel);
    this.aciertos = resultados.filter(Boolean).length;
    this.pintar(resultados);
    this.textoEstado.setText(`${this.aciertos} de ${this.huecos.length} piezas en su sitio.`);
    this.boton.setTexto('Continuar');
  }

  update() {
    if ((Phaser.Input.Keyboard.JustDown(this.teclaE) || Phaser.Input.Keyboard.JustDown(this.teclaIntro)) && this.boton.activo) {
      this.pulsarBoton();
    }
  }
}


// ---------- Visor de documentos (carpeta del USB, nota escaneada, apuntes) ----------
// datos: { titulo, hora, volverA, tras, paginas: [{ tipo: 'carpeta' | 'nota' | 'hoja', ... }] }
const FUENTE_LAPIZ = '"Bradley Hand", "Segoe Print", "Comic Sans MS", cursive';

class VisorScene extends Phaser.Scene {
  constructor() { super('visor'); }

  init(datos) { this.datos = datos; }

  create() {
    const d = this.datos;
    this.pag = 0;
    this.saliendo = false;
    escritorio95(this, d.titulo, d.hora);
    const v = ventana95(this, 110, 14, 1060, 656, d.titulo);
    this.v = v;

    // Zona de documento: fondo gris oscuro hundido
    const g = this.add.graphics();
    campo95(g, v.x, v.y, v.w, v.h - 66, 0x8a8a8a);
    this.capa = this.add.container(0, 0);

    const by = v.y + v.h - 50;
    this.botonAnterior = new Boton95(this, v.x, by, 170, 46, '◄ Anterior', () => this.mover(-1), '19px');
    this.botonSiguiente = new Boton95(this, v.x + 182, by, 170, 46, 'Siguiente ►', () => this.mover(1), '19px');
    this.textoPagina = texto95(this, v.x + 372, by + 23, '', { fontSize: '17px', color: '#404040' }).setOrigin(0, 0.5);
    this.botonCerrar = new Boton95(this, v.x + v.w - 170, by, 170, 46, 'Cerrar', () => this.salir(), '19px');

    this.teclas = this.input.keyboard.createCursorKeys();
    this.teclaE = this.input.keyboard.addKey('E');
    this.teclaIntro = this.input.keyboard.addKey('ENTER');
    this.cameras.main.fadeIn(250);
    this.pintar();
  }

  mover(paso) {
    const n = Phaser.Math.Clamp(this.pag + paso, 0, this.datos.paginas.length - 1);
    if (n === this.pag) return;
    this.pag = n;
    this.pintar();
  }

  salir() {
    if (this.saliendo) return;
    this.saliendo = true;
    this.cameras.main.fadeOut(250);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start(this.datos.volverA, { tras: this.datos.tras }));
  }

  t(x, y, texto, opciones) { const o = texto95(this, x, y, texto, opciones); this.capa.add(o); return o; }

  pintar() {
    this.capa.removeAll(true);
    const total = this.datos.paginas.length;
    const p = this.datos.paginas[this.pag];
    ({ carpeta: () => this.pintarCarpeta(p), nota: () => this.pintarNota(p), hoja: () => this.pintarHoja(p),
       documento: () => this.pintarDocumento(p) })[p.tipo]();
    this.textoPagina.setText(total > 1 ? 'Página ' + (this.pag + 1) + ' de ' + total : '');
    this.botonAnterior.setVisible(total > 1).setActivo(this.pag > 0);
    this.botonSiguiente.setVisible(total > 1).setActivo(this.pag < total - 1);
  }

  // Ventana de explorador con los archivos del USB
  pintarCarpeta(p) {
    const v = this.v;
    const g = this.add.graphics(); this.capa.add(g);
    const x = v.x + 30, y = v.y + 24, w = v.w - 60, h = v.h - 120;
    campo95(g, x, y, w, h, R95.blanco);
    this.t(x + 20, y + 16, p.ruta, { fontSize: '18px', color: '#404040' });
    p.archivos.forEach((nombre, i) => {
      const cx = x + 100 + (i % 5) * 180, cy = y + 110 + Math.floor(i / 5) * 170;
      // Icono de documento con la esquina doblada
      g.fillStyle(R95.blanco).fillRect(cx - 28, cy - 36, 56, 72);
      g.lineStyle(2, R95.negro).strokeRect(cx - 28, cy - 36, 56, 72);
      g.fillStyle(R95.grisClaro).fillTriangle(cx + 12, cy - 36, cx + 28, cy - 20, cx + 12, cy - 20);
      g.lineStyle(2, R95.negro).strokeTriangle(cx + 12, cy - 36, cx + 28, cy - 20, cx + 12, cy - 20);
      g.fillStyle(nombre === p.marcado ? 0xb9566f : 0x9a9a9a);
      for (let k = 0; k < 4; k++) g.fillRect(cx - 18, cy - 10 + k * 10, 36 - (k % 2) * 10, 3);
      this.t(cx, cy + 50, nombre, { fontSize: '16px', align: 'center', wordWrap: { width: 160 } }).setOrigin(0.5, 0);
    });
    this.t(x + 20, y + h - 34, p.pie || (p.archivos.length + ' objeto(s)'), { fontSize: '16px', color: '#404040' });
  }

  // Nota escaneada, a lápiz
  pintarNota(p) {
    const v = this.v;
    const g = this.add.graphics(); this.capa.add(g);
    const w = 600, h = 360, x = v.x + (v.w - w) / 2, y = v.y + 70;
    g.fillStyle(0x000000, 0.25).fillRect(x + 8, y + 8, w, h);
    g.fillStyle(0xf3efe4).fillRect(x, y, w, h);
    g.fillStyle(0xe4dccb).fillRect(x, y + h - 30, w, 30);
    if (p.pie) this.t(v.x + v.w / 2, y - 40, p.pie, { fontSize: '17px', color: '#f0f0f0' }).setOrigin(0.5);
    const nota = this.t(x + w / 2, y + h / 2, p.texto, {
      fontFamily: FUENTE_LAPIZ, fontSize: '40px', color: '#4a4a4a', align: 'center', wordWrap: { width: w - 100 }
    }).setOrigin(0.5).setAngle(-3);
    nota.setAlpha(0.88);
  }

  // Página de apuntes: imita la ficha de clase (títulos en rosa)
  pintarHoja(p) {
    const v = this.v;
    const g = this.add.graphics(); this.capa.add(g);
    const w = 820, x = v.x + (v.w - w) / 2, y = v.y + 16, h = v.h - 98;
    g.fillStyle(0x000000, 0.25).fillRect(x + 6, y + 6, w, h);
    g.fillStyle(0xffffff).fillRect(x, y, w, h);
    g.fillStyle(0xf1d3db).fillRect(x, y, w, 52);
    const sans = { fontFamily: 'Helvetica, Arial, sans-serif' };
    this.t(x + 36, y + 26, p.seccion.toUpperCase(), Object.assign({ fontSize: '17px', fontStyle: 'bold', color: '#b9566f' }, sans)).setOrigin(0, 0.5);
    this.t(x + w - 36, y + 26, 'Herramientas de Filosofía', Object.assign({ fontSize: '15px', color: '#b9566f' }, sans)).setOrigin(1, 0.5);
    const tit = this.t(x + 36, y + 76, p.titulo, Object.assign({ fontSize: '32px', fontStyle: 'bold', color: '#7a2f45' }, sans));
    const cuerpo = this.t(x + 36, tit.y + tit.height + 16, p.texto,
      Object.assign({ fontSize: '22px', color: '#2a2328', lineSpacing: 8, wordWrap: { width: w - 72 } }, sans));
    let yy = cuerpo.y + cuerpo.height + 22;
    if (p.formulas) {
      g.fillStyle(0xf1d3db).fillRect(x + 36, yy, w - 72, 2);
      this.t(x + 36, yy + 12, 'FÓRMULAS ÚTILES', Object.assign({ fontSize: '14px', fontStyle: 'bold', color: '#b9566f' }, sans));
      yy += 40;
      p.formulas.forEach(f => {
        const ft = this.t(x + 36, yy, '«' + f + '»', Object.assign({ fontSize: '19px', fontStyle: 'italic', color: '#5a4650', lineSpacing: 5, wordWrap: { width: w - 72 } }, sans));
        yy += ft.height + 12;
      });
    }
    this.t(x + w - 36, y + h - 26, 'Manuel Higueras Cabrera', Object.assign({ fontSize: '14px', color: '#b9a0a8' }, sans)).setOrigin(1, 0.5);
    this.finHoja = yy;
  }

  // Documento de oficina: correo (cabecera) u hoja de cálculo (tabla)
  pintarDocumento(p) {
    const v = this.v;
    const g = this.add.graphics(); this.capa.add(g);
    const x = v.x + 30, y = v.y + 24, w = v.w - 60, h = v.h - 120;
    campo95(g, x, y, w, h, R95.blanco);
    let yy = y + 20;
    if (p.titulo) { this.t(x + 24, yy, p.titulo, { fontSize: '24px', fontStyle: 'bold' }); yy += 46; }
    if (p.cabecera) {
      p.cabecera.forEach(([k, val]) => {
        this.t(x + 24, yy, k + ':', { fontSize: '19px', color: '#404040' });
        this.t(x + 120, yy, val, { fontSize: '19px', fontStyle: k === 'Asunto' ? 'bold' : 'normal' });
        yy += 30;
      });
      g.fillStyle(R95.grisOscuro).fillRect(x + 20, yy + 6, w - 40, 1);
      yy += 22;
    }
    if (p.tabla) {
      const ancho = w - 48;
      let cx = x + 24;
      const xs = p.tabla.anchos.map(a => { const r = cx; cx += a * ancho; return r; });
      g.fillStyle(0xd4d4d4).fillRect(x + 24, yy, ancho, 34);
      p.tabla.columnas.forEach((c, i) => this.t(xs[i] + 10, yy + 17, c, { fontSize: '18px', fontStyle: 'bold' }).setOrigin(0, 0.5));
      yy += 34;
      const rojos = ['Descubierto'].concat(p.tabla.rojo || []);
      p.tabla.filas.forEach((f, n) => {
        if (p.tabla.marcada === n) g.fillStyle(0xfff3a8).fillRect(x + 24, yy, ancho, 36);
        // Bordes de la fila con rectángulos de 1 px (más fiables que strokeRect)
        g.fillStyle(R95.grisOscuro).fillRect(x + 24, yy, ancho, 1).fillRect(x + 24, yy + 36, ancho, 1)
          .fillRect(x + 24, yy, 1, 37).fillRect(x + 24 + ancho - 1, yy, 1, 37);
        f.forEach((c, i) => this.t(xs[i] + 10, yy + 18, c, {
          fontSize: '18px', color: rojos.includes(c) ? '#9a1b1b' : '#000000', fontStyle: rojos.includes(c) ? 'bold' : 'normal'
        }).setOrigin(0, 0.5));
        yy += 36;
      });
      xs.slice(1).forEach(px => g.fillStyle(R95.grisOscuro).fillRect(px, yy - 36 * p.tabla.filas.length - 34, 1, 36 * p.tabla.filas.length + 34));
      yy += 24;
    }
    if (p.texto) this.t(x + 24, yy, p.texto, { fontSize: '19px', lineSpacing: 6, wordWrap: { width: w - 48 } });
  }

  update() {
    const J = Phaser.Input.Keyboard.JustDown;
    if (J(this.teclas.right)) this.mover(1);
    if (J(this.teclas.left)) this.mover(-1);
    if (J(this.teclaE) || J(this.teclaIntro)) {
      if (this.pag < this.datos.paginas.length - 1) this.mover(1); else this.salir();
    }
  }
}


// ---------- Candado de combinación (taquilla del instituto) ----------
// datos: { combinacion: '399', pista, pistaExtra, clave, atributo, volverA }
class CandadoScene extends Phaser.Scene {
  constructor() { super('candado'); }

  init(datos) { this.datos = datos; this.saliendo = false; }

  create() {
    const d = this.datos;
    this.digitos = [0, 0, 0];
    this.rueda = 0;
    this.fallos = 0;
    this.abierto = false;
    this.add.rectangle(0, 0, 1280, 720, 0x0d1117, 0.96).setOrigin(0);
    const sans = 'Helvetica, Arial, sans-serif';

    // Puerta de la taquilla (fondo)
    const g = this.add.graphics();
    g.fillStyle(0x7b8794).fillRect(330, 0, 620, 720);
    g.fillStyle(0x6b7684);
    for (let y = 40; y < 130; y += 18) g.fillRect(560, y, 160, 6);
    g.fillStyle(0xd9dde2).fillRoundedRect(600, 150, 80, 40, 4);
    this.add.text(640, 170, '214', { fontFamily: sans, fontSize: '26px', fontStyle: 'bold', color: '#2b3038' }).setOrigin(0.5);

    // Arco del candado
    this.arco = this.add.graphics();
    this.pintarArco(0);

    // Cuerpo del candado
    const c = this.add.graphics();
    c.fillStyle(0x000000, 0.35).fillRoundedRect(478, 368, 336, 236, 26);
    c.fillStyle(0xb8bec7).fillRoundedRect(470, 360, 340, 236, 26);
    c.fillStyle(0xd7dce2).fillRoundedRect(470, 360, 340, 60, { tl: 26, tr: 26, bl: 0, br: 0 });
    c.lineStyle(3, 0x5f6772).strokeRoundedRect(470, 360, 340, 236, 26);

    // Ruedas
    this.textos = [];
    this.marcos = this.add.graphics();
    [0, 1, 2].forEach(i => {
      const x = 532 + i * 108;
      const t = this.add.text(x, 478, '0', { fontFamily: sans, fontSize: '54px', fontStyle: 'bold', color: '#1c1f24' }).setOrigin(0.5);
      this.textos.push(t);
      this.add.text(x, 418, '▲', { fontFamily: sans, fontSize: '22px', color: '#4b525c' }).setOrigin(0.5)
        .setInteractive({ useHandCursor: true }).on('pointerdown', () => { this.rueda = i; this.girar(1); });
      this.add.text(x, 540, '▼', { fontFamily: sans, fontSize: '22px', color: '#4b525c' }).setOrigin(0.5)
        .setInteractive({ useHandCursor: true }).on('pointerdown', () => { this.rueda = i; this.girar(-1); });
    });

    // Etiqueta con la pista
    this.add.rectangle(640, 655, 1000, 110, 0x0d1117, 0.85).setOrigin(0.5);
    this.add.text(640, 630, d.pista, {
      fontFamily: sans, fontSize: '20px', color: '#e6e9ee', align: 'center', wordWrap: { width: 900 }
    }).setOrigin(0.5);
    this.mensaje = this.add.text(640, 680, '← → elige rueda · ↑ ↓ gira · E prueba · Esc sale', {
      fontFamily: sans, fontSize: '16px', color: '#9aa3ad', align: 'center', wordWrap: { width: 900 }
    }).setOrigin(0.5);

    this.cuerpo = [c, this.marcos, ...this.textos];
    this.teclas = this.input.keyboard.createCursorKeys();
    this.teclaE = this.input.keyboard.addKey('E');
    this.teclaIntro = this.input.keyboard.addKey('ENTER');
    this.teclaEsc = this.input.keyboard.addKey('ESC');
    this.input.keyboard.on('keydown', ev => {
      if (/^[0-9]$/.test(ev.key) && !this.abierto) { this.digitos[this.rueda] = Number(ev.key); this.rueda = (this.rueda + 1) % 3; this.pintar(); }
    });
    this.cameras.main.fadeIn(250);
    this.pintar();
  }

  pintarArco(subida) {
    this.arco.clear();
    this.arco.lineStyle(34, 0x9aa1ab);
    this.arco.beginPath();
    this.arco.arc(640, 360 - subida, 105, Math.PI, 0, false);
    this.arco.strokePath();
    this.arco.lineStyle(34, 0x9aa1ab).lineBetween(535, 360 - subida, 535, 372 - subida).lineBetween(745, 360 - subida, 745, 372 - subida);
  }

  pintar() {
    this.digitos.forEach((n, i) => this.textos[i].setText(String(n)));
    this.marcos.clear();
    [0, 1, 2].forEach(i => {
      const x = 532 + i * 108;
      this.marcos.fillStyle(0xf4f5f7).fillRoundedRect(x - 40, 442, 80, 72, 8);
      this.marcos.lineStyle(i === this.rueda ? 4 : 2, i === this.rueda ? 0xc0566f : 0x5f6772).strokeRoundedRect(x - 40, 442, 80, 72, 8);
    });
  }

  girar(paso) {
    if (this.abierto) return;
    this.digitos[this.rueda] = (this.digitos[this.rueda] + paso + 10) % 10;
    this.pintar();
  }

  probar() {
    if (this.abierto) return;
    if (this.digitos.join('') === this.datos.combinacion) {
      this.abierto = true;
      const r = this.registry;
      if (!r.get(this.datos.clave + 'Superada') && this.fallos < 3) Estado.sumarNota(r, this.datos.atributo, 0.5);
      r.set(this.datos.clave + 'Superada', true);
      this.mensaje.setText('Clic.').setColor('#a6cf7e');
      Sonido.play('llave');
      this.tweens.addCounter({ from: 0, to: 40, duration: 350, onUpdate: tw => this.pintarArco(tw.getValue()) });
      this.time.delayedCall(1100, () => this.salir());
      return;
    }
    this.fallos++;
    Sonido.play('pomo');
    this.rueda = 0;
    this.pintar();
    this.tweens.add({ targets: this.cuerpo, x: '+=10', duration: 50, yoyo: true, repeat: 3 });
    this.mensaje.setText(this.fallos >= 3 && this.datos.pistaExtra ? 'No se abre. ' + this.datos.pistaExtra : 'No se abre.')
      .setColor('#f0a8a8');
  }

  salir() {
    if (this.saliendo) return;
    this.saliendo = true;
    this.cameras.main.fadeOut(250);
    this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start(this.datos.volverA, { tras: this.datos.clave }));
  }

  update() {
    const J = Phaser.Input.Keyboard.JustDown;
    if (J(this.teclaEsc)) { this.salir(); return; }
    if (J(this.teclas.left)) { this.rueda = (this.rueda + 2) % 3; this.pintar(); }
    if (J(this.teclas.right)) { this.rueda = (this.rueda + 1) % 3; this.pintar(); }
    if (J(this.teclas.up)) this.girar(1);
    if (J(this.teclas.down)) this.girar(-1);
    if (J(this.teclaE) || J(this.teclaIntro)) this.probar();
  }
}
