const BUNDLES=[{q:1,total:24.99,each:24.99,name:'1 visor',sub:''},{q:2,total:39.98,each:19.99,name:'2 visors',sub:'Save 20% · driver + passenger',badge:'MOST POPULAR'},{q:3,total:56.23,each:18.74,name:'3 visors',sub:'Save 25% · one for every car',badge:'BEST VALUE'}];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const money=n=>'$'+n.toFixed(2);let sel=1,cart=0;
const bw=$('#bundles');
function renderBundles(){bw.innerHTML=BUNDLES.map((b,i)=>`<label class="bundle ${i===sel?'sel':''}" data-i="${i}">${b.badge?`<span class="badge">${b.badge}</span>`:''}<input type="radio" name="b" ${i===sel?'checked':''}><span class="t"><b>${b.name}</b>${b.sub?`<em>${b.sub}</em>`:''}</span><span class="p"><b>${money(b.total)}</b>${b.q>1?`<small>${money(b.each)} each</small>`:''}</span></label>`).join('');updateTotal()}
function updateTotal(){let t=BUNDLES[sel].total;if($('#addShip').checked)t+=4.99;if($('#addWar').checked)t+=3.95;$('#total').textContent=money(t)}
bw.addEventListener('click',e=>{const l=e.target.closest('.bundle');if(l){sel=+l.dataset.i;renderBundles()}});
$('#addShip').onchange=$('#addWar').onchange=updateTotal;
$('#addBtn').onclick=()=>{cart+=BUNDLES[sel].q;$('#cartCount').textContent=cart;const b=$('#addBtn');const o=b.innerHTML;b.textContent='Added ✓';setTimeout(()=>b.innerHTML=o,1200)};
renderBundles();
// gallery dots
const g=$('#gallery'),dots=$('#dots');dots.innerHTML=[...g.children].map(()=>'<i></i>').join('');
function dot(){const i=Math.round(g.scrollLeft/(g.children[0].offsetWidth+10));[...dots.children].forEach((d,k)=>d.classList.toggle('on',k===i))}g.addEventListener('scroll',dot);dot();
// menu + pages
const dr=$('#drawer');$('#menuBtn').onclick=()=>dr.hidden=false;$$('[data-close]').forEach(e=>e.addEventListener('click',()=>dr.hidden=true));
function show(p){$$('.page').forEach(s=>s.hidden=s.id!=='page-'+p);scrollTo(0,0)}
$$('[data-page]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();show(a.dataset.page)}));
$('.logo').addEventListener('click',()=>show('home'));
$('#contactForm').onsubmit=e=>{e.preventDefault();$('#sent').hidden=false};
$('#trackForm').onsubmit=e=>{e.preventDefault();$('#tsent').hidden=false};
