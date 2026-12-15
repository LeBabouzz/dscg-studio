// Appliqué avant l'affichage pour éviter un éclair clair en mode sombre.
(function () {
  var sombre = window.matchMedia('(prefers-color-scheme: dark)');
  function appliquer() {
    var p = {};
    try { p = JSON.parse(localStorage.getItem('dscg-preferences') || '{}'); } catch (e) { /* valeurs par défaut */ }
    var nuit = p.theme === 'sombre' || (p.theme !== 'clair' && sombre.matches);
    document.documentElement.dataset.theme = nuit ? 'sombre' : 'clair';
    document.documentElement.style.fontSize = (p.tailleTexte || 100) + '%';
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', nuit ? '#13111d' : '#f6f5fb');
  }
  window.appliquerApparence = appliquer;
  sombre.addEventListener('change', appliquer);
  appliquer();
})();
