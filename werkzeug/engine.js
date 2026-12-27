const W=1080,H=1920;
const C={OR:'#FF4B20',NV:'#0D1635',CR:'#FBEED9',YE:'#FCBF2B',BL:'#2D60EC',LB:'#BAD3FC',GR:'#1E7A57',DG:'#12583F',BR:'#87472A',B2:'#AF6445',B3:'#D28B65',DB:'#552814',WH:'#FDFDFB',PK:'#FF6FA5',DK:'#D48C0E'};
let c;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const P=(t,s,d)=>cl((t-s)/d);
const eo=x=>1-Math.pow(1-x,3), eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const back=x=>x<=0?0:x>=1?1:1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2);
const lerp=(a,b,p)=>a+(b-a)*p;
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
function G(f,x=0,y=0,s=1,r=0,sy){c.save();c.translate(x,y);c.rotate(r);c.scale(s,sy??s);f();c.restore()}
function poly(p,f){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fillStyle=f;c.fill()}
function rect(x,y,w,h,f,r=0){c.beginPath();r?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h);c.fillStyle=f;c.fill()}
function circ(x,y,r,f){if(r<=0)return;c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=f;c.fill()}
function ell(x,y,a,b,f,rot=0){if(a<=0||b<=0)return;c.beginPath();c.ellipse(x,y,a,b,rot,0,7);c.fillStyle=f;c.fill()}
function line(p,col,w,dash){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.setLineDash(dash||[]);c.stroke();c.setLineDash([])}
function partial(p,k){ // first k of a polyline
 let L=0,seg=[];for(let i=1;i<p.length;i++){const d=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);seg.push(d);L+=d}
 let r=L*k,o=[p[0]];for(let i=0;i<seg.length;i++){if(r>=seg[i]){o.push(p[i+1]);r-=seg[i]}else{const q=r/seg[i];o.push([lerp(p[i][0],p[i+1][0],q),lerp(p[i][1],p[i+1][1],q)]);break}}return o}
function anton(s,x,y,size,col,al='left'){c.font=`${size}px Anton`;c.textAlign=al;c.textBaseline='alphabetic';c.fillStyle=col;c.fillText(s,x,y)}
function inter(s,x,y,size,col,al='left',wt=800){c.font=`${wt} ${size}px Inter`;c.letterSpacing='-0.5px';c.textAlign=al;c.textBaseline='alphabetic';c.fillStyle=col;c.fillText(s,x,y);c.letterSpacing='0px'}
function fit(s,max,cap){c.font='100px Anton';return Math.min(cap,max/c.measureText(s).width*100)}
function title(s,l1,l2,c1,c2,tag){
 let y=270; const a=fit(l1,900,150),b=fit(l2,900,184);
 if(tag){const k=back(P(s,.35,.4));if(k>0){c.font='800 40px Inter';const w=c.measureText(tag).width+44;G(()=>{rect(0,-34,w,68,C.NV,14);inter(tag,22,14,40,C.CR)},80,248,k)};y=300}
 const h1=a*.86,h2=b*.86;
 const L=(txt,sz,yy,hh,st,col)=>{const p=eo(P(s,st,.5));if(p<=0)return;c.save();c.beginPath();c.rect(0,yy-hh*.24,W,hh*1.3);c.clip();anton(txt,80,yy+hh+(1-p)*hh*1.2,sz,col);c.restore()};
 L(l1,a,y,h1,.25,c1); L(l2,b,y+h1+48,h2,.42,c2);
}
function cap(s,at,txt,y,col,size=58){const p=eo(P(s,at,.4));if(p<=0)return;c.save();c.globalAlpha*=p;c.font=`800 ${size}px Inter`;const m=c.measureText(txt).width;if(m>930)size*=930/m;inter(txt,80,y+(1-p)*36,size,col);c.restore()}
function pill(s,at,txt,x,y,bg,fg,size=56){const k=back(P(s,at,.4));if(k<=0)return;c.font=`800 ${size}px Inter`;const w=c.measureText(txt).width+size*1.1,h=size*1.8;G(()=>{rect(0,-h/2,w,h,bg,18);inter(txt,size*.55,size*.35,size,fg)},x,y,k)}
function bg(f){rect(0,0,W,H,f)}
function band(y0,y1,f,fn){c.save();c.beginPath();c.rect(0,y0,W,y1-y0);c.clip();rect(0,y0,W,y1-y0,f);fn();c.restore()}
function stars(n,y0,y1,t,seed=0){for(let i=0;i<n;i++){const a=.35+.65*Math.abs(Math.sin(t*1.5+i*1.7));c.globalAlpha=a;circ(rnd(i+seed)*W,lerp(y0,y1,rnd(i+seed+99)),2+rnd(i+seed+7)*4,C.CR)}c.globalAlpha=1}
function tree(x,y,h){const w=h*.46;rect(x-h*.045,y-h*.08,h*.09,h*.08,C.DB);
 const pts=[[0,-1],[.24,-.62],[.14,-.62],[.36,-.36],[.22,-.36],[.5,-.07]];
 poly([...pts.map(q=>[x+q[0]*w*1.1,y+q[1]*h]),[x,y-.07*h]],C.DG);poly([...pts.map(q=>[x-q[0]*w*1.1,y+q[1]*h]),[x,y-.07*h]],C.GR)}
