import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js'
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js'
import {GTAOPass} from 'three/examples/jsm/postprocessing/GTAOPass.js'
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js'
import * as T from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
const $=s=>document.querySelector(s), V=(...a)=>new T.Vector3(...a), scene=new T.Scene,cam=new T.PerspectiveCamera(44,1,.025,100),r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
document.body.append(r.domElement);r.shadowMap.enabled=true;r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=true;r.shadowMap.type=T.PCFSoftShadowMap;r.setPixelRatio(Math.min(1.65,devicePixelRatio));const ctl=new OrbitControls(cam,r.domElement);ctl.maxPolarAngle=1.554;ctl.minDistance=.28;ctl.maxDistance=42;ctl.zoomToCursor=true
let seed=12;const rand=()=> (seed=seed*16807%2147483647)/2147483647
const pine='#175b50',orange='#ed8450',cream='#fff8e5',black='#303a36',brass='#c29456',mint='#7fb3a0',yellow='#f8bc45',wall='#f4ead7'
function texture(w,h,fn){let a=document.createElement('canvas');a.width=w;a.height=h;fn(a.getContext('2d'),w,h);let m=new T.CanvasTexture(a);m.colorSpace=T.SRGBColorSpace;m.anisotropy=8;return m}
const wood=texture(512,256,c=>{c.fillStyle='#dfb47f';c.fillRect(0,0,512,256);for(let i=0;i<1700;i++){c.fillStyle=rand()<.5?'#74392214':'#ffefcb30';c.fillRect(rand()*512,rand()*256,rand()*210,rand()*1.6)}})

const floor=texture(1800,2000,(c,w,h)=>{
c.scale(2,2)
for(let i=0;i<45;i++){
let x=i*20
for(let y=-rand()*150;y<1000;y+=165){
let tone=rand()*22;c.fillStyle='rgb('+[225-tone,188-tone,148-tone]+')';c.fillRect(x,y,20,165)
for(let j=0;j<490;j++){c.fillStyle=rand()<.5?'#76391314':'#ffefcc34';let yy=rand()*165;c.fillRect(x+rand()*20,y+yy,.16+rand()*.43,Math.min(165-yy,rand()*65))}
c.strokeStyle='#63351d63';c.lineWidth=.29;c.strokeRect(x,y,20,165)}}
function shade(x,z,w,d,b){c.save();c.filter='blur('+b+'px)';c.fillStyle='#47332057';c.fillRect(450+(x-w/2)*100,500+(z-d/2)*100,w*100,d*100);c.restore()}

// Dappled light cast through the right-hand casement
c.save()
c.filter='blur(5px)';c.transform(1,-.22,.48,1,0,164)
for(let j=0;j<3;j++){
let g=c.createLinearGradient(0,0,860,0);g.addColorStop(.06,'#fff9c900');g.addColorStop(.55,'#fff7c87c');g.addColorStop(.99,'#fff7da85')
c.fillStyle=g;c.fillRect(-130,631+j*103,786,94)}
for(let i=0;i<400;i++){c.beginPath();c.fillStyle='#6f632f28';c.ellipse(362+rand()*192,630+rand()*201,3+rand()*8,rand()*7,rand()*Math.PI,0,7);c.fill()}
c.restore()
shade(0,-5,9,.6,15);shade(0,5,9,.5,16)
for(let a of [-1,1])shade(4.4*a,0,.4,10,18)
shade(-3.34,0,2.42,10,18);shade(3.65,0,1.65,10,15);shade(0,-4.5,4.62,1.1,23)
shade(.1,-1.78,2.42,.49,10);shade(.1,.71,1.74,2.55,19)
for(let x of [-.68,.88])for(let z of [-.05,.71,1.47])shade(x,z,.5,.5,5)
for(let x of [-1.65,-.55,.55,1.65])shade(x,-3.94,.52,.52,8)
shade(-1.85,3.43,.85,1.47,10)
})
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
const rainbow=Array.from({length:84},(_,i)=>tinyBeads('#'+new T.Color().setHSL((i%12)/13-.012,.7,.33+Math.floor(i/12)*.077).getHexString()))
const bins=Array.from({length:105},(_,i)=>tinyBeads('#'+new T.Color().setHSL(i<35?.91+i%7*.039:i<70?.33+i%7*.067:.07,i>=70?.07+i%7*.046:.67,i>=70?.14+i%7*.115:.34+Math.floor(i%35/7)*.115).getHexString()))
const glass=new T.MeshStandardMaterial({transparent:true,opacity:.12,color:'#eaffff',roughness:.16,depthWrite:false})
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

