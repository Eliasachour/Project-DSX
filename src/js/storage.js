/* Stockage : IndexedDB clé/valeur et compression gzip. */
'use strict';
/* ---------- IndexedDB (clé/valeur) ---------- */
let dbp; const db = () => dbp || (dbp = new Promise((res,rej)=>{ const r=indexedDB.open('dsx',1); r.onupgradeneeded=()=>r.result.createObjectStore('kv'); r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error); }));
const kv = async (mode, fn) => { const d = await db(); return new Promise((res,rej)=>{ const tx=d.transaction('kv',mode); const rq=fn(tx.objectStore('kv')); tx.oncomplete=()=>res(rq&&rq.result); tx.onerror=()=>rej(tx.error); }); };
const kget = (k) => kv('readonly', s=>s.get(k)).catch(()=>undefined);
const kset = (k,v) => kv('readwrite', s=>s.put(v,k)).catch(()=>toast('Stockage du navigateur indisponible.'));
const kdel = (k) => kv('readwrite', s=>s.delete(k)).catch(()=>{});
const kall = async (prefix) => { const d = await db(); return new Promise((res,rej)=>{ const out=[]; const rq=d.transaction('kv').objectStore('kv').openCursor(IDBKeyRange.bound(prefix,prefix+'\uffff')); rq.onsuccess=()=>{ const c=rq.result; if(c){ out.push(c.value); c.continue(); } else res(out); }; rq.onerror=()=>rej(rq.error); }).catch(()=>[]); };
const gz = async (u8) => new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
const gunz = async (u8) => new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
