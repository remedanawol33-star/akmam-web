/* Runs in <head> before the page paints, so there is no flash of the wrong theme.
   Uses the visitor's saved choice, otherwise their device setting (light or dark). */
(function(){var t=null;try{t=localStorage.getItem('akmam-theme')}catch(e){}
if(t!=='light'&&t!=='dark')t=(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light';
document.documentElement.setAttribute('data-theme',t)})();
