// STIL: rot
// Neuere Vorlage mit Titelbild: tag0102_s.js (siehe ANLEITUNG.md, Abschnitt Titelbilder)
BADGE='NACHRICHTEN';BADGE2='31.12.';RUHIG=true;ALARM='DAS WICHTIGSTE HEUTE   +++   DONNERSTAG, 31. DEZEMBER';
const IMG={},FOKUS={havanna:[.66,.5,1.5],kiewsky:[.6,.35,1.15],bverfg:[.5,.5,1],zapf:[.5,.5,1],feuerwerk:[.3,.5,1]},NACHWEIS=['Fotos: Wikimedia Commons, zugeschnitten','C. Pirkl, Mark König (CC BY-SA 4.0), G. Radig (CC BY-SA 3.0 DE)','Sasha India (CC BY 2.0)','creativecommons.org/licenses'];window.BEREIT=Promise.all(Object.entries(typeof FOTOS=='undefined'?{}:FOTOS).map(async([k,[s,q]])=>{const i=new Image();i.src=s;await i.decode();IMG[k]=[i,q]}));
function rauch(x,y,t){for(let i=0;i<9;i++){const k=(t*.2+i/9)%1;c.globalAlpha=.45*(1-k)*Math.min(1,k*6);circ(x+Math.sin(i*2+t*.5)*50*k*2+k*90,y-k*520,45+120*k,'#120304')}c.globalAlpha=1}
function kran(x,y,s){G(()=>{rect(-18,-460,36,460,BK);line([[-230,-450],[300,-450]],BK,26);line([[0,-560],[300,-450]],BK,9);line([[0,-560],[-230,-450]],BK,9);line([[230,-450],[230,-300]],BK,6);rect(210,-310,40,34,BK)},x,y,s)}
// Karte im Rahmen: echtes Foto (falls vorhanden) mit langsamer Fahrt, sonst Zeichnung
function karteBild(u,t,k,zeichne){const e=eo(P(u,0,.35)),X=80,Y=500,B=920,H=700;c.save();c.translate((1-e)*1100,0);c.translate(540,850);c.rotate((1-e)*.12);c.translate(-540,-850);
 rect(X+16,Y+18,B,H,'rgba(0,0,0,.55)',34);rect(X-10,Y-10,B+20,H+20,WT,40);c.save();c.beginPath();c.roundRect(X,Y,B,H,30);c.clip();
 if(IMG[k]){const[i,q]=IMG[k],[fx,fy,fz]=FOKUS[k]||[.5,.5,1],z=Math.max(B/i.width,H/i.height)*fz*(1.02+.02*u),w=i.width*z,h=i.height*z;c.drawImage(i,Math.min(X,Math.max(X+B-w,X+B/2-w*fx)),Math.min(Y,Math.max(Y+H-h,Y+H/2-h*fy)),w,h);const g=c.createLinearGradient(0,Y+H-150,0,Y+H);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.8)');c.fillStyle=g;c.fillRect(X,Y+H-150,B,150);inter('Archivfoto: '+q,X+26,Y+H-24,25,WT,'left',600)}
 else{redbg(540,850);zeichne(u,t)}c.restore();c.restore()}
const N=5;function leiste(n,k){for(let i=0;i<N;i++){rect(80+i*186,288,172,14,'rgba(255,255,255,.25)',7);const w=i<n-1?1:i==n-1?k:0;if(w>0)rect(80+i*186,288,172*w,14,WT,7)}}
const thema=(n,titel,k,zeichne,z1,z2)=>{const f=(j)=>(u,t,d,o)=>{redbg(540,1200,'#B5141C','#2A0407');for(let i=0;i<5;i++){c.globalAlpha=.10;poly([[-200+i*330+t*18%330,0],[-60+i*330+t*18%330,0],[-560+i*330+t*18%330,1920],[-700+i*330+t*18%330,1920]],BK);c.globalAlpha=1}
  const v=j?u+9:u;leiste(n,j?.5+.5*P(u,0,d):.5*P(u,0,d));const b=j?1:back(P(u,.05,.3));G(()=>{rect(-52,-62,104,124,WT,20);anton(String(n),0,42,112,'#C9121C','center')},132,390,b);const fs=fit(titel,770,104);anton(titel,214,390+fs*.40,fs,WT);
  karteBild(v,t,k,zeichne);const L=j?z2:z1;L.forEach((l,i)=>big(u,o+.12+i*d*.22,l,1385+i*195,i?190:140,i?WT:'#FFC9C2'))};return z2?[f(0),f(1)]:[f(0)]};
shots([
[(u,t,d,o)=>{redbg(540,900);G(()=>{for(let i=0;i<10;i++){c.globalAlpha=.2;poly([[0,0],[Math.cos(i*.628)*1700,Math.sin(i*.628)*1700],[Math.cos(i*.628+.3)*1700,Math.sin(i*.628+.3)*1700]],BK);c.globalAlpha=1}},540,960,1,t*.3);big(u,.02,'DAS MUSST DU',640,220,WT);big(u,.3,'HEUTE',980,380,BK);big(u,.6,'WISSEN',1310,340,WT)}],
thema(1,'UKRAINE','kiewsky',(u,t)=>{stadt(1130,t);rect(0,1130,1080,90,BK)},['WAFFENRUHE','IN KRAFT'],['SIE SOLL','ZWEI TAGE HALTEN']),
thema(2,'TANKEN','zapf',(u,t)=>{rect(330,640,300,480,BK,24);rect(375,690,210,130,'#FF7A5A',10);line([[630,760],[740,820],[740,1020],[690,1060]],BK,22);rect(280,1110,400,40,BK)},['HEUTE ENDET DER','TANKRABATT'],['ADAC ERWARTET:','ETWA 17 CENT MEHR']),
thema(3,'KUBA','havanna',(u,t)=>{rauch(560,960,t);kran(300,1130,1);kran(780,1130,.85);sea(1170,t)},['KUBA WIDERSPRICHT','TRUMP'],['ES GEBE KEINE','VERHANDLUNGEN']),
thema(4,'KARLSRUHE','bverfg',(u,t)=>{rect(200,700,680,360,BK);for(let i=0;i<7;i++)rect(240+i*90,740,50,280,'#5A070C');rect(140,1060,800,60,BK)},['ASYLKLAGEN','HABEN ERFOLG'],['RECHTSSCHUTZ','WURDE VERLETZT']),
thema(5,'SILVESTER','feuerwerk',(u,t)=>{for(let i=0;i<24;i++)line([[540,820],[540+Math.cos(i*.262)*300,820+Math.sin(i*.262)*300]],i%2?BK:'#FFC9C2',10)},['BERLIN: RUND 5 TONNEN','FEUERWERK BESCHLAGNAHMT'],null),
[(u,t,d,o)=>{redbg(540,900);big(u,o,'GUTEN RUTSCH!',560,260,BK);G(()=>{rect(-330,-90,660,180,BK,40);anton('+ FOLGEN',0,48,130,WT,'center')},540,850,(1+.05*Math.abs(Math.sin(t*8)))*back(P(u,o+.2,.3)));c.globalAlpha=P(u,.3,.3);const z=['Quellen: dpa, ZDF, Tagesspiegel, WiWo, CNN, Handelsblatt','Stand: 31.12.2026, 7:40 Uhr · Mit KI erstellt',...(typeof NACHWEIS=='undefined'?[]:NACHWEIS)];z.forEach((l,i)=>inter(l,540,1130+i*50,i<2?34:28,WT,'center',600));c.globalAlpha=1}]]);
