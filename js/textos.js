// Textos de la PAU (Platón): fragmentos del Fedón y de la República VI
// Traducciones de los textos de la PAU de Andalucía, tal como aparecen en los apuntes de Preparación PAU.
// Se coleccionan en la app «Textos» del móvil y se trabajan en dos puzles de papel:
//   SubrayarScene: leer y marcar la frase que responde a cada pregunta
//   ArgumentoScene: ordenar los trozos de una hoja rota (los pasos de un argumento)

const TRAD_REP = 'Trad. de C. Eggers Lan';
const TRAD_FEDON = 'Trad. de C. García Gual';
const TRAD_DISCURSO = 'Trad. de G. Quintás Alonso';
const TRAD_MEDITACIONES = 'Trad. de V. Peña';
const TRAD_GAYA = 'Trad. de C. Crego y G. Groot';
const TRAD_CREPUSCULO = 'Trad. de A. Sánchez Pascual';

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
  },
  niet_110: {
    titulo: "El origen del conocimiento", ref: "La gaya ciencia, §110", trad: TRAD_GAYA, autor: 'Nietzsche',
    frases: [
      "§110. El origen del conocimiento.",
      "– Durante lapsos tremendos, el intelecto no producía más que errores; algunos de ellos resultaban útiles y beneficiosos para la conservación de la especie: quien los encontraba, o los heredaba, contaba con ventajas en su lucha por sí mismo y su prole.",
      "Tales erróneos artículos de fe, que se transmitían de generación en generación y que finalmente llegaban a ser algo así como parte integrante del acervo humano, son por ejemplo los siguientes: que hay cosas perdurables, que hay cosas idénticas, que hay cosas, sustancias, cuerpos, que una cosa es tal como aparece, que nuestra voluntad es libre, que lo que para mí es bueno es bueno en sí.",
      "Solo en una etapa muy tardía surgieron los que negaron y pusieron en duda tales proposiciones.",
      "Solo muy tarde se presentó la verdad, como la forma más precaria del conocimiento.",
      "Parecía que con ella no fuera posible vivir, nuestro organismo estaba ajustado a lo contrario de ella: todas sus funciones superiores, las percepciones sensibles y, en un plano general, todas las sensaciones, de cualquier tipo, funcionaban con arreglo a esos antiquísimos y asimilados errores fundamentales.",
      "Aún más, esas proposiciones incluso dentro del conocimiento llegaron a ser las normas según las cuales se valoraba «verdadero» y «falso»",
      "–extendiendo su imperio hasta las esferas más apartadas de la lógica pura.",
      "Entonces: la fuerza de los conocimientos no reside en su grado de verdad, sino en su antigüedad, en su asimilación, en su carácter de condición vital.",
      "Cuando parecía surgir un conflicto entre la vida y el conocimiento, nunca se luchaba seriamente: se consideraba una locura negar y dudar.",
      "Los pensadores excepcionales tales como los eleáticos, que, no obstante, establecían y proclamaban las antítesis de los errores naturales, creían que era posible vivir esta antítesis; inventaban al sabio, como hombre de concepción inmutable, impersonal y universal, que era uno y todo a un tiempo, con una capacidad específica para ese conocimiento opuesto; opinaban que su conocimiento era al mismo tiempo principio de vida.",
      "Mas para poder afirmar todo esto, tenían que engañarse sobre su propia situación: tenían que atribuirse impersonalidad y duración sin cambio, interpretar mal la esencia del cognoscente, negar la fuerza de los impulsos en el conocimiento y, en un plano general, concebir la razón como actividad completamente libre que tenía su raíz en sí misma.",
      "Cerraban los ojos ante el hecho de que también ellos habían llegado a sus proposiciones contradiciéndolo imperante por el ansia de reposo o de posesión exclusiva o de dominio. […]"
    ],
    claves: [
      ["Errores útiles", "Las primeras «verdades» fueron errores que ayudaban a sobrevivir: que hay cosas iguales, sustancias, cuerpos."],
      ["Verdad y vida", "La fuerza de un conocimiento no está en su verdad, sino en su antigüedad y en que sirve para vivir."],
      ["Los eleáticos", "Los filósofos del ser inmutable creyeron poder vivir contra esos errores, y tuvieron que engañarse."]
    ]
  },
  niet_125: {
    titulo: "El hombre loco", ref: "La gaya ciencia, §125", trad: TRAD_GAYA, autor: 'Nietzsche',
    frases: [
      "§125. El hombre loco. — “¿No habéis oído hablar de aquel hombre loco que en pleno día encendió una linterna, fue corriendo a la plaza y gritó sin cesar: «¡Busco a Dios! ¡Busco a Dios!?»",
      "Como en aquellos momentos estaban allí reunidos muchos de los que no creían en Dios, provocó gran regocijo.",
      "¿Es que se ha perdido?, dijo uno.",
      "¿Es que se ha extraviado como un niño?, dijo otro. ¿O se está escondiendo? ¿Es que nos tiene miedo? ¿Se ha embarcado? ¿Emigrado?",
      "— así gritaron y rieron a coro.",
      "El hombre loco saltó hacia ellos y los fulminó con la mirada.",
      "«¿Dónde se ha ido Dios?», gritó. «¡Os lo voy a decir!",
      "¡Lo hemos matado, vosotros y yo!",
      "¡Todos nosotros somos sus asesinos!",
      "Pero, ¿cómo hemos hecho esto?",
      "¿Cómo pudimos vaciar el mar?",
      "¿Quién nos dio la esponja para borrar todo el horizonte?",
      "¿Qué hicimos al desatar esta Tierra de su Sol?",
      "¿Hacia dónde va ella ahora? ¿Adónde vamos?",
      "¿Alejándonos de todos los soles?",
      "¿No estamos cayendo continuamente?",
      "¿Hacia atrás, hacia un lado, hacia delante, hacia todos los lados?",
      "¿Existe todavía un arriba y un abajo?",
      "¿No estamos vagando como a través de una nada infinita?",
      "¿No nos roza el soplo del vacío?",
      "¿No hace ahora más frío que antes?",
      "¿No cae constantemente la noche, y cada vez más noche?",
      "¿No es preciso, ahora, encender linternas en pleno día?",
      "¿No oímos aún nada del ruido de los sepultureros que entierran a Dios?",
      "¿No percibimos aún nada de la podredumbre divina?",
      "— ¡también los dioses se pudren! ¡Dios ha muerto! ¡Dios sigue muerto!",
      "¡Y nosotros lo hemos matado!",
      "¿Cómo podemos consolarnos, asesinos de asesinos?",
      "Lo más santo y poderoso que ha habido en el mundo se ha desangrado bajo nuestros cuchillos, — ¿quién nos limpia de esta sangre?",
      "¿Con qué agua podríamos limpiarnos?",
      "¿Qué fiestas expiatorias, qué juegos sagrados tendremos que inventar?",
      "La grandeza de este acto, ¿no es demasiado grande para nosotros?",
      "¿No hemos de convertirnos nosotros mismos en dioses para aparecer dignos de él?",
      "¡Jamás ha habido acto más grande y todos los que nazcan después de nosotros pertenecerán por obra de este acto a una historia más grande que toda historia hasta ahora habida!»",
      "Entonces se calló el hombre loco, mirando de nuevo a sus oyentes: también estos callaron, mirándolo extrañados.",
      "Al fin él arrojó al suelo su linterna, así que se rompió en pedazos y se apagó.",
      "«Llego demasiado pronto», dijo luego.",
      "«Este acontecimiento tremendo está todavía en camino, — no ha llegado aún hasta los oídos de los hombres.",
      "El rayo y el trueno requieren tiempo, la luz de los astros requiere tiempo, los actos requieren tiempo, aún después de cometidos, para ser vistos y oídos.",
      "Este acto para ellos está todavía más lejos que los astros más lejanos — ¡y sin embargo, han sido ellos quienes lo cometieron!»",
      "— Se cuenta que ese mismo día el hombre loco penetró en varias iglesias y en ellas entonó su requiem aeternam deo, y que cada vez que lo expulsaron y le pidieron cuentas se limitó a replicar: «¿qué entonces son aún estas iglesias sino las tumbas y monumentos fúnebres de Dios?»"
    ],
    claves: [
      ["Dios ha muerto", "Se derrumba el fundamento de todos los valores de Occidente: Dios, el Bien, la verdad absoluta."],
      ["La linterna", "En pleno día hace falta luz: sin Dios ya no hay sol que oriente."],
      ["Llego demasiado pronto", "La gente aún no ha entendido lo que ha pasado: el nihilismo todavía está en camino."]
    ]
  },
  niet_343: {
    titulo: "Como está nuestra alegría", ref: "La gaya ciencia, §343", trad: TRAD_GAYA, autor: 'Nietzsche',
    frases: [
      "§ 343. Como está nuestra alegría.",
      "El más grande de los acontecimientos recientes —que «Dios ha muerto», que la creencia en el Dios cristiano se ha desacreditado— empieza ya a proyectar sus primeras sombras sobre Europa.",
      "A los pocos, por lo menos, cuya mirada, cuya suspicacia en la mirada, es lo suficientemente aguda y sutil para este espectáculo, les parece que se hubiera puesto algún sol, que alguna inveterada y profunda confianza se hubiera trocado en duda: nuestro viejo mundo se le aparece forzosamente cada día más vespertino, más receloso, más extraño, «más viejo».",
      "Pero se puede decir en general: que el acontecimiento mismo es demasiado grande, demasiado remoto, demasiado apartado de la capacidad de comprensión de los muchos como para que pueda decirse que la noticia de ello ya ha llegado; y menos aún que muchos sepan lo que en efecto resultará de ello —y cuántas cosas, una vez socavada esa fe, tendrán que desmoronarse por estar fundamentadas sobre ella, adosadas a ella, trabadas con ella: por ejemplo, toda nuestra moral europea.",
      "Esa larga plenitud y sucesión de demolición, destrucción, hundimiento y cambio que ahora se avecina: ¿quién lo adivina hoy por hoy suficientemente para tener que ser el predicador y pregonero de esta pavorosa lógica de terror, el profeta de un ensombrecimiento y eclipse tal como probablemente jamás lo ha presenciado la tierra?...",
      "Hasta nosotros, descifradores natos, de enigmas que esperamos, por así decirlo, en las montañas colocados entre el hoy y el mañana y encajonados en la contradicción entre el hoy y el mañana, nosotros, primogénitos y prematuros del siglo futuro, que en rigor debiéramos ya percibir las sombras que no tardarán en volver a Europa: ¿cómo se explica que hasta nosotros aguardemos su advenimiento sin interés por este ensombrecimiento, sobre todo sin preocupación ni temor por nosotros mismos?",
      "Será que nos hallamos todavía demasiado sujetos a las consecuencias inmediatas de este acontecimiento ─y estas consecuencias inmediatas, sus consecuencias para nosotros no son, contrariamente a lo que pudiera acaso suponerse, en manera alguna tristes y ensombrecedoras, sino muy al contrario como una especie nueva, difícil de definir, de luz, ventura, alivio, alegría, aliento, aurora...",
      "En efecto, los filósofos y «espíritus libres», al enterarnos de que «ha muerto el viejo Dios», nos sentimos como iluminados por una aurora nueva; con el corazón henchido de gratitud, maravilla, presentimiento y expectación ─ por fin el horizonte se nos aparece otra vez libre, aunque no esté aclarado, por fin nuestras naves pueden otra vez zarpar, desafiando cualquier peligro, toda aventura del cognoscente está otra vez permitida, el mar, nuestro mar, está otra vez abierto, tal vez no haya habido jamás mar tan abierto."
    ],
    claves: [
      ["Primeras sombras", "La muerte de Dios trae el nihilismo: caerá todo lo que se apoyaba en él, como la moral europea."],
      ["Los muchos y los pocos", "La mayoría no entiende lo ocurrido; solo los espíritus libres lo ven."],
      ["Mar abierto", "Para los espíritus libres es una aurora: se pueden crear valores nuevos."]
    ]
  },
  niet_355: {
    titulo: "Lo conocido", ref: "La gaya ciencia, §355", trad: TRAD_GAYA, autor: 'Nietzsche',
    frases: [
      "§ 355. El origen de nuestro concepto de «conocimiento».",
      "— Tomo esta explicación de la calle; oí a alguien del pueblo decir que «él me ha conocido»—: entonces me pregunté: ¿qué entiende el pueblo, en definitiva, por conocimiento?",
      "¿qué quiere cuando quiere «conocimiento»?",
      "Nada más que esto: algo desconocido debe ser reducido a algo conocido.",
      "Y los filósofos — ¿hemos entendido, en rigor, más por el conocimiento?",
      "Lo conocido, quiere decir: aquello a que estamos acostumbrados, así que ya no nos sorprendemos de eso, nuestra rutina diaria, alguna regla a la que estamos atados, todo aquello con que nos sentimos familiarizados —¿cómo?, ¿no es nuestra necesidad de conocimiento precisamente esta necesidad de lo conocido, la voluntad de descubrir en medio de todo lo extraño, lo insólito y problemático algo que ya no nos inquiete?",
      "¿No será el instinto del miedo lo que nos impulsa al conocimiento?",
      "¿No será la exultación del cognoscente la exultación de la sensación de la seguridad recuperada?…",
      "Tal filósofo creía «conocido» el mundo al haberlo reducido a la «idea»: ay, ¿no sería porque la «idea» le era tan conocida, tan familiar?, ¿porque la idea ya no le daba tanto miedo?",
      "— ¡Qué contentadizos son los cognoscentes!",
      "¡No hay más que ver sus principios y sus soluciones de los enigmas del mundo!",
      "¡Cuán contentos se ponen no bien encuentran en las cosas, debajo de las cosas y detrás de las cosas algo que desgraciadamente nos es harto conocido, por ejemplo nuestro unoporuno o nuestra lógica o nuestra voluntad y deseo!",
      "Pues «lo que es conocido es reconocido»: en eso están de acuerdo.",
      "Hasta los más cautelosos de ellos opinan que lo conocido por lo menos es más fácilmente reconocible que lo ajeno; así, por ejemplo, se exige metódicamente partir del «mundo interior», de los hechos de la conciencia»",
      "¡porque este sería el mundo que nos es más conocido! ¡Error de los errores!",
      "Lo conocido es lo acostumbrado; y lo acostumbrado es lo más difícil de «reconocer», es decir, de verlo como problema, vale decir, como cosa ajena, lejana, «exterior a nosotros»…",
      "La gran seguridad de las ciencias naturales, en comparación con la psicología y crítica de los elementos de conciencia —ciencias innaturales, casi pudiera decirse—, se basa precisamente en el hecho de que toman como objeto lo ajeno; mientras que es algo que casi incurre en lo contradictorio y en el absurdo el querer tomar lo no ajeno como objeto…"
    ],
    claves: [
      ["Conocer", "Para el pueblo y los filósofos, conocer es reducir lo desconocido a algo conocido."],
      ["El miedo", "Detrás de la necesidad de conocer está el miedo a lo extraño y el deseo de seguridad."],
      ["Lo acostumbrado", "Lo conocido es lo habitual, y justo por eso es lo más difícil de ver como problema."]
    ]
  },
  niet_razon1: {
    titulo: "Momias conceptuales", ref: "Crepúsculo de los ídolos, «La razón en la filosofía», 1", trad: TRAD_CREPUSCULO, autor: 'Nietzsche',
    frases: [
      "¿Me pregunta usted qué cosas son idiosincrasia en los filósofos?",
      "Por ejemplo, su falta de sentido histórico, su odio a la noción misma de devenir, su egipticismo.",
      "Los filósofos creen otorgar un honor a una cosa cuando la deshistorizan, sub specie aeterni [desde la perspectiva de lo eterno], -cuando hacen de ella una momia.",
      "Todo lo que los filósofos han venido manejando desde hace milenios fueron momias conceptuales; de sus manos no salió vivo nada real.",
      "Matan, rellenan de paja, esos señores idólatras de los conceptos, cuando adoran, -se vuelven mortalmente peligrosos para todo, cuando adoran.",
      "La muerte, el cambio, la vejez, así como la procreación y el crecimiento son para ellos objeciones, -incluso refutaciones.",
      "Lo que es no deviene; lo que deviene no es…",
      "Ahora bien, todos ellos creen, incluso con desesperación, en lo que es.",
      "Mas como no pueden apoderarse de ello, buscan razones de por qué se les retiene.",
      "“Tiene que haber una ilusión, un engaño en el hecho de que no percibamos lo que es: ¿dónde se esconde el engañador?",
      "– Lo tenemos, gritan dichosos, ¡es la sensibilidad!",
      "Estos sentidos, que también en otros aspectos son tan inmorales, nos engañan acerca del mundo verdadero.",
      "Moraleja.: deshacerse del engaño de los sentidos, del devenir, de la historia [Historie], de la mentira, -la historia no es más que fe en los sentidos, fe en la mentira.",
      "Moraleja: decir no a todo lo que otorga fe a los sentidos, a todo el resto de la humanidad: todo él es “pueblo”.",
      "¡Ser filósofo, ser momia, representar el monótono-teísmo con una mínima de sepulturero!",
      "- ¡Y, sobre todo, fuera el cuerpo, esa lamentable idée fixe [idea fija] de los sentidos!, ¡sujeto a todos los errores de la lógica que existen, refutado, incluso imposible, aun cuando es lo bastante insolente para comportarse como si fuera real!...”."
    ],
    claves: [
      ["Egipticismo", "Los filósofos odian el devenir: convierten las cosas en momias eternas."],
      ["Los sentidos, culpables", "Como el ser no se ve, culpan a los sentidos de engañarnos sobre el «mundo verdadero»."]
    ]
  },
  niet_razon2: {
    titulo: "Heráclito", ref: "Crepúsculo de los ídolos, «La razón en la filosofía», 2", trad: TRAD_CREPUSCULO, autor: 'Nietzsche',
    frases: [
      "Pongo a un lado, con gran reverencia, el nombre de Heráclito.",
      "Mientras que el resto del pueblo de los filósofos rechazaba el testimonio de los sentidos porque éstos mostraban pluralidad y cambio, él rechazó su testimonio porque mostraban las cosas como si tuviesen duración y unidad.",
      "También Heráclito fue injusto con los sentidos.",
      "Éstos no mienten ni del modo como creen los eleatas ni del modo como creía él, -no mienten de ninguna manera.",
      "Lo que nosotros hacemos de su testimonio, eso es lo que introduce la mentira, por ejemplo la mentira de la unidad, la mentira de la coseidad, de la substancia, de la duración…",
      "La “razón” es la causa de que nosotros falseemos el testimonio de los sentidos.",
      "Mostrando el devenir, el perecer, el cambio, los sentidos no mienten…",
      "Pero Heráclito tendrá eternamente razón al decir que el ser es una ficción vacía.",
      "El mundo “aparente” es el único: el “mundo verdadero” no es más que un añadido mentiroso…"
    ],
    claves: [
      ["Los sentidos no mienten", "Muestran el devenir y el cambio. La mentira la pone la razón: unidad, sustancia, duración."],
      ["Mundo aparente", "Es el único mundo. El «mundo verdadero» es un añadido mentiroso."]
    ]
  },
  niet_razon3: {
    titulo: "La nariz", ref: "Crepúsculo de los ídolos, «La razón en la filosofía», 3", trad: TRAD_CREPUSCULO, autor: 'Nietzsche',
    frases: [
      "-¡Y qué sutiles instrumentos de observación tenemos en nuestros sentidos!",
      "Esa nariz, por ejemplo, de la que ningún filósofo ha hablado todavía con veneración y gratitud, es hasta este momento incluso el más delicado de los instrumentos que están a nuestra disposición: es capaz de registrar incluso diferencias mínimas de movimiento que ni siquiera el espectroscopio registra.",
      "Hoy nosotros poseemos ciencia exactamente en la medida en que nos hemos decidido a aceptar el testimonio de los sentidos, -en que hemos aprendido a seguir aguzándolos, armándolos, pensándolos hasta el final.",
      "El resto es un engendro y todavía-no-ciencia: quiero decir, metafísica, teología, psicología, teoría del conocimiento.",
      "O ciencia formal, teoría de los signos: como la lógica, y esa lógica aplicada, la matemática.",
      "En ellas la realidad no llega a aparecer, ni siquiera como problema; y tampoco como la cuestión de qué valor tienen en general ese convencionalismo de signos que es la lógica.-"
    ],
    claves: [
      ["Ciencia", "Solo hay ciencia en la medida en que aceptamos el testimonio de los sentidos."],
      ["No-ciencia", "Metafísica, teología, teoría del conocimiento: hablan de lo inventado por la razón."]
    ]
  },
  niet_razon4: {
    titulo: "Lo primero y lo último", ref: "Crepúsculo de los ídolos, «La razón en la filosofía», 4", trad: TRAD_CREPUSCULO, autor: 'Nietzsche',
    frases: [
      "La otra idiosincrasia de los filósofos no es menos peligrosa: consiste en confundir lo último y lo primero.",
      "Ponen al comienzo, como comienzo, lo que viene al final -¡por desgracia!, ¡pues no debería siquiera venir!-, los “conceptos supremos”, es decir, los conceptos más generales, los más vacíos, el último humo de la realidad que se evapora.",
      "Una vez más esto es sólo expresión de su modo de venerar: a lo superior no le es lícito provenir de lo inferior, no le es lícito provenir de nada…",
      "Moraleja: todo lo que es de primer rango tiene que ser causa sui [causa de sí mismo].",
      "El hecho de proceder de algo distinto es considerado como una objeción, como algo que pone en entredicho el valor.",
      "Todos los valores supremos son de primer rango, ninguno de los conceptos supremos, lo existente, lo incondicionado, lo bueno, lo verdadero, lo perfecto -ninguno de ellos puede haber devenido, por consiguiente tiene que ser causa sui.",
      "Mas ninguna de esas cosas puede ser tampoco desigual una de otra, no puede estar en contradicción consigo misma…",
      "Con esto tienen los filósofos su estupendo concepto “Dios”…",
      "Lo último, lo más tenue, lo más vacío es puesto como lo primero, como causa en sí, como ens realissimum [ente realísimo]…¡Que la humanidad haya tenido que tomar en serio las dolencias cerebrales de unos enfermos tejedores de telarañas! - ¡Y lo ha pagado caro!…"
    ],
    claves: [
      ["Conceptos supremos", "Los filósofos ponen al principio los conceptos más vacíos: el ser, el bien, la verdad."],
      ["Causa sui", "Lo supremo no puede haber devenido de otra cosa. Así nace el concepto de Dios."]
    ]
  },
  niet_razon5: {
    titulo: "La razón en el lenguaje", ref: "Crepúsculo de los ídolos, «La razón en la filosofía», 5", trad: TRAD_CREPUSCULO, autor: 'Nietzsche',
    frases: [
      "Contrapongamos a esto, por fin, el modo tan distinto como nosotros ( - digo nosotros por cortesía…) vemos el problema del error y de la apariencia.",
      "En otro tiempo se tomaba la modificación, el cambio, el devenir en general como prueba de apariencia, como signo de que ahí tiene que haber algo que nos induce a error.",
      "Hoy, a la inversa, en la exacta medida en que el prejuicio de la razón nos fuerza a asignar unidad, identidad, duración, substancia, causa, coseidad, ser, nos vemos en cierto modo cogidos en el error, necesitados al error, aun cuando, basándonos en una verificación rigurosa, dentro de nosotros estemos muy seguros de que es ahí donde está el error.",
      "Ocurre con esto lo mismo que con los movimientos de una gran constelación: aquí el error tiene como abogado permanente a nuestro ojo; allí, a nuestro lenguaje.",
      "Por su génesis el lenguaje pertenece a la época de la forma más rudimentaria de psicología: penetramos en un fetichismo grosero cuando cobramos consciencia de los presupuestos básicos de la metafísica del lenguaje, dicho con claridad: de la razón.",
      "Ese fetichismo ve en todas partes agentes y acciones: cree que la voluntad es la causa en general; cree en el “yo”, cree que el yo es un ser, que el yo es una substancia, y proyecta sobre todas las cosas la creencia en la substancia-yo- así es como crea el concepto “cosa”…",
      "El ser es añadido con el pensamiento, es introducido subrepticiamente en todas partes como causa; del concepto “yo” es del que se sigue, como derivado, el concepto “ser”…",
      "Al comienzo está ese error grande y funesto de que la voluntad es algo que causa efectos, -de que la voluntad es una facultad…",
      "Hoy sabemos que no es más que una palabra…",
      "Mucho más tarde, en un mundo mil veces más ilustrado, llegó a la consciencia de los filósofos, para su sorpresa, la seguridad, la certeza subjetiva en el manejo de las categorías de la razón: ellos sacaron la conclusión de que esas categorías no podían proceder de la empiria, -la empiria entera, decían, está, en efecto, en contradicción con ellas.",
      "¿De dónde proceden, pues?",
      "-Y tanto en India como en Grecia se cometió el mismo error: “nosotros tenemos que haber habitado ya alguna vez en un mundo más alto (-en lugar de en un mundo mucho más bajo: ¡lo cual habría sido la verdad!), nosotros tenemos que haber sido divinos, ¡pues poseemos la razón!”.",
      "De hecho, hasta ahora nada ha tenido 3 una fuerza persuasiva más ingenua que el error acerca del ser, tal como fue formulado, por ejemplo, por los eleatas: ¡ese error tiene en favor suyo, en efecto, cada palabra, cada frase que nosotros pronunciamos!",
      "- También los adversarios de los eleatas sucumbieron a la seducción de su concepto de ser: entre otros Demócrito, cuando inventó su átomo…",
      "La “razón” en el lenguaje: ¡oh, qué vieja hembra engañadora!",
      "Temo que no vamos a desembarazarnos de Dios porque continuamos creyendo en la gramática…"
    ],
    claves: [
      ["El error viene de la razón", "Unidad, identidad, sustancia, causa, ser: la razón las añade al testimonio de los sentidos."],
      ["El «yo»", "El lenguaje cree que el yo es una sustancia, y de ahí saca los conceptos de «cosa» y de «ser»."],
      ["La gramática", "Mientras creamos en la gramática, no nos libraremos de Dios."]
    ]
  },
  niet_razon6: {
    titulo: "Las cuatro tesis", ref: "Crepúsculo de los ídolos, «La razón en la filosofía», 6", trad: TRAD_CREPUSCULO, autor: 'Nietzsche',
    frases: [
      "Se me estará agradecido si condenso un conocimiento tan esencial, tan nuevo, en cuatro tesis: así facilito la comprensión, así provoco la contradicción. Primera tesis.",
      "Las razones por las que “este” mundo ha sido calificado de aparente fundamentan, antes bien, su realidad, - otra especie distinta de realidad es absolutamente indemostrable. Segunda tesis.",
      "Los signos distintivos que han sido asignados al “ser verdadero” de las cosas son los signos distintivos del no-ser, de la nada, -poniéndolo en contradicción con el mundo real es como se ha construido el “mundo verdadero”: un mundo aparente de hecho, en cuanto es meramente una ilusión óptico-moral. Tercera tesis.",
      "Inventar fábulas acerca de “otro” mundo distinto de éste no tiene sentido, presuponiendo que en nosotros no domine un instinto de calumnia, de empequeñecimiento, de recelo frente a la vida: en este último caso tomamos venganza de la vida con la fantasmagoría de “otra” vida distinta de ésta, “mejor” que ésta. Cuarta tesis.",
      "Dividir el mundo en un mundo “verdadero” y en un mundo “aparente”, ya sea al modo del cristianismo, ya sea al modo de Kant (en última instancia, un cristiano alevoso), es únicamente una sugestión de la décadence, - un síntoma de vida descendente…",
      "El hecho de que el artista estime más la apariencia que la realidad no constituye una objeción contra esta tesis.",
      "Pues “la apariencia” significa aquí la realidad una vez más, sólo que seleccionada, reforzada, corregida…",
      "El artista trágico no es un pesimista, -dice precisamente sí incluso a todo lo problemático y terrible, es dionisíaco…"
    ],
    claves: [
      ["Mundo verdadero", "Es indemostrable: está construido con los rasgos de la nada."],
      ["Venganza contra la vida", "Inventar otro mundo «mejor» es un síntoma de vida descendente, de décadence."],
      ["El artista trágico", "Dice sí incluso a lo problemático y terrible: es dionisíaco."]
    ]
  },
  niet_125_frag: {
    titulo: "El hombre loco (fragmento)", ref: "La gaya ciencia, §125", trad: TRAD_GAYA, autor: 'Nietzsche', fragmento: true,
    frases: [
      "¿No habéis oído hablar de aquel hombre loco que en pleno día encendió una linterna, fue corriendo a la plaza y gritó sin cesar: «¡Busco a Dios! ¡Busco a Dios!»?",
      "Como en aquellos momentos estaban allí reunidos muchos de los que no creían en Dios, provocó gran regocijo. ¿Es que se ha perdido?, dijo uno. ¿Es que se ha extraviado como un niño?, dijo otro.",
      "[...]",
      "«¿Dónde se ha ido Dios?», gritó. «¡Os lo voy a decir! ¡Lo hemos matado, vosotros y yo! ¡Todos nosotros somos sus asesinos!",
      "¿Cómo pudimos vaciar el mar? ¿Quién nos dio la esponja para borrar todo el horizonte? ¿Qué hicimos al desatar esta Tierra de su Sol?",
      "¿No estamos vagando como a través de una nada infinita? ¿No nos roza el soplo del vacío?",
      "[...]",
      "¡Dios ha muerto! ¡Dios sigue muerto! ¡Y nosotros lo hemos matado!",
      "[...]",
      "¿No hemos de convertirnos nosotros mismos en dioses para aparecer dignos de él?",
      "[...]",
      "«Llego demasiado pronto», dijo luego. «Este acontecimiento tremendo está todavía en camino, — no ha llegado aún hasta los oídos de los hombres.»"
    ],
    claves: []
  },
  niet_razon5_frag: {
    titulo: "La razón en el lenguaje (fragmento)", ref: "Crepúsculo de los ídolos, «La razón en la filosofía», 5", trad: TRAD_CREPUSCULO, autor: 'Nietzsche', fragmento: true,
    frases: [
      "Hoy, a la inversa, en la exacta medida en que el prejuicio de la razón nos fuerza a asignar unidad, identidad, duración, substancia, causa, coseidad, ser, nos vemos en cierto modo cogidos en el error, necesitados al error […].",
      "Por su génesis el lenguaje pertenece a la época de la forma más rudimentaria de psicología: penetramos en un fetichismo grosero cuando cobramos consciencia de los presupuestos básicos de la metafísica del lenguaje, dicho con claridad: de la razón.",
      "Ese fetichismo ve en todas partes agentes y acciones: cree que la voluntad es la causa en general; cree en el “yo”, cree que el yo es un ser, que el yo es una substancia, y proyecta sobre todas las cosas la creencia en la substancia-yo- así es como crea el concepto “cosa”…",
      "El ser es añadido con el pensamiento, es introducido subrepticiamente en todas partes como causa; del concepto “yo” es del que se sigue, como derivado, el concepto “ser”…",
      "[...]",
      "La “razón” en el lenguaje: ¡oh, qué vieja hembra engañadora! Temo que no vamos a desembarazarnos de Dios porque continuamos creyendo en la gramática…"
    ],
    claves: []
  },
  niet_razon1_frag: {
    titulo: "Momias conceptuales (fragmento)", ref: "Crepúsculo de los ídolos, «La razón en la filosofía», 1", trad: TRAD_CREPUSCULO, autor: 'Nietzsche', fragmento: true,
    frases: [
      "¿Me pregunta usted qué cosas son idiosincrasia en los filósofos? Por ejemplo, su falta de sentido histórico, su odio a la noción misma de devenir, su egipticismo.",
      "Los filósofos creen otorgar un honor a una cosa cuando la deshistorizan, sub specie aeterni [desde la perspectiva de lo eterno], -cuando hacen de ella una momia.",
      "Todo lo que los filósofos han venido manejando desde hace milenios fueron momias conceptuales; de sus manos no salió vivo nada real.",
      "[...]",
      "La muerte, el cambio, la vejez, así como la procreación y el crecimiento son para ellos objeciones, -incluso refutaciones. Lo que es no deviene; lo que deviene no es…",
      "[...]",
      "“Tiene que haber una ilusión, un engaño en el hecho de que no percibamos lo que es: ¿dónde se esconde el engañador? – Lo tenemos, gritan dichosos, ¡es la sensibilidad!",
      "Estos sentidos, que también en otros aspectos son tan inmorales, nos engañan acerca del mundo verdadero."
    ],
    claves: []
  },
  niet_343_frag: {
    titulo: "Como está nuestra alegría (fragmento)", ref: "La gaya ciencia, §343", trad: TRAD_GAYA, autor: 'Nietzsche', fragmento: true,
    frases: [
      "El más grande de los acontecimientos recientes —que «Dios ha muerto», que la creencia en el Dios cristiano se ha desacreditado— empieza ya a proyectar sus primeras sombras sobre Europa.",
      "[...]",
      "Pero se puede decir en general: que el acontecimiento mismo es demasiado grande, demasiado remoto, demasiado apartado de la capacidad de comprensión de los muchos como para que pueda decirse que la noticia de ello ya ha llegado;",
      "y menos aún que muchos sepan lo que en efecto resultará de ello —y cuántas cosas, una vez socavada esa fe, tendrán que desmoronarse por estar fundamentadas sobre ella, adosadas a ella, trabadas con ella: por ejemplo, toda nuestra moral europea.",
      "[...]",
      "En efecto, los filósofos y «espíritus libres», al enterarnos de que «ha muerto el viejo Dios», nos sentimos como iluminados por una aurora nueva;",
      "por fin el horizonte se nos aparece otra vez libre, aunque no esté aclarado, por fin nuestras naves pueden otra vez zarpar, desafiando cualquier peligro, toda aventura del cognoscente está otra vez permitida, el mar, nuestro mar, está otra vez abierto, tal vez no haya habido jamás mar tan abierto."
    ],
    claves: []
  },
  // ---------- Ortega y Gasset (textos del cuadernillo PAU) ----------
  orte_punto_vista: {
    titulo: "La doctrina del punto de vista", ref: "El tema de nuestro tiempo, cap. X", autor: 'Ortega',
    frases: [
      "Desde distintos puntos de vista, dos hombres miran el mismo paisaje. Sin embargo, no ven lo mismo. La distinta situación hace que el paisaje se organice ante ambos de distinta manera.",
      "Lo que para uno ocupa el primer término y acusa con vigor todos sus detalles, para el otro se halla en el último, y queda oscuro y borroso. Además, como las cosas puestas unas detrás se ocultan en todo o en parte, cada uno de ellos percibirá porciones del paisaje que al otro no llegan.",
      "¿Tendría sentido que cada cual declarase falso el paisaje ajeno? Evidentemente, no; tan real es el uno como el otro. Pero tampoco tendría sentido que, puestos de acuerdo, en vista de no coincidir sus paisajes, los juzgasen ilusorios. Esto supondría que hay un tercer paisaje auténtico, el cual no se halla sometido a las mismas condiciones que los otros dos.",
      "Ahora bien, ese paisaje arquetipo no existe ni puede existir. La realidad cósmica es tal, que sólo puede ser vista bajo una determinada perspectiva. La perspectiva es uno de los componentes de la realidad. Lejos de ser su deformación, es su organización. Una realidad que vista desde cualquier punto resultase siempre idéntica es un concepto absurdo.",
      "Lo que acontece con la visión corpórea se cumple igualmente en todo lo demás. Todo conocimiento es desde un punto de vista determinado. La species aeternitatis, de Spinoza, el punto de vista ubicuo, absoluto, no existe propiamente: es un punto de vista ficticio y abstracto.",
      "Cada vida es un punto de vista sobre el universo. En rigor, lo que ella ve no lo puede ver otra. Cada individuo, persona, pueblo, época es un órgano insustituible para la conquista de la verdad.",
      "La sola perspectiva falsa es esa que pretende ser la única. Dicho de otra manera: lo falso es la utopía, la verdad no localizada, vista desde «lugar ninguno». El utopista —y esto ha sido en esencia el racionalismo— es el que más yerra, porque es el hombre que no se conserva fiel a su punto de vista, que deserta de su puesto.",
      "[...]",
      "De esta manera, la peculiaridad de cada ser, su diferencia individual, lejos de estorbarle para captar la verdad, es precisamente el órgano por el cual puede ver la porción de realidad que le corresponde. La verdad integral sólo se obtiene articulando lo que el prójimo ve con lo que yo veo, y así sucesivamente. Cada individuo es un punto de vista esencial."
    ],
    claves: [
      ["La perspectiva", "No deforma la realidad: la organiza. Es uno de sus componentes."],
      ["Ni racionalismo ni relativismo", "No hay un «tercer paisaje» desde ningún sitio, pero el paisaje ajeno tampoco es falso."],
      ["La verdad integral", "Se teje articulando lo que yo veo con lo que ve el prójimo."]
    ]
  },
  orte_paisaje_frag: {
    titulo: "Dos hombres miran el mismo paisaje", ref: "El tema de nuestro tiempo, cap. X", autor: 'Ortega', fragmento: true,
    frases: [
      "Desde distintos puntos de vista, dos hombres miran el mismo paisaje. Sin embargo, no ven lo mismo.",
      "La distinta situación hace que el paisaje se organice ante ambos de distinta manera.",
      "Además, como las cosas puestas unas detrás se ocultan en todo o en parte, cada uno de ellos percibirá porciones del paisaje que al otro no llegan.",
      "¿Tendría sentido que cada cual declarase falso el paisaje ajeno? Evidentemente, no; tan real es el uno como el otro.",
      "Pero tampoco tendría sentido que, puestos de acuerdo, en vista de no coincidir sus paisajes, los juzgasen ilusorios. Esto supondría que hay un tercer paisaje auténtico, el cual no se halla sometido a las mismas condiciones que los otros dos.",
      "Ahora bien, ese paisaje arquetipo no existe ni puede existir. La realidad cósmica es tal, que sólo puede ser vista bajo una determinada perspectiva.",
      "La perspectiva es uno de los componentes de la realidad. Lejos de ser su deformación, es su organización.",
      "Una realidad que vista desde cualquier punto resultase siempre idéntica es un concepto absurdo."
    ],
    claves: []
  },
  orte_relativismo: {
    titulo: "Relativismo y racionalismo", ref: "El tema de nuestro tiempo, cap. III", autor: 'Ortega',
    frases: [
      "Late bajo todo lo dicho la suposición de que existe una íntima afinidad entre los sistemas científicos y las generaciones o épocas. ¿Quiere esto decir que la ciencia, y especialmente la filosofía, sea un conjunto de convicciones que sólo valen como verdad para un determinado tiempo? Si aceptamos de esta suerte el carácter transitorio de toda verdad, quedaremos enrolados en las huestes de la doctrina «relativista», que es una de las más típicas emanaciones del siglo XIX.",
      "Bajo el nombre «verdad» se oculta un problema sumamente dramático. La verdad, el reflejar adecuadamente lo que las cosas son, se obliga a ser una e invariable. Mas la vida humana, en su multiforme desarrollo, es decir, en la historia, ha cambiado constantemente de opinión, consagrando como «verdad» la que adoptaba en cada caso. ¿Cómo compaginar lo uno con lo otro?",
      "Cada individuo posee sus propias convicciones, más o menos duraderas, que son «para» él la verdad. En ellas enciende su hogar íntimo, que le mantiene cálido sobre el haz de la existencia. «La» verdad, pues, no existe: no hay más que verdades «relativas» a la condición de cada sujeto. Tal es la doctrina «relativista».",
      "Pero esta renuncia a la verdad, tan gentilmente hecha por el relativismo, es más difícil de lo que parece a primera vista. En primer lugar, si no existe la verdad, no puede el relativismo tomarse a sí mismo en serio. En segundo lugar, la fe en la verdad es un hecho radical de la vida humana: si la amputamos queda ésta convertida en algo ilusorio y absurdo. El relativismo es, a la postre, escepticismo, y el escepticismo, justificado como objeción a toda teoría, es una teoría suicida.",
      "Más hondamente fluye desde el Renacimiento por los senos del alma europea la tendencia antagónica: el racionalismo. Siguiendo un procedimiento inverso, el racionalismo, para salvar la verdad, renuncia a la vida.",
      "Siendo la verdad una, absoluta e invariable, no puede ser atribuida a nuestras personas individuales, corruptibles y mudadizas. Habrá que suponer, más allá de las diferencias que entre los hombres existen, una especie de sujeto abstracto, común al europeo y al chino, al contemporáneo de Pericles y al caballero de Luis XIV. Descartes llamó a ese nuestro fondo común, exento de variaciones y peculiaridades individuales, «la razón», y Kant, «el ente racional».",
      "Nótese bien la escisión ejecutada en nuestra persona. De un lado queda todo lo que vital y concretamente somos, nuestra realidad palpitante e histórica. De otro, ese núcleo racional que nos capacita para alcanzar la verdad, pero que, en cambio, no vive, espectro irreal que se desliza inmutable al través del tiempo.",
      "[...]",
      "Desde el punto de vista del racionalismo, la historia, con sus incesantes peripecias, carece de sentido, y es propiamente la historia de los estorbos puestos a la razón para manifestarse. El racionalismo es antihistórico. [...] La historia sería sustancialmente la historia de los errores humanos. No cabe actitud más antihistórica, más antivital."
    ],
    claves: [
      ["Relativismo", "Para salvar la vida, renuncia a la verdad. Acaba en escepticismo: una «teoría suicida»."],
      ["Racionalismo", "Para salvar la verdad, renuncia a la vida: inventa un sujeto abstracto, sin historia."],
      ["El tema de nuestro tiempo", "Ni una cosa ni la otra: convertir la razón pura en razón vital."]
    ]
  },
  orte_ser: {
    titulo: "Sobre la historia del ser", ref: "Apuntes para un comentario al «Banquete» de Platón", autor: 'Ortega',
    frases: [
      "Para el hombre existir es encontrarse teniendo que ser aquí y ahora. Aquí y ahora, a su vez, son meras abreviaturas simbólicas que designan el mundo en que vivimos, el cual no es cualquiera, no nos es dado elegirlo, sino que es precisamente este de aquí y de ahora.",
      "Este mundo no se compone de cuerpos físicos. La física es una ciencia maravillosa, pero no es más que una ciencia. El mundo se compone de todo y solo lo que nos afecta o importa positiva o negativamente. [...] El sentido primordial de ser es ser-nos.",
      "No se trata, como creía el idealismo subjetivista, de que esta flor nos es porque la vemos ahora o porque ayer pensamos en ella. En tal caso no sería flor, sino «visión-de-flor», «pensamiento-de-flor». Mas la verdad es lo contrario: percibir la flor o pensar en ella es estarnos siendo esta flor efectivamente esta flor.",
      "El mundo nos es y nosotros somos al mundo —queramos o no.",
      "Este carácter en que, por lo pronto, consiste el mundo —su ser-me— me llevó, hace más de treinta años, a buscar otro término con que designarlo, ya que el vocablo «mundo» había significado siempre en filosofía «lo que no consiste en referencia a mí». Le llamé circunstancia.",
      "El conjunto de lo que nos está afectando y nos está importando —positiva o negativamente— y en afrontar lo cual consiste nuestra vida de cada instante, es lo que el hombre cualquiera llama «las circunstancias» o «la circunstancia».",
      "Antes las circunstancias parecían darse en el mundo («se da la circunstancia...»); ahora es el mundo quien se da en la circunstancia, quien consiste en circunstancias. Ello nos obliga a prescindir del término «cosas», que, más que ningún otro, intercepta nuestra visión de la realidad."
    ],
    claves: [
      ["Ser-nos", "Ser es, ante todo, lo que nos afecta e importa: el mundo vivido, no el de la física."],
      ["Ni idealismo ni realismo", "Ni la flor es solo mi pensamiento, ni es una cosa ajena a mí: el mundo nos es y somos al mundo."],
      ["Circunstancia", "El mundo en cuanto referido a mí: lo que me afecta y en afrontar lo cual consiste mi vida."]
    ]
  },
  orte_ser_frag: {
    titulo: "Sobre la historia del ser (fragmento)", ref: "Apuntes para un comentario al «Banquete» de Platón", autor: 'Ortega', fragmento: true,
    frases: [
      "Para el hombre existir es encontrarse teniendo que ser aquí y ahora.",
      "Aquí y ahora [...] designan el mundo en que vivimos, el cual no es cualquiera, no nos es dado elegirlo, sino que es precisamente este de aquí y de ahora.",
      "Este mundo no se compone de cuerpos físicos. La física es una ciencia maravillosa, pero no es más que una ciencia.",
      "El mundo se compone de todo y solo lo que nos afecta o importa positiva o negativamente.",
      "No se trata, como creía el idealismo subjetivista, de que esta flor nos es porque la vemos ahora o porque ayer pensamos en ella. En tal caso no sería flor, sino «visión-de-flor».",
      "El mundo nos es y nosotros somos al mundo —queramos o no.",
      "[...]",
      "Le llamé circunstancia."
    ],
    claves: []
  }

};

