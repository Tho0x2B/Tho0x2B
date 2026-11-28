/**
 * Original profile illustrations for Tho0x2B.
 * Rebuild: node scripts/generate-visuals.cjs
 * No network, packages, raster images or executable scripts in the generated SVGs.
 */
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'assets/data/spaceship.json'), 'utf8'));
const C = { bg:'#101e35', deep:'#0b1626', panel:'#142842', border:'#315575', cyan:'#73dcd5', blue:'#91bdff', ink:'#f4f8ff', muted:'#afc7e6', faint:'#6e89a9', purple:'#bca9f2' };
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const rect = (x,y,w,h,fill=C.panel,r=10,stroke=C.border,attrs='') => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" '+attrs+'/>';
const line = (d,color=C.border,width=2,attrs='') => '<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round" '+attrs+'/>';
const text = (x,y,value,size=18,color=C.ink,attrs='') => '<text x="'+x+'" y="'+y+'" fill="'+color+'" font-size="'+size+'" '+attrs+'>'+esc(value)+'</text>';
const mono = (x,y,value,size=16,color=C.muted,attrs='') => text(x,y,value,size,color,'class="mono" '+attrs);
const dot = (x,y,r=4,color=C.cyan,attrs='') => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'" '+attrs+'/>';
const wrap = (name,w,h,body,staticMode=false,extraDefs='') => [
 '<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" role="img" aria-labelledby="title desc">',
 '<title id="title">'+esc(name)+'</title>',
 '<desc id="desc">Ilustración técnica del perfil de Thomas Leal Puerta. No representa una captura ni una prueba de hardware.</desc>',
 '<defs><linearGradient id="surface" x2="1" y2="1"><stop stop-color="'+C.bg+'"/><stop offset="1" stop-color="'+C.deep+'"/></linearGradient>',
 '<radialGradient id="halo"><stop stop-color="'+C.cyan+'" stop-opacity=".10"/><stop offset="1" stop-color="'+C.cyan+'" stop-opacity="0"/></radialGradient>',
 '<pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#315575"/></pattern>',
 '<marker id="arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1L7 4L1 7" fill="none" stroke="'+C.cyan+'" stroke-width="1.3"/></marker>',
 extraDefs,'</defs>',
 '<style>text{font-family:Arial,Helvetica,sans-serif}.mono{font-family:Arial,Helvetica,sans-serif;font-weight:500;letter-spacing:.4px}.flow{stroke-dasharray:16 150;animation:flow 7s linear infinite}.flow.alt{animation-delay:-3.5s}.shot{animation:shot 4.6s ease-in-out infinite}.ship{animation:ship 8s ease-in-out infinite}.trace{stroke-dasharray:30 280;animation:trace 6s linear infinite}@keyframes flow{to{stroke-dashoffset:-332}}@keyframes shot{0%,15%{transform:translateY(0)}85%,100%{transform:translateY(-70px)}}@keyframes ship{50%{transform:translateX(12px)}}@keyframes trace{to{stroke-dashoffset:-620}}@media(prefers-reduced-motion:reduce){.flow,.shot,.ship,.trace{animation:none}}'+(staticMode?'.flow,.shot,.ship,.trace{animation:none!important}':'')+'</style>',
 rect(.75,.75,w-1.5,h-1.5,C.bg,16),
 '<rect x="1" y="1" width="'+(w-2)+'" height="'+(h-2)+'" rx="15" fill="url(#grid)" opacity=".38"/>',
 '<g>',body,'</g></svg>\n'
].join('\n');
// Seven visible vertices of an isometric cube, projected from unit 3D coordinates.
const project = ([x,y,z],size) => [(x-z)*Math.sqrt(3)/2*size,((x+z)/2-y)*size];
const cubeVertices = [[0,1,0],[1,1,0],[1,1,1],[0,1,1],[0,0,1],[1,0,1],[1,0,0]];
function mesh(x,y,size=80,triangulate=false) {
 const p=cubeVertices.map(v=>project(v,size));
 const faces=[[0,1,2,3],[3,2,5,4],[2,1,6,5]];
 let s='<g data-object="isometric-cube" transform="translate('+x+' '+y+')">';
 faces.forEach((ids,i)=>{s+='<path d="M'+ids.map(j=>p[j].join(' ')).join('L')+'Z" fill="'+['#1a3d50','#123244','#245466'][i]+'" stroke="'+C.cyan+'" stroke-width="1.8" stroke-linejoin="round"/>';});
 if(triangulate)for(const ids of faces)s+=line('M'+p[ids[0]].join(' ')+'L'+p[ids[2]].join(' '),C.cyan,1,'opacity=".45"');
 return s+'</g>';
}
const wire=(d,color=C.cyan,width=2,attrs='')=>line(d,color,width,'data-connector="true" '+attrs);
function band(index,title,meta,mobile){
 return mono(mobile?24:36,35,index+' / '+title,mobile?14:16,C.cyan)
  +(mobile?'':mono(964,35,meta,15,C.muted,'text-anchor="end"'));
}
function footer(left,right,mobile){
 const width=mobile?420:1000;
 return line('M'+(mobile?24:36)+' 384H'+(width-(mobile?24:36)),C.border,1)
  +text(mobile?24:36,414,left,mobile?15:16,C.muted)
  +(right?text(width-36,414,right,16,C.muted,'text-anchor="end"'):'');
}
function chip(x,y,size=96) {
 let s=rect(x,y,size,size,C.deep,12,C.blue);
 for(let i=0;i<5;i++){
  const at=16+i*(size-32)/4;
  s+=line('M'+(x-8)+' '+(y+at)+'h8 M'+(x+size)+' '+(y+at)+'h8 M'+(x+at)+' '+(y-8)+'v8 M'+(x+at)+' '+(y+size)+'v8',C.blue,1.5);
 }
 for(let r=0;r<3;r++)for(let c=0;c<3;c++)s+=rect(x+23+c*18,y+23+r*18,9,9,r===c?C.cyan:'#2c4664',1,'none');
 return s;
}
function header(mobile,still) {
 if(mobile){
  let b=mono(24,34,'ELECTRÓNICA / SISTEMAS',13,C.cyan);
  b+=text(24,84,'Diseño digital',34,C.ink,'font-weight="700"');
  b+=text(24,119,'VHDL · FPGA · gráficos en C',19,C.muted);
  b+=line('M24 145H396',C.border,1);
  b+=chip(63,185,76)+mesh(308,225,58);
  b+=wire('M139 223H258',C.border,2);
  b+=wire('M139 223H258',C.cyan,2,'class="flow"');
  b+=text(101,302,'LÓGICA DIGITAL',14,C.muted,'text-anchor="middle"');
  b+=text(308,302,'GRÁFICOS 3D',14,C.muted,'text-anchor="middle"');
  b+=line('M24 324H396',C.border,1);
  b+=text(24,350,'Descripción de hardware y geometría en C',15,C.muted);
  return wrap('Diseño digital: VHDL, FPGA y gráficos en C',420,374,b,still);
 }
 let b='<ellipse cx="760" cy="160" rx="235" ry="150" fill="url(#halo)"/>';
 b+=mono(36,40,'ELECTRÓNICA / SISTEMAS',15,C.cyan);
 b+=text(36,127,'Diseño digital',54,C.ink,'font-weight="700" letter-spacing="-1"');
 b+=text(39,173,'VHDL · FPGA · C',27,C.cyan);
 b+=text(39,216,'Descripción de hardware.',21,C.muted);
 b+=text(39,246,'Geometría y visualización en código.',21,C.muted);
 b+=line('M39 276H464',C.border,1);
 b+=text(39,311,'Thomas Leal Puerta',16,C.muted);
 b+=chip(558,118,92)+mesh(856,165,77);
 b+=wire('M650 164H789',C.border,2);
 b+=wire('M650 164H789',C.cyan,2,'class="flow"');
 b+=wire('M519 140H558 M519 186H558',C.border,2);
 b+=dot(519,140,3,C.cyan)+dot(519,186,3,C.blue);
 b+=text(604,270,'LÓGICA DIGITAL',15,C.muted,'text-anchor="middle"');
 b+=text(856,270,'GRÁFICOS 3D',15,C.muted,'text-anchor="middle"');
 b+=line('M520 293H964',C.border,1);
 b+=text(520,318,'BINARIO',13,C.cyan)+text(964,318,'TRIÁNGULOS / STL',13,C.cyan,'text-anchor="end"');
 return wrap('Diseño digital: VHDL, FPGA y gráficos en C',1000,344,b,still);
}
const segments={a:[10,0,34,7],b:[45,9,7,34],c:[45,52,7,34],d:[10,88,34,7],e:[2,52,7,34],f:[2,9,7,34],g:[10,44,34,7]};
const digitMap={7:'abc',2:'abged'};
function digit(value,x,y,scale=1){
 return '<g transform="translate('+x+' '+y+') scale('+scale+')">'+Object.entries(segments).map(([k,a])=>rect(...a,digitMap[value].includes(k)?C.cyan:'#223b53',2,'none')).join('')+'</g>';
}
function input(label,value,x,y,width=224) {
 const bits=value.toString(2).padStart(4,'0');
 const step=width<200?35:42,cell=width<200?27:32;
 return rect(x,y,width,84,C.deep,10)+text(x+16,y+25,label+' = '+value,18,C.ink,'font-weight="600"')
  +Array.from(bits).map((b,i)=>rect(x+16+i*step,y+39,cell,29,b==='1'?'#215155':C.panel,4,b==='1'?C.cyan:C.border)
   +text(x+16+i*step+cell/2,y+59,b,17,b==='1'?C.cyan:C.muted,'text-anchor="middle"')).join('');
}
function calculator(mobile,still){
 let b=band('01','ARITMÉTICA COMBINACIONAL','VHDL',mobile);
 if(mobile){
  b+=input('A',8,24,71,172)+input('B',9,224,71,172);
  b+=wire('M110 155V184H84V217 M310 155V198H132V217',C.border,2);
  b+=wire('M110 155V184H84V217 M310 155V198H132V217',C.cyan,2,'class="flow"');
  b+=rect(24,219,166,142,C.deep,10)+text(107,251,'SelOp = 00',16,C.muted,'text-anchor="middle"');
  b+=text(107,307,'8 × 9',36,C.ink,'text-anchor="middle" font-weight="600"');
  b+=text(107,339,'MULTIPLICAR',13,C.cyan,'text-anchor="middle"');
  b+=wire('M191 290H229',C.cyan,2,'marker-end="url(#arrow)"');
  b+=rect(230,219,166,142,C.deep,10)+digit(7,256,237,.8)+digit(2,319,237,.8);
  b+=text(313,339,'RESULTADO',13,C.muted,'text-anchor="middle"');
  b+=footer('4 bits · conversión a BCD · sin reloj','',true);
  return wrap('Calculadora: operandos binarios 8 y 9, multiplicación y resultado 72',420,440,b,still);
 }
 b+=input('A',8,36,112)+input('B',9,36,230);
 b+=wire('M260 154H306L338 180H374 M260 272H306L338 242H374',C.border,2);
 b+=wire('M260 154H306L338 180H374 M260 272H306L338 242H374',C.cyan,2,'class="flow"');
 b+=rect(376,112,220,202,C.deep,12);
 b+=text(486,150,'UNIDAD ARITMÉTICA',16,C.muted,'text-anchor="middle"');
 b+=text(486,222,'8 × 9',48,C.ink,'text-anchor="middle" font-weight="600"');
 b+=text(486,282,'SelOp = 00',17,C.cyan,'text-anchor="middle"');
 b+=wire('M596 213H622 M688 213H716',C.cyan,2,'marker-end="url(#arrow)"');
 b+=rect(626,185,60,56,C.panel,8)+text(656,219,'BCD',16,C.ink,'text-anchor="middle"');
 b+=rect(718,112,246,202,C.deep,12)+digit(7,767,143,1.1)+digit(2,850,143,1.1);
 b+=text(841,282,'SIETE SEGMENTOS',15,C.muted,'text-anchor="middle"');
 b+=footer('4 bits por operando','8 × 9 = 72 · SIN RELOJ',false);
 return wrap('Calculadora: operandos binarios 8 y 9, multiplicación y resultado 72',1000,440,b,still);
}
function spriteSymbol(){
 assert.equal(data.width,40);assert.equal(data.height,40);assert.equal(data.rows.length,40);
 const colors = new Map();
 data.rows.forEach((row,y)=>{
  const pixels=row.split(' ');assert.equal(pixels.length,40);
  let x=0;
  while(x<40){
   const color=pixels[x];assert.match(color,/^[0-9a-f]{3}$/);
   let end=x+1;while(end<40&&pixels[end]===color)end++;
   if(color!=='000')colors.set(color,(colors.get(color)||'')+'M'+x+' '+y+'h'+(end-x)+'v1H'+x+'Z');
   x=end;
  }
 });
 return '<g id="spaceship" shape-rendering="crispEdges">'+Array.from(colors).map(([color,d])=>'<path fill="#'+Array.from(color).map(v=>v+v).join('')+'" d="'+d+'"/>').join('')+'</g>';
}
function useSprite(x,y,scale=1,rotation=0){
 return '<g transform="translate('+x+' '+y+') scale('+scale+')"><g transform="rotate('+rotation+' 20 20)"><use href="#spaceship"/></g></g>';
}
function scene(mobile){
 const w=mobile?372:928,h=mobile?280:278;
 let s=rect(0,0,w,h,'#07111e',10,C.border);
 for(let i=0;i<62;i++){
  const x=12+(i*173)%(w-24),y=44+(i*107)%(h-57);
  s+=dot(x,y,i%9===0?1.6:.8,i%4===0?C.muted:'#385578','opacity=".6"');
 }
 s+=text(15,26,'HP',13,C.muted);
 for(let i=0;i<5;i++)s+=rect(43+i*17,15,11,9,'#408b87',1,'none');
 if(mobile){
  s+=useSprite(58,204,1.5)+useSprite(270,44,1.2,180)+useSprite(168,114,1.2,90)+useSprite(304,206,1.2,180);
  s+='<g class="shot">'+rect(86,168,3,14,C.purple,1,'none')+rect(86,137,3,9,C.purple,1,'none')+'</g>';
  s+=rect(290,112,3,12,C.purple,1,'none');
 }else{
  s+=useSprite(151,174,2.05)+useSprite(624,38,1.65,180)+useSprite(423,128,1.65,90)+useSprite(812,185,1.65,180);
  s+='<g class="shot">'+rect(190,147,4,17,C.purple,1,'none')+rect(190,115,4,12,C.purple,1,'none')+'</g>';
  s+=rect(655,127,4,15,C.purple,1,'none')+rect(843,157,4,15,C.purple,1,'none');
 }
 return s;
}
function game(mobile,still){
 let b=band('02','VIDEOJUEGO EN VHDL','SPRITES DEL PROYECTO',mobile);
 b+='<g transform="translate('+(mobile?'24 70':'36 70')+')">'+scene(mobile)+'</g>';
 if(mobile){
  b+=text(24,373,'PS/2  →  estados  →  video VGA',17,C.muted);
  b+=footer('800 × 600 · RGB de 12 bits','',true);
 }else b+=footer('PS/2 → estados → video VGA','800 × 600 · RGB de 12 bits',false);
 return wrap('Videojuego en VHDL: composición con el sprite original, tres enemigos y disparos',mobile?420:1000,440,b,still,spriteSymbol());
}
function rayScene(mobile=false){
 const b=[];
 if(mobile){
  b.push(dot(44,214,5,C.blue));
  b.push(wire('M44 214L121 168V253Z',C.blue,1.5,'opacity=".6"'));
  b.push(wire('M121 168V253',C.muted,2));
  b.push(mesh(307,212,60,true));
  const hit=project([.5,.5,1],60);
  const x=307+hit[0],y=212+hit[1];
  b.push(wire('M44 214L'+x+' '+y,C.cyan,2));
  b.push(wire('M44 214L'+x+' '+y,C.ink,2,'class="trace"'));
  b.push(dot(x,y,4,C.ink));
  b.push(wire('M'+x+' '+y+'l-40 23',C.cyan,2,'marker-end="url(#arrow)"'));
  b.push(text(44,299,'CÁMARA',13,C.muted,'text-anchor="middle"'));
  b.push(text(121,147,'PÍXEL',13,C.muted,'text-anchor="middle"'));
  b.push(text(201,291,'NORMAL',13,C.cyan,'text-anchor="middle"'));
  b.push(text(307,319,'MALLA STL',13,C.muted,'text-anchor="middle"'));
 }else{
  b.push(dot(126,207,6,C.blue));
  b.push(wire('M126 207L316 134V301Z',C.blue,1.5,'opacity=".6"'));
  b.push(wire('M316 134V301',C.muted,2));
  b.push(mesh(823,206,88,true));
  const hit=project([.5,.5,1],88);
  const x=823+hit[0],y=206+hit[1];
  b.push(wire('M126 207L'+x+' '+y,C.cyan,2));
  b.push(wire('M126 207L'+x+' '+y,C.ink,2,'class="trace"'));
  b.push(dot(x,y,5,C.ink));
  b.push(wire('M'+x+' '+y+'l-61 35',C.cyan,2,'marker-end="url(#arrow)"'));
  b.push(text(126,334,'CÁMARA',15,C.muted,'text-anchor="middle"'));
  b.push(text(316,110,'PLANO DE IMAGEN',15,C.muted,'text-anchor="middle"'));
  b.push(text(528,188,'RAYO',15,C.cyan,'text-anchor="middle"'));
  b.push(text(690,306,'NORMAL',15,C.cyan,'text-anchor="middle"'));
  b.push(text(823,334,'MALLA STL',15,C.muted,'text-anchor="middle"'));
 }
 return b.join('');
}
function renderer(mobile,still){
 let b=band('03','RENDERIZADO EN C','INTERSECCIÓN RAYO–TRIÁNGULO',mobile)+rayScene(mobile);
 b+=footer(mobile?'STL binario · luz difusa · PPM 512 × 512':'STL binario · iluminación difusa',mobile?'':'CPU → PPM de 512 × 512',mobile);
 return wrap('Renderizador en C: cámara, rayo y cubo triangulado con normal de superficie',mobile?420:1000,440,b,still);
}
const renderers={header,calculator,game,renderer};
const generated=[];
for(const [name,build] of Object.entries(renderers)){
 for(const mobile of [false,true])for(const still of [false,true]){
  const filename=name+(mobile?'-mobile':'')+(still?'-static':'')+'.svg';
  const svg=build(mobile,still);
  assert(!/<script|<foreignObject|<image\b|\son[a-z]+\s*=/i.test(svg),'Unexpected active/external content');
  const file=path.join(root,'assets',filename);
  if(process.argv.includes('--check')){
   assert.equal(fs.readFileSync(file,'utf8').replaceAll('\r\n','\n'),svg,filename+' needs rebuilding');
  }else{
   fs.writeFileSync(file,svg,'utf8');
  }
  generated.push({file:filename,bytes:Buffer.byteLength(svg)});
 }
}
console.log(JSON.stringify({mode:process.argv.includes('--check')?'check':'generate',files:generated},null,2));
