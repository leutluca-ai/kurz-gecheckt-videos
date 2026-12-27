// STIL: rot
BADGE='WISSEN';
function rakete(x,y,u,col,R=250){if(u<0||u>1.9)return;const p=eo(P(u,0,.8));c.globalAlpha=1-P(u,.7,1.1);for(let i=0;i<16;i++){const g=i/16*6.283,a=R*Math.max(0,p-.45),b=R*p;line([[x+Math.cos(g)*a,y+Math.sin(g)*a+40*u*u],[x+Math.cos(g)*b,y+Math.sin(g)*b+40*u*u]],col,11);circ(x+Math.cos(g)*b*1.12,y+Math.sin(g)*b*1.12+40*u*u,8,WT)}c.globalAlpha=1}
function feuerwerk(t){[[230,1000,WT],[830,950,'#FF5A4A'],[540,1130,'#FF9A7A'],[320,1270,'#FF5A4A'],[870,1240,WT]].forEach((f,k)=>rakete(f[0],f[1],(t+k*.43)%2,f[2]))}
function blatt(x,y,w,h,kopf,txt,k,rot=0,hell=0){if(k<=0)return;G(()=>{rect(-w/2,-h/2,w,h,hell?WT:BK,24);rect(-w/2,-h/2,w,h*.27,hell?BK:'#5A070C',24);for(const u of[-.28,.28])rect(w*u-10,-h/2-24,20,56,hell?R1:WT,10);anton(kopf,0,-h/2+h*.21,fit(kopf,w-60,h*.17),WT,'center');const f=fit(txt,w-60,h*.5);anton(txt,0,h*.135+f*.42,f,hell?BK:WT,'center')},x,y,k,rot)}
function tempel(x,y,s,f=BK){G(()=>{poly([[-360,-300],[0,-480],[360,-300]],f);rect(-340,-300,680,44,f);for(let i=0;i<6;i++)rect(-310+i*114,-256,52,216,f);rect(-350,-40,700,40,f);rect(-390,0,780,36,f)},x,y,s)}
function janusZ(x,y,s){for(const d of[-1,1]){c.save();c.translate(x,y);c.scale(s*d,s);c.beginPath();c.moveTo(-2,-330);c.bezierCurveTo(110,-340,190,-280,196,-190);c.lineTo(200,-150);c.lineTo(262,-62);c.lineTo(208,-46);c.lineTo(222,-10);c.lineTo(200,8);c.lineTo(214,36);c.lineTo(196,60);c.bezierCurveTo(230,190,110,190,92,150);c.lineTo(120,270);c.lineTo(-2,270);c.closePath();c.fillStyle=BK;c.fill();ell(150,-108,24,14,'#FF5A4A');for(let i=0;i<5;i++)ell(30+i*38,-322+i*i*6,34,17,R2,.2+i*.14);c.restore()}rect(x-170*s,y+262*s,340*s,60*s,BK)}
const MO=['MÄRZ','APRIL','MAI','JUNI','JULI','AUGUST','SEPT','OKT','NOV','DEZ'];
const reihe=(u,an)=>MO.forEach((m,i)=>{const k=back(P(u,.05+i*.07,.2)),z=i==9,x=z?540:220+(i%3)*320,y=z?1560:960+Math.floor(i/3)*195;if(k>0)G(()=>{const on=an==i;rect(z?-300:-148,-84,z?600:296,168,on?WT:BK,18);anton(z?'DEZEMBER':m,z?-265:-124,30,z?88:62,on?BK:WT);anton(String(i+1),z?265:124,34,z?110:78,R1,'right')},x,y,k*(an==i?1+.04*Math.abs(Math.sin(t0*8)):1))});let t0=0;
shots([
[(u,t,d,o)=>{redbg(540,1100,R1,'#3A0508');feuerwerk(t+.5);stadt(1640,t);erde(1630);T2(u,o,d,'WARUM BEGINNT DAS','JAHR HEUTE?',{f:.5,c1:WT,c2:'#FF8A7A'})}],
[(u,t,d,o)=>{t0=t;redbg();reihe(u,0);T2(u,o,d,'IM ALTEN ROM:','START IM MÄRZ',{f:.5})},
 (u,t,d,o)=>{t0=t;dunkel(540,1300);reihe(9,9);T2(u,o,d,'DEZEMBER =','ZEHN',{f:.75,s2:300,dk:1})}],
[(u,t,d,o)=>{hell(540,1100);tempel(540,1560,1.25);erde(1600);const f=eio(P(u,o+d*.55,.4)),q=Math.abs(Math.cos(f*Math.PI));G(()=>{c.scale(1,Math.max(.04,q));blatt(0,0,520,370,'JAHRESSTART',f<.5?'MÄRZ':'1. JANUAR',1,0,1)},540,1180);T2(u,o,d,'DIE RÖMER','VERLEGEN DEN START',{f:.3})},
 (u,t,d,o)=>{redbg(540,1100);tempel(540,1420,1.2,'#3A0508');erde(1470);for(const x of[330,750])G(()=>{circ(0,-330,72,BK);poly([[-90,-250],[90,-250],[150,220],[-150,220]],BK);line([[-70,-230],[110,170]],R2,26);line([[80,-200],[190,-60]],BK,46)},x,1500,1.05);T2(u,o,d,'AB 153 V. CHR.:','NEUE KONSULN',{f:.4})}],
[(u,t,d,o)=>{redbg(540,1200);janusZ(540,1260,1.35);T2(u,o,d,'BENANNT NACH','GOTT JANUS',{f:.6})},
 (u,t,d,o)=>{hell(540,1200);janusZ(540,1260,1.1);const a=back(P(u,o+d*.35,.25)),b=back(P(u,o+d*.75,.25));if(a>0)pfeil(130,1190,.95*a,Math.PI);if(b>0)pfeil(950,1190,.95*b,0);T2(u,o,d,'SCHAUT ZURÜCK','UND NACH VORN',{f:.65})}],
[(u,t,d,o)=>{hell(540,1200);for(let i=0;i<9;i++)blatt(190+(i%3)*350,1000+Math.floor(i/3)*260,290,220,'NEUJAHR','?',back(P(u,.05+i*.06,.2)),Math.sin(t*6+i*2)*.18);T2(u,o,d,'IM MITTELALTER:','CHAOS',{f:.55,s2:290})},
 (u,t,d,o)=>{redbg();const w=Math.sin(t*6)*.05;blatt(330,1120,470,400,'WEIHNACHTEN','25.12.',back(P(u,.05,.2)),-.1+w,1);blatt(740,1470,470,400,'IM MÄRZ','25.3.',back(P(u,o+d*.6,.2)),.1-w);T2(u,o,d,'MAL WEIHNACHTEN,','MAL IM MÄRZ',{f:.6})}],
[(u,t,d,o)=>{dunkel(540,1300);blatt(540,1300,720,680,'JANUAR','1',back(P(u,.1,.3)),Math.sin(t*2)*.02,1);T2(u,o,d,'16. JAHRHUNDERT:','ER SETZT SICH DURCH',{f:.6,dk:1})}],
[(u,t,d,o)=>{redbg(540,1100,R1,'#3A0508');feuerwerk(t);big(u,o,'FROHES',470,200,WT);big(u,o+d*.35,'NEUES JAHR',700,240,'#FF8A7A');anton('2027',540,1340,430*(1+.04*Math.abs(Math.sin(t*8))),WT,'center')},
 abspann(['Quellen: Hist. Lexikon der Schweiz,','Uni Rostock, Wikipedia'])[1]]]);
