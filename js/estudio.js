// Apuntes de estudio para la PAU (app «Apuntes» del móvil).
// Contenido tomado de los apuntes de clase de Manuel Higueras y José Manuel Jiménez.
//
// Cómo se desbloquea:
//  · Cada BLOQUE se abre con la historia (la disertación, tras la noche del capítulo 0).
//  · Dentro de un bloque, cada LECCIÓN se abre al superar la comprobación de la anterior (2 de 3).
//  · El MODELO RESUELTO se abre al superar todas las lecciones del bloque.
//  · Practicar sube el atributo del bloque: +0,1 por cada acierto que mejora tu mejor marca,
//    con un tope por bloque (tope). Repetir sirve para estudiar, pero no infla la nota.

const APUNTES = [
  {
    id: 'disertacion',
    titulo: 'La disertación',
    subtitulo: '¿Cómo hacer una buena disertación filosófica?',
    atributo: 'disertacion',
    tope: 1.5,
    abierto: r => Estado.lista(r, 'notas').includes('disertacion'),
    // Cada página: { titulo, texto, formulas?, fuente? }. fuente 'herramientas' = sale en el visor del USB
    lecciones: [
      {
        id: 'dis_1',
        titulo: 'Qué es y cuánto vale',
        paginas: [
          { titulo: 'Qué es', fuente: 'herramientas',
            texto: 'Un escrito argumentativo en el que se defiende una postura fundamentada ante una pregunta o un dilema conceptual.\n\nSe exige definir los términos con rigor, construir un razonamiento lógico y dialogar con autores o corrientes del pensamiento.' },
          { titulo: 'En la PAU',
            texto: 'Es la primera parte del examen: una cuestión de actualidad que respondes en 400 palabras como máximo.\n\nVale el 25 % de la nota. Es la única parte en la que no te preguntan por un autor concreto: te preguntan a ti.' },
          { titulo: 'Estructura', fuente: 'herramientas',
            texto: 'Se estructura en introducción, desarrollo y conclusión.\n\nE incluye necesariamente la presentación y refutación de contraargumentos para reforzar la tesis final.' }
        ],
        test: [
          { p: '¿Cuántas palabras puede tener, como máximo, la disertación de la PAU?', o: ['250', '400', '600'], c: 1 },
          { p: 'Además de tus argumentos, ¿qué es imprescindible?', o: ['Una cita literal de un autor famoso', 'Las objeciones y su refutación', 'Un resumen de la historia de la filosofía'], c: 1 },
          { p: '¿Cuánto pesa la disertación en la nota del examen?', o: ['El 25 %', 'El 10 %', 'La mitad'], c: 0 }
        ]
      },
      {
        id: 'dis_2',
        titulo: 'Antes de escribir',
        paginas: [
          { titulo: 'Analizar el enunciado', fuente: 'herramientas',
            texto: 'Subraya los conceptos clave y detecta cuál es el dilema o la paradoja implícita.\n\nUna pregunta de disertación casi nunca es tan simple como parece: busca la tensión que esconde.' },
          { titulo: 'Define tu tesis', fuente: 'herramientas',
            texto: 'Decide cuál será tu postura respecto al tema:\n\n· A favor\n· En contra\n· Matización fundada' },
          { titulo: 'Esquematiza tus ideas', fuente: 'herramientas',
            texto: 'Anota al menos 2 argumentos sólidos, 1 o 2 contraargumentos y los autores o ejemplos reales que los respaldan.' },
          { titulo: 'Un ejemplo (1)',
            texto: '«¿Cómo afectan a las personas jóvenes la realidad virtual y el mundo digital?»\n\nTormenta de ideas: la identidad, la percepción de la realidad, las relaciones.\n\nPunto de vista: han revolucionado su día a día, para bien y para mal.' },
          { titulo: 'Un ejemplo (2)',
            texto: 'Argumentos y objeciones para cada idea. Identidad: permite expresar facetas propias y romper la timidez; pero puede idealizarse y acabar en una crisis de identidad.\n\nDespués: redactar y comprobar los criterios de corrección.' }
        ],
        test: [
          { p: '¿Qué tres tipos de tesis puedes defender?', o: ['Introducción, desarrollo o conclusión', 'Ontológica, ética o política', 'A favor, en contra o matizada'], c: 2 },
          { p: 'En el ejemplo, ¿qué se hace antes de elegir el punto de vista?', o: ['Redactar la introducción', 'Una tormenta de ideas', 'Buscar una cita célebre'], c: 1 },
          { p: '¿Cuántos argumentos sólidos debes anotar, como mínimo?', o: ['Dos', 'Uno', 'Cinco'], c: 0 }
        ]
      },
      {
        id: 'dis_3',
        titulo: 'La introducción',
        paginas: [
          { titulo: 'Objetivo', fuente: 'herramientas',
            texto: 'Unas 100 palabras. Presentar el problema y la postura: ¿de qué vamos a hablar y qué voy a defender?',
            formulas: ['En el debate público contemporáneo se da por sentado que […]; sin embargo, un análisis riguroso nos obliga a cuestionar si…'] },
          { titulo: 'Definición', fuente: 'herramientas',
            texto: 'Define y explica los términos clave que aparecen en el título de la disertación.\n\nSi puedes, empieza con algo que atrape: una frase célebre, una pregunta retórica o un dato impactante.' },
          { titulo: 'Contextualización', fuente: 'herramientas',
            texto: 'Contextualiza el problema en la actualidad, con información sobre el estado o la situación actual.',
            formulas: ['Resulta ciertamente paradójico que, en una época caracterizada por [las redes sociales], nos encontremos al mismo tiempo con que [las personas se sienten más solas que nunca].'] },
          { titulo: 'Tesis', fuente: 'herramientas',
            texto: 'Declara explícitamente cuál será la postura defendida: a favor, en contra o matización.',
            formulas: ['Sin caer en un rechazo tajante ni en una aceptación ciega, defenderé una postura intermedia: es necesario aceptar […] siempre y cuando…'] },
          { titulo: 'Hoja de ruta', fuente: 'herramientas',
            texto: 'Haz explícito el camino que vas a recorrer: argumentos a favor, en contra y, finalmente, la conclusión.',
            formulas: ['Para fundamentar esta tesis, en primer lugar analizaré […]; a continuación, me haré cargo de la principal objeción que sostiene […]; y, finalmente, refutaré dicha crítica para llegar a…'] }
        ],
        test: [
          { p: '¿Qué es la «hoja de ruta»?', o: ['La lista de autores que citarás', 'El anuncio del camino del texto', 'El borrador que no se entrega'], c: 1 },
          { p: 'En la introducción, la tesis debe aparecer…', o: ['Solo insinuada con una pregunta', 'Reservada para el final', 'Declarada de forma explícita'], c: 2 },
          { p: '¿Qué se define en la introducción?', o: ['Los términos clave del título', 'La biografía del autor', 'Todas las palabras difíciles del texto'], c: 0 }
        ]
      },
      {
        id: 'dis_4',
        titulo: 'El desarrollo',
        paginas: [
          { titulo: 'Objetivo', fuente: 'herramientas',
            texto: 'Unas 250 palabras: 150 a favor y 100 para la objeción y su refutación.\n\nArgumentar, contraargumentar y refutar: ¿por qué tengo razón y por qué la postura contraria no es suficiente?' },
          { titulo: 'Argumento 1', fuente: 'herramientas',
            texto: 'Explicación lógica del primer punto a favor de la tesis. Apóyate en un autor o en una teoría filosófica.',
            formulas: ['El argumento de mayor peso en favor de esta tesis se apoya en la idea de que…', 'En primer lugar, cabe argumentar que […], tal y como sostuvo [Autor] al señalar que […].'] },
          { titulo: 'Argumento 2', fuente: 'herramientas',
            texto: 'Añade, si puedes, un segundo argumento que implique otro punto de vista diferente del primero.',
            formulas: ['Esta interpretación engarza directamente con la propuesta de [Autor X], quien demostró que…'] },
          { titulo: 'Contraargumentación', fuente: 'herramientas',
            texto: 'Exposición honesta de la postura opuesta o de la crítica más fuerte que se le podría hacer a tu tesis.',
            formulas: ['Los detractores de esta postura podrían señalar, con aparente razón, que…', 'Frente a la tesis defendida, la tradición [utilitarista / racionalista / empirista] argumentaría que…'] },
          { titulo: 'Refutación', fuente: 'herramientas',
            texto: 'Demuestra por qué el contraargumento presentado es insuficiente, incompleto o incoherente frente a tu tesis.',
            formulas: ['Frente a esta crítica, cabe responder que […]'] }
        ],
        test: [
          { p: '¿Qué es refutar?', o: ['Repetir tu tesis con otras palabras', 'Citar a un autor que piensa como tú', 'Mostrar por qué la objeción no basta'], c: 2 },
          { p: '¿Cómo debe presentarse el contraargumento?', o: ['Con honestidad, en su versión más fuerte', 'Brevemente, sin darle importancia', 'Solo si el enunciado lo pide expresamente'], c: 0 },
          { p: 'El segundo argumento conviene que…', o: ['repita el primero con un ejemplo', 'aporte un punto de vista distinto', 'sea una pregunta retórica'], c: 1 }
        ]
      },
      {
        id: 'dis_5',
        titulo: 'La conclusión',
        paginas: [
          { titulo: 'Objetivo', fuente: 'herramientas',
            texto: 'Unas 50 palabras. Recapitular y cerrar: ¿a qué respuesta definitiva hemos llegado y qué implicaciones tiene?\n\nY antes de entregar, cuenta: máximo 400 palabras en total.' },
          { titulo: 'Síntesis', fuente: 'herramientas',
            texto: 'Resume en dos o tres frases las premisas fundamentales mostradas en el desarrollo, sin aportar ideas nuevas.',
            formulas: ['En conclusión, el análisis realizado demuestra que […]'] },
          { titulo: 'Reafirmación', fuente: 'herramientas',
            texto: 'Vuelve a enunciar la respuesta al problema inicial, ahora respaldada por todo el análisis previo.',
            formulas: ['Si bien es cierto que […], la postura más plausible es […]', 'Así pues, la respuesta a la pregunta inicial exige sostener que […], dado que los intentos de negar esta premisa conducen a…'] },
          { titulo: 'Cierre', fuente: 'herramientas',
            texto: 'Termina con una pregunta abierta, una consecuencia ética o social o una breve reflexión sobre las implicaciones del tema en el futuro.',
            formulas: ['Lejos de clausurar el debate, esta conclusión nos abre a un nuevo e ineludible interrogante: ¿en qué medida la sociedad actual está dispuesta a…?', 'Esto nos obliga a replantearnos en el futuro cómo […]'] }
        ],
        test: [
          { p: '¿Qué NO debe aparecer en la conclusión?', o: ['La tesis reafirmada', 'Ideas nuevas', 'Una pregunta abierta'], c: 1 },
          { p: '¿Qué hace la síntesis?', o: ['Añade un último argumento', 'Cita a un autor nuevo', 'Resume las premisas del desarrollo'], c: 2 },
          { p: 'Un buen cierre puede ser…', o: ['una pregunta sobre el futuro', 'el primer argumento a favor', 'la definición de los términos'], c: 0 }
        ]
      }
    ],
    modelo: {
      titulo: 'Modelo resuelto',
      pregunta: '¿Cómo afectan a las personas jóvenes en la actualidad la realidad virtual y el mundo digital?',
      partes: [
        { etiqueta: 'Introducción', nota: 'Presenta el tema y la postura: ventajas y desafíos.',
          texto: 'La realidad virtual y el mundo digital han revolucionado el día a día de todos los seres humanos y, muy especialmente, de las personas jóvenes. Estas tecnologías, aunque ofrecen a las personas jóvenes oportunidades de autoexpresión y conexión muy enriquecedoras, también plantean desafíos significativos que requieren un análisis filosófico profundo y sereno.' },
        { etiqueta: 'Desarrollo · 1', nota: 'Argumento y objeción: la identidad.',
          texto: 'Uno de sus impactos más evidentes es en la construcción de la identidad. Las personas jóvenes utilizan las redes sociales para experimentar y expresar diferentes facetas de sí mismos, siendo muy positivo para romper la timidez y las fobias sociales. Sin embargo, esta identidad digital a menudo se idealiza y acaba distorsionando el yo auténtico, pudiendo desembocar en una crisis de identidad.' },
        { etiqueta: 'Desarrollo · 2', nota: 'Diálogo con un autor: la caverna de Platón.',
          texto: 'En segundo lugar, la sobreexposición a la realidad virtual también puede alterar la percepción de la realidad, poniendo de rabiosa actualidad la célebre caverna platónica en la que la apariencia acaba ocupando el papel de la realidad. En efecto, la costumbre de interactuar con simulaciones puede acabar afectando a la responsabilidad y la empatía al normalizar determinados comportamientos dañinos como consecuencia de no distinguir lo real de lo virtual.' },
        { etiqueta: 'Desarrollo · 3', nota: 'Argumento («si bien…») y objeción («sin embargo…»).',
          texto: 'Además, el evidente impacto de la realidad virtual y el mundo digital en el proceso de socialización también puede afectar a la calidad de las relaciones interpersonales, de manera que, si bien las plataformas digitales permiten una conectividad global con innumerables ventajas para mantener conectadas a las personas separadas por miles de kilómetros, sin embargo, muchas veces se trata de interacciones efímeras y superficiales.' },
        { etiqueta: 'Desarrollo · 4', nota: 'Consecuencia y ampliación ética.',
          texto: 'Así, la falta de profundidad en las relaciones digitales puede acabar aumentando la soledad y el aislamiento emocional entre los jóvenes, afectando a su salud mental.\n\nPor último, el ciberacoso, la ciberdelincuencia y la presión social virtual representan dilemas éticos de total actualidad no solo para las personas jóvenes, sino para toda la humanidad.' },
        { etiqueta: 'Conclusión', nota: 'Síntesis de las tres ideas y cierre.',
          texto: 'En conclusión, la realidad virtual y el mundo digital han supuesto un impacto profundo y multifacético en las personas jóvenes, ofreciendo un amplio abanico para la exploración y la conexión, pero planteando al mismo tiempo grandes desafíos en relación a la construcción de identidades auténticas, la percepción de la realidad y la calidad de las relaciones interpersonales.' },
        { etiqueta: 'Conclusión (cierre)', nota: 'Termina mirando hacia adelante.',
          texto: 'Estos desafíos, sin duda, han de ser abordados con rigurosidad para asegurarnos de que la realidad virtual y el mundo digital enriquecen la vida de las personas jóvenes en lugar de empobrecerla, además de garantizar su adecuada protección frente a la ciberdelincuencia.' }
      ]
    }
  },
  // Bloques que se abrirán con la historia (contenido pendiente)
  { id: 'comentario', titulo: 'El comentario de texto', cerrado: 'Más adelante' },
  {
    id: 'platon',
    titulo: 'Platón',
    subtitulo: '¿Qué es lo real y cómo podemos conocerlo?',
    atributo: 'teoria',
    tope: 1.5,
    cerrado: 'Capítulo 1',
    abierto: r => (r.get('c1_paso') || 0) >= 1,
    // Las lecciones de Platón se abren con la historia (requisito), no por superar la anterior
    lecciones: [
      {
        id: 'pla_1', titulo: 'Vida y contexto',
        requisito: r => (r.get('c1_paso') || 0) >= 1, cuando: 'Capítulo 1',
        paginas: [
          { titulo: 'Discípulo de Sócrates',
            texto: 'Platón fue discípulo de Sócrates y maestro de Aristóteles. Con ellos se trazan las dos grandes coordenadas del pensamiento occidental: toda filosofía posterior estará influida, en uno u otro sentido, por la platónica.' },
          { titulo: 'Atenas en guerra',
            texto: 'Nació en Atenas en el 427 a. C., en plenas Guerras del Peloponeso, en una familia aristocrática educada para el gobierno.\n\nEn el 404 a. C. Atenas se rinde ante Esparta, que impone el Régimen de los Treinta Tiranos. Restaurada la democracia, en el 399 a. C. condena a muerte a Sócrates.' },
          { titulo: 'La muerte de Sócrates',
            texto: 'La muerte de Sócrates, prototipo de persona justa, marcó de forma casi traumática su vida y su obra.\n\nPor eso el gran objetivo de su filosofía es la justicia en la polis. Lo intentó en la práctica: viajó tres veces a Siracusa, y las tres salió defraudado.' },
          { titulo: 'La Academia',
            texto: 'Fundó la Academia, considerada la primera universidad de Occidente. Allí escribió sus Diálogos, con Sócrates como protagonista. Murió en el 347 a. C.\n\nInfluencias: de Heráclito, el devenir; de Parménides, la distinción entre lo inteligible y lo sensible; de Sócrates, la búsqueda de definiciones universales.' }
        ],
        test: [
          { p: '¿Qué hecho marcó de forma decisiva la vida y la obra de Platón?', o: ['La fundación de la Academia', 'La muerte de Sócrates', 'Su viaje a Egipto'], c: 1 },
          { p: '¿Cuál es el objetivo principal de su filosofía, según tus apuntes?', o: ['La justicia en la polis', 'Explicar el movimiento de los astros', 'Demostrar la existencia de los dioses'], c: 0 },
          { p: '¿De quién toma la distinción entre lo inteligible y lo sensible?', o: ['De los sofistas', 'De Heráclito', 'De Parménides'], c: 2 }
        ]
      },
      {
        id: 'pla_2', titulo: 'Ontología: las Ideas',
        requisito: r => (r.get('c1_paso') || 0) >= 3, cuando: 'Tras la caverna',
        paginas: [
          { titulo: 'Las Ideas',
            texto: 'Decimos que algunas cosas son justas o bellas. Pero, además, existen la Justicia y la Belleza en sí: las Ideas.\n\nNo son conceptos mentales: son realidades que existen por sí mismas. Más aún, son la realidad misma.' },
          { titulo: 'Cómo son',
            texto: 'Cada Idea es única, eterna, inmutable y solo captable por la inteligencia. Son la causa de las cosas: algo es bello gracias a la Idea de Belleza.\n\nLas cosas, en cambio, son múltiples, cambiantes y captables por los sentidos: tienen menos realidad.' },
          { titulo: 'Los dos mundos',
            texto: 'Dualismo ontológico: el mundo inteligible de las Ideas, plenamente real, y el mundo sensible de las cosas, cambiante y aparente.\n\nLa relación entre ambos es de participación (las cosas participan de las Ideas) y de imitación (las cosas imitan a las Ideas).' },
          { titulo: 'La jerarquía',
            texto: 'Las Ideas forman una pirámide. En la cúspide está la Idea de Bien, causa de la verdad y del ser de todo. Platón la compara con el sol.\n\nJunto a ella, las realidades supremas: la Belleza y la Justicia. En la posesión de estas tres reside la sabiduría.' }
        ],
        test: [
          { p: 'Para Platón, las Ideas son…', o: ['Pensamientos que cada uno tiene en la cabeza', 'Realidades que existen por sí mismas', 'Nombres que ponemos a las cosas'], c: 1 },
          { p: '¿Cómo se relacionan las cosas con las Ideas?', o: ['Por participación e imitación', 'Las Ideas son copias de las cosas', 'No tienen ninguna relación'], c: 0 },
          { p: '¿Qué Idea ocupa la cúspide?', o: ['La Idea de Justicia', 'La Idea de Belleza', 'La Idea de Bien'], c: 2 }
        ]
      },
      {
        id: 'pla_3', titulo: 'Epistemología',
        requisito: r => (r.get('c1_paso') || 0) >= 8, cuando: 'Tras la azotea',
        paginas: [
          { titulo: 'El problema',
            texto: 'Si las Ideas pertenecen a otro mundo, ¿cómo podemos conocerlas? Platón responde con dos doctrinas: la reminiscencia y la dialéctica.\n\nPara los griegos, ciencia es conocimiento. Y el auténtico conocimiento, el de las Ideas, termina en el Bien.' },
          { titulo: 'La reminiscencia',
            texto: 'El alma racional moró en el mundo inteligible y contempló las Ideas. Al unirse a un cuerpo, las olvida.\n\nPero como las cosas imitan a las Ideas, al verlas el alma puede recordarlas. Lo sensible no da el conocimiento, pero es ocasión para el recuerdo: conocer es recordar.' },
          { titulo: 'La línea',
            texto: 'Dos mundos, dos conocimientos: opinión (doxa) para lo sensible y ciencia (episteme) para lo inteligible.\n\nLo sensible: imágenes (imaginación, eikasía) y objetos (creencia, pístis). Lo inteligible: entidades matemáticas (pensamiento discursivo, diánoia) e Ideas (inteligencia, nóesis).' },
          { titulo: 'La dialéctica',
            texto: 'El conocimiento es un ascenso cuyo método es la dialéctica: pasar de Idea en Idea hasta la Idea suprema.\n\nEn el Banquete, Diótima lo explica con la belleza: de los cuerpos bellos a las normas y la ciencia, y de ahí a lo Bello en sí. Hay también una dialéctica descendente: del Bien a las demás Ideas.' }
        ],
        test: [
          { p: 'Para Platón, el conocimiento sensible…', o: ['Es la única fuente de verdad que tenemos', 'Sirve de ocasión para el recuerdo', 'No tiene ningún valor'], c: 1 },
          { p: '¿Qué facultad corresponde a las entidades matemáticas?', o: ['Diánoia', 'Pístis', 'Eikasía'], c: 0 },
          { p: '¿Qué es la dialéctica?', o: ['El arte de convencer en la asamblea', 'Una forma de opinión', 'El ascenso de Idea en Idea'], c: 2 }
        ]
      },
      {
        id: 'pla_4', titulo: 'Antropología',
        requisito: r => (r.get('c1_paso') || 0) >= 14, cuando: 'Esa noche',
        paginas: [
          { titulo: 'Dualismo antropológico',
            texto: 'El ser humano es una unión accidental de cuerpo y alma, como el jinete y su caballo.\n\nEl cuerpo es la cárcel del alma: con sus necesidades y deseos le impide buscar la verdad. El alma, creada por el Demiurgo, es el verdadero yo.' },
          { titulo: 'El alma tripartita',
            texto: 'Racional: conocimiento; propia de los filósofos; virtud, la prudencia.\nIrascible: valor; propia de los guardianes; virtud, la fortaleza.\nConcupiscible: deseos; propia de los productores; virtud, la templanza.\n\nEl mito del carro alado: el auriga (razón) guía dos caballos, uno bueno y otro difícil.' },
          { titulo: 'La inmortalidad',
            texto: 'Tres argumentos:\n· Reminiscencia: el alma recuerda las Ideas, luego existía antes.\n· Simplicidad: solo se corrompe lo compuesto; el alma es simple.\n· Automovimiento: el alma es principio de vida y movimiento por sí misma.\n\nLegado órfico-pitagórico: también la transmigración.' }
        ],
        test: [
          { p: 'Para Platón, la unión de cuerpo y alma es…', o: ['Natural y perfecta', 'Accidental', 'Imposible'], c: 1 },
          { p: '¿Qué virtud corresponde al alma irascible?', o: ['La prudencia', 'La templanza', 'La fortaleza'], c: 2 },
          { p: 'En el carro alado, el auriga representa…', o: ['El alma racional', 'El cuerpo y sus necesidades', 'Los deseos del alma'], c: 0 }
        ]
      },
      {
        id: 'pla_5', titulo: 'Ética y política',
        requisito: r => (r.get('c1_paso') || 0) >= 15, cuando: 'Tras el informe',
        paginas: [
          { titulo: 'La justicia como armonía',
            texto: 'Frente al relativismo de los sofistas, la justicia se puede definir objetivamente, analizando bien la naturaleza humana, sin olvidar la razón.\n\nLa justicia es armonía: cada parte del alma hace lo suyo, con su virtud, y la razón al mando.' },
          { titulo: 'Dos principios',
            texto: 'Correlación estructural: el Estado tiene la misma estructura que el alma. Productores (templanza), guardianes (fortaleza) y gobernantes (prudencia).\n\nEspecialización funcional: cada uno se dedica a la tarea que le corresponde por naturaleza.' },
          { titulo: 'El gobierno de los sabios',
            texto: 'Gobiernan los filósofos, porque conocen el Bien. «No cesará en sus males el género humano hasta que los verdaderos filósofos ocupen el gobierno» (Carta VII).\n\nLa educación (paideia) es la tarea central del Estado, que busca hacer mejores a los ciudadanos.' },
          { titulo: 'La utopía',
            texto: 'Igualdad entre hombres y mujeres en la educación y en el acceso al gobierno. Sin familia ni propiedad privada para guardianes y gobernantes, para evitar la corrupción.\n\nEn las Leyes suaviza su postura: el gobierno de las leyes, antecedente del Estado de Derecho.' }
        ],
        test: [
          { p: '¿Qué es la justicia para Platón?', o: ['Dar a cada uno lo que pide', 'La armonía de las partes', 'La ley del más fuerte'], c: 1 },
          { p: 'Según la correlación estructural, los guardianes corresponden al…', o: ['Alma irascible', 'Alma racional', 'Alma concupiscible'], c: 0 },
          { p: '¿Por qué suprime la propiedad privada de los gobernantes?', o: ['Para que la economía crezca', 'Para pagar menos impuestos', 'Para evitar la corrupción'], c: 2 }
        ]
      },
      {
        id: 'pla_6', titulo: 'Cosmología',
        requisito: r => !!r.get('c1_hecho'), cuando: 'Fin del cap. 1',
        paginas: [
          { titulo: 'Tres principios',
            texto: 'Frente al atomismo de Demócrito, el orden no puede surgir del desorden. Platón retoma la inteligencia ordenadora de Anaxágoras y la llama Demiurgo.\n\nTres principios: las Ideas, el Demiurgo y una materia eterna y caótica.' },
          { titulo: 'Parménides y Heráclito',
            texto: 'El Demiurgo da forma a la materia imitando las Ideas: una concepción teleológica, no mecanicista.\n\nCon los dos mundos, Platón reconcilia a Parménides (el ser inmutable, en el mundo de las Ideas) y a Heráclito (el devenir, en el mundo sensible).' }
        ],
        test: [
          { p: '¿Qué hace el Demiurgo?', o: ['Crea las Ideas de la nada y después el mundo', 'Da forma a la materia imitando las Ideas', 'Gobierna la polis como un rey filósofo'], c: 1 },
          { p: '¿Cuál de estos NO es un principio de la cosmología platónica?', o: ['Los átomos', 'Las Ideas', 'La materia caótica'], c: 0 },
          { p: 'En el mundo sensible, Platón acepta la tesis de…', o: ['Parménides', 'Demócrito', 'Heráclito'], c: 2 }
        ]
      }
    ],
    modelo: {
      titulo: 'Comentario resuelto',
      pregunta: 'Fedón. Cuestión 1: identifique y explique las ideas y el problema filosófico del texto.',
      intro: 'La primera cuestión del comentario, resuelta párrafo a párrafo con el texto del Fedón.\n\nFíjate en el orden: primero los problemas, después la idea principal con su línea, y al final cómo se explica.',
      partes: [
        { etiqueta: 'El texto', nota: 'Fedón, 74a-b (trad. de C. García Gual).',
          texto: '—Examina ya -dijo él- si esto es de este modo. Decimos que existe algo igual. No me refiero a un madero igual a otro madero ni a una piedra con otra piedra ni a ninguna cosa de esa clase, sino a algo distinto, que subsiste al margen de todos esos objetos, lo igual en sí mismo. ¿Decimos que eso es algo, o nada? […] ¿De dónde, entonces, hemos obtenido ese conocimiento? […] ¿Acaso piedras que son iguales y leños que son los mismos no le parecen algunas veces a uno iguales, y a otro no?' },
        { etiqueta: 'Los problemas', nota: 'Empieza nombrando el problema filosófico.',
          texto: 'En este fragmento Platón aborda dos problemas filosóficos, el de la realidad y el del conocimiento.' },
        { etiqueta: 'La idea principal', nota: 'Localízala en el texto, con su línea.',
          texto: 'Así, podemos encontrar la idea principal del texto en las líneas 2 y 3 cuando dice no referirse a piedras iguales o maderos iguales entre sí, sino «a algo distinto, que subsiste al margen de todos esos objetos, lo igual en sí mismo».' },
        { etiqueta: 'Los dos mundos', nota: 'Explica la idea con la teoría del autor.',
          texto: 'Platón distingue entre cosas (mundo sensible) e Ideas (mundo inteligible), en el caso de nuestro texto, entre «cosas iguales entre sí» y «lo igual en sí mismo», es decir, la Idea de igualdad. El mundo sensible es captable por los sentidos, sometido al cambio y, por tanto, aparente. El inteligible es captable por la razón, permanente y plenamente real. Y la relación entre ambos es de imitación.' },
        { etiqueta: 'El conocimiento', nota: 'El segundo problema, en las preguntas del final.',
          texto: 'También aparece el problema del conocimiento: Platón se pregunta de dónde procede el conocimiento de la Idea de igualdad, descartando que proceda de las cosas vistas, pues a partir de ellas solo lo hemos intuido. Más adelante responderá con la reminiscencia: el alma preexiste al cuerpo y solo tiene que recordar las Ideas.' }
      ]
    }
  },
  {
    id: 'descartes',
    titulo: 'Descartes',
    subtitulo: '¿Hay algo de lo que no se pueda dudar?',
    atributo: 'teoria',
    tope: 1.5,
    cerrado: 'Capítulo 2',
    abierto: r => !!r.get('c2_despierto'),
    lecciones: [
      {
        id: 'des_1', titulo: 'La modernidad',
        requisito: r => !!r.get('c2_despierto'), cuando: 'Capítulo 2',
        paginas: [
          { titulo: 'El Renacimiento',
            texto: 'El pensamiento moderno nace enfrentándose a la cultura medieval. El Renacimiento es un periodo de transición: vuelve a los clásicos griegos, pero ya no los lee al servicio de la fe.\n\nEmpieza un largo proceso de secularización: la filosofía se separa de la teología, la razón de la fe.' },
          { titulo: 'La Reforma',
            texto: 'En 1517 Lutero clava sus 95 tesis en Wittenberg: comienza la Reforma protestante y el cristianismo occidental se rompe.\n\nEn los países protestantes la Iglesia queda subordinada al Estado. La Reforma será uno de los desencadenantes del absolutismo.' },
          { titulo: 'La Revolución científica',
            texto: 'Copérnico propone el heliocentrismo y la imagen del mundo cambia: del cosmos finito y cerrado del Medievo al universo infinito y abierto de la modernidad.\n\nGalileo, Kepler y Newton traen una ciencia nueva, basada en las matemáticas y la experimentación.' },
          { titulo: 'Sin suelo firme',
            texto: 'La Escolástica se apoyaba en dos autoridades, Aristóteles y Tomás de Aquino, aceptadas por tradición. Al derrumbarse, la filosofía pierde su punto de apoyo.\n\nYa no basta con descubrimientos sueltos: hace falta un nuevo criterio de verdad. Ese será el problema de Descartes.' }
        ],
        test: [
          { p: '¿Qué hecho suele considerarse el inicio de la Reforma protestante?', o: ['La caída de Constantinopla en manos turcas', 'Las 95 tesis de Lutero', 'El juicio de la Inquisición a Galileo'], c: 1 },
          { p: '¿Qué cambio trae el heliocentrismo?', o: ['Del cosmos cerrado al universo abierto', 'Del universo infinito a un cosmos finito y ordenado', 'Ninguno: confirma a Ptolomeo'], c: 0 },
          { p: '¿Qué necesita la filosofía cuando cae la Escolástica?', o: ['Volver a leer a Aristóteles con más cuidado', 'Más autoridades religiosas que la respalden', 'Un nuevo criterio de verdad'], c: 2 }
        ]
      },
      {
        id: 'des_2', titulo: 'El racionalismo',
        requisito: r => !!r.get('c2_despierto'), cuando: 'Capítulo 2',
        paginas: [
          { titulo: 'Vida',
            texto: 'Nació en 1596 y estudió en el colegio jesuita de La Flèche, según los principios de la Escolástica.\n\nDe 1628 a 1649 vivió en Holanda, el país más tolerante de la época. Murió en Estocolmo en 1650, siendo profesor de la reina Cristina de Suecia.' },
          { titulo: 'La filosofía moderna',
            texto: 'Con el Discurso del método (1637) empieza la filosofía moderna. Su rasgo principal es la autonomía de la razón: no la limita ninguna instancia exterior (tradición, autoridad, fe), y es el tribunal supremo de lo verdadero y de lo justo.\n\nAdemás, está muy unida al triunfo de la ciencia moderna.' },
          { titulo: 'Racionalismo y empirismo',
            texto: 'Descartes inaugura el racionalismo (Spinoza, Leibniz, Malebranche), frente al empirismo inglés.\n\nLa diferencia está en el origen del conocimiento: para el empirismo, todo procede de los sentidos; para el racionalismo, el conocimiento válido procede de la razón misma.' }
        ],
        test: [
          { p: '¿Qué obra marca el inicio de la filosofía moderna?', o: ['Las Meditaciones metafísicas', 'Los Principios de la filosofía', 'El Discurso del método'], c: 2 },
          { p: 'Para el racionalismo, el conocimiento válido procede…', o: ['De la razón misma', 'De los sentidos', 'De la tradición y la autoridad'], c: 0 },
          { p: '¿Qué significa la autonomía de la razón?', o: ['Que la razón debe obedecer a la fe', 'Que ninguna autoridad externa la limita', 'Que la razón no sirve para la moral ni la política'], c: 1 }
        ]
      },
      {
        id: 'des_3', titulo: 'El método',
        requisito: r => (r.get('c2_lab') || 0) >= 6, cuando: 'Tras el laboratorio',
        paginas: [
          { titulo: 'Una sola razón',
            texto: 'Para Descartes, todas las ciencias son una sola sabiduría, porque la razón es una sola. La filosofía es como un árbol: las raíces son la metafísica, el tronco la física y las ramas las demás ciencias (medicina, mecánica y moral).\n\nSi la razón es única, también puede serlo el método.' },
          { titulo: 'Intuición y deducción',
            texto: 'Hay dos modos de conocer. La intuición capta de golpe, sin error posible, las naturalezas simples: «un concepto no dudoso de la mente pura y atenta».\n\nLa deducción recorre las conexiones entre intuiciones: no es más que una cadena de intuiciones.' },
          { titulo: 'Las cuatro reglas',
            texto: 'Evidencia: no admitir nada que no sea claro y distinto, evitando la precipitación y la prevención.\nAnálisis: dividir cada dificultad en partes simples.\nSíntesis: ascender en orden de lo simple a lo complejo.\nEnumeración: revisar todo para no omitir nada.' },
          { titulo: 'Un modelo matemático',
            texto: 'Análisis y síntesis reproducen el movimiento del conocimiento: bajar hasta lo simple y reconstruir desde ahí lo complejo.\n\nHasta entonces la razón solo se había usado así en matemáticas, con resultados admirables. Descartes quiere aplicar ese método a todo el saber.' }
        ],
        test: [
          { p: '¿Qué capta la intuición?', o: ['Las naturalezas simples', 'Las largas cadenas de razonamientos', 'Los datos que nos llegan por los sentidos'], c: 0 },
          { p: '¿Qué regla pide no omitir nada?', o: ['La evidencia', 'La síntesis, de lo simple a lo complejo', 'La enumeración'], c: 2 },
          { p: 'Precipitación y prevención son errores contra la regla de…', o: ['La síntesis, que ordena de lo simple a lo complejo', 'La evidencia', 'El análisis, que divide cada dificultad'], c: 1 }
        ]
      },
      {
        id: 'des_4', titulo: 'La duda y el cogito',
        requisito: r => (r.get('c2_biblio') || 0) >= 4, cuando: 'Tras la biblioteca',
        paginas: [
          { titulo: 'La duda metódica',
            texto: 'Para construir el edificio del saber hace falta un cimiento absolutamente cierto. Por eso Descartes elimina todo aquello de lo que se pueda dudar.\n\nNo es escepticismo: duda para encontrar la verdad. Es la labor de «desescombro» del análisis.' },
          { titulo: 'Tres niveles de duda',
            texto: 'Los sentidos: a veces nos engañan, y no conviene fiarse de quien nos ha engañado una vez.\nEl sueño: no hay señales seguras para distinguir el sueño de la vigilia.\nEl genio maligno: un ser poderoso podría engañarme incluso en las matemáticas.\n\nCada nivel es más radical que el anterior.' },
          { titulo: 'Pienso, luego existo',
            texto: 'Llegado a la duda universal, Descartes encuentra una verdad inmune a toda duda: si dudo, si me engañan, es que existo. «Cogito, ergo sum».\n\nPuedo dudar de todo, menos de que dudo. Y soy una cosa que piensa: que duda, entiende, afirma, niega, quiere, imagina y siente.' },
          { titulo: 'El criterio de verdad',
            texto: 'El cogito no es solo la primera verdad: es el modelo de toda verdad. ¿Por qué es indudable? Porque lo percibo con toda claridad y distinción.\n\nDe ahí el criterio: será verdadero todo lo que perciba con igual claridad y distinción.' }
        ],
        test: [
          { p: '¿Para qué duda Descartes?', o: ['Para demostrar que nada es cierto', 'Para encontrar una verdad indudable', 'Para criticar a la Iglesia'], c: 1 },
          { p: '¿Qué nivel de duda alcanza incluso a las matemáticas?', o: ['El genio maligno', 'Los sentidos', 'El argumento del sueño'], c: 0 },
          { p: '¿Cuál es el criterio de verdad cartesiano?', o: ['La utilidad para la vida práctica', 'El acuerdo de todos los sabios', 'La claridad y la distinción de las ideas'], c: 2 }
        ]
      },
      {
        id: 'des_5', titulo: 'Las tres sustancias',
        requisito: r => !!r.get('c2_servidores'), cuando: 'Tras NEXUS',
        paginas: [
          { titulo: 'El problema',
            texto: 'Tengo una verdad: existo como cosa que piensa. Pero ¿existe algo fuera de mi pensamiento? Descartes tiene que deducir la realidad a partir del pensamiento.\n\nSolo cuenta con dos elementos: el pensar y las ideas que piensa. Desde Descartes la filosofía es idealista: pensamos ideas, no cosas.' },
          { titulo: 'Tres tipos de ideas',
            texto: 'Adventicias: parecen venir de fuera (caballo, árbol).\nFacticias: las construye la mente (caballo alado).\nInnatas: las posee el pensamiento por sí mismo (pensamiento, existencia).\n\nEntre las innatas está la idea de infinito, que Descartes identifica con Dios.' },
          { titulo: 'Dios',
            texto: 'Tres argumentos: la idea de infinito necesita una causa infinita; yo, imperfecto, no puedo ser causa de mí mismo; y el argumento ontológico: un ser perfecto no puede carecer de existencia, igual que un triángulo no puede carecer de tres lados.' },
          { titulo: 'El mundo',
            texto: 'Dios es bueno y veraz: no permitiría que me engañe al creer que el mundo existe. Luego el mundo existe.\n\nPero solo garantiza las cualidades primarias, extensión y movimiento. Colores, sabores y sonidos (cualidades secundarias) no están en las cosas.' }
        ],
        test: [
          { p: '¿Qué tipo de idea es la de un caballo alado?', o: ['Innata, porque la mente la posee sola', 'Facticia', 'Adventicia, porque viene de fuera'], c: 1 },
          { p: '¿Qué garantiza que el mundo existe?', o: ['La veracidad de Dios', 'Los sentidos', 'Las leyes de la nueva ciencia de Galileo'], c: 0 },
          { p: 'Según Descartes, ¿qué hay realmente en los cuerpos?', o: ['Colores, sabores y sonidos', 'Formas sustanciales, como decía Aristóteles', 'Extensión, figura y movimiento'], c: 2 }
        ]
      },
      {
        id: 'des_6', titulo: 'Dualismo y balance',
        requisito: r => !!r.get('c2_hecho'), cuando: 'Fin del cap. 2',
        paginas: [
          { titulo: 'Sustancias y atributos',
            texto: 'Sustancia es lo que existe sin necesitar de otra cosa. Hay tres: Dios o sustancia infinita (atributo: infinitud), el yo o sustancia pensante (pensamiento) y los cuerpos o sustancia extensa (extensión).\n\nLos modos son sus modificaciones: dudar, imaginar, sentir… o la anchura y el volumen.' },
          { titulo: 'Dualismo antropológico',
            texto: 'Alma y cuerpo son dos sustancias independientes: un dualismo más radical que el de Platón.\n\n¿Por qué? La ciencia moderna ve el mundo material como una máquina determinista. Para salvar la libertad, Descartes pone el alma fuera de la materia.' },
          { titulo: 'Todo gracias a Dios',
            texto: 'Descartes consigue su propósito a medias: desde el yo, lo más simple, deduce el mundo, lo más complejo.\n\nPero necesita un intermediario, Dios, como garantía. Al final no está claro si todo se deduce del yo o de Dios: en la filosofía cartesiana, todo acaba siendo «gracias a Dios».' }
        ],
        test: [
          { p: '¿Cuál es el atributo de la sustancia pensante?', o: ['La extensión', 'El pensamiento', 'La infinitud'], c: 1 },
          { p: '¿Por qué separa Descartes alma y cuerpo?', o: ['Para salvar la libertad', 'Porque así lo enseña la Biblia', 'Para explicar cómo se mueven los órganos'], c: 0 },
          { p: '¿Por qué consigue su propósito solo a medias?', o: ['Porque no llega a encontrar ninguna verdad', 'Porque al final rechaza su propio método', 'Porque necesita a Dios como garantía'], c: 2 }
        ]
      }
    ],
    modelo: {
      titulo: 'Comentario resuelto',
      pregunta: 'Meditaciones, II. Cuestión 1: identifique y explique las ideas y el problema filosófico del texto.',
      intro: 'La primera cuestión del comentario, resuelta con el texto de la Meditación segunda.\n\nFíjate en el orden: el problema, las ideas secundarias (los niveles de duda) y la idea principal, siempre con su línea.',
      partes: [
        { etiqueta: 'El texto', nota: 'Meditaciones metafísicas, II (fragmento).',
          texto: '¿Acaso no soy yo el mismo que duda casi de todo, que entiende, sin embargo, ciertas cosas […]? ¿Hay algo de esto que no sea tan verdadero como es cierto que soy, que existo, aun en el caso de que estuviera siempre dormido, y de que quien me ha dado el ser empleara todas sus fuerzas en burlarme? […] Se me dirá, empero, que esas apariencias son falsas, y que estoy durmiendo. Concedo que así sea: de todas formas, es al menos muy cierto que me parece ver, oír, sentir calor, y eso es propiamente lo que en mí se llama sentir, y, así precisamente considerado, no es otra cosa que «pensar».' },
        { etiqueta: 'El problema', nota: 'Nombra el problema y cómo lo aborda.',
          texto: 'En este fragmento de la meditación segunda, Descartes aborda el problema filosófico del conocimiento a través de su célebre duda metódica, tal y como podemos ver en la línea 9 del texto donde dice «aunque pueda ocurrir (como he supuesto más arriba) que las cosas que imagino no sean verdaderas».' },
        { etiqueta: 'Ideas secundarias', nota: 'Los tres niveles de duda, localizados.',
          texto: 'En el texto podemos encontrar tres ideas secundarias, que se corresponden con los tres niveles de la duda metódica: la falacia de los sentidos (línea 13, «se me dirá, empero, que esas apariencias son falsas»), el argumento del sueño (línea 6, «aun en el caso de que estuviera siempre dormido») y el genio maligno (línea 7, «quien me ha dado el ser empleara todas sus fuerzas en burlarme»).' },
        { etiqueta: 'La idea principal', nota: 'La salida de la duda: el cogito.',
          texto: 'Y así llegamos a la idea principal del texto, la salida cartesiana a la duda metódica: el cogito ergo sum, la demostración de su existencia como cosa que piensa. Aunque un genio maligno me engañara en todo, como dice en la línea 17, «es al menos muy cierto que me parece ver, oír, sentir calor»: aunque no sea cierto lo que pienso, es indudable que yo lo pienso.' }
      ]
    }
  },
  {
    id: 'nietzsche',
    titulo: 'Nietzsche',
    subtitulo: '¿Qué pasa cuando muere Dios?',
    atributo: 'teoria',
    tope: 1.5,
    cerrado: 'Capítulo 3',
    abierto: r => !!r.get('c3_manana'),
    lecciones: [
      {
        id: 'nie_1', titulo: 'Vida y contexto',
        requisito: r => !!r.get('c3_manana'), cuando: 'Capítulo 3',
        paginas: [
          { titulo: 'El filósofo del martillo',
            texto: 'Nietzsche (1844-1900) hizo la crítica más radical de la cultura occidental: filosofía, religión, moral, ciencia.\n\nNo es irracional, sino a-racional: va contra la razón que deja fuera la vida. Con Marx y Freud forma parte de los «filósofos de la sospecha».' },
          { titulo: 'Una vida a contracorriente',
            texto: 'Hijo y nieto de pastores protestantes, acabó siendo ateo. Estudió Teología y Filología clásica y fue catedrático en Basilea muy joven.\n\nAmigo y después enemigo de Wagner. Enfermo desde joven, vivió como un nómada. En 1889 se hundió en la locura y murió en 1900.' },
          { titulo: 'Las obras',
            texto: 'El nacimiento de la tragedia, Humano, demasiado humano, La gaya ciencia (la muerte de Dios), Así habló Zaratustra, Más allá del bien y del mal, La genealogía de la moral y El crepúsculo de los ídolos, subtitulado «Cómo se filosofa con el martillo».' }
        ],
        test: [
          { p: '¿Por qué se dice que Nietzsche es a-racional y no irracional?', o: ['Porque nunca escribió sobre la razón', 'Porque critica la razón que olvida la vida', 'Porque era un científico'], c: 1 },
          { p: '¿Con quiénes forma el grupo de los «filósofos de la sospecha»?', o: ['Marx y Freud', 'Kant y Hegel, los grandes idealistas', 'Platón y Descartes, los padres del dualismo'], c: 0 },
          { p: '¿Qué obra lleva el subtítulo «Cómo se filosofa con el martillo»?', o: ['La gaya ciencia', 'Así habló Zaratustra', 'El crepúsculo de los ídolos'], c: 2 }
        ]
      },
      {
        id: 'nie_2', titulo: 'Voluntad de poder',
        requisito: r => !!r.get('c3_aula'), cuando: 'Tras el aula',
        paginas: [
          { titulo: 'Apolo y Dioniso',
            texto: 'En El nacimiento de la tragedia, la cultura griega nace de dos fuerzas: lo apolíneo (orden, medida, límite) y lo dionisíaco (el flujo de la vida que rompe todos los límites).\n\nCon Sócrates llega la decadencia: el predominio del hombre teórico, incapaz de captar la vida.' },
          { titulo: 'La vida',
            texto: 'La vida no es solo biología: es devenir, instinto, fuerza creadora, riesgo, lucha y superación.\n\nSu esencia es la voluntad de poder: el impulso que empuja a todo lo vivo a crecer y a superarse, creando formas nuevas a partir de la destrucción de las viejas.' },
          { titulo: 'Verdad y error',
            texto: 'Lo importante no es si un juicio es verdadero, sino si favorece la vida. «La verdad es aquella clase de error sin la cual una determinada especie de seres vivos no podría vivir».\n\nEl ser humano es un animal de sentido: la vida no tiene finalidad en sí, y él le añade el sentido.' }
        ],
        test: [
          { p: '¿Qué representa lo dionisíaco?', o: ['El orden, la luz y la medida', 'La vida que rompe los límites', 'La razón teórica'], c: 1 },
          { p: '¿Qué es la voluntad de poder?', o: ['El impulso de la vida a superarse', 'El deseo de mandar sobre otros en política', 'La obediencia a la moral'], c: 0 },
          { p: 'Para Nietzsche, el valor de un juicio depende de…', o: ['Que sea lógicamente correcto', 'Lo antiguo y respetado que sea', 'Que favorezca o no la vida'], c: 2 }
        ]
      },
      {
        id: 'nie_3', titulo: 'Contra la filosofía',
        requisito: r => !!r.get('c3_lengua'), cuando: 'Tras Lengua',
        paginas: [
          { titulo: 'Sócrates y Platón',
            texto: 'La ecuación socrática «razón = virtud = felicidad» le parece contraria a la vida.\n\nPlatón inaugura una interpretación moral del ser, con el Bien en la cima. El error más grave de la filosofía: despreciar el devenir e inventar un «mundo verdadero».' },
          { titulo: 'La inversión',
            texto: 'No hay Ideas eternas (Platón), ni sustancias (Aristóteles, Descartes). Solo existe el mundo espacio-temporal, cambiante, que muestran los sentidos.\n\nLo que se llamaba apariencia es lo real; y lo que se llamaba verdadero ser (lo eterno, Dios) es una invención.' },
          { titulo: 'Lenguaje y verdad',
            texto: 'Los conceptos se forman igualando lo que no es igual. La verdad es «un ejército móvil de metáforas»: ilusiones que hemos olvidado que lo son, monedas gastadas.\n\nY la gramática nos hace creer en un sujeto detrás de cada acción, en un «yo» sustancia.' }
        ],
        test: [
          { p: '¿Cuál es, para Nietzsche, el error más grave de la filosofía?', o: ['Despreciar el devenir e inventar un mundo verdadero', 'Confiar demasiado en lo que dicen los sentidos', 'Olvidar a Dios y quedarse solo con la razón'], c: 0 },
          { p: 'Para Nietzsche, lo real es…', o: ['El mundo eterno de las Ideas de Platón', 'La sustancia pensante', 'El mundo cambiante de los sentidos'], c: 2 },
          { p: 'Según Nietzsche, las verdades son…', o: ['Descubrimientos eternos e iguales para todos', 'Metáforas que olvidamos que lo son', 'Datos puros de la experiencia sensible'], c: 1 }
        ]
      },
      {
        id: 'nie_4', titulo: 'Religión y moral',
        requisito: r => !!r.get('c3_archivo'), cuando: 'Tras el archivo',
        paginas: [
          { titulo: 'Platonismo para el pueblo',
            texto: 'El cristianismo repite el esquema platónico: la vida verdadera es la del «más allá», y la de aquí es un valle de lágrimas.\n\nConvierte el sufrimiento en castigo de una culpa y pide renunciar a los sentidos, al cuerpo y a los instintos: renunciar a la vida.' },
          { titulo: 'El ideal ascético',
            texto: 'Platonismo, cristianismo, las utopías políticas y la fe ciega en la ciencia comparten un núcleo: inventar otro mundo para negar este. Es el «ideal ascético».\n\nEl ser humano «prefiere querer la nada a no querer».' },
          { titulo: 'Señores y esclavos',
            texto: 'Con el método genealógico, Nietzsche busca el origen de los valores. Hay dos morales:\n\nLa de señores dice sí a la vida: riesgo, pasión, creación.\nLa de esclavos nace del resentimiento y dice no: humildad, resignación, quietud.\n\nNo son clases sociales: son formas de vivir.' }
        ],
        test: [
          { p: '¿Por qué llama al cristianismo «platonismo para el pueblo»?', o: ['Porque repite el esquema de los dos mundos', 'Porque Platón era cristiano', 'Porque es una filosofía difícil'], c: 0 },
          { p: '¿De dónde nace la moral de esclavos?', o: ['De una voluntad de poder sana y creadora', 'Del resentimiento ante los fuertes', 'Del sentido trágico de los griegos'], c: 1 },
          { p: '«Señor» y «esclavo» son para Nietzsche…', o: ['Clases sociales en lucha por el poder', 'Razas y pueblos distintos', 'Formas de vivir: afirmar o negar'], c: 2 }
        ]
      },
      {
        id: 'nie_5', titulo: 'La muerte de Dios',
        requisito: r => !!r.get('c3_sueno'), cuando: 'Tras el sueño',
        paginas: [
          { titulo: 'Dios ha muerto',
            texto: 'La fe en el Dios cristiano ha dejado de ser creíble. Y «Dios» nombra todo el mundo suprasensible: las Ideas, los ideales, el más allá.\n\nCon él cae todo lo que se apoyaba en él: por ejemplo, toda la moral europea.' },
          { titulo: 'Nihilismo',
            texto: 'Sin Dios, los valores supremos pierden su valor. Para el hombre del rebaño, la vida parece vacía y sin sentido.\n\nPero el germen del nihilismo estaba antes: en la metafísica y en la moral que negaban la vida.' },
          { titulo: 'Pasivo y activo',
            texto: 'El nihilismo pasivo niega la vida: busca narcóticos o pone nuevos ídolos en el lugar de Dios (como la diosa Razón de la Ilustración). Su figura es el «último hombre».\n\nEl nihilismo activo destruye para crear: destruir es solo el primer momento, el del martillo.' }
        ],
        test: [
          { p: 'En Nietzsche, «Dios» designa también…', o: ['La naturaleza', 'El mundo suprasensible', 'El Estado y sus leyes'], c: 1 },
          { p: '¿Qué hace el nihilismo pasivo?', o: ['Busca ídolos nuevos o narcóticos', 'Crea valores nuevos', 'Afirma el devenir y quiere el eterno retorno'], c: 0 },
          { p: 'Para Nietzsche, destruir es…', o: ['El final de todo sentido posible', 'Algo que siempre hay que evitar', 'El primer paso, necesario, para crear'], c: 2 }
        ]
      },
      {
        id: 'nie_6', titulo: 'El superhombre',
        requisito: r => !!r.get('c3_hecho'), cuando: 'Fin del cap. 3',
        paginas: [
          { titulo: 'Dos transvaloraciones',
            texto: 'La primera, la judeocristiana, invirtió los valores desde el resentimiento: la debilidad pasó a llamarse mérito, la impotencia bondad, la sumisión obediencia.\n\nLa segunda la hará el superhombre: devolver la afirmación de la vida al centro de los valores.' },
          { titulo: 'El superhombre',
            texto: 'Übermensch: «por encima de lo humano», no un ser con poderes. Es el creador de valores nuevos, la mejor posibilidad del ser humano.\n\nTres transformaciones del espíritu: el camello (carga con el «tú debes»), el león (dice «yo quiero») y el niño (juega, crea, dice sí).' },
          { titulo: 'El eterno retorno',
            texto: 'La prueba más radical: ¿querrías vivir tu vida otra vez, infinitas veces, con cada alegría y cada dolor?\n\nQuien puede responder que sí ama su destino (amor fati): afirma la vida entera, sin buscar compensación en un «más allá».' }
        ],
        test: [
          { p: '¿Quién realizará la segunda transvaloración?', o: ['El último hombre, heredero del asesino de Dios', 'El superhombre', 'La casta sacerdotal, con su juicio final'], c: 1 },
          { p: 'En las tres transformaciones, ¿qué representa el niño?', o: ['La creación y el sí a la vida', 'La obediencia al «tú debes»', 'La rebeldía que solo sabe decir no'], c: 0 },
          { p: '¿Qué expresa el eterno retorno?', o: ['Que el tiempo no existe y todo es eterno', 'Un castigo por los pecados de esta vida', 'La afirmación total de la vida'], c: 2 }
        ]
      }
    ],
    modelo: {
      titulo: 'Comentario resuelto',
      pregunta: 'La gaya ciencia, §343. Cuestión 1: identifique y explique las ideas y el problema filosófico del texto.',
      intro: 'La primera cuestión del comentario, resuelta con el §343.\n\nFíjate en cómo cada idea va unida a su línea del texto y a un concepto de Nietzsche: nihilismo, espíritus libres, nueva aurora.',
      partes: [
        { etiqueta: 'El texto', nota: 'La gaya ciencia, §343 (fragmento).',
          texto: 'El más grande de los acontecimientos recientes -que «Dios ha muerto», que la creencia en el Dios cristiano se ha desacreditado- empieza ya a proyectar sus primeras sombras sobre Europa. A los pocos, por lo menos, cuya mirada, cuya suspicacia en la mirada, es lo suficientemente aguda y sutil para este espectáculo, les parece que se hubiera puesto algún sol […]. En efecto, los filósofos y «espíritus libres», al enterarnos de que «ha muerto el viejo Dios», nos sentimos como iluminados por una nueva aurora […] el mar, nuestro mar, está otra vez abierto, tal vez no haya habido jamás mar tan abierto.' },
        { etiqueta: 'Problema e idea principal', nota: 'Empieza por aquí, con la línea.',
          texto: 'En este parágrafo de La gaya ciencia, Nietzsche aborda el problema filosófico de la metafísica, siendo la idea principal del texto su célebre frase «Dios ha muerto», que encontramos en las líneas 1 y 17, y que consiste en que el ser humano ha dejado de creer en el Dios judeocristiano.' },
        { etiqueta: 'Los pocos', nota: 'Quién entiende el acontecimiento.',
          texto: 'Este acontecimiento solo será comprendido por unos pocos, los espíritus libres con «suspicacia en la mirada» (línea 4). A ellos les parecerá como si «se hubiera puesto algún sol» (línea 5), en clara referencia a la Idea de Bien platónica, frente a «la nueva aurora» (línea 18) que nos espera si aceptamos el reto nietzscheano.' },
        { etiqueta: 'El nihilismo', nota: 'La consecuencia: las sombras.',
          texto: '«Las sombras sobre Europa» (línea 3) aluden a la principal consecuencia de la muerte de Dios, el nihilismo: la pérdida de validez de los valores absolutos de Occidente. Por eso caerá todo lo que se apoyaba en Dios, por ejemplo «toda nuestra moral europea» (línea 12). El nihilismo pasivo no sabrá qué hacer; el activo verá en ello una aurora.' },
        { etiqueta: 'El mar abierto', nota: 'El final: crear valores nuevos.',
          texto: 'En las últimas líneas, Nietzsche describe esa nueva aurora: la posibilidad de construir un mundo nuevo tras liberarnos del Dios judeocristiano. De ahí que «no haya habido jamás mar tan abierto» (última línea): el ser humano por fin podrá crear sus propios valores, valores que digan sí a la vida.' }
      ]
    }
  },
  {
    id: 'ortega',
    titulo: 'Ortega y Gasset',
    subtitulo: 'Yo soy yo y mi circunstancia',
    atributo: 'teoria',
    tope: 1.5,
    cerrado: 'Capítulo 4',
    abierto: r => !!r.get('c4_inicio'),
    lecciones: [
      {
        id: 'ort_1', titulo: 'Contexto',
        requisito: r => !!r.get('c4_inicio'), cuando: 'Capítulo 4',
        paginas: [
          { titulo: 'La crisis de España',
            texto: 'La filosofía de Ortega se forma frente a la crisis de la generación del 98: la pérdida de las últimas colonias (Cuba, Puerto Rico y Filipinas) y una modernización que no llega.\n\nSu motivación: renovar España y ponerla a la altura de Europa.' },
          { titulo: 'Frente a Unamuno',
            texto: 'En sus raíces están Maeztu, Azorín, Baroja y sobre todo Unamuno.\n\nAl pesimismo trágico de Unamuno, Ortega responde con el carácter deportivo y festivo de la existencia: la «voluntad de aventura».' },
          { titulo: 'La crisis de Occidente',
            texto: 'Para Ortega, la cultura occidental está en crisis porque la modernidad separó cultura y vida: la vida queda desorientada y la razón, sin alma.\n\nSu propuesta: una «cultura para la vida».' }
        ],
        test: [
          { p: '¿Qué crisis marca el contexto español de Ortega?', o: ['La pérdida de las últimas colonias', 'La Guerra de la Independencia', 'La expulsión de los moriscos'], c: 0 },
          { p: '¿Qué opone Ortega al pesimismo trágico de Unamuno?', o: ['La resignación', 'La voluntad de aventura', 'La fe religiosa como único consuelo'], c: 1 },
          { p: 'Para Ortega, la crisis de Occidente nace de…', o: ['Un exceso de vida sin ningún control', 'La falta de ciencia y de técnica en Europa', 'Haber separado la cultura de la vida'], c: 2 }
        ]
      },
      {
        id: 'ort_2', titulo: 'Ni realismo ni idealismo',
        requisito: r => !!r.get('c4_cafe'), cuando: 'Tras el café',
        paginas: [
          { titulo: 'La vida no es una cosa',
            texto: 'La razón físico-matemática sirve para los astros, pero se detiene ante la vida humana. El ser humano no es una cosa: «el hombre no tiene naturaleza, sino que tiene historia».\n\nHacen falta categorías nuevas para pensar la vida.' },
          { titulo: 'Dos errores',
            texto: 'El realismo pone como realidad radical el mundo, las cosas, y olvida al sujeto.\n\nEl idealismo pone como realidad radical el yo. Pero el yo no es una sustancia, y no solo piensa. Descartes se equivocó al ver el yo como «cosa que piensa», separada del mundo.' },
          { titulo: 'Vivo, luego existo',
            texto: 'Frente al «pienso, luego existo», Ortega dice «vivo, luego existo». «Yo soy para el mundo y el mundo es para mí».\n\nY su frase más célebre: «Yo soy yo y mi circunstancia». Así supera a la vez el realismo y el idealismo: es el vitalismo.' }
        ],
        test: [
          { p: '«El hombre no tiene naturaleza, sino que tiene…»', o: ['Alma', 'Una historia', 'Razón'], c: 1 },
          { p: '¿Qué critica Ortega del idealismo de Descartes?', o: ['Que separa el yo del mundo', 'Que confía demasiado en los sentidos', 'Que niega a Dios'], c: 0 },
          { p: '¿Qué frase resume la superación de realismo e idealismo?', o: ['Pienso, luego existo', 'Dios ha muerto', 'Yo soy yo y mi circunstancia'], c: 2 }
        ]
      },
      {
        id: 'ort_3', titulo: 'La realidad radical',
        requisito: r => !!r.get('c4_cafe'), cuando: 'Tras el café',
        paginas: [
          { titulo: 'La realidad radical',
            texto: 'La filosofía es «el conocimiento del universo o cuanto hay». Lo primero que no admite duda no es el cogito, sino la vida, que «incluye, además del sujeto, el mundo».\n\nLa realidad radical es mi vida, la de cada uno. En ella radican el yo y las cosas.' },
          { titulo: 'Perspectiva y circunstancia',
            texto: 'Cada vida está situada: tiene un punto de vista (perspectiva) y un contexto concreto (circunstancia).\n\nVivir es encontrarse en el mundo, saberse viviendo y ocuparse de las cosas.' },
          { titulo: 'Un quehacer',
            texto: 'La vida no me es dada hecha: tengo que decidir continuamente entre posibilidades limitadas. Es libertad dentro de una circunstancia.\n\nLa vida no es una sustancia fija, sino un quehacer histórico y temporal, siempre por realizar: un proyecto.' }
        ],
        test: [
          { p: 'Para Ortega, la realidad radical es…', o: ['El cogito', 'El mundo', 'La vida de cada uno'], c: 2 },
          { p: '¿Qué es la circunstancia?', o: ['El contexto en que vive cada uno', 'Una sustancia que existe por sí misma', 'Lo que no nos afecta'], c: 0 },
          { p: 'Para Ortega, la vida es…', o: ['Una sustancia fija y dada desde el principio', 'Un quehacer, siempre por hacer', 'Un error de la razón que hay que corregir'], c: 1 }
        ]
      },
      {
        id: 'ort_4', titulo: 'Raciovitalismo',
        requisito: r => !!r.get('c4_mirador'), cuando: 'Tras el mirador',
        paginas: [
          { titulo: 'Razón pura y razón vital',
            texto: 'Desde Grecia, la razón busca lo inmutable. Sirve para la naturaleza, pero no para la vida, que es cambiante y temporal.\n\n«Mi ideología no va contra la razón, va solo contra el racionalismo». El tema de nuestro tiempo: convertir la razón pura en razón vital.' },
          { titulo: 'Ni racionalismo ni relativismo',
            texto: 'El racionalismo, para salvar la verdad, renuncia a la vida: un sujeto universal, fuera de la historia.\n\nEl relativismo, para salvar la vida, renuncia a la verdad: cada punto de vista deforma.' },
          { titulo: 'El perspectivismo',
            texto: 'La realidad solo puede verse desde una perspectiva, y la perspectiva no la deforma: la organiza.\n\nLas perspectivas se complementan. La verdad integral es la suma de perspectivas. Así Ortega conserva a la vez la verdad y la vida.' }
        ],
        test: [
          { p: '¿Contra qué va el raciovitalismo?', o: ['Contra la razón', 'Contra el racionalismo', 'Contra la ciencia'], c: 1 },
          { p: 'Según Ortega, el relativismo…', o: ['Renuncia a la verdad', 'Renuncia a la vida para salvar la verdad', 'Une vida y verdad'], c: 0 },
          { p: 'Para el perspectivismo, la perspectiva…', o: ['Deforma siempre la realidad que vemos', 'Es una ilusión de la que hay que salir', 'Es lo que organiza la realidad'], c: 2 }
        ]
      },
      {
        id: 'ort_5', titulo: 'Ideas y creencias',
        requisito: r => !!r.get('c4_historia'), cuando: 'Tras la clase de Historia',
        paginas: [
          { titulo: 'La razón histórica',
            texto: 'Como el ser humano tiene historia y no naturaleza, la razón vital es razón histórica: comprende cada hecho en su contexto, en su devenir. Es una razón narrativa.\n\n«Vivir es no tener más remedio que razonar ante la inexorable circunstancia».' },
          { titulo: 'Las generaciones',
            texto: 'La historia avanza por generaciones: personas de un mismo momento que comparten una sensibilidad.\n\nCada generación tiene una vanguardia, que capta primero los cambios, y una masa que la sigue o se le opone. Y cada una tiene una misión: el tema de su tiempo.' },
          { titulo: 'Ideas y creencias',
            texto: 'Las ideas las tenemos: se nos ocurren y las discutimos. En las creencias estamos: las somos, y ni nos damos cuenta de ellas.\n\n«Dominamos nuestras ideas, pero somos dominados por nuestras creencias». Cuando una creencia cae, se abre un abismo que hay que llenar.' }
        ],
        test: [
          { p: '¿Por qué la razón vital es razón histórica?', o: ['Porque el ser humano tiene historia, no naturaleza', 'Porque solo se ocupa de estudiar el pasado', 'Porque es la misma razón dialéctica de Hegel'], c: 0 },
          { p: '¿Qué comparte una generación?', o: ['Una misma ideología política y un partido', 'Una misma sensibilidad ante el mundo', 'Exactamente el mismo año de nacimiento'], c: 1 },
          { p: 'Según Ortega, las creencias…', o: ['Las tenemos, se nos ocurren y las discutimos', 'Son siempre falsas y hay que abandonarlas', 'En ellas estamos sin darnos cuenta'], c: 2 }
        ]
      }
    ],
    modelo: {
      titulo: 'Comentario resuelto',
      pregunta: 'El tema de nuestro tiempo. Cuestión 1: identifique y explique las ideas y el problema filosófico del texto.',
      intro: 'La primera cuestión del comentario, resuelta con el texto del paisaje.\n\nFíjate en cómo la idea principal se apoya en dos ideas secundarias: la crítica al racionalismo y la crítica al relativismo.',
      partes: [
        { etiqueta: 'El texto', nota: 'El tema de nuestro tiempo (fragmento).',
          texto: 'Desde distintos puntos de vista, dos hombres miran el mismo paisaje. Sin embargo, no ven lo mismo. […] ¿Tendría sentido que cada cual declarase falso el paisaje ajeno? Evidentemente, no; tan real es el uno como el otro. Pero tampoco tendría sentido que, puestos de acuerdo, en vista de no coincidir sus paisajes, los juzgasen ilusorios. Esto supondría que hay un tercer paisaje auténtico […]. Ahora bien, ese paisaje arquetipo no existe ni puede existir. La realidad cósmica es tal, que sólo puede ser vista bajo una determinada perspectiva. La perspectiva es uno de los componentes de la realidad. Lejos de ser su deformación, es su organización. Una realidad que vista desde cualquier punto resultase siempre idéntica es un concepto absurdo.' },
        { etiqueta: 'Problema e idea principal', nota: 'Con su línea, casi al final.',
          texto: 'En este párrafo de El tema de nuestro tiempo Ortega y Gasset aborda el problema filosófico de la verdad y el conocimiento, encontrando la idea principal en la línea 10, cuando dice que «la perspectiva es uno de los componentes de la realidad. Lejos de ser su deformación, es su organización».' },
        { etiqueta: 'Ideas secundarias', nota: 'Las dos críticas, localizadas.',
          texto: 'En las líneas 5 y 11 encontramos dos ideas secundarias: la crítica al racionalismo («Una realidad que vista desde cualquier punto resultase siempre idéntica es un concepto absurdo», línea 11) y la crítica al relativismo («¿Tendría sentido que cada cual declarase falso el paisaje ajeno? Evidentemente, no», línea 5).' },
        { etiqueta: 'Racionalismo y relativismo', nota: 'Explica por qué se opone a ambos.',
          texto: 'Ortega se opone al racionalismo porque afirma un conocimiento verdadero propio de un sujeto universal, ajeno a toda circunstancia (el alma platónica, el cogito cartesiano, la razón pura kantiana): para salvar la verdad, renuncia a la vida. Y se opone al relativismo porque, al afirmar que todo conocimiento es de un sujeto individual e histórico, hace imposible la verdad: para salvar la vida, renuncia a la verdad.' },
        { etiqueta: 'El perspectivismo', nota: 'Su propuesta, con el ejemplo del texto.',
          texto: 'Frente a ambas, Ortega defiende que la verdad se ofrece a través de perspectivas individuales que se complementan: la verdad integral es la integración de perspectivas. Lo explica con el paisaje: dos personas en lugares distintos no ven lo mismo, y eso no hace falsa a ninguna de las dos (contra el relativismo) ni a ambas frente a un paisaje utópico (contra el racionalismo).' }
      ]
    }
  }
  ,
  {
    id: 'repaso',
    titulo: 'Repaso final',
    subtitulo: 'Lo esencial de los cuatro autores',
    atributo: 'memoria',
    tope: 1,
    cerrado: 'Capítulo 5',
    abierto: r => !!r.get('c4_hecho'),
    lecciones: [
      {
        id: 'rep_1', titulo: 'Platón en tres claves',
        requisito: r => !!r.get('c4_hecho'), cuando: 'Capítulo 5',
        paginas: [
          { titulo: 'Dos mundos',
            texto: 'Problema de la realidad. El mundo sensible es cambiante, aparente y se capta con los sentidos. El mundo inteligible, el de las Ideas, es eterno, inmutable y plenamente real, y solo lo capta la razón.\n\nLas cosas imitan las Ideas y participan de ellas. En la cima, la Idea de Bien.' },
          { titulo: 'Conocer es recordar',
            texto: 'Problema del conocimiento. El alma contempló las Ideas antes de unirse al cuerpo: conocer es recordar (reminiscencia).\n\nLa línea ordena los grados: opinión (imaginación y creencia) y ciencia (pensamiento discursivo y dialéctica). La caverna lo cuenta como un camino de liberación.' },
          { titulo: 'Alma y ciudad',
            texto: 'El alma tiene tres partes: racional, irascible y concupiscible. Es justa cuando cada una hace lo suyo bajo el gobierno de la razón.\n\nLa ciudad justa repite ese orden: gobiernan los filósofos, defienden los guardianes y producen los artesanos.' }
        ],
        test: [
          { p: '¿Cómo es el mundo de las Ideas?', o: ['Cambiante y aparente', 'Eterno y plenamente real', 'Una invención de los sofistas'], c: 1 },
          { p: '¿Qué es la reminiscencia?', o: ['Recordar lo que el alma contempló', 'Aprender observando las cosas una a una', 'Olvidar las opiniones de la mayoría'], c: 0 },
          { p: 'En la ciudad justa, ¿quién produce los bienes?', o: ['Los guardianes', 'Los filósofos', 'Los artesanos'], c: 2 }
        ]
      },
      {
        id: 'rep_2', titulo: 'Descartes en tres claves',
        requisito: r => !!r.get('c4_hecho'), cuando: 'Capítulo 5',
        paginas: [
          { titulo: 'El método',
            texto: 'Para encontrar verdades tan seguras como las matemáticas, Descartes propone cuatro reglas: evidencia, análisis, síntesis y enumeración.\n\nSolo se acepta lo claro y distinto.' },
          { titulo: 'La duda y el cogito',
            texto: 'Duda metódica: de los sentidos, de la distinción entre sueño y vigilia y, con el genio maligno, hasta de las matemáticas.\n\nLo que resiste a la duda: «pienso, luego existo». Soy una cosa que piensa (res cogitans).' },
          { titulo: 'Tres sustancias',
            texto: 'Desde el cogito, Descartes demuestra que Dios existe (res infinita) y que, por ser bueno, no me engaña: garantiza lo claro y distinto.\n\nAsí recupera el mundo, la res extensa. Alma y cuerpo son dos sustancias distintas: dualismo.' }
        ],
        test: [
          { p: '¿Qué hipótesis lleva la duda hasta las matemáticas?', o: ['La del sueño', 'La de los sentidos', 'La del genio maligno'], c: 2 },
          { p: '¿Cuál es la primera regla del método?', o: ['La evidencia', 'La enumeración completa de todos los pasos', 'El análisis de cada dificultad'], c: 0 },
          { p: '¿Qué garantiza que lo claro y distinto sea verdad?', o: ['La costumbre', 'Dios, que no engaña', 'El acuerdo de los sabios de su tiempo'], c: 1 }
        ]
      },
      {
        id: 'rep_3', titulo: 'Nietzsche en tres claves',
        requisito: r => !!r.get('c4_hecho'), cuando: 'Capítulo 5',
        paginas: [
          { titulo: 'La crítica',
            texto: 'Nietzsche critica la metafísica (el «mundo verdadero» de Platón), la moral cristiana (moral de esclavos, que niega la vida) y la razón que inventa conceptos fijos para una realidad que cambia.\n\nTodo conocimiento es interpretación: perspectivismo.' },
          { titulo: 'La muerte de Dios',
            texto: '«Dios ha muerto»: han caído los valores que daban sentido a Occidente. Lo hemos matado nosotros.\n\nLa consecuencia es el nihilismo: el vacío de sentido. Pasivo, si nos hundimos en él; activo, si lo usamos para crear valores nuevos.' },
          { titulo: 'El superhombre',
            texto: 'El superhombre crea sus propios valores y dice sí a la vida.\n\nLa voluntad de poder es el impulso de la vida a crecer. El eterno retorno pregunta: ¿querrías vivir tu vida otra vez, igual, infinitas veces?' }
        ],
        test: [
          { p: '¿Qué significa «Dios ha muerto»?', o: ['Que han caído los valores supremos', 'Que la ciencia ha demostrado que no existe', 'Que hay que volver a la fe'], c: 0 },
          { p: '¿Qué es el nihilismo activo?', o: ['Rendirse ante el vacío', 'Obedecer a un dios nuevo', 'Usar el vacío para crear valores'], c: 2 },
          { p: 'Para Nietzsche, todo conocimiento es…', o: ['Recuerdo del alma', 'Interpretación desde una perspectiva', 'Copia fiel de la realidad'], c: 1 }
        ]
      },
      {
        id: 'rep_4', titulo: 'Ortega en tres claves',
        requisito: r => !!r.get('c4_hecho'), cuando: 'Capítulo 5',
        paginas: [
          { titulo: 'Raciovitalismo',
            texto: 'Ni racionalismo (razón sin vida) ni vitalismo irracional (vida sin razón): razón vital.\n\nLa realidad radical es mi vida: «Yo soy yo y mi circunstancia, y si no la salvo a ella no me salvo yo».' },
          { titulo: 'Perspectivismo',
            texto: 'Todo conocimiento se hace desde un punto de vista. La perspectiva no deforma la realidad: la organiza.\n\nContra el racionalismo, no hay un punto de vista de ninguna parte. Contra el relativismo, las perspectivas se suman: la verdad integral es su articulación.' },
          { titulo: 'Historia y sociedad',
            texto: 'El hombre no tiene naturaleza, sino historia: razón histórica. La vida es un quehacer.\n\nEn «La rebelión de las masas», el hombre masa no se exige nada y se cree con todos los derechos. Las ideas se tienen; en las creencias se está.' }
        ],
        test: [
          { p: '¿Qué es la realidad radical para Ortega?', o: ['El yo que piensa', 'Las cosas del mundo', 'La vida de cada uno'], c: 2 },
          { p: 'Contra el relativismo, Ortega sostiene que…', o: ['las perspectivas se suman', 'solo hay una perspectiva verdadera', 'no hay verdad posible para nadie'], c: 0 },
          { p: '«El hombre no tiene naturaleza, sino…»', o: ['alma', 'historia', 'instinto'], c: 1 }
        ]
      },
      {
        id: 'rep_5', titulo: 'La cuestión 3',
        requisito: r => !!r.get('c4_hecho'), cuando: 'Capítulo 5',
        paginas: [
          { titulo: 'Qué se pide',
            texto: 'Comparar el problema del texto con una corriente de otra época y confrontarlo con un autor de esa época.\n\nNo es contar otra vez al autor del texto: es ponerlo a dialogar con alguien que pensó lo mismo de otra manera.' },
          { titulo: 'Cómo se hace',
            texto: '1. Nombra el problema común (la verdad, el conocimiento, la moral…).\n2. Presenta la corriente y el autor de la otra época.\n3. Señala en qué coinciden.\n4. Señala en qué se diferencian, y por qué.\n5. Cierra con una valoración breve.' },
          { titulo: 'Parejas que funcionan',
            texto: 'Platón y Descartes: ideas innatas, desconfianza de los sentidos.\nDescartes y Ortega: el yo que piensa frente a la vida.\nNietzsche y Platón: el «mundo verdadero» como invento.\nOrtega y Nietzsche: perspectivismo, con o sin verdad.' }
        ],
        test: [
          { p: '¿Qué pide la cuestión 3?', o: ['Resumir otra vez el texto', 'Comparar con un autor de otra época', 'Dar tu opinión personal sin autores'], c: 1 },
          { p: '¿Por dónde conviene empezar?', o: ['Por el problema común', 'Por la biografía del autor', 'Por la conclusión final'], c: 0 },
          { p: 'Descartes y Ortega se pueden comparar porque…', o: ['vivieron en el mismo siglo y país', 'los dos defienden el «mundo verdadero»', 'uno parte del yo, el otro de la vida'], c: 2 }
        ]
      }
    ],
    modelo: {
      titulo: 'Cuestión 3 resuelta',
      pregunta: 'El tema de nuestro tiempo. Cuestión 3: compare el problema del texto con una corriente de otra época y con un autor de esa época.',
      intro: 'La tercera cuestión, resuelta: Ortega frente al racionalismo de Descartes.\n\nFíjate en el orden: problema común, el otro autor, lo que comparten y lo que los separa.',
      partes: [
        { etiqueta: 'El problema común', nota: 'Empieza por lo que comparten.',
          texto: 'El problema de la verdad y del conocimiento, que Ortega aborda en el texto, ya había sido central en la Edad Moderna, en la que el racionalismo, con Descartes a la cabeza, buscó un conocimiento absolutamente cierto.' },
        { etiqueta: 'El otro autor', nota: 'Su tesis, en dos frases.',
          texto: 'Descartes, tras la duda metódica, encuentra una primera verdad indudable: «pienso, luego existo». Desde ese yo pensante, y con la garantía de Dios, reconstruye el conocimiento aceptando solo lo claro y distinto.' },
        { etiqueta: 'Lo que comparten', nota: 'Una coincidencia, bien dicha.',
          texto: 'Ambos buscan un punto de partida firme para la filosofía y ambos rechazan el escepticismo: para los dos, la verdad es posible.' },
        { etiqueta: 'Lo que los separa', nota: 'La diferencia de fondo.',
          texto: 'Para Descartes, la verdad es la de un sujeto puro, separado del mundo y de la historia, igual en todos. Para Ortega, ese punto de vista «desde ninguna parte» no existe: lo primero no es el yo que piensa, sino la vida, yo con mi circunstancia, y la verdad se alcanza sumando perspectivas.' },
        { etiqueta: 'Valoración', nota: 'Breve, para cerrar.',
          texto: 'Ortega no niega la razón cartesiana: la sitúa. La razón sigue siendo necesaria, pero es razón vital e histórica, la de alguien que piensa desde un lugar y un tiempo concretos.' }
      ]
    }
  }
];

