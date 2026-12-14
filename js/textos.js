// Textos de la PAU (Platón): fragmentos del Fedón y de la República VI
// Traducciones de los textos de la PAU de Andalucía, tal como aparecen en los apuntes de Preparación PAU.
// Se coleccionan en la app «Textos» del móvil y se trabajan en dos puzles de papel:
//   SubrayarScene: leer y marcar la frase que responde a cada pregunta
//   ArgumentoScene: ordenar los trozos de una hoja rota (los pasos de un argumento)

const TRAD_REP = 'Trad. de C. Eggers Lan';
const TRAD_FEDON = 'Trad. de C. García Gual';
const TRAD_DISCURSO = 'Trad. de G. Quintás Alonso';
const TRAD_MEDITACIONES = 'Trad. de V. Peña';

const TEXTOS = {
  rep_ideas: {
    titulo: 'Las cosas y las Ideas', ref: 'República VI, 507b', trad: TRAD_REP,
    frases: [
      '—Que hay muchas cosas bellas, muchas buenas, y así, con cada multiplicidad, decimos que existe y la distinguimos con el lenguaje.',
      '—Lo decimos, en efecto.',
      '—También afirmamos que hay algo Bello en sí y Bueno en sí y, análogamente, respecto de todas aquellas cosas que postulábamos como múltiples;',
      'a la inversa, a su vez postulamos cada multiplicidad como siendo una unidad, de acuerdo con una Idea única, y denominamos a cada una «lo que es».',
      '—Así es.',
      '—Y de aquellas cosas decimos que son vistas pero no pensadas, mientras que, por su parte, las ideas son pensadas, mas no vistas.',
      '—Indudablemente.'
    ],
    claves: [
      ['Lo Bello en sí', 'La Idea de belleza: una, inmutable. Las muchas cosas bellas solo participan de ella.'],
      ['«Lo que es»', 'Así llama Platón a las Ideas: son lo plenamente real.'],
      ['Vistas / pensadas', 'Las cosas se captan con los sentidos; las Ideas, solo con la razón.']
    ]
  },
  rep_sol: {
    titulo: 'El sol y la Idea de Bien', ref: 'República VI, 508c-509b', trad: TRAD_REP,
    frases: [
      '—Bien sabes que los ojos, cuando se los vuelve sobre objetos cuyos colores no están ya iluminados por la luz del día sino por el resplandor de la luna, ven débilmente, como si no tuvieran claridad en la vista.',
      '—Efectivamente.',
      '—Pero cuando el sol brilla sobre ellos, ven nítidamente, y parece como si estos mismos ojos tuvieran la claridad.',
      '—Sin duda.',
      '—Del mismo modo piensa así lo que corresponde al alma: cuando fija su mirada en objetos sobre los cuales brilla la verdad y lo que es, intelige, conoce y parece tener inteligencia;',
      'pero cuando se vuelve hacia lo sumergido en la oscuridad, que nace y perece, entonces opina y percibe débilmente con opiniones que la hacen ir de aquí para allá, y da la impresión de no tener inteligencia.',
      '—Eso parece, en efecto.',
      '—Entonces, lo que aporta la verdad a las cosas cognoscibles y otorga al que conoce el poder de conocer, puedes decir que es la Idea del Bien.',
      '[...]',
      '—Y así dirás que a las cosas cognoscibles les viene del Bien no sólo el ser conocidas, sino también de él les llega el existir y la esencia, aunque el Bien no sea esencia, sino algo que se eleva más allá de la esencia en cuanto a dignidad y a potencia.'
    ],
    claves: [
      ['Opinar (doxa)', 'Conocer lo que «nace y perece»: el mundo sensible. Un conocimiento débil que va «de aquí para allá».'],
      ['Inteligir (episteme)', 'Conocer «la verdad y lo que es»: las Ideas.'],
      ['Idea de Bien', 'Como el sol: hace que las Ideas se conozcan y que existan. Está «más allá de la esencia».']
    ]
  },
  rep_linea: {
    titulo: 'El símil de la línea', ref: 'República VI, 509d-510b', trad: TRAD_REP,
    frases: [
      '—Toma ahora una línea dividida en dos partes desiguales; divide nuevamente cada sección según la misma proporción, la del género de lo que se ve y otra la del que se intelige, y tendrás distinta oscuridad y claridad relativas;',
      'así tenemos primeramente, en el género de lo que se ve, una sección de imágenes. Llamo «imágenes» en primer lugar a las sombras, luego a los reflejos en el agua y en todas las cosas que, por su constitución, son densas, lisas y brillantes.',
      '—Me doy cuenta.',
      '—Pon ahora la otra sección de la que ésta ofrece imágenes, a la que corresponden los animales que viven en nuestro derredor, así como todo lo que crece, y también el género íntegro de cosas fabricadas por el hombre.',
      '—¿Estás dispuesto a declarar que la línea ha quedado dividida, en cuanto a su verdad y no verdad, de modo tal que lo opinable es a lo cognoscible como la copia es a aquello de lo que es copiado?',
      '—Estoy muy dispuesto.',
      '—Ahora examina si no hay que dividir también la sección de lo inteligible. [...] Por un lado, en la primera parte de ella, el alma, sirviéndose de las cosas antes imitadas como si fueran imágenes, se ve forzada a indagar a partir de supuestos, marchando no hasta un principio sino hacia una conclusión.',
      '—Por otro lado, en la segunda parte, avanza hasta un principio no supuesto, partiendo de un supuesto y sin recurrir a imágenes, efectuando el camino con Ideas mismas y por medio de Ideas.'
    ],
    claves: [
      ['Imágenes', 'Sombras y reflejos. Se conocen por imaginación o conjetura (eikasía).'],
      ['Cosas', 'Animales, plantas, objetos fabricados. Se conocen por creencia (pístis).'],
      ['Supuestos', 'Lo que se da por evidente sin demostrarlo: así trabajan las matemáticas (diánoia).'],
      ['Principio no supuesto', 'Al que llega la dialéctica, solo con Ideas: la inteligencia (nóesis).']
    ]
  },
  rep_geometria: {
    titulo: 'Los geómetras', ref: 'República VI, 510c-511a', trad: TRAD_REP,
    frases: [
      '—Creo que sabes que los que se ocupan de geometría y de cálculo suponen lo impar y lo par, las figuras y tres clases de ángulos y cosas afines, según lo investigan en cada caso.',
      'Como si las conocieran, las adoptan como supuestos, y de ahí en adelante no estiman que deban dar cuenta de ellas ni a sí mismos ni a otros, como si fueran evidentes a cualquiera;',
      'antes bien, partiendo de ellas atraviesan el resto de modo consecuente, para concluir en aquello que proponían al examen.',
      '—Sí, esto lo sé.',
      '—Sabes, por consiguiente, que se sirven de figuras visibles y hacen discursos acerca de ellas, aunque no pensando en éstas sino en aquellas cosas a las cuales éstas se parecen,',
      'discurriendo en vista al Cuadrado en sí y a la Diagonal en sí, y no en vista de la que dibujan, y así con lo demás.',
      'De las cosas mismas que configuran y dibujan hay sombras e imágenes en el agua, y de estas cosas que dibujan se sirven como imágenes, buscando divisar aquellas cosas en sí que no podrían divisar de otro modo que con el pensamiento.'
    ],
    claves: [
      ['El Cuadrado en sí', 'El objeto matemático: lo que el geómetra piensa mientras dibuja un cuadrado concreto.'],
      ['Pensamiento discursivo (diánoia)', 'Razona a partir de supuestos y se ayuda de figuras visibles.']
    ]
  },
  rep_dialectica: {
    titulo: 'La dialéctica y los cuatro grados', ref: 'República VI, 511b-e', trad: TRAD_REP,
    frases: [
      '—Comprende entonces la otra sección de lo inteligible, cuando afirma que en ella la razón misma aprehende, por medio de la facultad dialéctica, y hace de los supuestos no principios sino realmente supuestos, que son como peldaños y trampolines hasta el principio del todo, que es no supuesto,',
      'y, tras aferrarse a él, ateniéndose a las cosas que de él dependen, desciende hasta una conclusión, sin servirse para nada de lo sensible, sino de Ideas, a través de Ideas y en dirección a Ideas hasta concluir en Ideas.',
      '[...]',
      '—Entendiste perfectamente. Y ahora aplica a las cuatro secciones estas cuatro afecciones que se generan en el alma; inteligencia, a la suprema; pensamiento discursivo, a la segunda; a la tercera asigna la creencia y la cuarta la conjetura;',
      'y ordénalas proporcionadamente, considerando que cuanto más participen de la verdad tanto más participan de la claridad.',
      '—Entiendo, y estoy de acuerdo en ordenarlas como dices.'
    ],
    claves: [
      ['Dialéctica', 'El camino de la razón que sube de supuesto en supuesto hasta el principio de todo, la Idea de Bien.'],
      ['Las cuatro afecciones', 'Inteligencia, pensamiento discursivo, creencia y conjetura: de más a menos verdad y claridad.']
    ]
  },
  desc_reglas: {
    titulo: 'Las cuatro reglas', ref: 'Discurso del método, II', trad: TRAD_DISCURSO, autor: 'Descartes',
    frases: [
      'Todo esto fue la causa por la que pensaba que era preciso indagar otro método que, asimilando las ventajas de estos tres, estuviera exento de sus defectos.',
      'Y como la multiplicidad de leyes frecuentemente sirve para los vicios de tal forma que un Estado está mejor regido cuando no existen más que unas pocas leyes que son minuciosamente observadas, de la misma forma, en lugar del gran número de preceptos del cual está compuesta la lógica, estimé que tendría suficiente con los cuatro siguientes con tal de que tomase la firme y constante resolución de no incumplir ni una sola vez su observancia.',
      'El primero consistía en no admitir cosa alguna como verdadera si no se la había conocido evidentemente como tal.',
      'Es decir, con todo cuidado debía evitar la precipitación y la prevención, admitiendo exclusivamente en mis juicios aquello que se presentara tan clara y distintamente a mi espíritu que no tuviera motivo alguno para ponerlo en duda.',
      'El segundo exigía que dividiese cada una de las dificultades a examinar en tantas parcelas como fuera posible y necesario para resolverlas más fácilmente.',
      'El tercero requería conducir por orden mis reflexiones comenzando por los objetos más simples y más fácilmente cognoscibles, para ascender poco a poco, gradualmente, hasta el conocimiento de los más complejos, suponiendo inclusive un orden entre aquellos que no se preceden naturalmente los unos a los otros.',
      'Según el último de estos preceptos debería realizar recuentos tan completos y revisiones tan amplias que pudiese estar seguro de no omitir nada.'
    ],
    claves: [
      ['Evidencia', 'Primera regla: solo es verdadero lo que se presenta clara y distintamente, sin motivo para dudar.'],
      ['Precipitación y prevención', 'Los dos errores que evita la evidencia: juzgar con prisa y juzgar con prejuicios.'],
      ['Análisis', 'Segunda regla: dividir cada dificultad en partes simples.'],
      ['Síntesis', 'Tercera regla: ir por orden, de lo más simple a lo más complejo.'],
      ['Enumeración', 'Cuarta regla: revisarlo todo para no omitir nada.']
    ]
  },
  desc_med1: {
    titulo: 'El genio maligno', ref: 'Meditaciones metafísicas, I', trad: TRAD_MEDITACIONES, autor: 'Descartes',
    frases: [
      'Todo lo que he admitido hasta el presente como más seguro y verdadero, lo he aprendido de los sentidos o por los sentidos; ahora bien, he experimentado a veces que tales sentidos me engañaban, y es prudente no fiarse nunca por entero de quienes nos han engañado una vez.',
      '[...]',
      '¡Cuántas veces no me habrá ocurrido soñar, por la noche, que estaba aquí mismo, vestido, junto al fuego, estando en realidad desnudo y en la cama!',
      'Pero, pensándolo mejor, recuerdo haber sido engañado, mientras dormía, por ilusiones semejantes.',
      'Y fijándome en este pensamiento, veo de un modo tan manifiesto que no hay indicios concluyentes ni señales que basten a distinguir con claridad el sueño de la vigilia, que acabo atónito, y mi estupor es tal que casi puede persuadirme de que estoy durmiendo.',
      '[...]',
      'Pues, duerma yo o esté despierto, dos más tres serán siempre cinco, y el cuadrado no tendrá más de cuatro lados; no pareciendo posible que verdades tan patentes puedan ser sospechosas de falsedad o incertidumbre alguna.',
      '[...]',
      'Así pues, supondré que hay, no un verdadero Dios —que es fuente suprema de verdad—, sino cierto genio maligno, no menos artero y engañador que poderoso, el cual ha usado de toda su industria para engañarme.',
      'Pensaré que el cielo, el aire, la tierra, los colores, las figuras, los sonidos y las demás cosas exteriores, no son sino ilusiones y ensueños, de los que él se sirve para atrapar mi incredulidad.'
    ],
    claves: [
      ['Falacia de los sentidos', 'Primer nivel de la duda: si los sentidos me engañan a veces, no puedo fiarme del todo de ellos.'],
      ['Argumento del sueño', 'Segundo nivel: no hay señales seguras para distinguir el sueño de la vigilia. Solo resisten las matemáticas.'],
      ['Genio maligno', 'Tercer nivel: un ser poderoso podría engañarme incluso cuando sumo dos más tres. La duda se vuelve universal.']
    ]
  },
  desc_med2: {
    titulo: 'Soy, existo', ref: 'Meditaciones metafísicas, II', trad: TRAD_MEDITACIONES, autor: 'Descartes',
    frases: [
      '¿Acaso no soy yo el mismo que duda casi de todo, que entiende, sin embargo, ciertas cosas, que afirma ser ésas solas las verdaderas, que niega todas las demás, que quiere conocer otras, que no quiere ser engañado, que imagina muchas cosas —aun contra su voluntad— y que siente también otras muchas, por mediación de los órganos de su cuerpo?',
      '¿Hay algo de esto que no sea tan verdadero como es cierto que soy, que existo, aun en el caso de que estuviera siempre dormido, y de que quien me ha dado el ser empleara todas sus fuerzas en burlarme?',
      '¿Hay alguno de esos atributos que pueda distinguirse de mi pensamiento, o que pueda estimarse separado de sí mismo?',
      'Pues es de suyo tan evidente que soy yo quien duda, entiende y desea, que no hace falta añadir aquí nada para explicarlo.',
      'Y también es cierto que tengo la potestad de imaginar: pues aunque pueda ocurrir (como he supuesto más arriba) que las cosas que imagino no sean verdaderas, con todo, ese poder de imaginar no deja de estar realmente en mí, y forma parte de mi pensamiento.',
      'Por último, también soy yo el mismo que siente, es decir, que recibe y conoce las cosas como a través de los órganos de los sentidos, puesto que, en efecto, veo la luz, oigo el ruido, siento el calor.',
      'Se me dirá, empero, que esas apariencias son falsas, y que estoy durmiendo.',
      'Concedo que así sea: de todas formas, es al menos muy cierto que me parece ver, oír, sentir calor, y eso es propiamente lo que en mí se llama sentir, y, así precisamente considerado, no es otra cosa que «pensar».',
      'Por donde empiezo a conocer qué soy con algo más de claridad y distinción que antes.'
    ],
    claves: [
      ['Soy, existo', 'La primera verdad: aunque esté dormido o me engañe un genio maligno, mientras dudo, existo.'],
      ['Cosa que piensa', 'Lo que soy: algo que duda, entiende, afirma, niega, quiere, imagina y siente. La res cogitans.'],
      ['Sentir es pensar', 'Aunque lo sentido sea falso, el acto de parecerme que veo o siento es cierto: es pensamiento.'],
      ['Claridad y distinción', 'Lo que se presenta así al espíritu es verdadero: el criterio de verdad que sale del cogito.']
    ]
  },
  fedon_igual: {
    titulo: 'Lo igual en sí', ref: 'Fedón, 74a-c', trad: TRAD_FEDON,
    frases: [
      '—Examina ya —dijo él— si esto es de este modo. Decimos que existe algo igual. No me refiero a un madero igual a otro madero ni a una piedra con otra piedra ni a ninguna cosa de esa clase, sino a algo distinto, que subsiste al margen de todos esos objetos, lo igual en sí mismo. ¿Decimos que eso es algo, o nada?',
      '—Lo decimos, ¡por Zeus! —dijo Simmias—, y de manera rotunda.',
      '—¿Es que, además, sabemos lo que es? —Desde luego que sí —repuso él.',
      '—¿De dónde, entonces, hemos obtenido ese conocimiento? ¿No, por descontado, de las cosas que ahora mismo mencionábamos, de haber visto maderos o piedras o algunos otros objetos iguales, o a partir de esas cosas lo hemos intuido, siendo diferente a ellas?',
      '¿Acaso piedras que son iguales y leños que son los mismos no le parecen algunas veces a uno iguales, y a otro no?',
      '—En efecto, así pasa.',
      '—Por lo tanto, no es lo mismo —dijo él— esas cosas iguales y lo igual en sí.'
    ],
    claves: [
      ['Lo igual en sí', 'La Idea de igualdad. Distinta de las cosas iguales, que nunca lo son del todo.']
    ]
  },
  fedon_recordar: {
    titulo: 'Conocer es recordar', ref: 'Fedón, 74e-75e', trad: TRAD_FEDON,
    frases: [
      '—Por tanto, ¿reconocemos que, cuando uno al ver algo piensa: lo que ahora yo veo pretende ser como algún otro de los objetos reales, pero carece de algo y no consigue ser tal como aquél, necesariamente el que piensa esto tuvo que haber logrado ver antes aquello a lo que dice que esto se asemeja?',
      '—Necesariamente.',
      '[...]',
      '—¿Acaso desde que nacimos veíamos, oíamos, y teníamos los demás sentidos? —Desde luego que sí.',
      '—Por lo tanto, antes de nacer, según parece, nos es necesario haberlo adquirido. —Eso parece.',
      '[...]',
      '—Y si es que después de haberlos adquirido antes de nacer, pienso, al nacer los perdimos, y luego al utilizar nuestros sentidos respecto a esas mismas cosas recuperamos los conocimientos que en un tiempo anterior ya teníamos,',
      '¿acaso lo que llamamos aprender no sería recuperar un conocimiento ya familiar? ¿Llamándolo recordar lo llamaríamos correctamente?',
      '—Desde luego.'
    ],
    claves: [
      ['Reminiscencia (anámnesis)', 'Aprender es recordar lo que el alma conoció antes de nacer.'],
      ['Ocasión para el recuerdo', 'Las cosas sensibles no dan el conocimiento, pero lo despiertan, porque imitan a las Ideas.']
    ]
  }
};