mat(floor).roughness=.57;mat(floor).bumpMap=floor;mat(floor).bumpScale=.0014
mat(wood).map=oak;mat(wood).bumpMap=oak;mat(wood).bumpScale=.001;mat(wood).roughness=.48
mat(brass).metalness=.52;mat(brass).roughness=.22

box(0,-.105,0,9.18,.2,10.18,wood,.04);box(0,-.006,0,9,.012,10,floor)
function section(test){root=new T.Group;scene.add(root);anchors.push([root,test])}
section(c=>c.z>-5);box(0,1.62,-5.05,9.1,3.24,.1,wall);box(0,.1,-4.98,9,.2,.05,pine)
const heart=['0110110','1111111','1111111','0111110','0011100','0001000'],flower=['0022200','2022202','2221222','2111112','2221222','2022202','0022200']
function art(x,y,z,size,side,k){let p=k%2?flower:heart;for(let [j,row]of p.entries())for(let [i,u]of [...row].entries())if(+u){let a=(i-3)*size;rod(x+(side?0:a),y+(3-j)*size,z+(side?a:0),size*.468,.032,+u==2?colors[k]:k%2?yellow:colors[k],side?0:Math.PI/2,side?Math.PI/2:0);rod(x+(side?-.018:0),y+(3-j)*size,z+(side?0:.018+a),size*.18,.004,cream,side?0:Math.PI/2,side?Math.PI/2:0)}}
let num=0
// Real hollow beads at the featured workstation, textured boards in the distance.
const closeBoard=new T.Group()
scene.add(closeBoard)
const profile=[[.00059,0],[.00124,0],[.00129,.00006],[.00129,.00254],[.00121,.0026],[.00064,.0026],[.00059,.00252],[.00059,0]].map(p=>new T.Vector2(...p))
const beads=new T.InstancedMesh(new T.LatheGeometry(profile,12),new T.MeshStandardMaterial({roughness:.41}),6400)
const pegs=new T.InstancedMesh(new T.CylinderGeometry(.00036,.00052,.0018,6),mat('#d0d6cd'),9604)
let bi=0,pi=0
for(let i=-48;i<49;i++)for(let j=-48;j<49;j++){
let x=.38+j*.0026,z=1.47-i*.0026
if(Math.pow((i/27)**2+(-j/27)**2-1,3)<(i/27)**2*(-j/27)**3){
beads.setMatrixAt(bi,new T.Matrix4().makeTranslation(x,.7836,z))
beads.setColorAt(bi++,new T.Color(Math.hypot(i+12,j+16)<4?'#ffe7c0':i*i+j*j<380?'#eb8869':i*i+j*j<720?'#cf5747':'#9c3932'))
}else pegs.setMatrixAt(pi++,new T.Matrix4().makeTranslation(x,.7845,z))}
beads.count=bi;pegs.count=pi;closeBoard.add(beads,pegs)


