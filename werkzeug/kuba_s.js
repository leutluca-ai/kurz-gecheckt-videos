const RD='#D9121F';
const MX=(o,k,cx,cy)=>[540+(o[0]-cx)*k*.92,1040-(o[1]-cy)*k];
function land(n,k,cx,cy,f,lw=4){for(const r of MAP[n]){c.beginPath();r.forEach((p,i)=>{const q=MX(p,k,cx,cy);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});c.closePath();c.fillStyle=f;c.fill();c.strokeStyle=C.NV;c.lineWidth=lw;c.lineJoin='round';c.stroke()}}
function heli(x,y,s,t){G(()=>{rect(20,-34,95,12,C.NV);poly([[105,-58],[122,-58],[118,-20],[104,-22]],C.NV);ell(0,-26,48,28,C.NV);ell(-20,-32,20,14,C.LB);rect(-4,-66,8,20,C.NV);const w=92*Math.abs(Math.cos(t*26))+14;rect(-w,-70,2*w,7,C.NV,3);line([[-36,6],[34,6]],C.NV,6)},x,y,s)}
function ship(x,y,s,t){G(()=>{poly([[-460,-70],[470,-70],[410,60],[-430,60]],'#6E7891');rect(-440,20,860,40,RD);poly([[-460,-70],[470,-70],[462,-50],[-456,-50]],'#525B75');
 for(let i=0;i<9;i++)rect(-190+i*62,-150,16,82,'#525B75');rect(-215,-176,600,30,'#8A94AD',4);
 rect(-430,-250,190,182,C.CR,6);rect(-405,-320,140,74,C.CR,6);for(let j=0;j<3;j++)for(let i=0;i<4;i++)rect(-412+i*42,-228+j*50,26,24,C.NV,4);rect(-392,-300,114,24,C.NV,4);rect(-344,-400,10,82,C.NV);rect(-372,-376,66,8,C.NV);
 rect(340,-210,8,140,C.NV);G(()=>{for(let i=0;i<5;i++)rect(0,i*10,74,10,i%2?C.WH:RD);rect(0,0,32,26,C.BL)},264,-262);rect(262,-262,6,90,C.NV);
 heli(-60,-184,.85,t);heli(120,-184,.85,0)},x,y+Math.sin(t*1.7)*8,s,Math.sin(t*1.3)*.012)}