const ORDEN_TEXTOS = ['rep_ideas', 'rep_sol', 'rep_linea', 'rep_geometria', 'rep_dialectica', 'fedon_igual', 'fedon_recordar', 'desc_reglas', 'desc_med1', 'desc_med2'];

// ---------- Preguntas de los puzles de subrayar ----------
const SUBRAYAR_MED1 = [
  { p: 'Subraya el primer motivo de duda: los sentidos.', c: [0], pista: 'Es la frase de quienes «nos han engañado una vez».' },
  { p: '¿Dónde concluye que no puede distinguir el sueño de la vigilia?', c: [4], pista: 'Habla de «indicios concluyentes» y de quedarse atónito.' },
  { p: '¿Qué verdades resisten al argumento del sueño?', c: [6], pista: 'Despierto o dormido, hay sumas que no cambian.' },
  { p: '¿Qué hipótesis hace dudar incluso de las matemáticas?', c: [8], pista: 'Un engañador tan poderoso como artero.' }
];

const SUBRAYAR_MED2 = [
  { p: '¿Dónde afirma que existe aunque esté dormido o alguien le engañe?', c: [1], pista: '«Soy, existo», aun en el caso de que...' },
  { p: '¿Qué frase dice que es evidente que es él quien duda, entiende y desea?', c: [3], pista: 'No hace falta añadir nada para explicarlo.' },
  { p: '¿Dónde dice que sentir, así considerado, es pensar?', c: [7], pista: 'Concede que pueda estar durmiendo, pero...' },
  { p: 'Subraya la conclusión del fragmento.', c: [8], pista: 'Empieza a conocer qué es.' }
];

