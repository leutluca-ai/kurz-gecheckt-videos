// Stil „Rot-Schwarz“: Silhouetten, riesige Schrift, harte Schnitte
const BK='#090203',WT='#FFFFFF',R1='#F0202A',R2='#8E0A12',DR='#3A0508';
let MONO=false;const lum=f=>{if(typeof f!='string'||f[0]!='#')return f;const n=parseInt(f.slice(1),16),l=((n>>16)*.3+(n>>8&255)*.59+(n&255)*.11)/255;const k=Math.pow(l,1.5);return`rgb(${Math.round(9+95*k)},${Math.round(2+8*k)},${Math.round(3+10*k)})`};
for(const n of['poly','rect','circ','ell','line']){const o=eval(n),i={poly:1,rect:4,circ:3,ell:4,line:1}[n];const w=(...a)=>{if(MONO)a[i]=lum(a[i]);return o(...a)};eval(n+'=w')}
const mono=f=>{MONO=true;f();MONO=false};
function redbg(x=540,y=900,a=R1,b=R2){const g=c.createRadialGradient(x,y,80,x,y,1250);g.addColorStop(0,a);g.addColorStop(.55,b);g.addColorStop(1,'#1C0204');c.fillStyle=g;c.fillRect(-200,-200,1480,2320)}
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
let BADGE='AKTUELL',BADGE2='',CUT=[]; // in NAME_s.js setzen; CUT = Szenen mit hartem Schnitt beim 2. Satz
render=function(t){let i=TL.length-1;while(i>0&&t<TL[i].start)i--;const s=t-TL[i].start,d=(i+1<TL.length?TL[i+1].start:TL[i].start+4)-TL[i].start;const cu=[0,...(TL[i].cues.length>1&&CUT.includes(i)?[TL[i].cues[1][0]-.08]:[])];let u=s;for(const a of cu)if(s>=a)u=s-a;
 const z=1.02+.05*u/3+.12*Math.exp(-u*14),sh=14*Math.exp(-u*9);c.save();c.translate(540+Math.sin(t*90)*sh,960+Math.cos(t*77)*sh);c.scale(z,z);c.translate(-540,-960);drawScene(i,t);c.restore();
 const g=c.createRadialGradient(540,960,600,540,960,1250);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.6)');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.fillStyle='rgba(0,0,0,.10)';for(let y=0;y<H;y+=6)c.fillRect(0,y,W,2);const f=Math.floor(t*30);for(let n=0;n<420;n++){c.fillStyle=n%2?'rgba(255,255,255,.10)':'rgba(0,0,0,.18)';c.fillRect(rnd(n+f*1.7)*W,rnd(n*2.3+f)*H,4,4)}
 if(u<.12){c.fillStyle=`rgba(255,225,220,${.75*(1-u/.12)})`;c.fillRect(0,0,W,H)}
 rect(80,150,470,76,BK,10);circ(122,188,14*(Math.floor(t*4)%2?1:.5),'#FF2A2A');anton(BADGE,156,212,60,WT);inter(BADGE2,430,202,32,WT)};
