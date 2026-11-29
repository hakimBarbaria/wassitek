/* Landing page: promotions, category-filtered featured services */
document.addEventListener('DOMContentLoaded',()=>{
  const D=DB.get(),cats=['All',...new Set(D.services.map(s=>s.category))];let cur='All';
  $('#promos').innerHTML=activePromos().map(p=>`<div class="promo"><strong>-${p.discount}% ${esc(p.title)}</strong><br><small>Valid until ${p.to}</small></div>`).join('')||'<p class="muted">No promotions right now.</p>';
  $('#chips').innerHTML=cats.map(c=>`<button class="chip" aria-pressed="${c===cur}" data-c="${c}">${c}</button>`).join('');
  const draw=()=>{const l=D.services.filter(s=>cur==='All'||s.category===cur).map(s=>({s,r:ratingOf(s.id).avg})).sort((a,b)=>b.r-a.r).slice(0,6);
    $('#feat').innerHTML=l.map(x=>svcCard(x.s,'login.html?service=')).join('');$$('.chip').forEach(c=>c.setAttribute('aria-pressed',c.dataset.c===cur))};
  $('#chips').onclick=e=>{const b=e.target.closest('.chip');if(b){cur=b.dataset.c;draw()}};draw();
});