const SUBRAYAR_GEOMETRIA = [
  { p: 'Cuando un geómetra dibuja un cuadrado, ¿en qué está pensando de verdad?', c: [5],
    pista: 'Busca la frase que nombra el cuadrado con mayúscula.' },
  { p: '¿Qué hacen los geómetras con lo par, lo impar y las figuras?', c: [1],
    pista: 'No lo demuestran: lo dan por evidente.' },
  { p: '¿Con qué se pueden «divisar» esas cosas en sí?', c: [6],
    pista: 'No con los ojos.' }
];

const SUBRAYAR_LINEA = [
  { p: '¿Qué llama Platón «imágenes»?', c: [1], pista: 'Es el tramo más bajo de la línea, el de la pared de la caverna.' },
  { p: '¿Qué hay en la sección de la que las imágenes son copia?', c: [3], pista: 'Seres vivos y objetos: lo que había detrás del muro.' },
  { p: '¿Qué frase dice que opinión y conocimiento son como copia y modelo?', c: [4], pista: 'Habla de «verdad y no verdad».' },
  { p: '¿Qué distingue la parte más alta de lo inteligible?', c: [7], pista: 'Ya no usa imágenes: solo Ideas.' }
];

// Argumento de la reminiscencia (Fedón), para ordenar
const ARGUMENTO_FEDON = [
  { paso: 'Punto de partida', texto: 'Existe lo igual en sí, distinto de los maderos y las piedras iguales.' },
  { paso: 'Observación', texto: 'Las cosas iguales nunca lo son del todo: a uno le parecen iguales y a otro no.' },
  { paso: 'Primera consecuencia', texto: 'Si notamos que les falta algo para ser «lo igual», es que ya conocíamos lo igual.' },
  { paso: 'Segunda consecuencia', texto: 'Usamos los sentidos desde que nacimos: ese conocimiento es anterior al nacimiento.' },
  { paso: 'Conclusión', texto: 'Al nacer lo olvidamos. Aprender es recuperarlo: conocer es recordar.' }
];


