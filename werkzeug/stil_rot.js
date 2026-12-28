// Stil „Rot-Schwarz“: Silhouetten, riesige Schrift, harte Schnitte
const BK='#090203',WT='#FFFFFF',R1='#F0202A',R2='#8E0A12',DR='#3A0508';
let MONO=false;const lum=f=>{if(typeof f!='string'||f[0]!='#')return f;const n=parseInt(f.slice(1),16),l=((n>>16)*.3+(n>>8&255)*.59+(n&255)*.11)/255;const k=Math.pow(l,1.5);return`rgb(${Math.round(9+95*k)},${Math.round(2+8*k)},${Math.round(3+10*k)})`};
for(const n of['poly','rect','circ','ell','line']){const o=eval(n),i={poly:1,rect:4,circ:3,ell:4,line:1}[n];const w=(...a)=>{if(MONO)a[i]=lum(a[i]);return o(...a)};eval(n+'=w')}
const mono=f=>{const S={...C};for(const k in C)C[k]=lum(C[k]);MONO=true;f();MONO=false;Object.assign(C,S)};
function redbg(x=540,y=900,a=R1,b=R2){const g=c.createRadialGradient(x,y,80,x,y,1250);g.addColorStop(0,a);g.addColorStop(.72,b);g.addColorStop(1,'#1C0204');c.fillStyle=g;c.fillRect(-200,-200,1480,2320)}
function big(s,at,txt,y,size,col,x=540,al='center'){const p=P(s,at,.14);if(p<=0)return;size=fit(txt,850,size);c.save();c.globalAlpha*=p;c.translate(x,y);const z=1+.35*(1-eo(p))+.03*P(s,at,3);c.scale(z,z);c.shadowColor=col==WT?'rgba(0,0,0,.55)':'rgba(255,60,60,.35)';c.shadowBlur=30;anton(txt,0,0,size,col,al);c.restore()}
function heli(x,y,s,t){G(()=>{rect(20,-34,95,12,C.NV);poly([[105,-58],[122,-58],[118,-20],[104,-22]],C.NV);ell(0,-26,48,28,C.NV);rect(-4,-66,8,20,C.NV);const w=92*Math.abs(Math.cos(t*26))+14;rect(-w,-70,2*w,7,C.NV,3);line([[-36,6],[34,6]],C.NV,6)},x,y,s)}
function ship(x,y,s,t){mono(()=>G(()=>{poly([[-460,-70],[470,-70],[410,60],[-430,60]],'#6E7891');poly([[-460,-70],[470,-70],[462,-50],[-456,-50]],'#AAB');
 for(let i=0;i<9;i++)rect(-190+i*62,-150,16,82,'#525B75');rect(-215,-176,600,30,'#8A94AD',4);
 rect(-430,-250,190,182,'#667',6);rect(-405,-320,140,74,'#667',6);rect(-344,-400,10,82,C.NV);rect(-372,-376,66,8,C.NV);MONO=false;for(let j=0;j<3;j++)for(let i=0;i<4;i++)rect(-412+i*42,-228+j*50,26,20,rnd(i*3+j)<.7?'#FF5A4A':BK,3);MONO=true;
 heli(-60,-184,.85,t);heli(120,-184,.85,0)},x,y+Math.sin(t*1.7)*8,s,Math.sin(t*1.3)*.012))}