function sea(y,t){rect(0,y,W,1500-y,C.BL);for(let r=0;r<4;r++)for(let i=0;i<8;i++){const x=(i*170+r*70+t*(40+r*18))%1360-120;line([[x,y+45+r*62],[x+80,y+45+r*62]],C.LB,7)}}
function plane(x,y,s,f){G(()=>{poly([[-150,-14],[-205,-92],[-165,-92],[-100,-20]],f);c.beginPath();c.roundRect(-170,-26,350,52,26);c.fillStyle=f;c.fill();poly([[30,-8],[-60,96],[-14,96],[96,4]],'#8A94AD');poly([[30,-20],[-34,-84],[0,-84],[80,-22]],'#525B75');rect(126,-14,34,13,C.NV,5);rect(-8,60,44,20,C.NV,9)},x,y,s,-.08)}
const FL=[-76.62,21.42];
SC=[
(s,q,t)=>{bg(C.NV);title(s,'US-KRIEGSSCHIFF','VOR KUBA',C.CR,C.YE);
 band(700,1480,C.LB,()=>{circ(840,860,78,C.YE);poly([[0,1150],[170,1075],[330,1110],[520,1050],[760,1120],[1080,1070],[1080,1250],[0,1250]],C.GR);sea(1190,t);ship(lerp(1150,560,eo(P(s,.1,1.3))),1225,1,t);rect(0,1270,W,210,C.BL);for(let i=0;i<8;i++){const x=(i*170+t*70)%1360-120;line([[x,1320+(i%2)*60],[x+80,1320+(i%2)*60]],C.LB,7)}});
 cap(s,.9,'Die Lage ist angespannt',1580,C.CR)},
(s,q,t)=>{bg(C.CR);title(s,'NUR 12 KILOMETER','VOR DER KÜSTE',C.NV,C.BL,'Donnerstag, 24. Dezember');
 band(700,1480,C.BL,()=>{const z=eio(P(s,.3,1.5)),k=lerp(66,150,z),cx=lerp(-80,-78,z),cy=lerp(24.2,22.6,z);for(const n in MAP)land(n,k,cx,cy,n=='Cuba'?C.YE:C.LB);
  c.globalAlpha=P(s,1.5,.3);const L=(n,lo,la,sz,f)=>{const p=MX([lo,la],k,cx,cy);anton(n,p[0],p[1],sz,f,'center')};L('KUBA',-77.75,21.02,66,C.NV);L('BAHAMAS',-79.35,24.2,44,C.CR);c.globalAlpha=1;
  const b=MX(FL,k,cx,cy),m=back(P(s,1.6,.35));if(m>0){for(const o of[0,.5]){const u=(t*1.3+o)%1;c.beginPath();c.arc(b[0],b[1],18+80*u,0,7);c.strokeStyle=hexA(RD,1-u);c.lineWidth=10;c.stroke()}circ(b[0],b[1],22*m,RD);G(()=>{rect(-150,-44,300,84,RD,14);anton('US-SCHIFF',0,22,58,C.WH,'center')},b[0]+70,b[1]-110,m)}});
 cap(s,q(0,.1),'Kreuzfahrt-Touristen filmten es',1580,C.NV);cap(s,q(1),'Position ungefähr eingezeichnet',1655,C.BL,42)},
(s,q,t)=>{bg(C.YE);title(s,'USA SAGEN:','DAS IST EINE ÜBUNG',C.NV,C.BL);
 band(700,1480,C.LB,()=>{for(const p of[[180,830,.8],[760,1010,1],[380,1300,.9]])G(()=>{circ(0,0,46,C.WH);circ(55,-22,58,C.WH);circ(115,0,46,C.WH);rect(0,0,115,46,C.WH)},(p[0]+t*30)%1300-150,p[1],p[2]);
  const f=eo(P(s,q(1)-.2,1.6));for(const[i,o]of[[0,[330,1180]],[1,[620,1040]],[2,[800,1240]]].entries())plane(lerp(-500-i*220,o[1][0],f)+Math.sin(t*2+i)*12,o[1][1]+Math.sin(t*2.4+i)*10,i==1?1.15:.9,'#6E7891');
  sea(1330,t);const u=eio(P(s,q(1)-.5,1));if(u<1)ship(540+u*1100,1330,.9,t);rect(0,1375,W,110,C.BL)});
 cap(s,q(1,.2),'Aber: Tankflugzeuge nach Florida verlegt',1580,C.NV)},
(s,q,t)=>{bg(C.BL);title(s,'TRUMP WILL BALD','ENTSCHEIDEN',C.CR,C.YE);
 band(700,1480,C.NV,()=>{const k=back(P(s,.4,.4));G(()=>{rect(-330,-290,660,600,C.CR,30);rect(-330,-290,660,130,RD,30);rect(-330,-200,660,40,RD);anton('KOMMENDE WOCHEN',0,-196,72,C.WH,'center');for(const x of[-200,200])rect(x-14,-330,28,80,C.LB,12);
   for(let i=0;i<14;i++){const x=-282+(i%7)*84,y=-110+Math.floor(i/7)*110;rect(x,y,62,80,C.LB,10);const o=P(s,.8+i*.2,.15);if(o>0){line([[x+12,y+20],[x+12+38*o,y+20+40*o]],RD,11);line([[x+50,y+20],[x+50-38*o,y+20+40*o]],RD,11)}}
   anton('?',0,286,170*(1+.06*Math.sin(t*9)),C.NV,'center')},540,1110,k)});
 cap(s,q(1),'Militäreinsatz gegen Kuba: ja oder nein?',1580,C.CR)},
(s,q,t)=>{bg(C.OR);title(s,'KUBAS PRÄSIDENT:','KEINE KAPITULATION',C.CR,C.NV);
 band(700,1480,C.LB,()=>{rect(0,1390,W,100,C.GR);rect(300,760,18,640,C.NV);circ(309,752,18,C.YE);
  const N=26,w=560,h=350,X=318,Y=780,wv=u=>Math.sin(u*7-t*6)*24*u;for(let i=0;i<N;i++){const u=i/N,x=X+u*w,y=Y+wv(u);for(let j=0;j<5;j++)rect(x,y+j*h/5,w/N+1.5,h/5+1,j%2?C.WH:'#1F47B4')}
  c.beginPath();c.moveTo(X,Y);c.lineTo(X+290,Y+h/2+wv(.5));c.lineTo(X,Y+h);c.closePath();c.fillStyle=RD;c.fill();const st=[];for(let i=0;i<10;i++){const r=i%2?21:54,a=-Math.PI/2+i*Math.PI/5;st.push([X+100+Math.cos(a)*r,Y+h/2+wv(.18)+Math.sin(a)*r])}poly(st,C.WH)});
 cap(s,q(0,.35),'„Weder Kapitulation noch Überraschungen“',1580,C.CR)},
(s,q,t)=>{bg(C.CR);title(s,'STAND JETZT:','KEIN ANGRIFF',C.NV,C.BL);
 const k=back(P(s,.35,.4));G(()=>{circ(0,0,300,C.BL);circ(0,0,262,C.CR);rect(-34,-160,68,200,C.NV,20);circ(0,110,42,C.NV)},540,1080,k*(1+.03*Math.sin(t*9)));cap(s,.9,'Kein Angriff gemeldet',1560,C.NV);cap(s,1.1,'Die Lage kann sich schnell ändern',1640,C.BL,50)},
(s,q,t)=>{bg(C.NV);title(s,'BLEIB AUF DEM','LAUFENDEN!',C.CR,C.YE);const k=back(P(s,.3,.4));G(()=>{for(let i=0;i<3;i++){const u=(t*.9+i/3)%1;c.beginPath();c.arc(0,0,150+190*u,0,7);c.strokeStyle=hexA(RD,1-u);c.lineWidth=16;c.stroke()}circ(0,0,170,RD);anton('NEWS',0,46,120,C.WH,'center');},540,1040,k);
 G(()=>{},0,0);pill(s,.8,'Folgen für Updates',80,1470,C.OR,C.CR,52);c.globalAlpha=P(s,.6,.3);['Quellen: Reuters, NBC, AFP, ZDF, Tagesspiegel','Stand: 27.12.2026, 9:45 Uhr · Mit KI erstellt'].forEach((l,i)=>inter(l,80,1590+i*48,33,C.LB,'left',500));c.globalAlpha=1}];
SC[6]=(f=>(s,q,t)=>f(s,q,t))(SC[6]);
const _r=render;render=function(t){_r(t);const p=eo(P(t,0,.25));rect(0,104,W*p,92,RD);if(p>=1){circ(104,150,17*(Math.floor(t*4)%2?1:.55),C.WH);anton('EILMELDUNG',142,177,72,C.WH);inter('27.12.2026',1000,165,40,C.WH,'right')}
 if(t<.5){c.globalAlpha=.8*(1-t/.5)*(Math.floor(t*16)%2?0.3:1);rect(0,0,W,H,C.WH);c.globalAlpha=1}};