// ---------- Papel: piezas comunes ----------
const PAPEL = { mesa: 0x2a2420, hoja: 0xfbf7ee, borde: 0xd9cfbd, tinta: '#2a2328', marca: 0xffe873, acento: '#e8a5b6' };

function fondoPapel(escena, titulo, ref, trad) {
  escena.add.rectangle(0, 0, 1280, 720, PAPEL.mesa).setOrigin(0);
  const g = escena.add.graphics();
  g.fillStyle(0x000000, 0.3).fillRect(46, 46, 600, 640);
  g.fillStyle(PAPEL.hoja).fillRect(40, 40, 600, 640);
  g.lineStyle(1, PAPEL.borde).strokeRect(40, 40, 600, 640);
  escena.add.text(64, 58, ref, { fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: '15px', color: '#8a7a70' });
  if (trad) escena.add.text(616, 662, trad, { fontFamily: FUENTE, fontSize: '11px', color: '#9a8a90' }).setOrigin(1, 0.5);
  escena.add.text(680, 50, titulo, { fontFamily: FUENTE, fontSize: '15px', fontStyle: 'bold', color: PAPEL.acento });
}


// ---------- Subrayar en el texto ----------
// Datos: texto (id de TEXTOS), preguntas [{ p, c: [índices correctos], pista }], titulo, clave, atributo, volverA
class SubrayarScene extends Phaser.Scene {
  constructor() { super('subrayar'); }

