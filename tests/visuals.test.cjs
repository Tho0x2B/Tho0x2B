const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const names=['header','calculator','game','renderer'];
test('generated illustrations are reproducible without network or packages',()=>{
 execFileSync(process.execPath,[path.join(root,'scripts/generate-visuals.cjs'),'--check'],{stdio:'pipe'});
});
test('all four illustrations have desktop/mobile and animated/static variants',()=>{
 for(const name of names)for(const mobile of ['', '-mobile'])for(const still of ['', '-static']){
  const file='assets/'+name+mobile+still+'.svg',svg=read(file);
  assert.match(svg,/<svg xmlns="http:\/\/www.w3.org\/2000\/svg"/);
  assert.match(svg,/<title id="title">.+<\/title>/);
  assert.match(svg,/<desc id="desc">.+<\/desc>/);
  assert.match(svg,/aria-labelledby="title desc"/);
  assert.match(svg,/prefers-reduced-motion:reduce/);
  assert.match(svg,/viewBox="0 0 /);
  if(mobile)assert.match(svg,/width="420"/);
  if(still)assert.match(svg,/animation:none!important/);
  assert.doesNotMatch(svg,/<script|<foreignObject|<image\b|\son[a-z]+\s*=|@import/i);
  assert.ok(Buffer.byteLength(svg)<18000,file+' exceeds the illustration budget');
 }
});
test('pictures select mobile and reduced-motion sources in the correct order',()=>{
 const md=read('README.md');
 for(const name of names){
  const block=md.match(new RegExp('<picture>[\\s\\S]*?assets/'+name+'\\.svg[\\s\\S]*?</picture>'))?.[0];
  assert.ok(block,name);
  const expected=[name+'-mobile-static.svg',name+'-static.svg',name+'-mobile.svg',name+'.svg'];
  let at=-1;
  for(const item of expected){const next=block.indexOf('assets/'+item);assert.ok(next>at,item);at=next;}
 }
});
test('projects precede the complete technology list; headings stay textual',()=>{
 const md=read('README.md');
 assert.ok(md.indexOf('## Proyectos destacados')<md.indexOf('## Tecnologías'));
 assert.doesNotMatch(md,/^#{1,6}.*<img/m);
 assert.equal((md.match(/^### (Calculadora digital en VHDL|Videojuego en VHDL para FPGA|Renderizador 3D en C)$/gm)||[]).length,3);
 for(const icon of ['java','spring','csharp','python','kotlin','javascript','typescript','html5','css3','sql','prolog','angular','unity','compose','jmonkey','git','maven','h2','junit'])
  assert.ok(md.includes('assets/'+icon+'.svg'),icon);
 assert.ok(md.includes('mailto:tleal.p@outlook.com'));
 assert.doesNotMatch(md,/concurrencia|inferencia|acad[eé]mico|proyectos de clase|\p{Extended_Pictographic}/iu);
});
test('calculator illustration is consistent with the documented multiplier mode',()=>{
 const doc=read('assets/calculator.svg');
 assert.match(doc,/SelOp = 00/);assert.match(doc,/8 × 9/);assert.equal(8*9,72);
 assert.match(doc,/SIN RELOJ/);
 assert.match(read('README.md'),/8 × 9 = 72/);
});
test('sprite retains the RGB444 source matrix and public provenance',()=>{
 const data=JSON.parse(read('assets/data/spaceship.json'));
 assert.equal(data.width,40);assert.equal(data.height,40);assert.equal(data.rows.length,40);
 const colors=new Set();
 for(const row of data.rows){const pixels=row.split(' ');assert.equal(pixels.length,40);for(const pixel of pixels){assert.match(pixel,/^[0-9a-f]{3}$/);colors.add(pixel);}}
 assert.equal(colors.size,20);
 assert.match(data.source,/Project2_2530_Disdi\/blob\/[a-f0-9]{40}\/code\/ImagePackage\.vhd$/);
 assert.deepEqual(data.constants,['spaceshipR','spaceshipG','spaceshipB']);
 const svg=read('assets/game.svg');assert.match(svg,/id="spaceship"/);
 assert.equal((svg.match(/<use href="#spaceship"/g)||[]).length,4);
});
test('local Markdown image and picture source references exist',()=>{
 const md=read('README.md');
 for(const match of md.matchAll(/(?:src|srcset)="(assets\/[^"]+)"/g))
  assert.ok(fs.existsSync(path.join(root,match[1])),match[1]);
});
test('statistics configuration and original render demonstration are retained',()=>{
 const md=read('README.md');
 for(const expected of ['RenderFinal.gif','background=101e35','ring=73dcd5','timezone=America%2FBogota','disable_animations=true'])
  assert.ok(md.includes(expected),expected);
});

test('project cards share dimensions, typography and metadata baselines',()=>{
 for(const name of ['calculator','game','renderer'])for(const mobile of ['', '-mobile']){
  const svg=read('assets/'+name+mobile+'.svg');
  assert.match(svg,new RegExp('viewBox="0 0 '+(mobile?'420':'1000')+' 440"'));
  assert.match(svg,/font-family:Arial,Helvetica,sans-serif/);
  assert.doesNotMatch(svg,/font-family:(?:Consolas|Menlo|monospace|"Segoe UI")/);
  assert.match(svg,/y="414"/);
 }
});

test('cover and renderer use a projected cube with three quadrilateral faces',()=>{
 for(const name of ['header','renderer'])for(const mobile of ['', '-mobile']){
  const svg=read('assets/'+name+mobile+'.svg');
  const cube=svg.match(/<g data-object="isometric-cube"[^>]*>([\s\S]*?)<\/g>/)?.[1];
  assert.ok(cube);
  const faces=Array.from(cube.matchAll(/<path d="M([^Z]+)Z"/g));
  assert.equal(faces.length,3);
  for(const face of faces)assert.equal(face[1].split('L').length,4);
 }
});
