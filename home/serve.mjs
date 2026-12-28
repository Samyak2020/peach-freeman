import http from 'http';import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';
const root=path.resolve(process.argv[2]||path.dirname(fileURLToPath(import.meta.url))),port=+(process.argv[3]||4173);
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.mjs':'text/javascript','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.svg':'image/svg+xml','.mp4':'video/mp4'};
http.createServer((q,r)=>{const p=path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname));
 if(!p.startsWith(root)){r.writeHead(403).end();return}
 const f=fs.existsSync(p)&&fs.statSync(p).isDirectory()?path.join(p,'index.html'):p;
 fs.readFile(f,(e,b)=>{if(e){r.writeHead(404).end('Not found');return}const g=/^bytes=(\d+)-(\d*)$/.exec(q.headers.range||'');if(g&&+g[1]<b.length){const a=+g[1],z=Math.min(g[2]?+g[2]:b.length-1,b.length-1);r.writeHead(206,{'content-type':types[path.extname(f)]||'application/octet-stream','content-range':`bytes ${a}-${z}/${b.length}`,'accept-ranges':'bytes','cache-control':'no-store'}).end(b.subarray(a,z+1));return}r.writeHead(200,{'accept-ranges':'bytes','content-type':types[path.extname(f)]||'application/octet-stream','cache-control':'no-store'}).end(b)})}).listen(port,'127.0.0.1',()=>console.log('http://localhost:'+port));