const ORDEN_TEXTOS = ['rep_ideas', 'rep_sol', 'rep_linea', 'rep_geometria', 'rep_dialectica', 'fedon_igual', 'fedon_recordar', 'desc_reglas', 'desc_med1', 'desc_med2', 'niet_110', 'niet_125', 'niet_343', 'niet_355', 'niet_razon1', 'niet_razon2', 'niet_razon3', 'niet_razon4', 'niet_razon5', 'niet_razon6', 'orte_punto_vista', 'orte_ser', 'orte_relativismo'];

// ---------- Preguntas de los puzles de subrayar ----------
// ---------- Capítulo 3 · Nietzsche ----------
const SUBRAYAR_125 = [
  { p: '¿Cómo reacciona la gente de la plaza cuando el loco busca a Dios?', c: [1], pista: 'Se ríen: ¿se ha perdido?, ¿se ha extraviado como un niño?' },
  { p: '¿Dónde dice el loco quién ha matado a Dios?', c: [3], pista: '«Vosotros y yo».' },
  { p: 'Subraya las imágenes de lo que se pierde con Dios: el mar, el horizonte, el sol.', c: [4], pista: 'Una esponja para borrar el horizonte...' },
  { p: '¿Qué frase dice que la noticia todavía no ha llegado a la gente?', c: [11], pista: 'El loco ha llegado antes de tiempo.' }
];
const SUBRAYAR_RAZON5 = [
  { p: '¿Qué rasgos «asigna» la razón a las cosas?', c: [0], pista: 'Unidad, identidad, duración, sustancia...' },
  { p: '¿Dónde dice que el lenguaje cree que el «yo» es una sustancia?', c: [2], pista: 'El fetichismo que ve en todas partes agentes y acciones.' },
  { p: '¿De qué concepto se deriva el concepto de «ser»?', c: [3], pista: 'Del concepto «yo».' },
  { p: 'Subraya la conclusión sobre Dios y la gramática.', c: [5], pista: 'La «vieja hembra engañadora».' }
];
const SUBRAYAR_RAZON1 = [
  { p: '¿Qué defectos («idiosincrasia») atribuye a los filósofos?', c: [0], pista: 'Falta de sentido histórico, odio al devenir...' },
  { p: '¿Qué hacen los filósofos con todo lo que tocan?', c: [1, 2], pista: 'Lo convierten en algo embalsamado.' },
  { p: '¿Qué cosas de la vida les parecen una objeción?', c: [4], pista: 'La muerte, el cambio, la vejez...' },
  { p: '¿A quién culpan de que no percibamos «lo que es»?', c: [6, 7], pista: '«Lo tenemos, gritan dichosos».' }
];
const SUBRAYAR_343 = [
  { p: '¿Qué empieza a proyectar la muerte de Dios sobre Europa?', c: [0], pista: 'Sus primeras...' },
  { p: '¿Por qué los muchos no se han enterado todavía?', c: [2], pista: 'El acontecimiento es demasiado grande y remoto.' },
  { p: '¿Qué tendrá que desmoronarse con esa fe?', c: [3], pista: 'Por ejemplo, toda nuestra moral...' },
  { p: '¿Cómo lo viven los espíritus libres?', c: [5, 6], pista: 'Una aurora nueva, un mar abierto.' }
];

