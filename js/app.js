(function(){
var page=document.body.dataset.page,main=document.getElementById('content');
function h(tag,p,kids){var e=document.createElement(tag);p=p||{};
  Object.keys(p).forEach(function(k){var v=p[k];
    if(k==='text')e.textContent=v;else if(k==='class')e.className=v;
    else if(k==='on')Object.keys(v).forEach(function(ev){e.addEventListener(ev,v[ev])});
    else e.setAttribute(k,v)});
  (kids||[]).forEach(function(c){if(c)e.appendChild(typeof c==='string'?document.createTextNode(c):c)});return e}
function field(l,id,a){return h('div',{},[h('label',{'for':id,text:l}),h('input',Object.assign({id:id},a||{}))])}
function select(l,id,opts){return h('div',{},[h('label',{'for':id,text:l}),h('select',{id:id},opts.map(function(o){return h('option',{text:o})}))])}
function msg(box,t,ok){box.textContent=t;box.className='msg '+(ok?'ok':'err')}
function val(id){return document.getElementById(id).value.trim()}
function date(d){return new Date(d).toLocaleDateString('en-GB')}
function etb(n){return Number(n).toLocaleString('en-US')+' ETB'}
function table(heads,rows){var t=h('table',{},[h('thead',{},[h('tr',{},heads.map(function(x){return h('th',{text:x})}))]),
  h('tbody',{},rows.map(function(r){return h('tr',{},r.map(function(c){return h('td',{},[c])}))}))]);
  return h('div',{'class':'tablewrap'},[t])}
function pill(s){return h('span',{'class':'pill '+s,text:s})}
var PURPOSES=['General fund','Food and sadaqa','Orphan and widow support','Women empowerment','Elderly care','Student and education support','Blood donation and health','Zakat'];

if(typeof SUPABASE_URL!=='string'||SUPABASE_URL.indexOf('http')!==0){
  main.appendChild(h('h1',{text:'Online accounts are not set up yet'}));
  main.appendChild(h('p',{text:'Follow SETUP-SUPABASE.md, then add your project URL and key to js/config.js.'}));return}
var sb=supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY);

function session(cb){sb.auth.getSession().then(function(r){cb(r.data.session)})}
function signOut(){return h('button',{'class':'btn line small',type:'button',text:'Log out',on:{click:function(){sb.auth.signOut().then(function(){location.href='index.html'})}}})}

/* ---------- Account: log in or register ---------- */
function accountPage(){
  session(function(s){if(s){location.href='dashboard.html';return}
    main.appendChild(h('h1',{text:'Member account'}));
    var tabs=h('div',{'class':'tabs'}),box=h('div',{'class':'panel narrow'});main.appendChild(tabs);main.appendChild(box);show('login');
    function show(mode){tabs.textContent='';
      [['login','Log in'],['register','Join as a member']].forEach(function(t){
        tabs.appendChild(h('button',{type:'button','class':'chip','aria-pressed':String(mode===t[0]),text:t[1],on:{click:function(){show(t[0])}}}))});
      box.textContent='';var out=h('div',{'class':'msg',role:'status'});
      var reg=mode==='register';
      var kids=[];
      if(reg){kids.push(field('Full name','fn',{autocomplete:'name',required:''}),field('Phone number','ph',{type:'tel',autocomplete:'tel',required:''}))}
      kids.push(field('Email','em',{type:'email',autocomplete:'email',required:''}),
        field('Password (8+ characters)','pw',{type:'password',autocomplete:reg?'new-password':'current-password',minlength:'8',required:''}));
      if(reg)kids.push(field('Monthly pledge (ETB, 100 or more)','pl',{type:'number',min:'100',step:'50',value:'100',inputmode:'numeric'}));
      kids.push(h('p',{},[h('button',{'class':'btn gold',type:'submit',text:reg?'Create account':'Log in'})]),out);
      var f=h('form',{on:{submit:function(e){e.preventDefault();
        var email=val('em'),pw=document.getElementById('pw').value;
        if(reg){var pl=parseInt(val('pl'),10)||0;if(pl<100){msg(out,'The monthly pledge must be at least 100 ETB.');return}
          sb.auth.signUp({email:email,password:pw,options:{data:{full_name:val('fn'),phone:val('ph'),monthly_pledge:pl}}}).then(function(r){
            if(r.error)return msg(out,r.error.message);
            if(r.data.session)location.href='dashboard.html';else msg(out,'Account created. Check your email to confirm it, then log in.',true)})}
        else sb.auth.signInWithPassword({email:email,password:pw}).then(function(r){
          if(r.error)return msg(out,'Email or password is not correct.');location.href='dashboard.html'})}}},kids);
      box.appendChild(f)}})}

/* ---------- Member dashboard ---------- */
function dashPage(){
  session(function(s){if(!s){location.href='account.html';return}
    sb.from('profiles').select('*').eq('id',s.user.id).single().then(function(r){
      if(r.error){main.appendChild(h('p',{text:'Could not load your profile. Please log out and try again.'}));return}
      var p=r.data,staff=p.role!=='member';
      main.appendChild(h('h1',{text:'Welcome, '+(p.full_name||'member')}));
      main.appendChild(h('p',{'class':'row'},[staff?h('a',{'class':'btn line small',href:'admin.html',text:'Open admin panel'}):null,signOut()]));

      var po=h('div',{'class':'msg',role:'status'});
      main.appendChild(h('h2',{text:'Your monthly pledge'}));
      main.appendChild(h('div',{'class':'panel narrow'},[field('Monthly pledge (ETB)','mp',{type:'number',min:'100',step:'50',value:String(p.monthly_pledge)}),
        h('p',{},[h('button',{'class':'btn gold',type:'button',text:'Save pledge',on:{click:function(){
          var v=parseInt(val('mp'),10)||0;if(v<100)return msg(po,'The monthly pledge must be at least 100 ETB.');
          sb.from('profiles').update({monthly_pledge:v}).eq('id',p.id).then(function(x){msg(po,x.error?x.error.message:'Pledge saved.',!x.error)})}}})]),po]));

      var go=h('div',{'class':'msg',role:'status'}),hist=h('div');
      main.appendChild(h('h2',{text:'Report a donation'}));
      main.appendChild(h('p',{'class':'muted',text:'Give by bank or mobile money first, then enter the details here so our team can confirm it and issue your receipt.'}));
      main.appendChild(h('div',{'class':'panel narrow'},[field('Amount (ETB)','am',{type:'number',min:'1',value:String(p.monthly_pledge),inputmode:'numeric'}),
        select('Purpose','pu',PURPOSES),select('Method','me',['Commercial Bank of Ethiopia','Telebirr','Other bank']),
        field('Transaction ID','tx',{autocomplete:'off'}),
        h('p',{},[h('button',{'class':'btn gold',type:'button',text:'Submit for confirmation',on:{click:function(){
          var a=parseInt(val('am'),10)||0,t=val('tx');if(a<1||!t)return msg(go,'Enter the amount and the transaction ID.');
          sb.from('donations').insert({user_id:p.id,amount:a,purpose:val('pu'),method:val('me'),transaction_id:t}).then(function(x){
            if(x.error)return msg(go,x.error.code==='23505'?'This transaction ID was already submitted.':x.error.message);
            msg(go,'Thank you for your generosity! Your donation is submitted and waiting for confirmation. We appreciate you supporting Akmam Charity.',true);document.getElementById('tx').value='';load()})}}})]),go]));
      main.appendChild(h('h2',{text:'Your donations'}));main.appendChild(hist);
      function load(){sb.from('donations').select('*').eq('user_id',p.id).order('created_at',{ascending:false}).then(function(x){
        hist.textContent='';if(x.error||!x.data.length){hist.appendChild(h('div',{'class':'empty',text:x.error?'Could not load donations.':'No donations yet. Your history and receipts will appear here.'}));return}
        hist.appendChild(table(['Date','Amount','Purpose','Status','Receipt'],x.data.map(function(d){return [date(d.created_at),etb(d.amount),d.purpose,pill(d.status),d.receipt_no||'-']})))})}
      load()})})}

/* ---------- Admin panel (staff only) ---------- */
function esc(v){v=String(v==null?'':v);if(/^[=+\-@]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'}
function adminPage(){
  session(function(s){if(!s){location.href='account.html';return}
    sb.from('profiles').select('*').eq('id',s.user.id).single().then(function(r){
      if(r.error||r.data.role==='member'){main.appendChild(h('h1',{text:'Staff only'}));main.appendChild(h('p',{text:'This page is for administrators and finance staff.'}));return}
      main.appendChild(h('h1',{text:'Admin panel'}));
      main.appendChild(h('p',{'class':'row'},[h('a',{'class':'btn line small',href:'dashboard.html',text:'My dashboard'}),signOut()]));
      var sum=h('div',{'class':'stats'}),pend=h('div'),mem=h('div'),all=[],out=h('div',{'class':'msg',role:'status'});
      main.appendChild(sum);main.appendChild(out);var thankbox=h('div');main.appendChild(h('h2',{text:'Thank confirmed donors'}));main.appendChild(thankbox);
      main.appendChild(h('h2',{text:'Waiting for confirmation'}));main.appendChild(pend);
      main.appendChild(h('h2',{text:'Members'}));main.appendChild(mem);
      main.appendChild(h('p',{},[h('button',{'class':'btn gold',type:'button',text:'Export donations (CSV)',on:{click:exportCsv}})]));
      function stat(n,l){return h('div',{'class':'stat'},[h('b',{text:n}),h('span',{text:l})])}
      function review(id,ok){sb.rpc('review_donation',{did:id,approve:ok}).then(function(x){if(x.error)msg(out,x.error.message);else{msg(out,ok?'Donation confirmed.':'Donation rejected.',true);load()}})}
      function intl(p){var d=String(p||'').replace(/\D/g,'');if(!d)return '';if(d.indexOf('251')===0)return d;if(d.charAt(0)==='0')return '251'+d.slice(1);if(d.length===9)return '251'+d;return d}
      function thanksLink(d){var phone=intl(d.profiles&&d.profiles.phone);if(!phone)return h('span',{text:'No phone'});var message='Thank you '+(d.profiles.full_name||'')+' for your donation of '+d.amount+' ETB to Akmam Charity Organization. Your generosity helps us support people in need. May you be blessed.';return h('a',{href:'https://wa.me/'+phone+'?text='+encodeURIComponent(message),target:'_blank',rel:'noopener',text:'Thank via WhatsApp','class':'btn line small'})}
      function load(){
        sb.from('donations').select('*, profiles(full_name,phone)').order('created_at',{ascending:false}).then(function(d){
          all=d.data||[];var conf=all.filter(function(x){return x.status==='confirmed'}),pe=all.filter(function(x){return x.status==='pending'});
          var total=conf.reduce(function(a,x){return a+x.amount},0);
          sum.textContent='';sum.appendChild(stat(etb(total),'confirmed donations'));sum.appendChild(stat(String(pe.length),'waiting for review'));
          pend.textContent='';
          if(!pe.length)pend.appendChild(h('div',{'class':'empty',text:'Nothing waiting. New donations will appear here.'}));
          else pend.appendChild(table(['Date','Donor','Amount','Purpose','Method','Transaction ID',''],pe.map(function(x){
            return [date(x.created_at),(x.profiles&&x.profiles.full_name||'-')+' '+(x.profiles&&x.profiles.phone||''),etb(x.amount),x.purpose,x.method,x.transaction_id,
              h('span',{'class':'row'},[h('button',{'class':'btn gold small',type:'button',text:'Confirm',on:{click:function(){review(x.id,true)}}}),
                h('button',{'class':'btn line small',type:'button',text:'Reject',on:{click:function(){review(x.id,false)}}})])]})))
          ;thankbox.textContent='';if(conf.length)thankbox.appendChild(table(['Donor','Amount','Purpose','Thank-you'],conf.map(function(d){return [(d.profiles&&d.profiles.full_name||'Donor'),etb(d.amount),d.purpose,thanksLink(d)]})));else thankbox.appendChild(h('div',{'class':'empty',text:'Confirmed donors will appear here.'}));
        sb.from('profiles').select('*').order('created_at',{ascending:false}).then(function(m){
          mem.textContent='';var rows=m.data||[];sum.appendChild(stat(String(rows.length),'members'));
          mem.appendChild(table(['Name','Phone','Monthly pledge','Role','Joined'],rows.map(function(x){return [x.full_name||'-',x.phone||'-',etb(x.monthly_pledge),x.role,date(x.created_at)]})))})})}
      function exportCsv(){var lines=[['Date','Donor','Phone','Amount','Purpose','Method','Transaction ID','Status','Receipt'].join(',')];
        all.forEach(function(x){var p=x.profiles||{};lines.push([date(x.created_at),p.full_name,p.phone,x.amount,x.purpose,x.method,x.transaction_id,x.status,x.receipt_no].map(esc).join(','))});
        var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/csv'}));a.download='akmam-donations.csv';a.click()}
      load()})})}

if(page==='account')accountPage();if(page==='dashboard')dashPage();if(page==='admin')adminPage();
})();