  init(datos) { this.datos = datos; this.saliendo = false; }

  create() {
    const d = this.datos, t = TEXTOS[d.texto];
    this.preguntas = d.preguntas;
    this.i = 0;
    this.errores = 0;
    this.sel = 0;
    this.fin = false;
    fondoPapel(this, d.titulo || 'Subraya en el texto', t.ref, t.trad);

    // Frases del texto, una debajo de otra; cada una se puede marcar
    this.marcas = this.add.graphics();
    this.cursor = this.add.graphics();
    let y = 88;
    const tam = t.frases.join(' ').length > 1300 ? '15px' : '16px';
    this.frases = t.frases.map((f, i) => {
      const txt = this.add.text(64, y, f, { fontFamily: 'Georgia, serif', fontSize: tam, color: PAPEL.tinta, wordWrap: { width: 552 }, lineSpacing: 4 });
      const zona = this.add.zone(58, y - 3, 564, txt.height + 6).setOrigin(0).setInteractive({ useHandCursor: true });
      zona.on('pointerover', () => { if (!this.fin) { this.sel = i; this.pintar(); } });
      zona.on('pointerdown', () => { this.sel = i; this.elegir(); });
      const caja = { x: 58, y: y - 3, w: 564, h: txt.height + 6, txt, marcada: false, nula: f === '[...]' };
      y += txt.height + 7;
      return caja;
    });

    this.progreso = this.add.text(680, 80, '', { fontFamily: FUENTE, fontSize: '14px', color: '#9a8a90' });
    this.pregunta = this.add.text(680, 108, '', { fontFamily: FUENTE, fontSize: '23px', color: '#f3f4f6', wordWrap: { width: 560 }, lineSpacing: 6 });
    this.comentario = this.add.text(680, 470, '', { fontFamily: FUENTE, fontSize: '18px', color: '#e8c48a', wordWrap: { width: 560 }, lineSpacing: 5 });
    this.ayuda = this.add.text(680, 650, 'Flechas o ratón para elegir · E para subrayar', { fontFamily: FUENTE, fontSize: '14px', color: '#7d7068' });

    this.teclas = this.input.keyboard.createCursorKeys();
    this.teclaE = this.input.keyboard.addKey('E');
    this.teclaIntro = this.input.keyboard.addKey('ENTER');
    this.cameras.main.fadeIn(300);
    this.mostrar();
  }

