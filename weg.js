// Karte „Wer ist gerade wo?“: ein Punkt je Quest, Waschbären stehen auf ihrer aktuellen Quest
const Weg=(()=>{
const B=358,H=450,NS='http://www.w3.org/2000/svg';
const SEG=['M36 408 H278 Q322 408 322 371 Q322 334 278 334 H150','M150 334 H104 Q56 334 56 294 Q56 252 104 252 H176','M176 252 H226 Q262 252 262 214 V184 Q262 168 226 166 H128 Q82 162 96 140','M96 140 Q112 122 170 124 H262 Q288 124 288 104'];
const linien=SEG.map(d=>{const e=document.createElementNS(NS,'path');e.setAttribute('d',d);return e});
const ort=q=>{const c=Spiel.CH,i=q>=c[3].a?3:q>=c[2].a?2:q>=c[1].a?1:0,e=linien[i],p=e.getPointAtLength(e.getTotalLength()*Math.min(1,(q-c[i].a)/c[i].c));return[p.x,p.y]};
let bild='';
const boden=()=>bild||=`<svg viewBox="0 0 ${B} ${H}" aria-hidden="true"><defs><linearGradient id="wg1" x2="0" y2="1"><stop stop-color="#2b2c63"/><stop offset="1" stop-color="#5a4a97"/></linearGradient><linearGradient id="wg2" x2="0" y2="1"><stop stop-color="#8a5640"/><stop offset="1" stop-color="#57323a"/></linearGradient></defs>
<rect width="358" height="450" fill="url(#wg1)"/><circle cx="44" cy="36" r="17" fill="#ffefb8"/><g fill="#fff">${[[92,24],[130,52],[172,20],[206,46],[74,70],[24,82],[150,82]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.500"/>`).join('')}</g>
<path d="M0 104Q90 90 180 100T358 96V186H0z" fill="#3f7d58"/><path d="M0 130Q120 116 358 128V188H0z" fill="#4e9563"/>
<path d="M222 46L288 6L354 46z" fill="#a34a5a"/><path d="M232 44h112v62h-112z" fill="#8273b8"/><g fill="#ffd978"><rect x="242" y="56" width="22" height="20" rx="2"/><rect x="313" y="56" width="22" height="20" rx="2"/></g><rect x="273" y="58" width="30" height="48" rx="3" fill="#fff"/><rect x="277" y="62" width="22" height="44" rx="2" fill="#c63a4c"/><circle cx="294" cy="86" r="2" fill="#ffd978"/>
<g fill="#9285c9">${[8,30,52,74].map(x=>`<path d="M${x} 128v-20l5-5 5 5v20z"/>`).join('')}</g><path d="M4 116H92" stroke="#9285c9" stroke-width="4"/>
<path d="M0 184H358V450H0z" fill="url(#wg2)"/><path d="M0 184${'l6 8 l6 -8'.repeat(30)}V170H0z" fill="#4e9563"/><g fill="#9a6a4a" opacity=".55">${[[20,300,7],[336,300,8],[200,292,6],[130,372,7],[230,372,5],[330,440,8],[20,358,5],[150,212,6],[40,212,5],[318,232,6]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r*1.4}" ry="${r}"/>`).join('')}</g>
<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${SEG[0]} ${SEG[1]} M176 252H226Q262 252 262 214V184" stroke="#3a2029" stroke-width="46"/></g><ellipse cx="112" cy="262" rx="82" ry="40" fill="#3a2029"/><ellipse cx="112" cy="268" rx="62" ry="26" fill="#ffcf7a" opacity=".13"/>
<path d="M262 178V184Q262 168 226 166H128Q82 162 96 140Q112 122 170 124H262Q288 124 288 104" fill="none" stroke="#d9b98a" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="262" cy="180" rx="25" ry="9" fill="#3a2029"/>
<g fill="#fff3cf" opacity=".6">${Array.from({length:65},(_,q)=>{const[x,y]=ort(q);return`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.100"/>`}).join('')}</g>
<g font-family="Baloo 2" font-weight="700" font-size="14" fill="#fff3cf"><text x="20" y="444">Tunnel</text><text x="16" y="222">Maulwurfbau</text><text x="14" y="178">Vorgarten</text><text x="172" y="96">Haustür</text></g>
<g transform="translate(150 262) scale(.34)"><ellipse rx="46" ry="52" fill="#6d5fa6"/><ellipse cy="14" rx="30" ry="32" fill="#a698d0"/><g fill="#fff"><circle cx="-15" cy="-22" r="13"/><circle cx="15" cy="-22" r="13"/></g><g fill="#2a2140"><circle cx="-14" cy="-21" r="6"/><circle cx="14" cy="-21" r="6"/></g><circle cy="-8" r="8" fill="#ff9fa5"/></g></svg>`;
// Wer dicht beieinander steht, rückt nebeneinander; Namen abwechselnd unten und oben
const platz=L=>{let G=L.map(x=>{const[X,Y]=ort(x.q);return{m:[{...x,X,Y}],x:X,y:Y}});const breit=g=>Math.min(46,290/Math.max(1,g.m.length-1));
 const fertig=g=>{const n=g.m.length,s=breit(g),w=(n-1)*s;g.x=g.m.reduce((a,p)=>a+p.X,0)/n;g.y=g.m.reduce((a,p)=>a+p.Y,0)/n;g.l=Math.max(34,Math.min(B-34-w,g.x-w/2));g.r=g.l+w;return g};G.forEach(fertig);
 for(let neu=true;neu;){neu=false;for(let i=0;i<G.length&&!neu;i++)for(let k=i+1;k<G.length&&!neu;k++)if(Math.abs(G[i].y-G[k].y)<46&&G[i].l-G[k].r<44&&G[k].l-G[i].r<44){G[i].m.push(...G[k].m);G.splice(k,1);fertig(G[i]);neu=true}}
 const o={};for(const g of G){const s=breit(g),links=g.y>300&&g.y<371||g.y>145&&g.y<200;g.m.sort((a,b)=>links?b.q-a.q:a.q-b.q);g.m.forEach((p,i)=>o[p.id]={dx:g.l+i*s-p.X,dy:g.y-p.Y,oben:i%2===1})}return o};
const stand=u=>Math.min(65,Math.floor(Spiel.journey(u).pts1/3));
let pos=null,off={},lauf=0,key='';
const laden=k=>{if(k===key&&pos)return;key=k;off={};try{pos=JSON.parse(localStorage.getItem(k))||{}}catch(e){pos={}}};
const karte=(L,ich)=>`<div class="weg">${boden()}${L.map(x=>`<button class="wf ${x.id===ich?'ich':''}" data-ort="${x.id}" aria-label="${x.name}: ${x.text}. Waschbär ansehen">${WB.pic(x.look)}<span>${x.name}</span></button>`).join('')}</div>`;
const los=(L,k)=>{const box=document.querySelector('.weg');cancelAnimationFrame(lauf);if(!box)return;laden(k);const ziel=platz(L),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,von={};
 L.forEach(x=>{pos[x.id]??=x.q;off[x.id]??={...ziel[x.id]};von[x.id]={q:pos[x.id],...off[x.id]}});
 const el=Object.fromEntries([...box.querySelectorAll('.wf')].map(e=>[e.dataset.ort,e])),t0=performance.now()+450;
 L.forEach(x=>el[x.id]?.classList.toggle('oben',ziel[x.id].oben));
 const bild=now=>{let mehr=false;for(const x of L){const v=von[x.id],z=ziel[x.id],w=Math.abs(x.q-v.q),d=w?Math.min(2600,500+w*110):350,u=calm?1:Math.max(0,Math.min(1,(now-t0)/d)),e=u*u*(3-2*u);if(u<1)mehr=true;
   const q=v.q+(x.q-v.q)*e,dx=v.dx+(z.dx-v.dx)*e,dy=v.dy+(z.dy-v.dy)*e,[X,Y]=ort(q),hop=w&&u>0&&u<1?Math.abs(Math.sin(u*Math.PI*Math.max(2,Math.round(d/230))))*7:0;pos[x.id]=q;off[x.id]={dx,dy};
   const n=el[x.id];if(n){n.style.left=(X+dx)/B*100+'%';n.style.top=(Y+dy-hop)/H*100+'%';n.style.zIndex=Math.round(Y+dy)}}
  if(mehr)lauf=requestAnimationFrame(bild);else try{localStorage.setItem(key,JSON.stringify(Object.fromEntries(L.map(x=>[x.id,x.q]))))}catch(e){}};
 bild(performance.now())};
return{karte,los,stand}})();
