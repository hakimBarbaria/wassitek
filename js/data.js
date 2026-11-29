/* Mock data generator. Runs once; result is persisted in localStorage (key wassitek_db).
   Demo: admin@demo.tn/admin123 · client1@demo.tn/demo123 · provider1@demo.tn/demo123 */
function SEED(){
  let s=42;const rnd=()=>(s=(s*16807)%2147483647)/2147483647,pick=a=>a[Math.floor(rnd()*a.length)];
  const users=[{id:'a1',role:'admin',name:'Admin Wassitek',email:'admin@demo.tn',password:'admin123',phone:''}];
  ['Dar Yasmine','Studio Lumière','Saveurs de Carthage','Éclat Events','Jasmin Hall'].forEach((n,i)=>
    users.push({id:'p'+(i+1),role:'provider',name:n,email:`provider${i+1}@demo.tn`,password:'demo123',phone:'+216 71 000 0'+i+'0',commission:10+i}));
  const names=['Amine Trabelsi','Sarra Ben Ali','Yassine Gharbi','Mariem Jebali','Walid Hamdi','Ines Mansouri','Khalil Dridi','Nour Chaabane','Rania Saidi','Omar Belhaj','Salma Ferchichi','Hatem Zouari','Cyrine Ayari','Fedi Mejri','Lina Karoui','Aymen Slimani','Emna Bouzid','Slim Kacem','Ghada Tlili','Mehdi Riahi'];
  names.forEach((n,i)=>users.push({id:'c'+(i+1),role:'client',name:n,email:`client${i+1}@demo.tn`,password:'demo123',phone:'+216 2'+(1000000+i*7919),notes:'',segment:'new'}));
  const S=(id,p,name,cat,icon,color,price,pp,cap,seasons,desc)=>({id,providerId:p,name,category:cat,icon,color,price,perPerson:pp,capacity:cap,seasons,desc});
  const A=['spring','summer','autumn','winter'];
  const services=[
    S('s1','p1','Grand Salon Yasmine','Hall','bi-building','#dbe8ff',3500,25,400,A,'Ballroom with garden terrace, ideal for weddings.'),
    S('s2','p1','Petit Salon Jasmin','Hall','bi-house-heart','#fdeccd',1200,15,80,A,'Intimate hall for birthdays and engagements.'),
    S('s3','p2','Wedding Photography','Photography','bi-camera','#e6e0ff',1500,0,500,A,'Full-day photo and video coverage.'),
    S('s4','p2','Birthday Photo Booth','Photography','bi-camera-reels','#ffe0e6',400,0,60,A,'Props, prints and a friendly host.'),
    S('s5','p3','Tunisian Wedding Buffet','Catering','bi-egg-fried','#dcf3e6',2000,45,500,A,'Traditional and modern menus, service included.'),
    S('s6','p3','Corporate Lunch Box','Catering','bi-basket','#fff1cc',300,18,200,['autumn','winter','spring'],'Boxed lunches delivered to your venue.'),
    S('s7','p4','Full Event Planning','Planning','bi-clipboard-check','#dbe8ff',2500,10,300,A,'A coordinator from first call to last guest.'),
    S('s8','p4','Garden Decor Package','Decoration','bi-flower1','#fbe0de',1800,8,250,['spring','summer'],'Flowers, lighting and arches for outdoor events.'),
    S('s9','p5','Seaside Terrace Hall','Hall','bi-water','#d7f1f5',4200,30,300,['spring','summer','autumn'],'Hammamet sea view, sunset ceremonies.'),
    S('s10','p5','Live Band & DJ','Music','bi-music-note-beamed','#ece0ff',1400,0,400,A,'Malouf, oriental and international sets.')];
  const bookings=[],reviews=[],pay=['D17','Bank card','Flouci','Wafacash'],today=new Date('2026-11-29');
  for(let i=1;i<=40;i++){
    const sv=pick(services),d=new Date(2026,0,1+Math.floor(rnd()*430)),people=10+Math.floor(rnd()*(sv.capacity-9)),big=rnd()>.5;
    const past=d<today,st=past?(rnd()>.12?'completed':'cancelled'):pick(['pending','confirmed','confirmed']);
    const b={id:'b'+i,clientId:'c'+(1+Math.floor(rnd()*20)),serviceId:sv.id,date:d.toISOString().slice(0,10),people,hall:big?'large':'small',
      total:Math.round((sv.price+sv.perPerson*people)*(big?1.25:1)),status:st,method:pick(pay),notes:'',createdAt:d.getTime()-864e6};
    bookings.push(b);
    if(st==='completed'&&rnd()>.35)reviews.push({id:'r'+i,bookingId:b.id,serviceId:sv.id,clientId:b.clientId,rating:3+Math.floor(rnd()*3),text:pick(['Great organisation!','Everything went smoothly.','Beautiful, guests loved it.','Good value, slightly late.']),reply:'',at:d.getTime()});
  }
  const promos=[{id:'m1',title:'Winter wedding offer',discount:15,from:'2026-11-01',to:'2027-02-28',serviceIds:['s1','s5','s3']},
    {id:'m2',title:'Birthday season',discount:10,from:'2026-11-15',to:'2027-01-31',serviceIds:['s2','s4']},
    {id:'m3',title:'Corporate year-end',discount:20,from:'2026-12-01',to:'2026-12-31',serviceIds:['s6','s10']}];
  return{users,services,bookings,reviews,promos,notifications:[{id:'n1',userId:'c1',text:'Welcome to Wassitek! Winter wedding offer: 15% off.',at:Date.now(),read:false}],messages:[],payments:[]};
}
