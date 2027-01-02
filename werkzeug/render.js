const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process');
const [,,k,mode,a,b,out]=process.argv;const b64=f=>fs.readFileSync(f).toString('base64');const F='lokal/node_modules/';
(async()=>{const br=await chromium.launch();const pg=await br.newPage({viewport:{width:400,height:400}});pg.on('pageerror',e=>{console.log('ERR',e.message);process.exit(1)});
await pg.setContent('<canvas id=c width=1080 height=1920></canvas>');
await pg.evaluate(async([x,y])=>{for(const[n,d,o]of[['Anton',x,{}],['Inter',y,{weight:'100 900'}]]){const f=new FontFace(n,`url(data:font/woff2;base64,${d})`,o);await f.load();document.fonts.add(f)}},[b64(F+'@fontsource/anton/files/anton-latin-400-normal.woff2'),b64(F+'@fontsource-variable/inter/files/inter-latin-wght-normal.woff2')]);
await pg.addScriptTag({content:fs.readFileSync('engine.js')+'\n'+fs.readFileSync(k+'.js')+`\nTL=${fs.readFileSync(k+'.json')};c=document.getElementById('c').getContext('2d',{willReadFrequently:true});window.fr=(t,titel)=>{if(titel&&typeof TITELBILD=='function')TITELBILD();else render(t);return document.getElementById('c').toDataURL('image/jpeg',.96).slice(23)};window.TLL=TL`});
await pg.evaluate(()=>window.BEREIT);
const get=(t,titel=false)=>pg.evaluate(([t,x])=>fr(t,x),[t,titel]).then(s=>Buffer.from(s,'base64'));
// Titelbild: TikTok nimmt das erste Bild. Darum zeigen die ersten 3 Bilder das fertige Bild am Ende des ersten Satzes (oder TITELBILD() aus NAME_s.js)
const tl0=JSON.parse(fs.readFileSync(k+'.json')),TB=process.env.TITEL?+process.env.TITEL:(tl0[0].cues.length>1?tl0[0].cues[1][0]+tl0[0].start:tl0[1].start)-.15;
if(mode=='titel'){fs.mkdirSync('sh',{recursive:true});fs.writeFileSync(`sh/titel_${k}.jpg`,await get(TB,true));console.log('Titelbild bei',TB.toFixed(2));await br.close();return}
if(mode=='shots'){const tl=JSON.parse(fs.readFileSync(k+'.json'));fs.mkdirSync('sh',{recursive:true});let n=0;for(let i=0;i<tl.length;i++){const e=i+1<tl.length?tl[i+1].start:+fs.readFileSync(k+".T"),d=e-tl[i].start;for(const f of[.3,.62,.93]){fs.writeFileSync(`sh/${k}_${String(n++).padStart(2,'0')}.jpg`,await get(tl[i].start+d*f))}}}
else{const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-preset','fast','-crf','17','-threads','1',out],{stdio:['pipe','inherit','inherit']});
for(let i=+a;i<+b;i++){if(!ff.stdin.write(await(i<3?get(TB,true):get(i/30))))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r))}
await br.close()})();
