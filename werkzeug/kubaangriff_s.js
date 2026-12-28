// STIL: rot
BADGE='EILMELDUNG';BADGE2='28.12.';ALARM='EILMELDUNG   +++   USA GREIFEN KUBA AN';
const kmap=(k,cx,cy,y=1200)=>{for(const n in MAP)karte(n,k,cx,cy,n=='Cuba'?BK:DR,n=='Cuba'?WT:'#8E1A20',540,y)};
function rauch(x,y,t){for(let i=0;i<9;i++){const k=(t*.22+i/9)%1;c.globalAlpha=.5*(1-k)*Math.min(1,k*6);circ(x+Math.sin(i*2+t*.5)*50*k*2+k*90,y-k*620,50+140*k,'#120304')}c.globalAlpha=1}
function blitz(x,y,s,k){if(k<=0||k>=1)return;c.globalAlpha=1-k;const p=[];for(let i=0;i<20;i++){const r=(i%2?70:170)*s*(.4+k),a=i*Math.PI/10;p.push([x+Math.cos(a)*r,y+Math.sin(a)*r])}poly(p,WT);c.globalAlpha=1}
function kran(x,y,s){G(()=>{rect(-18,-460,36,460,BK);line([[-230,-450],[300,-450]],BK,26);line([[0,-560],[300,-450]],BK,9);line([[0,-560],[-230,-450]],BK,9);line([[0,-560],[0,-450]],BK,20);line([[230,-450],[230,-300]],BK,6);rect(210,-310,40,34,BK);rect(-70,-24,140,24,BK)},x,y,s)}
function drohne(x,y,s,f=BK){G(()=>{poly([[-200,0],[-20,-26],[190,-8],[200,4],[-20,22]],f);poly([[20,-6],[-110,-170],[-60,-170],[90,-8]],f);poly([[20,6],[-110,150],[-60,150],[90,8]],f);poly([[-190,0],[-240,-70],[-205,-70],[-140,-4]],f)},x,y,s)}
shots([
[(u,t,d,o)=>{if(u<.75){eil(u,t);return}u-=.75;redbg(540,1150);const z=eio(P(u,0,1.4));kmap(lerp(70,92,z),-79.8,22.6,1240);const p=KP([-82.35,23.13],lerp(70,92,z),-79.8,22.6,540,1240);pin(p[0],p[1],t);big(u,0,'USA GREIFEN',430,190,WT);big(u,.25,'KUBA AN',690,280,WT)},
 (u,t,d,o)=>{dunkel(540,1200);G(()=>{rect(-190,-340,380,680,BK,50);rect(-165,-300,330,600,'#3A0508',24);for(let i=0;i<5;i++)rect(-130,-230+i*74,i%3==2?170:260,34,i?WT:R1,8);anton('!',0,265,170,R1,'center')},540,1260,1,Math.sin(t*28)*.03);T2(u,o,d,'TRUMP TEILT','ANGRIFF MIT',{f:.4,dk:1})}],
[(u,t,d,o)=>{redbg(540,1100);rauch(560,1300,t);kran(250,1500,1.1);kran(780,1500,.9);poly([[230,1500],[860,1500],[800,1590],[290,1590]],BK);rect(420,1400,260,105,BK);rect(500,1330,90,75,BK);sea(1570,t);T2(u,o,d,'ZIEL: WERFT IN','HAVANNA',{f:.5})}],
[(u,t,d,o)=>{hell(540,1200);for(let i=0;i<3;i++)drohne(lerp(-300,[330,700,430][i],eo(P(u,i*.15,1.2)))+Math.sin(t*3+i)*12,[1020,1240,1470][i],[1.1,1,1.2][i]);T2(u,o,d,'TRUMP: DORT BAUTE','KUBA DROHNEN',{f:.45})},
 (u,t,d,o)=>{redbg(540,1300);rauch(420,1450,t);rauch(660,1420,t+2);G(()=>kran(0,0,1),300,1560,1,.5);poly([[130,1560],[250,1440],[360,1500],[470,1390],[600,1490],[720,1420],[950,1560]],BK);sea(1550,t);blitz(540,1380,2.6,P(u,0,.5));T2(u,o,d,'TRUMP: ANLAGE','ZERSTÖRT',{f:.45})}],
[(u,t,d,o)=>{dunkel(540,1300);stadt(1600,t);erde(1600);for(let i=0;i<6;i++)blitz(150+i*155,1130+90*(i%2),.95,P(u,.25+i*.28,.7));big(u,o,'AFP-REPORTER HÖRT',400,150,R1);big(u,o+d*.4,'6 EXPLOSIONEN',660,230,WT)}],
[(u,t,d,o)=>{redbg(540,1200,'#7A0B12','#250305');anton('?',540,1560,640,R1,'center');T2(u,o,d,'TOTE ODER VERLETZTE?','NICHT BEKANNT',{f:.55,dk:1,c1:'#FF8A7A'})}],
[(u,t,d,o)=>{redbg(540,1300);sea(1440,t);ship(540,1390,.95,t);for(let i=0;i<3;i++)plane(((t*260+i*420)%1500)-200,900+i*85,.75);T2(u,o,d,'TRUMP DROHT:','NOCH STÄRKER',{f:.5})}],
[(u,t,d,o)=>{dunkel(540,1200);T2(u,o,d,'VIELES NOCH','UNBESTÄTIGT',{f:.4,dk:1});const N=[];for(let x=-100;x<=1180;x+=12){const v=((x/420+t*1.3)%1+1)%1;N.push([x,1300-(v>.4&&v<.6?Math.sin((v-.4)*62.8)*170*Math.sin((v-.4)*15.7):0)])}line(N,R1,12)}],
[abspann(['Quellen: Reuters, AFP, France 24,','Der Standard, Stuttgarter Nachrichten','Stand: 28.12.2026, 9:10 Uhr'])[1]]]);
