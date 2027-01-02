// STIL: rot
BADGE='EILMELDUNG';BADGE2='2.1.';ALARM='EILMELDUNG   +++   TRUMP: CHAMENEI IST TOT   +++   IRAN BESTREITET DAS';
const kmap=(k,cx,cy,y=1200)=>{for(const n in MAP)if(n!='Iran')karte(n,k,cx,cy,n=='Israel'?WT:DR,'#8E1A20',540,y);karte('Iran',k,cx,cy,BK,WT,540,y)};
function rauch(x,y,t){for(let i=0;i<9;i++){const k=(t*.22+i/9)%1;c.globalAlpha=.5*(1-k)*Math.min(1,k*6);circ(x+Math.sin(i*2+t*.5)*50*k*2+k*90,y-k*620,50+140*k,'#120304')}c.globalAlpha=1}
function blitz(x,y,s,k){if(k<=0||k>=1)return;c.globalAlpha=1-k;const p=[];for(let i=0;i<20;i++){const r=(i%2?70:170)*s*(.4+k),a=i*Math.PI/10;p.push([x+Math.cos(a)*r,y+Math.sin(a)*r])}poly(p,WT);c.globalAlpha=1}
function rakete(x,y,s,r,f=BK){G(()=>{poly([[0,-210],[34,-140],[34,120],[-34,120],[-34,-140]],f);poly([[-34,60],[-80,140],[-34,120]],f);poly([[34,60],[80,140],[34,120]],f);poly([[-22,126],[22,126],[0,230+30*Math.sin(x+y)]],'#FF7A5A')},x,y,s,r)}
function stuhl(x,y,s,f=BK){G(()=>{rect(-170,-470,340,420,f,50);rect(-230,-60,460,90,f,26);rect(-250,-190,60,190,f,24);rect(190,-190,60,190,f,24);rect(-200,20,44,190,f);rect(156,20,44,190,f);rect(-120,-420,240,300,'#8E0A12',30)},x,y,s)}
shots([
[(u,t,d,o)=>{if(u<.7){eil(u,t);return}u-=.7;redbg(540,1200);stuhl(540,1480,.98);big(u,0,'TRUMP:',450,180,BK);big(u,.25,'CHAMENEI',690,250,WT);big(u,.6,'IST TOT',920,250,WT)}],
[(u,t,d,o)=>{redbg(540,1250);rauch(330,1450,t);rauch(760,1450,t+2);stadt(1560,t);erde(1560);for(let i=0;i<4;i++)blitz(180+i*230,1130+90*(i%2),.9,P(u,.3+i*.4,.7));T2(u,o,d,'LUFTANGRIFF','IN DER NACHT',{f:.35})}],
[(u,t,d,o)=>{dunkel(540,1200);const K=[42,45,32,540,1230];kmap(42,45,32,1230);const p=KP([35,31.5],...K);pin(p[0],p[1],t);T2(u,o,d,'BERICHTE: ISRAEL','GEHT DAVON AUS',{f:.45,c1:WT})}],
[(u,t,d,o)=>{dunkel(540,1150);big(u,o,'ABER:',470,200,'#FF8A7A');big(u,o+d*.25,'IRAN SAGT',900,240,WT);G(()=>{rect(-400,-170,800,340,R1,30);rect(-372,-142,744,284,'#3A0508',18);anton('NEIN',0,95,270,WT,'center')},540,1270,1+1.2*(1-eo(P(u,o+d*.45,.18))),-.06)},
 (u,t,d,o)=>{redbg(540,1200,'#7A0B12','#250305');G(()=>{rect(-400,-260,800,470,WT,50);poly([[-180,200],[-60,200],[-210,330]],WT);anton('CHAMENEI',0,-40,165,BK,'center');anton('LEBT',0,160,190,'#C9121C','center')},540,1180,back(P(u,o,.3)));big(u,o,'IRANS AUSSENMINISTER:',480,150,'#FF8A7A')}],
[(u,t,d,o)=>{dunkel(540,1300);G(()=>{for(const i of[-1,0,1]){circ(i*260,-130,80,BK);rect(-110+i*260,-235,220,62,BK,14);rect(-130+i*260,-180,260,22,BK,8);c.beginPath();c.roundRect(-125+i*260,-30,250,330,60);c.fillStyle=BK;c.fill();for(let j=0;j<3;j++)rect(-70+i*260+j*34,40,24,40,R1,4)}},540,1330,1);T2(u,o,d,'TRUMP: AUCH VIELE','GENERÄLE TOT',{f:.45,dk:1})}],
[(u,t,d,o)=>{redbg(540,1200,'#7A0B12','#250305');anton('?',540,1560,640+14*Math.sin(t*6),R1,'center');T2(u,o,d,'UNABHÄNGIG','NICHT BESTÄTIGT',{f:.45,dk:1,c1:'#FF8A7A'})}],
[(u,t,d,o)=>{redbg(540,1200);stuhl(540,1400,1.15);T2(u,o,d,'2026: VATER','GETÖTET',{f:.5})},
 (u,t,d,o)=>{dunkel(540,1200);stuhl(290,1400,.8,BK);stuhl(790,1400,.8,BK);pfeil(540,1300,1,0);big(u,o,'ER WAR SEIN',430,190,R1);big(u,o+d*.35,'VORGÄNGER',670,240,WT);anton('VATER',290,1620,90,WT,'center');anton('SOHN',790,1620,90,WT,'center')}],
[abspann(['Quellen: CBS, Times of Israel,','ORF, CNN, New York Times','Stand: 2.1.2027, 18:48 Uhr'])[1]]]);
