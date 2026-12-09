
(function(){
// Per-region figures are from the supplied preview and need production verification.
const DATA={
  as:{name:"Asia",sum:"From South Asia to South-East and East Asia, scoped to the countries you choose.",c:[88,32],metrics:{countries:48,companies:18.6,contacts:41.2}},
  af:{name:"Africa",sum:"Business data across African markets, scoped region by region.",c:[20,3],metrics:{countries:54,companies:6.1,contacts:12.4}},
  na:{name:"North America",sum:"Business datasets across the United States and Canada, shaped to your requirements.",c:[-100,45],metrics:{countries:2,companies:22.3,contacts:58.9}},
  la:{name:"Latin America",sum:"Mexico, Central and South America and the Caribbean, scoped to your selected markets.",c:[-62,-12],metrics:{countries:33,companies:7.8,contacts:19.5}},
  oc:{name:"Oceania",sum:"Australia, New Zealand and Pacific markets defined around your criteria.",c:[140,-25],metrics:{countries:14,companies:2.4,contacts:6.3}},
  eu:{name:"Europe",sum:"Western, Northern, Southern and Central and Eastern Europe, as one build or separately.",c:[15,52],metrics:{countries:44,companies:16.9,contacts:37.8}}
};
const ID={as:1,af:2,eu:3,na:4,la:5,oc:6};const KEYS=Object.keys(ID);
const S=560,TW=2048,TH=1024,R=Math.PI/180;
const cv=document.getElementById('grc'),ctx=cv.getContext('2d');cv.width=cv.height=S;
const out=ctx.createImageData(S,S),buf=new Uint32Array(out.data.buffer);
const rows=[...document.querySelectorAll('.gr-row')],pins=[...document.querySelectorAll('.gr-pin')];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,canHover=matchMedia('(hover:hover)').matches;
let tex=null;
const N0=S*S,pi=new Int32Array(N0),px=new Float32Array(N0),py=new Float32Array(N0),pz=new Float32Array(N0),sh=new Float32Array(N0),sp=new Float32Array(N0),rimA=new Float32Array(N0),al=new Uint8Array(N0);let N=0;
const L=[-.5,.6,.62],ll=Math.hypot(...L);L[0]/=ll;L[1]/=ll;L[2]/=ll;
const H=[L[0],L[1],L[2]+1],hl=Math.hypot(...H);H[0]/=hl;H[1]/=hl;H[2]/=hl;
for(let j=0;j<S;j++)for(let i=0;i<S;i++){
  const x=(i+.5)/S*2-1,y=1-(j+.5)/S*2,r2=x*x+y*y,r=Math.sqrt(r2);if(r>1.012)continue;
  const z=Math.sqrt(Math.max(0,1-r2));const d=(1-r)*S/2;const a=Math.max(0,Math.min(1,d+.5));
  pi[N]=j*S+i;px[N]=x;py[N]=y;pz[N]=z;al[N]=Math.round(a*255);
  const nx=r>1?x/r:x,ny=r>1?y/r:y;const diff=Math.max(0,nx*L[0]+ny*L[1]+z*L[2]);
  sh[N]=(.40+.80*diff)*(.62+.38*Math.pow(z,.45));
  sp[N]=Math.pow(Math.max(0,nx*H[0]+ny*H[1]+z*H[2]),38);
  rimA[N]=Math.pow(1-z,2.4);N++;}
const du=new Float32Array(N),vr=new Int32Array(N);let prepLat=999;
function prep(lat0){prepLat=lat0;const p0=lat0*R,c0=Math.cos(p0),s0=Math.sin(p0);
  for(let n=0;n<N;n++){const x=px[n],y=py[n],z=pz[n];const sphi=Math.max(-1,Math.min(1,y*c0+z*s0));const phi=Math.asin(sphi);
    const dl=Math.atan2(x,z*c0-y*s0);du[n]=dl/(2*Math.PI)*TW;vr[n]=Math.min(TH-1,Math.max(0,Math.floor((.5-phi/Math.PI)*TH)))*TW;}}
let lon0=20,lat0=14,tLon=20,tLat=14,focus=null,locked=false,f=0;const w=[0,0,0,0,0,0,0];let lastT=performance.now(),leaveT=null,drag=null,hoverAt=0,ctxSuppress=false;
const lerp=(a,b,t)=>a+(b-a)*t;
const C={ocean:[11,31,57],land:[26,63,102],oth:[22,50,82],bord:[14,40,68],selL:[130,20,52],selB:[255,140,160],dimL:[17,44,76],dimB:[11,31,54],dimO:[15,38,64]};
const lutR=new Float32Array(16),lutG=new Float32Array(16),lutB=new Float32Array(16);
function mix(a,b,t){return [lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)]}
function buildLut(){const set=(v,c)=>{lutR[v]=c[0];lutG[v]=c[1];lutB[v]=c[2]};
  set(0,C.ocean);set(8,C.ocean);
  for(let id=1;id<=6;id++){const wl=w[id];const focL=mix(C.dimL,C.selL,wl),focB=mix(C.dimB,C.selB,wl);set(id,mix(C.land,focL,f));set(id+8,mix(C.bord,focB,f));}
  set(7,mix(C.oth,C.dimO,f));set(15,mix(C.bord,C.dimB,f));}
function wrap(d){d=((d+180)%360+360)%360-180;return d}
function frame(now){
  const dt=Math.min(.06,(now-lastT)/1000);lastT=now;
  /* always revolving: full spin when idle, gentle swing around the region while focused */
  const spd=reduce?0:9,amp=reduce?0:16;
  if(!drag){
    if(focus){const k=1-Math.exp(-dt*3.6);lon0+=wrap(tLon+Math.sin(now/2400)*amp-lon0)*k;lat0+=(tLat+Math.sin(now/3100)*2.5-lat0)*k;}
    else{lon0+=spd*dt;lat0+=(14-lat0)*(1-Math.exp(-dt*2))}
  }
  lon0=((lon0+180)%360+360)%360-180;
  const tf=focus?1:0;f+=(tf-f)*(1-Math.exp(-dt*6));
  for(let id=1;id<=6;id++){const t=(focus&&ID[focus]===id)?1:0;w[id]+=(t-w[id])*(1-Math.exp(-dt*7))}
  if(Math.abs(lat0-prepLat)>.06)prep(lat0);
  if(tex){buildLut();const shiftU=(lon0+180)/360*TW;
    for(let n=0;n<N;n++){
      const val=tex[vr[n]+(((du[n]+shiftU)|0)&2047)];const s=sh[n];
      let rr=lutR[val]*s,gg=lutG[val]*s,bb=lutB[val]*s;
      if(val===0||val===8){const q=sp[n]*70;rr+=q;gg+=q;bb+=q}
      const rm=rimA[n]*.5;rr+=255*rm*.55;gg+=130*rm*.55;bb+=150*rm*.55;
      rr=rr>255?255:rr;gg=gg>255?255:gg;bb=bb>255?255:bb;
      buf[pi[n]]=(al[n]<<24)|((bb|0)<<16)|((gg|0)<<8)|(rr|0);}
    ctx.putImageData(out,0,0);}
  placePins();requestAnimationFrame(frame);}
const wrapEl=document.getElementById('grw');
function placePins(){const rect=wrapEl.getBoundingClientRect();const Rr=rect.width/2*.96;const p0=lat0*R,c0=Math.cos(p0),s0=Math.sin(p0);
  pins.forEach(p=>{const d=DATA[p.dataset.k];const lo=(d.c[0]-lon0)*R,la=d.c[1]*R;
    const x=Math.cos(la)*Math.sin(lo),y=c0*Math.sin(la)-s0*Math.cos(la)*Math.cos(lo),z=s0*Math.sin(la)+c0*Math.cos(la)*Math.cos(lo);
    const o=Math.max(0,Math.min(1,(z-.12)/.3));p.style.opacity=o;p.style.pointerEvents=o>.5?'auto':'none';
    p.style.transform='translate('+(rect.width/2+x*Rr)+'px,'+(rect.height/2-y*Rr)+'px) translate(-50%,-50%)';});}
function regionAt(clientX,clientY){const rect=cv.getBoundingClientRect();const x=((clientX-rect.left)/rect.width)*2-1,y=1-((clientY-rect.top)/rect.height)*2,r2=x*x+y*y;if(r2>.97||!tex)return 0;
  const z=Math.sqrt(1-r2),p0=lat0*R,c0=Math.cos(p0),s0=Math.sin(p0);const phi=Math.asin(Math.max(-1,Math.min(1,y*c0+z*s0)));const lon=lon0*R+Math.atan2(x,z*c0-y*s0);
  const u=(((lon/(2*Math.PI)+.5)%1+1)%1)*TW|0,v=Math.min(TH-1,Math.max(0,Math.floor((.5-phi/Math.PI)*TH)));let val=tex[v*TW+u];if(val>8)val-=8;
  if(val===0){for(const[dx,dy]of[[2,0],[-2,0],[0,2],[0,-2]]){let t=tex[v*TW+((u+dx)&2047)];if(dy){const vv=Math.min(TH-1,Math.max(0,v+dy));t=tex[vv*TW+u]}if(t>8)t-=8;if(t>0&&t<7){val=t;break}}}
  return val>=1&&val<=6?KEYS.find(k=>ID[k]===val):0}
const info=document.getElementById('gri'),tt=document.getElementById('grt'),ts=document.getElementById('grs'),tb=document.getElementById('grb'),mt=document.getElementById('grm');
function tile(title,description){
  const card=document.createElement('div');
  const heading=document.createElement('b');
  const text=document.createElement('span');
  card.className='gr-m';
  heading.textContent=title;
  text.textContent=description;
  card.append(heading,text);
  return card;
}
function metricTile(value,label,decimals=0,suffix=''){
  const card=tile('',label);
  const heading=card.querySelector('b');
  heading.dataset.to=String(value);
  heading.dataset.dec=String(decimals);
  heading.dataset.suf=suffix;
  countUp(heading);
  return card;
}
function countUp(element){
  const target=Number(element.dataset.to);
  const decimals=Number(element.dataset.dec);
  const suffix=element.dataset.suf;
  if(reduce){
    element.textContent=target.toFixed(decimals)+suffix;
    return;
  }
  const started=performance.now();
  function update(now){
    const progress=Math.min(1,(now-started)/900);
    const eased=1-Math.pow(1-progress,3);
    element.textContent=(target*eased).toFixed(decimals)+suffix;
    if(progress<1)requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}
function render(k){
  info.classList.remove('sw');void info.offsetWidth;info.classList.add('sw');
  if(!k){
    tt.textContent='Explore global markets';
    ts.textContent='Choose a region on the globe or in the list to focus on its coverage.';
    tb.setAttribute('aria-label','Request regional data');
    mt.replaceChildren(tile('6','Regions'),tile('Flexible','Country selection'),tile('Scoped','Fields and delivery'));
    return;
  }
  const d=DATA[k];
  tt.textContent=d.name;
  ts.textContent=d.sum;
  tb.setAttribute('aria-label','Request '+d.name+' data');
  mt.replaceChildren(
    metricTile(d.metrics.countries,'Countries covered'),
    metricTile(d.metrics.companies,'Company records',1,'M'),
    metricTile(d.metrics.contacts,'Contact records',1,'M')
  );
}
function setFocus(k){
  if(k===focus)return;focus=k;
  rows.forEach((row,index)=>{
    const selected=row.dataset.k===k;
    row.setAttribute('aria-selected',selected);
    row.tabIndex=selected||(!k&&index===0)?0:-1;
  });
  pins.forEach(p=>p.classList.toggle('on',p.dataset.k===k));
  if(k){const d=DATA[k];tLon=d.c[0];tLat=Math.max(-20,Math.min(34,d.c[1]*.55))}else{tLat=14}
  render(k);}
function hoverSet(k,src){clearTimeout(leaveT);if(locked&&src!=='click')return;setFocus(k)}
function leave(){if(locked)return;clearTimeout(leaveT);leaveT=setTimeout(()=>setFocus(null),canHover?1200:99999)}
rows.forEach((row,index)=>{
  row.addEventListener('mouseenter',()=>hoverSet(row.dataset.k));
  row.addEventListener('focus',()=>hoverSet(row.dataset.k));
  row.addEventListener('click',()=>{
    if(locked&&focus===row.dataset.k){locked=false;leave();return}
    locked=true;
    setFocus(row.dataset.k);
  });
  row.addEventListener('keydown',event=>{
    const direction=event.key==='ArrowDown'||event.key==='ArrowRight'?1:event.key==='ArrowUp'||event.key==='ArrowLeft'?-1:0;
    if(event.key==='Home'||event.key==='End'){
      event.preventDefault();
      locked=false;
      rows[event.key==='Home'?0:rows.length-1].focus();
    }else if(direction){
      event.preventDefault();
      locked=false;
      rows[(index+direction+rows.length)%rows.length].focus();
    }else if(event.key==='Escape'){
      locked=false;
      setFocus(null);
    }
  });
});
document.getElementById('grl').addEventListener('mouseleave',leave);
pins.forEach(p=>{p.addEventListener('mouseenter',()=>hoverSet(p.dataset.k));p.addEventListener('click',()=>{locked=true;setFocus(p.dataset.k)})});
wrapEl.addEventListener('mousemove',e=>{if(drag)return;const now=performance.now();if(now-hoverAt<60)return;hoverAt=now;const k=regionAt(e.clientX,e.clientY);if(k){hoverSet(k,'globe');cv.style.cursor='pointer'}else cv.style.cursor='grab'});
wrapEl.addEventListener('mouseleave',leave);
cv.addEventListener('click',e=>{if(ctxSuppress)return;const k=regionAt(e.clientX,e.clientY);if(k){locked=true;setFocus(k)}else if(locked){locked=false;setFocus(null)}});
cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,lon:lon0,moved:0};cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'});
cv.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;drag.moved=Math.abs(dx);lon0=drag.lon-dx*.35;tLon=lon0});
cv.addEventListener('pointerup',()=>{if(drag&&drag.moved>4){ctxSuppress=true;setTimeout(()=>ctxSuppress=false,50)}drag=null;cv.style.cursor='grab'});
cv.addEventListener('pointercancel',()=>{drag=null;cv.style.cursor='grab'});
const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=TW;c.height=TH;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const d=x.getImageData(0,0,TW,TH).data;tex=new Uint8Array(TW*TH);for(let i=0;i<tex.length;i++)tex[i]=d[i*4]>>4;prep(lat0)};
im.onerror=()=>console.error('Could not load the international region map texture.');
im.src = new URL("international-region-mask.png", document.currentScript.src).href;
setFocus('as');
requestAnimationFrame(frame);
})();
