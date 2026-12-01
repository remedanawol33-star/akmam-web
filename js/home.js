(function(){
  var newsBox=document.getElementById('home-news'),eventsBox=document.getElementById('home-events');
  function node(tag,text,cls){var e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e}
  function dateLabel(date){return new Date(date+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});}
  if(newsBox&&Array.isArray(NEWS)){
    var news=NEWS.filter(function(n){return n.published!==false}).sort(function(a,b){return a.date<b.date?1:-1}).slice(0,2);
    newsBox.textContent='';
    if(!news.length)newsBox.appendChild(node('p','News updates will appear here when published.','empty'));
    news.forEach(function(n){var card=node('article','','update-card');card.appendChild(node('time',dateLabel(n.date)+' · '+n.tag,'update-meta'));var h=node('h4');var a=node('a',n.title);a.href='news.html?id='+encodeURIComponent(n.id);h.appendChild(a);card.appendChild(h);card.appendChild(node('p',n.body&&n.body[0]||'Read the latest update.'));newsBox.appendChild(card)});
  }
  if(eventsBox&&Array.isArray(EVENTS)){
    var now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate()).toISOString().slice(0,10);
    var events=EVENTS.filter(function(e){return e.published!==false&&e.date>=today}).sort(function(a,b){return a.date<b.date?-1:1}).slice(0,2);
    eventsBox.textContent='';
    if(!events.length)eventsBox.appendChild(node('p','Upcoming activities will appear here when published.','empty'));
    events.forEach(function(e){var card=node('article','','update-card');card.appendChild(node('time',dateLabel(e.date)+' · '+e.place,'update-meta'));card.appendChild(node('h4',e.title));card.appendChild(node('p',e.text));eventsBox.appendChild(card)});
  }
})();