function win(x,y,w,h){rect(x-w/2,y,w,h,C.NV,4);rect(x-w/2+5,y+5,w/2-7.5,h-10,C.YE);rect(x+2.5,y+5,w/2-7.5,h-10,C.YE)}
function house(x,y,s,roof=C.BR,wall=C.CR){G(()=>{rect(48,-262,30,60,C.NV);poly([[-150,-130],[-75,-235],[75,-235],[150,-130]],roof);rect(-155,-134,310,14,C.DB);rect(-110,-120,220,120,wall);win(-68,-95,42,44);win(0,-95,42,44);win(68,-95,42,44);rect(-22,-40,44,40,C.DB,4)},x,y,s)}
function townhouse(x,y,w,h,wall,roof){poly([[x-w/2-8,y-h],[x,y-h-w*.75],[x+w/2+8,y-h]],roof);rect(x-w/2,y-h,w,h,wall);for(let j=0;j<Math.floor(h/60);j++){win(x-w*.22,y-h+16+j*58,28,34);win(x+w*.22,y-h+16+j*58,28,34)}}
function tower(x,y,s,lit=true){G(()=>{ // church with tower "Daniel"
 rect(40,-190,300,190,C.B3);poly([[30,-190],[75,-330],[320,-330],[352,-190]],C.BR);
 for(let i=0;i<4;i++){const wx=92+i*66;c.beginPath();c.moveTo(wx-16,-40);c.lineTo(wx-16,-130);c.quadraticCurveTo(wx,-168,wx+16,-130);c.lineTo(wx+16,-40);c.closePath();c.fillStyle=lit?C.YE:C.NV;c.fill()}
 rect(-60,-470,120,470,C.CR);rect(0,-470,60,470,'#EAD3B4');rect(-70,-340,140,14,C.BR);rect(-70,-478,140,16,C.BR);
 rect(-46,-545,92,70,C.CR);rect(0,-545,46,70,'#EAD3B4');
 c.beginPath();c.moveTo(-54,-545);c.bezierCurveTo(-54,-600,-16,-600,-12,-640);c.lineTo(12,-640);c.bezierCurveTo(16,-600,54,-600,54,-545);c.closePath();c.fillStyle=C.GR;c.fill();line([[0,-640],[0,-690]],C.NV,7);
 for(const wy of [-440,-300,-200]){rect(-14,wy,28,60,C.NV,14)}
 circ(0,-508,20,C.WH);line([[0,-508],[0,-522]],C.NV,4);line([[0,-508],[10,-508]],C.NV,4);rect(-24,-70,48,70,C.DB,20)},x,y,s)}
