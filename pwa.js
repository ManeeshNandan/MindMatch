(()=>{"use strict";
const bar=document.getElementById('pwa-status'),install=document.getElementById('install-app'),update=document.getElementById('update-app'),network=document.getElementById('network-state');let promptEvent=null,registration=null,reloading=false,hadController=Boolean(navigator.serviceWorker?.controller);
function status(){network.textContent=navigator.onLine?'':'Offline · AI and local play available after caching';network.hidden=navigator.onLine;}
window.addEventListener('online',status);window.addEventListener('offline',status);status();
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
install.hidden=standalone;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;install.hidden=false});
window.addEventListener('appinstalled',()=>{install.hidden=true;promptEvent=null});
install.onclick=async()=>{if(promptEvent){const p=promptEvent;promptEvent=null;try{await p.prompt();await p.userChoice}catch{}return}alert('On iPhone: open in Safari, tap Share, then Add to Home Screen. On Android: open the browser menu and choose Install app or Add to Home screen, if available.')};
if(!('serviceWorker'in navigator)||!window.isSecureContext)return;
function showUpdate(){if(registration?.waiting&&navigator.serviceWorker.controller)update.hidden=false}
navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(r=>{registration=r;showUpdate();r.addEventListener('updatefound',()=>{const w=r.installing;w?.addEventListener('statechange',()=>{if(w.state==='installed')showUpdate()})});document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})}).catch(()=>{network.hidden=false;network.textContent='Offline installation unavailable. Online browser play still works.'});
update.onclick=()=>{if(!registration?.waiting)return;if(!confirm('Updating reloads the game and ends any active match. Update now?'))return;reloading=true;registration.waiting.postMessage({type:'APPLY_UPDATE'})};
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(reloading)location.reload();else if(!hadController){hadController=true;return}else if(registration?.active){update.hidden=false;update.textContent='Reload for update';update.onclick=()=>{if(confirm('Reloading ends any active match. Continue?'))location.reload()}}});
})();