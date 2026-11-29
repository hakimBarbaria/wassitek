/* Rule-based FAQ chatbot (keyword matching). Floating widget, no dependencies. */
const Chatbot={
  rules:[
    [['book','reserve','order'],'To book: open Services, pick one, choose the date, guests and hall size, then pay. Your booking stays pending until the admin confirms it.'],
    [['pay','d17','flouci','wafacash','card'],'You can pay with D17, Bank card, Flouci or Wafacash. Payment is simulated in this prototype.'],
    [['promo','discount','offer','deal'],'Active promotions appear on your dashboard and are applied automatically at booking when the service is eligible.'],
    [['admin','contact','help','support'],'Use "Contact admin" on your Profile page. Replies appear there and as a notification.'],
    [['cancel','refund'],'You can cancel a pending booking from History.'],
    [['hi','hello','salut','bonjour'],'Hello! Ask me about booking, payment, promotions or contacting the admin.']],
  answer(q){q=q.toLowerCase();const r=this.rules.find(([k])=>k.some(w=>q.includes(w)));return r?r[1]:'I can help with booking, payment methods, promotions and contacting the admin. Try one of those.'},
  init(){
    document.body.insertAdjacentHTML('beforeend','<button id="chat-btn" aria-label="Open help chat" aria-expanded="false"><i class="bi bi-chat-dots-fill"></i></button><section id="chat" hidden aria-label="Help chat"><div class="log" aria-live="polite"></div><form><input name="q" placeholder="Ask a question" aria-label="Your question" autocomplete="off"><button class="btn sm" aria-label="Send"><i class="bi bi-send-fill"></i></button></form></section>');
    const box=$('#chat'),log=$('.log',box),btn=$('#chat-btn'),add=(t,c)=>{log.insertAdjacentHTML('beforeend',`<div class="msg ${c}">${esc(t)}</div>`);log.scrollTop=log.scrollHeight};
    btn.onclick=()=>{box.hidden=!box.hidden;btn.setAttribute('aria-expanded',!box.hidden);if(!log.children.length)add('Hi! How can I help you today?','bot')};
    $('form',box).onsubmit=e=>{e.preventDefault();const i=e.target.q,t=i.value.trim();if(!t)return;add(t,'me');add(this.answer(t),'bot');i.value=''};
  }
};
document.addEventListener('DOMContentLoaded',()=>Chatbot.init());