const Estudio = {
  // Páginas del documento «Herramientas» (las que Alex lee en el portátil)
  paginasHerramientas() {
    const b = APUNTES[0], out = [];
    b.lecciones.forEach(l => l.paginas.forEach(p => {
      if (p.fuente === 'herramientas') out.push(Object.assign({ tipo: 'hoja', seccion: l.titulo }, p));
    }));
    return out;
  },

  bloque(id) { return APUNTES.find(b => b.id === id); },

  abierto(r, b) { return !!(b.lecciones && b.abierto && b.abierto(r)); },

  mejor(r, leccionId) { return r.get('est_' + leccionId) || 0; },

  superada(r, leccionId) { return Estudio.mejor(r, leccionId) >= 2; },

  // Una lección está disponible si es la primera o si la anterior está superada
  // (o, si tiene requisito, cuando la historia llega a ese punto)
  disponible(r, b, i) {
    const l = b.lecciones[i];
    if (l.requisito) return l.requisito(r);
    return i === 0 || Estudio.superada(r, b.lecciones[i - 1].id);
  },

  // Avisa cuando la historia abre lecciones nuevas en algún bloque
  avisarNuevas(r) {
    APUNTES.forEach(b => {
      if (!Estudio.abierto(r, b)) return;
      const n = b.lecciones.filter((l, i) => l.requisito && Estudio.disponible(r, b, i)).length;
      const antes = r.get('lecVistas_' + b.id) || 0;
      if (n > antes) {
        r.set('lecVistas_' + b.id, n);
        b.lecciones.forEach((l, i) => {
          if (l.requisito && Estudio.disponible(r, b, i) && !Estudio.mejor(r, l.id)) Estado.marcarNuevo(r, 'apuntes', l.id);
        });
        Estado.avisar(r, n - antes > 1 || antes === 0 ? 'Apuntes: se abre «' + b.titulo + '»' : 'Apuntes: nueva lección de ' + b.titulo);
      }
    });
  },

  modeloDisponible(r, b) { return b.lecciones.every(l => Estudio.superada(r, l.id)); },

  // Lecciones que ya se pueden hacer y aún no están superadas (el globo de Apuntes)
  pendiente(r, b, i) { return Estudio.disponible(r, b, i) && !Estudio.superada(r, b.lecciones[i].id); },
  pendientes(r) {
    let n = 0;
    APUNTES.forEach(b => { if (Estudio.abierto(r, b)) b.lecciones.forEach((l, i) => { if (Estudio.pendiente(r, b, i)) n++; }); });
    return n;
  },

  hechas(r, b) { return b.lecciones.filter(l => Estudio.superada(r, l.id)).length; },

  ganado(r, b) { return r.get('estTope_' + b.id) || 0; },

  // Registra un intento y devuelve los puntos de atributo ganados
  registrar(r, b, leccionId, aciertos) {
    const antes = Estudio.mejor(r, leccionId);
    if (aciertos <= antes) return 0;
    r.set('est_' + leccionId, aciertos);
    const queda = Math.max(0, b.tope - Estudio.ganado(r, b));
    const puntos = Math.round(Math.min(queda, (aciertos - antes) * 0.1) * 10) / 10;
    if (puntos > 0) {
      r.set('estTope_' + b.id, Math.round((Estudio.ganado(r, b) + puntos) * 10) / 10);
      Estado.sumarNota(r, b.atributo, puntos);
    }
    return puntos;
  }
};
