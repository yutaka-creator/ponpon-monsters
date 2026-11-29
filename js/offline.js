const status=document.getElementById('offline-status');
function update(){if(status)status.textContent=navigator.onLine?'通信接続あり。':'オフラインです。オンライン機能は接続後に利用してください。';}
window.addEventListener('online',update);window.addEventListener('offline',update);update();
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>{if(status)status.textContent='オフライン用の保存を準備できませんでした。';});