  mostrar() {
    const q = this.preguntas[this.i];
    this.progreso.setText('PREGUNTA ' + (this.i + 1) + ' DE ' + this.preguntas.length);
    this.pregunta.setText(q.p);
    this.pintar();
  }

  pintar() {
    this.cursor.clear();
    if (this.fin) return;
    const f = this.frases[this.sel];
    this.cursor.lineStyle(2, 0xb9566f, 0.9).strokeRect(f.x, f.y, f.w, f.h);
  }

  elegir() {
    if (this.fin) { this.salir(); return; }
    const f = this.frases[this.sel];
    if (f.nula) return;
    const q = this.preguntas[this.i];
    if (!q.c.includes(this.sel)) {
      this.errores++;
      Sonido.play('fallo');
      this.comentario.setText('No es esa. ' + q.pista);
      this.tweens.add({ targets: f.txt, x: f.txt.x + 4, duration: 50, yoyo: true, repeat: 2 });
      return;
    }
    // Subrayado con rotulador
    Sonido.play('acierto');
    f.marcada = true;
    this.marcas.fillStyle(PAPEL.marca, 0.55).fillRect(f.x + 2, f.y + 2, f.w - 4, f.h - 4);
    this.frases.forEach(o => o.txt.setDepth(1));
    this.comentario.setText('');
    this.i++;
    if (this.i < this.preguntas.length) { this.mostrar(); return; }
    this.fin = true;
    this.pintar();
    this.progreso.setText('HECHO');
    this.pregunta.setText(this.datos.cierre || 'Texto subrayado.');
    this.comentario.setText('Pulsa E para continuar.').setColor('#a6cf7e');
  }

