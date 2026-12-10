/* Lecture de l'en-tête et de l'icône d'une ROM .nds. */
'use strict';
/* ---------- Infos ROM (bannière) ---------- */
function romInfo(u8){
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  const txt = (o,n,w)=>{ let s=''; for(let i=0;i<n;i++){ const c = w? dv.getUint16(o+i*2,true) : u8[o+i]; if(!c) break; s+=String.fromCharCode(c);} return s; };
  const info = {header: txt(0,12), code: txt(0x0C,4), size: u8.length, title:'', lines:[], icon:null};
  info.title = info.header;
  try {
    const off = dv.getUint32(0x68,true);
    if (off && off+0x840 <= u8.length){
      const t = txt(off+0x240+256,128,true) || txt(off+0x240,128,true);
      info.lines = t.split('\n').map(s=>s.trim()).filter(Boolean);
      if (info.lines.length) info.title = info.lines[0];
      const pal = []; for(let i=0;i<16;i++){ const c=dv.getUint16(off+0x220+i*2,true); pal.push([(c&31)*255/31,((c>>5)&31)*255/31,((c>>10)&31)*255/31]); }
      const img = new ImageData(32,32);
      for(let ty=0;ty<4;ty++)for(let tx=0;tx<4;tx++)for(let y=0;y<8;y++)for(let x=0;x<8;x++){
        const b = u8[off+0x20+(ty*4+tx)*32+y*4+(x>>1)]; const ci = (x&1)? b>>4 : b&15;
        const p = ((ty*8+y)*32+tx*8+x)*4; if(ci){ const c=pal[ci]; img.data.set([c[0],c[1],c[2],255],p);} }
      info.icon = img;
    }
  } catch(e){}
  return info;
}
