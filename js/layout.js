(function(){
  var head='<header class="top"><div class="wrap bar"><a class="brand" href="index.html"><img src="assets/logo.png" alt="" width="44" height="36"><span>Akmam Charity</span></a>'
   +'<nav id="mainnav" aria-label="Main"><a href="index.html">Home</a><a href="index.html#impact">Impact</a><a href="index.html#programs">Programs</a><a href="events.html">Events</a><a href="about.html">About</a><a href="news.html">News</a><a href="index.html#give">Give</a><a href="contact.html">Contact</a><a href="account.html">Member login</a></nav>'
   +'<div class="barright"><button class="theme-toggle" type="button" aria-label="Switch to dark mode" aria-pressed="false" title="Switch to dark mode"><svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button><select id="langswitch" aria-label="Language"><option value="en">English</option><option value="am">አማርኛ</option><option value="om">Afaan Oromo</option></select><a class="btn gold small" href="index.html#give">Donate</a><button class="menubtn" type="button" aria-expanded="false" aria-controls="mainnav">Menu</button></div></div></header>';
  var S=typeof SITE!=='undefined'?SITE:{},soc='';if(S.telegramChannel||S.telegram)soc+='<a href="https://t.me/'+(S.telegramChannel||S.telegram)+'" target="_blank" rel="noopener">Telegram</a>';if(S.facebook)soc+='<a href="'+S.facebook+'" target="_blank" rel="noopener">Facebook</a>';
  var foot='<footer><div class="wrap"><span>© 2026 Akmam Charity Organization</span><span class="socialfooter">'+soc+'<a href="privacy.html">Privacy</a></span><span>Website by Remedan Awol</span></div></footer>';
  var h=document.getElementById('site-header'),f=document.getElementById('site-footer');
  if(h)h.outerHTML=head; if(f)f.outerHTML=foot;
  var hd=document.querySelector('header.top'),mb=hd.querySelector('.menubtn');
  var tb=hd.querySelector('.theme-toggle'),root=document.documentElement;
  function applyTheme(t,save){root.setAttribute('data-theme',t);var dark=t==='dark',lab=dark?'Switch to light mode':'Switch to dark mode';
    tb.setAttribute('aria-pressed',String(dark));tb.setAttribute('aria-label',lab);tb.title=lab;
    var m=document.querySelector('meta[name="theme-color"]');if(!m){m=document.createElement('meta');m.name='theme-color';document.head.appendChild(m)}
    m.content=dark?'#0e1913':'#fbfcf8';
    if(save){try{localStorage.setItem('akmam-theme',t)}catch(e){}}}
  applyTheme(root.getAttribute('data-theme')==='dark'?'dark':'light',false);
  tb.addEventListener('click',function(){var n=root.getAttribute('data-theme')==='dark'?'light':'dark';root.classList.add('theme-anim');applyTheme(n,true);setTimeout(function(){root.classList.remove('theme-anim')},350)});
  if(window.matchMedia){var mq=matchMedia('(prefers-color-scheme: dark)'),fn=function(e){var s=null;try{s=localStorage.getItem('akmam-theme')}catch(x){}if(!s)applyTheme(e.matches?'dark':'light',false)};
    if(mq.addEventListener)mq.addEventListener('change',fn);else if(mq.addListener)mq.addListener(fn)}
  function set(o){hd.classList.toggle('open',o);mb.setAttribute('aria-expanded',String(o));mb.textContent=o?'Close':'Menu'}
  mb.addEventListener('click',function(){set(!hd.classList.contains('open'))});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
  var dictionary={am:{Home:'መነሻ',Impact:'ተፅዕኖ',Programs:'ፕሮግራሞች',Events:'ዝግጅቶች',About:'ስለ እኛ',News:'ዜና',Give:'ይለግሱ',Contact:'አግኙን','Member login':'የአባላት መግቢያ',Donate:'ይለግሱ','Donate now':'አሁን ይለግሱ','Become a member from 100 ETB':'ከ100 ብር ጀምሮ አባል ይሁኑ','What your giving has done':'የእርዳታዎ ውጤት','Where donations go':'ልገሳዎች የሚውሉበት','Become a monthly member':'ወርሃዊ አባል ይሁኑ','Donate by bank or mobile money':'በባንክ ወይም በሞባይል ይለግሱ',Privacy:'ግላዊነት'},om:{Home:'Fuula jalqabaa',Impact:'Bu’aa',Programs:'Sagantaalee',Events:'Qophii',About:'Waa’ee keenya',News:'Oduu',Give:'Gumaacha',Contact:'Nu qunnamaa','Member login':'Seensa miseensaa',Donate:'Gumaachi','Donate now':'Amma gumaachi','Become a member from 100 ETB':'Miseensa 100 ETB irraa ta’i','What your giving has done':'Bu’aa gumaacha keessanii','Where donations go':'Gumaachi eessa oola','Become a monthly member':'Miseensa ji’aa ta’i','Donate by bank or mobile money':'Baankii ykn moobaayiliin gumaachi',Privacy:'Iccitii'}};
  function translate(lang){document.documentElement.lang=lang; if(lang==='en')return;var d=dictionary[lang]||{},w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(w.nextNode()){var n=w.currentNode,t=n.nodeValue.trim();if(d[t])n.nodeValue=n.nodeValue.replace(t,d[t]);}}
  var ls=document.getElementById('langswitch');if(ls){ls.value=localStorage.getItem('akmam-lang')||'en';translate(ls.value);document.addEventListener('DOMContentLoaded',function(){translate(ls.value)});ls.addEventListener('change',function(){localStorage.setItem('akmam-lang',ls.value);location.reload()})}

  var cur=location.pathname.split('/').pop()||'index.html';
  hd.querySelectorAll('nav a').forEach(function(a){
    a.addEventListener('click',function(){set(false)});
    var href=a.getAttribute('href');if(href.indexOf('#')<0&&href===cur)a.className='on'});
})();