function station(X,P,b,focus=false){
num++
box(X,.759,P,.624,.015,.345,cream,.007);box(X,.775,P,.26,.016,.26,'#d7e2dc',.006)
let pat=pattern[(num+1)%6];top(X,.7835,P,.254,.254,focus?"#e4e5dd":pat,b)
for(let v of [-1,1]){box(X+v*.31,.775,P,.005,.022,.345,wood);box(X,.775,P+v*.171,.62,.022,.004,wood)}
for(let k=0;k<3;k++){let f=X-.24+k*.006;rod(f,.785,P+(k-1)*.1,.044,.031,cream);rod(f,.802,P+(k-1)*.1,.04,.002,bins[(num*9+k*5)%104]);add(geo.rim??=new T.TorusGeometry(.042,.002,6,32),cream,f,.803,P+(k-1)*.1,Math.PI/2)}
for(let k of [-1,1])box(X+.164+k*.006,.774,P,.005,.006,.148,metal,0,k*.062)
box(X+.164,.774,P-.071,.016,.006,.009,metal,.002)
box(X+.245,.78,P,.084,.019,.152,black,.009);top(X+.245,.791,P,.074,.139,cream);top(X+.245,.792,P,.07,.07,pat,b);for(let v=0;v<4;v++)box(X+.245,.793,P+.041+.005*v,.058-v*.006,.001,.002,pine)

}
function seat(X,Z,b){
for(let u of [-1,1])for(let v of [-1,1])rod(X+u*.168,.22,Z+v*.162,.021,.44,wood,0,u*-.1)
chair(X,Z,b,flax)

}
function group(x,z,angle=0){root=new T.Group;root.rotation.y=angle;root.position.set(x,0,z);base.add(root)}
function table(x,z,w,d){
box(x,.722,z,w,.056,d,wood,.023)
box(x,.663,z,w-.15,.075,d-.15,wood,.01)
for(let a of [-1,1])for(let b of [-1,1]){let X=x+a*(w/2-.117),Z=z+b*(d/2-.10)
rod(X,.346,Z,.039,.69,wood);rod(X,.033,Z,.04,.065,brass)}}
const sage='#9da487',dark='#785133',trim='#bf8959'
function bench(x,z,w,b){
box(x,.195,z,w,.39,.5,wood,.025);box(x,.435,z,w-.016,.094,.502,flax,.045)
box(x,.632,z+b*.265,w,1.264,.077,wood,.033)
box(x,.81,z+b*.173,w-.049,.66,.132,flax,.061)
for(let i=-1;i<=1;i++)rod(x+i*w*.26,.806,z+b*.106,.012,.013,sage,Math.PI/2)}
function wallArt(x,y,z,k){
box(x,y,z,.58,.73,.05,wood,.017);box(x,y,z+.029,.532,.68,.017,cream)
art(x,y,z+.064,.055,false,k)}
function lamp(x,y,z,w){
box(x,y,z,w,.054,.088,brass,.017);box(x,y-.03,z,w-.04,.012,.069,glow,.005)}
function rail(x,z,w,y){
box(x,y,z,w,.044,.22,wood,.014)
for(let i=0;i<12;i++){let X=x+(i-5.5)*w/12
box(X,y+.09,z,w/12-.004,.134,.166,cream,.007)
box(X,y+.09,z+.084,w/12-.013,.113,.008,bins[3*i+9])
box(X,y+.064,z+.09,w/24,.023,.006,cream)}}
function pot(x,z,y,k){foliage(x,z,y,k)
if(k<.31||x< -2)return
for(let u of [-1,1]){
let pts=[]
for(let i=0;i<13;i++){
let p=[x+u*k*.29*Math.sin(i*.56)+.11*u,y+k*(.42-i*.082),z+.15+.24*Math.min(i/5,1)]
if(z>0&&x< -2) p=[x+.14+.21*Math.min(1,i/5),p[1],z+u*k*.32*Math.sin(i*.62)+u*.09]
pts.push(p)
if(i%2===0)blob(...p,k*.092,k*.154,k*.039,['#557633','#738941','#a3aa44'][i%3],u*Math.cos(i)*.83)}
stroke(pts,.0035,'#527236')}}
// Window, broad sill and pleated linen
section(c=>c.x<4.51)
box(4.55,1.62,-1.21,.10,3.24,7.58,wall)
box(4.55,.31,3.79,.1,.62,2.42,wall)
box(4.55,3.05,3.79,.1,.38,2.42,wall)
const outside=texture(512,512,(c,w,h)=>{c.fillStyle='#fcf6df';c.fillRect(0,0,w,h);c.filter='blur(10px)';for(let j=0;j<420;j++){c.fillStyle=['#96ae5944','#f7ffaa99','#b3bb7944','#89a64755'][j%4];c.beginPath();c.arc(rand()*512,rand()*422+170,rand()*34,0,7);c.fill()}})
const garden=new T.MeshBasicMaterial({map:outside})
box(4.61,1.75,3.79,.03,2.27,2.42,garden)
for(let z of [2.59,3.79,4.96])box(4.48,1.75,z,.086,2.28,.056,wood)
for(let y of [.64,2.86])box(4.48,y,3.79,.115,.064,2.42,wood)
for(let z of [2.63,4.94]){
let g=new T.PlaneGeometry(.43,2.74,72,28),p=g.attributes.position
for(let i=0;i<p.count;i++){let u=p.getX(i),v=p.getY(i),a=Math.exp(-((v+.31)**2)*5);p.setXYZ(i,4.28+.056*Math.sin(u*92)*(1-a*.62)+a*.065,1.69+v,z+(z>3?-1:1)*(.215+u)*(1-a*.65))}
g.computeVertexNormals();let silk=new T.MeshStandardMaterial({color:'#fff5dd',side:T.DoubleSide,transparent:true,opacity:.82,roughness:1})
add(g,silk,0,0,0);box(4.33,1.39,z+(z>3?-.08:.08),.106,.065,.18,brass,.029)}
section(c=>c.x>-4.51);box(-4.55,1.62,0,.10,3.24,10,wall)
section(c=>c.z<5&&c.y<3.25)
for(let x of [-4.48,-2.37,-.78,.78,2.61,4.46])box(x,1.62,5,.064,3.24,.069,wood)
for(let x of [-2.65,2.65]){
box(x,1.65,5.09,3.70,3.16,.04,garden);box(x,.25,5,3.7,.5,.09,wood);box(x,3,5,3.7,.48,.104,wall)}
box(0,2.88,5,1.6,.72,.13,wood)
root=base
// Back alcove with individual workstations
box(0,1.6,-4.975,4.61,3.2,.047,sage)
for(let j=0;j<=4;j++)box(-2.2+j*1.1,1.024,-4.409,.063,2.048,1.132,wood,.025)
for(let x of [-1.65,-.55,.55,1.65]){
box(x,.723,-4.588,1.066,.054,.72,wood,.02);box(x,1.995,-4.64,1.096,.085,.71,wood,.018)
box(x,1.343,-4.93,1.054,1.24,.041,wood)
rail(x,-4.81,.95,.95);lamp(x,1.925,-4.4,.8)
station(x,-4.475,1);seat(x,-3.935,1);pot(x+.21,-4.55,2.05,.39)}
// Privacy screen and artwork shelf
box(.1,.29,-1.78,2.26,.58,.42,wood,.024)
for(let y of [.59,.967])box(.1,y,-1.78,2.32,.045,.446,wood,.019)
for(let x of [-1.006,-.281,.481,1.203])box(x,.768,-1.78,.037,.363,.41,wood)
for(let i=0;i<16;i++)box(-.94+i*.139,.363,-1.563,.129,.238,.04,bins[(i*5)%105],.005)
pot(-.818,-1.78,.99,.52);pot(1.04,-1.78,.99,.45)
function mosaic(x,y,z,rows,palette,pitch=.027){
rows.forEach((row,j)=>[...row].forEach((v,i)=>{if(v==='.')return
let a=x+(i-row.length/2)*pitch,h=y+(rows.length-j-.5)*pitch
rod(a,h,z,pitch*.5,.044,palette[+v],Math.PI/2);rod(a,h,z+.023,pitch*.21,.003,dark,Math.PI/2)}))}
mosaic(.61,.991,-1.685,['1.......1','11.....11','122111221','111111111','101111101','133414331','111101111','.1111111.'],[black,'#e59452','#f3929b','#fdebcc',black],.034)
mosaic(-.66,.614,-1.68,['..111..','.12121.','1121112','1112111','..222..','..020..','..222..'],[black,'#c65736',cream],.038)
for(let i=0;i<5;i++)jar(-.285+i*.157,.615,-1.76,i*7)
art(.826,.757,-1.66,.037,false,1)
for(let i=0;i<5;i++)for(let j=0;j<=12+3*i;j++){let a=j*Math.PI/(12+3*i),d=.12+.035*i
rod(-.202+d*Math.cos(a),1.009+d*Math.sin(a),-1.72,.019,.062,['#699392','#98af62','#ffcb57','#e58e57','#c1523d'][i],Math.PI/2)}
// Two family nooks
for(let z of [-3.69,-1.34]){
table(-3.39,z,1.58,.87)
for(let b of [-1,1]){
bench(-3.39,z+b*.811,1.69,b)
for(let a of [-1,1])station(-3.39+a*.39,z+b*.223,b)}
vase(-3.39,.75,z);group(-4.44,z,Math.PI/2)
for(let i=-1;i<=1;i++)wallArt(i*.689,1.805,0,i+2)
root=base}
// Ribbed translucent side wings, rounded hardwood stiles
const ribbed=new T.MeshStandardMaterial({color:'#fff2d6',opacity:.52,transparent:true,depthWrite:false,roughness:.29})
function wing(z){
box(3.796,.616,z,1.382,1.232,.081,wood,.04)
box(3.9,1.64,z,1.116,.83,.049,ribbed)
for(let i=0;i<36;i++)rod(3.371+i*.03,1.636,z,.011,.822,ribbed)
stroke([[3.328,1.21,z],[3.328,1.87,z],[3.37,2.006,z],[3.527,2.057,z],[4.46,2.057,z]],.028,trim)
box(3.9,1.231,z,1.15,.043,.072,trim,.014)}
for(let i=0;i<=4;i++)wing(-4.78+i*1.824)
for(let i=0;i<4;i++){
let z=-3.868+i*1.824
group(4.46,z,-Math.PI/2)
box(0,1.09,0,1.8,2.18,.065,wood)
box(0,1.53,.039,1.63,1.098,.036,'#d1ae82')
box(0,.724,.443,1.728,.052,.813,wood,.021)
box(0,2.061,.306,1.799,.084,.736,wood,.018)
rail(0,.165,1.51,.998);rail(0,.165,1.51,1.18);lamp(0,1.99,.497,1.36)
for(let a of [-1,1])station(a*.405,.57,1)
for(let a of [-1,1])seat(a*.405,1.144,1)
pot(-.47,.307,2.105,.464);pot(.48,.27,2.105,.295);root=base}
// Window pair
group(4.46,3.78,-Math.PI/2);table(0,.456,1.89,.724)
for(let x of [-.426,.426]){station(x,.53,1);seat(x,1.04,1)}
vase(0,.751,.38);pot(.764,.428,.75,.244)
root=base
// Shared table
group(.1,.71,-Math.PI/2);table(0,0,2.38,1.08)
for(let a of [-.76,0,.76])for(let b of [-1,1]){
station(a,b*.28,b,a>0&&b<0);seat(a,b*.799,b)}
for(let i=0;i<4;i++)box(-.93+i*.169,.782,0,.152,.061,.123,bins[i*14],.01)
root=base
// Display prints facing the entrance
for(let i=0;i<3;i++)wallArt(-4.13+.697*i,1.858,-4.949,i+1)
pot(2.358,-4.27,0,.84)
pot(-1.321,-1.782,0,.598)
pot(2.17,4.449,0,.885)
for(let j=0;j<3;j++)vase(.09+.063*j,.764,.567+.087*j)
for(let j=0;j<2;j++)pot(2.085+j*.40,-4.72,0,.524)
// Staff area on the left, storage accessible from thermal bench
box(-3.421,1.496,.048,2.15,2.992,.086,wall)
box(-3.906,1.245,2.093,1.176,2.49,.087,wood)
box(-2.881,2.29,2.044,.882,.397,.075,wall)
sign('库存间',-2.876,2.285,2.084,.61,.156,cream,pine)
box(-2.48,1.246,1.55,.125,2.492,3.025,wood)
box(-2.48,1.065,3.54,.121,2.13,.95,wall)
for(let j=0;j<5;j++){
box(-3.49,.25+.42*j,.374,1.893,.042,.482,wood)
for(let i=0;i<5;i++){let x=-4.222+.368*i,y=.44+.42*j;box(x,y,.38,.341,.31,.414,j%2?cream:'#c79862',.013);sign('ABCDE'[j]+' '+String(i+1).padStart(2,'0'),x,y,.591,.206,.082,pine,cream)}
box(-4.27,.25+.42*j,1.29,.43,.042,1.256,wood)
for(let i=0;i<3;i++)box(-4.254,.421+.42*j,.872+i*.414,.377,.286,.352,i%2?flax:salmon,.014)}
for(let x of [-4.44,-2.57])for(let z of [.137,.614])rod(x,1.12,z,.023,2.24,dark)
for(let x of [-4.43,-4.08])rod(x,1.12,1.879,.022,2.24,dark)
group(.5,.55,Math.PI/2)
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
box(-3.35,2.04,-4.67,2.22,.24,.65,'#a7afab',.03);box(-3.35,2.62,-4.79,.56,1,.38,'#c4c9c3');box(-3.35,1.911,-4.63,2,.016,.46,glow)

