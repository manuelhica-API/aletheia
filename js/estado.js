// Estado de la partida: guardado, atributos, Tapadera, notas, objetos y contactos

const CLAVE_GUARDADO = 'conspiracion_partida_v1';

// ---------- Contenidos del móvil ----------

// Fichas del cuaderno (app Notas). Se desbloquean al aprenderlas en el juego.
const CONCEPTOS = {
  ontologia: {
    titulo: 'Ontología', grupo: 'Ramas de la filosofía',
    texto: 'Parte de la filosofía que estudia el ser: qué es lo que existe y cuáles son sus rasgos fundamentales. Su pregunta de fondo es «¿qué es lo real?».'
  },
  epistemologia: {
    titulo: 'Epistemología', grupo: 'Ramas de la filosofía',
    texto: 'Teoría del conocimiento. Estudia qué podemos conocer, cómo lo conocemos, con qué criterios distinguimos lo verdadero de lo falso y cuáles son los límites del conocimiento.'
  },
  etica: {
    titulo: 'Ética', grupo: 'Ramas de la filosofía',
    texto: 'Reflexiona sobre el bien y sobre cómo debemos actuar. Examina los valores y las normas morales y busca razones para justificarlos.'
  },
  politica: {
    titulo: 'Política', grupo: 'Ramas de la filosofía',
    texto: 'Reflexiona sobre cómo organizar la vida en común: el poder, la justicia, la ley y qué hace legítimo a un gobierno.'
  },
  autor_platon: {
    titulo: 'Platón', grupo: 'Autores',
    texto: 'Atenas, 427-347 a. C. Discípulo de Sócrates. Distingue entre el mundo sensible, cambiante y engañoso, y el mundo inteligible de las Ideas, eterno y verdadero.'
  },
  autor_descartes: {
    titulo: 'Descartes', grupo: 'Autores',
    texto: 'Francia, 1596-1650. Padre del racionalismo moderno. Busca un método que dé al conocimiento la misma certeza que tienen las matemáticas.'
  },
  autor_nietzsche: {
    titulo: 'Nietzsche', grupo: 'Autores',
    texto: 'Alemania, 1844-1900. Crítico radical de la cultura occidental: de la metafísica, de la moral tradicional y de la idea de una verdad absoluta.'
  },
  autor_ortega: {
    titulo: 'Ortega y Gasset', grupo: 'Autores',
    texto: 'Madrid, 1883-1955. Su filosofía, el raciovitalismo, sitúa la vida de cada persona, siempre en su circunstancia, como la realidad radical.'
  },
  duda_metodica: {
    titulo: 'La duda metódica', grupo: 'Descartes',
    texto: 'Descartes decide dudar de todo lo que pueda ponerse en duda (los sentidos, los razonamientos, incluso si está despierto) para encontrar una verdad tan segura que sirva de fundamento a todo lo demás.'
  },
  sueno_vigilia: {
    titulo: 'El argumento del sueño', grupo: 'Descartes',
    texto: 'En la Meditación primera, Descartes advierte que no hay indicios seguros para distinguir la vigilia del sueño: lo que soñamos puede parecer tan real como lo que vivimos despiertos. Por eso ni siquiera puedo estar seguro de lo que percibo ahora mismo.'
  },
  cera: {
    titulo: 'El trozo de cera', grupo: 'Descartes',
    texto: 'En la Meditación segunda, Descartes acerca un trozo de cera al fuego: cambian su olor, su color, su forma y su sonido, y sin embargo sigue siendo cera. Lo que la cera es no lo captan los sentidos, sino el entendimiento.'
  },
  genio_maligno: {
    titulo: 'El genio maligno', grupo: 'Descartes',
    texto: 'Tercer y más radical nivel de la duda metódica. Descartes supone que podría existir un genio maligno, tan poderoso como engañador, empeñado en engañarle en todo, incluso cuando suma dos más tres. Con él la duda se vuelve universal: nada parece seguro.'
  },
  criterio_verdad: {
    titulo: 'Claridad y distinción', grupo: 'Descartes',
    texto: 'Del cogito sale el criterio de verdad: todo lo que percibo con tanta claridad y distinción como «pienso, luego existo» es verdadero. Claro es lo que está presente a una mente atenta; distinto, lo que está tan separado de lo demás que no se confunde con nada.'
  },
  tres_sustancias: {
    titulo: 'Las tres sustancias', grupo: 'Descartes',
    texto: 'Desde el cogito, Descartes reconstruye la realidad. La sustancia pensante (res cogitans), cuyo atributo es el pensamiento; la sustancia infinita, Dios, cuya idea no puedo haber creado yo y que, por ser perfecto, no me engaña; y la sustancia extensa (res extensa), el mundo material, cuyo atributo es la extensión.'
  },
  metodo: {
    titulo: 'Las cuatro reglas del método', grupo: 'Descartes',
    texto: 'En el Discurso del método (1637), Descartes propone cuatro reglas para no equivocarse. Evidencia: no admitir nada como verdadero si no se conoce con claridad y distinción. Análisis: dividir cada dificultad en tantas partes como sea posible. Síntesis: ir por orden, de lo más simple a lo más complejo. Enumeración: hacer recuentos y revisiones tan completos que no se omita nada.'
  },
  cogito: {
    titulo: 'Pienso, luego existo', grupo: 'Descartes',
    texto: 'Aunque dude de todo, mientras dudo estoy pensando, y si pienso, existo. Es la primera verdad indudable de Descartes: el «cogito».'
  },
  caverna: {
    titulo: 'La alegoría de la caverna', grupo: 'Platón',
    texto: 'En La República, Platón imagina unos prisioneros que solo ven sombras y las toman por la realidad. Salir de la caverna representa el paso del mundo sensible al inteligible: la educación como liberación.'
  },
  dos_mundos: {
    titulo: 'Los dos mundos', grupo: 'Platón',
    texto: 'Dualismo ontológico: Platón duplica la realidad. El mundo sensible, cambiante y aparente, se capta con los sentidos y solo da opinión (doxa). El mundo inteligible de las Ideas, eterno y plenamente real, se capta con la razón y da ciencia (episteme).'
  },
  teoria_ideas: {
    titulo: 'La teoría de las Ideas', grupo: 'Platón',
    texto: 'Además de las cosas bellas o justas existen la Belleza en sí y la Justicia en sí: las Ideas. No son pensamientos en nuestra cabeza, sino realidades únicas, eternas e inmutables que solo capta la inteligencia. En la cúspide está la Idea de Bien.'
  },
  participacion: {
    titulo: 'Participación e imitación', grupo: 'Platón',
    texto: 'Las cosas del mundo sensible son copias de las Ideas: participan de ellas y las imitan. Una cosa es bella porque participa de la Idea de Belleza, y por eso podemos decir que lo es.'
  },
  linea: {
    titulo: 'La línea dividida', grupo: 'Platón',
    texto: 'Platón ordena el conocimiento en cuatro grados. En el mundo sensible, la opinión: imaginación (eikasia), que capta sombras y reflejos, y creencia (pistis), que capta las cosas. En el inteligible, la ciencia: pensamiento discursivo (dianoia), el de las matemáticas, que aún se apoya en figuras, e inteligencia (noesis), que capta las Ideas mismas por la dialéctica.'
  },
  doxa_episteme: {
    titulo: 'Opinión y ciencia', grupo: 'Platón',
    texto: 'La opinión (doxa) se refiere al mundo sensible: es cambiante y puede ser verdadera o falsa. La ciencia (episteme) se refiere a las Ideas: es universal, necesaria e inmutable, y solo la alcanza la razón.'
  },
  reminiscencia: {
    titulo: 'La reminiscencia', grupo: 'Platón',
    texto: 'Conocer es recordar (anámnesis). El alma, antes de unirse al cuerpo, contempló las Ideas; al nacer las olvida, y las cosas sensibles le ayudan a recordarlas. En el Menón, Sócrates lleva a un esclavo sin estudios a descubrir cómo duplicar un cuadrado solo haciéndole preguntas.'
  },
  idea_bien: {
    titulo: 'La Idea de Bien', grupo: 'Platón',
    texto: 'La Idea suprema, en la cúspide del mundo inteligible. Platón la compara con el sol: igual que el sol hace visibles las cosas y les da vida, el Bien hace cognoscibles las Ideas y les da el ser. Quien la conoce está preparado para gobernar, y debe volver a la caverna para liberar a los demás.'
  },
  alma_tripartita: {
    titulo: 'El alma tripartita', grupo: 'Platón',
    texto: 'En el mito del carro alado (Fedro), el alma es un auriga con dos caballos. El caballo negro es el alma concupiscible (deseos, placer). El blanco es el alma irascible (ánimo, coraje). El auriga es el alma racional, que debe guiar a los dos. Cada parte tiene su virtud: templanza, fortaleza y prudencia.'
  },
  justicia_platon: {
    titulo: 'La justicia', grupo: 'Platón',
    texto: 'La justicia es la armonía: que cada parte haga lo que le corresponde, con la razón al mando. En el Estado ideal pasa igual: productores (templanza), guardianes (fortaleza) y gobernantes-filósofos (prudencia). El Estado justo es como un alma justa en grande.'
  },
  giges: {
    titulo: 'El anillo de Giges', grupo: 'Platón',
    texto: 'En la República, Glaucón cuenta la historia de un pastor que encuentra un anillo que le vuelve invisible, y lo usa para hacer lo que quiere. La pregunta: ¿alguien sería justo si nadie pudiera verle? Para Platón, sí: la justicia es buena en sí misma, porque es la salud del alma, no solo por su reputación.'
  },
  recuerdo_2: {
    titulo: 'Recuerdo: la foto de grupo', grupo: 'Recuerdos',
    texto: 'La azotea llena de gente. Alguien grita: «¡Los de 2.º B, todos juntos!». Yo estoy en esa foto. Pero no consigo ver mi cara.'
  },
  comentario_pau: {
    titulo: 'El comentario en la PAU', grupo: 'Técnicas',
    texto: 'Tres cuestiones. 1: identificar y explicar las ideas y el problema filosófico del texto (dónde está la idea principal). 2: relacionarlas con la filosofía del autor, enlazando con la 1 y en orden (en Platón: ontología, epistemología, antropología, ética y política, y una conclusión breve con la línea o la caverna). 3: comparar el problema con una corriente de otra época y confrontarlo con un autor de esa época.'
  },
  recuerdo_3: {
    titulo: 'Recuerdo: el examen', grupo: 'Recuerdos',
    texto: 'Un examen corregido a lápiz, con mi nombre de verdad. Alguien me lo devuelve: «Te has dejado la conclusión. Como siempre». Hace dos años. 2.º B. Marín. Yo estuve aquí.'
  },
  recuerdo_1: {
    titulo: 'Recuerdo: la tiza', grupo: 'Recuerdos',
    texto: 'Una tiza en mi mano, el mismo cuadrado en el suelo del patio. Alguien detrás de mí dice: «No te lo enseño. Lo recuerdas». No sé cuándo pasó. Pero pasó.'
  },
  perspectivismo: {
    titulo: 'Perspectivismo', grupo: 'Nietzsche',
    texto: 'Para Nietzsche no hay un punto de vista absoluto desde el que conocer el mundo: todo conocimiento es una interpretación hecha desde una perspectiva vital. «No hay hechos, solo interpretaciones.»'
  },
  circunstancia: {
    titulo: 'Yo soy yo y mi circunstancia', grupo: 'Ortega y Gasset',
    texto: 'La frase completa, de Meditaciones del Quijote (1914), sigue: «y si no la salvo a ella no me salvo yo». La persona es inseparable de su entorno: vivir es estar en una circunstancia y tener que decidir en ella.'
  },
  comentario: {
    titulo: 'Cómo comentar un texto', grupo: 'Técnicas',
    texto: 'Un buen comentario identifica el tema del texto y la tesis del autor, explica su estructura y sus conceptos clave y lo relaciona con el conjunto de su pensamiento.'
  },
  disertacion: {
    titulo: 'Cómo construir una disertación', grupo: 'Técnicas',
    texto: 'Plantea el problema y defiende una tesis; apóyala con argumentos; recoge una objeción y respóndela; termina con una conclusión que retome la tesis. Una disertación de unas 400 palabras sigue este esqueleto.'
  },
  muerte_dios: {
    titulo: 'La muerte de Dios', grupo: 'Nietzsche',
    texto: 'En La gaya ciencia (§125, el hombre loco) Nietzsche anuncia que «Dios ha muerto»: la fe en el Dios cristiano ya no se sostiene. Y con Dios cae todo lo que se apoyaba en él: el mundo suprasensible, la verdad absoluta y los valores de la moral occidental. «Dios» es el nombre de todos esos ídolos.'
  },
  nihilismo: {
    titulo: 'Nihilismo', grupo: 'Nietzsche',
    texto: 'Lo que viene tras la muerte de Dios: los valores supremos pierden su valor y parece que nada tiene sentido («¿No estamos vagando como a través de una nada infinita?»). El nihilismo pasivo se queda en la desesperación o busca nuevos dioses; el activo destruye los viejos valores para crear otros nuevos.'
  },
  verdad_vida: {
    titulo: 'Verdad y vida (§110)', grupo: 'Nietzsche',
    texto: 'Las primeras «verdades» fueron errores útiles para sobrevivir: que hay cosas iguales, sustancias, cuerpos, una voluntad libre. La verdad llegó muy tarde y es la forma más débil del conocimiento: la fuerza de una creencia está en su antigüedad y en que sirve para vivir, no en que sea verdadera.'
  },
  razon_lenguaje: {
    titulo: 'La razón en el lenguaje', grupo: 'Nietzsche',
    texto: 'La razón introduce en el mundo unidad, identidad, sustancia, causa y ser. Lo hace a través del lenguaje: la gramática ve en todas partes un sujeto que actúa y cree que el «yo» es una sustancia. «Temo que no vamos a desembarazarnos de Dios porque continuamos creyendo en la gramática.»'
  },
  egipticismo: {
    titulo: 'Momias conceptuales', grupo: 'Nietzsche',
    texto: 'Crepúsculo de los ídolos, «La razón en la filosofía»: los filósofos odian el devenir y momifican lo que tocan, lo sacan del tiempo para hacerlo eterno («egipticismo»). La muerte, el cambio y la vejez les parecen objeciones, y culpan a los sentidos de engañarnos sobre un «mundo verdadero».'
  },
  sentidos_nietzsche: {
    titulo: 'Los sentidos no mienten', grupo: 'Nietzsche',
    texto: 'Contra casi toda la filosofía (salvo Heráclito), Nietzsche defiende a los sentidos: muestran el devenir, el cambio, el perecer, y no mienten. La mentira la pone la razón al hablar de unidad, sustancia y duración. Solo hay ciencia en la medida en que aceptamos el testimonio de los sentidos.'
  },
  mundo_verdadero: {
    titulo: 'Mundo verdadero y mundo aparente', grupo: 'Nietzsche',
    texto: 'El «mundo aparente», el que muestran los sentidos, es el único. El «mundo verdadero» (las Ideas de Platón, el más allá cristiano, la cosa en sí de Kant) es un añadido mentiroso, indemostrable, construido con los rasgos de la nada. Inventarlo es una venganza contra la vida, un síntoma de décadence.'
  },
  lo_conocido: {
    titulo: 'Lo conocido es lo acostumbrado (§355)', grupo: 'Nietzsche',
    texto: 'Conocer, para el pueblo y para los filósofos, es reducir lo desconocido a algo conocido. Detrás está el miedo a lo extraño y la búsqueda de seguridad. Pero lo conocido es lo acostumbrado, y lo acostumbrado es lo más difícil de ver como problema.'
  },
  espiritus_libres: {
    titulo: 'Espíritus libres (§343)', grupo: 'Nietzsche',
    texto: 'La mayoría no ha entendido lo que significa la muerte de Dios. Los pocos «espíritus libres» la viven como una aurora: el horizonte vuelve a estar libre, «nuestras naves pueden otra vez zarpar», el mar está abierto. Es la hora de crear valores nuevos que digan sí a la vida.'
  },
  martillo: {
    titulo: 'La filosofía del martillo', grupo: 'Nietzsche',
    texto: 'Crepúsculo de los ídolos lleva por subtítulo «Cómo se filosofa con el martillo». Nietzsche golpea los conceptos e ídolos de la cultura occidental para mostrar que están huecos. Destruir es solo el primer paso: después hay que crear.'
  },
  // ---------- Ortega ----------
  perspectiva_ortega: {
    titulo: 'La doctrina del punto de vista', grupo: 'Ortega',
    texto: 'Toda realidad se ve desde una perspectiva, y la perspectiva no la deforma: la organiza. Dos personas que miran el mismo paisaje desde sitios distintos ven cosas distintas, y las dos ven algo real. La verdad integral se consigue juntando las perspectivas.'
  },
  racionalismo_relativismo: {
    titulo: 'Ni racionalismo ni relativismo', grupo: 'Ortega',
    texto: 'El racionalismo, para salvar la verdad, renuncia a la vida: inventa un sujeto puro, igual en todas las épocas. El relativismo, para salvar la vida, renuncia a la verdad: cada uno tendría la suya. Ortega rechaza los dos.'
  },
  realidad_radical: {
    titulo: 'La vida, realidad radical', grupo: 'Ortega',
    texto: 'Para el realismo lo primero son las cosas; para el idealismo de Descartes, el yo que piensa. Para Ortega, lo primero es la vida de cada uno, que incluye al yo y al mundo a la vez. Frente al «pienso, luego existo»: «vivo, luego existo».'
  },
  circunstancia: {
    titulo: 'Yo soy yo y mi circunstancia', grupo: 'Ortega',
    texto: 'La circunstancia es el mundo en cuanto me afecta: lo que me ha tocado vivir, aquí y ahora, y que no elijo. Pero dentro de ella siempre hay un margen para decidir. «Yo soy yo y mi circunstancia, y si no la salvo a ella no me salvo yo».'
  }
};

