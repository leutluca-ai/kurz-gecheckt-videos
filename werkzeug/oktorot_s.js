// STIL: rot
BADGE='WISSEN';
const BLAU='#3D8BFF',BL2='#0B2A80';
const kr=(x,y,s,t,o={})=>octo(x,y,s,t,{col:BK,dk:'#1C0305',sk:'#B0141C',...o});
const puls=t=>1+.14*Math.pow(Math.abs(Math.sin(t*5)),6);
function tropfen(x,y,s,f,txt){G(()=>{c.beginPath();c.moveTo(0,-230);c.bezierCurveTo(60,-110,170,0,170,95);c.bezierCurveTo(170,300,-170,300,-170,95);c.bezierCurveTo(-170,0,-60,-110,0,-230);c.fillStyle=f;c.fill();if(txt)anton(txt,0,165,190,WT,'center')},x,y,s)}
function hund(x,y,s){G(()=>{ell(0,0,150,75,BK);rect(-130,20,36,150,BK,12);rect(-80,20,36,150,BK,12);rect(60,20,36,150,BK,12);rect(100,20,36,150,BK,12);poly([[90,-20],[150,-130],[210,-90],[140,40]],BK);ell(195,-115,72,50,BK);ell(255,-98,46,28,BK);poly([[150,-140],[130,-60],[175,-95]],'#1C0305');line([[-140,-20],[-210,-100]],BK,24);circ(205,-125,8,R1)},x,y,s)}
shots([
[(u,t,d,o)=>{const n=u<o+d*.36?0:u<o+d*.62?1:2;n==1?redbg(540,1250,BLAU,BL2):redbg(540,1250);kr(540,1200,1.55,t);if(n==0){for(let i=0;i<3;i++)heart(400+i*140,1040-(i==1?70:0),1.1*puls(t+i*.2),WT);big(u,o,'3 HERZEN',560,290,WT)}if(n==1)big(u,o+d*.36,'BLAUES BLUT',560,250,WT);if(n==2)big(u,o+d*.62,'8 ARME',560,310,WT)},
 (u,t,d,o)=>{hell(540,1100);bubbles(t,12,60,1020,900,1800,WT);kr(540,1220,1.9,t);big(u,o,'DER OKTOPUS',600,300,WT)}],
[(u,t,d,o)=>{dunkel(540,1200);for(let i=0;i<3;i++)heart(230+i*310,1220,2.5*puls(t+i*.15),R1);T2(u,o,d,'ABER WOZU','3 HERZEN?',{f:.4,dk:1})},
 (u,t,d,o)=>{redbg(540,1200);heart(300,1180,3*puls(t),WT);heart(780,1180,3*puls(t+.1),WT);for(const s of[0,1])for(let i=0;i<5;i++){const y=1440+i*50;line([[180+s*480+Math.sin(t*4+i)*10,y],[420+s*480+Math.sin(t*4+i)*10,y]],BK,20)}T2(u,o,d,'2 HERZEN FÜR','DIE KIEMEN',{f:.6})},
 (u,t,d,o)=>{redbg(540,1200);kr(540,1230,1.7,t);heart(540,1050,1.8*puls(t),WT);T2(u,o,d,'1 HERZ FÜR','DEN KÖRPER',{f:.55})}],
[(u,t,d,o)=>{hell(540,1100);for(let i=0;i<16;i++){const y=((rnd(i)*1300+t*900)%1300)+800;line([[rnd(i+5)*1080,y],[rnd(i+5)*1080,y+130]],hexA(WT,.3),6)}kr(540,1220+Math.sin(t*5)*40,1.5,t,{swim:1});heart(540,1060,1.3,'#5A070C');rect(500,1010,24,90,WT,6);rect(556,1010,24,90,WT,6);T2(u,o,d,'BEIM SCHWIMMEN','HERZ-PAUSE',{f:.6})},
 (u,t,d,o)=>{redbg(540,1100);kr(lerp(380,700,P(u,0,d+.6)),1270,1.4,t*1.4);erde(1660);for(let i=0;i<9;i++)ell(i*140,1665,80,26,BK);T2(u,o,d,'LIEBER','KRABBELN',{f:.5,s2:260})}],
[(u,t,d,o)=>{redbg(540,1200,BLAU,BL2);tropfen(540,1230,1.7+.05*Math.sin(t*8),BK,'?');T2(u,o,d,'UND DAS','BLAUE BLUT?',{f:.35})},
 (u,t,d,o)=>{hell(540,1100);tropfen(540,1230,1.7,'#7A0A12','Fe');T2(u,o,d,'BEI UNS: EISEN','ROTES BLUT',{f:.5})},
 (u,t,d,o)=>{redbg(540,1200,BLAU,BL2);kr(540,1210,1.6,t,{sk:'#1D58C8',dk:'#050A1C'});tropfen(540,1040,.42,BLAU,'Cu');T2(u,o,d,'KUPFER','MACHT BLAU',{f:.65})}],
[(u,t,d,o)=>{if(u<o+d*.55){dunkel(540,1200);const N=[];for(let i=0;i<34;i++)N.push([90+rnd(i)*900,930+rnd(i+70)*780]);N.forEach((a,i)=>N.forEach((b,j)=>{if(j>i&&Math.hypot(a[0]-b[0],a[1]-b[1])<215)line([a,b],'#8E0A12',5)}));N.forEach((a,i)=>circ(a[0],a[1],12+10*Math.abs(Math.sin(t*7+i)),i%4?R1:WT));zahl(u,o,500,.9,570,300,WT,' MIO.');big(u,o+d*.25,'NERVENZELLEN',800,190,R1)}
  else{const v=u-o-d*.55;redbg(540,1300);kr(290,1240,.95,t);hund(730,1440,1.02);anton('=',560,1130,200,WT,'center');T2(v,0,1,'SO VIELE WIE','EIN HUND')}},
 (u,t,d,o)=>{dunkel(540,1200);const A=kr(540,1200,1.75,t,{col:'#160203',dk:'#2A0406',sk:'#5A070C'});for(const a of A)a.forEach((m,i)=>{if(i%2)circ(540+m[0]*1.75,1200+m[1]*1.75,8+7*Math.abs(Math.sin(t*9-i*.7)),i%4==1?WT:R1)});T2(u,o,d,'2 VON 3 SITZEN','IN DEN ARMEN',{f:.5,dk:1})}],
[(u,t,d,o)=>{const n=Math.floor(t*5)%4;redbg(540,1200);kr(540,1210,1.75,t,{pat:()=>{c.save();c.beginPath();c.ellipse(0,-90,135,150,0,0,7);c.clip();if(n==0)for(let i=0;i<14;i++)circ(-120+rnd(i)*240,-230+rnd(i+30)*210,22,R1);if(n==1)for(let i=0;i<7;i++)rect(-160,-240+i*44,320,20,WT);if(n==2)rect(-200,-300,400,400,'#8E0A12');if(n==3)for(let i=0;i<9;i++)rect(-160+i*40,-260,18,300,R1);c.restore()}});T2(u,o,d,'NEUES MUSTER IN','0,2 SEKUNDEN',{f:.6})},
 (u,t,d,o)=>{dunkel(540,1200);c.beginPath();c.moveTo(130,1230);c.quadraticCurveTo(540,860,950,1230);c.quadraticCurveTo(540,1600,130,1230);c.fillStyle='#D8D8D8';c.fill();circ(540,1230,175,'#777');rect(400,1195,280,70,BK,35);for(let i=0;i<5;i++)rect(190+i*145,1590,120,90,['#ddd','#aaa','#777','#444','#222'][i],10);T2(u,o,d,'SELBST WOHL','FARBENBLIND',{f:.6,dk:1})}],
[(u,t,d,o)=>{redbg(540,1200);G(()=>{rect(-230,-42,460,84,BK,30);for(const x of[-240,240])for(const y of[-52,52])circ(x,y,72,BK)},540,1230,1.35,-.5+Math.sin(t*3)*.04);kreuz(u,o+d*.5,540,1230,1.7);T2(u,o,d,'KNOCHEN:','NULL',{f:.6,s2:320,y2:750})},
 (u,t,d,o)=>{hell(540,1200);const k=P(u,.1,d+.7),x=lerp(130,950,eio(k)),q=1-.72*Math.exp(-Math.pow((x-540)/150,2));kr(x,1300,.95,t*1.3,{sy:.95*q});rect(440,800,200,360-0*q+20,BK);rect(440,1420,200,520,BK);T2(u,o,d,'PASST DURCH','WINZIGE SPALTEN',{f:.5})}],
abspann(['Quellen: Spektrum, Smithsonian, Marine Biological','Laboratory · Stand: 26.12.2026'])]);
