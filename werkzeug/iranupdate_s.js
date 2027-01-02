// STIL: rot
BADGE='AKTUELL';BADGE2='2.1.';ALARM='IRAN-UPDATE   +++   ATOMANLAGEN ANGEGRIFFEN';
const kmap=(k,cx,cy,y=1200)=>{for(const n in MAP)if(n!='Iran')karte(n,k,cx,cy,n=='Israel'?WT:DR,'#8E1A20',540,y);karte('Iran',k,cx,cy,BK,WT,540,y)};
function rauch(x,y,t){for(let i=0;i<9;i++){const k=(t*.22+i/9)%1;c.globalAlpha=.5*(1-k)*Math.min(1,k*6);circ(x+Math.sin(i*2+t*.5)*50*k*2+k*90,y-k*620,50+140*k,'#120304')}c.globalAlpha=1}
function blitz(x,y,s,k){if(k<=0||k>=1)return;c.globalAlpha=1-k;const p=[];for(let i=0;i<20;i++){const r=(i%2?70:170)*s*(.4+k),a=i*Math.PI/10;p.push([x+Math.cos(a)*r,y+Math.sin(a)*r])}poly(p,WT);c.globalAlpha=1}
function rakete(x,y,s,r,f=BK){G(()=>{poly([[0,-210],[34,-140],[34,120],[-34,120],[-34,-140]],f);poly([[-34,60],[-80,140],[-34,120]],f);poly([[34,60],[80,140],[34,120]],f);poly([[-22,126],[22,126],[0,230+30*Math.sin(x+y)]],'#FF7A5A')},x,y,s,r)}
function atom(x,y,s,t,f=WT){G(()=>{for(let i=0;i<3;i++){c.save();c.rotate(i*Math.PI/3+t*.25);c.beginPath();c.ellipse(0,0,290,105,0,0,7);c.strokeStyle=f;c.lineWidth=18;c.stroke();const a=t*2.4+i*2;circ(290*Math.cos(a),105*Math.sin(a),26,f);c.restore()}circ(0,0,48,f)},x,y,s)}
const dk=(f)=>{const M={...MAP};for(const n in MAP)delete MAP[n];Object.assign(MAP,MAPDE);f();for(const n in MAP)delete MAP[n];Object.assign(MAP,M)};
shots([
[(u,t,d,o)=>{redbg(540,1200);atom(540,1230,1.25,t,BK);if(u<o+d*.42)T2(u,0,.5,'IRAN','UPDATE',{f:.4});else T2(u,o+d*.42,d*.5,'ATOMANLAGEN','ANGEGRIFFEN',{f:.4})}],
[(u,t,d,o)=>{redbg(540,1150);const K=[lerp(80,96,eo(P(u,0,1.5))),52.2,33,540,1230];kmap(K[0],K[1],K[2],1230);[[51.73,33.72,'NATANS',.35],[51.68,32.65,'ISFAHAN',.65]].forEach(([x,y,n,f])=>{const a=o+d*f,p=KP([x,y],...K);if(u>a){pin(p[0],p[1],t);anton(n,p[0]+50,p[1]+28,84,WT)}});big(u,o,'BETROFFEN:',470,190,WT)},
 (u,t,d,o)=>{dunkel(540,1200);atom(540,1230,1.1,t,'#6B0D14');T2(u,o,d,'LAUT IRAN KEINE','ERHÖHTE STRAHLUNG',{f:.5,dk:1});if(u>o)big(u,o,'ISFAHAN',1660,140,WT)}],
[(u,t,d,o)=>{dunkel(540,1300);stadt(1600,0,'#120304');erde(1600);rauch(540,1500,t*.5);big(u,o,'IRAN MELDET',420,170,'#FF8A7A');big(u,o+d*.35,'MEHR ALS 150',670,220,WT);big(u,o+d*.7,'TOTE',900,220,WT)}],
[(u,t,d,o)=>{redbg(540,1150);const K=[42,48,30,540,1180];kmap(K[0],K[1],K[2],1180);const a=KP([52,32],...K);[[35,31.9],[46.7,24.7],[50.55,26.1],[44.4,33.3],[57.5,22.5]].forEach((z,j)=>{const b=KP(z,...K),v=(t*.7+j*.21)%1,L=[];for(let w=Math.max(0,v-.3);w<=v;w+=.02)L.push([lerp(a[0],b[0],w),lerp(a[1],b[1],w)-Math.sin(w*Math.PI)*110]);if(L.length>1)line(L,WT,9);circ(b[0],b[1],11,WT)});T2(u,o,d,'IRAN: WIR GREIFEN','MEHRERE LÄNDER AN',{f:.45,c1:WT})}],
[(u,t,d,o)=>{redbg(540,1200,'#7A0B12','#250305');anton('?',540,1560,640+14*Math.sin(t*6),R1,'center');T2(u,o,d,'OBERSTER FÜHRER','TOT?',{f:.6,dk:1,c1:'#FF8A7A'})},
 (u,t,d,o)=>{dunkel(540,1200);const a=o+d*.5;big(u,o,'ISRAELISCHE QUELLEN:',480,150,'#FF8A7A');big(u,o+d*.3,'JA',800,290,WT);if(u>a){rect(140,880,800,14,R1,7);big(u,a,'IRAN:',1120,170,'#FF8A7A');big(u,a+d*.15,'NEIN',1420,300,WT)}big(u,o,'NICHT BESTÄTIGT',1660,130,R1)}],
[(u,t,d,o)=>{redbg(540,1200);dk(()=>{for(const n in MAP)if(n[0]!='_')karte(n,95,10.4,51.2,n=='Germany'?BK:DR,n=='Germany'?WT:'#8E1A20',540,1230)});big(u,0,'UND',430,200,WT);big(u,.15,'DEUTSCHLAND?',670,220,WT)},
 (u,t,d,o)=>{dunkel(540,1300);G(()=>{rect(-400,-40,800,70,WT,20);rect(-330,30,40,240,WT);rect(290,30,40,240,WT);for(let i=0;i<5;i++){circ(-300+i*150,-190,44,BK);rect(-355+i*150,-135,110,100,BK,30)}},540,1330);T2(u,o,d,'MERZ RUFT','SICHERHEITSKABINETT',{f:.45,dk:1})},
 (u,t,d,o)=>{hell(540,1200);plane(540+Math.sin(t*2)*16,1180,2.3);kreuz(u,o+d*.3,540,1190,2.1);T2(u,o,d,'LUFTHANSA STREICHT','NAHOST-FLÜGE',{f:.35})}],
[(u,t,d,o)=>{redbg(540,1250);rauch(330,1450,t);rauch(760,1450,t+2);for(let i=0;i<3;i++)plane(((t*260+i*420)%1500)-200,900+i*100,.75);stadt(1560,t);erde(1560);T2(u,o,d,'TRUMP: ANGRIFFE','GEHEN WEITER',{f:.5})}],
[abspann(['Quellen: dpa, Handelsblatt, IAEA,','Times of Israel, ABC, t-online','Stand: 2.1.2027, 17:30 Uhr'])[1]]]);
