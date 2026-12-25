const fs=require('fs')
fs.mkdirSync("tmp",{recursive:true})
require('child_process').execFileSync('./node_modules/.bin/esbuild',['cozy.js','--bundle','--minify','--outfile=tmp/cozy.js'])
let ui=fs.readFileSync('ui.html','utf8').replace('8 张桌　 /　 32 席','暖木版　 /　 28 席').replace('90㎡ 拼豆工作室','暖木版 · 28 席').replace('豆屿 · 拼豆工作室','豆屿 · 暖木工坊').replace('</style>',`
body{color:#503c2b}button.on{background:#6b754b}button:hover:not(.on){background:#f8e7d0}header,nav,#panel,aside button{background:#fffaf0f5}nav button{padding:12px 13px}#panel{bottom:121px}#panel strong{color:#a86032}#labels span{background:#52422cef}footer{max-width:98vw}nav{width:max-content}small{color:#706149}#help{color:#654d36}#panel p{font-size:12px}header i{border-color:#c47542;box-shadow:21px 0 #efbe68,0 21px #91a17a,21px 21px #516545}
@media(max-width:700px){#panel{bottom:87px}#help{display:none}aside{top:71px}nav{width:96vw}nav button{padding:11px}#panel p{font-size:11px}}
</style>`)
fs.writeFileSync('cozy.html',ui.replace('/*bundle*/',()=>fs.readFileSync('tmp/cozy.js','utf8').replace(/<\/script/gi,'<\\/script')))
