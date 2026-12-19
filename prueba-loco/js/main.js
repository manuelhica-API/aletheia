// Arranque del juego (se carga el último)
window.game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'juego',
  width: 1280,
  height: 720,
  backgroundColor: '#14110f',
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  scene: [PortadaScene, PlazaScene, IglesiaScene, CalleScene, PlazuelaScene, OcasoScene, PuertoScene, MarScene, TribuScene, ConocidoScene, TallerScene, CaminoScene, CeldaScene, IdeasScene, JardinScene, TerrazasScene, EstufaScene, MeditacionesScene, SierraScene, FeriaScene, CasaScene]
});
