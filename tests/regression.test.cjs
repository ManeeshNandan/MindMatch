const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const html=read('index.html'),inline=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
for(const code of inline)new vm.Script(code);
for(const f of ['ai.js','online.js','feedback.js','pwa.js','theme.js','sw.js'])new vm.Script(read(f),{filename:f});
const rule=inline.join('\n').match(/function eliminate\(a,c\)\{[^}]+\}/)[0];
const eliminate=vm.runInNewContext('('+rule+')');
const check=(a,c,b)=>{assert.deepEqual(Array.from(eliminate(a,c)),b)};
check([0,1,2,3],1,[0]);check([0,1,0,3],0,[0,1]);check([0,1],0,[]);check([0,1],9,[0,1]);check(Array(10).fill(2),2,Array(9).fill(2));check([],2,[]);
for(let n=1;n<=20;n++){const a=Array.from({length:n},(_,i)=>i%4);for(let c=0;c<10;c++){const copy=a.slice(),i=a.lastIndexOf(c);check(a,c,i<0?a:a.slice(0,i));assert.deepEqual(a,copy)}}
const worker=read('sw.js');for(const m of worker.matchAll(/'([^']+\.(?:js|css|html|svg|webmanifest)(?:\?[^']+)?)'/g)){const file=m[1].split('?')[0];assert(fs.existsSync(path.join(__dirname,'..',file)),file)}
for(const m of html.matchAll(/(?:src|href)="([^"]+)"/g)){const u=m[1];if(!u.startsWith('https:')&&!u.startsWith('#'))assert(fs.existsSync(path.join(__dirname,'..',u.split('?')[0])),u)}
console.log('Syntax, elimination and asset checks passed');