function arrow(x,y,s,r,col){G(()=>poly([[-90,-26],[10,-26],[10,-62],[90,0],[10,62],[10,26],[-90,26]],col),x,y,s,r)}
function gem(x,y,s,r=0){G(()=>{poly([[-50,-16],[-28,-44],[28,-44],[50,-16],[0,46]],C.LB);poly([[-20,-16],[0,-44],[20,-16],[0,46]],C.WH);poly([[-50,-16],[-28,-44],[0,-44],[-20,-16]],'#8FB4F8');poly([[20,-16],[28,-44],[50,-16],[0,46]],'#8FB4F8')},x,y,s,r)}
function spark(x,y,r,col){const p=[];for(let i=0;i<8;i++){const q=i%2?r*.28:r,a=i*Math.PI/4;p.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}poly(p,col)}
function heart(x,y,s,col){G(()=>{c.beginPath();c.moveTo(0,44);c.bezierCurveTo(-78,-8,-46,-62,0,-24);c.bezierCurveTo(46,-62,78,-8,0,44);c.fillStyle=col;c.fill()},x,y,s)}
const beat=(t,o=0)=>{const q=((t+o)%0.9)/.9;return 1+.16*Math.exp(-q*9)*1+.1*Math.exp(-Math.abs(q-.25)*16)};
function blob(cx,cy,R,n,seed,rot,f,j=.16){const p=[];for(let i=0;i<n;i++){const a=i/n*6.283+rot,q=R*(1-j+2*j*rnd(i+seed));p.push([cx+Math.cos(a)*q,cy+Math.sin(a)*q])}poly(p,f);return p}
function burst(x,y,r,n,f,rot=0){const p=[];for(let i=0;i<n*2;i++){const a=i/n/2*6.283+rot,q=i%2?r*.72:r;p.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}poly(p,f)}
function check(s,at){const k=back(P(s,at,.5));if(k<=0)return;G(()=>{circ(0,0,310,C.OR);circ(0,0,272,C.NV);circ(0,0,236,C.CR);
 c.beginPath();c.moveTo(0,0);c.arc(0,0,236,-Math.PI/2,-Math.PI/2+6.283*P(s,at,4.2));c.closePath();c.fillStyle=C.YE;c.fill();
 const q=eo(P(s,at+.25,.45));if(q>0)line(partial([[-100,0],[-8,92],[118,-52]],q),C.NV,76)},540,950,k)}
function outro(s,q,src){bg(C.NV);title(s,'HÄTTEST DU DAS','GEWUSST?',C.CR,C.YE);check(s,.35);pill(s,q(1),'Folgen für mehr Wissen',80,1470,C.OR,C.CR,52);
 const a=P(s,q(1)+.25,.3);c.globalAlpha=a;src.forEach((l,i)=>inter(l,80,1590+i*48,33,C.LB,'left',500));c.globalAlpha=1}
// ---- octopus --------------------------------------------------------------
function tentacle(x0,y0,ang,len,w,t,ph,col,sk,curl=1.6,amp=.35){
 const N=22;let x=x0,y=y0,a=ang,L=[],R=[],mid=[];const st=len/N;
 for(let i=0;i<=N;i++){const u=i/N,ww=w*(1-u*.86);L.push([x+Math.sin(a)*ww,y-Math.cos(a)*ww]);R.push([x-Math.sin(a)*ww,y+Math.cos(a)*ww]);mid.push([x,y,a,ww]);
  a+=(curl*Math.pow(u,1.6)*3.2+amp*Math.sin(t*2.6+ph-u*4.5)*2.2)/N*1.6;x+=Math.cos(a)*st;y+=Math.sin(a)*st}
 poly([...L,...R.reverse()],col);const e=mid[N];circ(e[0],e[1],e[3],col);
 if(sk)for(let i=3;i<N-1;i+=2){const m=mid[i];const sgn=curl>0?1:-1;circ(m[0]-Math.sin(m[2])*m[3]*.42*sgn,m[1]+Math.cos(m[2])*m[3]*.42*sgn,m[3]*.27,sk)}
 return mid}
