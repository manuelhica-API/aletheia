// «Los juegos del profe»: los minijuegos de Manuel Higueras que Alex juega en su portátil.
// Son opcionales. Se abren dentro del portátil (los juegos viven en prueba-loco/ y se cargan en un marco),
// y al terminar avisan a Aletheia: cuántas notas del profe se han abierto. Con eso se dan Teoría y Memoria.

const JUEGOS_PROFE = [
  {
    id: 'fedon', titulo: 'Platón · Fedón: «Lo igual en sí»', escena: 'celda', capitulo: 1,
    // La noche del informe: ese mismo día Marín ha explicado la reminiscencia en el patio
    desde: ['informe', 'nocheC5'], requisito: r => (r.get('c1_paso') || 0) >= 12, textos: ['fedon_igual', 'fedon_recordar'], totalNotas: 7,
    comentario: [
      'Alex: Lo igual en sí... Ningún palo es igual del todo a otro, y aun así sé lo que es «igual».',
      'Alex: Como lo del cuadrado de esta mañana en el patio. Marín diría que no lo aprendí: que lo recordé.'
    ]
  },
  {
    id: 'republica', titulo: 'Platón · República VI: «El sol y la línea»', escena: 'jardin', capitulo: 1,
    // Desde la segunda noche, como repaso de la línea y del Bien antes del final del capítulo
    desde: ['informe', 'nocheC5'], textos: ['rep_ideas', 'rep_sol', 'rep_linea', 'rep_geometria', 'rep_dialectica'], totalNotas: 11,
    comentario: [
      'Alex: Conjetura, creencia, pensamiento discursivo, inteligencia. Ahora la línea me cabe en la cabeza.',
      'Alex: Y el sol... Si el Bien es como el sol, la caverna es lo que pasa cuando no hay sol.'
    ]
  },
  {
    id: 'discurso', titulo: 'Descartes · Discurso: «La habitación de la estufa»', escena: 'estufa', capitulo: 2,
    // La noche del capítulo 2: Alex ya no sabe de qué fiarse
    desde: ['nocheC2', 'nocheC5'], textos: ['desc_reglas'], totalNotas: 8,
    comentario: [
      'Alex: Evidencia, análisis, síntesis, enumeración. Cuatro reglas y ni una sola excepción.',
      'Alex: Si las aplico a lo de hoy, lo único evidente es que no sé nada. Bueno. Algo es algo.'
    ]
  },
  {
    id: 'meditaciones', titulo: 'Descartes · Meditaciones: «Junto al fuego»', escena: 'meditaciones', capitulo: 2,
    desde: ['nocheC2', 'nocheC5'], textos: ['desc_med1', 'desc_med2'], totalNotas: 12,
    comentario: [
      'Alex: Un genio maligno que lo sabe todo y te engaña en todo... Me suena. ATLAS.',
      'Alex: Pero si me engaña, es que yo estoy aquí para ser engañado. Eso no me lo puede quitar.'
    ]
  },
  {
    id: 'loco', titulo: 'Nietzsche · §125: «El loco»', escena: 'plaza', capitulo: 3,
    desde: ['nocheC3', 'nocheC5'], textos: ['niet_125'], totalNotas: 11,
    comentario: ['Alex: El loco con su linterna, y la plaza riéndose. Como esta mañana en clase.', 'Alex: «Llego demasiado pronto». Ya. Yo también.']
  },
  {
    id: 'ocaso', titulo: 'Nietzsche · §343: «Nuestra alegría»', escena: 'ocaso', capitulo: 3,
    desde: ['nocheC3', 'nocheC5'], textos: ['niet_343'], totalNotas: 9,
    comentario: ['Alex: Para la mayoría, la muerte de Dios es una sombra. Para unos pocos, una aurora.', 'Alex: El mar abierto. Me gustaría verlo así.']
  },
  {
    id: 'tribu', titulo: 'Nietzsche · §110: «Errores útiles»', escena: 'tribu', capitulo: 3,
    desde: ['nocheC3', 'nocheC5'], textos: ['niet_110'], totalNotas: 7,
    comentario: ['Alex: Creencias que sirven para vivir aunque sean falsas. ATLAS es muy útil.', 'Alex: ¿Hasta qué punto soporta la verdad ser incorporada? Buena pregunta para mañana.']
  },
  {
    id: 'conocido', titulo: 'Nietzsche · §355: «Lo conocido»', escena: 'conocido', capitulo: 3,
    desde: ['nocheC3', 'nocheC5'], textos: ['niet_355'], totalNotas: 7,
    comentario: ['Alex: Lo conocido es lo acostumbrado. Y lo acostumbrado es lo más difícil de ver.', 'Alex: Mi propia cara, por ejemplo.']
  },
  {
    id: 'crepusculo', titulo: 'Nietzsche · Crepúsculo de los ídolos', escena: 'taller', capitulo: 3,
    desde: ['nocheC3', 'nocheC5'], textos: ['niet_razon1', 'niet_razon6'], totalNotas: 16,
    comentario: ['Alex: Momias conceptuales. Como mi expediente: «perfil definitivo».', 'Alex: El mundo verdadero acaba siendo una fábula. ¿Y el yo verdadero?']
  },
  {
    id: 'sierra', titulo: 'Ortega · La doctrina del punto de vista', escena: 'sierra', capitulo: 4,
    desde: ['nocheC4', 'nocheC5'], textos: ['orte_punto_vista'], totalNotas: 6,
    comentario: ['Alex: La pintora y el pastor. Carla y yo en el mirador. El mismo valle, dos trozos.', 'Alex: La perspectiva no deforma: organiza. ATLAS, en cambio, te encierra en una.']
  },
  {
    id: 'feria', titulo: 'Ortega · Relativismo y racionalismo', escena: 'feria', capitulo: 4,
    desde: ['nocheC4', 'nocheC5'], textos: ['orte_relativismo'], totalNotas: 6,
    comentario: ['Alex: Un espejo para cada cliente y una torre que lo ve todo desde ninguna parte.', 'Alex: ATLAS hace las dos cosas a la vez. Por eso cuesta tanto verlo.']
  },
  {
    id: 'casa', titulo: 'Ortega · Sobre la historia del ser', escena: 'casa', capitulo: 4,
    desde: ['nocheC4', 'nocheC5'], textos: ['orte_ser'], totalNotas: 5,
    comentario: ['Alex: Descartes encerrado con su vela. Abrir la puerta era lo primero.', 'Alex: El mundo me es, y yo soy al mundo. Mi circunstancia, para bien y para mal.']
  }
];

