// STIL: rot
BADGE='NACHRICHTEN';BADGE2='2.1.';RUHIG=true;ALARM='DAS WICHTIGSTE HEUTE   +++   SAMSTAG, 2. JANUAR';
const IMG={},FOKUS={teheran:[.5,.5,1],kiew:[.5,.5,1],zapf:[.5,.4,1],berge:[.5,.5,1],lng:[.5,.5,1]},NACHWEIS=['Fotos: Wikimedia Commons, zugeschnitten','Morteza Jrk (CC BY-SA 4.0)','Sasha India (CC BY 2.0), Rhetos (CC0)','creativecommons.org/licenses'];window.BEREIT=Promise.all(Object.entries(typeof FOTOS=='undefined'?{}:FOTOS).map(async([k,[s,q]])=>{const i=new Image();i.src=s;await i.decode();IMG[k]=[i,q]}));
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
thema(1,'IRAN','teheran',(u,t)=>{stadt(1130,t);rect(0,1130,1080,90,BK)},['USA UND ISRAEL','GREIFEN AN'],['IRAN FEUERT RAKETEN','AUF ISRAEL']),
thema(2,'UKRAINE','kiew',(u,t)=>{stadt(1130,t);rect(0,1130,1080,90,BK)},['WAFFENRUHE','IST VORBEI'],['WIEDER','LUFTALARM']),
thema(3,'TANKEN','zapf',(u,t)=>{rect(360,620,300,470,BK,30);rect(400,670,220,130,'#FFC9C2',14);line([[660,760],[740,800],[740,980],[700,1000]],BK,22);rect(300,1080,420,26,BK)},['RUND 17 CENT','TEURER'],['AB MITTWOCH:','PREISDECKEL']),
thema(4,'KASCHMIR','berge',(u,t)=>{berge(1130,BK,1.1,3);rect(0,1120,1080,100,BK)},['LAWINEN:','DUTZENDE TOTE'],null),
thema(5,'ENERGIE','lng',(u,t)=>{sea(1060,t);poly([[200,960],[880,960],[820,1080],[260,1080]],BK);for(let i=0;i<4;i++)circ(330+i*125,950,62,'#FFC9C2')},['EU VERBIETET','RUSSISCHES FLÜSSIGGAS'],null),
[(u,t,d,o)=>{redbg(540,900);big(u,o,'BLEIB DRAN!',560,260,BK);G(()=>{rect(-330,-90,660,180,BK,40);anton('+ FOLGEN',0,48,130,WT,'center')},540,850,(1+.05*Math.abs(Math.sin(t*8)))*back(P(u,o+.2,.3)));c.globalAlpha=P(u,.3,.3);const z=['Quellen: ZDF, dpa, ADAC, Stuttgarter Zeitung, Euronews','Stand: 2.1.2027, 7:45 Uhr · Mit KI erstellt',...(typeof NACHWEIS=='undefined'?[]:NACHWEIS)];z.forEach((l,i)=>inter(l,540,1130+i*50,i<2?34:28,WT,'center',600));c.globalAlpha=1}]]);

// Titelbild für das TikTok-Profil: Foto der wichtigsten Meldung, Datum und Schlagzeile (wichtige Teile zwischen y 250 und 1650)
const TITEL_TAG={foto:'teheran',datum:'2. JANUAR',z1:'USA UND ISRAEL',z2:'GREIFEN IRAN AN'};
function TITELBILD(){const T=TITEL_TAG;redbg(540,700);if(IMG[T.foto]){const[i,q]=IMG[T.foto],z=Math.max(1080/i.width,1000/i.height);c.save();c.beginPath();c.rect(0,0,1080,1000);c.clip();c.drawImage(i,540-i.width*z/2,500-i.height*z/2,i.width*z,i.height*z);const g=c.createLinearGradient(0,350,0,1000);g.addColorStop(0,'rgba(28,2,4,0)');g.addColorStop(1,'rgba(28,2,4,1)');c.fillStyle=g;c.fillRect(0,0,1080,1000);c.restore();inter('Archivfoto: '+q,1040,60,24,WT,'right',600)}
 const u=c.createLinearGradient(0,1000,0,1920);u.addColorStop(0,'#1C0204');u.addColorStop(1,'#8E0A12');c.fillStyle=u;c.fillRect(0,999,1080,921);
 rect(80,290,500,130,'#F0202A',18);anton(T.datum,330,395,fit(T.datum,440,110),WT,'center');
 const a=fit(T.z1,920,230),b=fit(T.z2,920,260);anton(T.z1,540,1080,a,WT,'center');anton(T.z2,540,1110+b,b,'#FF8A7A','center');
 rect(80,1400,920,170,WT,20);anton('DAS MUSST DU HEUTE WISSEN',540,1400+85+fit('DAS MUSST DU HEUTE WISSEN',850,130)*.4,fit('DAS MUSST DU HEUTE WISSEN',850,130),'#C9121C','center')}
