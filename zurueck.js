// Zurück-Taste: Für jede offene Ebene liegt ein Eintrag im Browserverlauf. So geht „Zurück“ immer genau eine Ebene hoch.
// Ganz unten (Stelle 0) liegt ein Boden. Wer dort landet, wird gefragt, ob er die App beenden will.
// Die Nachfrage ist absichtlich kein <dialog>: Android würde ihn mit „Zurück“ nur schließen, und man käme nie hinaus.
const Zurueck=(()=>{
let E=()=>[],warn=()=>null,frei=()=>true,stelle=0,lauf=0,box=null,y=0;const hoehe=[];
const setze=p=>{stelle=p};
const sync=()=>{if(box||lauf)return;const ziel=1+E().length;document.getElementById('zur')?.classList.toggle('on',ziel>1&&!document.querySelector('.player,.intro'));
 while(stelle<ziel){hoehe[stelle]=y;history.pushState({p:stelle+1},'');setze(stelle+1)}
 if(stelle>ziel){lauf=setTimeout(()=>{lauf=0},1500);history.go(ziel-stelle)}};
const frag=(h,t,bleib,weg,f)=>{const last=document.activeElement,o=document.createElement('div');box=o;o.className='zuf';o.setAttribute('role','alertdialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-labelledby','zuh');o.setAttribute('aria-describedby','zut');
 o.innerHTML=`<div class="frage"><h2 id="zuh">${h}</h2><p id="zut">${t}</p><div class="fb"><button class="sec" data-z="weg">${weg}</button><button class="main" data-z="bleib">${bleib}</button></div></div>`;
 o.addEventListener('click',e=>{const a=e.target===o?'bleib':e.target.closest('button')?.dataset.z;if(a==='bleib'){zu();last?.focus?.({preventScroll:true})}if(a==='weg')f(o)});
 o.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();zu()}if(e.key==='Tab'){e.preventDefault();const b=[...o.querySelectorAll('button')];b[(b.indexOf(document.activeElement)+1)%b.length]?.focus()}});
 document.body.append(o);o.querySelector('.main').focus({preventScroll:true})};
const zu=()=>{const o=box;box=null;o?.remove();sync()};
// Eine Web-App darf sich nicht immer selbst schließen. Klappt es nicht, hilft die Zurück-Taste, denn unter dem Boden liegt nichts mehr.
const ende=o=>{history.back();window.close();setTimeout(()=>{if(box!==o||document.visibilityState!=='visible')return;o.querySelector('p').textContent='Drück jetzt noch einmal auf Zurück oder wisch die App weg, dann ist sie zu.';o.querySelector('[data-z=weg]').remove()},500)};
const hoch=n=>{const min=Math.max(0,n-1);for(let i=0;i<8;i++){const L=E();if(L.length<=min)break;L.pop()()}scrollTo(0,hoehe[1+E().length]||0);y=scrollY;sync()};
const pop=e=>{if(location.hash.startsWith('#einladung-'))return location.reload();
 const eigen=lauf;clearTimeout(lauf);lauf=0;setze(e.state?.p??0);if(eigen)return sync();if(box)return zu();
 const d=document.querySelector('dialog[open]');if(d){d.close();return sync()}
 const L=E(),n=stelle;if(n>=1+L.length||L.length&&!frei())return sync();
 if(!L.length)return frag('App beenden?','Möchtest du „Pfote drauf!“ wirklich schließen?','Hier bleiben','Beenden',ende);
 const w=warn();if(w)return frag(w[0],w[1],w[2],w[3],()=>{const o=box;box=null;o.remove();hoch(n)});
 hoch(n)};
const start=o=>{E=o.ebenen;warn=o.warn;frei=o.frei;if('scrollRestoration'in history)history.scrollRestoration='manual';
 if(history.state?.p==null)history.replaceState({p:0},'');else setze(history.state.p);
 addEventListener('popstate',pop);addEventListener('pageshow',e=>{if(e.persisted&&box)zu()});
 document.addEventListener('click',()=>{y=scrollY},true);
 const m=new MutationObserver(sync);m.observe(document.body,{childList:true});m.observe(document.getElementById('app'),{childList:true});
 document.getElementById('zur').onclick=()=>{if(!box&&stelle>0)history.back()};sync()};
return{start,offen:()=>!!box}})();
