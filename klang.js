// Klänge aus sounds/ (mit ElevenLabs erzeugt). Fehlt eine Datei, springt der eingebaute Ersatz ein.
const Klang=(()=>{const N=['regen','musik','fiepen','licht','haken','trill','kicher','dig','platsch'],raw={},buf={};let c=null;
const load=()=>N.forEach(n=>raw[n]??=fetch('sounds/'+n+'.mp3').then(r=>r.ok?r.arrayBuffer():null).catch(()=>null));
const ctx=()=>{if(!c){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;c=new A();load();N.forEach(n=>buf[n]=raw[n].then(b=>b&&c.decodeAudioData(b)).then(b=>(buf[n].ready=b||false,b)).catch(()=>buf[n].ready=false))}if(c.state!=='running')c.resume().catch(()=>{});return c};
addEventListener('pointerdown',()=>{if(c&&c.state!=='running')c.resume().catch(()=>{})},{passive:true});
const start=(b,v,o)=>{const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=o.rate||1;if(o.loop){s.loop=true;s.loopStart=.06;s.loopEnd=b.duration-.06}g.gain.value=v;s.connect(g).connect(o.to||c.destination);s.start(c.currentTime+(o.at||0));return{s,g}};
// sofort abspielen; false, wenn die Datei (noch) nicht da ist
const play=(n,v=.5,o={})=>{if(!ctx())return false;const b=buf[n]?.ready;if(!b)return false;start(b,v,o);return true};
// abspielen, sobald geladen
const when=async(n,v,o={})=>{if(!ctx())return null;const b=await buf[n];return b&&!o.gone?.()?start(b,v,o):null};
return{load,ctx,play,when}})();