// Objetos de la mochila
const OBJETOS = {
  dossier: { nombre: 'Dossier de Marín', texto: 'Fragmentos de los apuntes del profesor. Te lo dio Irene.' },
  tarjeta: { nombre: 'Tarjeta de acceso', texto: 'Abre las puertas de NEXUS. Y quizá alguna más.' },
  movil_empresa: { nombre: 'Móvil de empresa', texto: 'Solo para hablar con NEXUS. Por ahora no ha sonado.' },
  apuntes: { nombre: 'Apuntes de Filosofía', texto: 'Historia de la Filosofía, de M. Higueras y J. M. Jiménez. No recuerdas haberlos traído.' },
  usb: { nombre: 'USB', texto: 'Herramientas, Platón, Descartes, Nietzsche y Ortega. Y una nota a lápiz.' },
  lista_clase: { nombre: 'Lista de 2.º B', texto: 'Olvidada en la impresora. Tus futuros compañeros, con una nota a mano: «Carla Méndez, delegada». Y, al final, un nombre añadido a bolígrafo con un número: 214.' },
  carpeta_b03: { nombre: 'Carpeta B-03', texto: 'La ficha de Tomás como alumno de 2.º B. Una nota de Marín a lápiz: «Vino a espiar y se quedó a aprender. Lástima que se lo llevaran».' },
  nota_taquilla2: { nombre: 'Segunda nota de la taquilla', texto: '«El que ha visto el sol ya no mira igual las sombras. Cuidado con lo que cuentas.» Misma letra, a lápiz.' },
  nota_taquilla: { nombre: 'Nota de la taquilla', texto: 'Estaba dentro de tu taquilla. A lápiz, con la misma letra que la nota del USB.' },
  foto_recepcion: { nombre: 'Foto de la pantalla de Lucas', texto: 'La hoja de becarios de ATLAS. Junto a tu nombre: «Perfil manejable. Sin vínculos con el centro». En otra pestaña, el piloto de 2.º B: el profesor J. Marín «no colabora» y el consentimiento de las familias está pendiente.' },
  libro_meditaciones: { nombre: 'Meditaciones metafísicas', texto: 'Ejemplar de la biblioteca. En el margen de la Meditación primera, a lápiz, alguien ha escrito una palabra: «Eco».' },
  tarjeta_tomas: { nombre: 'Tarjeta de Tomás', texto: 'Abre la planta -1 de NEXUS. Tomás te la dio sin decir nada más.' },
  carta_trampa: { nombre: 'La carta trampa', texto: 'Una carta escrita a mano: «Ahora mismo estoy dudando». Ninguna duda la tumba. Nico dice que Marín la explica en la azotea.' },
  vidrio_cobalto: { nombre: 'Vidrio de cobalto', texto: 'Un cristal azul del laboratorio. Absorbe el amarillo del sodio y deja ver lo que había detrás.' },
  martillo_reflejos: { nombre: 'Martillo de reflejos', texto: 'Estaba en la caja de Marín, con una etiqueta: «Ausculta los ídolos. Los huecos suenan».' },
  nota_marin_c3: { nombre: 'Nota de Marín', texto: '«No te dejo respuestas. Te dejo preguntas. Cuando muere un dios, ¿qué hace la gente? Buscar otro.»' },
  llave_archivo: { nombre: 'Llave del archivo', texto: 'La llave del sótano del instituto. Te la dio Lucía Ferrer, de parte de Marín.' },
  expediente_eco: { nombre: 'Expediente de Eco', texto: '2.º B, hace dos años. La foto, arrancada. Las redacciones, firmadas «Eco», con una letra que conoces demasiado bien.' },
  autorizacion_excursion: { nombre: 'Autorización de la excursión', texto: 'Salida de Historia a la sierra con Inés Navarro. «Traed agua, gorra y los ojos abiertos».' },
  tarjeta_cafe: { nombre: 'Tarjeta del café', texto: 'Una tarjeta de un café-librería del centro. Por detrás, a lápiz: «Esta tarde, a las seis. Ven solo». —J. M.' },
  libreta: { nombre: 'Libreta negra', texto: 'Tiene las iniciales I. S. en la tapa. En la primera página, una sola palabra subrayada: «Eco».' }
};

