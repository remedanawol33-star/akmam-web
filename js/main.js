(function(){
var amt=document.getElementById('amt'),yr=document.getElementById('yr'),chips=document.querySelectorAll('.chip');
function upd(){var v=Math.max(0,parseInt(amt.value,10)||0);yr.textContent=v?('That is '+(v*12).toLocaleString('en-US')+' ETB a year for people who need it.'):'Enter an amount of 100 ETB or more.'}
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed','false')});c.setAttribute('aria-pressed','true');var v=c.dataset.v;if(v!=='0'){amt.value=v}else{amt.value='';amt.focus()}upd()})});
amt.addEventListener('input',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',String(x.dataset.v===amt.value))});upd()});
upd();
function cp(t,btn){var done=function(){var o=btn.textContent;btn.textContent='Copied';setTimeout(function(){btn.textContent=o},1500)};
if(navigator.clipboard){navigator.clipboard.writeText(t).then(done,function(){})}}
document.querySelectorAll('.copy').forEach(function(b){b.addEventListener('click',function(){cp(b.dataset.c,b)})});
document.getElementById('reg').addEventListener('click',function(){
var out=document.getElementById('out'),n=document.getElementById('nm').value.trim(),p=document.getElementById('ph').value.trim(),a=parseInt(amt.value,10)||0;
if(!n||!p||a<100){out.hidden=false;out.textContent='Add your name, your phone number and a monthly amount of at least 100 ETB.';return}
var t='Akmam monthly membership\nName: '+n+'\nPhone: '+p+'\nMonthly pledge: '+a+' ETB';
out.hidden=false;out.textContent=t;
var b=document.createElement('button');b.className='copy';b.style.marginTop='.7rem';b.textContent='Copy summary';b.addEventListener('click',function(){cp(t,b)});
out.appendChild(document.createElement('br'));out.appendChild(b)});
})();
