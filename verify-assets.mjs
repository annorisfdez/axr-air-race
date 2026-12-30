import {readdirSync,readFileSync,existsSync,statSync} from 'node:fs';
import {resolve,dirname,extname} from 'node:path';
const root=process.cwd();
function walk(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(entry=>{if(['node_modules','.git'].includes(entry.name))return [];const path=resolve(dir,entry.name);return entry.isDirectory()?walk(path):[path]});}
const missing=new Map();let checked=0;
function check(value,source,kind){
 if(!value||/^(?:#|data:|blob:|mailto:|tel:|https?:)/i.test(value)||value.endsWith('.pdf'))return;
 let url;try{url=new URL(kind==='module'&&value.startsWith('assets/')?'/build/'+value:value,'http://local/'+source.slice(root.length+1))}catch{return;}
 let path;try{path=resolve(root,'.'+decodeURIComponent(url.pathname))}catch{return;}
 if(kind==='module'&&url.pathname.startsWith('/assets/')&&!existsSync(path))path=resolve(root,'build'+url.pathname);
 if(existsSync(path)&&statSync(path).isDirectory())path=resolve(path,'index.html');
 checked++;
 if(!existsSync(path)){if(!missing.has(url.pathname))missing.set(url.pathname,new Set());missing.get(url.pathname).add(source.slice(root.length+1));}
}
for(const file of walk(root)){
 const ext=extname(file);if(!['.html','.js','.css'].includes(ext))continue;
 const text=readFileSync(file,'utf8');
 if(ext==='.html'){
  for(const match of text.matchAll(/(?:src|href|poster|data-src|data-defer-src)=["']([^"']*)["']/g))check(match[1],file,'html');
  for(const match of text.matchAll(/(?:srcset|imagesrcset|data-srcset|data-defer-srcset)=["']([^"']*)["']/g))for(const part of match[1].split(','))check(part.trim().split(/\s+/)[0],file,'html');
 }else{
  for(const match of text.matchAll(/["'`(]((?:\.\/?|\/build\/|\/images\/|\/storage\/|assets\/)[^"'`\s)${}<>]+\.(?:js|css|woff2?|png|svg|webp|jpe?g|glb|wasm|wav))["'`)]/gi))check(match[1],file,'module');
 }
}
if(missing.size){for(const [path,sources]of missing)console.error(path,'←',[...sources].join(', '));process.exit(1);}
console.log(`Verified ${checked} static resource and local route references`);
