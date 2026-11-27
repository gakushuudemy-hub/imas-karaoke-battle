if ('serviceWorker' in navigator && (location.protocol==='https:'||['localhost','127.0.0.1'].includes(location.hostname))) {
 const status=document.createElement('p');status.style.cssText='text-align:center;font-size:12px;opacity:.75';status.textContent='オフライン準備中…';document.body.append(status);
 navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{status.textContent='オフライン準備完了';}).catch(()=>{status.textContent='オフライン準備に失敗しました。オンラインで再読み込みしてください。';});
} 