// ---------- Capítulo 4 · Ortega ----------
const SUBRAYAR_PAISAJE = [
  { p: '¿Qué les pasa a los dos hombres que miran el mismo paisaje?', c: [0], pista: 'Miran lo mismo, pero...' },
  { p: '¿Por qué cada uno ve partes que el otro no ve?', c: [2], pista: 'Unas cosas tapan a otras.' },
  { p: '¿Qué error sería el del relativista: declarar falso el paisaje del otro?', c: [3], pista: 'Tan real es el uno como el otro.' },
  { p: '¿Y el del racionalista: suponer un «tercer paisaje» verdadero?', c: [4], pista: 'Un paisaje sin condiciones, visto desde ningún sitio.' },
  { p: '¿Cuál es la idea principal del texto?', c: [6], pista: 'La perspectiva no deforma la realidad: la...' }
];

const SUBRAYAR_SER = [
  { p: '¿Qué es existir, para el hombre?', c: [0], pista: 'Encontrarse teniendo que ser...' },
  { p: '¿De qué se compone el mundo en que vivimos?', c: [3], pista: 'No de cuerpos físicos, sino de lo que nos afecta.' },
  { p: '¿Dónde critica Ortega al idealismo?', c: [4], pista: 'La flor no es solo «visión-de-flor».' },
  { p: '¿Qué frase resume la relación entre el yo y el mundo?', c: [5], pista: 'Nos es, y somos a él.' },
  { p: '¿Qué nombre le da Ortega a ese mundo referido a mí?', c: [7], pista: 'Una palabra que usamos todos los días.' }
];

// El esquema roto de Marín sobre el §110
const ARGUMENTO_110 = [
  { paso: 'Al principio', texto: 'Durante muchísimo tiempo, el intelecto solo produjo errores.' },
  { paso: 'Errores útiles', texto: 'Algunos ayudaban a sobrevivir: que hay cosas iguales, sustancias, cuerpos, una voluntad libre.' },
  { paso: 'Herencia', texto: 'Se transmitieron de generación en generación hasta ser parte de lo humano.' },
  { paso: 'La verdad, tarde', texto: 'Muy tarde apareció la verdad, como la forma más débil del conocimiento.' },
  { paso: 'Conclusión', texto: 'La fuerza de un conocimiento no está en su verdad, sino en su antigüedad y en que sirve para vivir.' }
];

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
