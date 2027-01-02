// STIL: rot
BADGE='EILMELDUNG';BADGE2='2.1.';ALARM='EILMELDUNG   +++   USA UND ISRAEL GREIFEN IRAN AN';
const kmap=(k,cx,cy,y=1200)=>{for(const n in MAP)if(n!='Iran')karte(n,k,cx,cy,n=='Israel'?WT:DR,'#8E1A20',540,y);karte('Iran',k,cx,cy,BK,WT,540,y)};
function rauch(x,y,t){for(let i=0;i<9;i++){const k=(t*.22+i/9)%1;c.globalAlpha=.5*(1-k)*Math.min(1,k*6);circ(x+Math.sin(i*2+t*.5)*50*k*2+k*90,y-k*620,50+140*k,'#120304')}c.globalAlpha=1}
function blitz(x,y,s,k){if(k<=0||k>=1)return;c.globalAlpha=1-k;const p=[];for(let i=0;i<20;i++){const r=(i%2?70:170)*s*(.4+k),a=i*Math.PI/10;p.push([x+Math.cos(a)*r,y+Math.sin(a)*r])}poly(p,WT);c.globalAlpha=1}
function rakete(x,y,s,r,f=BK){G(()=>{poly([[0,-210],[34,-140],[34,120],[-34,120],[-34,-140]],f);poly([[-34,60],[-80,140],[-34,120]],f);poly([[34,60],[80,140],[34,120]],f);poly([[-22,126],[22,126],[0,230+30*Math.sin(x+y)]],'#FF7A5A')},x,y,s,r)}
shots([
[(u,t,d,o)=>{if(u<.75){eil(u,t);return}u-=.75;redbg(540,1150);const k=lerp(44,54,eio(P(u,0,1.4)));kmap(k,51,32,1260);const p=KP([51.4,35.7],k,51,32,540,1260);pin(p[0],p[1],t);big(u,0,'USA UND ISRAEL',420,180,WT);big(u,.25,'GREIFEN IRAN AN',650,230,WT)},
 (u,t,d,o)=>{dunkel(540,1200);G(()=>{rect(-190,-340,380,680,BK,50);rect(-165,-300,330,600,'#3A0508',24);for(let i=0;i<5;i++)rect(-130,-230+i*74,i%3==2?170:260,34,i?WT:R1,8);anton('!',0,265,170,R1,'center')},540,1260,1,Math.sin(t*28)*.03);T2(u,o,d,'TRUMP TEILT','ANGRIFF MIT',{f:.4,dk:1})}],
[(u,t,d,o)=>{redbg(540,1250);rauch(330,1450,t);rauch(760,1450,t+2);stadt(1560,t);erde(1560);for(let i=0;i<5;i++)blitz(150+i*190,1120+90*(i%2),.9,P(u,.2+i*.35,.7));T2(u,o,d,'EXPLOSIONEN IN','TEHERAN',{f:.3})}],
[(u,t,d,o)=>{dunkel(540,1100);big(u,o,'ISRAEL: DAS WAREN DIE ZIELE',400,150,R1);[['KOMMANDEURE',.3],['RAKETEN',.52],['LUFTABWEHR',.74]].forEach(([w,f],i)=>{const a=o+d*f;if(u>a){big(u,a,w,760+i*330,230,WT);rect(140,810+i*330,800*eo(P(u,a,.4)),16,R1,8)}})}],
[(u,t,d,o)=>{hell(540,1200);for(let i=0;i<3;i++)rakete([270,540,810][i],lerp(2000,[1330,1180,1330][i],eo(P(u,i*.12,.8)))+Math.sin(t*9+i)*6,1.25,0);T2(u,o,d,'DER IRAN','SCHLÄGT ZURÜCK',{f:.35})},
 (u,t,d,o)=>{redbg(540,1150);const K=[42,45,32,540,1230];kmap(42,45,32,1230);const a=KP([50.5,34.3],...K),b=KP([35,31.9],...K);for(let i=0;i<4;i++){const v=(t*.75+i*.25)%1,f=w=>[lerp(a[0],b[0],w),lerp(a[1],b[1],w)-Math.sin(w*Math.PI)*(170+i*35)],L=[];for(let w=Math.max(0,v-.28);w<=v;w+=.02)L.push(f(w));if(L.length>1)line(L,WT,9);const e=f(v);circ(e[0],e[1],14,WT)}pin(b[0],b[1],t);T2(u,o,d,'IRAN FEUERT RAKETEN','AUF ISRAEL',{f:.5,c1:WT})}],
[(u,t,d,o)=>{dunkel(540,1300);stadt(1600,0,'#120304');erde(1600);rauch(540,1500,t*.5);T2(u,o,d,'STAATSMEDIEN:','TOTE IM IRAN',{f:.5,dk:1,c1:'#FF8A7A'})},
 (u,t,d,o)=>{redbg(540,1200,'#7A0B12','#250305');anton('?',540,1560,640,R1,'center');T2(u,o,d,'GENAUE ZAHLEN','NICHT BESTÄTIGT',{f:.5,dk:1,c1:'#FF8A7A'})}],
[(u,t,d,o)=>{redbg(540,1200);G(()=>{rect(-290,-300,580,620,WT,36);rect(-290,-300,580,150,BK,36);rect(-290,-200,580,50,BK);anton('DEZEMBER',0,-195,92,WT,'center');anton('31',0,235,390,'#C9121C','center')},540,1300,back(P(u,.05,.35)),-.05);T2(u,o,d,'TRUMP AN SILVESTER:','NICHT UNMITTELBAR',{f:.5})}],
[(u,t,d,o)=>{dunkel(540,1200);T2(u,o,d,'VIELES NOCH','UNBESTÄTIGT',{f:.4,dk:1});const N=[];for(let x=-100;x<=1180;x+=12){const v=((x/420+t*1.3)%1+1)%1;N.push([x,1300-(v>.4&&v<.6?Math.sin((v-.4)*62.8)*170*Math.sin((v-.4)*15.7):0)])}line(N,R1,12)}],
[abspann(['Quellen: ZDF, dpa, CNN, CNBC, ABC,','Times of Israel, t-online','Stand: 2.1.2027, 7:45 Uhr'])[1]]]);
