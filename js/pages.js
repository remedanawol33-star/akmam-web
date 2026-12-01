(function(){
  var q=new URLSearchParams(location.search),id=q.get('id'),page=document.body.dataset.page;
  var main=document.getElementById('content');
  function el(tag,text,cls){var e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e}
  function link(text,href,cls){var a=el('a',text,cls);a.href=href;return a}
  function fmt(d){return new Date(d+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}
  function missing(back,label){main.appendChild(el('h1','Page not found'));main.appendChild(link(label,back,'back'))}
  if(page==='program'){
    var p=PROGRAMS.filter(function(x){return x.id===id})[0];
    if(!p){missing('index.html#programs','See all programs');return}
    document.title=p.title+' | Akmam Charity';
    main.classList.add('detail-page');
    main.appendChild(link('All programs','index.html#programs','back'));
    var ph=el('div','','page-intro program-intro');ph.appendChild(el('span','AKMAM PROGRAM','section-kicker'));ph.appendChild(el('h1',p.title));ph.appendChild(el('p',p.summary,'lead'));main.appendChild(ph);
    var aboutBox=el('section','','detail-panel');aboutBox.appendChild(el('h2','What this program does'));
    p.about.forEach(function(t){aboutBox.appendChild(el('p',t))});main.appendChild(aboutBox);
    var reportBox=el('section','','detail-panel');reportBox.appendChild(el('h2','Reports and photos'));
    reportBox.appendChild(el('div','Reports and photos for this program will appear here once published.','empty'));main.appendChild(reportBox);
    var helpBox=el('section','','detail-panel action-panel');helpBox.appendChild(el('h2','Help this program'));helpBox.appendChild(el('p','Your support can help this initiative reach more people.'));
    var b=link('Donate to this program','index.html#give','btn gold');helpBox.appendChild(b);main.appendChild(helpBox);
    main.appendChild(el('h2','Other programs'));
    var ul=el('ul','', 'also');PROGRAMS.forEach(function(x){if(x.id!==p.id){var li=el('li');li.appendChild(link(x.title,'program.html?id='+x.id));ul.appendChild(li)}});
    main.appendChild(ul);
  }
  if(page==='news'){
    var post=NEWS.filter(function(x){return x.published!==false&&x.id===id})[0];
    if(id&&!post){missing('news.html','All news');return}
    if(post){
      document.title=post.title+' | Akmam Charity';
      main.classList.add('news-article');main.appendChild(link('All news','news.html','back'));
      var articleIntro=el('div','','page-intro');articleIntro.appendChild(el('span',post.tag.toUpperCase(),'section-kicker'));articleIntro.appendChild(el('h1',post.title));main.appendChild(articleIntro);
      main.appendChild(el('p',fmt(post.date)+' | '+post.tag,'meta'));
      post.body.forEach(function(t){main.appendChild(el('p',t))});
      var share=el('div','','row share-row'),url=location.href,title=post.title;function shareLink(label,href){var a=link(label,href,'btn line small');a.target='_blank';a.rel='noopener';share.appendChild(a)}shareLink('WhatsApp share','https://wa.me/?text='+encodeURIComponent(title+' '+url));shareLink('Telegram share','https://t.me/share/url?url='+encodeURIComponent(url)+'&text='+encodeURIComponent(title));shareLink('Facebook share','https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(url));main.appendChild(share);if(SITE.telegramChannel||SITE.telegram){var join=link('Join our Telegram channel','https://t.me/'+(SITE.telegramChannel||SITE.telegram),'btn gold small');join.target='_blank';join.rel='noopener';main.appendChild(join)}
    }else{
      main.classList.add('news-page');var ni=el('div','','page-intro');ni.appendChild(el('span','AKMAM UPDATES','section-kicker'));ni.appendChild(el('h1','News and updates'));ni.appendChild(el('p','Reports, announcements and stories from our team.','lead'));main.appendChild(ni);
      var list=el('ul','','posts');
      NEWS.filter(function(n){return n.published!==false}).forEach(function(n){var li=el('li','','news-card'),t=el('time',fmt(n.date)+' | '+n.tag),h=el('h3'),s=el('p',n.body[0]);
        h.appendChild(link(n.title,'news.html?id='+n.id));li.appendChild(t);li.appendChild(h);li.appendChild(s);var sr=el('div','','row share-row'),nu=location.origin+location.pathname+'?id='+n.id;function sl(lbl,href){var a=link(lbl,href,'btn line small');a.target='_blank';a.rel='noopener';sr.appendChild(a)}sl('WhatsApp','https://wa.me/?text='+encodeURIComponent(n.title+' '+nu));sl('Telegram','https://t.me/share/url?url='+encodeURIComponent(nu)+'&text='+encodeURIComponent(n.title));sl('Facebook','https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(nu));li.appendChild(sr);list.appendChild(li)});
      if(!list.children.length)main.appendChild(el('div','News stories will appear here once published.','empty'));else main.appendChild(list);
    }
  }

  /* ---- shared: message composer (WhatsApp, email, Telegram) ---- */
  function field(label,id,tag){var d=el('div'),l=el('label',label);l.setAttribute('for',id);var i=document.createElement(tag||'input');i.id=id;d.appendChild(l);d.appendChild(i);return d}
  function composer(box,intro,kind){
    box.appendChild(el('p',intro,'muted'));
    box.appendChild(field('Your name','c-name'));box.appendChild(field('Your phone number','c-phone'));box.appendChild(field('Message','c-msg','textarea'));
    var out=el('div','','msg');out.setAttribute('role','status');
    function text(){var n=document.getElementById('c-name').value.trim(),m=document.getElementById('c-msg').value.trim();
      if(!n||!m){out.textContent='Enter your name and a message first.';out.className='msg err';return null}
      out.textContent='';return kind+'\nName: '+n+'\nPhone: '+document.getElementById('c-phone').value.trim()+'\n\n'+m}
    var row=el('p','','row'),any=false;
    function btn(label,fn){var b=el('button',label,'btn gold');b.type='button';b.addEventListener('click',fn);row.appendChild(b);any=true}
    if(SITE.whatsapp)btn('Send by WhatsApp',function(){var t=text();if(t)window.open('https://wa.me/'+SITE.whatsapp+'?text='+encodeURIComponent(t),'_blank')});
    if(SITE.email)btn('Send by email',function(){var t=text();if(t)location.href='mailto:'+SITE.email+'?subject='+encodeURIComponent(kind)+'&body='+encodeURIComponent(t)});
    if(SITE.telegram)btn('Send by Telegram',function(){var t=text();if(!t)return;
      if(navigator.clipboard)navigator.clipboard.writeText(t);out.textContent='Message copied. Paste it in the Telegram chat that opens.';out.className='msg ok';window.open('https://t.me/'+SITE.telegram,'_blank')});
    if(!any)box.appendChild(el('div','Contact options will appear here once the team adds a WhatsApp number, email or Telegram username in js/data.js.','empty'));
    box.appendChild(row);box.appendChild(out)}

  if(page==='about'){
    main.classList.add('about-page');var ai=el('div','','page-intro');ai.appendChild(el('span','ABOUT AKMAM','section-kicker'));ai.appendChild(el('h1','About Akmam Charity Organization'));ai.appendChild(el('p','We look for our greatness in the weak.','lead'));main.appendChild(ai);
    var storyBox=el('section','','detail-panel');storyBox.appendChild(el('h2','Our story'));ABOUT.story.forEach(function(t){storyBox.appendChild(el('p',t))});main.appendChild(storyBox);
    var mv=el('div','','mission-vision-grid');var missionBox=el('section','','detail-panel');missionBox.appendChild(el('h2','Mission'));missionBox.appendChild(el('p',ABOUT.mission));var visionBox=el('section','','detail-panel');visionBox.appendChild(el('h2','Vision'));visionBox.appendChild(el('p',ABOUT.vision));mv.appendChild(missionBox);mv.appendChild(visionBox);main.appendChild(mv);
    var valueBox=el('section','','detail-panel');valueBox.appendChild(el('h2','Our values'));var vl=el('ul','','value-list');ABOUT.values.forEach(function(v){vl.appendChild(el('li',v))});valueBox.appendChild(vl);main.appendChild(valueBox);
    main.appendChild(el('h2','Leadership team'));var tm=el('div','','team');
    ABOUT.team.forEach(function(m){var c=el('div','','member'),a;
      if(m.photo){a=document.createElement('img');a.src=m.photo;a.alt='';a.className='avatar'}else{a=el('div',m.name.split(' ').map(function(w){return w[0]}).join('').slice(0,2),'avatar')}
      c.appendChild(a);c.appendChild(el('h3',m.name));c.appendChild(el('p',m.role,'meta'));c.appendChild(el('p',m.bio));tm.appendChild(c)});
    main.appendChild(tm);
    var reg=el('section','','detail-panel');reg.appendChild(el('h2','Registration'));reg.appendChild(el('p',ABOUT.registration));main.appendChild(reg);
    document.title='About | Akmam Charity';
  }

  if(page==='events'){
    document.title='Events | Akmam Charity';
    var today=new Date().toISOString().slice(0,10);
    main.classList.add('events-page');var ei=el('div','','page-intro');ei.appendChild(el('span','TAKE PART','section-kicker'));ei.appendChild(el('h1','Events and activities'));ei.appendChild(el('p','Join our campaigns and distributions, or volunteer your time.','lead'));main.appendChild(ei);
    function evlist(title,items,empty){main.appendChild(el('h2',title));
      if(!items.length){main.appendChild(el('div',empty,'empty'));return}
      var ul=el('ul','','posts event-cards');items.forEach(function(e){var li=el('li','','event-card');li.appendChild(el('time',fmt(e.date)+' | '+e.place));li.appendChild(el('h3',e.title));li.appendChild(el('p',e.text));ul.appendChild(li)});main.appendChild(ul)}
    evlist('Upcoming events',EVENTS.filter(function(e){return e.published!==false&&e.date>=today}).sort(function(a,b){return a.date<b.date?-1:1}),'No upcoming events right now. Check back soon.');
    evlist('Past events',EVENTS.filter(function(e){return e.published!==false&&e.date<today}).sort(function(a,b){return a.date<b.date?1:-1}),'Past events will appear here.');
    main.appendChild(el('h2','Volunteer with us'));var vb=el('div','','panel narrow');main.appendChild(vb);
    composer(vb,'Tell us your name, phone and how you would like to help. Our team will contact you.','Akmam volunteer request');
  }

  if(page==='contact'){
    document.title='Contact | Akmam Charity';
    main.classList.add('contact-page');var ci=el('div','','page-intro');ci.appendChild(el('span','GET IN TOUCH','section-kicker'));ci.appendChild(el('h1','Contact us'));ci.appendChild(el('p','Ask a question, offer help, or visit us. We would be happy to hear from you.','lead'));main.appendChild(ci);
    var g=el('div','','contactgrid'),info=el('div');
    function line(k,v){if(!v)return;info.appendChild(el('h3',k));info.appendChild(el('p',v))}
    line('Visit',SITE.address);line('Call',SITE.phone?'+'+SITE.phone.replace(/^\+/,''):'');line('Email',SITE.email);line('Telegram',SITE.telegram?'@'+SITE.telegram:'');
    if(!SITE.phone&&!SITE.email&&!SITE.telegram)info.appendChild(el('p','Phone, email and Telegram will be added soon.','muted'));
    var fb=el('div','','panel');composer(fb,'Write your message and choose how to send it.','Akmam website message');
    g.appendChild(info);g.appendChild(fb);main.appendChild(g);
    var f=document.createElement('iframe');f.className='map';f.title='Map of '+SITE.address;f.loading='lazy';
    f.src='https://www.google.com/maps?q='+encodeURIComponent(SITE.mapQuery)+'&output=embed';main.appendChild(f);
  }
})();
