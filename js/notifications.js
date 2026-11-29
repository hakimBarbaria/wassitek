/* In-app notification centre */
const Notif={
  mine:u=>DB.get().notifications.filter(n=>n.userId===u).sort((a,b)=>b.at-a.at),
  unread(u){return this.mine(u).filter(n=>!n.read).length},
  push(userId,text){DB.get().notifications.push({id:DB.id('n'),userId,text,at:Date.now(),read:false});DB.save()},
  pushAll(role,text){DB.get().users.filter(u=>u.role===role).forEach(u=>this.push(u.id,text))},
  readAll(u){this.mine(u).forEach(n=>n.read=true);DB.save()}
};
