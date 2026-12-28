(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var CATS=window.CATS,COMM='Communications / Marketing',NEW=['Graphic Design','Storytelling'];
var REG=['Allegheny','Armstrong','Beaver','Bedford','Blair','Butler','Cambria','Fayette','Greene','Indiana','Lawrence','Somerset','Washington','Westmoreland','Other PA','Other National'];
var YRS=['Less Than 5 Years','5 - 10 Years','10 - 20 Years','20 Or More Years'];
var ETH=['African American / Black','Asian','Caucasian / White','Hispanic / Latino/a/x','Middle Eastern','Multi-racial / Multi-ethnic','Native American / Alaska Native','Pacific Islander','Other'];
var LANG=['English','Spanish','Other'],SP='Strategic planning';
/* 125 invented consultants, made by counting. 45 tick "Strategic planning", 17 of them also write it. */
var W='Alder Ashby Birch Briar Brook Cedar Clover Dale Elm Fern Field Glen Hazel Heath Holly Juniper Laurel Linden Maple Meadow Oakes Reed Rowan Sage Thorne'.split(' ');
var K=['Consulting','Advisory','Partners','Associates','Group'],ALL=[];
CATS.forEach(function(c){ALL=ALL.concat(c[1])});
var OTHERS=ALL.filter(function(x){return x!==SP});
var P=[];
W.forEach(function(w,a){'ACJMR'.split('').forEach(function(ini,b){
  var i=P.length,sp=i%25<9,wr=sp&&[0,4,8].indexOf(i%25)>-1||i===1||i===26,ex=sp?[SP]:[];
  for(var k=0;k<2+i%4;k++){var o=OTHERS[(i*7+k*31)%OTHERS.length];if(ex.indexOf(o)<0)ex.push(o)}
  var rg=[];if(i%5!==3)for(k=0;k<1+i%4;k++){var r=REG[(i*3+k*5)%16];if(rg.indexOf(r)<0)rg.push(r)}
  P.push({id:i,name:w+', '+ini+'.',firm:w+' '+K[(a+b)%5],ex:ex,reg:rg,yrs:(i*3+a)%4,eth:[ETH[i%9]],ethT:'',lang:i%6?['English']:['English','Spanish'],langT:'',tr:i%3===0,
    bio:wr?'We help boards with strategic planning and follow the work through.':'We work with nonprofits of every size, on site and online.',
    addr:(100+i)+' Example Street, Pittsburgh, PA',addrShow:false,rn:'Example Reference',ro:'Example Community Center',rp:'(412) 555-01'+(10+i%80),re:'reference@example.org',refShow:false});
})});
P[0].eth=[];
var S={mode:'after',view:'search',kw:'',cat:[],reg:[],yrs:[],eth:[],lang:[],tr:false,sort:'name',all:false,cur:0};
window.dirDemo={S:S,P:P,find:find};
var after=function(){return S.mode==='after'};
function el(t,a,x){var e=document.createElement(t);for(var k in a||{})e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;return e}
var n=0;
function box(text,on,fn){var li=el('div',{'class':'checkbox'}),id='c'+(++n),i=el('input',{type:'checkbox','class':'filter-option',id:id,value:text});i.checked=on;i.addEventListener('change',function(){fn(i.checked)});li.appendChild(i);li.appendChild(el('label',{'for':id},text));return li}
function toggle(arr,v,on){var i=arr.indexOf(v);if(on&&i<0)arr.push(v);if(!on&&i>-1)arr.splice(i,1)}
function group(host,title,opts,arr,open){var d=el('details',{'class':'has-dropdown'});if(open)d.open=true;d.appendChild(el('summary',null,title));var l=el('div',{'class':'list-checkboxes'});
  opts.forEach(function(o){l.appendChild(box(o,arr.indexOf(o)>-1,function(on){toggle(arr,o,on);S.all=false;list()}))});d.appendChild(l);host.appendChild(d)}
function options(c){return after()&&c[0]===COMM?c[1].concat(NEW):c[1]}
function filters(){
  var open=$$('#filters details[open] summary').map(function(s){return s.textContent});
  ['#f-cat','#f-reg','#f-det'].forEach(function(s){$(s).textContent=''});
  var op=function(t,arr,o){return open.indexOf(t)>-1||o.some(function(x){return arr.indexOf(x)>-1})};
  CATS.forEach(function(c){var o=options(c);group($('#f-cat'),c[0],o,S.cat,op(c[0],S.cat,o))});
  group($('#f-reg'),'Counties and areas',REG,S.reg,op('Counties and areas',S.reg,REG));
  group($('#f-det'),'Years of consulting experience',YRS,S.yrs,op('Years of consulting experience',S.yrs,YRS));
  group($('#f-det'),'Ethnicity',ETH,S.eth,op('Ethnicity',S.eth,ETH));
  group($('#f-det'),'Languages spoken',LANG,S.lang,op('Languages spoken',S.lang,LANG));
  var T=['Offers Training'],ta=S.tr?T.slice():[];
  group($('#f-det'),'Offers workshops / training',T,ta,op('Offers workshops / training',ta,T));
  $('#f-det').lastChild.addEventListener('change',function(e){S.tr=e.target.checked;list()});
}
function any(sel,has){return !sel.length||sel.some(function(x){return has.indexOf(x)>-1})}
function where(p,q){q=q.toLowerCase();var hit=function(t){return t.toLowerCase().indexOf(q)>-1};
  if(hit(p.name))return 'name';if(hit(p.firm))return 'firm';if(hit(p.bio))return 'profile text';
  if(!after())return '';
  var e=p.ex.filter(hit)[0];if(e)return 'expertise: '+e;
  e=p.reg.filter(hit)[0];if(e)return 'region: '+e;
  e=p.lang.concat(p.langT||[]).filter(hit)[0];if(e)return 'language: '+e;return ''}
function find(){
  var q=S.kw.trim(),r=P.filter(function(p){return any(S.cat,p.ex)&&any(S.reg,p.reg)&&any(S.yrs,[YRS[p.yrs]])&&any(S.eth,p.eth)&&any(S.lang,p.lang)&&(!S.tr||p.tr)&&(!q||where(p,q))});
  var by=function(a,b){return a.name<b.name?-1:a.name>b.name?1:0};
  return r.sort(S.sort==='firm'?function(a,b){return a.firm<b.firm?-1:a.firm>b.firm?1:by(a,b)}:S.sort==='years'?function(a,b){return b.yrs-a.yrs||by(a,b)}:by)}
function list(){
  var r=find(),q=S.kw.trim(),t=$('#rows');t.textContent='';
  $('#count').textContent=r.length+(r.length===1?' consultant':' consultants')+(q?' for “'+q+'”':'');
  $('#order').textContent=!after()?'Names toward the top more closely match your search criteria':S.sort==='firm'?'Sorted by firm, A to Z.':S.sort==='years'?'Sorted by years of experience, most first, then by name.':'Sorted by last name, A to Z.';
  if(!r.length){var tr=el('tr'),td=el('td',{colspan:3});var fresh=S.cat.some(function(x){return NEW.indexOf(x)>-1});
    td.appendChild(el('p',null,fresh?'Nobody has chosen this new option yet. Consultants tick it in their profile.':'No consultant matches. Remove a filter or try a shorter word.'));
    if(fresh){var b=el('button',{type:'button','class':'btn'},'Try it in a profile');b.addEventListener('click',function(){go('edit')});td.appendChild(b)}tr.appendChild(td);t.appendChild(tr)}
  (S.all?r:r.slice(0,12)).forEach(function(p){
    var tr=el('tr',{'class':'search-result-row'}),h=el('th',{scope:'row'}),b=el('button',{type:'button','class':'name'},p.name);
    b.addEventListener('click',function(){S.cur=p.id;go('profile')});h.appendChild(b);
    if(q&&after())h.appendChild(el('small',null,'Found in '+where(p,q)));
    tr.appendChild(h);tr.appendChild(el('td',null,p.firm));
    tr.appendChild(el('td',{'class':'reg'},after()?(p.reg.join(', ')||'Not given'):p.reg.map(function(){return ''}).join(', ')+(p.reg.length?',':'')));t.appendChild(tr)});
  var m=$('#more');m.hidden=S.all||r.length<=12;m.textContent='Show all '+r.length}
function sorts(){var s=$('#sort');s.textContent='';[['name','Name'],['firm','Firm']].concat(after()?[['years','Years of experience (optional extra)']]:[]).forEach(function(o){s.appendChild(el('option',{value:o[0]},o[1]))});if(!after()&&S.sort==='years')S.sort='name';s.value=S.sort}
function checks(id,opts,arr,upd){var h=$(id);h.textContent='';opts.forEach(function(o){h.appendChild(box(o,arr.indexOf(o)>-1,function(on){toggle(arr,o,on);if(upd)upd()}))})}
var D;
function edit(){var p=P[S.cur];D={ex:p.ex.slice(),eth:p.eth.slice(),lang:p.lang.slice()};
  [['name','name'],['firm','firm'],['addr','addr'],['eth-t','ethT'],['lang-t','langT'],['rn','rn'],['ro','ro'],['rp','rp'],['re','re']].forEach(function(k){$('#e-'+k[0]).value=p[k[1]]});
  $('#e-addr-show').checked=p.addrShow;$('#e-ref-show').checked=p.refShow;
  var o=function(){$('#e-eth-o').hidden=D.eth.indexOf('Other')<0;$('#e-lang-o').hidden=D.lang.indexOf('Other')<0};
  checks('#e-cat',options(CATS.filter(function(c){return c[0]===COMM})[0]),D.ex);
  checks('#e-eth',ETH,D.eth,o);checks('#e-lang',LANG,D.lang,o);o();see()}
function see(){$('#see-addr').textContent=$('#e-addr-show').checked?'Public':'Directory office only'}
function profile(){var p=P[S.cur],h=$('#prof');$('#h-prof').textContent=p.name;h.textContent='';
  var d=el('dl');function row(k,v){d.appendChild(el('dt',null,k));d.appendChild(el('dd',null,v))}
  row('Firm',p.firm);row('About',p.bio);
  if(!after()||p.addrShow)row('Mailing address',p.addr||'Not given');
  row('Areas of expertise',p.ex.filter(function(x){return after()||NEW.indexOf(x)<0}).join('; ')||'Not given');
  if(after())row('Region served',p.reg.join(', ')||'Not given');
  row('Experience',YRS[p.yrs]);
  row('Languages',p.lang.map(function(x){return after()&&x==='Other'&&p.langT?p.langT:x}).join(', ')||'Not given');
  if(!after())row('Reference',[p.rn,p.ro,p.rp,p.re].filter(Boolean).join(', '));
  else if(p.refShow&&(p.rn||p.ro))row('Reference',[p.rn,p.ro].filter(Boolean).join(', '));
  h.appendChild(d);
  if(after()){var off=[];if(!p.addrShow)off.push('mailing address');if(!p.refShow)off.push('references');if(off.length)h.appendChild(el('p',{'class':'note'},'Hidden by this consultant’s choice: '+off.join(' and ')+'. This line is only for you, visitors would not see it.'))}}
function go(v,still){S.view=v;$$('.view').forEach(function(s){s.hidden=s.dataset.view!==v});
  $$('.header [data-go]').forEach(function(b){if(b.dataset.go===v)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  if(v==='search'){filters();list()}if(v==='edit')edit();if(v==='profile')profile();
  if(!still){var h=$('.view:not([hidden]) h1');h.focus({preventScroll:true});window.scrollTo(0,0)}}
function mode(m){S.mode=m;document.body.dataset.mode=m;if(m==='today'){S.cat=S.cat.filter(function(x){return NEW.indexOf(x)<0});S.kw=S.kw.slice(0,20);$('#kw').maxLength=20}else $('#kw').removeAttribute('maxlength');
  $('#kw').value=S.kw;sorts();go(S.view,true)}
function clear(){S.kw='';S.cat=[];S.reg=[];S.yrs=[];S.eth=[];S.lang=[];S.tr=false;S.all=false;$('#kw').value=''}
$$('[name=mode]').forEach(function(r){r.addEventListener('change',function(){mode(r.value)})});
$$('[data-go]').forEach(function(b){b.addEventListener('click',function(){go(b.dataset.go)})});
$('.search').addEventListener('submit',function(e){e.preventDefault();S.kw=$('#kw').value;S.all=false;list()});
$('#kw').addEventListener('input',function(){if(!this.value){S.kw='';list()}});
$('#sort').addEventListener('change',function(){S.sort=this.value;list()});
$('.link-reset').addEventListener('click',function(){clear();filters();list()});
$('#more').addEventListener('click',function(){S.all=true;list();var b=$$('#rows .name')[12];if(b)b.focus()});
$('#try-box').addEventListener('click',function(){clear();S.cat=[SP];filters();list()});
$('#try-word').addEventListener('click',function(){clear();S.kw='Strategic Planning';$('#kw').value=S.kw;filters();list()});
$('.link-filter').addEventListener('click',function(){var o=this.getAttribute('aria-expanded')!=='true';this.setAttribute('aria-expanded',o);$('#filters').classList.toggle('open',o)});
$('#e-addr-show').addEventListener('change',see);
$('#form').addEventListener('submit',function(e){e.preventDefault();var p=P[S.cur],v=function(i){return $('#e-'+i).value.trim()};
  p.firm=v('firm');p.addr=v('addr');p.rn=v('rn');p.ro=v('ro');p.rp=v('rp');p.re=v('re');p.ex=D.ex;p.eth=D.eth;p.lang=D.lang;
  if(after()){p.ethT=D.eth.indexOf('Other')>-1?v('eth-t'):'';p.langT=D.lang.indexOf('Other')>-1?v('lang-t'):'';p.addrShow=$('#e-addr-show').checked;p.refShow=$('#e-ref-show').checked}
  go('profile')});
mode('after');document.body.classList.add('ready');
})();
