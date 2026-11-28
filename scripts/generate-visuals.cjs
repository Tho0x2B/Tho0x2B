/**
 * Original profile illustrations for Tho0x2B.
 * Rebuild: node scripts/generate-visuals.cjs
 * No network, packages, raster images, fonts or scripts in the generated SVGs.
 */
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'assets/data/spaceship.json'), 'utf8'));
const C = { bg:'#101e35', deep:'#081323', panel:'#142842', border:'#315575', cyan:'#73dcd5', blue:'#91bdff', ink:'#f4f8ff', muted:'#afc7e6', faint:'#6e89a9', purple:'#bca9f2' };
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const n = value => Number(value.toFixed(2));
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
 '<pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">'+line('M28 0H0V28','#34506e',.6)+'</pattern>',
 '<marker id="arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1L7 4L1 7" fill="none" stroke="'+C.cyan+'" stroke-width="1.3"/></marker>',
 extraDefs,'</defs>',
 '<style>text{font-family:"Segoe UI",Arial,Helvetica,sans-serif}.mono{font-family:Consolas,Menlo,monospace}.flow{stroke-dasharray:16 150;animation:flow 7s linear infinite}.flow.alt{animation-delay:-3.5s}.shot{animation:shot 4.6s ease-in-out infinite}.ship{animation:ship 8s ease-in-out infinite}.trace{stroke-dasharray:30 280;animation:trace 6s linear infinite}@keyframes flow{to{stroke-dashoffset:-332}}@keyframes shot{0%,15%{transform:translateY(0)}85%,100%{transform:translateY(-130px)}}@keyframes ship{50%{transform:translateX(12px)}}@keyframes trace{to{stroke-dashoffset:-620}}@media(prefers-reduced-motion:reduce){.flow,.shot,.ship,.trace{animation:none}}'+(staticMode?'.flow,.shot,.ship,.trace{animation:none!important}':'')+'</style>',
 rect(.75,.75,w-1.5,h-1.5,'url(#surface)',16),
 '<rect x="1" y="1" width="'+(w-2)+'" height="'+(h-2)+'" rx="15" fill="url(#grid)" opacity=".18"/>',
 '<g>',body,'</g></svg>\n'
].join('\n');
function mesh(x,y,scale=1) {
 const p = [[-90,-15],[-18,-84],[80,-43],[111,42],[22,97],[-85,66],[-7,15]];
 const faces = [[0,1,6],[1,2,6],[2,3,6],[3,4,6],[4,5,6],[5,0,6]];
 return '<g transform="translate('+x+' '+y+') scale('+scale+')">'+faces.map((ids,i)=>'<path d="M'+ids.map(j=>p[j].join(' ')).join('L')+'Z" fill="'+[C.panel,'#1b3b54','#224d60','#194553','#173345','#11283c'][i]+'" stroke="'+C.cyan+'" stroke-opacity=".75" stroke-width="1.5"/>').join('')+p.map(a=>dot(a[0],a[1],2.4,C.cyan)).join('')+'</g>';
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
 if(mobile) {
  let b=mono(24,35,'THO0x2B / DISEÑO DIGITAL',14,C.cyan);
  b+=text(24,79,'Del bit a la imagen.',31,C.ink,'font-weight="700" letter-spacing="-1"');
  b+=text(24,110,'VHDL · FPGA · gráficos en C',18,C.muted);
  b+=line('M24 141H396',C.border,1);
  b+=chip(60,188,96)+mesh(314,235,.70);
  b+=line('M156 226H191L214 210H246',C.border,2);
  b+=line('M156 226H191L214 210H246',C.cyan,2,'class="flow"');
  b+=mono(68,314,'LÓGICA',14,C.muted)+mono(270,314,'GEOMETRÍA',14,C.muted);
  b+=line('M24 340H396',C.border,1);
  b+=mono(24,367,'DESCRIBIR · CONSTRUIR · VISUALIZAR',13,C.muted);
  return wrap('Del bit a la imagen: diseño digital y gráficos en C',420,392,b,still);
 }
 let b='<ellipse cx="770" cy="174" rx="240" ry="170" fill="url(#halo)"/>';
 b+=mono(38,43,'THO0x2B / DISEÑO DIGITAL',16,C.cyan);
 b+=text(36,116,'Del bit',56,C.ink,'font-weight="700" letter-spacing="-2"');
 b+=text(36,181,'a la imagen.',56,C.ink,'font-weight="700" letter-spacing="-2"');
 b+=text(39,228,'VHDL · FPGA · computación gráfica en C',20,C.muted);
 b+=line('M39 263H464',C.border,1);
 b+=mono(39,296,'DESCRIBIR · CONSTRUIR · VISUALIZAR',14,C.muted);
 b+=chip(580,118,96)+mesh(844,161,.95);
 b+=line('M530 94H553L580 126 M530 245H554L580 207 M676 156H724L750 143H770',C.border,2);
 b+=line('M530 94H553L580 126 M676 156H724L750 143H770',C.cyan,2,'class="flow"');
 b+=line('M530 245H554L580 207',C.blue,2,'class="flow alt"');
 b+=mono(587,253,'LÓGICA',14,C.muted)+mono(790,283,'GEOMETRÍA',14,C.muted);
 b+=dot(530,94,3,C.blue)+dot(530,245,3,C.cyan);
 return wrap('Del bit a la imagen: diseño digital y gráficos en C',1000,330,b,still);
}
const segments={a:[10,0,34,7],b:[45,9,7,34],c:[45,52,7,34],d:[10,88,34,7],e:[2,52,7,34],f:[2,9,7,34],g:[10,44,34,7]};
const digitMap={7:'abc',2:'abged'};
function digit(value,x,y,scale=1){
 return '<g transform="translate('+x+' '+y+') scale('+scale+')">'+Object.entries(segments).map(([k,a])=>rect(...a,digitMap[value].includes(k)?C.cyan:'#223b53',2,'none')).join('')+'</g>';
}
function input(label,value,x,y,width=206){
 const bits=value.toString(2).padStart(4,'0');
 return rect(x,y,width,84,C.deep,10)+mono(x+16,y+25,label+' = '+value,18,C.ink)
 +Array.from(bits).map((b,i)=>rect(x+16+i*39,y+38,31,29,b==='1'?'#215155':'#14273e',5,b==='1'?C.cyan:C.border)+mono(x+31.5+i*39,y+59,b,17,b==='1'?C.cyan:C.muted,'text-anchor="middle"')).join('');
}
function calculator(mobile,still){
 let b;
 if(mobile){
  b=mono(22,33,'01 / LÓGICA COMBINACIONAL',15,C.cyan);
  b+=input('A',8,22,59,180)+input('B',9,218,59,180);
  b+=line('M112 143V177H105V207 M308 143V177H105',C.border,2);
  b+=line('M112 143V177H105V207 M308 143V177H105',C.cyan,2,'class="flow"');
  b+=rect(22,207,166,157,C.panel,12)+mono(105,235,'SelOp = 00',17,C.muted,'text-anchor="middle"');
  b+=text(105,293,'8 × 9',36,C.ink,'text-anchor="middle" font-weight="600"')+mono(105,336,'MULTIPLICAR',14,C.cyan,'text-anchor="middle"');
  b+=line('M188 282H231',C.border,2)+line('M188 282H231',C.cyan,2,'class="flow" marker-end="url(#arrow)"');
  b+=rect(232,207,166,157,C.deep,12)+digit(7,260,226,.85)+digit(2,320,226,.85);
  b+=mono(315,336,'BCD → DISPLAY',13,C.muted,'text-anchor="middle"');
  b+=line('M22 391H398',C.border,1)+mono(22,420,'8 × 9 = 72 · SIN RELOJ',16,C.muted);
  return wrap('Calculadora: operandos binarios 8 y 9, multiplicación y resultado 72',420,446,b,still);
 }
 b=mono(30,36,'01 / LÓGICA COMBINACIONAL',16,C.cyan);
 b+=mono(968,36,'VHDL · 4 BITS POR OPERANDO',14,C.muted,'text-anchor="end"');
 b+=input('A',8,30,65,226)+input('B',9,30,170,226);
 b+=line('M256 107H289L322 131H352 M256 212H289L322 188H352',C.border,2.5);
 b+=line('M256 107H289L322 131H352 M256 212H289L322 188H352',C.cyan,2.5,'class="flow"');
 b+=rect(354,65,242,189,C.panel,12)+mono(475,101,'SelOp = 00',17,C.muted,'text-anchor="middle"');
 b+=text(475,166,'8 × 9',48,C.ink,'text-anchor="middle" font-weight="600"');
 b+=mono(475,219,'MULTIPLICAR',15,C.cyan,'text-anchor="middle"');
 b+=line('M596 159H700',C.border,2.5)+line('M596 159H700',C.cyan,2.5,'class="flow" marker-end="url(#arrow)"');
 b+=mono(649,134,'BCD',15,C.muted,'text-anchor="middle"');
 b+=rect(704,65,266,189,C.deep,12)+digit(7,761,92,1.15)+digit(2,847,92,1.15);
 b+=mono(837,235,'SIETE SEGMENTOS',14,C.muted,'text-anchor="middle"');
 b+=line('M30 280H970',C.border,1)+mono(30,310,'BINARIO → ARITMÉTICA → BCD → DISPLAY',15,C.muted)+mono(968,310,'SIN RELOJ',14,C.cyan,'text-anchor="end"');
 return wrap('Calculadora: operandos binarios 8 y 9, multiplicación y resultado 72',1000,337,b,still);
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
function scene(){
 let s=rect(0,0,800,600,'#030911',10,'#36536f');
 for(let i=0;i<55;i++){
  const x=18+(i*173)%762,y=52+(i*107)%520;
  s+=dot(x,y,i%7===0?1.8:1,i%4===0?C.muted:'#385578','opacity=".65"');
 }
 s+=mono(24,34,'HP',20,C.muted);
 for(let i=0;i<5;i++)s+=rect(70+i*26,20,17,14,'#408b87',2,'none');
 s+='<g class="ship">'+useSprite(178,426,2)+'</g>';
 s+=useSprite(565,84,1.5,180)+useSprite(378,205,1.5,90)+useSprite(635,333,1.5,180);
 s+='<g class="shot">'+rect(214,355,5,20,C.purple,2,'none')+rect(214,302,5,14,C.purple,2,'none')+'</g>';
 s+=rect(590,201,5,17,C.purple,2,'none')+rect(660,443,5,17,C.purple,2,'none');
 return s;
}
function node(x,y,w,title,sub){
 return rect(x,y,w,63,C.panel,9)+mono(x+15,y+25,title,18,C.ink)+text(x+15,y+47,sub,15,C.muted);
}
function game(mobile,still){
 let b;
 if(mobile){
  b=mono(22,32,'02 / VIDEOJUEGO EN VHDL',15,C.cyan);
  b+='<g transform="translate(22 53) scale(.47)">'+scene()+'</g>';
  b+=mono(22,365,'PS/2',17,C.ink)+mono(172,365,'ESTADOS',17,C.ink)+mono(347,365,'VGA',17,C.ink);
  b+=line('M82 359H145 M254 359H325',C.cyan,1.5,'marker-end="url(#arrow)"');
  b+=text(22,393,'800 × 600 · RGB de 12 bits',17,C.muted);
  b+=line('M22 414H398',C.border,1)+text(22,440,'Escena ilustrativa con el sprite del código',14,C.muted);
  return wrap('Videojuego en VHDL: composición con el sprite original, tres enemigos y disparos',420,462,b,still,spriteSymbol());
 }
 b=mono(30,36,'02 / VIDEOJUEGO EN VHDL',16,C.cyan)+mono(970,36,'800 × 600 · RGB / 12 BITS',14,C.muted,'text-anchor="end"');
 b+='<g transform="translate(30 60) scale(.68)">'+scene()+'</g>';
 b+=mono(623,88,'DEL TECLADO AL PÍXEL',18,C.cyan);
 b+=node(623,113,345,'PS/2','Entrada de teclado');
 b+=line('M796 177V201',C.cyan,1.5,'marker-end="url(#arrow)"');
 b+=node(623,208,345,'Game','Estados · movimiento · colisiones');
 b+=line('M796 272V296',C.cyan,1.5,'marker-end="url(#arrow)"');
 b+=node(623,303,345,'PixelGenerate','Sprites · color · video VGA');
 b+=text(623,411,'1 jugador / 3 enemigos',19,C.ink);
 b+=text(623,439,'Sprite de ImagePackage.vhd',15,C.muted);
 b+=line('M30 487H970',C.border,1)+text(30,513,'Composición ilustrativa con recursos del proyecto; no es una captura de funcionamiento.',14,C.muted);
 return wrap('Videojuego en VHDL: composición con el sprite original, tres enemigos y disparos',1000,535,b,still,spriteSymbol());
}
function rayScene(mobile=false){
 const b=[];
 if(mobile){
  b.push(dot(49,151,5,C.blue));
  b.push(line('M49 151L137 95V205Z',C.blue,1.5,'opacity=".6"'));
  b.push(line('M137 95V205',C.muted,3));
  b.push(mesh(290,153,.60));
  b.push(line('M49 151H285',C.cyan,2));
  b.push(line('M49 151H285',C.ink,2,'class="trace"'));
  b.push(dot(285,151,5,C.ink));
  b.push(line('M285 151L246 75',C.cyan,2,'marker-end="url(#arrow)"'));
  b.push(mono(24,237,'CÁMARA',15,C.muted),mono(128,75,'PÍXEL',14,C.muted),mono(270,237,'MALLA STL',15,C.muted),mono(225,59,'NORMAL',13,C.cyan));
 }else{
  b.push(dot(128,151,6,C.blue),line('M128 151L316 71V231Z',C.blue,1.5,'opacity=".6"'),line('M316 71V231',C.muted,3));
  b.push(mesh(757,153,1.0));
  b.push(line('M128 151H750',C.cyan,2.3),line('M128 151H750',C.ink,2.3,'class="trace"'),dot(750,151,5,C.ink));
  b.push(line('M750 151L698 48',C.cyan,2,'marker-end="url(#arrow)"'));
  b.push(mono(86,268,'CÁMARA',16,C.muted),mono(267,51,'PLANO DE IMAGEN',14,C.muted),mono(472,130,'RAYO',16,C.cyan),mono(705,294,'MALLA STL',16,C.muted),mono(640,28,'NORMAL',14,C.cyan));
 }
 return b.join('');
}
function renderer(mobile,still){
 if(mobile){
  let b=mono(22,32,'03 / RENDERIZADO EN C',15,C.cyan);
  b+='<g transform="translate(10 54)">'+rayScene(true)+'</g>';
  b+=line('M22 321H398',C.border,1);
  b+=mono(22,353,'INTERSECCIÓN RAYO–TRIÁNGULO',16,C.ink);
  b+=text(22,383,'STL binario · iluminación difusa',17,C.muted);
  b+=text(22,413,'CPU → imagen PPM de 512 × 512',17,C.muted);
  return wrap('Renderizador en C: cámara, rayo, intersección con malla STL y normal de superficie',420,439,b,still);
 }
 let b=mono(30,36,'03 / RENDERIZADO EN C',16,C.cyan)+mono(970,36,'CPU · SIN BIBLIOTECAS GRÁFICAS',14,C.muted,'text-anchor="end"');
 b+='<g transform="translate(0 53)">'+rayScene()+'</g>';
 b+=line('M30 368H970',C.border,1);
 b+=mono(30,400,'STL BINARIO',16,C.muted)+mono(350,400,'ILUMINACIÓN DIFUSA',16,C.muted)+mono(970,400,'PPM / 512 × 512',16,C.muted,'text-anchor="end"');
 return wrap('Renderizador en C: cámara, rayo, intersección con malla STL y normal de superficie',1000,426,b,still);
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