const JuegosProfe = {
  // Juegos que se pueden jugar en esta escena
  disponibles(escena) {
    const r = escena.registry;
    // El Fedón comenta lo del cuadrado del patio: solo cuando ya se ha pasado por el patio
    return JUEGOS_PROFE.filter(j => j.desde.includes(escena.scene.key) && (!j.requisito || j.requisito(r)));
  },

  terminado(registro, id) { return Estado.lista(registro, 'juegosProfe').includes(id); },

  // Envuelve el uso del portátil: si hay juegos, pregunta qué hacer; si no, hace lo de siempre
  // principal: { texto, accion } o null cuando no hay nada más que hacer en el portátil
  portatil(escena, principal) {
    const juegos = JuegosProfe.disponibles(escena);
    if (!juegos.length) { if (principal) principal.accion(); return; }
    const r = escena.registry;
    if (!r.get('vioReelProfe')) {
      r.set('vioReelProfe', true);
      escena.decir([
        'Al abrir el portátil, salta un vídeo de Instagram. Un profe de Filosofía habla a la cámara.',
        '«¡Hola! Soy Manuel Higueras, profe de Filosofía. He hecho unos juegos para aprender filosofía jugando. Os dejo el enlace.»',
        'Alex: Manuel Higueras... Yo seguía a este profe en 4.º. Sus vídeos eran lo único de Filosofía que entendía.',
        'Alex guarda el enlace en una carpeta del escritorio: «Los juegos del profe».'
      ], () => { Estado.avisar(r, 'Portátil: Los juegos del profe'); escena.mostrarAvisos(); JuegosProfe.menu(escena, principal); });
      return;
    }
    JuegosProfe.menu(escena, principal);
  },

  menu(escena, principal, pagina = 0) {
    const r = escena.registry;
    const juegos = JuegosProfe.disponibles(escena);
    const opcionJuego = j => ({ texto: (JuegosProfe.terminado(r, j.id) ? '✓ ' : '★ ') + j.titulo, accion: () => JuegosProfe.jugar(escena, j) });
    // Caben 4 opciones: si no caben todos, los juegos van en una carpeta aparte con páginas
    if ((principal ? 1 : 0) + juegos.length + 1 <= 4) {
      const opciones = [];
      if (principal) opciones.push({ texto: principal.texto, accion: principal.accion });
      juegos.forEach(j => opciones.push(opcionJuego(j)));
      opciones.push({ texto: 'Cerrar el portátil', accion: () => {} });
      escena.elegir(principal ? '¿Qué haces en el portátil?' : 'Los juegos del profe (opcionales)', opciones);
      return;
    }
    if (principal && pagina === 0) {
      const pendientes = juegos.filter(j => !JuegosProfe.terminado(r, j.id)).length;
      escena.elegir('¿Qué haces en el portátil?', [
        { texto: principal.texto, accion: principal.accion },
        { texto: 'Abrir «Los juegos del profe»' + (pendientes ? ' (' + pendientes + ' sin jugar)' : ''), accion: () => JuegosProfe.carpeta(escena, principal, 0) },
        { texto: 'Cerrar el portátil', accion: () => {} }
      ]);
      return;
    }
    JuegosProfe.carpeta(escena, principal, 0);
  },

  // La carpeta de juegos, de dos en dos
  carpeta(escena, principal, pagina) {
    const r = escena.registry;
    const juegos = JuegosProfe.disponibles(escena);
    const porPagina = 2, paginas = Math.ceil(juegos.length / porPagina);
    const opciones = juegos.slice(pagina * porPagina, pagina * porPagina + porPagina).map(j => ({
      texto: (JuegosProfe.terminado(r, j.id) ? '✓ ' : '★ ') + j.titulo, accion: () => JuegosProfe.jugar(escena, j)
    }));
    if (paginas > 1) opciones.push({ texto: 'Más juegos… (' + (pagina + 1) + '/' + paginas + ')', accion: () => JuegosProfe.carpeta(escena, principal, (pagina + 1) % paginas) });
    opciones.push({ texto: principal ? 'Volver' : 'Cerrar el portátil', accion: () => { if (principal) JuegosProfe.menu(escena, principal); } });
    escena.elegir('Los juegos del profe (opcionales)', opciones);
  },

  // Al volver del juego: Alex comenta algo y sigue donde estaba
  alVolver(escena, datos, despues) {
    const j = JUEGOS_PROFE.find(x => x.id === datos.juego);
    escena.mostrarAvisos();
    if (!datos.terminado || !j) { escena.decir(['Alex: Ya lo terminaré otro rato.'], despues); return; }
    escena.decir(datos.primera ? j.comentario : ['Alex: Otra vez el juego del profe. Se me queda mejor cada vez.'], despues);
  },

  jugar(escena, j) {
    escena.decir(['Alex: Venga, uno rápido.'], () => escena.irA('juegoProfe', { juego: j.id, volverA: escena.scene.key }));
  }
};

