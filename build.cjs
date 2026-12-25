const fs=require('fs')
fs.mkdirSync("tmp",{recursive:true})
require('child_process').execFileSync(process.env.ESBUILD||'./node_modules/.bin/esbuild',['shop.js','--bundle','--minify','--outfile=tmp/app.js'])
fs.writeFileSync('index.html',fs.readFileSync('ui.html','utf8').replace('/*bundle*/',()=>fs.readFileSync('tmp/app.js','utf8').replace(/<\/script/gi,'<\\/script')))
