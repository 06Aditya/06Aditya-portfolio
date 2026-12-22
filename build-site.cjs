// Build a self-contained Pages entry point. No npm install needed.
const fs = require('node:fs');
const read = name => fs.readFileSync('site/'+name,'utf8');
const data = (name,type) => 'data:'+type+';base64,'+fs.readFileSync('site/'+name).toString('base64');
let html = read('index.html')
 .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css').replace('manrope.woff2',data('manrope.woff2','font/woff2'))+'</style>')
 .replace('resume.pdf',data('resume.pdf','application/pdf'))
 .replace(/<script src="(.*?)"><\/script>/g,(_,src)=>'<script>'+read(src)+'</script>');
fs.mkdirSync('build',{recursive:true});
fs.writeFileSync('build/index.html', html+'\n<!-- '+read('OFL.txt')+' -->');