// Contactos (se añaden al hablar con cada personaje)
const CONTACTOS = {
  lucas: { nombre: 'Lucas Ferrer', texto: 'Recursos Humanos de NEXUS. Amable, siempre con prisa.', rel: 'Lucas' },
  irene: { nombre: 'Irene Solar', texto: 'Jefa de proyecto en NEXUS. Te ha encargado la misión.', rel: 'Irene' },
  tomas: { nombre: 'Tomás', texto: 'Becario veterano de NEXUS. Sabe más de lo que dice.', rel: 'Tomas' },
  marcos: { nombre: 'Marcos', texto: 'Técnico de documentos de NEXUS. Te dio tu nueva identidad.' },
  marin: { nombre: 'Julián Marín', texto: 'Profesor de Historia de la Filosofía de 2.º B. Sabe de ti más de lo que debería.', rel: 'Marin' },
  carla: { nombre: 'Carla Méndez', texto: 'Delegada de 2.º B. Cree recordarte del año pasado.', rel: 'Carla' },
  elena: { nombre: 'Elena Robles', texto: 'Profesora de Física y Química. En su laboratorio no se le pregunta nada a ATLAS.', rel: 'Elena' },
  dani: { nombre: 'Dani', texto: 'Compañero de 2.º B. Le encanta reírse de los demás.', rel: 'Dani' },
  lucia: { nombre: 'Lucía Ferrer', texto: 'Profesora de Lengua. Amiga de Marín. Cree que la gramática esconde más de lo que parece.', rel: 'Lucia' },
  ines: { nombre: 'Inés Navarro', texto: 'Profesora de Historia. Sostiene que un paisaje es un libro de historia que se lee con los pies.', rel: 'Ines' }
};

