// Local copy of how GitHub Pages serves the site (etag, gzip, ranges). Run: node tests/server.js  then open http://localhost:8099/2030-Tracker/
const http=require('http'),fs=require('fs'),p=require('path'),z=require('zlib'),c=require('crypto');
const T={html:'text/html; charset=utf-8',js:'application/javascript; charset=utf-8',css:'text/css',json:'application/json',mp3:'audio/mpeg',mp4:'video/mp4',woff2:'font/woff2',webp:'image/webp',jpg:'image/jpeg'};
let down=0;http.createServer((q,r)=>{if(q.url.startsWith('/__down')){down=+q.url.slice(-1);return r.end('ok')}if(down){r.writeHead(503);return r.end('down')}let u=decodeURIComponent(q.url.split('?')[0]);if(u.endsWith('/'))u+='index.html';if(!u.startsWith('/2030-Tracker/')){r.writeHead(404);return r.end('404')}const f=p.join(__dirname,'..',p.normalize(u.slice(13)));
 let b;try{b=fs.readFileSync(f)}catch(e){r.writeHead(404);return r.end('404')}
 const e='"'+c.createHash('md5').update(b).digest('hex')+'"',x=f.split('.').pop(),h={'Content-Type':T[x]||'application/octet-stream','ETag':e,'Cache-Control':'max-age=600','Accept-Ranges':'bytes'};
 if(q.headers['if-none-match']===e){r.writeHead(304,h);return r.end()}
 const m=/bytes=(\d*)-(\d*)/.exec(q.headers.range||'');if(m){const a=+m[1]||0,d=m[2]?+m[2]:b.length-1;h['Content-Range']=`bytes ${a}-${d}/${b.length}`;h['Content-Length']=d-a+1;r.writeHead(206,h);return r.end(b.slice(a,d+1))}
 if(/html|js|css|json/.test(x)&&/gzip/.test(q.headers['accept-encoding']||'')){b=z.gzipSync(b);h['Content-Encoding']='gzip'}
 h['Content-Length']=b.length;r.writeHead(200,h);r.end(b)}).listen(8099);
