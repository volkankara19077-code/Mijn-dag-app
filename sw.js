/* Mijn Dag push-serviceworker: GitHub Pages subpad behouden. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('push',event=>{
 let data={};try{data=event.data?.json()||{}}catch{data={title:'Mijn Dag',body:event.data?.text()||'Herinnering'}}
 const url=new URL('./',self.registration.scope).href;
 event.waitUntil(self.registration.showNotification(String(data.title||'Mijn Dag'),{
  body:String(data.body||'Je hebt zo een afspraak'),icon:'./icon.svg',badge:'./icon.svg',tag:String(data.tag||'mijndag-afspraak'),renotify:false,data:{url},timestamp:Date.now()
 }));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();const target=new URL('./',self.registration.scope).href;
 event.waitUntil((async()=>{const windows=await clients.matchAll({type:'window',includeUncontrolled:true});for(const w of windows){if(new URL(w.url).origin===new URL(target).origin&&new URL(w.url).pathname.startsWith(new URL(target).pathname)){await w.focus();return;}}await clients.openWindow(target);})());
});
