const page = require('node:fs').readFileSync('build/index.html');
require('node:http').createServer((req,res)=>{
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});
 res.end(page);
}).listen(3000,'127.0.0.1',()=>console.log('http://127.0.0.1:3000'));
