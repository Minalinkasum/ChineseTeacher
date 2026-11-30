const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const base=path.resolve(__dirname,'../dist'),html=fs.readFileSync(path.join(base,'index.html'),'utf8');
for(const f of fs.readdirSync(base).filter(f=>f.endsWith('.js'))){const r=spawnSync(process.execPath,['--check',path.join(base,f)],{encoding:'utf8'});if(r.status){process.stderr.write(r.stderr);process.exit(1);}}
for(const m of html.matchAll(/(?:src|href)="([^"#]+\.(?:js|css))"/g))if(!fs.existsSync(path.join(base,m[1])))throw Error('缺少静态资源：'+m[1]);
console.log('JavaScript语法与入口静态资源检查通过。');
