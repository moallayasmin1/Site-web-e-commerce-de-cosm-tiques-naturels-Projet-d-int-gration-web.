/* Script classique (non module), chargé dans le <head> avant l'affichage.
   1) Ajoute la classe "js" : le CSS sait alors que JavaScript fonctionne.
   2) Applique le thème tout de suite pour éviter un flash de mauvaise couleur.
   Logique volontairement dupliquée de storage.js (un module ne peut pas être
   exécuté ici sans retarder l'affichage). */
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var theme = null;
  try { theme = JSON.parse(localStorage.getItem('glowcare:theme')); } catch (e) {}
  if (theme !== 'light' && theme !== 'dark') {
    theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  root.setAttribute('data-theme', theme);
})();
