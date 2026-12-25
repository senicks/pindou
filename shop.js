import * as T from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
const $=s=>document.querySelector(s), V=(...a)=>new T.Vector3(...a), scene=new T.Scene,cam=new T.PerspectiveCamera(44,1,.025,100),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
document.body.append(r.domElement);r.shadowMap.enabled=true;r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=true;r.shadowMap.type=T.PCFSoftShadowMap;r.setPixelRatio(Math.min(1.65,devicePixelRatio));const ctl=new OrbitControls(cam,r.domElement);ctl.maxPolarAngle=1.554;ctl.minDistance=.28;ctl.maxDistance=42;ctl.zoomToCursor=true
let seed=12;const rand=()=> (seed=seed*16807%2147483647)/2147483647
const pine='#175b50',orange='#ed8450',cream='#fff8e5',black='#303a36',brass='#c29456',mint='#7fb3a0',yellow='#f8bc45',wall='#f4ead7'
function texture(w,h,fn){let a=document.createElement('canvas');a.width=w;a.height=h;fn(a.getContext('2d'),w,h);let m=new T.CanvasTexture(a);m.colorSpace=T.SRGBColorSpace;m.anisotropy=8;return m}
const wood=texture(512,256,c=>{c.fillStyle='#dfb47f';c.fillRect(0,0,512,256);for(let i=0;i<1700;i++){c.fillStyle=rand()<.5?'#74392214':'#ffefcb30';c.fillRect(rand()*512,rand()*256,rand()*210,rand()*1.6)}})
let floor=texture(900,1000,c=>{c.fillStyle='#e2d9c8';c.fillRect(0,0,900,1000);for(let i=0;i<55000;i++){c.fillStyle=['#80614328','#fffffe80','#9a7b5628'][i%3];c.fillRect(rand()*900,rand()*1000,1+rand()*3,rand()*3)}c.strokeStyle='#998b7844';for(let i=0;i<10;i++)for(let j=0;j<10;j++)c.strokeRect(i*100,j*100,100,100)
function shade(x,z,w,d,b){c.save();c.filter='blur('+b+'px)';c.fillStyle='#47332057';c.fillRect(450+(x-w/2)*100,500+(z-d/2)*100,w*100,d*100);c.restore()}
for(let x of [-2.05,.51,3.07])for(let z of [-.96,1.30,3.56])if(z<3||x!=.51){shade(x,z,1.53,1.68,22);for(let a of [-.36,.36])for(let b of [-.66,.66])shade(x+a,z+b,.46,.44,7)}
shade(-4.3,.5,.66,6.9,14);shade(-1.74,-3.2,5.7,.95,14);shade(3.4,-4,2.5,2.2,14);shade(4.5,0,.25,10,12);shade(0,-5,9,.35,15)})
const base=new T.Group;scene.add(base);let root=base;const caches={},geo={},batches=new Map,anchors=[]
function mat(m){if(m.isColor)m="#"+m.getHexString();if(typeof m==='object'&&m.isMaterial)return m;let id=m.uuid||m;return caches[id]??=new T.MeshStandardMaterial(m.isTexture?{map:m}:{color:m})}
function add(g,m,x,y,z,a=0,b=0,d=0,s=[1,1,1]){let o=new T.Object3D;o.position.set(x,y,z);o.rotation.set(a,b,d);o.scale.set(...s);o.updateMatrix();let l=mat(m),key=[g.id,l.id,root.id].join();if(!batches.has(key))batches.set(key,{g,l,root,ms:[]});batches.get(key).ms.push(o.matrix)}
function box(x,y,z,w,h,d,m,q=0,b=0){let k=[w,h,d,q].join();if(q)add(geo[k]??=new RoundedBoxGeometry(w,h,d,1,q),m,x,y,z,0,b);else add(geo.cube??=new T.BoxGeometry,m,x,y,z,0,b,0,[w,h,d])}
function rod(x,y,z,r,h,m,a=0,b=0){add(geo.cy??=new T.CylinderGeometry(1,1,1,18),m,x,y,z,a,0,b,[r,h,r])}
function blob(x,y,z,w,h,d,m,a=0){add(geo.ball??=new T.SphereGeometry(1,14,10),m,x,y,z,0,0,a,[w,h,d])}
function sign(s,x,y,z,w,h,fg,bg,b=0){let map=texture(w<.11?96:1024,Math.round((w<.11?96:1024)*h/w),(c,W,H)=>{c.fillStyle=bg;c.fillRect(0,0,W,H);c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.font='bold '+Math.min(H*.68,W*.89/s.length)+'px sans-serif';c.fillText(s,W/2,H*.53,W*.94)});add(geo.pl??=new T.PlaneGeometry, map,x,y,z,0,b,0,[w,h,1])}
const glow=new T.MeshBasicMaterial({color:'#fff5cc'}),colors=[orange,mint,yellow,pine,'#f08d94','#7da9cf']
function stroke(points,radius,m){let o=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>V(...p))),16,radius,8,false),mat(m));o.castShadow=true;o.receiveShadow=true;root.add(o)}
const oak=texture(1024,512,(c,w,h)=>{let data=c.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){
let j=4*(x+y*w),u=y+3*Math.sin(x/127+y/36)+Math.sin(x/42+y/11)+.6*Math.sin(y),a=5*Math.cos(u*.61)+1.8*Math.sin(u*2)+14*Math.pow(Math.abs(Math.sin(u*.13)),12)+11*Math.sin(u*.039)+19*rand()
data.data.set([218-a,172-a,120-a,255],j)}c.putImageData(data,0,0)})
const fabric=texture(512,512,(c,w,h)=>{for(let i=0;i<w;i++)for(let j=0;j<h;j++){let l=147+rand()*76+((i%4<2)==(j%4<2)?24:-16);c.fillStyle='rgb('+[l,l,l]+')';c.fillRect(i,j,1,1)}})
function upholstery(color){return new T.MeshStandardMaterial({color,map:fabric,bumpMap:fabric,bumpScale:.003,roughness:.94})}
const flax=upholstery('#a2b59a'),salmon=upholstery('#ed9b6e'),metal=new T.MeshStandardMaterial({color:'#a5aaa6',roughness:.32,metalness:.62})
function tinyBeads(col){return texture(256,200,(c,w,h)=>{c.fillStyle=col;c.fillRect(0,0,w,h)
for(let i=0;i<1400;i++){let x=rand()*w,y=rand()*h;c.save();c.translate(x,y);c.scale(1,.55+rand()*.45);c.fillStyle='#0004';c.beginPath();c.arc(1,2,5,0,7);c.fill();c.fillStyle=col;c.beginPath();c.arc(0,0,4.5,0,7);c.fill();c.strokeStyle='#ffffff88';c.beginPath();c.arc(0,0,4,3,5);c.stroke();c.fillStyle='#20191999';c.beginPath();c.arc(0,0,1.8,0,7);c.fill();c.restore()}
let g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#fff8');g.addColorStop(.23,'#fff1');g.addColorStop(.27,'#fff4');g.addColorStop(.9,'#1111');g.addColorStop(1,'#1117');c.fillStyle=g;c.fillRect(0,0,w,h)})}
const bins=Array.from({length:105},(_,i)=>tinyBeads('#'+new T.Color().setHSL(i<35?.91+i%7*.039:i<70?.33+i%7*.067:.07,i>=70?.07+i%7*.046:.67,i>=70?.14+i%7*.115:.34+Math.floor(i%35/7)*.115).getHexString()))
const glass=new T.MeshStandardMaterial({transparent:true,opacity:.29,color:'#eaffff',roughness:.16,depthWrite:false})
const pattern=colors.map((color,k)=>texture(1024,1024,(c,w,h)=>{
c.fillStyle='#e4e5dd';c.fillRect(0,0,w,h)
for(let i=-50;i<=50;i++)for(let j=-50;j<=50;j++){
let x=i*10+512,y=j*10+512,r=Math.sqrt(i*i+j*j),a=Math.atan2(i,j),col=null
if(k%3===0&&r<26+7*Math.sin(a*6))col=r<10?'#f6ba3b':color
if(k%3===1&&Math.pow((i/27)**2+(-j/27)**2-1,3)<(i/27)**2*(-j/27)**3)col=color
if(k%3===2&&r<(Math.floor((a+3.15)*10)%2?29:31))col=r<25?((Math.abs(i)>6&&Math.abs(i)<12&&j<0&&j>-10)||Math.abs(j-13+i*i*.045)<1.6&&Math.abs(i)<13?'#46332a':'#ffd76a'):color
c.fillStyle=col?'#0005':'#bbc5bd';c.beginPath();c.arc(x+1,y+2,col?5:2,0,7);c.fill();c.fillStyle=col||'#fafcfb';c.beginPath();c.arc(x,y,col?4.94:1.7,0,7);c.fill();if(col){c.strokeStyle='#fff8';c.beginPath();c.arc(x,y,4.2,3,5);c.stroke();c.fillStyle='#432923a0';c.beginPath();c.arc(x,y,2.15,0,7);c.fill()}}
}))
function top(x,y,z,w,h,m,b=1){add(geo.flat??=new T.PlaneGeometry,m,x,y,z,-Math.PI/2,0,b<0?Math.PI:0,[w,h,1])}
function jar(x,y,z,k){rod(x,y+.083,z,.064,.164,bins[k]);rod(x,y+.175,z,.069,.022,wood);rod(x,y+.081,z,.069,.17,glass);box(x,y+.077,z+.066,.077,.042,.003,cream)}
function vase(x,y,z){rod(x,y+.054,z,.038,.107,cream);rod(x,y+.11,z,.039,.008,brass);for(let j=0;j<7;j++){let a=j*2.4,dx=.066*Math.cos(a),dz=.057*Math.sin(a),h=.18+rand()*.09;stroke([[x,y+.09,z],[x+dx*.46,y+.14,z+dz*.4],[x+dx,y+h,z+dz]],.0016,'#597c38');for(let k=0;k<5;k++)blob(x+dx+.012*Math.cos(k*1.257),y+h,z+dz+.012*Math.sin(k*1.257),.011,.006,.011,j%2?cream:'#ffba81');blob(x+dx,y+h+.005,z+dz,.008,.006,.008,yellow)}}
function chair(X,Z,b,m){
box(X,.415,Z,.458,.041,.427,wood,.019);box(X,.459,Z,.451,.067,.421,m,.031)
for(let u of [-1,1]){
rod(X+u*.177,.59,Z+b*.163,.014,.37,wood,0,-u*.095)
rod(X+u*.164,.31,Z,.011,.334,wood,Math.PI/2)
for(let v of [-1,1])rod(X+u*.188,.011,Z+v*.162,.021,.022,black)
}
rod(X,.27,Z,.012,.334,wood,0,Math.PI/2)
stroke([[-.213,.099],[-.197,.17],[-.11,.222],[0,.237],[.11,.222],[.197,.17],[.213,.099]].map(([x,z])=>[X+x,.784-x*x*.92,Z+b*z]),.024,wood)
for(let u of [-1,1])stroke([[X,.43,Z+b*.172],[X,.596,Z+b*.199],[X+u*.034,.69,Z+b*.21],[X+u*.103,.778,Z+b*.215]],.014,wood)
}
function foliage(x,z,y=0,k=1){
rod(x,y+.19*k,z,.183*k,.38*k,cream);rod(x,y+.372*k,z,.196*k,.036*k,wood);rod(x,y+.394*k,z,.172*k,.01*k,'#4a3122')
for(let i=0;i<24;i++){let a=i*2.4,dx=k*Math.sin(a),dz=k*Math.cos(a),h=k*(.65+rand()*.74),f=.12+rand()*.24
let pts=[],ids=[]
for(let j=0;j<=10;j++){let t=j/10,l=t*f+.045,w=.084*Math.sin(t*Math.PI),u=y+.4*k+(h-.4*k)*Math.sin(t*2)
for(let v of [-1,0,1])pts.push(x+dx*l+dz*w*v,u-Math.abs(v)*w*k*.4,z+dz*l-dx*w*v)
let n=j*3;if(j<10)ids.push(n,n+1,n+3,n+1,n+4,n+3,n+1,n+2,n+4,n+2,n+5,n+4)}
let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(ids);g.computeVertexNormals();let l=mat(['#345b2d','#567937','#8b9e46','#447342'][i%4]);l.side=T.DoubleSide;add(g,l,0,0,0)}}

mat(wood).map=oak;mat(wood).bumpMap=oak;mat(wood).bumpScale=.001;mat(wood).roughness=.48
mat(brass).metalness=.52;mat(brass).roughness=.22

box(0,-.105,0,9.18,.2,10.18,wood,.04);box(0,-.006,0,9,.012,10,floor)
function section(test){root=new T.Group;scene.add(root);anchors.push([root,test])}
section(c=>c.z>-5);box(0,1.62,-5.05,9.1,3.24,.1,wall);box(0,.1,-4.98,9,.2,.05,pine)
section(c=>c.x<4.55);box(4.55,1.62,0,.1,3.24,10,wall);box(4.48,.48,0,.05,.96,10,mint);box(4.45,.97,0,.1,.045,10,wood)
const heart=['0110110','1111111','1111111','0111110','0011100','0001000'],flower=['0022200','2022202','2221222','2111112','2221222','2022202','0022200']
function art(x,y,z,size,side,k){let p=k%2?flower:heart;for(let [j,row]of p.entries())for(let [i,u]of [...row].entries())if(+u){let a=(i-3)*size;rod(x+(side?0:a),y+(3-j)*size,z+(side?a:0),size*.468,.032,+u==2?colors[k]:k%2?yellow:colors[k],side?0:Math.PI/2,side?Math.PI/2:0);rod(x+(side?-.018:0),y+(3-j)*size,z+(side?0:.018+a),size*.18,.004,cream,side?0:Math.PI/2,side?Math.PI/2:0)}}
for(let i=0;i<4;i++){let z=-1.95+1.92*i;box(4.46,1.92,z,.09,1.35,1.26,wood);box(4.41,1.92,z,.02,1.27,1.18,cream);art(4.38,1.95,z,.125,true,i);sign('豆屿  /  0'+(i+1),4.38,1.38,z,.65,.1,pine,cream,-Math.PI/2)}
section(c=>c.z<5&&c.y<3.5);for(let x of [-4.46,-3,-1.5,-.24,1.26,2.85,4.46])box(x,1.6,5,.058,3.2,.075,pine)
box(0,2.86,5,9,.68,.1,pine);for(let x of [-2.35,2.88]){box(x,.15,5,x<0?4.2:3.2,.3,.1,pine);box(x,1.1,5,x<0?4.2:3.2,.04,.08,brass)}
section(c=>c.x>-4.55);box(-4.56,1.62,0,.12,3.24,10,wall)
for(let i=0;i<3;i++){let z=-1.55+2.22*i;box(-4.29,.325,z,.42,.65,2.19,wood);box(-4.31,1.3,z,.34,1.3,2.19,pine);sign(['01   暖色系','02   冷色系','03   中性色'][i],-4.12,2.1,z,2.17,.28,cream,pine,Math.PI/2)
for(let j=0;j<7;j++){box(-4.26,.66+j*.18,z,.46,.028,2.19,wood)
for(let k=0;k<15;k++){let a=z-1.013+k*.145,h=.75+j*.18,idx=i*105+j*15+k;box(-4.17,h,a,.245,.142,.132,'#d1d4cb',.009);box(-4.041,h,a,.012,.129,.122,bins[i*35+j*5+Math.floor(k/3)]);box(-4.029,h,a,.013,.14,.13,glass,.006);box(-4.015,h+.045,a,.022,.012,.098,glass,.005);sign(String(idx+1).padStart(3,"0"),-4.02,h-.035,a,.068,.028,black,cream,Math.PI/2)}}
for(let k=-1;k<=1;k++){box(-4.069,.326,z+k*.726,.023,.607,.71,wood);box(-4.05,.551,z+k*.726,.023,.017,.21,brass)}
box(-4.27,2.265,z,.437,.06,2.2,wood);foliage(-4.24,z+.71,2.3,.52);foliage(-4.24,z+.32,2.3,.36)}
root=base
box(.51,.007,4.48,1.43,.012,.79,pine,.005)
for(let j=0;j<13;j++)box(.51,.014,4.15+.055*j,1.37,.003,.012,"#447c69")
const plant=foliage
plant(-3.74,4.35);plant(4.19,-2.48,0,.68);plant(1.71,4.53,0,.8)
let num=0
// Real hollow beads at the featured workstation, textured boards in the distance.
const closeBoard=new T.Group()
scene.add(closeBoard)
const profile=[[.00059,0],[.00124,0],[.00129,.00006],[.00129,.00254],[.00121,.0026],[.00064,.0026],[.00059,.00252],[.00059,0]].map(p=>new T.Vector2(...p))
const beads=new T.InstancedMesh(new T.LatheGeometry(profile,12),new T.MeshStandardMaterial({roughness:.41}),6400)
const pegs=new T.InstancedMesh(new T.CylinderGeometry(.00036,.00052,.0018,6),mat('#d0d6cd'),9604)
let bi=0,pi=0
for(let i=-48;i<49;i++)for(let j=-48;j<49;j++){
let x=.156+i*.0026,z=1.503+j*.0026
if(Math.pow((i/27)**2+(-j/27)**2-1,3)<(i/27)**2*(-j/27)**3){
beads.setMatrixAt(bi,new T.Matrix4().makeTranslation(x,.7836,z))
beads.setColorAt(bi++,new T.Color(Math.hypot(i+12,j+16)<4?'#ffe7c0':i*i+j*j<380?'#eb8869':i*i+j*j<720?'#cf5747':'#9c3932'))
}else pegs.setMatrixAt(pi++,new T.Matrix4().makeTranslation(x,.7845,z))}
beads.count=bi;pegs.count=pi;closeBoard.add(beads,pegs)

for(let x of [-2.05,.51,3.07])for(let z of [-.96,1.30,3.56]){
if(z>3&&x===.51)continue
num++;box(x,.725,z,1.4,.05,.8,wood,.023);box(x,.687,z,1.31,.048,.71,pine,.014)
for(let a of [-1,1])for(let b of [-1,1]){
rod(x+a*.625,.34,z+b*.33,.032,.68,pine);rod(x+a*.625,.04,z+b*.33,.033,.08,brass)
let X=x+a*.354,Z=z+b*.68,m=num%3===0?'#d98b61':'#669f8b'
for(let u of [-1,1])for(let v of [-1,1])rod(X+u*.168,.22,Z+v*.162,.021,.44,wood,0,u*-.1)
chair(X,Z,b,num%3===0?salmon:flax)

let P=z+b*.203;box(X,.759,P,.624,.015,.345,cream,.007);box(X,.775,P,.26,.016,.26,'#d7e2dc',.006)
let pat=pattern[(num+(a>0?1:0)+(b>0?2:0))%6];top(X,.7835,P,.254,.254,num===5&&a<0&&b>0?"#e4e5dd":pat,b)
for(let v of [-1,1]){box(X+v*.31,.775,P,.005,.022,.345,wood);box(X,.775,P+v*.171,.62,.022,.004,wood)}
for(let k=0;k<3;k++){let f=X-.24+k*.006;rod(f,.785,P+(k-1)*.1,.044,.031,cream);rod(f,.802,P+(k-1)*.1,.04,.002,bins[(num*9+k*5)%104]);add(geo.rim??=new T.TorusGeometry(.042,.002,6,32),cream,f,.803,P+(k-1)*.1,Math.PI/2)}
for(let k of [-1,1])box(X+.164+k*.006,.774,P,.005,.006,.148,metal,0,k*.062)
box(X+.164,.774,P-.071,.016,.006,.009,metal,.002)
box(X+.245,.78,P,.084,.019,.152,black,.009);top(X+.245,.791,P,.074,.139,cream);top(X+.245,.792,P,.07,.07,pat,b);for(let v=0;v<4;v++)box(X+.245,.793,P+.041+.005*v,.058-v*.006,.001,.002,pine)

}
box(x,.813,z,.14,.125,.034,pine,.01);sign('0'+num,x,.815,z+.018,.12,.095,cream,pine)
vase(x+.117,.751,z);box(x,.762,z,.17,.021,.055,wood,.006)
}
section(c=>c.y<4.4);for(let x of [-2.05,.51,3.07])for(let z of [-.96,1.30,3.56]){if(z>3&&x===.51)continue
for(let u of [-.44,.44])rod(x+u,2.755,z,.006,.89,black)
box(x,2.31,z,1.19,.094,.15,pine,.036);box(x,2.264,z,1.14,.018,.122,glow,.008)}
for(let x of [-3.5,1.76]){box(x,3.16,0,.045,.045,9.3,black);for(let i=-4;i<=4;i+=2){rod(x,3.04,i,.068,.21,cream);rod(x,2.931,i,.058,.01,glow)}}
section(c=>c.y<3.24);box(0,3.28,0,9,.08,10,cream)
root=base
// Counter, cooling bench and extraction
box(-1.77,.44,-3.22,5.36,.88,.66,pine,.054);box(-1.77,.923,-3.22,5.45,.08,.75,wood,.034)
for(let i=0;i<83;i++)box(-4.37+.063*i,.46,-2.883,.027,.76,.036,'#387264',.01)
for(let [x,s]of [[-3.61,'03   成品领取'],[-1.93,'02   烫豆交件'],[-.12,'01   前台计时']])sign(s,x,.51,-2.85,1.28,.295,cream,pine)
box(-.21,1.015,-3.26,.39,.09,.26,black,.02);box(-.21,1.21,-3.26,.49,.32,.042,black,.02);sign('豆屿   /   32',-.21,1.21,-3.235,.445,.274,cream,pine);plant(.59,-3.22,.96,.32)
for(let i=0;i<3;i++){box(-3.65,.99+.058*i,-3.18,.7,.05,.42,cream,.014);box(-1.93,.985,-3.22,.8,.035,.46,mint,.01)}
for(let i=0;i<4;i++)box(-1.91,.963+i*.028,-4.66,.64,.023,.44,mint,.008)
box(-2.95,.43,-4.68,2.95,.86,.62,wood);box(-2.95,.9,-4.68,3,.08,.66,cream)
for(let i=0;i<5;i++){box(-4.13+.59*i,.45,-4.36,.56,.78,.02,mint);box(-4.13+.59*i,.74,-4.34,.18,.024,.02,brass)}
for(let x of [-3.84,-2.86]){
box(x,.955,-4.65,.72,.03,.48,black,.011)
let outline=new T.Shape;outline.moveTo(-.142,-.075);outline.quadraticCurveTo(.048,-.09,.163,0);outline.quadraticCurveTo(.048,.09,-.142,.075);outline.closePath()
for(let j=0;j<2;j++)add(new T.ExtrudeGeometry(outline,{depth:j?.052:.009,bevelThickness:.005,bevelSize:.005,bevelSegments:3}),j?cream:metal,x,.98+j*.021,-4.65,-Math.PI/2)
stroke([[x-.12,1.036,-4.65],[x-.097,1.118,-4.65],[x+.035,1.116,-4.65],[x+.107,1.042,-4.65]],.021,pine)
rod(x,1.066,-4.65,.029,.015,black);rod(x+.06,1.138,-4.65,.011,.008,orange)
box(x-.2,1.32,-4.98,.12,.122,.035,cream,.01)
stroke([[x-.13,1.084,-4.65],[x-.245,1.105,-4.63],[x-.292,1,-4.79],[x-.2,1.32,-4.945]],.005,black)}
for(let j=0;j<34;j++)box(-4.364+j*.061,1.9,-4.65,.027,.018,.347,metal)
for(let j=0;j<5;j++)box(-3.41+j*.043,2.02,-4.341,.023,.021,.01,j===4?orange:black)
for(let j=0;j<7;j++)jar(-1.31+.165*j,.962,-3.39,j*8)
vase(-2.67,.963,-3.35)
for(let j=0;j<3;j++){box(-1.15,.975+.012*j,-3.04,.283,.012,.189,cream);top(-1.15,1.006,-3.04,.142,.142,pattern[2])}
for(let j=0;j<66;j++)box(4.442,.48,-2.77+j*.117,.028,.91,.008,'#598571')

box(-3.35,2.04,-4.67,2.22,.24,.65,'#a7afab',.03);box(-3.35,2.62,-4.79,.56,1,.38,'#c4c9c3');box(-3.35,1.911,-4.63,2,.016,.46,glow)
box(-.42,1.7,-4.93,3.32,2.96,.12,pine,.05)
art(-.45,2.29,-4.83,.119,false,0);sign('豆 屿   BEAD ISLE',-.45,1.54,-4.86,2.87,.41,cream,pine);sign('挑选颜色    ·    拼出日常',-.45,1.14,-4.86,2.12,.185,'#ffce77',pine)
for(let x of [-3.62,-1.92,-.19]){root=anchors[3][0];rod(x,2.78,-3.19,.009,.88,brass);blob(x,2.3,-3.19,.184,.165,.184,glow)}
root=base
// Stock room, sliding panel and shelves
section(c=>c.y<4.45&&c.x<2.05);box(1.95,1.6,-3.93,.1,3.2,2.14,wall)
section(c=>c.y<4.45&&c.z>-2.85);box(3.73,1.6,-2.91,1.54,3.2,.12,wood);box(2.46,2.71,-2.91,1.02,.98,.12,wall);sign('库存间  /  员工区',2.49,2.49,-2.84,.95,.18,cream,pine)
box(3.5,1.106,-2.82,1,2.21,.06,mint);box(3.14,1.04,-2.77,.04,.37,.04,brass)
root=base
for(let i=0;i<5;i++){box(3.28,.26+i*.47,-4.74,2.32,.04,.49,wood);box(4.23,.26+i*.47,-3.8,.46,.04,1.3,wood)
for(let j=0;j<6;j++){let x=2.365+j*.363,y=.45+i*.47;box(x,y,-4.73,.34,.32,.416,i===4?cream:'#c79862',.013);sign(String.fromCharCode(65+i)+' 0'+(j+1),x,y,-4.52,.215,.084,pine,cream)}
for(let j=0;j<3;j++)box(4.23,.45+i*.47,-4.2+j*.41,.39,.32,.38,[cream,mint,orange][j],.019)}
for(let x of [2.15,4.43])for(let z of [-4.95,-4.52])rod(x,1.23,z,.024,2.46,pine)
for(let z of [-4.41,-3.2])for(let x of [4.03,4.43])rod(x,1.23,z,.02,2.46,pine)
for(let {g,l,root,ms} of batches.values()){let inst=new T.InstancedMesh(g,l,ms.length);ms.forEach((v,i)=>inst.setMatrixAt(i,v));inst.castShadow=root===base&&l!==mat(floor);inst.receiveShadow=true;root.add(inst)}
const sky=new T.HemisphereLight(0xfffbf3,0xe5d9cc,1.22),sun=new T.DirectionalLight(0xfff4dc,2.16);sun.position.set(4,6,8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.1,far:24});sun.shadow.normalBias=.002;sun.shadow.bias=-.00022;scene.add(sky,sun);let bulbs=[]
for(let z of [-3.75,-.96,1.30,3.56])for(let x of [-2.05,.51,3.07]){let light=new T.PointLight(0xffdfae,.56,4);light.position.set(x,2.18,z);scene.add(light);bulbs.push(light)}
const views=[
['全店鸟瞰',[5.2,12,13.4],[0,.54,0],'90 ㎡ · 空间总览','假定净宽 9 米、进深 10 米。前场留出迎宾区，后场集中交件、加工与补货。'],
['正上方',[0,18,.02],[0,0,0],'平面布局','桌列间净距约 1.16 米，左侧取豆通道约 1.26 米。长边坐人，短边留给通行。'],
['进店',[.51,1.6,4.94],[.42,.71,-3.22],'入口与等候区','前排中间不摆桌。进门后从中桌两侧前往后场右端登记，沿左墙选色。'],
['座位',[-.45,1.39,2.34],[.51,.84,1.29],'四人拼豆桌','140 × 80 厘米，桌高 75 厘米。每人独立托盘、色碟、支架和镊子。吊灯底距桌面约 1.5 米。'],

['取豆墙',[-2.96,1.59,3.95],[-4.12,1.32,.84],'三组色号架','每组 15 列 × 7 层，共 315 格。221 色各放一盒，剩余位置加放黑白和高频色。'],
['服务台',[-.91,1.92,-.18],[-1.76,1.31,-3.68],'登记 · 交件 · 领取','面向服务台，从右到左依次登记、交件、取件。台后预留约 81 厘米单人操作带。'],
['烫豆区',[-1.72,1.59,-3.92],[-3.55,1.24,-4.61],'员工烫制台','双耐热垫，熨斗一用一备。右端放冷却板，上方设集气罩，排风路径待现场确认。'],
['库存间',[2.46,1.62,-2.8],[3.42,1.24,-4.67],'约 5 ㎡ · 备货间','移门外滑，L 形货架按层编号。重箱下置，常用色放中层，右侧分类存放工具和包装。'],['桌面特写',[.101,1.074,1.79],[.156,.777,1.503],'坐下看桌面','每人约 70 × 40 厘米。按 2.6 毫米间距示意拼豆图案，左右分别放分色碟与镊子。']]
const entry=views.findIndex(([name])=>name==="进店")
let idx=entry,tags=false,night=false,dirty=true
const markers=[['成品领取',-3.63,1.27,-3.2],['服务台',-.33,1.45,-3.15],['库存间',3.4,2.2,-4],['取豆墙',-4,2.22,.55],['32 席',.51,.94,1.30],['入口',.51,.15,4.86]]
for(let [s] of markers){let a=document.createElement('span');a.textContent=s;$('#labels').append(a)}
function show(i){idx=i;let [name,p,t,title,desc]=views[i];cam.position.set(...p);ctl.target.set(...t);cam.fov=i<2?44:i===8?39:i===entry?T.MathUtils.clamp(T.MathUtils.radToDeg(2*Math.atan(.94/cam.aspect)),59,99):68;cam.zoom=i<2?Math.min(1,cam.aspect*(i===0?1.07:1.14))*(innerWidth<650?.85:1):1;cam.updateProjectionMatrix();ctl.update();$('#panel').innerHTML='<strong>BEAD ISLE　/　0'+(i+1)+'</strong><h2>'+title+'</h2><p>'+desc+'</p>';[...$('nav').children].forEach((a,j)=>a.classList.toggle('on',i===Number(a.dataset.view)));dirty=true}
views.forEach(([n],i)=>{let b=document.createElement('button');b.dataset.view=i;b.textContent=n;b.onclick=()=>show(i);if(i===entry)$('nav').prepend(b);else $('nav').append(b)})
$('#tag').onclick=e=>{tags=!tags;e.target.classList.toggle('on',tags);dirty=true}
$('#clean').onclick=e=>{$('#panel').hidden=!$('#panel').hidden;e.target.textContent=$('#panel').hidden?'显示说明':'隐藏说明'}
function mood(){scene.background=new T.Color(night?0x243534:0xeeeae1);sky.intensity=night?.57:1.22;sun.intensity=night?.18:2.16;bulbs.forEach(b=>b.intensity=night?3.5:1.08);dirty=true}
$('#day').onclick=e=>{night=!night;mood();e.target.textContent=night?'切换日景':'切换夜景';e.target.classList.toggle('on',night)}
function resize(){cam.aspect=innerWidth/innerHeight;r.setSize(innerWidth,innerHeight);show(idx)}
window.onresize=resize;resize();mood();ctl.addEventListener('change',()=>dirty=true)
window.onkeydown=e=>{let k=e.key.toLowerCase();if(!['a','s','d','w'].includes(k))return;let v=cam.getWorldDirection(V());v.y=0;v.normalize().applyAxisAngle(V(0,1,0),{a:1,d:-1,s:2,w:0}[k]*Math.PI/2).multiplyScalar(.24);cam.position.add(v);ctl.target.add(v);ctl.update();dirty=true}
r.domElement.ondblclick=e=>{let ray=new T.Raycaster;ray.setFromCamera({x:2*e.clientX/innerWidth-1,y:1-2*e.clientY/innerHeight},cam);let hit=ray.intersectObjects(scene.children.filter(g=>g.visible))[0];if(hit){let d=cam.position.clone().sub(hit.point);ctl.target.copy(hit.point);cam.position.copy(hit.point).addScaledVector(d,.56);ctl.update();dirty=true}}
function render(){if(dirty){dirty=false;for(let [g,test]of anchors)g.visible=test(cam.position);closeBoard.visible=true;r.render(scene,cam);markers.forEach(([,x,y,z],i)=>{let p=V(x,y,z).project(cam),s=$('#labels').children[i].style;s.display=tags&&p.z<1&&p.z>-1?'':'none';s.left=(1+p.x)*50+'%';s.top=(1-p.y)*50+'%'})}requestAnimationFrame(render)}render()
