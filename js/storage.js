/* Shared persistence + UI helpers (loaded on every page after data.js) */
const DB={key:'wassitek_db',data:null,
  get(){if(!this.data){try{this.data=JSON.parse(localStorage.getItem(this.key))}catch(e){}if(!this.data){this.data=SEED();this.save()}}return this.data},
  save(){try{localStorage.setItem(this.key,JSON.stringify(this.data))}catch(e){console.warn('Storage unavailable',e)}},
  id(p){return p+Date.now().toString(36)+Math.floor(Math.random()*999)}};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>Math.round(n).toLocaleString('fr-TN')+' TND';
const ICONS={Hall:'bi-building',Photography:'bi-camera',Catering:'bi-egg-fried',Planning:'bi-clipboard-check',Decoration:'bi-flower1',Music:'bi-music-note-beamed',Other:'bi-stars'};
const icoOf=s=>s&&s.icon&&s.icon.startsWith('bi-')?s.icon:(ICONS[s&&s.category]||'bi-stars');
const I=(n,c='')=>`<i class="bi bi-${n} ${c}" aria-hidden="true"></i>`;
const empty=(ic,t,p,cta='')=>`<div class="empty">${I(ic)}<h3>${t}</h3><p class="muted">${p}</p>${cta}</div>`;
const stars=r=>r?`<span class="stars" aria-label="${r.toFixed(1)} out of 5">${I('star-fill').repeat(Math.round(r))}${I('star').repeat(5-Math.round(r))}</span> ${r.toFixed(1)}`:'<small>No reviews yet</small>';
const getSvc=id=>DB.get().services.find(s=>s.id===id);
const ratingOf=id=>{const r=DB.get().reviews.filter(x=>x.serviceId===id);return{avg:r.length?r.reduce((a,x)=>a+x.rating,0)/r.length:0,n:r.length}};
const activePromos=()=>{const t=new Date().toISOString().slice(0,10);return DB.get().promos.filter(p=>p.from<=t&&t<=p.to)};
const promoFor=sid=>activePromos().filter(p=>!p.serviceIds.length||p.serviceIds.includes(sid)).sort((a,b)=>b.discount-a.discount)[0];
function toast(m){const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),2600)}
function svcCard(s,href){const r=ratingOf(s.id),p=promoFor(s.id);
  return `<article class="card svc"><div class="thumb" style="background:${s.image?`url(${s.image}) center/cover`:s.color}" aria-hidden="true">${s.image?'':`<i class="bi ${icoOf(s)}"></i>`}</div><div class="pad"><span class="tag">${s.category}</span>${p?` <span class="tag" style="background:var(--sun)">-${p.discount}%</span>`:''}<h3>${esc(s.name)}</h3><p class="muted">${esc(s.desc)}</p><p>${stars(r.avg)} <small>(${r.n})</small></p><p><strong>${money(s.price)}</strong><br><small>+ ${s.perPerson} TND/guest · ${I("people")} up to ${s.capacity}</small></p><a class="btn sm" href="${href+s.id}">Book now</a></div></article>`}
