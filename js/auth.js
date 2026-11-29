/* Simulated auth. Passwords are stored in clear text ONLY because this is a prototype. */
const Auth={
  root:()=>document.body.dataset.root||'',
  user(){let s=null;try{s=JSON.parse(localStorage.getItem('wassitek_session'))}catch(e){}return s&&DB.get().users.find(u=>u.id===s.id)||null},
  login(email,pw){const u=DB.get().users.find(x=>x.email===email.trim().toLowerCase()&&x.password===pw);if(u)localStorage.setItem('wassitek_session',JSON.stringify({id:u.id}));return u},
  signup(f){const d=DB.get(),u={id:DB.id('u'),role:f.role,name:f.name.trim(),email:f.email.trim().toLowerCase(),password:f.password,phone:'',notes:'',segment:'new',commission:12};d.users.push(u);DB.save();localStorage.setItem('wassitek_session',JSON.stringify({id:u.id}));return u},
  logout(){localStorage.removeItem('wassitek_session');location.href=this.root()+'index.html'},
  home:u=>Auth.root()+u.role+'/dashboard.html',
  guard(role){const u=this.user();if(!u||u.role!==role){location.replace(this.root()+'login.html');return null}return u},
  /* login.html / signup.html form handling with inline validation messages */
  bindForms(){
    const f=$('#auth-form');if(!f)return;const signup=document.body.dataset.page==='signup';
    const show=(n,m)=>{const el=$(`[name=${n}]`,f);el.setAttribute('aria-invalid',!!m);$(`#e-${n}`).textContent=m||''};
    f.addEventListener('submit',e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));let ok=true;
      const chk=(n,bad,m)=>{show(n,bad?m:'');if(bad)ok=false};
      if(signup)chk('name',v.name.trim().length<2,'Enter your full name.');
      chk('email',!/^\S+@\S+\.\S+$/.test(v.email),'Enter a valid email address.');
      chk('password',v.password.length<(signup?6:1),signup?'Use at least 6 characters.':'Enter your password.');
      if(!ok)return;
      if(signup){if(DB.get().users.some(u=>u.email===v.email.trim().toLowerCase()))return show('email','This email already has an account. Log in instead.');location.href=Auth.home(Auth.signup(v))}
      else{const u=Auth.login(v.email,v.password);if(!u)return show('password','Email or password is incorrect.');const q=new URLSearchParams(location.search).get('service');location.href=(q&&u.role==='client')?'client/booking.html?service='+encodeURIComponent(q):Auth.home(u)}});
  }
};
document.addEventListener('DOMContentLoaded',()=>Auth.bindForms());