const ATRIBUTOS = [
  { id: 'teoria', nombre: 'Teoría', texto: 'Saber qué dice cada autor.' },
  { id: 'comentario', nombre: 'Comentario', texto: 'Leer e interpretar un texto filosófico.' },
  { id: 'disertacion', nombre: 'Disertación', texto: 'Construir un argumento propio.' },
  { id: 'ingenio', nombre: 'Ingenio', texto: 'Resolver los enigmas de la historia.' },
  { id: 'memoria', nombre: 'Memoria', texto: 'Recordar lo que lees en tus notas.' }
];

// ---------- Funciones de estado (reciben el registro del juego) ----------
const Estado = {

  // Guardado en el navegador
  guardar(registro, escena) {
    try {
      localStorage.setItem(CLAVE_GUARDADO, JSON.stringify({ escena, datos: registro.getAll(), fecha: Date.now() }));
    } catch (e) { /* sin almacenamiento disponible: se juega sin guardar */ }
  },

  cargar() {
    try { return JSON.parse(localStorage.getItem(CLAVE_GUARDADO)); } catch (e) { return null; }
  },

  borrar() {
    try { localStorage.removeItem(CLAVE_GUARDADO); } catch (e) { /* nada */ }
  },

  // Listas guardadas en el registro
  lista(registro, clave) { return (registro.get(clave) || []).slice(); },

  quitarDeLista(registro, clave, valor) {
    registro.set(clave, Estado.lista(registro, clave).filter(v => v !== valor));
  },

  anadirALista(registro, clave, valor) {
    const l = Estado.lista(registro, clave);
    if (l.includes(valor)) return false;
    l.push(valor);
    registro.set(clave, l);
    return true;
  },

  // Avisos pendientes (se muestran al volver a una escena)
  // Cosas nuevas sin mirar en el móvil, por app (notas, textos, mochila, contactos, apuntes)
  marcarNuevo(registro, app, id) { Estado.anadirALista(registro, 'nuevo_' + app, id); },
  quitarNuevo(registro, app, id) {
    if (Estado.lista(registro, 'nuevo_' + app).includes(id)) Estado.quitarDeLista(registro, 'nuevo_' + app, id);
  },
  esNuevo(registro, app, id) { return Estado.lista(registro, 'nuevo_' + app).includes(id); },
  sinLeer(registro, app) {
    if (app === 'notas') return Notas.nuevas(registro).length;   // hasta que se archivan y se responde la pregunta
    if (app === 'apuntes') return Estudio.pendientes(registro);   // lecciones por hacer
    // Solo cuenta lo que de verdad se ve en la app: un objeto que ya no está en la mochila
    // (o un texto que no sale en la lista) no debe dejar una burbuja que no se puede quitar
    const nuevos = Estado.lista(registro, 'nuevo_' + app);
    const visibles = {
      mochila: id => Estado.lista(registro, 'objetos').includes(id) && typeof OBJETOS !== 'undefined' && OBJETOS[id],
      textos: id => Estado.lista(registro, 'textos').includes(id) && typeof ORDEN_TEXTOS !== 'undefined' && ORDEN_TEXTOS.includes(id),
      contactos: id => Estado.lista(registro, 'contactos').includes(id)
    }[app];
    return visibles ? nuevos.filter(visibles).length : nuevos.length;
  },
  totalSinLeer(registro) {
    return ['notas', 'textos', 'mochila', 'contactos', 'apuntes'].reduce((n, app) => n + Estado.sinLeer(registro, app), 0);
  },

  avisar(registro, texto) { const l = Estado.lista(registro, 'avisos'); l.push(texto); registro.set('avisos', l); },

  // Atributos: nota de 0 a 10
  nota(registro, id) { return registro.get('nota_' + id) || 0; },

  sumarNota(registro, id, puntos) {
    if (puntos <= 0) return;
    const nueva = Math.min(10, Estado.nota(registro, id) + puntos);
    registro.set('nota_' + id, Math.round(nueva * 10) / 10);
    const a = ATRIBUTOS.find(x => x.id === id);
    Estado.avisar(registro, '+' + String(puntos).replace('.', ',') + ' ' + (a ? a.nombre : id));
  },

  // Tapadera: de 0 a 100
  tapadera(registro) { const t = registro.get('tapadera'); return t === undefined ? 80 : t; },

  cambiarTapadera(registro, puntos) {
    const t = Phaser.Math.Clamp(Estado.tapadera(registro) + puntos, 0, 100);
    registro.set('tapadera', t);
    Estado.avisar(registro, 'Tapadera ' + (puntos > 0 ? '+' : '') + puntos);
  },

  estadoTapadera(t) {
    if (t >= 70) return 'Sólida';
    if (t >= 40) return 'En riesgo';
    return 'Comprometida';
  },

  // Relación con un personaje, en palabras
  relacion(registro, contacto) {
    if (contacto === 'carla' && registro.get('carlaSospecha')) return 'Desconfía de ti';
    const c = CONTACTOS[contacto];
    if (!c || !c.rel) return 'Neutral';
    const r = registro.get('rel' + c.rel) || 0;
    if (r >= 1) return 'Buena';
    if (r <= -1) return 'Tensa';
    return 'Neutral';
  }
};
