// Animación de entrada (logo de Aletheia), antes de la pantalla de inicio
//
// El navegador no deja reproducir vídeo con sonido sin que el jugador toque algo antes,
// así que primero se muestra el primer fotograma con «Toca para empezar». Ese toque
// también desbloquea el sonido del juego. Durante la animación, otro toque la salta.

const Intro = {
  iniciar() {
    const capa = document.createElement('div');
    capa.id = 'intro';
    capa.innerHTML = `
      <video id="intro-video" src="assets/intro.mp4" poster="assets/intro_poster.jpg" playsinline preload="auto"></video>
      <div id="intro-texto">Toca o pulsa una tecla para empezar</div>`;
    const css = document.createElement('style');
    css.textContent = `
      #intro { position: fixed; inset: 0; z-index: 30; background: #000; display: flex; align-items: center; justify-content: center;
        transition: opacity 0.7s; cursor: pointer; -webkit-tap-highlight-color: transparent; }
      #intro video { width: 100%; height: 100%; object-fit: contain; }
      #intro-texto { position: absolute; bottom: 2.5%; left: 0; right: 0; text-align: center; color: #e8be78;
        font: 15px "Helvetica Neue", Helvetica, Arial, sans-serif; letter-spacing: 0.18em; text-transform: uppercase;
        animation: intro-latido 2.2s ease-in-out infinite; }
      @keyframes intro-latido { 50% { opacity: 0.35; } }`;
    document.head.appendChild(css);
    document.body.appendChild(capa);

    const video = capa.querySelector('video');
    const texto = capa.querySelector('#intro-texto');
    let fase = 'esperando';

    // Mientras está la animación, las teclas no llegan al juego
    const bloquearTeclas = e => { e.stopImmediatePropagation(); e.preventDefault(); avanzar(); };
    window.addEventListener('keydown', bloquearTeclas, true);
    window.addEventListener('keyup', e => { if (fase !== 'fin') e.stopImmediatePropagation(); }, true);

    const terminar = () => {
      if (fase === 'fin') return;
      fase = 'fin';
      window.removeEventListener('keydown', bloquearTeclas, true);
      capa.style.opacity = '0';
      setTimeout(() => { video.pause(); capa.remove(); }, 750);
    };

    const avanzar = () => {
      if (fase === 'esperando') {
        fase = 'animacion';
        texto.textContent = 'Toca para saltar';
        texto.style.animation = 'none';
        texto.style.opacity = '0';
        setTimeout(() => { if (fase === 'animacion') { texto.style.transition = 'opacity 0.6s'; texto.style.opacity = '0.45'; } }, 1500);
        if (window.Sonido && Sonido.ctx && Sonido.ctx.state !== 'running') Sonido.ctx.resume();
        video.play().catch(terminar);
      } else if (fase === 'animacion') {
        terminar();
      }
    };

    capa.addEventListener('pointerdown', e => { e.preventDefault(); avanzar(); });
    video.addEventListener('ended', terminar);
    video.addEventListener('error', terminar);
  }
};

Intro.iniciar();