// ---------- La pantalla del portátil con el juego dentro ----------
class JuegoProfeScene extends Phaser.Scene {
  constructor() { super('juegoProfe'); }

  init(datos) { this.datos = datos; this.saliendo = false; }

  create() {
    const j = JUEGOS_PROFE.find(x => x.id === this.datos.juego);
    this.juego = j;
    Sonido.ambiente(null);
    if (window.Tactil && Tactil.cancelar) Tactil.cancelar();
    this.add.rectangle(0, 0, 1280, 720, 0x0b0f17).setOrigin(0);
    this.add.text(640, 340, 'Cargando «' + j.titulo + '»...', { fontFamily: FUENTE, fontSize: '22px', color: '#9ca3af' }).setOrigin(0.5);

    // El marco con el juego, encima del lienzo de Phaser
    const quien = this.registry.get('genero') === 'chica' ? 'chica' : 'chico';
    const marco = this.marco = document.createElement('iframe');
    marco.src = 'prueba-loco/index.html?embebido=1&juego=' + j.escena + '&quien=' + quien + '&v=' + Date.now();
    marco.setAttribute('allow', 'autoplay; fullscreen');
    marco.setAttribute('title', j.titulo);
    Object.assign(marco.style, { position: 'fixed', border: '0', zIndex: '9000', background: '#14110f' });
    document.body.appendChild(marco);
    marco.addEventListener('load', () => { try { marco.focus(); } catch (e) { /* nada */ } });

    // Botón para salir sin terminar
    const salir = this.salir = document.createElement('button');
    salir.textContent = '✕ Cerrar el juego';
    Object.assign(salir.style, {
      position: 'fixed', zIndex: '9001', padding: '8px 14px', border: '0', borderRadius: '6px',
      background: '#111827cc', color: '#f3f4f6', font: '15px ' + FUENTE, cursor: 'pointer'
    });
    salir.addEventListener('click', () => this.cerrar(null));
    document.body.appendChild(salir);

    this.colocar = () => {
      const c = this.game.canvas.getBoundingClientRect();
      Object.assign(marco.style, { left: c.left + 'px', top: c.top + 'px', width: c.width + 'px', height: c.height + 'px' });
      Object.assign(salir.style, { left: (c.left + c.width * 0.66) + 'px', top: (c.top + c.height * 0.012) + 'px' });
    };
    this.colocar();
    window.addEventListener('resize', this.colocar);
    this.vigilar = setInterval(this.colocar, 1000);

    // El juego avisa al terminar
    this.alMensaje = e => {
      const d = e.data || {};
      if (d.tipo === 'juegoProfeFin') this.cerrar(d);
    };
    window.addEventListener('message', this.alMensaje);
    this.events.once('shutdown', () => this.limpiar());
  }

