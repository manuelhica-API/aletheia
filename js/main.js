const FUENTE = '"Helvetica Neue", Helvetica, Arial, sans-serif';

// Puzzle 1: la prueba de NEXUS (en el portátil de Alex)
const PREGUNTAS_NEXUS = [
  { q: '¿Qué rama estudia lo que existe?', o: ['Ética', 'Ontología', 'Política', 'Epistemología'], a: 1 },
  { q: '¿Qué se pregunta la epistemología?', o: ['Cómo debemos actuar', 'Qué podemos conocer', 'Cómo se gobierna una ciudad', 'Qué es lo que existe'], a: 1 },
  { q: '¿Qué propone Descartes con la duda metódica?', o: ['Creer lo que dice la tradición', 'Dudar de todo', 'Obedecer a quien tiene autoridad', 'Aceptar que no hay verdad alguna'], a: 1 },
  { q: '¿De qué trata la ética?', o: ['De lo bueno y de cómo actuar', 'De cómo se organiza el Estado y sus leyes', 'De la naturaleza última de lo que existe', 'De los límites de lo que podemos conocer'], a: 0 }
];

// Puzzle 2: la prueba de Irene (en el ascensor)
const PREGUNTAS_IRENE = [
  { q: 'Irene: «Si el profesor dice que no hay hechos, solo interpretaciones, ¿a quién está citando?»', o: ['Descartes', 'Nietzsche', 'Platón', 'Ortega y Gasset'], a: 1 },
  { q: 'Irene: «¿Y quién escribió "yo soy yo y mi circunstancia"?»', o: ['Ortega y Gasset', 'Platón', 'Nietzsche', 'Descartes'], a: 0 }
];

const config = {
  type: Phaser.AUTO,
  width: 1280,
  height: 720,
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  backgroundColor: '#111827',
  scene: []
};