function sea(y,t){poly([[-200,y],[1300,y],[1300,2200],[-200,2200]],BK);for(let r=0;r<7;r++)for(let i=0;i<8;i++){const x=(i*190+r*83+t*(40+r*14))%1500-200;c.globalAlpha=.5-.05*r;line([[x,y+40+r*74],[x+90,y+40+r*74]],R1,6)}c.globalAlpha=1}
function plane(x,y,s,f=BK){G(()=>{poly([[-150,-14],[-205,-92],[-165,-92],[-100,-20]],f);c.beginPath();c.roundRect(-170,-26,350,52,26);c.fillStyle=f;c.fill();poly([[30,-8],[-60,96],[-14,96],[96,4]],f);poly([[30,-20],[-34,-84],[0,-84],[80,-22]],f);rect(-8,60,44,20,f,9)},x,y,s,-.1)}
const MX=(o,k,cx,cy)=>[540+(o[0]-cx)*k*.92,1120-(o[1]-cy)*k];
function land(n,k,cx,cy,f){for(const r of MAP[n]){c.beginPath();r.forEach((p,i)=>{const q=MX(p,k,cx,cy);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});c.closePath();c.fillStyle=f;c.fill();c.strokeStyle='#FF4A44';c.lineWidth=3;c.stroke()}}
const cut=(s,a)=>s>=a;
let BADGE='AKTUELL',BADGE2='',CUT=[],ALARM=false,RUHIG=false; // in NAME_s.js setzen; CUT = Szenen mit hartem Schnitt beim 2. Satz
render=function(t){let i=TL.length-1;while(i>0&&t<TL[i].start)i--;const s=t-TL[i].start,d=(i+1<TL.length?TL[i+1].start:TL[i].start+4)-TL[i].start;const cu=[0,...(CUT===true?TL[i].cues.slice(1).map(q=>q[0]-.08):TL[i].cues.length>1&&CUT.includes(i)?[TL[i].cues[1][0]-.08]:[])];let u=s;for(const a of cu)if(s>=a)u=s-a;
 const z=1.02+.035*Math.min(1,u/4)+.12*Math.exp(-u*14),sh=RUHIG?0:14*Math.exp(-u*9);c.save();c.translate(540+Math.sin(t*90)*sh,960+Math.cos(t*77)*sh);c.scale(z,z);c.translate(-540,-960);drawScene(i,t);c.restore();
 const g=c.createRadialGradient(540,960,600,540,960,1250);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.6)');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.fillStyle='rgba(0,0,0,.10)';for(let y=0;y<H;y+=6)c.fillRect(0,y,W,2);const f=Math.floor(t*30);for(let n=0;n<420;n++){c.fillStyle=n%2?'rgba(255,255,255,.10)':'rgba(0,0,0,.18)';c.fillRect(rnd(n+f*1.7)*W,rnd(n*2.3+f)*H,4,4)}
 if(u<.12&&!RUHIG){c.fillStyle=`rgba(255,225,220,${.75*(1-u/.12)})`;c.fillRect(0,0,W,H)}
 c.font='60px Anton';rect(80,150,BADGE2?(BADGE.length>8?540:470):c.measureText(BADGE).width+104,76,BK,10);circ(122,188,14*(Math.floor(t*4)%2?1:.5),'#FF2A2A');anton(BADGE,156,212,60,WT);inter(BADGE2,BADGE.length>8?492:430,202,32,WT);
 if(ALARM){const bl=RUHIG?0:.35+.65*Math.abs(Math.sin(t*6));c.globalAlpha=bl;for(const r of[[0,0,W,18],[0,H-18,W,18],[0,0,18,H],[W-18,0,18,H]])rect(...r,'#FF2A2A');c.globalAlpha=1; // Alarmrahmen und Laufband
  rect(0,1722,W,92,WT);rect(0,1722,W,8,BK);rect(0,1806,W,8,BK);c.font='64px Anton';const s1=ALARM+'   +++   ',w=c.measureText(s1).width;for(let x=-((t*330)%w);x<W;x+=w)anton(s1,x,1792,64,'#C9121C')}};
// Alarmbild als Einstieg: eil(u,t) mit Blaulicht-Strahlen und riesigem Schriftzug
function eil(u,t){redbg(540,960,Math.floor(t*7)%2?'#FF3A38':R1,R2);G(()=>{for(let i=0;i<10;i++){c.globalAlpha=.3;poly([[0,0],[Math.cos(i*.628)*1700,Math.sin(i*.628)*1700],[Math.cos(i*.628+.3)*1700,Math.sin(i*.628+.3)*1700]],BK);c.globalAlpha=1}},540,960,1,t*1.6);
 G(()=>{rect(-520,-150,1040,300,BK);rect(-520,-150,1040,14,WT);rect(-520,136,1040,14,WT);anton('EILMELDUNG',0,fit('EILMELDUNG',960,300)*.42,fit('EILMELDUNG',960,300),WT,'center')},540,960,1+.8*(1-eo(P(u,0,.16)))+.03*Math.sin(t*20),-.05)}

// ---- Ein Bild je Satz: shots([[bild,bild],[bild]...]); bild(u,t,d,o): u = Zeit im Bild, d = Satzlänge, o = Sprechbeginn ----
function shots(S){CUT=true;SC=S.map(row=>(s,q,t)=>{let j=0;while(j+1<row.length&&s>=q(j+1)-.08)j++;const a=j?q(j)-.08:0;row[j](s-a,t,q(j,1)-q(j),q(j)-a)})}
const dunkel=(x=540,y=900)=>redbg(x,y,'#5A070C','#250305'),hell=(x=700,y=900)=>redbg(x,y,'#FF3A38',R1);
const UM=/[ÄÖÜ]/;
const T2=(u,o,d,a,b,o2={})=>{const z1=fit(a,850,o2.s1||190),y1=290+z1*(UM.test(a)?1.04:.87),z2=fit(b,850,o2.s2||230),y2=y1+38+z2*(UM.test(b)?1.04:.87); // ordnet zwei Titelzeilen ohne Überlappung an
 big(u,o,a,y1,z1,o2.c1||(o2.dk?R1:BK));big(u,o+d*(o2.f??.35),b,y2,z2,o2.c2||WT)};
