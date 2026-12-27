// erzeugt europa_karte.js (Länder um Deutschland, dazu Europa/Afrika grob)
const fs=require('fs'),L='./lokal/node_modules/',tj=require(L+'topojson-client');
const f=n=>{const w=JSON.parse(fs.readFileSync(L+'world-atlas/countries-'+n+'.json'));return tj.feature(w,w.objects.countries).features};
const out={};const add=(k,g,min,dg)=>{const P=g.type=='Polygon'?[g.coordinates]:g.coordinates;const r=P.map(p=>p[0]).filter(r=>{const x=r.map(q=>q[0]),y=r.map(q=>q[1]);return (Math.max(...x)-Math.min(...x))*(Math.max(...y)-Math.min(...y))>min}).map(r=>r.map(q=>[+q[0].toFixed(dg),+q[1].toFixed(dg)]));if(r.length)out[k]=(out[k]||[]).concat(r)};
const NAH=['Germany','Austria','Switzerland','France','Italy','Czechia','Poland','Netherlands','Belgium','Luxembourg','Denmark','Slovenia','Hungary','Slovakia','Croatia','Liechtenstein','United Kingdom','Ireland'];
for(const c of f('50m'))if(NAH.includes(c.properties.name))add(c.properties.name,c.geometry,.05,2);
for(const c of f('110m')){const P=c.geometry.type=='Polygon'?[c.geometry.coordinates]:c.geometry.coordinates;for(const p of P){const r=p[0],x=r.reduce((a,q)=>a+q[0],0)/r.length,y=r.reduce((a,q)=>a+q[1],0)/r.length;
 const af=y<37.6&&x>-19&&x<52&&!(x>34.8&&y>11.8&&!['Sudan','Eritrea','Ethiopia','Egypt','Djibouti'].includes(c.properties.name))&&!['Greece','Cyprus','Spain','Italy','N. Cyprus'].includes(c.properties.name);
 if(c.properties.name=='Fiji')continue;if(af)add('_AFRIKA',{type:'Polygon',coordinates:p},0,1);else if(x>-25&&x<45&&y>34&&y<72&&!['Turkey','Syria','Iraq','Iran','Lebanon','Israel','Jordan'].includes(c.properties.name))add('_EUROPA',{type:'Polygon',coordinates:p},0,1)}}
fs.writeFileSync('europa_karte.js','const MAP='+JSON.stringify(out)+';\n');console.log(Object.keys(out).join(),fs.statSync('europa_karte.js').size);
