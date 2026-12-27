const RD='#D9121F';
function fw(x,y,at,s,col,R=230,n=14){const u=(s-at);if(u<0||u>2)return;const p=eo(P(u,.0,.9)),a=1-P(u,.7,1.1);c.globalAlpha=a;for(let i=0;i<n;i++){const g=i/n*6.283,r1=R*p,r0=R*Math.max(0,p-.45);line([[x+Math.cos(g)*r0,y+Math.sin(g)*r0+60*u*u*.3],[x+Math.cos(g)*r1,y+Math.sin(g)*r1+60*u*u*.3]],col,10);circ(x+Math.cos(g)*r1*1.12,y+Math.sin(g)*r1*1.12+60*u*u*.3,8,C.CR)}c.globalAlpha=1}
function show(s,t){const F=[[230,900,C.OR],[820,840,C.YE],[540,1010,C.LB],[330,1120,C.YE],[860,1080,C.OR],[560,820,C.PK]];for(let k=0;k<F.length;k++){const u=(t*1.0+k*.37)%2.2;fw(F[k][0],F[k][1],0,u,F[k][2])}}
function city(y){[[0,170,190,C.BL],[160,130,300,'#1B2550'],[280,190,220,C.BL],[460,120,360,'#1B2550'],[570,200,240,C.BL],[760,140,320,'#1B2550'],[890,200,210,C.BL]].forEach((b,i)=>{rect(b[0],y-b[2],b[1],b[2],b[3]);for(let r=0;r<Math.floor((b[2]-20)/52);r++)for(let j=0;j<Math.floor((b[1]-16)/38);j++)if(rnd(i*40+r*7+j*3)<.6)rect(b[0]+14+j*38,y-b[2]+20+r*52,20,28,C.YE)})}
function sheet(x,y,w,h,top,big,k,rot=0,hc=RD){if(k<=0)return;G(()=>{rect(-w/2,-h/2,w,h,C.WH,24);rect(-w/2,-h/2,w,h*.27,hc,24);rect(-w/2,-h/2+h*.17,w,h*.1,hc);for(const u of[-.28,.28])rect(w*u-10,-h/2-24,20,56,C.NV,10);let f=fit(top,w-60,h*.17);anton(top,0,-h/2+h*.215,f,C.WH,'center');f=fit(big,w-60,h*.5);anton(big,0,h*.135+f*.42,f,C.NV,'center')},x,y,k,rot)}
function temple(x,y,s){G(()=>{poly([[-330,-300],[0,-460],[330,-300]],C.CR);poly([[-230,-315],[0,-425],[230,-315]],C.B3);rect(-330,-300,660,44,C.CR);for(let i=0;i<6;i++){rect(-300+i*112,-256,46,216,C.CR);rect(-300+i*112+32,-256,14,216,'#E5CFAE')}rect(-330,-40,660,40,C.CR);rect(-370,0,740,34,'#E5CFAE')},x,y,s)}
SC=[
(s,q,t)=>{bg(C.NV);title(s,'WARUM IST AM','1. JANUAR NEUJAHR?',C.CR,C.YE);band(620,1480,'#141F4A',()=>{show(s,t+1.2);city(1480)});cap(s,.8,'Das war nicht immer so!',1590,C.OR)},
(s,q,t)=>{bg(C.CR);title(s,'IM ALTEN ROM','START IM MÄRZ',C.NV,C.OR);
 const M=['MÄRZ','APRIL','MAI','JUNI','JULI','AUGUST','SEPT','OKT','NOV','DEZ'],R=['1','2','3','4','5','6','7','8','9','10'];
 M.forEach((m,i)=>{const k=back(P(s,.35+i*.12,.3)),on=i==9&&s>q(1),x=i==9?540:225+(i%3)*315,y=i==9?1405:760+Math.floor(i/3)*192;if(k>0)G(()=>{rect(i==9?-300:-145,-84,i==9?600:290,168,on?RD:i==0?C.OR:C.BL,20);if(i==9){anton('DEZEMBER',-268,34,88,C.CR);anton('10',262,44,118,on?C.YE:C.CR,'right')}else{anton(m,-120,28,62,C.CR);anton(R[i],122,32,78,C.YE,'right')}},x,y,k*(on?1+.05*Math.abs(Math.sin(t*8)):1))});
 cap(s,q(1,.3),'„decem“ ist Latein für zehn',1610,C.NV)},
(s,q,t)=>{bg(C.OR);title(s,'DIE RÖMER','ZIEHEN ES VOR',C.CR,C.NV);
 band(680,1480,C.LB,()=>{circ(890,820,70,C.YE);rect(0,1390,W,100,C.GR);temple(540,1356,1.05);const f=eio(P(s,q(0,.55),.5));const sy=Math.abs(Math.cos(f*Math.PI)),k=back(P(s,.4,.4));G(()=>sheet(0,0,470,330,'JAHRESSTART',f<.5?'MÄRZ':'1. JANUAR',1,0),540,1080,k,0,Math.max(.04,sy)*k)});
 cap(s,q(1),'Ab 153 vor Christus:',1580,C.CR);cap(s,q(1,.3),'Neue Konsuln starten am 1. Januar',1660,C.NV,52)},
(s,q,t)=>{bg(C.BL);title(s,'JANUAR KOMMT','VON GOTT JANUS',C.CR,C.YE);
 band(680,1480,C.NV,()=>{stars(40,700,1450,t);const k=back(P(s,.35,.45));G(()=>{for(const d of[-1,1])G(()=>jhalf(d),0,0,k,0,k)},540,1140);
  const a=back(P(s,q(1,.35),.35)),b=back(P(s,q(1,.7),.35));arrow(150,1090+0*t,.9*a+.001,Math.PI,C.OR);arrow(930,1090,.9*b+.001,0,C.YE)});
 cap(s,q(1),'Ein Gesicht schaut zurück, eins nach vorn',1590,C.CR)},
(s,q,t)=>{bg(C.YE);title(s,'IM MITTELALTER:','DURCHEINANDER',C.NV,RD);
 const w=Math.sin(t*5)*.05;sheet(330,900,440,360,'WEIHNACHTEN','25.12.',back(P(s,.5,.35)),-.1+w,C.GR);sheet(740,1130,440,360,'IM MÄRZ','25.3.',back(P(s,q(1),.35)),.1-w,C.BL);sheet(340,1370,440,360,'ODER AN','OSTERN',back(P(s,q(1,.45),.35)),-.05-w,C.OR);
 cap(s,q(1,.7),'Je nach Ort war Neujahr anders',1660,C.NV)},
(s,q,t)=>{bg(C.CR);title(s,'IM 16. JAHRHUNDERT','SETZT ER SICH DURCH',C.NV,C.BL);
 sheet(540,1080,640,620,'JANUAR','1',back(P(s,.35,.45)),Math.sin(t*2)*.015);const k=back(P(s,q(0,.6),.35));if(k>0)G(()=>{circ(0,0,120,C.GR);line([[-52,0],[-12,42],[58,-40]],C.WH,30)},840,1360,k);cap(s,q(0,.75),'Seitdem starten wir am 1. Januar',1620,C.NV)},
(s,q,t)=>{bg(C.NV);band(560,1400,C.NV,()=>show(s,t+.6));title(s,'FROHES','NEUES JAHR!',C.CR,C.YE);const k=back(P(s,.3,.4));G(()=>anton('2027',0,130,370,C.CR,'center'),540,1010,k*(1+.03*Math.sin(t*16.2)));
 pill(s,q(1),'Folgen für mehr Wissen',80,1470,C.OR,C.CR,52);c.globalAlpha=P(s,.6,.3);['Quellen: Hist. Lexikon der Schweiz, Uni Rostock,','Wikipedia · Mit KI erstellt'].forEach((l,i)=>inter(l,80,1590+i*48,33,C.LB,'left',500));c.globalAlpha=1}];
function jhalf(d){c.save();c.scale(d,1);c.beginPath();c.moveTo(-1,-330);c.bezierCurveTo(110,-340,190,-280,196,-190);c.lineTo(200,-150);c.lineTo(262,-62);c.lineTo(208,-46);c.lineTo(222,-10);c.lineTo(200,8);c.lineTo(214,36);c.lineTo(196,60);c.bezierCurveTo(200,150,110,140,92,120);c.lineTo(110,260);c.lineTo(-1,260);c.closePath();c.fillStyle=d<0?'#E5CFAE':C.CR;c.fill();
 c.beginPath();c.moveTo(140,150);c.bezierCurveTo(225,150,215,70,204,46);c.bezierCurveTo(150,50,110,-20,84,-90);c.bezierCurveTo(40,20,60,140,140,150);c.closePath();c.fillStyle=C.BR;c.fill();ell(152,-108,22,13,C.NV);line([[122,-146],[186,-140]],C.NV,10);for(let i=0;i<5;i++)ell(30+i*38,-322+i*i*6,32,17,C.GR,.2+i*.14);rect(-1,236,150,60,C.B3);c.restore()}
