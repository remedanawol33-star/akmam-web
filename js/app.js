(function(){
var page=document.body.dataset.page,main=document.getElementById('content');
function h(tag,p,kids){var e=document.createElement(tag);p=p||{};
  Object.keys(p).forEach(function(k){var v=p[k];
    if(k==='text')e.textContent=v;else if(k==='class')e.className=v;
    else if(k==='on')Object.keys(v).forEach(function(ev){e.addEventListener(ev,v[ev])});
    else if(typeof v==='boolean' && k in e)e[k]=v;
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
      if(r.error||!r.data||['admin','finance'].indexOf(r.data.role)<0){main.appendChild(h('h1',{text:'Staff only'}));main.appendChild(h('p',{text:'This page is for administrators and finance staff.'}));main.appendChild(h('a',{href:'account.html',text:'Go to member login','class':'btn line'}));return}
      var staff=r.data,admin=staff.role==='admin';
      var shell=h('div',{'class':'admin-shell'}),side=h('aside',{'class':'admin-sidebar'}),work=h('section',{'class':'admin-work'});
      main.appendChild(shell);shell.appendChild(side);shell.appendChild(work);
      side.appendChild(h('div',{'class':'admin-brand'},[h('img',{src:'assets/logo.png',alt:'Akmam logo'}),h('div',{},[h('strong',{text:'AKMAM ADMIN'}),h('small',{text:admin?'Administrator':'Finance staff'})]) ]));
      var nav=h('nav',{'class':'admin-nav','aria-label':'Admin sections'});side.appendChild(nav);
      var items=[['overview','Dashboard','▦'],['members','Members','♙'],['finance','Finance','◈'],['review','Donation Review','✓'],['reports','Reports','▤']];if(admin)items.push(['settings','Settings','⚙']);
      var sections={};items.forEach(function(it){var b=h('button',{type:'button','class':'admin-nav-item','data-section':it[0]},[h('span',{'class':'admin-nav-icon',text:it[2]}),h('span',{text:it[1]})]);nav.appendChild(b);sections[it[0]]=h('div',{'class':'admin-section','data-view':it[0]});work.appendChild(sections[it[0]]);b.addEventListener('click',function(){activate(it[0])})});
      var top=h('div',{'class':'admin-topbar'},[h('div',{},[h('p',{'class':'admin-eyebrow',text:'AKMAM CHARITY ORGANIZATION'}),h('h1',{text:'Management dashboard'})]),h('div',{'class':'admin-top-actions'},[h('a',{'class':'btn line small',href:'dashboard.html',text:'Member dashboard'}),signOut()])]);work.insertBefore(top,work.firstChild);
      var notice=h('div',{'class':'msg',role:'status'});work.insertBefore(notice,top.nextSibling);
      function activate(key){nav.querySelectorAll('.admin-nav-item').forEach(function(b){b.classList.toggle('active',b.dataset.section===key)});Object.keys(sections).forEach(function(k){sections[k].classList.toggle('active',k===key)});}
      function stat(n,l,icon){return h('article',{'class':'admin-stat'},[h('span',{'class':'admin-stat-icon',text:icon||'•'}),h('div',{},[h('strong',{text:n}),h('span',{text:l})])])}
      function panel(title,desc,child){var p=h('div',{'class':'admin-panel'},[h('div',{'class':'admin-panel-head'},[h('h2',{text:title}),desc?h('p',{text:desc}):null]),child]);return p}
      function money(n){return etb(n||0)}
      var all=[],members=[],loaded=false;
      function load(){
        sb.from('donations').select('*, profiles!donations_user_id_fkey(full_name,phone,monthly_pledge)').order('created_at',{ascending:false}).then(function(d){
          if(d.error){msg(notice,'Could not load donations: '+d.error.message);return}
          all=d.data||[];
          sb.from('profiles').select('*').order('created_at',{ascending:false}).then(function(m){if(m.error){msg(notice,'Could not load members: '+m.error.message);return}members=m.data||[];loaded=true;renderAll()})
        })
      }
      function renderAll(){
        var conf=all.filter(function(x){return x.status==='confirmed'}),pending=all.filter(function(x){return x.status==='pending'}),rejected=all.filter(function(x){return x.status==='rejected'}),total=conf.reduce(function(a,x){return a+Number(x.amount||0)},0),pledges=members.reduce(function(a,m){return a+Number(m.monthly_pledge||0)},0);
        // Overview
        var ov=sections.overview;ov.textContent='';ov.appendChild(h('div',{'class':'admin-section-title'},[h('h2',{text:'Dashboard overview'}),h('p',{text:'A live snapshot of Akmam Charity records.'})]));
        var cards=h('div',{'class':'admin-stats-grid'},[stat(String(members.length),'Registered members','♙'),stat(money(total),'Confirmed donations','♥'),stat(String(pending.length),'Awaiting review','⌛'),stat(money(pledges),'Monthly pledges','↻')]);ov.appendChild(cards);
        var recent=all.slice(0,8);ov.appendChild(panel('Recent donations','Latest submissions and their current status.',recent.length?table(['Date','Donor','Amount','Status'],recent.map(function(x){return [date(x.created_at),x.profiles&&x.profiles.full_name||'Member',money(x.amount),pill(x.status)]})):h('div',{'class':'empty',text:'No donations recorded yet.'})));
        // Members
        var mv=sections.members;mv.textContent='';mv.appendChild(h('div',{'class':'admin-section-title'},[h('h2',{text:'Members'}),h('p',{text:'Member profiles, roles, and monthly pledges.'})]));var search=h('input',{type:'search',placeholder:'Search name, phone, or role','class':'admin-search','aria-label':'Search members'}),memberTable=h('div');mv.appendChild(search);mv.appendChild(memberTable);
        function drawMembers(q){q=(q||'').toLowerCase();var rows=members.filter(function(m){return [m.full_name,m.phone,m.role].join(' ').toLowerCase().indexOf(q)>=0});memberTable.textContent='';memberTable.appendChild(table(['Name','Phone','Monthly pledge','Role','Joined'],rows.map(function(m){return [m.full_name||'-',m.phone||'-',money(m.monthly_pledge),pill(m.role),date(m.created_at)]})));}search.addEventListener('input',function(){drawMembers(search.value)});drawMembers('');
        // Finance
        var fv=sections.finance;fv.textContent='';fv.appendChild(h('div',{'class':'admin-section-title'},[h('h2',{text:'Finance'}),h('p',{text:'Donation records and verified financial totals.'})]));fv.appendChild(h('div',{'class':'admin-stats-grid'},[stat(money(total),'Confirmed donations','♥'),stat(money(conf.reduce(function(a,x){return a+Number(x.amount||0)},0)),'Verified received','✓'),stat(money(pending.reduce(function(a,x){return a+Number(x.amount||0)},0)),'Pending amount','⌛'),stat(money(rejected.reduce(function(a,x){return a+Number(x.amount||0)},0)),'Rejected amount','×')]));
        var finFilter=h('select',{'class':'admin-search','aria-label':'Filter donations'},[h('option',{value:'all',text:'All donation statuses'}),h('option',{value:'confirmed',text:'Confirmed'}),h('option',{value:'pending',text:'Pending'}),h('option',{value:'rejected',text:'Rejected'})]),finTable=h('div');fv.appendChild(finFilter);fv.appendChild(finTable);function drawFinance(){var f=finFilter.value,rows=all.filter(function(x){return f==='all'||x.status===f});finTable.textContent='';finTable.appendChild(table(['Date','Donor','Amount','Purpose','Method','Transaction ID','Status','Receipt'],rows.map(function(x){return [date(x.created_at),x.profiles&&x.profiles.full_name||'-',money(x.amount),x.purpose,x.method,x.transaction_id,pill(x.status),x.receipt_no||'-']})));}finFilter.addEventListener('change',drawFinance);drawFinance();
        // Review
        var rv=sections.review;rv.textContent='';rv.appendChild(h('div',{'class':'admin-section-title'},[h('h2',{text:'Donation review'}),h('p',{text:'Verify pending donations. Confirming issues a receipt; rejecting records the decision.'})]));var pend=pending,reviewTable=h('div');rv.appendChild(reviewTable);
        function review(id,approve){sb.rpc('review_donation',{did:id,approve:approve}).then(function(x){if(x.error)msg(notice,x.error.message);else{msg(notice,approve?'Donation confirmed and receipt generated.':'Donation rejected.',true);load()}})}
        function intl(phone){var d=String(phone||'').replace(/\D/g,'');if(!d)return '';if(d.indexOf('251')===0)return d;if(d.charAt(0)==='0')return '251'+d.slice(1);if(d.length===9)return '251'+d;return d}
        function thankLink(d){var ph=intl(d.profiles&&d.profiles.phone);if(!ph)return h('span',{text:'Phone not available'});var text='Thank you '+(d.profiles.full_name||'')+' for your donation of '+d.amount+' ETB to Akmam Charity Organization. Your generosity helps us support people in need. May you be blessed.';return h('a',{href:'https://wa.me/'+ph+'?text='+encodeURIComponent(text),target:'_blank',rel:'noopener','class':'btn line small',text:'WhatsApp'})}
        function drawReview(){reviewTable.textContent='';if(!pend.length){reviewTable.appendChild(h('div',{'class':'empty',text:'Nothing waiting for confirmation.'}));return}reviewTable.appendChild(table(['Date','Donor','Amount','Purpose','Method','Transaction ID','Actions'],pend.map(function(x){return [date(x.created_at),((x.profiles&&x.profiles.full_name)||'-')+' / '+((x.profiles&&x.profiles.phone)||''),money(x.amount),x.purpose,x.method,x.transaction_id,h('div',{'class':'admin-actions'},[h('button',{'class':'btn gold small',type:'button',text:'Confirm',on:{click:function(){review(x.id,true)}}}),h('button',{'class':'btn line small',type:'button',text:'Reject',on:{click:function(){review(x.id,false)}}})])]})));}drawReview();
        // Reports
        var rp=sections.reports;rp.textContent='';rp.appendChild(h('div',{'class':'admin-section-title'},[h('h2',{text:'Reports'}),h('p',{text:'Financial summary based on confirmed donations only.'})]));var byMonth={};conf.forEach(function(d){var dt=new Date(d.created_at),key=dt.getFullYear()+'-'+String(dt.getMonth()+1).padStart(2,'0');byMonth[key]=(byMonth[key]||0)+Number(d.amount||0)});var keys=Object.keys(byMonth).sort().reverse();rp.appendChild(panel('Monthly confirmed donations','Months with confirmed donations.',keys.length?table(['Month','Confirmed total'],keys.map(function(k){return [k,money(byMonth[k])]})):h('div',{'class':'empty',text:'No confirmed donations yet.'})));
        // Admin-only role management
        if(sections.settings){
          var st=sections.settings;st.textContent='';
          st.appendChild(h('div',{'class':'admin-section-title'},[
            h('h2',{text:'User & role management'}),
            h('p',{text:'Change member access levels. Supabase enforces administrator-only role changes.'})
          ]));
          var roleSearch=h('input',{type:'search','class':'admin-search',placeholder:'Search name, phone, or role','aria-label':'Search users and roles'});
          var roleTable=h('div');st.appendChild(roleSearch);st.appendChild(roleTable);
          function drawRoles(q){
            q=(q||'').toLowerCase();
            var filtered=members.filter(function(m){return [m.full_name,m.phone,m.role].join(' ').toLowerCase().indexOf(q)>=0});
            roleTable.textContent='';
            if(!filtered.length){roleTable.appendChild(h('div',{'class':'empty',text:'No users match your search.'}));return;}
            var rows=filtered.map(function(m){
              var sel=h('select',{'class':'admin-search','aria-label':'Role for '+(m.full_name||m.id)},
                ['member','finance','admin'].map(function(role){return h('option',{value:role,text:role,selected:role===m.role});}));
              var save=h('button',{'class':'btn gold small',type:'button',text:'Save',disabled:m.id===staff.id,on:{click:function(){
                var next=sel.value;if(next===m.role){msg(notice,'No role change selected.');return;}
                if(m.id===staff.id){msg(notice,'You cannot change your own role here.');return;}
                if(!confirm('Change '+(m.full_name||'this user')+' role from '+m.role+' to '+next+'?'))return;
                save.disabled=true;sb.rpc('change_profile_role',{target_user:m.id,new_role:next}).then(function(res){
                  save.disabled=false;if(res.error){msg(notice,'Role change failed: '+res.error.message);return;}
                  msg(notice,'Role updated successfully.',true);load();
                });
              }}});
              return [m.full_name||'-',m.phone||'-',pill(m.role),sel,save];
            });
            roleTable.appendChild(table(['Name','Phone','Current role','Change role','Action'],rows));
          }
          roleSearch.addEventListener('input',function(){drawRoles(roleSearch.value);});drawRoles('');
                    // Audit Log Viewer
          st.appendChild(h('div',{'class':'admin-section-title'},[
            h('h2',{text:'Audit Log'}),
            h('p',{text:'Track administrator and staff activities.'})
          ]));

          var auditSearch=h('input',{
  type:'search',
  'class':'admin-search',
  placeholder:'Search actions or staff members',
  'aria-label':'Search audit records'
});

var auditFilter=h('select',{
  'class':'admin-search',
  'aria-label':'Filter audit actions'
},[
  h('option',{value:'all',text:'All activities'}),
  h('option',{value:'donations',text:'Donation activities'}),
  h('option',{value:'roles',text:'Role changes'})
]);

var auditTable=h('div');

st.appendChild(auditSearch);
st.appendChild(auditFilter);
st.appendChild(auditTable);

          var auditRecords=[];

          function drawAudit(q){
            q=(q||'').toLowerCase();

            var selected=auditFilter.value;

var filtered=auditRecords.filter(function(a){
  var actor=a.profiles&&a.profiles.full_name||a.actor||'';

  var matchesSearch=[actor,a.action,a.donation_id||'']
    .join(' ').toLowerCase().indexOf(q)>=0;

  var matchesFilter=
    selected==='all' ||
    (selected==='donations' &&
      (a.action==='confirmed'||a.action==='rejected')) ||
    (selected==='roles' &&
      a.action.indexOf('role_changed_to_')===0);

  return matchesSearch && matchesFilter;
});
            
            auditTable.textContent='';

            if(!filtered.length){
              auditTable.appendChild(h('div',{
                'class':'empty',
                text:'No audit records found.'
              }));
              return;
            }

            function actionLabel(action){
  var labels={
    confirmed:'Donation Confirmed',
    rejected:'Donation Rejected',
    role_changed_to_member:'Changed Role to Member',
    role_changed_to_finance:'Changed Role to Finance',
    role_changed_to_admin:'Changed Role to Administrator'
  };

  return labels[action]||action;
}

auditTable.appendChild(table(
  ['Date & Time','Staff member','Action','Donation ID'],
  filtered.map(function(a){
    return [
      new Date(a.created_at).toLocaleString(),
      a.profiles&&a.profiles.full_name||a.actor||'Unknown',
      actionLabel(a.action),
      a.donation_id||'-'
    ];
  })
));
          }

          auditSearch.addEventListener('input',function(){
            drawAudit(auditSearch.value);
          });
          auditFilter.addEventListener('change',function(){
  drawAudit(auditSearch.value);
});

          sb.from('audit_log')
            .select('id,actor,action,donation_id,created_at,profiles!audit_log_actor_fkey(full_name)')
            .order('created_at',{ascending:false})
            .limit(100)
            .then(function(res){
              if(res.error){
                msg(notice,'Could not load audit log: '+res.error.message);
                return;
              }

              auditRecords=res.data||[];
              drawAudit(auditSearch.value);
            });
        }
        // export action on finance section
        var exportBtn=h('button',{'class':'btn gold small',type:'button',text:'Export donations CSV',on:{click:exportCsv}});fv.insertBefore(exportBtn,finFilter);
        // Confirmed donors thank-you actions
        var thanks=h('div');fv.appendChild(panel('Thank confirmed donors','Send a thank-you message through WhatsApp.',conf.length?table(['Donor','Amount','Purpose','Message'],conf.map(function(d){return [d.profiles&&d.profiles.full_name||'Donor',money(d.amount),d.purpose,thankLink(d)]})):h('div',{'class':'empty',text:'Confirmed donors will appear here.'})));
        activate('overview');
      }
      function exportCsv(){var lines=[['Date','Donor','Phone','Amount','Purpose','Method','Transaction ID','Status','Receipt'].join(',')];all.forEach(function(x){var p=x.profiles||{};lines.push([date(x.created_at),p.full_name,p.phone,x.amount,x.purpose,x.method,x.transaction_id,x.status,x.receipt_no].map(esc).join(','));});var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/csv'}));a.download='akmam-donations.csv';a.click()}
      load();
    })})}

if(page==='account')accountPage();if(page==='dashboard')dashPage();if(page==='admin')adminPage();
})();