root=base
// 224 colour drawers
for(let j=0;j<8;j++){
box(-2.247,.61+j*.177,1.596,.371,.023,2.863,wood)
for(let k=0;k<28;k++){
let a=.215+k*.102,h=.696+j*.177,n=j*28+k
box(-2.226,h,a,.276,.149,.099,'#e5e0d6',.006)
box(-2.079,h,a,.022,.138,.094,j===0?bins[70+k]:rainbow[[10,9,8,7,5,2,0][j-1]+Math.floor(k/4)*12],.004)
box(-2.061,h,a,.015,.141,.097,glass,.003);box(-2.045,h+.036,a,.027,.009,.076,glass)
sign(n<221?String(n+1).padStart(3,'0'):'+',-2.047,h-.037,a,.061,.027,black,cream,Math.PI/2)}}
box(-2.26,.302,1.59,.39,.604,2.865,wood)
for(let j=0;j<4;j++){box(-2.064,.324,.527+j*.711,.027,.542,.689,wood);box(-2.043,.488,.527+j*.711,.026,.017,.213,brass)}
box(-2.245,2.045,1.59,.456,.063,2.896,wood,.021)
for(let j=0;j<6;j++)pot(-2.276,.353+j*.464,2.08,.302+rand()*.215)
// Rounded check-in counter and fluted front
box(-1.945,.47,3.43,.739,.94,.613,wood,.06)
box(-1.945,.972,3.43,.814,.064,.613,wood,.026)
for(let z of [3.124,3.736]){rod(-1.945,.476,z,.368,.925,wood);rod(-1.945,.972,z,.407,.064,wood)
for(let j=0;j<27;j++){let a=j*Math.PI/26;rod(-1.945+.368*Math.cos(a),.47,z+(z>3.4?1:-1)*.368*Math.sin(a),.016,.914,trim)}}
for(let j=0;j<14;j++)rod(-1.568,.47,3.147+j*.043,.018,.914,trim)
group(-1.945,3.43,Math.PI/2);art(0,.489,.432,.069,false,1)
box(0,1.047,0,.31,.081,.216,black,.018);box(0,1.224,0,.422,.286,.048,black,.018)
sign('豆屿    BEAD ISLE',0,1.223,.026,.398,.256,cream,pine)
vase(-.46,1.006,0)
for(let j=0;j<3;j++)box(.401,1.02+j*.033,.04,.4,.029,.31,cream,.01)
root=base
section(c=>c.y<3.24)
box(0,3.276,0,9,.071,10,'#f4e7d3')
for(let x of [-2.21,2.28])box(x,3.13,0,.209,.224,10,wood,.014)
for(let z of [-2.73,2.931])box(0,3.147,z,9,.186,.18,wood,.013)
for(let x of [-3.36,-1.482,1.626,3.706]){
box(x,3,0,.046,.046,9.63,dark)
for(let z of [-4.33,-2.33,-.33,1.67,3.67]){rod(x,2.85,z,.063,.261,brass);rod(x,2.712,z,.054,.014,glow)}}
for(let z of [-.09,1.51])rod(.1,2.736,z,.005,.992,dark)
box(.1,2.239,.71,.11,.077,2.056,brass,.023);box(.1,2.196,.71,.083,.016,2.016,glow)
for(let z of [-3.69,-1.34]){rod(-3.39,2.687,z,.007,1.043,dark);lamp(-3.39,2.156,z,1.172)}
root=base
for(let {g,l,root,ms} of batches.values()){let inst=new T.InstancedMesh(g,l,ms.length);ms.forEach((v,i)=>inst.setMatrixAt(i,v));inst.castShadow=(root===base||root.parent===base)&&l!==mat(floor)&&!l.transparent;inst.receiveShadow=true;root.add(inst)}
const sky=new T.HemisphereLight(0xfffbf3,0xe5d9cc,1.22),sun=new T.DirectionalLight(0xfff4dc,2.16);sun.position.set(5,5,8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.1,far:24});sun.shadow.normalBias=.002;sun.shadow.bias=-.00022;scene.add(sky,sun);let bulbs=[]