function octo(x,y,s,t,o={}){const col=o.col||C.BL,dk=o.dk||'#1E45B8',sk=o.sk||C.LB;let arms=[];
 G(()=>{const defs=o.swim?[[-70,1.95,.25],[-48,1.8,.2],[-25,1.7,.12],[-8,1.6,.05],[8,1.54,-.05],[25,1.44,-.12],[48,1.34,-.2],[70,1.2,-.25]]
  :[[-88,2.75,-1.5],[88,.39,1.5],[-70,2.42,-1.35],[70,.72,1.35],[-42,2.05,-1.1],[42,1.09,1.1],[-14,1.75,-.9],[14,1.39,.9]];
  defs.forEach((d,i)=>{const back=i<2||(!o.swim&&i<4);arms.push(tentacle(d[0],o.swim?70:62,d[1],o.swim?330:(i<2?330:i<4?350:300),34,t*(o.sp||1),i*1.3,back?dk:col,sk,o.swim?d[2]:-d[2]*(-1),o.amp??.3))});
  c.beginPath();c.moveTo(-108,90);c.bezierCurveTo(-120,20,-170,-60,-150,-170);c.bezierCurveTo(-130,-300,130,-300,150,-170);c.bezierCurveTo(170,-60,120,20,108,90);c.bezierCurveTo(60,130,-60,130,-108,90);c.fillStyle=col;c.fill();
  if(o.pat)o.pat();
  ell(-70,-205,34,20,sk,-.6);
  const bl=((t%3.1)>2.95)?.1:1;for(const e of[-58,58]){circ(e,10,38,C.CR);ell(e+(o.look||0)*10,12,20,24*bl,C.NV);if(bl==1)circ(e+7+(o.look||0)*10,3,7,C.WH)}
  c.beginPath();c.arc(0,52,20,.3,2.84);c.strokeStyle=C.NV;c.lineWidth=7;c.lineCap='round';c.stroke();
 },x,y,s,o.rot||0,o.sy);return arms}
function bubbles(t,n,x0,x1,y0,y1,col){for(let i=0;i<n;i++){const u=(rnd(i+3)+t*(.09+.08*rnd(i)))%1;c.globalAlpha=.75*Math.sin(u*3.14);c.beginPath();c.arc(lerp(x0,x1,rnd(i+50))+Math.sin(t*2+i)*12,lerp(y1,y0,u),8+rnd(i+20)*14,0,7);c.strokeStyle=col;c.lineWidth=5;c.stroke()}c.globalAlpha=1}
// ---- aurora ----------------------------------------------------------------
function hexA(h,a){const n=parseInt(h.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${a})`}
function aurora(x0,x1,yb,h,t,stops,k=1,wob=40){const st=14;for(let x=x0;x<x1;x+=st){const n=.55+.25*Math.sin(x*.013+t*1.1)+.2*Math.sin(x*.041-t*1.9);const y=yb+Math.sin(x*.006+t*.6)*wob+Math.sin(x*.017-t*.5)*wob*.4,hh=h*(.65+.4*n)*k;
 const g=c.createLinearGradient(0,y,0,y-hh);stops.forEach(q=>g.addColorStop(q[0],hexA(q[1],q[2]*k*(.45+.6*n))));c.fillStyle=g;c.fillRect(x,y-hh,st+.6,hh)}}
// ---- driver ----------------------------------------------------------------
let SC=[],TL=[];const TD=.55;
function drawScene(i,t){const s=t-TL[i].start,cu=TL[i].cues;const q=(k,f=0)=>cu[k][0]+cu[k][1]*f;c.save();SC[i](s,q,t);c.restore()}
function render(t){let i=TL.length-1;while(i>0&&t<TL[i].start)i--;const s=t-TL[i].start;
 if(i>0&&s<TD){drawScene(i-1,t);const e=eio(s/TD);
  if(i%4==3){const r=e*1250;circ(540,960,r+170*Math.sin(3.14*Math.min(1,e*1.1)),TRC[i%3]);c.save();c.beginPath();c.arc(540,960,r,0,7);c.clip();drawScene(i,t);c.restore()}
  else{const L=i%2?1:-1;const reg=k=>{const b=lerp(-420,H+900,k);return L>0?[[0,H+10],[W,H+10],[W,H-b+480],[0,H-b]]:[[0,-10],[W,-10],[W,b-480],[0,b]]};
   poly(reg(Math.min(1,e*1.28)),TRC[i%3]);const r=reg(e);c.save();c.beginPath();r.forEach((p,j)=>j?c.lineTo(...p):c.moveTo(...p));c.closePath();c.clip();drawScene(i,t);c.restore()}
 }else drawScene(i,t)}
const TRC=[C.CR,C.NV,C.YE];
