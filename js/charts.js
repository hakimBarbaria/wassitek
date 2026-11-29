/* Charts (Chart.js via CDN) + trend analysis.
   TREND MODULE: simple moving average + least-squares linear regression computed in the browser.
   It can later be replaced by a Python/scikit-learn API (e.g. POST /api/forecast returning {labels, forecast})
   without changing the chart code: only Trend.forecast() needs to call the API instead. */
const Trend={
  avg:a=>a.reduce((x,y)=>x+y,0)/(a.length||1),
  /* bookings per month, gaps filled with 0 */
  monthly(bks){const c={};bks.forEach(b=>{const k=b.date.slice(0,7);c[k]=(c[k]||0)+1});const ks=Object.keys(c).sort(),out=[];
    if(!ks.length)return{labels:[],counts:[]};let [y,m]=ks[0].split('-').map(Number);const end=ks[ks.length-1];
    for(;;){const k=`${y}-${String(m).padStart(2,'0')}`;out.push(k);if(k===end)break;if(++m>12){m=1;y++}}return{labels:out,counts:out.map(k=>c[k]||0)}},
  sma(a,w=3){return a.map((_,i)=>i<w-1?null:+Trend.avg(a.slice(i-w+1,i+1)).toFixed(2))},
  linreg(y){const x=y.map((_,i)=>i),mx=Trend.avg(x),my=Trend.avg(y),den=x.reduce((a,v)=>a+(v-mx)**2,0)||1,b=x.reduce((a,v,i)=>a+(v-mx)*(y[i]-my),0)/den,a=my-b*mx;return{slope:b,predict:v=>a+b*v}},
  forecast(y,k=3){const r=Trend.linreg(y);return Array.from({length:k},(_,i)=>Math.max(0,Math.round(r.predict(y.length+i))))},
  nextLabels(last,k=3){let [y,m]=last.split('-').map(Number);return Array.from({length:k},()=>{if(++m>12){m=1;y++}return `${y}-${String(m).padStart(2,'0')}`})},
  /* average bookings per month for each season */
  seasons(labels,counts){const S={winter:[],spring:[],summer:[],autumn:[]};labels.forEach((l,i)=>{const m=+l.slice(5);S[m<3||m===12?'winter':m<6?'spring':m<9?'summer':'autumn'].push(counts[i])});
    return Object.fromEntries(Object.entries(S).map(([k,v])=>[k,+Trend.avg(v).toFixed(1)]))}
};
const Charts={make(id,cfg){const el=$('#'+id);if(typeof Chart==='undefined'){el.replaceWith(Object.assign(document.createElement('p'),{className:'muted',textContent:'Charts need an internet connection (Chart.js CDN).'}));return}
  cfg.options={responsive:true,...(cfg.options||{})};new Chart(el,cfg)}};
