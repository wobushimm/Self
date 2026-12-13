import http from 'node:http'
import {readFile} from 'node:fs/promises'
import {resolve,extname,sep} from 'node:path'
const root=resolve(import.meta.dirname,'preview')
http.createServer(async(req,res)=>{
 if(req.url.startsWith('/api/')){
  const proxy=http.request({hostname:'127.0.0.1',port:8789,path:req.url,method:req.method,headers:{...req.headers,'x-real-ip':req.socket.remoteAddress}},up=>{res.writeHead(up.statusCode,up.headers);up.pipe(res)})
  proxy.on('error',()=>{res.writeHead(503,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify({error:'本地验证服务未启动，请先完成发送服务配置。'}))});req.pipe(proxy);return
 }
 try{const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);const path=resolve(root,'.'+(pathname==='/'?'/index.html':pathname));if(!path.startsWith(root+sep))throw Error();const body=await readFile(path);res.writeHead(200,{'Content-Type':({'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml'})[extname(path)]||'application/octet-stream','Cache-Control':'no-store'});res.end(body)}catch{res.writeHead(404);res.end('Not found')}
}).listen(4173,'127.0.0.1',()=>console.log('Preview: http://localhost:4173/#hero'))
