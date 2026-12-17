// Preguntas de las notas del móvil: al archivar una nota sale una de estas preguntas.
// Cada nota tiene dos versiones: la primera vez sale la 0; en el repaso, la 1.
// En cada versión la respuesta correcta es la PRIMERA opción (el orden se baraja al mostrarlas).
// Las notas de «Recuerdos» no llevan pregunta: se archivan sin más.

const PREGUNTAS_NOTAS = {
  ontologia: [
    { p: '¿Qué estudia la ontología?', ops: ['El ser: qué es lo que existe', 'Cómo debemos actuar y qué es el bien', 'Cómo organizar el poder en la ciudad'] },
    { p: '¿Qué pregunta de fondo se hace la ontología?', ops: ['¿Qué es lo real?', '¿Qué podemos llegar a conocer?', '¿Qué gobierno es legítimo?'] }
  ],
  epistemologia: [
    { p: '¿Qué otro nombre recibe la epistemología?', ops: ['Teoría del conocimiento', 'Filosofía de la naturaleza', 'Teoría de los valores morales'] },
    { p: '¿Qué estudia la epistemología?', ops: ['Qué podemos conocer y cómo', 'Qué es lo real y cuáles son sus rasgos', 'Qué normas morales están justificadas'] }
  ],
  etica: [
    { p: '¿Sobre qué reflexiona la ética?', ops: ['Sobre el bien y cómo actuar', 'Sobre qué es lo real y qué existe', 'Sobre los límites del conocimiento humano'] },
    { p: '¿Qué busca la ética en los valores y las normas morales?', ops: ['Razones que los justifiquen', 'Una lista cerrada de leyes del Estado', 'Pruebas hechas en un laboratorio'] }
  ],
  politica: [
    { p: '¿Sobre qué reflexiona la filosofía política?', ops: ['Cómo organizar la vida en común', 'Cómo distinguir lo verdadero de lo falso', 'Qué rasgos fundamentales tiene el ser'] },
    { p: '¿Cuál de estas preguntas es propia de la política?', ops: ['¿Qué hace legítimo un gobierno?', '¿Podemos fiarnos de los sentidos?', '¿Qué es lo que existe realmente?'] }
  ],
  autor_platon: [
    { p: '¿De quién fue discípulo Platón?', ops: ['De Sócrates', 'De Aristóteles', 'De Descartes'] },
    { p: 'Según Platón, ¿cómo es el mundo de las Ideas?', ops: ['Eterno y verdadero', 'Cambiante y engañoso', 'Material y visible a los ojos'] }
  ],
  autor_descartes: [
    { p: '¿De qué corriente se considera padre a Descartes?', ops: ['Del racionalismo', 'Del empirismo inglés', 'Del idealismo alemán'] },
    { p: '¿Qué busca Descartes con su método?', ops: ['La certeza de las matemáticas', 'Una vida feliz y sin preocupaciones', 'Defender la fe frente a la ciencia'] }
  ],
  autor_nietzsche: [
    { p: '¿Qué critica Nietzsche?', ops: ['La moral y la metafísica', 'El arte y la música de su tiempo', 'Solo la ciencia experimental'] },
    { p: '¿Qué idea rechaza Nietzsche?', ops: ['La de una verdad absoluta', 'La de que la vida tiene valor', 'La de que el arte importa'] }
  ],
  autor_ortega: [
    { p: '¿Cómo se llama la filosofía de Ortega y Gasset?', ops: ['Raciovitalismo', 'Existencialismo', 'Perspectivismo'] },
    { p: 'Para Ortega, ¿cuál es la realidad radical?', ops: ['La vida de cada persona', 'Las Ideas eternas e inmutables', 'El pensamiento sin cuerpo'] }
  ],
  duda_metodica: [
    { p: '¿Para qué duda Descartes de todo?', ops: ['Para encontrar una verdad indudable', 'Para demostrar que nada se puede saber', 'Para no tener que dar explicaciones'] },
    { p: '¿Hasta dónde llega la duda de Descartes?', ops: ['Hasta dudar de estar despierto', 'Solo duda de lo que dicen otros', 'Solo duda de los libros antiguos'] }
  ],
  sueno_vigilia: [
    { p: '¿Qué afirma el argumento del sueño?', ops: ['Nada distingue con certeza el sueño de la vigilia', 'Los sueños son siempre más borrosos que la realidad', 'Solo se puede soñar con lo que se ha vivido ese día'] },
    { p: '¿De qué hace dudar el argumento del sueño?', ops: ['De lo que percibo ahora mismo', 'De las verdades de las matemáticas', 'De la existencia de Dios'] }
  ],
  cera: [
    { p: '¿Qué enseña el ejemplo del trozo de cera?', ops: ['Que la cera se conoce por el entendimiento', 'Que los sentidos captan la esencia de las cosas', 'Que el fuego destruye la naturaleza de la cera'] },
    { p: 'Al acercar la cera al fuego, ¿qué cambia?', ops: ['Todo lo que captan los sentidos', 'Solo su color, nada más', 'Nada: la cera sigue exactamente igual'] }
  ],
  genio_maligno: [
    { p: '¿Qué permite poner en duda el genio maligno que no alcanzaba el sueño?', ops: ['Las verdades matemáticas', 'Los colores y los sonidos', 'Lo que veo a lo lejos'] },
    { p: '¿Qué nivel de la duda metódica es el genio maligno?', ops: ['El tercero, el más radical', 'El primero, el de los sentidos', 'El segundo, el de los sueños'] }
  ],
  criterio_verdad: [
    { p: '¿Cuál es el criterio de verdad que Descartes saca del cogito?', ops: ['La claridad y la distinción', 'El acuerdo de todos los sabios', 'Lo que confirman los sentidos'] },
    { p: 'Para Descartes, una idea distinta es la que...', ops: ['no se confunde con ninguna otra', 'todos los demás también aceptan', 'se recuerda mejor que las otras'] }
  ],
  tres_sustancias: [
    { p: '¿Cuál es el atributo de la sustancia extensa?', ops: ['La extensión', 'El pensamiento', 'La perfección infinita'] },
    { p: '¿Por qué Dios garantiza que no me engaño en lo claro y distinto?', ops: ['Porque es perfecto y no engaña', 'Porque lo dicen las Escrituras', 'Porque lo veo con los sentidos'] }
  ],
  metodo: [
    { p: '¿Qué pide la primera regla del método, la evidencia?', ops: ['No aceptar nada sin conocerlo con claridad', 'Dividir cada problema en partes pequeñas', 'Revisarlo todo al final para no olvidar nada'] },
    { p: 'Según la regla de la síntesis, ¿cómo hay que ordenar las ideas?', ops: ['De lo simple a lo complejo', 'De lo complejo a lo más simple', 'Según lo diga la autoridad del maestro'] }
  ],
  cogito: [
    { p: '¿Por qué el «cogito» es indudable?', ops: ['Dudar ya es pensar, y pensar es existir', 'Porque lo confirman a la vez todos los sentidos', 'Porque así lo enseña la tradición filosófica'] },
    { p: '¿Qué lugar ocupa el «cogito» en Descartes?', ops: ['La primera verdad indudable', 'La última conclusión de su moral', 'Una duda que nunca llega a resolver'] }
  ],
  caverna: [
    { p: 'En la alegoría de la caverna, ¿qué ven los prisioneros?', ops: ['Sombras que creen reales', 'Las Ideas, pero no las entienden', 'El sol reflejado en el agua'] },
    { p: '¿Qué representa salir de la caverna?', ops: ['La educación como liberación', 'Un castigo por desobedecer', 'Un viaje de la razón a los sentidos'] }
  ],
  dos_mundos: [
    { p: '¿Con qué se capta el mundo inteligible?', ops: ['Con la razón', 'Con los sentidos', 'Con la imaginación'] },
    { p: '¿Qué tipo de saber da el mundo sensible?', ops: ['Solo opinión (doxa)', 'Ciencia (episteme)', 'Un saber eterno e inmutable'] }
  ],
  teoria_ideas: [
    { p: '¿Qué son las Ideas para Platón?', ops: ['Realidades eternas e inmutables', 'Pensamientos que cada uno tiene en su cabeza', 'Copias imperfectas de las cosas sensibles'] },
    { p: '¿Qué Idea está en la cúspide del mundo inteligible?', ops: ['La Idea de Bien', 'La Idea de Belleza', 'La Idea de Justicia'] }
  ],
  participacion: [
    { p: '¿Por qué una cosa sensible es bella?', ops: ['Participa de la Idea de Belleza', 'Porque así lo decide quien la mira', 'Porque está hecha de una materia perfecta'] },
    { p: '¿Qué son las cosas sensibles respecto a las Ideas?', ops: ['Copias que las imitan', 'Su origen y su causa', 'Realidades más perfectas que ellas'] }
  ],
  linea: [
    { p: '¿Qué grado de conocimiento capta las Ideas mismas por la dialéctica?', ops: ['La inteligencia (noesis)', 'El pensamiento discursivo (dianoia)', 'La creencia (pistis)'] },
    { p: '¿Qué grado de conocimiento capta sombras y reflejos?', ops: ['La imaginación (eikasia)', 'La inteligencia (noesis)', 'El pensamiento discursivo (dianoia)'] }
  ],
  doxa_episteme: [
    { p: '¿Cómo es la ciencia (episteme)?', ops: ['Universal, necesaria e inmutable', 'Cambiante: puede ser verdadera o falsa', 'Personal: cada uno tiene la suya'] },
    { p: '¿A qué mundo se refiere la opinión (doxa)?', ops: ['Al sensible', 'Al inteligible', 'A los dos por igual'] }
  ],
  reminiscencia: [
    { p: 'Según la teoría de la reminiscencia, conocer es…', ops: ['Recordar', 'Inventar', 'Copiar a otros'] },
    { p: 'En el Menón, ¿cómo ayuda Sócrates al esclavo?', ops: ['Solo haciéndole preguntas', 'Explicándole la geometría', 'Dándole un libro de matemáticas'] }
  ],
  idea_bien: [
    { p: '¿Con qué compara Platón la Idea de Bien?', ops: ['Con el sol', 'Con una cueva', 'Con el fuego de la caverna'] },
    { p: '¿Qué debe hacer quien conoce la Idea de Bien?', ops: ['Volver a liberar a los demás', 'Quedarse fuera, lejos de los prisioneros', 'Olvidar lo que ha visto para ser feliz'] }
  ],
  alma_tripartita: [
    { p: 'En el mito del carro alado, ¿qué representa el auriga?', ops: ['El alma racional', 'El alma irascible', 'El alma concupiscible'] },
    { p: '¿Qué virtud corresponde al alma irascible?', ops: ['La fortaleza', 'La templanza', 'La prudencia'] }
  ],
  justicia_platon: [
    { p: '¿Qué es la justicia para Platón?', ops: ['Armonía: cada parte hace lo suyo', 'Que todos hagan lo mismo por igual', 'Que mande el más fuerte del grupo'] },
    { p: '¿Quién gobierna en el Estado ideal de Platón?', ops: ['Los filósofos', 'Los guardianes', 'Los productores'] }
  ],
  giges: [
    { p: '¿Qué pregunta plantea el anillo de Giges?', ops: ['¿Serías justo si nadie te viera?', '¿Se puede ser invisible de verdad?', '¿Quién debe gobernar la ciudad?'] },
    { p: 'Para Platón, ¿por qué es buena la justicia?', ops: ['Porque es la salud del alma', 'Solo por la buena fama que da', 'Porque evita los castigos de la ley'] }
  ],
  comentario_pau: [
    { p: 'En el comentario de la PAU, ¿qué pide la cuestión 1?', ops: ['Las ideas y el problema del texto', 'Comparar con otra época', 'Tu opinión personal sobre el tema'] },
    { p: 'En el comentario de la PAU, ¿qué pide la cuestión 3?', ops: ['Comparar con un autor de otra época', 'Resumir el texto entero con tus palabras', 'Explicar la vida y la obra del autor'] }
  ],
  muerte_dios: [
    { p: '¿Qué significa «Dios ha muerto» para Nietzsche?', ops: ['Que la fe que sostenía los valores ya no se sostiene', 'Que el cristianismo ha prohibido hablar de Dios', 'Que la ciencia ha demostrado que Dios no existe'] },
    { p: '¿Qué hace la gente de la plaza cuando el loco busca a Dios?', ops: ['Se ríe de él', 'Le ayuda a buscar', 'Llama a los sacerdotes'] }
  ],
  nihilismo: [
    { p: '¿Qué es el nihilismo?', ops: ['La pérdida de valor de los valores supremos', 'Una religión nueva que sustituye a Dios', 'La confianza total en la ciencia'] },
    { p: '¿Qué hace el nihilismo activo?', ops: ['Destruye los viejos valores para crear otros', 'Se queda en la desesperación', 'Busca enseguida un dios nuevo'] }
  ],
  verdad_vida: [
    { p: 'Según el §110, ¿dónde está la fuerza de un conocimiento?', ops: ['En su antigüedad y en que sirve para vivir', 'En su grado de verdad', 'En que lo enseñen los sabios'] },
    { p: '¿Qué fueron las primeras «verdades» según Nietzsche?', ops: ['Errores útiles para sobrevivir', 'Ideas eternas que recordamos', 'Descubrimientos de los eleáticos'] }
  ],
  razon_lenguaje: [
    { p: '¿Por qué, según Nietzsche, no nos libramos de Dios?', ops: ['Porque seguimos creyendo en la gramática', 'Porque los sentidos nos engañan', 'Porque la ciencia aún no lo ha refutado'] },
    { p: '¿Qué cree el lenguaje sobre el «yo»?', ops: ['Que es una sustancia', 'Que es una metáfora', 'Que no existe'] }
  ],
  egipticismo: [
    { p: '¿Qué es el «egipticismo» de los filósofos?', ops: ['Momificar las cosas, sacarlas del devenir', 'Estudiar la filosofía del antiguo Egipto', 'Confiar en los sentidos por encima de todo'] },
    { p: 'Para los filósofos que critica Nietzsche, ¿qué es una objeción?', ops: ['El cambio, la vejez, la muerte', 'Los conceptos eternos', 'La lógica y las matemáticas'] }
  ],
  sentidos_nietzsche: [
    { p: 'Según Nietzsche, ¿qué pone la mentira en lo que muestran los sentidos?', ops: ['La razón', 'La sensibilidad', 'El cuerpo'] },
    { p: '¿A qué filósofo salva Nietzsche, aunque también fue injusto con los sentidos?', ops: ['Heráclito', 'Parménides', 'Platón'] }
  ],
  mundo_verdadero: [
    { p: 'Para Nietzsche, ¿cuál es el único mundo?', ops: ['El aparente, el de los sentidos', 'El verdadero, el de las Ideas', 'Ninguno de los dos'] },
    { p: '¿De qué es síntoma dividir el mundo en «verdadero» y «aparente»?', ops: ['De vida descendente (décadence)', 'De un pensamiento científico riguroso', 'De amor por la vida'] }
  ],
  lo_conocido: [
    { p: 'Según el §355, ¿qué hay detrás de nuestra necesidad de conocer?', ops: ['El miedo a lo extraño', 'El amor a la verdad', 'La curiosidad desinteresada'] },
    { p: '¿Por qué lo acostumbrado es lo más difícil de conocer?', ops: ['Porque no lo vemos como problema', 'Porque está muy lejos de nosotros', 'Porque cambia constantemente'] }
  ],
  espiritus_libres: [
    { p: '¿Cómo viven los espíritus libres la muerte de Dios?', ops: ['Como una aurora: el mar vuelve a estar abierto', 'Como una tragedia sin remedio', 'Como algo que no les afecta'] },
    { p: 'Según el §343, ¿qué se desmoronará al caer la fe en Dios?', ops: ['Toda la moral europea', 'Solo las iglesias', 'La ciencia moderna'] }
  ],
  martillo: [
    { p: '¿Qué hace la «filosofía del martillo»?', ops: ['Golpea los ídolos para ver que están huecos', 'Construye un sistema sólido y definitivo', 'Defiende los valores tradicionales'] },
    { p: 'Para Nietzsche, ¿qué viene después de destruir?', ops: ['Crear valores nuevos', 'Volver a los antiguos', 'No hacer nada'] }
  ],
  perspectiva_ortega: [
    { p: 'Para Ortega, ¿qué hace la perspectiva con la realidad?', ops: ['La organiza', 'La deforma', 'La copia sin cambiar nada'] },
    { p: '¿Cómo se alcanza la verdad integral?', ops: ['Juntando lo que ven distintas perspectivas', 'Eligiendo la perspectiva de la mayoría', 'Mirando desde ningún sitio'] }
  ],
  racionalismo_relativismo: [
    { p: 'Según Ortega, ¿qué hace el relativismo?', ops: ['Renuncia a la verdad para salvar la vida', 'Renuncia a la vida para salvar la verdad', 'Une vida y verdad'] },
    { p: '¿Qué sujeto inventa el racionalismo?', ops: ['Un sujeto puro, igual en todas las épocas', 'Un sujeto distinto en cada época', 'Ninguno: no le hace falta'] }
  ],
  realidad_radical: [
    { p: 'Para Ortega, ¿cuál es la realidad radical?', ops: ['La vida de cada uno', 'El yo que piensa', 'Las cosas del mundo'] },
    { p: '¿Qué contesta Ortega al «pienso, luego existo»?', ops: ['Vivo, luego existo', 'Dudo, luego existo', 'Siento, luego existo'] }
  ],
  circunstancia: [
    { p: '¿Qué es la circunstancia?', ops: ['El mundo en cuanto me afecta', 'Una cosa que existe sin mí', 'Lo que yo imagino'] },
    { p: 'Dentro de la circunstancia, ¿hay libertad?', ops: ['Sí: un margen para decidir', 'No: todo está decidido', 'Solo si la elegimos nosotros'] }
  ],
  perspectivismo: [
    { p: 'Según Nietzsche, ¿qué es todo conocimiento?', ops: ['Una interpretación', 'Una copia exacta del mundo', 'Un recuerdo de las Ideas'] },
    { p: '¿Qué idea resume el perspectivismo?', ops: ['No hay hechos, solo interpretaciones', 'Todo lo que existe es materia en movimiento', 'La verdad es la misma para cualquiera'] }
  ],
  circunstancia: [
    { p: '¿Cómo sigue «Yo soy yo y mi circunstancia»?', ops: ['«y si no la salvo a ella no me salvo yo»', '«y la razón pura debe estar por encima de ella»', '«y ninguna de las dos depende de la otra»'] },
    { p: 'Para Ortega, ¿cómo es la relación entre la persona y su entorno?', ops: ['Son inseparables', 'Son independientes', 'El entorno no importa'] }
  ],
  comentario: [
    { p: '¿Qué identifica primero un buen comentario de texto?', ops: ['El tema y la tesis del autor', 'La biografía completa del autor', 'Los errores del texto'] },
    { p: '¿Con qué relaciona el comentario el texto?', ops: ['Con el resto de su filosofía', 'Con las noticias de actualidad que conozcas', 'Con la opinión del profesor'] }
  ],
  disertacion: [
    { p: 'En una disertación, ¿qué se hace con la objeción?', ops: ['Recogerla y responderla', 'Evitarla para no liarse', 'Ponerla al final, sin más'] },
    { p: '¿Cómo termina una buena disertación?', ops: ['Retomando la tesis', 'Con una pregunta que quede sin responder', 'Con una cita famosa y nada más'] }
  ]
};