  salir() {
    if (this.saliendo) return;
    this.saliendo = true;
    const aciertos = Math.max(1, this.preguntas.length - Math.floor(this.errores / 2));
    this.cameras.main.fadeOut(400);
    this.cameras.main.once('camerafadeoutcomplete', () => terminarPuzzle(this, aciertos, true));
  }

  update() {
    const J = Phaser.Input.Keyboard.JustDown;
    if (!this.fin) {
      const n = this.frases.length;
      const mover = paso => {
        do { this.sel = (this.sel + paso + n) % n; } while (this.frases[this.sel].nula);
        this.pintar();
      };
      if (J(this.teclas.up)) mover(-1);
      if (J(this.teclas.down)) mover(1);
    }
    if (J(this.teclaE) || J(this.teclaIntro)) this.elegir();
  }
}


// ---------- Ordenar un argumento (hoja rota) ----------
// Datos: pasos [{ paso, texto }] en el orden correcto, titulo, ref, intro, clave, atributo, volverA
class ArgumentoScene extends Phaser.Scene {
  constructor() { super('argumento'); }

  init(datos) { this.datos = datos; this.saliendo = false; }

  create() {
    const d = this.datos;
    this.pasos = d.pasos;
    this.errores = 0;
    this.colocados = this.pasos.map(() => null);
    this.fin = false;
    // Trozos desordenados (que no queden en el orden correcto)
    do { this.orden = Phaser.Utils.Array.Shuffle(this.pasos.map((p, i) => i)); } while (this.orden.every((v, i) => v === i));

    this.add.rectangle(0, 0, 1280, 720, PAPEL.mesa).setOrigin(0);
    this.add.text(40, 30, d.titulo, { fontFamily: FUENTE, fontSize: '15px', fontStyle: 'bold', color: PAPEL.acento });
    this.add.text(40, 56, d.intro, { fontFamily: FUENTE, fontSize: '19px', color: '#f3f4f6', wordWrap: { width: 1200 } });

    // Trozos de papel (izquierda), un poco torcidos
    this.trozos = this.orden.map((idx, k) => {
      const y = 140 + k * 100;
      const c = this.add.container(320, y + 40).setAngle(Phaser.Math.Between(-2, 2));
      const g = this.add.graphics();
      g.fillStyle(0x000000, 0.25).fillRect(-262, -34, 528, 76);
      g.fillStyle(PAPEL.hoja).fillPoints([{ x: -270, y: -40 }, { x: 260, y: -36 }, { x: 266, y: 36 }, { x: -264, y: 40 }], true);
      const t = this.add.text(-245, 0, this.pasos[idx].texto, { fontFamily: 'Georgia, serif', fontSize: '17px', color: PAPEL.tinta, wordWrap: { width: 490 } }).setOrigin(0, 0.5);
      c.add([g, t]);
      const zona = this.add.zone(50, y, 540, 80).setOrigin(0).setInteractive({ useHandCursor: true });
      zona.on('pointerdown', () => this.colocar(k));
      return { c, idx, usado: false, y };
    });

    // Huecos numerados (derecha)
    this.huecos = this.pasos.map((p, i) => {
      const y = 140 + i * 100;
      const g = this.add.graphics();
      const etiqueta = this.add.text(680, y + 2, (i + 1) + '. ' + p.paso, { fontFamily: FUENTE, fontSize: '14px', fontStyle: 'bold', color: '#c9b9a6' });
      const t = this.add.text(690, y + 24, '', { fontFamily: 'Georgia, serif', fontSize: '16px', color: PAPEL.tinta, wordWrap: { width: 540 } });
      const zona = this.add.zone(670, y, 570, 84).setOrigin(0).setInteractive({ useHandCursor: true });
      zona.on('pointerdown', () => this.quitar(i));
      return { g, etiqueta, t, y };
    });

    this.estado = this.add.text(40, 672, 'Haz clic en un trozo para ponerlo en el siguiente hueco. Clic en un hueco para devolverlo.', { fontFamily: FUENTE, fontSize: '16px', color: '#a89a8e' });
    this.teclaE = this.input.keyboard.addKey('E');
    this.teclaIntro = this.input.keyboard.addKey('ENTER');
    this.cameras.main.fadeIn(300);
    this.pintar();
  }

