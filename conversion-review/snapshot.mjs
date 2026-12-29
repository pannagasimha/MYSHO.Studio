import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
const origin=new URL('https://www.pannagasimha.shop/');
const output='dist', seen=new Set(), queue=[];
const assetPattern=/(?:^|[\s"'=(,\x60])((?:(?:\.\.\/|\.\/|\/))?(?:media|css|js|fonts)\/[a-z0-9_./%~-]+\.(?:css|m?js|jpe?g|png|webp|avif|gif|svg|ico|woff2?|ttf|otf|mp[34]|webm|wav|ogg|m4a|vtt|json)(?:\?[a-z0-9_=&.%~-]+)?)/gi;
const local=['index.html','hire/index.html','js/lens.js','js/site.js','js/contact-config.js'];
function enqueue(ref){const u=new URL(ref.replace(/^(?:\.\.?\/)+/,''),origin);if(u.origin!==origin.origin||seen.has(u.pathname))return;seen.add(u.pathname);queue.push(u)}
function scan(s){for(const m of s.matchAll(assetPattern))enqueue(m[1])}
async function put(path,bytes){const target=join(output,path);await mkdir(dirname(target),{recursive:true});await writeFile(target,bytes)}
for(const path of local)seen.add('/'+path);
for(const path of local){const s=await readFile(path,'utf8');await put(path,s);scan(s)}
for(const folder of ['board','board_pencil'])for(let i=1;i<=24;i++)enqueue('media/promise-2k/'+folder+'/p'+String(i).padStart(2,'0')+'.jpg');
async function copy(u){let response;
 for(let i=0;i<3;i++){try{response=await fetch(u,{signal:AbortSignal.timeout(90000)});if(response.ok)break;}catch{}}
 if(!response?.ok)throw Error('Missing existing asset: '+u.pathname+' '+(response?.status??'fetch failed'));
 const mime=response.headers.get('content-type')||'';
 if(mime.includes('text/html'))throw Error('Unexpected HTML asset: '+u.pathname);
 const bytes=Buffer.from(await response.arrayBuffer());if(!bytes.length)throw Error('Empty asset: '+u.pathname);
 await put(decodeURIComponent(u.pathname.slice(1)),bytes);
 if(/\.(?:m?js|css|json)$/i.test(u.pathname))scan(bytes.toString('utf8'));
 console.log('Preserved',u.pathname,bytes.length);
}
while(queue.length){const batch=queue.splice(0,4);await Promise.all(batch.map(copy))}
console.log('Snapshot assets complete: '+seen.size);