// Puntos de Memoria: primera vez y repaso
const MEMORIA_PRIMERA = 0.3, MEMORIA_REPASO = 0.1;
// Escenas que pasan hasta que una nota fallada vuelve para repasarla
const ESCENAS_HASTA_REPASO = 4;

// Estado de cada nota: undefined (nueva), 'ok', 'ok2' (acertada en repaso), 'fallo' (espera repaso), 'repaso' (toca repasar)
const Notas = {
  estado(r, id) { return r.get('notaEstado_' + id); },
  porArchivar(r, id) { const e = Notas.estado(r, id); return !e || e === 'repaso'; },
  nuevas(r) { return Estado.lista(r, 'notas').filter(id => CONCEPTOS[id] && Notas.porArchivar(r, id)); },
  archivadas(r) { return Estado.lista(r, 'notas').filter(id => CONCEPTOS[id] && !Notas.porArchivar(r, id)); },
  tienePregunta(id) { return !!PREGUNTAS_NOTAS[id]; },

  pregunta(r, id) {
    const versiones = PREGUNTAS_NOTAS[id];
    return versiones[Notas.estado(r, id) === 'repaso' ? 1 % versiones.length : 0];
  },

  // Archiva sin pregunta (Recuerdos)
  archivarSinPregunta(r, id) { r.set('notaEstado_' + id, 'ok'); },

  // Registra la respuesta; devuelve los puntos ganados
  responder(r, id, acierto) {
    const repaso = Notas.estado(r, id) === 'repaso';
    if (acierto) {
      r.set('notaEstado_' + id, repaso ? 'ok2' : 'ok');
      const puntos = repaso ? MEMORIA_REPASO : MEMORIA_PRIMERA;
      Estado.sumarNota(r, 'memoria', puntos);
      return puntos;
    }
    r.set('notaEstado_' + id, 'fallo');
    r.set('notaRepaso_' + id, (r.get('escenasVistas') || 0) + ESCENAS_HASTA_REPASO);
    return 0;
  },

  // Al entrar en una escena: las notas falladas vuelven cuando toca repasarlas
  alEntrarEnEscena(r) {
    const n = (r.get('escenasVistas') || 0) + 1;
    r.set('escenasVistas', n);
    Estado.lista(r, 'notas').forEach(id => {
      if (Notas.estado(r, id) === 'fallo' && n >= (r.get('notaRepaso_' + id) || 0)) {
        r.set('notaEstado_' + id, 'repaso');
        Estado.avisar(r, 'Nota para repasar: ' + CONCEPTOS[id].titulo);
      }
    });
  }
};
