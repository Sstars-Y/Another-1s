import {build} from 'esbuild';
import {copyFileSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs';
const read = path=>readFileSync(path,'utf8').replace(/\r\n?/g,'\n');
copyFileSync('node_modules/three/LICENSE','THREE-LICENSE.txt');
const licenses=read('THREE-LICENSE.txt').replace(/(Copyright [^\n]+)/,'$1\nCopyright (c) 2009 Kazuhiko Arase, QR Code Generator for JavaScript');

// One copy of the executable is sufficient for both the installed version and
// the gift writer. File URLs do not need local fetch or file access privileges.
const template=read('index.html')
 .replace(/<link rel="stylesheet" href="([\w-]+\.css)">/g,(_,file)=>'<style>'+read(file)+'</style>')
 .replace('<script src="hands/lens.js"></script><script src="winter.js"></script>',
   ()=>'<!--\n'+licenses+'\n-->\n<!--STORY-->');
if(!template.includes('<!--STORY-->')||template.includes('href="style.css"'))throw Error('Missing standalone template');
await build({entryPoints:['src/main.js'],outfile:'winter.js',bundle:true,format:'iife',target:'es2020',minify:true,legalComments:'eof',
  define:{__GIFT_PAGE__:JSON.stringify(template)},
  banner:{js:'/*!\n'+licenses+'\n*/\nfunction runWinterStory(){'},footer:{js:'}\nrunWinterStory();'}});
const script=read('winter.js');
if(/<\/script/i.test(script))throw Error('Script cannot be embedded');
mkdirSync('release',{recursive:true});
writeFileSync('release/第61秒-轻便版.html',template.replace('<!--STORY-->',()=>'<script>'+script+'</script>'));