  limpiar() {
    window.removeEventListener('message', this.alMensaje);
    window.removeEventListener('resize', this.colocar);
    clearInterval(this.vigilar);
    if (this.marco) this.marco.remove();
    if (this.salir) this.salir.remove();
    this.marco = this.salir = null;
  }

  // fin: { notas } si se ha terminado el juego; null si se ha cerrado antes
  cerrar(fin) {
    if (this.saliendo) return;
    this.saliendo = true;
    const r = this.registry, j = this.juego;
    let primera = false;
    if (fin) {
      primera = Estado.anadirALista(r, 'juegosProfe', j.id);
      // Teoría por terminarlo (solo la primera vez) y Memoria por las notas del profe abiertas (la mejor partida)
      if (primera) Estado.sumarNota(r, 'teoria', 0.5);
      const notas = Math.min(j.totalNotas, fin.notas || 0);
      const antes = r.get('notasJuego_' + j.id) || 0;
      if (notas > antes) {
        r.set('notasJuego_' + j.id, notas);
        Estado.sumarNota(r, 'memoria', Math.round((notas - antes) * 0.1 * 10) / 10);
      }
      j.textos.forEach(id => {
        if (TEXTOS[id] && Estado.anadirALista(r, 'textos', id)) {
          Estado.marcarNuevo(r, 'textos', id);
          Estado.avisar(r, 'Texto nuevo: ' + TEXTOS[id].ref);
        }
      });
    }
    this.limpiar();
    this.cameras.main.fadeOut(300);
    this.cameras.main.once('camerafadeoutcomplete', () =>
      this.scene.start(this.datos.volverA, { tras: 'juegoProfe', juego: j.id, terminado: !!fin, primera }));
  }
}