for(let [x,y,z] of [[-3.37,2,-3.69],[-3.37,2,-1.34],[.1,2.11,.71],[-1.23,2.06,2.8],[-3.6,1.83,3.43],[-3.65,2.16,1.04],[3.42,2.18,3.71],...[0,1,2,3].map(i=>[4,1.9,-3.868+i*1.824]),...[-1.65,-.55,.55,1.65].map(x=>[x,1.841,-4.472])]){
let l=new T.PointLight(0xffda99,1,3.15);l.position.set(x,y,z);scene.add(l);bulbs.push(l)}
// Contact shading, rendered at rest. During navigation keep the lightweight direct render.
const fancy=r.capabilities.isWebGL2&&r.extensions.has('EXT_color_buffer_float')
let composer,ao,refine
if(fancy){
composer=new EffectComposer(r)
composer.addPass(new RenderPass(scene,cam))
ao=new GTAOPass(scene,cam,innerWidth,innerHeight)
ao.updateGtaoMaterial({radius:.32,thickness:.44,samples:12,scale:1.15})
ao.blendIntensity=.87;composer.addPass(ao);composer.addPass(new OutputPass())}
const views=[
['鸟瞰',[4,13,12.8],[0,.63,0],'90 ㎡ · 28 席','入口左侧是接待和选色区，右侧是窗边位。沿两侧走道进入安静区。'],
['平面',[0,16,.03],[0,0,0],'9 × 10 米 · 布局','左侧两组四人位，右侧四组双人位，后方四个单人位，中央六席，临窗两席。'],
['进店',[.15,1.55,4.935],[.04,.912,-1.55],'从门口看进去','左手边登记选色，右手边临窗。顺着中央长桌望过去，作品柜后面是安静的单人位。'],
['双人位',[1.52,1.48,2.682],[3.97,1.13,1.386],'两人并肩','每组宽约 1.82 米。独立座椅与木质侧板遮挡邻桌视线，上半段用竖纹透光板。'],
['坐下来',[3.26,1.197,1.93],[4.3,.933,1.34],'双人位 · 坐姿视线','灯带下方是随手可取的常用色抽屉。独立的材料盘给每个人留出操作范围。'],
['单人位',[.89,1.523,-2.37],[.042,1.091,-4.65],'后排 · 四个安静角落','1.1 米宽的木框分出独立工位。身后留出走道，展示柜遮住从入口直望过来的视线。'],
['四人位',[-1.386,1.623,-2.591],[-3.371,1.023,-1.331],'好友卡座','沿墙两组软包卡座，桌宽 1.58 米。四人各有托盘，拼大图时可以合用桌面。'],
['临窗',[1.623,1.524,2.682],[4.352,1.015,3.992],'窗边 · 两席','薄帘过滤日光，临窗桌面留给两个人。窗位与窗外景色为设计假设。'],
['桌面',[.691,1.022,1.566],[.38,.78,1.47],'共享桌 · 近看拼豆','中央长桌 2.38 × 1.08 米。这个位子的心形图样由立体中空拼豆组成。'],
['取豆墙',[-1.017,1.535,3.017],[-2.091,1.278,1.472],'224 格 · 色号墙','八排抽屉，221 色加三个机动格。下柜放备用材料，座位旁备高频色。'],
['前台',[.19,1.55,4.835],[-1.93,1,3.41],'入口 · 接待与交件','圆角木台靠近入口，减少来访者穿过座位区。员工从台后进入烫制区。'],
['烫豆',[-2.918,1.619,4.839],[-4.06,1.263,3.423],'员工操作台','双耐热垫与压平板分区。排风罩和插座位置仅为预留，需按现场条件复核。'],
['库存',[-2.891,1.493,2.556],[-3.711,1.216,.417],'前台后方 · 备货间','两组五层货架按层编号。沿墙补货，后排座位无需让行。']]
const entry=views.findIndex(([name])=>name==="进店")
let idx=entry,tags=false,night=false,dirty=true