  pintar(resultados = null) {
    this.huecos.forEach((h, i) => {
      h.g.clear();
      const k = this.colocados[i];
      let color = 0x3a332d;
      if (k !== null) color = PAPEL.hoja;
      if (resultados) color = resultados[i] ? 0xd3ecc4 : 0xf3cfcf;
      h.g.fillStyle(color).fillRect(670, h.y, 570, 84);
      h.g.lineStyle(1, 0x6b5d50).strokeRect(670, h.y, 570, 84);
      h.t.setText(k === null ? '' : this.pasos[this.trozos[k].idx].texto);
      h.etiqueta.setColor(k === null ? '#c9b9a6' : '#7a2f45');
    });
    this.trozos.forEach(tr => tr.c.setAlpha(tr.usado ? 0.25 : 1));
  }

  colocar(k) {
    if (this.fin || this.trozos[k].usado) return;
    const hueco = this.colocados.indexOf(null);
    if (hueco < 0) return;
    Sonido.play('papel');
    this.colocados[hueco] = k;
    this.trozos[k].usado = true;
    this.pintar();
    if (this.colocados.indexOf(null) < 0) this.comprobar();
  }

  quitar(i) {
    if (this.fin || this.colocados[i] === null) return;
    this.trozos[this.colocados[i]].usado = false;
    this.colocados[i] = null;
    this.pintar();
  }

  comprobar() {
    const resultados = this.colocados.map((k, i) => this.trozos[k].idx === i);
    this.pintar(resultados);
    if (resultados.every(Boolean)) {
      Sonido.play('acierto');
      this.fin = true;
      this.estado.setText((this.datos.cierre || 'El argumento está completo.') + '   Pulsa E para continuar.').setColor('#a6cf7e');
      return;
    }
    this.errores++;
    Sonido.play('fallo');
    this.estado.setText('Algunos trozos no encajan (en rojo). Vuelven a la mesa: prueba otra vez.').setColor('#e8a0a0');
    this.time.delayedCall(1300, () => {
      this.colocados.forEach((k, i) => {
        if (k !== null && !resultados[i]) { this.trozos[k].usado = false; this.colocados[i] = null; }
      });
      this.pintar();
    });
  }

  update() {
    const J = Phaser.Input.Keyboard.JustDown;
    if (this.fin && (J(this.teclaE) || J(this.teclaIntro)) && !this.saliendo) {
      this.saliendo = true;
      this.cameras.main.fadeOut(400);
      this.cameras.main.once('camerafadeoutcomplete', () => terminarPuzzle(this, Math.max(1, this.pasos.length - this.errores), true));
    }
  }
}
