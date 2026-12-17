/* =====================================================================
   TEMA DI NATALE - parte animata
   Viene caricato solo se la pagina ha la classe "natale" su <html>
   (la mette lo script "TEMA DI NATALE" in testa alla pagina).
   Fa tre cose: nevicata, stella cometa vicino al titolo, etichetta
   "Buone feste" in fondo, e il colore della barra del telefono.
   ===================================================================== */
(function(){
  var root = document.documentElement;
  if (!root.classList.contains('natale')) return;

  var FIOCCHI = 22;                       /* quanti fiocchi di neve */
  var BARRA = { light:'#d1202f', dark:'#16295e' };   /* colore barra del telefono */
  var AUGURI = {
    it:'Buone feste da Magrini Gelati',
    en:"Season's greetings from Magrini Ice Cream",
    fr:'Joyeuses fêtes de la part de Magrini Gelati',
    es:'Felices fiestas de parte de Magrini Gelati'
  };

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function tema(){ return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }

  function avvia(){
    /* --- barra del telefono --- */
    var meta = document.querySelector('meta[name="theme-color"]');
    if (!meta){ meta = document.createElement('meta'); meta.name = 'theme-color'; document.head.appendChild(meta); }
    function barra(){ meta.setAttribute('content', BARRA[tema()]); }
    barra();

    /* --- stella cometa vicino al titolo --- */
    var posto = document.querySelector('.hero-copy') || document.querySelector('.head .wrap');
    if (posto){
      posto.insertAdjacentHTML('afterbegin',
        '<svg class="n-cometa" viewBox="0 0 120 56" aria-hidden="true" focusable="false">' +
        '<defs><linearGradient id="n-coda" x1="0" y1="1" x2="1" y2="0">' +
        '<stop offset="0" style="stop-color:var(--n-stella);stop-opacity:0"/>' +
        '<stop offset="1" style="stop-color:var(--n-stella);stop-opacity:.95"/></linearGradient></defs>' +
        '<path d="M6 50 Q48 40 88 24" stroke="url(#n-coda)" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<path d="M22 54 Q56 44 88 30" stroke="url(#n-coda)" stroke-width="1.5" fill="none" stroke-linecap="round"/>' +
        '<path d="M98 6 L101.5 15.5 L111.5 16 L103.5 22 L106.5 31.5 L98 26 L89.5 31.5 L92.5 22 L84.5 16 L94.5 15.5 Z" style="fill:var(--n-stella)"/>' +
        '</svg>');
    }

    /* --- etichetta "Buone feste" in fondo alla pagina --- */
    var piede = document.querySelector('footer .wrap');
    var etichetta = null;
    if (piede){
      etichetta = document.createElement('p');
      etichetta.className = 'n-auguri';
      etichetta.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7.1L12 17.3 5.8 21l1.6-7.1L2 9.2l7.1-.6z" style="fill:var(--n-stella)"/></svg><span></span>';
      piede.appendChild(etichetta);
    }
    function testi(){
      if (!etichetta) return;
      var l = root.getAttribute('data-lang') || 'it';
      etichetta.querySelector('span').textContent = AUGURI[l] || AUGURI.it;
    }
    testi();

    /* aggiorna barra ed etichetta quando si cambia tema o lingua */
    new MutationObserver(function(){ barra(); testi(); })
      .observe(root, { attributes:true, attributeFilter:['data-theme','data-lang'] });

    /* --- nevicata (non con "riduci movimento") --- */
    if (!reduce){
      var neve = document.createElement('div');
      neve.className = 'n-neve';
      neve.setAttribute('aria-hidden', 'true');
      for (var i = 0; i < FIOCCHI; i++){
        var f = document.createElement('i');
        var dim = 3 + Math.random() * 5;              /* 3-8 px */
        var durata = 11 + Math.random() * 13;         /* 11-24 secondi */
        f.style.width = f.style.height = dim.toFixed(1) + 'px';
        f.style.left = (Math.random() * 100).toFixed(2) + '%';
        f.style.setProperty('--t', durata.toFixed(1) + 's');
        f.style.setProperty('--r', (-Math.random() * durata).toFixed(1) + 's');   /* gia' sparsi all'apertura */
        f.style.setProperty('--dx', ((Math.random() * 2 - 1) * 60).toFixed(0) + 'px');
        f.style.opacity = (0.6 + Math.random() * 0.35).toFixed(2);
        neve.appendChild(f);
      }
      document.body.appendChild(neve);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia);
  else avvia();
})();