const planCamera=new T.OrthographicCamera(-5,5,5,-5,.1,50)
planCamera.position.set(0,17,0);planCamera.up.set(0,0,-1);planCamera.lookAt(0,0,0)
const markers=[['库存',-3.53,2,1.52],['烫制',-3.56,1.6,3.88],['入口',0,.18,4.83],['四人卡座 × 2',-3.4,1.5,-2.4],['安静单人 × 4',0,2,-4.3],['双人卡座 × 4',3.62,2,-1.17],['共享长桌 · 6 席',.1,1.25,.71],['临窗 · 2 席',3.7,1.22,3.8],['前台',-1.92,1.45,3.43],['取豆墙',-2.16,2.29,1.6]]
for(let [s] of markers){let a=document.createElement('span');a.textContent=s;$('#labels').append(a)}
function show(i){idx=i;let [name,p,t,title,desc]=views[i];cam.position.set(...p);ctl.target.set(...t);ctl.enabled=i!==1
let planHeight=Math.max(6.85,5.36/cam.aspect)
Object.assign(planCamera,{left:-planHeight*cam.aspect,right:planHeight*cam.aspect,top:planHeight,bottom:-planHeight})
planCamera.updateProjectionMatrix()
cam.fov=i<2?44:i===8?43:i===entry?T.MathUtils.clamp(T.MathUtils.radToDeg(2*Math.atan(1.18/cam.aspect)),64,103):68;cam.zoom=i<2?Math.min(1,cam.aspect*(i===0?1.07:1.14))*(innerWidth<650?.85:1):1;cam.updateProjectionMatrix();ctl.update();$('#help').textContent=i===1?'入口在下方 · 点击区域标注查看分区':'拖动旋转 · 滚轮缩放 · WASD 移动 · 双击聚焦'
$('#panel').innerHTML='<strong>BEAD ISLE　/　'+String(i+1).padStart(2,'0')+'</strong><h2>'+title+'</h2><p>'+desc+'</p>';[...$('nav').children].forEach((a,j)=>a.classList.toggle('on',i===Number(a.dataset.view)));dirty=true}
views.forEach(([n],i)=>{let b=document.createElement('button');b.dataset.view=i;b.textContent=n;b.onclick=()=>show(i);if(i===entry)$('nav').prepend(b);else $('nav').append(b)})
$('#tag').onclick=e=>{tags=!tags;e.target.classList.toggle('on',tags);dirty=true}
$('#clean').onclick=e=>{$('#panel').hidden=!$('#panel').hidden;e.target.textContent=$('#panel').hidden?'显示说明':'隐藏说明'}
function mood(){garden.color.set(night?0x434963:0xffffff);scene.background=new T.Color(night?0x243534:0xeeeae1);sky.intensity=night?.41:1.49;sun.intensity=night?.09:2.13;bulbs.forEach(b=>b.intensity=night?3:1.01);dirty=true}
$('#day').onclick=e=>{night=!night;mood();e.target.textContent=night?'切换日景':'切换夜景';e.target.classList.toggle('on',night)}
function resize(){cam.aspect=innerWidth/innerHeight;r.setSize(innerWidth,innerHeight);composer?.setSize(innerWidth,innerHeight);show(idx)}
window.onresize=resize;resize();mood();ctl.addEventListener('change',()=>dirty=true)
window.onkeydown=e=>{if(idx===1)return;let k=e.key.toLowerCase();if(!['a','s','d','w'].includes(k))return;let v=cam.getWorldDirection(V());v.y=0;v.normalize().applyAxisAngle(V(0,1,0),{a:1,d:-1,s:2,w:0}[k]*Math.PI/2).multiplyScalar(.24);cam.position.add(v);ctl.target.add(v);ctl.update();dirty=true}
r.domElement.ondblclick=e=>{if(idx===1)return;let ray=new T.Raycaster;ray.setFromCamera({x:2*e.clientX/innerWidth-1,y:1-2*e.clientY/innerHeight},cam);let hit=ray.intersectObjects(scene.children.filter(g=>g.visible))[0];if(hit){let d=cam.position.clone().sub(hit.point);ctl.target.copy(hit.point);cam.position.copy(hit.point).addScaledVector(d,.56);ctl.update();dirty=true}}
function render(){if(dirty){dirty=false;for(let [g,test]of anchors)g.visible=test(cam.position);closeBoard.visible=true;let lens=idx===1?planCamera:cam;r.render(scene,lens);clearTimeout(refine);if(composer&&idx!==8&&idx!==1)refine=setTimeout(()=>composer.render(),155);markers.forEach(([,x,y,z],i)=>{let p=V(x,y,z).project(lens),s=$('#labels').children[i].style;s.display=tags&&p.z<1&&p.z>-1?'':'none';s.left=(1+p.x)*50+'%';s.top=(1-p.y)*50+'%'})}requestAnimationFrame(render)}render()
