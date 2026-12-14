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
  { id: 'descartes', titulo: 'Descartes', cerrado: 'Más adelante' },
  { id: 'nietzsche', titulo: 'Nietzsche', cerrado: 'Más adelante' },
  { id: 'ortega', titulo: 'Ortega y Gasset', cerrado: 'Más adelante' }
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
