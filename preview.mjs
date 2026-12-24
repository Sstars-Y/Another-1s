// Optional loopback-only static preview. No API proxy, uploaded files or credentials.
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
const allowed=new Set(['index.html','style.css','immersive.css','story.css','keepsake.css','unveil.css','director.css','post.css','paper.css','touch.css','garden.css',
 'winter.js','hands/lens.js','hands/hand-worker-bundle.js']);
const types={html:'text/html',css:'text/css',js:'text/javascript'};
export async function preview(port=0){
 const server=createServer(async(req,res)=>{
  const file=req.url.split('?')[0].slice(1)||'index.html';
  if(req.headers.host!=='127.0.0.1:'+server.address().port||!['GET','HEAD'].includes(req.method)||!allowed.has(file)){
   res.writeHead(404).end();return;
  }
  try{
   const body=await readFile(new URL('./'+file,import.meta.url));
   res.writeHead(200,{'Content-Type':types[file.split('.').pop()]+'; charset=utf-8','Cache-Control':'no-store','Referrer-Policy':'no-referrer'});
   res.end(body);
  }catch{res.writeHead(404).end()}
 });
 await new Promise((ok,no)=>{server.once('error',no);server.listen(port,'127.0.0.1',ok)});
 return {server,url:'http://127.0.0.1:'+server.address().port+'/'};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const {url}=await preview();
 console.log('第 61 秒   '+url+'\n关闭这个窗口即可停止预览。');
 if(process.platform==='win32'&&process.argv.includes('--open')){
  const {spawn}=await import('node:child_process');
  spawn('explorer.exe',[url],{windowsHide:true}).on('error',()=>console.log(url));
 }
}
