/* Runs before the page paints. "js" switches on the entrance animations; it is taken
   back off if the page scripts never finish, so nothing can stay invisible. */
(function (root) {
  root.classList.add('js');
  setTimeout(function () {
    if (!window.__booted) root.classList.remove('js');
  }, 2500);
})(document.documentElement);
