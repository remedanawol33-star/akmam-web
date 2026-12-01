(function(){
  if(!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var targets=document.querySelectorAll('main section, .panel, .audience-card, .action-card, .news-card, .event-card, .detail-panel, .page-intro');
  if(!targets.length)return;
  document.documentElement.classList.add('reveal-ready');
  targets.forEach(function(el){el.classList.add('reveal')});
  var io=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add('is-visible');io.unobserve(entry.target)}})},{threshold:.08,rootMargin:'0px 0px -24px 0px'});
  targets.forEach(function(el){io.observe(el)});
})();
