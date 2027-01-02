// Krafttraining: zusätzliche Übungen mit Hantel (h…), Band (b…) und die Pläne. Gleiche Gelenkpunkte wie in training.js
const Kraft=(()=>{
const steh={s:[50,33],p:[50,59],f1:[47,92],f2:[52,92]},tief={s:[53,52],p:[33,72],f1:[44,92],f2:[50,92]},vor={s:[64,47],p:[41,59],f1:[43,92],f2:[49,92]},
 lieg={s:[26,88],p:[52,88],k1:[64,74],k2:[64,74],f1:[71,91],f2:[72,91],h:[14,87]},hoch={s:[27,87],p:[50,72],k1:[66,72],k2:[66,72],f1:[71,91],f2:[72,91],h:[15,88]},
 lu1={s:[48,33],p:[48,59],f1:[60,92],f2:[36,92]},lu2={s:[47,46],p:[47,72],f1:[64,92],k1:[64,74],f2:[23,91],k2:[38,90]},
 cr1={s:[32,88],p:[58,88],k1:[69,74],k2:[69,74],f1:[78,91],f2:[79,91],h:[20,87]},cr2={...cr1,s:[37,76],h:[28,69]},vorn={s:[50,33],p:[50,59],f1:[43,92],f2:[57,92]};
// beide Arme gleich, der hintere leicht versetzt
const A=(p,e,a,d=1.5)=>({...p,e1:e,a1:a,e2:[e[0]+d,e[1]],a2:[a[0]+d,a[1]]}),V=(p,e,a)=>({...p,e1:e,a1:a,e2:[100-e[0],e[1]],a2:[100-a[0],a[1]]});
const neig=x=>({s:[50+x,34],p:[50,59],f1:[42,92],f2:[58,92],e1:[35+x*.9,46],a1:[33+x*.8,58+x*.25],e2:[65+x*.9,46],a2:[67+x*.8,58-x*.25],flip:1});
const E={
pike:{n:'Schulter-Liegestütze',t:'Po hoch wie ein umgedrehtes V. Arme beugen und den Kopf Richtung Boden senken.',w:1.6,f:[A({s:[60,70],p:[43,50],k1:[36,71],k2:[37,71],f1:[28,91],f2:[30,91],h:[64,82]},[68,80],[75,91]),A({s:[64,79],p:[45,54],k1:[37,73],k2:[38,73],f1:[28,91],f2:[30,91],h:[69,89]},[76,79],[75,91])]},
hgoblet:{n:'Kniebeugen mit Hantel',t:'Eine Hantel senkrecht vor der Brust halten. Po nach hinten, Fersen am Boden.',hantel:'eine',w:1.7,f:[A(steh,[57,48],[61,40]),A(tief,[59,67],[62,59])]},
hrudern:{n:'Rudern mit Hanteln',t:'Oberkörper vorbeugen, Rücken gerade. Ellbogen eng am Körper nach hinten ziehen.',hantel:'zwei',w:1.5,f:[A(vor,[64,60],[65,72]),A(vor,[52,48],[56,59])]},
hbrust:{n:'Brustdrücken am Boden',t:'Auf dem Rücken liegen, Hanteln von der Brust nach oben drücken. Oberarme setzen sanft auf.',hantel:'zwei',w:1.5,f:[A(lieg,[34,89],[35,76]),A(lieg,[29,75],[30,62])]},
hkreuz:{n:'Kreuzheben mit Hanteln',t:'Hüfte nach hinten schieben, Rücken bleibt gerade, Hanteln dicht an den Beinen. Dann aufrichten.',hantel:'zwei',w:1.8,f:[A(steh,[53,47],[56,59]),A({s:[63,46],p:[39,57],f1:[46,92],f2:[50,92]},[62,59],[61,71])]},
hdruck:{fr:1,ef:1,n:'Schulterdrücken mit Hanteln',t:'Hanteln neben den Schultern, dann nach oben drücken. Bauch fest, kein Hohlkreuz.',hantel:'zwei',w:1.5,f:[V(vorn,[31,43],[30,30]),V(vorn,[32,20],[32,7])]},
hcurl:{n:'Arme beugen mit Hanteln',t:'Ellbogen bleiben am Körper. Hanteln langsam zur Schulter heben und wieder senken.',hantel:'zwei',w:1.5,f:[A(steh,[50,48],[53,60]),A(steh,[51,48],[62,40])]},
htrizeps:{n:'Arme nach hinten strecken',t:'Vorbeugen, Oberarme am Körper lassen und nur die Unterarme nach hinten strecken.',hantel:'zwei',w:1.5,f:[A(vor,[53,50],[57,61]),A(vor,[53,49],[41,45])]},
hausfall:{n:'Ausfallschritte mit Hanteln',t:'Hanteln seitlich hängen lassen. Das hintere Knie sinkt Richtung Boden.',hantel:'zwei',w:1.6,f:[A(lu1,[47,46],[47,58]),A(lu2,[46,59],[46,71])]},
hbruecke:{n:'Beckenheben mit Hantel',t:'Hantel auf die Hüfte legen und festhalten. Po anspannen und langsam anheben.',hantel:'quer',w:1.6,f:[A(lieg,[38,82],[49,79]),A(hoch,[37,72],[47,64])]},
hcrunch:{n:'Bauchpressen mit Hantel',t:'Hantel auf der Brust halten. Nur die Schultern anheben, der Nacken bleibt locker.',hantel:'eine',w:1.5,f:[A(cr1,[46,86],[40,78]),A(cr2,[52,79],[47,70])]},
hseitb:{fr:1,ef:1,n:'Seitbeugen mit Hanteln',t:'Langsam zur Seite neigen und wieder aufrichten, nicht nach vorn kippen.',hantel:'zwei',w:1.8,f:[neig(-6),neig(6)]},
bkniebeuge:{n:'Kniebeugen mit Band',t:'Mit beiden Füßen auf das Band stellen, die Enden an den Schultern halten.',band:'fuss',w:1.7,f:[A(steh,[57,48],[56,37]),A(tief,[62,62],[63,51])]},
brudern:{n:'Rudern im Sitzen mit Band',t:'Band um die Füße legen. Aufrecht sitzen und die Ellbogen nach hinten ziehen.',band:'fuss',w:1.5,f:[A({s:[38,62],p:[38,88],k1:[56,84],k2:[56,85],f1:[73,90],f2:[74,90]},[50,68],[62,71]),A({s:[36,62],p:[38,88],k1:[56,84],k2:[56,85],f1:[73,90],f2:[74,90]},[31,74],[43,75])]},
bbrust:{n:'Brustdrücken mit Band',t:'Band hinter dem Rücken entlangführen und die Hände nach vorn drücken.',band:'ruecken',w:1.5,f:[A({s:[50,34],p:[48,60],f1:[38,92],f2:[58,92]},[46,48],[58,43]),A({s:[50,34],p:[48,60],f1:[38,92],f2:[58,92]},[62,38],[74,37])]},
bkreuz:{n:'Kreuzheben mit Band',t:'Auf das Band stellen. Hüfte nach hinten schieben, Rücken gerade, dann aufrichten.',band:'fuss',w:1.8,f:[A(steh,[53,47],[56,59]),A({s:[63,46],p:[39,57],f1:[46,92],f2:[50,92]},[62,59],[61,71])]},
bdruck:{fr:1,ef:1,n:'Schulterdrücken mit Band',t:'Auf das Band stellen, Hände neben die Schultern und nach oben drücken.',band:'fuss',w:1.5,f:[V(vorn,[31,43],[30,30]),V(vorn,[32,20],[32,7])]},
bzieh:{fr:1,ef:1,n:'Band auseinanderziehen',t:'Arme nach vorn strecken, dann das Band vor der Brust auseinanderziehen. Schultern tief.',band:'haende',w:1.5,f:[V(vorn,[39,44],[44,39]),V(vorn,[30,37],[17,37])]},
bcurl:{n:'Arme beugen mit Band',t:'Auf das Band stellen. Ellbogen am Körper lassen und die Hände zur Schulter ziehen.',band:'fuss',w:1.5,f:[A(steh,[50,48],[53,60]),A(steh,[51,48],[62,40])]},
btrizeps:{n:'Arme nach hinten strecken mit Band',t:'Auf das Band stellen und vorbeugen. Oberarme am Körper, Unterarme nach hinten strecken.',band:'fuss',w:1.5,f:[A(vor,[53,50],[57,61]),A(vor,[53,49],[41,45])]},
bausfall:{n:'Ausfallschritte mit Band',t:'Der vordere Fuß steht auf dem Band, die Enden an den Schultern halten.',band:'fuss',vorn:1,w:1.6,f:[A(lu1,[55,47],[54,37]),A(lu2,[54,60],[53,50])]},
bbruecke:{n:'Beckenheben mit Band',t:'Band über die Hüfte legen und mit den Händen am Boden halten. Po langsam anheben.',band:'huefte',w:1.6,f:[A(lieg,[38,91],[49,91]),A(hoch,[38,91],[49,91])]},
bseitb:{fr:1,ef:1,n:'Seitbeugen mit Band',t:'Auf das Band stellen und langsam zur Seite neigen, nicht nach vorn kippen.',band:'fuss',w:1.8,f:[neig(-6),neig(6)]}};
// Art, das spürst du, leichter, Atmung, Muskeln (Buchstaben wie in figuren.js)
const M={pike:['Schultern und Oberarme','Die Knie am Boden lassen.','st'],hgoblet:['Oberschenkel und Po','Weniger tief gehen oder ohne Hantel.','ob'],hrudern:['Rücken und Oberarme','Eine Hand auf einen Stuhl stützen und einzeln rudern.','rz'],hbrust:['Brust und Oberarme','Leichtere Hanteln nehmen.','dt'],hkreuz:['Beinrückseite, Po und unterer Rücken','Nur bis zu den Knien absenken.','ibu'],hdruck:['Schultern und Oberarme','Im Sitzen mit angelehntem Rücken.','st'],hcurl:['Vorderseite der Oberarme','Arme abwechselnd beugen.','z'],htrizeps:['Rückseite der Oberarme','Eine Hand abstützen und einzeln strecken.','t'],hausfall:['Oberschenkel und Po','Ohne Hanteln und mit einer Hand am Stuhl.','ob'],hbruecke:['Po und Beinrückseite','Ohne Hantel.','bi'],hcrunch:['Bauch','Ohne Hantel.','c'],hseitb:['seitlicher Bauch','Nur eine leichte Hantel nehmen.','g'],
bkniebeuge:['Oberschenkel und Po','Weniger tief gehen.','ob'],brudern:['Rücken und Oberarme','Die Knie etwas beugen.','rz'],bbrust:['Brust und Oberarme','Das Band lockerer fassen.','dt'],bkreuz:['Beinrückseite, Po und unterer Rücken','Nur bis zu den Knien absenken.','ibu'],bdruck:['Schultern und Oberarme','Nur mit einem Fuß auf dem Band stehen.','st'],bzieh:['hintere Schultern und oberer Rücken','Die Hände weiter auseinander fassen.','s'],bcurl:['Vorderseite der Oberarme','Nur mit einem Fuß auf dem Band stehen.','z'],btrizeps:['Rückseite der Oberarme','Das Band lockerer fassen.','t'],bausfall:['Oberschenkel und Po','Ohne Band und mit einer Hand am Stuhl.','ob'],bbruecke:['Po und Beinrückseite','Ohne Band.','bi'],bseitb:['seitlicher Bauch','Das Band lockerer fassen.','g']};
Training.dazu(E,Object.fromEntries(Object.entries(M).map(([k,m])=>[k,['w',m[0],m[1],'Bei der Anstrengung ausatmen, beim Zurückgehen einatmen.']])));
for(const k in M)Figuren.MUS[k]=M[k][2];
const GERAET={ohne:'Ohne Geräte',hantel:'Hanteln',band:'Band'};
const BEREICH={ganz:'Ganzer Körper',oben:'Oberkörper',beine:'Beine und Po',mitte:'Bauch und Rücken'};
const PLAN={ohne:{ganz:['kniebeuge','liege','bruecke','schwimmer','plank'],oben:['liege','dips','pike','schwimmer','plank'],beine:['kniebeuge','ausfall','brueckebein','waden','wand'],mitte:['crunch','seitstuetz','beine','schwimmer','diagonal']},
hantel:{ganz:['hgoblet','hrudern','hbrust','hkreuz','hdruck'],oben:['hbrust','hrudern','hdruck','hcurl','htrizeps'],beine:['hgoblet','hausfall','hkreuz','hbruecke','waden'],mitte:['hcrunch','hseitb','hkreuz','hrudern','plank']},
band:{ganz:['bkniebeuge','brudern','bbrust','bkreuz','bdruck'],oben:['bbrust','brudern','bzieh','bcurl','btrizeps'],beine:['bkniebeuge','bausfall','bkreuz','bbruecke','waden'],mitte:['crunch','bseitb','bkreuz','brudern','plank']}};
// Stufen wie beim Kurztraining: Sätze, Wiederholungen, Sekunden beim Halten, Pause
const STUFE=[{s:2,w:10,h:20,p:60},{s:3,w:10,h:30,p:60},{s:3,w:12,h:40,p:45}];
const SEITE=['ausfall','hausfall','bausfall','brueckebein','diagonal','schwimmer','hseitb','bseitb'];
const soll=(k,l)=>Training.E[k].hold?STUFE[l].h:STUFE[l].w,halt=k=>!!Training.E[k].hold;
const dosis=(k,l)=>halt(k)?soll(k,l)+' Sekunden halten':soll(k,l)+(SEITE.includes(k)?' Wiederholungen pro Seite':' Wiederholungen');
const min=(L,l)=>{const v=STUFE[l];return Math.round((L.reduce((a,k)=>a+v.s*(halt(k)?v.h:v.w*(SEITE.includes(k)?6.5:4)),0)+(L.length*v.s-1)*v.p)/60)};
return{GERAET,BEREICH,PLAN,STUFE,halt,soll,dosis,min,art:k=>Training.E[k].hantel?'kg':Training.E[k].band?'band':''}})();
