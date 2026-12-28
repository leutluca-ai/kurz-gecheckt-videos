// STIL: rot
BADGE='EILMELDUNG';BADGE2='28.12.';ALARM='EILMELDUNG   +++   USA GREIFEN KUBA AN';
const HAV=[-82.35,23.14];
const kmap=(k,cx,cy,y=1230)=>{for(const n in MAP)karte(n,k,cx,cy,n=='Cuba'?BK:DR,n=='Cuba'?WT:'#8E1A20',540,y);return KP(HAV,k,cx,cy,540,y)};
function kran(x,y,s,d=1){G(()=>{for(const q of[-70,70])line([[q,0],[q*.6,-430]],BK,20);line([[-62,-130],[62,-130]],BK,14);line([[-56,-280],[56,-280]],BK,14);rect(-60,-460,120,50,BK);line([[-150*d,-440],[330*d,-440]],BK,22);line([[0,-600],[0,-440]],BK,16);line([[0,-600],[320*d,-445]],BK,8);line([[0,-600],[-145*d,-445]],BK,8);line([[250*d,-440],[250*d,-270]],BK,6);rect(250*d-34,-270,68,46,BK)},x,y,s)}
function halle(x,y,w,h){rect(x,y-h,w,h,BK);for(let i=0;i<3;i++)poly([[x+i*w/3,y-h],[x+i*w/3,y-h-60],[x+(i+1)*w/3,y-h]],BK);for(let i=0;i<3;i++)rect(x+18+i*w/3,y-h*.62,w/3-36,h*.62,'#4A070C',4)}
function rauch(x,y,t){for(let i=0;i<10;i++){const k=(t*.16+i/10)%1;c.globalAlpha=.4*(1-k)*Math.min(1,k*6);circ(x+Math.sin(i*2+t*.5)*90*k+k*80,y-k*560,45+130*k,'#120304')}c.globalAlpha=1}
function hafen(t,r=1){kran(170,1480,.95);kran(910,1480,1.05,-1);halle(300,1480,430,190);if(r){rauch(430,1330,t);rauch(640,1330,t+3)}rect(-200,1470,1480,40,BK);sea(1500,t)}
function drohne(x,y,s,t,f=BK){G(()=>{poly([[170,0],[-120,-150],[-90,-26],[-90,26],[-120,150]],f);c.beginPath();c.roundRect(-130,-26,330,52,26);c.fillStyle=f;c.fill();const w=60*Math.abs(Math.cos(t*24))+10;rect(-150,-w,12,2*w,f,4)},x,y+Math.sin(t*2)*10,s,-.12)}
shots([
[(u,t,d,o)=>{hell(540,1200);const z=eio(P(u,0,1.7)),p=kmap(lerp(48,92,z),lerp(-80,-81,z),lerp(24,22.9,z));pin(p[0],p[1],t);T2(u,o,d,'USA GREIFEN','KUBA AN',{f:.35,s2:300,c1:WT})},
 (u,t,d,o)=>{dunkel(540,1100);hafen(t);T2(u,o,d,'TRUMP HAT ES','HEUTE FRÜH GEMELDET',{f:.5,dk:1})}],
[(u,t,d,o)=>{redbg(540,1100);const k=eio(P(u,o+d*.45,.7));if(k<1){c.save();c.globalAlpha=1-k;hafen(t);c.restore()}if(k>0){c.save();c.globalAlpha=k;const z=eio(P(u,o+d*.45,1.8)),p=kmap(lerp(95,165,z),lerp(-81,-82,z),lerp(22.9,23,z));pin(p[0],p[1],t);if(z>.6)anton('HAVANNA',p[0],p[1]-95,100,WT,'center');c.restore()}
  if(u<o+d*.5)T2(u,o,d,'LAUT TRUMP:','MILITÄR UND WERFT',{f:.22});else T2(u,o+d*.5,d*.5,'GETROFFEN IM','HAFEN VON HAVANNA',{f:.3,c1:WT})}],
[(u,t,d,o)=>{redbg(540,1100);const f=eo(P(u,0,1.6));[[300,1420,.9],[560,1080,1.35],[820,1340,.8]].forEach((p,i)=>drohne(lerp(-300-i*200,p[0],f),p[1],p[2],t+i));T2(u,o,d,'DER VORWURF:','ANGRIFFS-DROHNEN',{f:.35})},
 (u,t,d,o)=>{dunkel(540,1200);G(()=>{c.beginPath();c.arc(0,0,210,0,7);c.strokeStyle=WT;c.lineWidth=44;c.stroke();line([[155,155],[330,330]],WT,64);anton('?',0,120,330,R1,'center')},480+20*Math.sin(t*2),1190,1);T2(u,o,d,'UNABHÄNGIG GEPRÜFT?','BISHER NICHT',{f:.5,dk:1})}],
[(u,t,d,o)=>{redbg(540,1100);G(()=>{rect(-370,-270,740,480,BK,40);rect(-335,-235,670,410,'#3A0508',22);rect(-60,210,120,70,BK);rect(-190,270,380,34,BK,14);const k=P(u,o+d*.35,.2);G(()=>{line([[-90,-90],[90,90]],WT,46);line([[90,-90],[-90,90]],WT,46)},0,-30,k>0?1+.5*(1-k):0.001)},540,1270);T2(u,o,d,'LAUT CBS: KEINE','WEITEREN ANGRIFFE GEPLANT',{f:.4})}],
[(u,t,d,o)=>{dunkel(540,1100);big(u,o,'TRUMP',640,300,R1);big(u,o+d*.3,'WARNT',980,340,WT);G(()=>{poly([[0,-190],[215,170],[-215,170]],R1);anton('!',0,140,270,BK,'center')},540,1390,1+.04*Math.sin(t*6))},
 (u,t,d,o)=>{hell(540,1200);const z=eo(P(u,0,1.6)),p=kmap(lerp(60,78,z),-80.5,24,1200);pin(p[0],p[1],t);T2(u,o,d,'BEI ANGRIFF AUF USA:','VIEL HÄRTERER SCHLAG',{f:.45,c1:WT})}],
[(u,t,d,o)=>{dunkel(540,1200);T2(u,o,d,'TOTE ODER VERLETZTE?','NOCH NICHT BEKANNT',{f:.5,dk:1});anton('?',540,1520,620,R1,'center')}],
[(u,t,d,o)=>{redbg(540,900);big(u,o,'WIR BLEIBEN DRAN',620,220,BK);G(()=>{rect(-330,-90,660,180,BK,40);anton('+ FOLGEN',0,48,130,WT,'center')},540,960,1+.05*Math.abs(Math.sin(t*8)));c.globalAlpha=P(u,.3,.3);['Quellen: CBS News, Washington Post,','dpa, Al Jazeera, NBC News','Stand: 28.12.2026, 9:06 Uhr','Mit KI erstellt'].forEach((l,i)=>inter(l,540,1330+i*54,38,WT,'center',600));c.globalAlpha=1}]]);
