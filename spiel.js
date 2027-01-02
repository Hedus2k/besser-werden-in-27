// Level 1: Quests, Fortschritt und Szene
const Spiel=(()=>{
const NEED=195,CH=[{n:'Der Tunnel',a:0,c:17},{n:'Der Maulwurf',a:17,c:11},{n:'Der Vorgarten',a:28,c:17},{n:'Die Haustür',a:45,c:20}];
// Bewegung je Quest: d graben, w werfen, t winken, r trinken, c tragen, s schieben, h lauschen, u umarmen, m staunen
const ART='ddtscmmsmddsdtchdtccwwrmtsuudmthtmmstsmdcucshchustmmtthscttuststm',DAUER={d:.95,w:.95,t:.95,r:1.7,c:1.5,s:1.4,h:1.6,u:1.5,m:1.3},LAUT={d:'dig',w:'platsch',s:'dig',m:'trill',c:'trill'};
// Titel|Erfolg|Gegenstand|Wirkung (weg, freund, fund, bau)|Vorfreude auf danach
const Q=`Ein Loch in die Erde buddeln|Er passt genau hinein, sogar mit dem Popo.|erde|weg
Die große Wurzel durchnagen|Knack! Der Weg ist frei.|wurzel|weg
Den Regenwurm begrüßen|Das ist Wurm Willi. Er winkt ab jetzt jeden Tag.|wurm|freund
Den dicken Stein wegrollen|Dahinter lag ein alter Keks. Nur ein bisschen sandig.|stein|weg
Die Decke abstützen|Der erste Tunnelabschnitt ist sicher und gemütlich.|balken|bau
Eine Laterne aufhängen|Es wird warm und hell. Willi tanzt im Licht.|laterne|bau
Einen geheimnisvollen Zettel finden|„Du schaffst das!“ steht darauf. Daneben ein kleiner Pfotenabdruck. Von wem der wohl ist?|brief|fund
Den Lehmbatzen wegschieben|Jetzt hat er Lehm an der Nase und findet das sehr schick.|erde|weg
Die Ameisen über den Gang lassen|217 Ameisen sagen Danke. Eine ist umgekehrt und hat gewinkt.|ameise|freund
Den verlorenen Handschuh ausbuddeln|Ein perfekter Schlafsack. Nur die Ohren schauen heraus.|handschuh|fund
Die Schatztruhe freilegen|Darin liegen drei Murmeln und ein sehr alter Bonbon.|truhe|weg
Den Käfer aus der Klemme befreien|Käfer Karl schenkt ihm ein glänzendes Blatt.|kaefer|freund
Um das Wasserrohr herum graben|Gluck, gluck, sagt das Rohr. Gluck, sagt der Waschbär.|rohr|weg
Ein Bild vom Traumhaus malen|Mit Kamin, Kissen und einem sehr großen Kühlschrank.|bild|fund
Einen Wegweiser aufstellen|„Zum neuen Zuhause“ steht drauf. Das Z ist verkehrt herum.|schild|bau
Dem leisen Kratzen lauschen|Kratz, kratz. Da ist jemand hinter der Wand!|ohr|weg
Die letzte Erdwand durchbrechen|12 Meter geschafft! Und da lag sogar ein Bauhelm.|erde|weg
Dem Maulwurf Hallo sagen|„Wer buddelt da in MEINEM Keller?“, brummt er.|klumpen|weg
Den ersten Matschball formen|Schön rund und schön matschig.|klumpen|bau
Den Matscheimer auffüllen|Randvoll. Jetzt wird es ernst.|eimer|bau
Einen Volltreffer landen|Mitten auf die Nase! Der Maulwurf muss kichern.|klumpen|weg
Eine Matschburg bauen|Mit Turm und Fähnchen. Der Maulwurf ist beeindruckt.|burg|bau
Eine Pause mit Tee einlegen|Kämpfen macht durstig. Beide trinken Pfefferminztee.|tasse|fund
Den zweiten Zettel lesen|„Wer sich mit Matsch bewirft, mag sich meistens.“ Wieder mit Pfotenabdruck.|brief|fund
Dem Maulwurf die Brille putzen|„Oh! Du bist ja ein ganz Kleiner“, sagt er leise.|brille|freund
Den Riesenmatschball rollen|Er ist größer als beide zusammen.|klumpen|weg
Gemeinsam lachen|Sie kugeln sich, bis der Bauch wehtut.|herz|freund
Frieden schließen|Der Maulwurf heißt Manfred und ist jetzt ein Freund. Er schenkt dir seine Ersatzbrille.|fahne|bau
Die Nase aus der Erde strecken|Frische Luft, Sterne und ganz viel Gras!|gras|weg
Den Rasensprenger austricksen|Zack, zack, zack und trocken geblieben. Fast.|sprenger|weg
Dem Igel Platz machen|Igel Ida schnauft vorbei und lässt einen Apfel da.|igel|freund
Unter dem Bewegungsmelder durchschleichen|Ganz flach auf dem Bauch. Es bleibt dunkel.|lampe|weg
Dem Gartenzwerg die Pfote geben|Er sagt nichts, aber er lächelt.|zwerg|freund
Die Glühwürmchen zählen|Es sind neun. Oder zehn. Eins blinkt extra für ihn.|gluehwurm|freund
Ein Päckchen ohne Absender öffnen|Darin sind Ohrenwärmer. Und der bekannte Pfotenabdruck.|paket|fund
Durch die Hecke schlüpfen|Jetzt hat er ein Blatt hinter dem Ohr. Steht ihm.|hecke|weg
Den Frosch am Teich begrüßen|Quak heißt Hallo. Und Tschüss. Und Kuchen.|frosch|freund
Den Ball zurückrollen|Der Hofhund wedelt. Moment, welcher Hofhund?|ball|weg
Dem Hofhund in die Augen schauen|Groß, größer, Bruno. Er knurrt ganz vorsichtig.|hund|freund
Einen Knochen für Bruno finden|Unter der Regentonne, wo sonst.|knochen|fund
Mit Bruno teilen|Er leckt dem Waschbären einmal quer übers Gesicht.|napf|freund
Bruno hinter dem Ohr kraulen|Sein Hinterbein klopft vor Glück auf den Boden.|hund|freund
Ein Gänseblümchen pflücken|Er steckt es sich hinters Ohr und fühlt sich gleich viel mutiger.|blume|fund
Über das Gartentor klettern|Einmal hoch, einmal runter, einmal gepurzelt.|tor|weg
Bis zur Haustür schleichen|Da steht sie, riesig und rot. Und ein Blumentopf fällt genau auf den Kopf. Passt!|topf|weg
Die Fußmatte ausschütteln|„Herzlich willkommen“ steht drauf. Wie nett!|matte|weg
An der Tür lauschen|Drinnen schnarcht jemand. Oder etwas.|ohr|weg
Eine Räuberleiter mit Manfred üben|Beim dritten Versuch klappt es.|herz|freund
Den Briefschlitz aufdrücken|Zu schmal für den Popo. Aber es riecht nach Pfannkuchen.|schlitz|weg
Die Spinne nach dem Weg fragen|Spinne Susi zeigt mit allen acht Beinen in dieselbe Richtung.|spinne|freund
Den dritten Zettel lesen|„Schau doch mal unter den Blumenkasten.“ Pfotenabdruck, diesmal mit Herzchen.|brief|fund
Unter dem Blumenkasten nachsehen|Kein Schlüssel, aber eine Schnecke namens Schorsch.|schnecke|freund
Aus einer Haarnadel ein Werkzeug biegen|Es sieht aus wie eine Ente, funktioniert aber.|nadel|bau
Den ersten Riegel lösen|Klick!|schloss|weg
Kurz ganz still sein|Eine Katze schaut aus dem Fenster und zwinkert.|katze|freund
Den zweiten Riegel lösen|Klick, klick!|schloss|weg
Das Bild vom Traumhaus aufstellen|Es sieht fast genauso aus wie das Haus vor ihm.|bild|bau
Den dritten Riegel lösen|Klick, klick, KLACK!|schloss|weg
Die quietschenden Scharniere ölen|Mit Butter vom Pfannkuchen. Den Rest schleckt er von der Pfote.|butter|weg
Bruno als Wache aufstellen|Er schläft sofort ein, aber sehr aufmerksam.|hund|freund
Den Türknauf erreichen|Auf Manfred, auf dem Zwerg, auf den Zehenspitzen.|knauf|weg
Den Türknauf drehen|Er dreht sich. Er dreht sich wirklich!|knauf|weg
Die Tür einen Spalt öffnen|Warme Luft kommt heraus. Es duftet nach Zuhause.|tuer|weg
Alle Freunde herbeiwinken|Willi, Manfred und Bruno wollen unbedingt dabei sein.|pfoten|freund
Über die Schwelle treten|ER IST DRIN! Und der goldene Hausschlüssel hing direkt neben der Tür.|schluessel|fund`.split('\n').map((l,i)=>{const[t,e,p,f]=l.split('|');return{t,e,p,f,m:ART[i]}});
const P={
erde:'<path d="M-46 40q-6-62 40-72 56 2 54 72z" fill="#7a4b3a"/><circle cx="-14" cy="6" r="8" fill="#a87a60"/><circle cx="18" cy="20" r="6" fill="#a87a60"/>',
wurzel:'<path d="M4-70q-14 40 0 60t-10 50M0-20q24 8 34 34M-2-34q-24 6-32 26" stroke="#c99d73" stroke-width="13" stroke-linecap="round" fill="none"/>',
wurm:'<path d="M-26 40q-10-34 10-34t14-34" stroke="#f09aa4" stroke-width="22" stroke-linecap="round" fill="none"/><circle cx="-7" cy="-32" r="4" fill="#2a1a2b"/><circle cx="7" cy="-32" r="4" fill="#2a1a2b"/><path d="M-5-23q5 5 10 0" stroke="#2a1a2b" stroke-width="3" fill="none" stroke-linecap="round"/>',
stein:'<path d="M-44 40q-8-40 20-58 34-14 56 14 16 30 4 44z" fill="#a39cab"/><path d="M-24-4q14-14 32-10" stroke="#c9c3d0" stroke-width="7" stroke-linecap="round" fill="none"/>',
balken:'<path d="M-36 40V-50M36 40V-50" stroke="#b98154" stroke-width="15"/><path d="M-52-54H52" stroke="#d29a6b" stroke-width="17" stroke-linecap="round"/>',
laterne:'<circle r="60" cy="-6" fill="#ffdf9e" opacity=".25"/><path d="M0-60v24" stroke="#6b5a52" stroke-width="5"/><path d="M-20-34h40l6 52h-52z" fill="#ffd66b"/><path d="M-26 18h52v10h-52zM-22-42h44v9h-44z" fill="#6b5a52"/><path d="M0 12q-12-12 0-28 12 16 0 28z" fill="#ff9a4d"/>',
brief:'<rect x="-40" y="-24" width="80" height="54" rx="6" fill="#fff3e2"/><path d="M-38-20 0 10l38-30" stroke="#d99a8a" stroke-width="5" fill="none"/><path d="M0 22c-15-10-9-20 0-12 9-8 15 2 0 12z" fill="#e8708a"/>',
ameise:[-34,0,34].map(x=>`<g transform="translate(${x} 26)" fill="#4a2f33"><circle cx="-9" r="7"/><circle r="6"/><circle cx="10" cy="-2" r="8"/><path d="M-6 5l-4 9M0 6v9M6 5l4 9M14-9l5-8" stroke="#4a2f33" stroke-width="3"/><circle cx="12" cy="-4" r="2" fill="#fff"/></g>`).join(''),
kartoffel:'<ellipse rx="38" ry="28" cy="12" fill="#d9a865" transform="rotate(-12)"/><g fill="#a97b40"><circle cx="-14" cy="4" r="3"/><circle cx="8" cy="18" r="3"/><circle cx="20" cy="0" r="3"/></g>',
tropfen:'<path d="M0-44q36 44 24 66-24 28-48 0Q-36 0 0-44z" fill="#8fd0ee"/><path d="M-12 14q4 12 14 12" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/>',
moos:'<path d="M-52 40q-6-30 20-32 8-24 34-18 26-12 38 12 22 10 12 38z" fill="#6faa5c"/><g fill="#8fc777"><circle cx="-20" cy="18" r="8"/><circle cx="12" cy="8" r="9"/><circle cx="32" cy="24" r="7"/></g>',
handschuh:'<path d="M-24 40V0q-20-2-16-18 14-6 20 6v-26q4-16 14 0 6-16 14 0 10-12 14 4 10-4 8 14l-4 60z" fill="#e8708a"/><path d="M-28 30h54v14h-54z" fill="#fff3e2"/>',
truhe:'<path d="M-48-2q0-34 48-34T48-2z" fill="#b5713d"/><rect x="-48" y="0" width="96" height="42" rx="5" fill="#9a5b2e"/><path d="M-48-2h96" stroke="#ffc83d" stroke-width="8"/><rect x="-9" y="-8" width="18" height="20" rx="4" fill="#ffc83d"/>',
kaefer:'<path d="M-30 30l-12 10M0 34v10M30 30l12 10" stroke="#2a1a2b" stroke-width="5"/><path d="M-40 30Q-38-24 0-24T40 30z" fill="#3f9a7a"/><path d="M0-24v54" stroke="#2a6a55" stroke-width="5"/><circle cx="-38" cy="14" r="17" fill="#2a3a44"/><circle cx="-43" cy="10" r="6" fill="#fff"/><circle cx="-44" cy="11" r="3" fill="#111"/>',
rohr:'<path d="M0-140V120" stroke="#7fa9bd" stroke-width="34"/><path d="M-24-40h48M-24 20h48" stroke="#a9cbd9" stroke-width="17" stroke-linecap="round"/>',
bild:'<rect x="-40" y="-40" width="80" height="76" rx="5" fill="#fff8e6" stroke="#c9905a" stroke-width="8"/><circle r="17" cy="4" fill="#9d8ea6"/><circle cx="-12" cy="-12" r="7" fill="#9d8ea6"/><circle cx="12" cy="-12" r="7" fill="#9d8ea6"/><path d="M-13 3h26" stroke="#5c4c66" stroke-width="9" stroke-linecap="round"/><path d="M-12-22l4 8 8-10 8 10 4-8" stroke="#ffb400" stroke-width="4" fill="none"/>',
schild:'<path d="M0 44V-20" stroke="#9a6a42" stroke-width="12"/><path d="M-46-50h74l22 20-22 20h-74z" fill="#d29a6b"/><path d="M-32-36h44M-32-24h30" stroke="#7a4b2e" stroke-width="5" stroke-linecap="round"/>',
ohr:'<g fill="none" stroke="#ffd98a" stroke-width="7" stroke-linecap="round"><path d="M-10-14q14 14 0 30M8-28q28 28 0 58M26-42q42 42 0 86"/></g>',
klumpen:'<circle r="36" cy="6" fill="#7a4b3a"/><circle cx="-12" cy="-6" r="9" fill="#96634e"/><circle cx="14" cy="16" r="7" fill="#5e382c"/>',
eimer:'<path d="M-34-20h68l-10 62h-48z" fill="#5b9bd0"/><ellipse cy="-20" rx="34" ry="11" fill="#6b4234"/><path d="M-34-20Q0-74 34-20" stroke="#cfd8e2" stroke-width="5" fill="none"/>',
burg:'<path d="M-50 42V-10h14v10h12v-34h12v-10h24v10h12V0h12v-10h14v52z" fill="#8a5a43"/><path d="M-10 42V22q10-14 20 0v20z" fill="#4a2c26"/><path d="M0-44v-28" stroke="#d9b08c" stroke-width="4"/><path d="M2-72l24 9-24 9z" fill="#e8708a"/>',
tasse:'<path d="M-30-8h52v30q-4 18-26 18t-26-18z" fill="#fff3e2"/><path d="M22 0q20 0 16 16t-18 10" stroke="#fff3e2" stroke-width="7" fill="none"/><path d="M-14-20q-8-12 0-22M6-20q-8-12 0-22" stroke="#fff" stroke-width="5" opacity=".7" fill="none" stroke-linecap="round"/><ellipse cx="-4" cy="-8" rx="25" ry="6" fill="#8fbf6a"/>',
blatt:'<path d="M-50 30Q-40-46 50-44 46 44-50 30z" fill="#6fb65c"/><path d="M-50 30Q0 0 40-34" stroke="#4a8a42" stroke-width="5" fill="none"/>',
brille:'<g stroke="#574a78" stroke-width="8" fill="#d9f1ff"><circle cx="-24" cy="4" r="20"/><circle cx="24" cy="4" r="20"/></g>',
herz:'<path d="M0 36C-56 0-36-44 0-16 36-44 56 0 0 36z" fill="#ff8fa3"/><path d="M-24-12q6-10 16-8" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/>',
fahne:'<path d="M-24 44V-56" stroke="#e0b98f" stroke-width="8" stroke-linecap="round"/><path d="M-20-54q34-12 60 0v44q-28-12-60 0z" fill="#fff"/>',
gras:'<path d="M-50 42q4-40-12-60 24 10 28 40-2-50 14-72 6 34 2 72 8-42 32-58-10 34-6 58 10-24 26-30-10 22-6 50z" fill="#6faa5c"/>',
sprenger:'<path d="M-26 40h52l-10-22h-32z" fill="#4a90c8"/><path d="M0 18V-2" stroke="#cfd8e2" stroke-width="9"/><g stroke="#a9dcf5" stroke-width="5" stroke-linecap="round" fill="none"><path d="M-6-6q-30-26-44 6M0-8V-52M6-6q30-26 44 6M-4-8q-18-34-28-32M4-8q18-34 28-32"/></g>',
igel:'<path d="M-44 34q-6-58 42-58 44 4 46 58z" fill="#7a5a48"/><g stroke="#a88a70" stroke-width="5" stroke-linecap="round"><path d="M-20 0l-10-16M0-8l-2-20M20-2l10-18M-6 14l-6-14M14 14l8-14M32 16l12-10"/></g><path d="M-30 36q-34 0-34-10 10-20 32-22z" fill="#ecc9a4"/><circle cx="-62" cy="24" r="5" fill="#2a1a2b"/><circle cx="-42" cy="16" r="4" fill="#2a1a2b"/>',
lampe:'<path d="M0 44V-20" stroke="#4a4560" stroke-width="9"/><path d="M-24-20h48l-10-28h-28z" fill="#4a4560"/><circle cy="-14" r="13" fill="#ffe9a8"/><path d="M-14-6-46 44h92L14-6z" fill="#ffe9a8" opacity=".25"/>',
zwerg:'<path d="M-22 44Q-28 4 0 0q28 4 22 44z" fill="#3f82c4"/><circle cy="-8" r="19" fill="#f6cba4"/><path d="M-22-14Q-2-76 14-66 14-34 22-14z" fill="#d8344f"/><path d="M-19-4q19 42 38 0-19 8-38 0z" fill="#fff"/><circle cx="-7" cy="-11" r="2.500" fill="#222"/><circle cx="7" cy="-11" r="2.500" fill="#222"/><circle cy="-4" r="5" fill="#ee9a80"/>',
karotte:'<path d="M-22-14q22-10 44 0-4 44-22 60-18-16-22-60z" fill="#f28a30"/><path d="M0-16q-22-14-20-36 16 6 20 24 0-22 10-32 8 14-2 34 10-14 22-14-2 18-30 24z" fill="#5fb56b"/>',
gluehwurm:[[-34,-10],[4,-34],[34,2],[-6,18]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="16" fill="#e8ff8a" opacity=".3"/><ellipse rx="8" ry="6" fill="#e8ff8a"/><circle cx="-8" r="4.500" fill="#4a3a44"/></g>`).join(''),
paket:'<rect x="-40" y="-24" width="80" height="64" rx="5" fill="#d9a56c"/><path d="M0-24v64M-40 6h80" stroke="#e8708a" stroke-width="9"/><path d="M0-24q-28-26-30-4 6 8 30 4 24 4 30-4-2-22-30 4z" fill="#e8708a"/>',
hecke:'<path d="M-54 44V-20q0-28 28-26 6-16 28-14 24-4 28 16 26 0 24 26v62z" fill="#4a8a52"/><g fill="#6cab63"><circle cx="-24" cy="-12" r="9"/><circle cx="12" cy="-26" r="9"/><circle cx="28" cy="8" r="10"/><circle cx="-8" cy="18" r="9"/></g>',
frosch:'<path d="M-42 40q-10-52 42-50 52-2 42 50z" fill="#6cbf5a"/><circle cx="-20" cy="-18" r="15" fill="#6cbf5a"/><circle cx="20" cy="-18" r="15" fill="#6cbf5a"/><circle cx="-20" cy="-20" r="9" fill="#fff"/><circle cx="20" cy="-20" r="9" fill="#fff"/><circle cx="-18" cy="-19" r="5" fill="#222"/><circle cx="18" cy="-19" r="5" fill="#222"/><path d="M-20 8q20 16 40 0" stroke="#357a30" stroke-width="5" stroke-linecap="round" fill="none"/>',
karre:'<path d="M-44-22h66L10 20h-42z" fill="#e8475f"/><path d="M8 14l44-28M-22 20v22" stroke="#7a5a48" stroke-width="7" stroke-linecap="round"/><circle cx="-34" cy="32" r="13" fill="#3a3344"/><circle cx="-34" cy="32" r="5" fill="#cfd8e2"/>',
ball:'<circle r="32" cy="10" fill="#fff"/><path d="M-32 10a32 32 0 0 1 20-30q14 26 2 58a32 32 0 0 1-22-28zM32 10A32 32 0 0 0 12-20Q0 10 10 40a32 32 0 0 0 22-30z" fill="#e8475f"/>',
hund:'<path d="M-40 44q-8-50 40-50t40 50z" fill="#c98f5a"/><path d="M-42-46q42-26 84 0 14 50-42 56-56-6-42-56z" fill="#dca56e"/><path d="M-42-50q-26 6-20 44 16 6 24-14zM42-50q26 6 20 44-16 6-24-14z" fill="#8a5a38"/><ellipse cy="-8" rx="22" ry="16" fill="#f6e0c4"/><circle cx="-18" cy="-28" r="7" fill="#2a1a2b"/><circle cx="18" cy="-28" r="7" fill="#2a1a2b"/><circle cx="-20" cy="-31" r="2.500" fill="#fff"/><circle cx="16" cy="-31" r="2.500" fill="#fff"/><ellipse cy="-15" rx="8" ry="6" fill="#2a1a2b"/><path d="M-6 0q6 12 12 0z" fill="#f28a9a"/>',
knochen:'<g transform="rotate(-20)"><path d="M-26 6h52" stroke="#fff6e4" stroke-width="16"/><g fill="#fff6e4"><circle cx="-32" cy="-4" r="12"/><circle cx="-32" cy="16" r="12"/><circle cx="32" cy="-4" r="12"/><circle cx="32" cy="16" r="12"/></g></g>',
napf:'<ellipse cy="8" rx="40" ry="11" fill="#8a5a38"/><path d="M-44 8h88l10 32h-108z" fill="#5b9bd0"/><path d="M-14 22h28" stroke="#fff" stroke-width="8" stroke-linecap="round"/>',
blume:'<path d="M0 44V-6M0 24q18-14 26-4" stroke="#5fb56b" stroke-width="7" fill="none" stroke-linecap="round"/><g transform="translate(0 -18)" fill="#fff">'+[0,45,90,135,180,225,270,315].map(a=>`<ellipse rx="7" ry="13" cy="-16" transform="rotate(${a})"/>`).join('')+'<circle r="10" fill="#ffc83d"/></g>',
tor:'<g stroke="#d9b08c" stroke-width="11" stroke-linecap="round"><path d="M-44 44V-34M-22 44V-44M0 44V-48M22 44V-44M44 44V-34M-50-14H50M-50 22H50"/></g>',
pfoten:[[-30,24],[0,4],[30,-18]].map(([x,y])=>`<g transform="translate(${x} ${y}) rotate(40)" fill="#f0c9a0"><ellipse rx="10" ry="8" cy="6"/><circle cx="-10" cy="-6" r="4"/><circle cx="-3" cy="-10" r="4"/><circle cx="5" cy="-10" r="4"/><circle cx="11" cy="-4" r="4"/></g>`).join(''),
topf:'<path d="M0-18v-26M0-34q-18-2-22-20 20-2 22 20zM0-38q18-6 22-24-20 0-22 24z" stroke="#3f8f4b" stroke-width="5" fill="#5fb56b"/><path d="M-32-12h64l-10 54h-44z" fill="#c9683f"/><rect x="-38" y="-20" width="76" height="16" rx="6" fill="#dd7d52"/>',
matte:'<path d="M-56 26h112l10 18h-132z" fill="#b5713d"/><path d="M-40 35h80" stroke="#ffe3b8" stroke-width="5" stroke-dasharray="9 7"/>',
schlitz:'<rect x="-44" y="-16" width="88" height="34" rx="8" fill="#d9b04a"/><rect x="-32" y="-5" width="64" height="12" rx="5" fill="#4a3022"/>',
spinne:'<path d="M0-140v116" stroke="#e8e0f0" stroke-width="3"/><g stroke="#4a3a5a" stroke-width="5" fill="none" stroke-linecap="round"><path d="M-14-6q-26-18-34 6M-16 4q-28-4-32 20M-12 14q-18 8-16 28M14-6q26-18 34 6M16 4q28-4 32 20M12 14q18 8 16 28"/></g><circle r="23" cy="2" fill="#6a5a86"/><circle cx="-8" r="7" fill="#fff"/><circle cx="8" r="7" fill="#fff"/><circle cx="-7" cy="1" r="4" fill="#222"/><circle cx="7" cy="1" r="4" fill="#222"/><path d="M-5 13q5 4 10 0" stroke="#fff" stroke-width="3" fill="none"/>',
stiefel:'<path d="M-22-46h34v52q34 4 34 36h-68z" fill="#ffc83d"/><path d="M-26 38h76v8h-76zM-24-48h38v11h-38z" fill="#d99c10"/>',
schnecke:'<path d="M-50 40q4-14 24-14h52q22 0 20 14z" fill="#f0c9a0"/><path d="M-36 30q-16-6-12-30M-40 0l-8-12M-46 0l-14-8" stroke="#f0c9a0" stroke-width="12" stroke-linecap="round" fill="none"/><circle cx="10" cy="6" r="28" fill="#c9785a"/><path d="M10 6q0-12 11-9 13 8 3 22-18 12-30-4-8-26 16-32" stroke="#8a4a38" stroke-width="5" fill="none"/><circle cx="-46" cy="4" r="3" fill="#222"/>',
mond:'<circle r="58" fill="#fff6c9" opacity=".2"/><path d="M14-44A44 44 0 1 0 40 26 40 40 0 0 1 14-44z" fill="#ffe9a8"/>',
nadel:'<path d="M-40 26Q-40-26-6-26 30-26 20 0T44 26" stroke="#dfe6ee" stroke-width="8" stroke-linecap="round" fill="none"/>',
schloss:'<path d="M-20-8v-18q0-24 20-24t20 24v18" stroke="#cfd8e2" stroke-width="10" fill="none"/><rect x="-34" y="-10" width="68" height="52" rx="10" fill="#ffc83d"/><circle cy="10" r="8" fill="#7a5210"/><path d="M0 12v16" stroke="#7a5210" stroke-width="7" stroke-linecap="round"/>',
katze:'<path d="M-34 40q-8-60 34-60t34 60z" fill="#4a4560"/><path d="M-34-16l-4-34 24 16M34-16l4-34-24 16" fill="#4a4560"/><circle r="33" cy="-10" fill="#5a5474"/><ellipse cx="-13" cy="-12" rx="8" ry="10" fill="#c8f07a"/><ellipse cx="-13" cy="-12" rx="3" ry="8" fill="#222"/><path d="M6-12q8-8 15 0" stroke="#c8f07a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-5 2h10l-5 6z" fill="#ff9fa5"/>',
klingel:'<rect x="-28" y="-40" width="56" height="80" rx="14" fill="#cfd8e2"/><circle cy="-4" r="17" fill="#fff"/><circle cy="-4" r="9" fill="#e8475f"/>',
butter:'<path d="M-40 6h80v28h-80z" fill="#ffe08a"/><path d="M-40 6l16-18h78l-14 18z" fill="#fff0b8"/><path d="M54-12v28L40 34V6z" fill="#e8c25a"/>',
knauf:'<rect x="-18" y="-46" width="36" height="92" rx="16" fill="#c99a2e"/><circle cy="-8" r="25" fill="#ffd66b"/><path d="M-12-18q8-8 16-6" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/>',
tuer:'<path d="M-40 44V-70h70v114z" fill="#ffe9a8"/><path d="M-40 44V-70l34 12v112z" fill="#b8434f"/><circle cx="-14" cy="-6" r="5" fill="#ffd66b"/>',
schluessel:'<g stroke="#ffc83d" stroke-width="12" fill="none" stroke-linecap="round"><circle cx="-20" cy="0" r="20"/><path d="M0 0h46M32 0v18M46 0v14"/></g>'};
const TREASURE=[['Glitzermurmel','#6fb7e8'],['Goldknopf','#ffc83d'],['Blaue Feder','#5b8fe0'],['Rosa Muschel','#f6a5b8'],['Grünes Glasstück','#6cc08a'],['Alte Münze','#d9a045'],['Roter Kronkorken','#e0475a'],['Mondstein','#d9d6f0'],['Bernstein','#e08f2e'],['Kleeblatt','#5fb56b'],['Perle','#fff3e2'],['Kupferglöckchen','#c9764a'],['Sternenstaub','#c79be8']];
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const monday=s=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()-(d.getDay()+6)%7);return iso(d)};
// days: [[Datum, Punkte, Tagesziele, Wochenziel, Monatsziel], ...] aufsteigend; dieselbe Rechnung wie private.coins in der Datenbank
const journey=days=>{let lvl=1,pr=0,coins=10,total=0;const done=[],stars=[],reach=[],wk={};
 for(const[day,p,c,w,mo]of days||[]){const y=+day.slice(0,4),q=Math.max(1,(y-2027)*4+Math.ceil(+day.slice(5,7)/3));total+=p;let rest=p;
  coins+=5*(w||0)+10*(mo||0);if(c>=3){coins+=3;stars.push(day);const m=monday(day);wk[m]=(wk[m]||0)+1}
  while(rest>0){if(pr>=NEED){if(lvl<q){lvl++;pr=0}else{coins+=rest;break}}const t=Math.min(rest,NEED-pr);for(let i=Math.floor(pr/3)+1;i*3<=pr+t;i++)if(lvl===1)done.push({i:i-1,day});pr+=t;rest-=t;if(pr>=NEED)reach.push({lvl,day})}}
 const boxes=Object.keys(wk).filter(m=>wk[m]>=5).sort();return{lvl,pr,coins,total,done,stars,boxes,reach,pts1:lvl>1?NEED:pr,week:wk}};
const chap=q=>q>=Q.length?4:CH.findIndex(c=>q<c.a+c.c);
const found=j=>['bauhelm','maulbrille','blumentopf','schluessel'].filter((_,i)=>j.pts1>=(CH[i].a+CH[i].c)*3);
// ---------- Ton ----------
let ac=null,on=false;try{on=localStorage.getItem('ton')==='1'}catch(e){}
const tone=(f,t,d,v=.12,type='sine',to=f)=>{if(!on||!ac)return;const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(to,n+d);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.012);g.gain.exponentialRampToValueAtTime(.0008,n+d);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+d+.02)};
const hiss=(t,d,f,v=.16)=>{if(!on||!ac)return;const b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),c=b.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=(Math.random()*2-1)*(1-i/c.length)**2;const s=ac.createBufferSource(),l=ac.createBiquadFilter(),g=ac.createGain();l.type='lowpass';l.frequency.value=f;g.gain.value=v*2;s.buffer=b;s.connect(l).connect(g).connect(ac.destination);s.start(ac.currentTime+t)};
const SND={troete:()=>{tone(392,0,.62,.075,'sawtooth',466);tone(396,0,.62,.05,'square',470);tone(466,.62,.3,.05,'sawtooth',300)},trill:()=>{for(let i=0;i<6;i++)tone(620+i*45,i*.055,.05,.09,'triangle',820+i*45)},kicher:()=>{for(let i=0;i<4;i++)tone(900-i*40,i*.1,.08,.09,'triangle',1250-i*40)},dig:()=>{for(let i=0;i<3;i++)hiss(i*.17,.14,700,.2)},platsch:()=>{hiss(0,.25,1100,.3);tone(240,0,.18,.12,'sine',90)},hatschi:()=>{tone(500,0,.32,.07,'triangle',980);hiss(.5,.28,2600,.34);tone(760,.5,.2,.1,'triangle',260)},hui:()=>tone(420,0,.5,.08,'triangle',1100),fertig:()=>[523,659,784,1047].forEach((f,i)=>tone(f,i*.09,.3,.1,'triangle'))};
const sound=v=>{on=v;try{localStorage.setItem('ton',v?'1':'0')}catch(e){}if(v){ac=Klang.ctx();SND.trill()}};
addEventListener('pointerdown',()=>{if(on){ac=Klang.ctx()}},{passive:true});
const VOL={trill:.6,kicher:.5,dig:.55,platsch:.6};
const play=n=>{if(on&&ac)try{if(!VOL[n]||!Klang.play(n,VOL[n]))SND[n]()}catch(e){}};
// ---------- Szene ----------
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,rnd=(i,n)=>((Math.sin(i*127.1+n*311.7)*43758.5)%1+1)%1,NS='http://www.w3.org/2000/svg';
const box=document.createElement('div');box.className='scene';
box.innerHTML=`<svg viewBox="70 0 500 400" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Dein Waschbär bei seiner aktuellen Aufgabe"><defs><linearGradient id="gs" x2="0" y2="1"><stop stop-color="#23265a"/><stop offset="1" stop-color="#7a66a8"/></linearGradient><linearGradient id="ge" x2="0" y2="1"><stop stop-color="#8a5a43"/><stop offset="1" stop-color="#54333a"/></linearGradient><linearGradient id="gt" x2="0" y2="1"><stop stop-color="#3b2331"/><stop offset="1" stop-color="#5b3a3f"/></linearGradient><radialGradient id="gl"><stop stop-color="#ffdf9e" stop-opacity=".5"/><stop offset="1" stop-color="#ffdf9e" stop-opacity="0"/></radialGradient></defs><g class="bg"></g><g class="gast"></g><g class="kin"></g><g class="prop"></g><g class="foe"></g><g class="hero" tabindex="-1"><g class="hb"></g></g><g class="fx"></g></svg><p class="say" role="status"></p>`;
const $=s=>box.querySelector(s),$$=s=>box.querySelectorAll(s);
const MOLE=`<defs><linearGradient id="gm" x2="0" y2="1"><stop stop-color="#7d6f9e"/><stop offset="1" stop-color="#574a78"/></linearGradient></defs><ellipse cx="-20" cy="82" rx="17" ry="10" fill="#f3a5a5"/><ellipse cx="20" cy="82" rx="17" ry="10" fill="#f3a5a5"/><path d="M0-52c44 0 62 40 60 84C58 70 34 84 0 84S-58 70-60 32C-62-12-44-52 0-52z" fill="url(#gm)"/><ellipse cy="50" rx="34" ry="30" fill="#a596c4"/><ellipse cx="-56" cy="38" rx="20" ry="15" fill="#f3a5a5"/><ellipse cx="56" cy="38" rx="20" ry="15" fill="#f3a5a5"/><path d="M-72 30l-9-5M-75 39h-11M-71 47l-9 6M72 30l9-5M75 39h11M71 47l9 6" stroke="#fff3e2" stroke-width="5" stroke-linecap="round"/><circle cx="-42" cy="12" r="10" fill="#ff9fa5" opacity=".6"/><circle cx="42" cy="12" r="10" fill="#ff9fa5" opacity=".6"/><g fill="#eaf6ff" stroke="#3a2536" stroke-width="4"><circle cx="-23" cy="-12" r="18"/><circle cx="23" cy="-12" r="18"/></g><circle cx="-26" cy="-10" r="8" fill="#2a1a2b"/><circle cx="18" cy="-10" r="8" fill="#2a1a2b"/><circle cx="-29" cy="-13" r="3" fill="#fff"/><circle cx="15" cy="-13" r="3" fill="#fff"/><ellipse cy="10" rx="15" ry="11" fill="#ff8f9b"/><circle cx="-4" cy="6" r="3.500" fill="#fff"/><path d="M-8 26q8 7 16 0" stroke="#3a2536" stroke-width="3.500" stroke-linecap="round" fill="none"/>`;
const stars=Array.from({length:30},(_,i)=>`<circle cx="${rnd(i,7)*640}" cy="${rnd(i,8)*190}" r="${1+rnd(i,9)*1.7}" fill="#fff6d8"/>`).join('');
const tile=f=>`<g class="scroll">${f(0)}<g transform="translate(640 0)">${f(1)}</g></g>`;
const earth=()=>{let h='';for(let i=0;i<44;i++){const x=rnd(i,1)*640,y=70+rnd(i,2)*330;h+=rnd(i,3)>.4?`<ellipse cx="${x}" cy="${y}" rx="${4+rnd(i,4)*13}" ry="${3+rnd(i,5)*8}" fill="${rnd(i,6)>.5?'#a87a60':'#6d4540'}"/>`:`<circle cx="${x}" cy="${y}" r="2.500" fill="#c49a78"/>`}
 for(let i=0;i<4;i++)h+=`<path d="M${70+i*160} 52q8 26-6 42t4 26M${68+i*160} 88q18 8 22 24" stroke="#c99d73" stroke-width="5" stroke-linecap="round" fill="none"/>`;
 for(let i=0;i<40;i++)h+=`<path d="M${i*16} 56q-5-14-9-18 9 4 12 14 1-13 7-20-1 12 0 22z" fill="${i%2?'#5b9a62':'#4a8557'}"/>`;return h};
// Der Tunnel wechselt beim Graben viermal sein Aussehen: lockere Erde, Steine und Knochen, Kristallhöhle, warmes Licht vom Maulwurfbau
const LAGE=q=>q<4?0:q<9?1:q<14?2:3;
const ERDE=[['#8a5a43','#54333a','#3b2331','#5b3a3f'],['#7b6765','#443849','#2b2636','#51475a'],['#55508a','#2a2650','#1b1a3c','#3b3670'],['#a0693f','#6b3a33','#4b2929','#83503a']];
const BROCKEN=[['#8a5a43','#a87a60','#6d4540'],['#9b8b88','#6d6070','#c9bfae'],['#7fe3ea','#c79cff','#6d68a8'],['#c98a55','#8a5236','#ffcf7a']];
const kristall=(x,y,h,f,d=1,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(1 ${d})"><path d="M-${h*.26} 0L-${h*.2} -${h*.7}L0 -${h}L${h*.22} -${h*.66}L${h*.26} 0z" fill="${f}"/><path d="M0 -${h}L-${h*.2} -${h*.7}L-${h*.05} 0H${h*.06}z" fill="#fff" opacity=".35"/></g>`;
const gruppe=(x,y,n,d)=>`<g class="kr">${kristall(x-n*.42,y,n*.8,'#a77be8',d,-16*d)}${kristall(x+n*.42,y,n*.7,'#ff9fcf',d,18*d)}${kristall(x,y,n*1.25,'#6fdbe6',d)}</g>`;
const knochen=(x,y,a,g=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${g})" fill="#e9dfcb"><rect x="-20" y="-5" width="40" height="10" rx="4"/><circle cx="-21" cy="-6" r="7"/><circle cx="-21" cy="6" r="7"/><circle cx="21" cy="-6" r="7"/><circle cx="21" cy="6" r="7"/></g>`;
const schicht=l=>()=>{let h='';if(l===0)return earth();
 for(let i=0;i<(l===1?30:24);i++){const x=rnd(i,l+20)*640,y=78+rnd(i,l+30)*320,w=(l===1?9:5)+rnd(i,l+40)*(l===1?22:11);h+=`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w*.68}" fill="${BROCKEN[l][l===2?2:i%2]}"/>`+(l===1&&w>16?`<path d="M${x-w*.5} ${y-w*.3}q${w*.4}-${w*.3} ${w*.8}-${w*.1}" stroke="#c9bfc4" stroke-width="3" stroke-linecap="round" fill="none"/>`:'')}
 if(l===1)h+=knochen(420,206,-24)+knochen(90,372,14,.9)+knochen(600,300,60,.8)+'<g transform="translate(470 372)" fill="none" stroke="#d9cdb6" stroke-width="6" stroke-linecap="round"><path d="M0 0c-3-8 9-11 12-2 4 13-16 19-23 6-8-17 14-32 29-19 16 15 3 40-17 38"/></g><g transform="translate(250 96)" stroke="#e9dfcb" stroke-width="5" stroke-linecap="round" fill="none"><path d="M-34 0H26M-20-11v22M-8-13v26M4-11v22M16-8v16M26 0l14-10v20z"/></g>';
 if(l===2)h+=[[410,108],[560,190],[470,300],[610,360],[40,372],[190,378]].map(([x,y],i)=>gruppe(x,y,20+i%3*5,1)).join('')+Array.from({length:26},(_,i)=>`<circle class="fk2" cx="${rnd(i,51)*640}" cy="${80+rnd(i,52)*310}" r="2.200" fill="${i%2?'#bff6ff':'#f3d3ff'}"/>`).join('');
 if(l===3){for(let i=0;i<9;i++)h+=`<path d="M${40+i*70} ${90+rnd(i,61)*24}q14 10 30 2M${50+i*70} ${362+rnd(i,62)*24}q12-9 26 0" stroke="#d29a63" stroke-width="4" stroke-linecap="round" fill="none"/>`;h+=[[430,120],[560,340],[600,210]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path d="M-7 0q7 34 7 34t7-34z" fill="#f08a3c"/><path d="M0 0q-9-13-13-14M0 0q0-14 1-18M0 0q9-12 14-12" stroke="#6aa765" stroke-width="4" stroke-linecap="round"/></g>`).join('')}
 for(let i=0;i<40;i++)h+=`<path d="M${i*16} 56q-5-14-9-18 9 4 12 14 1-13 7-20-1 12 0 22z" fill="${i%2?'#5b9a62':'#4a8557'}"/>`;return h};
const hoehle=l=>`<path d="M-20 128H336q34 6 34 52v100q0 52-34 56H-20z" fill="url(#gt${l})"/>`+['<g stroke="#c99d73" stroke-width="5" stroke-linecap="round" fill="none"><path d="M120 128q8 22-4 36M330 128q-10 18 0 30M196 128q4 10-2 18"/></g>',
 '<g fill="#5f5568"><path d="M84 128h54l-12 17-20-5-12 9zM300 128h48l-9 14-17-3-10 10z"/><ellipse cx="350" cy="330" rx="24" ry="13"/><ellipse cx="96" cy="334" rx="30" ry="11"/></g>'+knochen(142,324,-10,.75),
 gruppe(112,128,34,-1)+gruppe(330,128,26,-1)+gruppe(92,334,30,1)+gruppe(348,334,30,1)+'<ellipse cx="230" cy="240" rx="190" ry="120" fill="url(#gk)"/>',
 '<ellipse cx="380" cy="236" rx="130" ry="130" fill="url(#gw)"/><g stroke="#ffd98a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none" class="kr"><path d="M366 168l14 16-8 14 16 18M368 262l16 10-6 14M360 226h16"/></g><path d="M86 132q50 34 104 2t110 0" stroke="#7a4b2e" stroke-width="3" fill="none"/><g fill="#ffd66b" class="kr"><circle cx="116" cy="147" r="7"/><circle cx="150" cy="148" r="7"/><circle cx="222" cy="142" r="7"/><circle cx="262" cy="143" r="7"/></g>'][l]+(l===2?'':'<ellipse cx="260" cy="250" rx="180" ry="110" fill="url(#gl)"/>');
const tunnel=l=>`<defs><linearGradient id="ge${l}" x2="0" y2="1"><stop stop-color="${ERDE[l][0]}"/><stop offset="1" stop-color="${ERDE[l][1]}"/></linearGradient><linearGradient id="gt${l}" x2="0" y2="1"><stop stop-color="${ERDE[l][2]}"/><stop offset="1" stop-color="${ERDE[l][3]}"/></linearGradient><radialGradient id="gk"><stop stop-color="#8fe9ff" stop-opacity=".3"/><stop offset="1" stop-color="#8fe9ff" stop-opacity="0"/></radialGradient><radialGradient id="gw"><stop stop-color="#ffc466" stop-opacity=".85"/><stop offset="1" stop-color="#ffc466" stop-opacity="0"/></radialGradient></defs><rect width="640" height="60" fill="url(#gs)"/><rect y="54" width="1280" height="360" fill="url(#ge${l})"/>${tile(schicht(l))}${hoehle(l)}`;
const lawn=()=>{let h='';for(let i=0;i<13;i++)h+=`<path d="M${i*50+8} 306v-62l11-12 11 12v62z" fill="#8f7fb8"/>`;h+='<path d="M0 262h640v9H0zM0 288h640v9H0z" fill="#7a6aa4"/>';for(let i=0;i<46;i++)h+=`<path d="M${i*14} 324q-5-16-9-20 9 4 12 14 1-13 7-20-1 12 0 24z" fill="${i%2?'#5b9a62':'#4a8557'}"/>`;for(let i=0;i<9;i++)h+=`<circle cx="${rnd(i,3)*640}" cy="${340+rnd(i,4)*50}" r="4" fill="${i%2?'#fff':'#ffd66b'}"/>`;return h};
const HOUSE='<path d="M-10 0V-62L70-116 150-62V0z" fill="#3b2f5e"/><path d="M-26-58 70-122 166-58" stroke="#8b4c5f" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M14-46h34v26H14zM92-46h34v26H92z" fill="#ffd98a"/><path d="M58 0v-36h24V0z" fill="#b8434f"/>';
const BG=[tunnel,
()=>`<rect width="640" height="60" fill="url(#gs)"/><rect y="54" width="1280" height="360" fill="url(#ge)"/>${tile(earth)}<path d="M-20 128H520q40 6 40 52v100q0 52-40 56H-20z" fill="url(#gt)"/><ellipse cx="330" cy="250" rx="230" ry="110" fill="url(#gl)"/>`,
k=>`<rect width="640" height="400" fill="url(#gs)"/>${stars}<circle cx="170" cy="60" r="28" fill="#fff0c2"/><g transform="translate(${400-k*30} 306) scale(${1+k*.7})">${HOUSE}</g><rect y="306" width="640" height="100" fill="#5b9a62"/>${tile(lawn)}`,
()=>`<rect width="640" height="400" fill="#8a7bb0"/>${Array.from({length:8},(_,i)=>`<path d="M0 ${40+i*38}h640" stroke="#7a6ba2" stroke-width="4"/>`).join('')}<rect x="84" y="50" width="96" height="106" rx="6" fill="#ffe2a0" stroke="#fff" stroke-width="9"/><path d="M132 50v106M84 103h96" stroke="#fff" stroke-width="6"/><path d="M340 336V20h190v316z" fill="#fff"/><path d="M354 336V34h162v302z" fill="#b8434f"/><path d="M372 52h126v92H372zM372 164h126v150H372z" fill="#a33543"/><ellipse cx="300" cy="150" rx="210" ry="170" fill="url(#gl)"/><rect y="334" width="640" height="70" fill="#6a5a86"/><path d="M0 338h640" stroke="#8d7cab" stroke-width="7"/>`,
()=>`<rect width="640" height="400" fill="#f2c48d"/><g stroke="#e8b377" stroke-width="16">${Array.from({length:11},(_,i)=>`<path d="M${i*64} 0v300"/>`).join('')}</g><rect y="300" width="640" height="110" fill="#a8683f"/><ellipse cx="320" cy="352" rx="250" ry="34" fill="#d8596b"/><path d="M430 300V150h96v150z" fill="#6fae9c"/><rect x="100" y="60" width="110" height="80" fill="#23265a" stroke="#fff" stroke-width="9"/><circle cx="180" cy="86" r="11" fill="#fff0c2"/><path d="M280 0v46" stroke="#7a4b2e" stroke-width="4"/><path d="M244 84q36-70 72 0z" fill="#ffe9a8"/><ellipse cx="290" cy="190" rx="250" ry="180" fill="url(#gl)"/>`];
let S={p:0,show:0,look:{},env:-1,q:-1,happy:0,act:0,kind:'dig',wob:0,scroll:0,foe:0},parts=[],flying=null,busy=0;
const T=(e,v)=>e&&e.setAttribute('transform',v);
const puff=(x,y,n,c,o={})=>{if(calm)return;for(let i=0;i<n&&parts.length<80;i++){const a=o.up?-Math.PI/2+(Math.random()-.5)*1.4:Math.random()*6.3,v=60+Math.random()*170,e=document.createElementNS(NS,o.h?'path':'circle');if(o.h)e.setAttribute('d','M0 10C-18-4-10-16 0-7 10-16 18-4 0 10z');else e.setAttribute('r',3+Math.random()*6);e.setAttribute('fill',c[i%c.length]);$('.fx').append(e);parts.push({e,x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:o.h?-30:420,l:o.h?1.3:.8})}};
// Kleine Überraschungen: alle paar Sekunden schaut zufällig jemand vorbei
const AUGE='<g fill="#fff4c9"><circle cx="-13" r="10"/><circle cx="13" r="10"/></g><g fill="#2a1a2b"><circle cx="-12" cy="1" r="5"/><circle cx="14" cy="1" r="5"/></g>';
const GAST={
 kaefer:{d:9,h:()=>'<g class="b"><path d="M-18 8l-6 9M-2 10v9M14 8l6 9" stroke="#3a2536" stroke-width="4" stroke-linecap="round"/><path d="M-26 8a25 21 0 0 1 50 0z" fill="#d8344f"/><path d="M-1-12V8" stroke="#3a2536" stroke-width="3"/><circle cx="-13" cy="0" r="4" fill="#3a2536"/><circle cx="11" cy="-1" r="4" fill="#3a2536"/><circle cx="29" cy="1" r="10" fill="#3a2536"/><circle cx="32" cy="-2" r="3" fill="#fff"/><path d="M33-7q4-9 10-9" stroke="#3a2536" stroke-width="3" fill="none" stroke-linecap="round"/></g>',f:(g,u,t)=>T(g,`translate(${40+u*340} ${318-Math.abs(Math.sin(t*11))*3}) scale(${u>.9?(1-u)*10:1})`)},
 tropfen:{d:1.5,h:()=>'<path d="M0-13C8-2 9 3 9 6A9 9 0 0 1-9 6C-9 3-8-2 0-13z" fill="#8fd3ff"/>',a:g=>g.x=[118,150,338,350][Math.random()*4|0],f:(g,u)=>{const v=u<.45?0:((u-.45)/.55)**2;T(g,`translate(${g.x} ${136+v*186}) scale(${Math.min(1,u*2.6)})`)},z:g=>puff(g.x,322,7,['#8fd3ff','#d5f0ff'],{up:1})},
 augen:{d:5.5,h:()=>AUGE,a:g=>g.x=[106,122][Math.random()*2|0],f:(g,u,t)=>{const o=Math.min(1,u*8,(1-u)*8),b=u%.34<.03?.1:1;T(g,`translate(${g.x+Math.sin(t*.9)*4} 214) scale(1 ${b*o})`)}},
 spinne:{d:7,h:()=>'<path class="fa" d="M0-10V-300" stroke="#e8def5" stroke-width="2"/><g stroke="#3a2f52" stroke-width="3.500" stroke-linecap="round" fill="none"><path d="M-10-3q-14-9-18 2M-10 4q-15 0-17 11M10-3q14-9 18 2M10 4q15 0 17 11"/></g><circle r="14" fill="#5a4a86"/><circle cx="-5" cy="-2" r="4.500" fill="#fff"/><circle cx="6" cy="-2" r="4.500" fill="#fff"/><circle cx="-4" cy="-1" r="2.200" fill="#1c1228"/><circle cx="7" cy="-1" r="2.200" fill="#1c1228"/><path d="M-3 6q4 3 7 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>',f:(g,u,t)=>T(g,`translate(${344+Math.sin(t*1.6)*5} ${116+Math.sin(Math.min(1,u*3,(1-u)*3)*Math.PI/2)*84})`)},
 funken:{d:7,h:()=>[0,1,2,3].map(()=>'<g class="g"><circle r="13" fill="#ffe58a" opacity=".28"/><circle r="4.500" fill="#fff6c8"/></g>').join(''),f:(g,u,t)=>[...g.children].forEach((e,i)=>{T(e,`translate(${120+i*72+Math.sin(t*.9+i*2)*24} ${188+Math.cos(t*1.2+i*1.7)*30})`);e.setAttribute('opacity',Math.min(1,u*6,(1-u)*6)*(.55+.45*Math.sin(t*4+i*2)))})},
 schnuppe:{d:1.3,h:()=>'<path d="M0 0L74-34" stroke="#fff6d8" stroke-width="4" stroke-linecap="round" opacity=".7"/><circle r="5" fill="#fff"/>',a:g=>g.x=330+Math.random()*200,f:(g,u)=>{T(g,`translate(${g.x-u*230} ${30+u*106})`);g.setAttribute('opacity',Math.sin(u*Math.PI))}}};
const WER=[['kaefer','tropfen','augen','spinne'],['tropfen','kaefer','spinne','funken'],['schnuppe','kaefer','funken'],['kaefer']],HOLE=[['kaefer','spinne','augen'],['tropfen','kaefer','augen','spinne'],['tropfen','funken','augen','funken'],['kaefer','funken','spinne']];
let gast=null,naechst=0,letzter='';const gastWeg=()=>{gast?.g.remove();gast=null};
const rufe=k=>{gastWeg();const g=document.createElementNS(NS,'g');g.innerHTML=GAST[k].h();$('.gast').append(g);GAST[k].a?.(g);gast={k,g,u:0};letzter=k};
const besuch=(t,dt)=>{if(calm)return;if(gast){const G=GAST[gast.k];gast.u+=dt/G.d;if(gast.u>=1){G.z?.(gast.g);gastWeg();naechst=t+4+Math.random()*7}else G.f(gast.g,gast.u,t);return}
 if(!naechst||naechst>t+12)naechst=t+2+Math.random()*3;if(t<naechst||S.env>3||S.act>0||flying)return;const L=(S.env===0?HOLE[S.k]:WER[S.env]).filter(k=>k!==letzter||S.env===3);rufe(L[Math.random()*L.length|0])};
const say=t=>$('.say').textContent=t;
const HP=[245,238],REL=()=>S.p>=NEED;
const setQ=p=>{const q=Math.floor(p/3),c=chap(q);if(S.env!==c||c===2||c===0){const k=c===2?(q-CH[2].a)/CH[2].c:c===0?LAGE(q):0;if(S.env!==c||S.k!==k){if(c===0&&S.env===0&&!calm&&box.isConnected){const alt=[...$('.bg').children],g=document.createElementNS(NS,'g');g.setAttribute('class','auf');g.innerHTML=BG[0](k);$('.bg').append(g);setTimeout(()=>alt.forEach(e=>e.remove()),1300)}else $('.bg').innerHTML=`<g>${BG[c](k)}</g>`;S.k=k}
 if(S.env!==c){$('.kin').innerHTML=[P.wurm,MOLE,P.hund].slice(0,c).map((g,i)=>{const e=c===4,x=e?[118,500,410][i]:[104,536,120][i],z=[.62,e?.72:.42,e?.95:.55][i],y=e?[318,262,300][i]:[326,i===1?288:0,300][i];return`<g transform="translate(${x} ${y}) scale(${z})"><g class="k">${g}</g></g>`}).join('')}S.env=c;$('.foe').innerHTML=c===1?MOLE:'';gastWeg()}
 if(S.q!==q){S.q=q;$('.prop').innerHTML=q<Q.length?`<g class="pi">${P[Q[q].p]}</g>`:''}};
// Pfoten bzw. Gegenstand vor den Waschbären holen, solange die Bewegung es braucht
const vorn=k=>{const h=$('.hero'),p=$('.prop'),H=$('.hb'),a=H.querySelector('.ar'),l=H.querySelector('.al'),kopf=H.querySelector('.head');if(!kopf)return;(k==='r'||k==='c'||k==='u'?h:$('.kin')).after(p);if(k==='r'||k==='m'||k==='c'){kopf.after(l);l.after(a)}else{kopf.before(l,a)}H.querySelector('.oh').style.display=k==='m'?'':'none'};
const status=()=>{const q=Math.floor(S.p/3);return q>=Q.length?'Er ist drin! Er und seine neuen Freunde feiern im warmen Zuhause.':null};
const set=(p,look)=>{S.p=S.show=Math.min(p,NEED);if(look){S.look=look;$('.hb').innerHTML=WB.draw(look);S.env=-1}S.happy=S.act=S.wob=0;S.tap=null;$('.bl')?.remove();flying=null;busy++;vorn('');setQ(S.p);say(status()||'')};
const wait=ms=>new Promise(r=>setTimeout(r,calm?0:ms));
// spielt den Weg von S.p nach p ab, höchstens in wenigen Sekunden
const gain=async(p,o={})=>{p=Math.min(p,NEED);if(p<=S.p){set(p);return}const my=++busy,n=Math.floor(p/3)-Math.floor(S.p/3),fast=o.fast||n>2;
 while(S.p<p){if(my!==busy)return;const q=Math.floor(S.p/3),c=chap(q),st=S.p%3,step=fast?Math.min(p-S.p,3-st):1;S.p+=step;S.tap=null;$('.bl')?.remove();S.kind=Q[q].m;S.dur=S.act=fast?.6:DAUER[S.kind];S.wob='dsw'.includes(S.kind)?1:.25;play(LAUT[S.kind]||'kicher');if(S.kind==='w')S.foe=1;vorn(S.kind);if(S.kind==='u')puff(HP[0]+95,HP[1]-50,fast?3:7,['#ff8fa3','#ffc2cc'],{h:1,up:1});
  await wait(fast?480:S.dur*950);if(my!==busy)return;
  if(S.p%3===0){vorn('');S.happy=fast?.8:2.2;flying=Q[q].f;S.fly=0;puff(HP[0]+150,HP[1]-10,fast?6:14,Q[q].f==='freund'?['#ff8fa3','#ffc2cc']:['#ffdf9e','#fff6d8','#ffb38a'],{up:1,h:Q[q].f==='freund'});say('Geschafft: '+Q[q].e);play('fertig');await wait(fast?(o.fast||900):2600);if(my!==busy)return;flying=null;const oc=chap(q),nc=chap(q+1);setQ(S.p);S.show=S.p;if(nc!==oc&&!fast)say(nc<4?'Neues Kapitel: '+CH[nc].n:status());else if(S.p>=NEED)say(status())}
  else{vorn('');say(3-S.p%3===1?'Fast geschafft, noch ein Punkt!':'Er legt los! Noch '+(3-S.p%3)+' Punkte.')}}
 return my===busy};
// Antippen: jedes Mal eine andere kleine Reaktion
const TIPP={kichern:[1.6,'Hihi!'],niesen:[1.5,'Hatschi!'],schuetteln:[1.2,'Brrr!'],winken:[1.4,'Huhu!'],drehen:[1,'Juhu!']};let zuletzt='',sagt=0;
const blase=w=>{const z=w.length>10?[w.slice(0,w.indexOf(' ')),w.slice(w.indexOf(' ')+1)]:[w],b=Math.max(...z.map(x=>x.length))*10.5+34,h=z.length*25+18,g=document.createElementNS(NS,'g');$('.bl')?.remove();g.setAttribute('class','bl');T(g,'translate(338 '+(172-h)+')');g.innerHTML=`<path d="M6 ${h-14}L-16 ${h+16} 30 ${h-4}z" fill="#fff"/><rect width="${b}" height="${h}" rx="20" fill="#fff"/>${z.map((x,i)=>`<text x="${b/2}" y="${29+i*25}" text-anchor="middle" font-size="21" font-weight="700" font-family="Baloo 2,sans-serif" fill="#2a2140"></text>`).join('')}`;[...g.querySelectorAll('text')].forEach((e,i)=>e.textContent=z[i]);box.querySelector('svg').append(g);clearTimeout(sagt);sagt=setTimeout(()=>g.remove(),1700)};
const stups=k=>{if(S.act>0||flying||S.tap)return;k||=(L=>L[Math.random()*L.length|0])(Object.keys(TIPP).filter(x=>x!==zuletzt));zuletzt=k;if(calm||k==='kichern'){S.happy=1.6;puff(HP[0],HP[1]-90,7,['#ff8fa3','#ffc2cc'],{h:1,up:1})}if(!calm&&k!=='kichern'){S.tap={k,t:0,d:TIPP[k][0]};if(k==='winken')$('.hb .head').after($('.hb .ar'))}
 play({kichern:'kicher',niesen:'hatschi',schuetteln:'dig',winken:'trill',drehen:'hui'}[k]);const w=TIPP[k][1];blase(w)};
box.addEventListener('click',e=>{if(e.target.closest('.hero'))stups()});
let last=0;const frame=now=>{requestAnimationFrame(frame);if(!box.isConnected)return;const dt=Math.min(.05,(now-last)/1000||.016),t=now/1000;last=now;
 S.show+=(S.p-S.show)*(1-Math.exp(-dt*3));S.act=Math.max(0,S.act-dt);S.happy=Math.max(0,S.happy-dt);S.wob=Math.max(0,S.wob-dt*1.4);S.foe=Math.max(0,S.foe-dt*1.6);
 const D=S.act>0,hop=S.happy>0&&!D?Math.abs(Math.sin(t*9))*13:0,br=calm?0:Math.sin(t*2.4)*.014,s=Math.sin(t*26),H=$('.hb');
 const K=D?S.kind:'',u=D?1-S.act/S.dur:0,e=D?Math.sin(Math.min(1,u*4,(1-u)*4)*Math.PI/2):0,eng=S.env===1?.35:1,dx={s:66*eng,h:52*eng,u:74*eng,m:-14}[K]*e||0,geh=K==='c'?Math.sin(t*11):0;
 T($('.hero'),`translate(${HP[0]+dx+(K==='c'?Math.sin(u*Math.PI*2)*26:0)} ${HP[1]-hop-(K==='m'?Math.sin(Math.min(1,u*3)*Math.PI)*30:0)-Math.abs(geh)*7})`);
 T(H,K==='d'?`rotate(${7+s*2.5})`:K==='s'?`rotate(${(11+Math.sin(t*13)*3)*e} 0 88)`:K==='h'?`rotate(${9*e} 0 88)`:K==='u'?`rotate(${(5+Math.sin(t*6)*4)*e} 0 88)`:K==='c'?`rotate(${geh*4} 0 88)`:K==='r'?`rotate(${-5*e} 0 88)`:`translate(0 ${-88*br}) scale(${1-br} ${1+br})`);
 const ar={d:-62+s*34,w:-70+Math.sin(t*14)*36,t:-70+Math.sin(t*14)*36,s:(-78+Math.sin(t*13)*6)*e,u:(-72+Math.sin(t*6)*8)*e,r:-128*e,c:52*e,m:-104*e,h:-30*e}[K]??br*200;
 T(H.querySelector('.ar'),`rotate(${ar} 26 38)`);T(H.querySelector('.al'),K==='d'?`translate(26 -4) rotate(${-58-s*34} -26 38)`:K==='s'||K==='u'?`translate(${20*e} ${-3*e}) rotate(${-70*e+Math.sin(t*(K==='s'?13:6))*6} -26 38)`:K==='c'?`rotate(${-52*e} -26 38)`:K==='m'?`rotate(${104*e} -26 38)`:`rotate(${-br*200} -26 38)`);
 if(!calm){T(H.querySelector('.tail'),`rotate(${Math.sin(t*(S.happy>0?11:1.9))*(S.happy>0?9:5)} -24 56)`);T(H.querySelector('.head'),`rotate(${K==='h'?15*e:K==='r'?-9*e:K==='u'?10*e:Math.sin(t*1.2)*2.2} 0 30)`);T(H.querySelector('.el'),`rotate(${t%4.3<.3?Math.sin(t*40)*8:0} -50 -56)`);const oz=K==='h'?1+(.28+Math.sin(t*9)*.08)*e:1;T(H.querySelector('.er'),`translate(${50*(1-oz)} ${-56*(1-oz)}) scale(${oz}) rotate(${t%5.7<.3||K==='h'?Math.sin(t*(K==='h'?18:40))*8:0} 50 -56)`)}
 let zz=false;if(S.tap&&!D){const X=S.tap,v=X.t/X.d,hp=HP[1]-hop;X.t+=dt;if(v>=1){S.tap=null;vorn('')}else if(X.k==='niesen'){const a=v<.42?Math.sin(v/.42*Math.PI/2):0,b=v>=.42?Math.max(0,1-(v-.42)/.4):0;zz=v>.14&&v<.8;T(H,`rotate(${-5*a+9*b} 0 88)`);T(H.querySelector('.head'),`rotate(${-13*a+17*b} 0 30)`);if(v>=.42&&!X.los){X.los=1;puff(HP[0]+48,HP[1]-8,16,BROCKEN[S.env===0?S.k:0].concat('#fff'))}}
  else if(X.k==='schuetteln'){const a=Math.sin(Math.min(1,(1-v)*2.5)*Math.PI/2);T(H,`rotate(${Math.sin(t*40)*8*a} 0 60)`);T(H.querySelector('.head'),`rotate(${-Math.sin(t*40)*11*a} 0 30)`);zz=v<.8;if(v<.75&&Math.random()<.6)puff(HP[0]+(Math.random()-.5)*130,HP[1]-20+Math.random()*50,1,BROCKEN[S.env===0?S.k:0],{up:1})}
  else if(X.k==='winken')T(H.querySelector('.ar'),`translate(${40*Math.min(1,v*6,(1-v)*6)} 4) rotate(${(-86+Math.sin(t*15)*26)*Math.min(1,v*6,(1-v)*6)} 26 38)`);
  else if(X.k==='drehen'){const a=v*v*(3-2*v);T($('.hero'),`translate(${HP[0]} ${hp-Math.sin(v*Math.PI)*48})`);T(H,`rotate(${360*a} 0 14)`);zz=true}}
 besuch(t,dt);
 const h=H.querySelector('.happy'),op=H.querySelector('.open');if(h){const zu=zz||S.happy>0&&!D||'hur'.includes(K)&&K&&e>.5;h.style.display=zu?'':'none';op.style.display=zu?'none':'';T(op,K==='m'?`translate(0 ${.8*e}) scale(${1+.14*e})`:!calm&&(t%3.7<.13)?'translate(0 -7) scale(1 .1)':'')}
 if(K==='d'&&Math.random()<.5)puff(HP[0]+80,HP[1]+20,1,BROCKEN[S.env===0?S.k:0],{up:1});
 $$('.scroll').forEach(sc=>T(sc,`translate(${-((S.show*26)%640)} 0)`));
 if(S.q<Q.length&&S.q>=0){const c=S.env,k=Math.max(0,Math.min(1,(S.show-S.q*3)/3)),f=Q[S.q].f,pi=$('.pi');let x=c===1?(f==='bau'||f==='fund'?322:352):430-k*26,y=c===1?290:286,z=c===1?.62:1,r=S.wob>0?Math.sin(t*34)*S.wob*9:0,o=1;if(f==='bau'){z*=.62+.38*k;o=.62+.38*k}if(f==='weg')r+=k*16;if(f==='freund'&&!calm)y-=Math.abs(Math.sin(t*3))*5;
  if(K==='s')x+=30*eng*e+Math.sin(t*13)*3*e;if(K==='u')x-=26*eng*e;
  if(K==='r'){x+=(HP[0]+50-x)*e;y+=(HP[1]+22-Math.sin(u*Math.PI)*10-y)*e;z*=1-.4*e;r=-24*e}
  if(K==='c'){x+=(HP[0]+Math.sin(u*Math.PI*2)*26-x)*e;y+=(HP[1]+60-Math.abs(geh)*7-y)*e;z*=1-(S.env===1?.05:.38)*e;r=geh*5*e}
  if(flying){S.fly=Math.min(1,S.fly+dt*1.5);if(flying==='weg'){x+=S.fly*170;r+=S.fly*200;o=1-S.fly}else if(flying==='fund'){x+=(HP[0]+6-x)*S.fly;y+=(HP[1]-170-y)*S.fly}else if(flying==='freund')y-=Math.abs(Math.sin(t*8))*16;else z*=1+Math.sin(S.fly*Math.PI)*.14}
  T($('.prop'),`translate(${x} ${y}) rotate(${r}) scale(${z})`);$('.prop').setAttribute('opacity',Math.max(0,o))}
 if(S.env===1)T($('.foe'),`translate(${450+Math.sin(t*50)*S.foe*7} ${HP[1]-(S.happy>0?Math.abs(Math.sin(t*7))*8:0)}) rotate(${S.foe*9+(calm?0:Math.sin(t*1.7)*2)} 0 80)`);
 if(!calm)box.querySelectorAll('.k').forEach((e,i)=>T(e,`translate(0 ${-Math.abs(Math.sin(t*(i<2?4:1.7)+i))*(i<2?16:4)})`));
 parts=parts.filter(o=>{o.l-=dt;o.vy+=o.g*dt;o.x+=o.vx*dt*(o.g<0?.3:1);o.y+=o.vy*dt*(o.g<0?.5:1);T(o.e,`translate(${o.x} ${o.y})`);o.e.setAttribute('opacity',Math.max(0,Math.min(1,o.l*2.5)));if(o.l>0)return true;o.e.remove();return false})};
requestAnimationFrame(frame);
const show=(q,p=0)=>{set(q*3+p)};
return{stups,rufe,play,NEED,CH,Q,P,TREASURE,journey,chap,found,set,gain,show,say,box,sound,get on(){return on},stop:()=>{busy++},cur:()=>S.p}})();