const unten=(u,at,s,y=1660,z=150,col=WT)=>{if(u>at)big(u,at,s,y,z,col)};
const zahl=(u,at,n,dur,y,size,col=WT,suf='')=>big(u,at,Math.round(n*eo(P(u,at,dur))).toLocaleString('de-DE')+suf,y,size,col);
function erde(y=1400){rect(-200,y,1480,900,BK)}
function ringe(x,y,t,R=170,col=WT){for(const o of[0,.5]){const w=(t*1.5+o)%1;c.beginPath();c.arc(x,y,16+R*w,0,7);c.strokeStyle=hexA(col,1-w);c.lineWidth=9;c.stroke()}}
function pin(x,y,t){ringe(x,y,t);circ(x,y,18,WT)}
const KP=(o,k,cx,cy,x=540,y=1150)=>[x+(o[0]-cx)*k*Math.cos(cy*Math.PI/180),y-(o[1]-cy)*k];
function karte(n,k,cx,cy,f,rand='#FF4A44',x=540,y=1150,dy=0){for(const r of MAP[n]){c.beginPath();r.forEach((p,i)=>{const q=KP(p,k,cx,cy,x,y+dy);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});c.closePath();c.fillStyle=f;c.fill();if(rand){c.strokeStyle=rand;c.lineWidth=3;c.stroke()}}}
function dmap(k,cx,cy){for(const n in MAP)if(n[0]!='_'&&n!='Germany')karte(n,k,cx,cy,DR,'#8E1A20');karte('Germany',k,cx,cy,BK)}
function pfeil(x,y,s,r,col=WT){arrow(x,y,s,r,col)}
function funkeln(t,n,x0,y0,x1,y1,r=46,seed=0){for(let i=0;i<n;i++){const k=Math.max(0,Math.sin(t*4+i*2.1));if(k>.05)spark(lerp(x0,x1,rnd(i+seed)),lerp(y0,y1,rnd(i+seed+40)),r*k*(.6+.6*rnd(i+9)),WT)}}
function berge(y,f,h=1,seed=0){for(let i=0;i<7;i++){const x=-60+i*200,H=(230+260*rnd(i+seed))*h;poly([[x-230,y],[x,y-H],[x+230,y]],f)}}
function wald(y,n=9,seed=0,h=200){for(let i=0;i<n;i++){const x=(i+.5)*1180/n-50,H=h*(.7+.6*rnd(i+seed));for(let j=0;j<3;j++)poly([[x-H*(.17+.07*j),y-H*(.55-.27*j)],[x,y-H*(1-.24*j)],[x+H*(.17+.07*j),y-H*(.55-.27*j)]],BK);rect(x-8,y-30,16,40,BK)}}
function stadt(y,t,f=BK){[[-20,180,190],[150,130,300],[270,190,220],[450,120,380],[560,200,240],[750,140,330],[880,220,210]].forEach((b,i)=>{rect(b[0],y-b[2],b[1],b[2]+10,f);for(let r=0;r<Math.floor((b[2]-20)/52);r++)for(let j=0;j<Math.floor((b[1]-16)/38);j++)if(rnd(i*40+r*7+j*3)<.5)rect(b[0]+14+j*38,y-b[2]+20+r*52,20,28,'#FF5A4A')})}
function kreuz(u,at,x,y,s){const k=P(u,at,.12);if(k<=0)return;G(()=>{line([[-130,-130],[130,130]],WT,40);line([[130,-130],[-130,130]],WT,40)},x,y,s*(1+.6*(1-k)))}
function wellen(y,t){sea(y,t)}
function abspann(q1){return[(u,t,d,o)=>{redbg(540,900);big(u,o,'HÄTTEST DU',560,210,BK);big(u,o+d*.4,'ES GEWUSST?',800,230,WT);big(u,o+d*.4,'?',1500,560+16*Math.sin(t*9),BK)},
 (u,t,d,o)=>{redbg(540,900);const k=1+.05*Math.abs(Math.sin(t*8));big(u,o,'BLEIB DRAN!',620,260,BK);G(()=>{rect(-330,-90,660,180,BK,40);anton('+ FOLGEN',0,48,130,WT,'center')},540,960,k*back(P(u,o+.2,.3)));c.globalAlpha=P(u,.3,.3);[...q1,'Mit KI erstellt'].forEach((l,i)=>inter(l,540,1330+i*54,38,WT,'center',600));c.globalAlpha=1}]}
