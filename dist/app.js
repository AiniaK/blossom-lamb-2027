const $=s=>document.querySelector(s),hero=new Image,main=$('main'),head=$('header'),title=$('h1'),story=$('p'),foot=$('footer'),music=new Audio('art_roseman-happy-cute-love-gentle-piano-solo-572638.mp3'),initial=[title.innerHTML,story.innerHTML,go.innerHTML]
hero.src='meadow.png'
music.loop=true;music.preload='none';music.playsInline=true;music.volume=.48

const noonDirection=new THREE.Vector3(-.095,1,.074).normalize()
const T=THREE,scene=new T.Scene,cam=new T.PerspectiveCamera(39,1,.1,100),R=software()
const {sin,cos,sqrt,PI,abs,max,min,pow}=Math,TAU=PI*2, V=(...p)=>new T.Vector3(...p)
let seed=892,rand=()=> (seed=seed*16807%2147483647)/2147483647
const clamp=x=>max(0,min(1,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
let w,h,stage='intro',delay,choice,flight=-20,chosen=-1,tx=0,ty=0,mx=0,my=0,started=0,t=0,turn=0
function group(parent,x=0,y=0,z=0){let a=new T.Group;parent.add(a);a.position.set(x,y,z);return a}
const sphere=new T.SphereGeometry(1,20,14),tiny=new T.SphereGeometry(1,8,6),mats={}
function paint(color){return mats[color]??=new T.MeshStandardMaterial({color,roughness:1})}
function mesh(parent,geo,color,x,y,z,a=1,b=1,d=1){let m=new T.Mesh(geo,typeof color=='object'?color:paint(color));m.position.set(x,y,z);m.scale.set(a,b,d);parent.add(m);return m}
function ball(parent,color,...args){return mesh(parent,sphere,color,...args)}
function wire(parent,points,r,color){let curve=new T.CatmullRomCurve3(points.map(p=>V(...p)));return mesh(parent,new T.TubeGeometry(curve,10,r,6,false),color,0,0,0)}
const sun=new T.DirectionalLight(0xffedd3,1.26);sun.position.copy(noonDirection);scene.add(sun,new T.HemisphereLight(0xfffaff,0xffc5ad,1.92))
let rim=new T.DirectionalLight(0xfff1da,1.28);rim.position.set(2,4,-5);scene.add(rim)
scene.fog=new T.FogExp2(0xb4d7ed,.024)
let sky=document.createElement('canvas');sky.width=sky.height=512
let ctx=sky.getContext('2d'),grad=ctx.createLinearGradient(0,0,0,512)
grad.addColorStop(0,'#a3cae9');grad.addColorStop(.67,'#b0d3ee');grad.addColorStop(1,'#e5e6d7');ctx.fillStyle=grad;ctx.fillRect(0,0,512,512)
let texture=new T.CanvasTexture(sky);texture.colorSpace=T.SRGBColorSpace;scene.background=texture
let paper=document.createElement('canvas');paper.id='paper';view.after(paper)
function size(){w=innerWidth;h=innerHeight;let pixelCap=innerWidth<600?1.25:1.65;R.setPixelRatio(min(pixelCap,devicePixelRatio,2100/w));R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()
paper.width=w*1.25;paper.height=h*1.25;let g=paper.getContext('2d'),im=g.createImageData(paper.width,paper.height)
for(let i=0;i<im.data.length;i+=4){let a=rand()*255;im.data.set([a,a,a,rand()>.986?220:114],i)}g.putImageData(im,0,0)}
onresize=size;size()
function batch(parent,list,geo=tiny){
let a=new T.InstancedMesh(geo,paint('#ffffff'),list.length),o=new T.Object3D
list.forEach(([color,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0],i)=>{o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.rotation.set(rx,ry,rz);o.updateMatrix();a.setMatrixAt(i,o.matrix);a.setColorAt(i,new T.Color(color))});parent.add(a);return a}
function blossom(arr,x,y,z,s,col,angle=0,n=5){
for(let i=0;i<n;i++){let a=i*TAU/n+angle;arr.push([col,x+cos(a)*s*.48,y+sin(a)*s*.48,z,s*.55,s*(n==5?.435:.345),s*.24,0,0,a])}
arr.push([col=='#fff9ed'?'#ffca75':'#e65426',x,y,z+s*.2,s*.235,s*.235,s*.158])}
const peach='#ffae8d',red='#f45135',cream='#fff9ed',apricot='#ff805a',pink='#ffd5bc',green='#81a15e'
const root=group(scene),body=group(root,0,1.39,0),neck=group(body,0,.44,.78),head3=group(neck,0,.76,.29)
head3.scale.set(.99,.965,.952)
const base=model(body,'cloud','#ffdabd'),throat=model(neck,'chest','#ffddc4')
let fluff=[],halo=[]
// Sample triangle area, avoiding dense clumps at subdivision poles.
const skin=base.geometry.attributes.position,idx=base.geometry.index.array,areas=[]
let area=0
for(let j=0;j<idx.length;j+=3){
 let [A,B,C]=[0,1,2].map(n=>V().fromBufferAttribute(skin,idx[j+n]))
 areas.push(area+=B.sub(A).cross(C.sub(A)).length())}
function surface(i,n){
 let sought=area*(i+rand())/n,lo=0,hi=areas.length-1
 while(lo<hi){let m=(lo+hi)>>1;if(areas[m]<sought)lo=m+1;else hi=m}
 let u=sqrt(rand()),v=rand(),pt=V()
 ;[1-u,u*(1-v),u*v].forEach((weight,k)=>pt.addScaledVector(V().fromBufferAttribute(skin,idx[3*lo+k]),weight))
 return [pt.x,pt.y,pt.z/1.17]}
base.scale.set(.78,.75,.81)
for(let i=0;i<1350;i++){
let [x,y,z]=surface(i,1350),l=.78+rand()*.182,q=.114+rand()*.137
let c=y>.38?['#fff9eb','#fff3df','#ffe9d1']:y<-.27?['#ffc9b1','#ffdbbe','#ffd2ba']:['#ffdfc3','#ffe9d2','#ffd2b6']
if(i%3==0)fluff.push([c[i%7%3],x*l,y*l,z*l*1.17,q,q*.94,q*.79])
let k=.997+rand()**2*.23,j=.009+rand()**2*.083
halo.push([i%4?c[i%3]:cream,x*k,y*k,z*k*1.16,j,j,j*.7])}
const haze=batch(body,fluff,sphere),lint=batch(body,halo)
// Place small cymes in the tangent frame of the Blender coat.
let coat=[]
for(let i=0;i<465;i++){
 let [x,y,z]=surface(i,465),p=V(x,y,z*1.17)
 let normal=V(x,y,z*.74).normalize(),axis=V(0,1,0).cross(normal).normalize(),up=normal.clone().cross(axis)
 // Lift neighbouring petals as a cluster while keeping their bases in the coat.
 let tuftLift=.5+.5*sin(10*x+3*z)*cos(7*y-4*z)
 let core=.938+.125*rand()+.057*sin(9*x+4*z)*cos(6*y-3*z)
 let loft=(.024+.102*tuftLift**2)*(.74+.26*smooth(y+.7))
 let n=3+Math.floor(rand()*4),phase=rand()*TAU
 for(let j=0;j<n;j++){
  let a=phase+j*2.4,d=j?.036+sqrt(rand())*.096:0
  let point=p.clone().multiplyScalar(min(1.125,core+(j?.155*rand()-.067:.024+rand()*.081))+loft*(j===1?.38:1))
   .addScaledVector(axis,d*cos(a)).addScaledVector(up,d*sin(a))
  let direction=normal.clone().addScaledVector(axis,.68*cos(a)).addScaledVector(up,.68*sin(a)).normalize()
  let basis=new T.Quaternion().setFromUnitVectors(V(0,0,1),direction).multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),a))
  let rot=new T.Euler().setFromQuaternion(basis)
  let front=z>.35||y>.25
  let strong=j===0&&rand()<(front?.55:.33)&&y>-.52+.13*sin(6*x+4*z)
  let r=(strong?.073+rand()*.053:.048+rand()*.048)*(1+.16*tuftLift)
  let c=strong?'#fffef3':tuftLift>.7&&j%2?'#fffaf0':y<-.24?'#ffe7d1':j%3?'#fff4dc':'#fffaf0'
  coat.push([c,...point.toArray(),r,r*.96,r*.39,rot.x,rot.y,rot.z])
 }
}
base.visible=haze.visible=false
// Keep a sparse veil of longer fibres, leaving clear gaps between locks.
lint.visible=true
const undercoat=[]
for(let i=0;i<1270;i++){
 let [x,y,z]=surface(i,1270),k=.42+rand()*.53,r=.07+rand()*.075
 undercoat.push([y>.27?'#fff1d6':y<-.27?'#ffcca7':'#ffd7b2',x*k,y*k,z*k*1.17,r*1.48,r*1.48,.94*r,rand()*3,rand()*3,rand()*3])
}
const cushionWool=batch(body,undercoat)
const fleece=batch(body,coat)
function garland(parent,pts){
 let sprigs=[]
 for(let [x,y,z,r,a] of pts)sprigs.push(['#fffef3',x,y,z,r,r,.48*r,-.45,a,rand()*TAU])
 let m=batch(parent,sprigs);m.userData.floret=true
}
garland(neck,[-1,1].flatMap(k=>[[.35*k,.39,.36,.088,.68*k],[.44*k,.21,.13,.073,1.2*k],[.29*k,.23,.43,.057,.53*k],[.18*k,.41,.46,.068,.38*k],[.39*k,.54,.16,.055,1.3*k]]))
const eyes=[],ears=[],stems=[],geos={}
// tapered face along the muzzle
const faceMesh=model(head3,'portrait','#fff0d8')
faceMesh.scale.set(.966,1.07,.95)
const face=faceMesh.geometry
// Fair the dorsal profile along the mesh rings. Blend at brow and nose tip
// and preserve the lower muzzle and cheeks.
const skinPoints=face.attributes.position
const ridge=new Map()
for(let i=0;i<skinPoints.count;i++){
 const z=skinPoints.getZ(i)
 if(abs(skinPoints.getX(i))<.0001&&z>0&&skinPoints.getY(i)>-.1)
  ridge.set(z,skinPoints.getY(i))
}
const profile=[...ridge].sort((a,b)=>a[0]-b[0])
for(let i=0;i<skinPoints.count;i++){
 const x=skinPoints.getX(i),y=skinPoints.getY(i),z=skinPoints.getZ(i)
 if(z<.09||z>.657)continue
 const k=profile.findIndex(p=>p[0]>=z)
 const [z0,y0]=profile[k-1],[z1,y1]=profile[k]
 const top=y0+(y1-y0)*(z-z0)/(z1-z0)
 const weight=smooth((z-.09)/.14)*smooth((.657-z)/.092)*smooth((y-top+.176)/.156)
 const target=.404-.616*z-.062*z*z
 skinPoints.setY(i,y+(target-top)*weight*Math.exp(-37*x*x))
}
face.computeVertexNormals()
let eyelid=1
// Sample once in portrait space so the ink inherits all face transforms.
const skinProbe=new T.Mesh(face,new T.MeshBasicMaterial({side:T.DoubleSide}))
function onFace(x,y){
 return new T.Raycaster(V(x,y,1),V(0,0,-1)).intersectObject(skinProbe,false)[0].point.toArray()
}
function ink(points,r,color){
 return wire(faceMesh,points.map(([x,y])=>onFace(x,y)),r,color)
}
ink([[-.079,-.068],[-.048,-.083],[0,-.099],[.048,-.083],[.079,-.068]],.011,'#dc5c3b')
ink([[0,-.099],[0,-.132],[0,-.16]],.006,'#d96148')
for(let k of [-1,1]){
 ball(faceMesh,'#d75236',...onFace(k*.068,-.074),.021,.012,.007).rotation.z=k*.42
 ink([[0,-.16],[k*.051,-.164],[k*.107,-.162],[k*.148,-.149]],.0073,'#e56c50').userData.lip=k
 eyes.push({side:k,center:V(...onFace(k*.282,.049))})

let ear=group(head3,k*.285,.154,-.06);ears.push(ear)
 let outerEar=model(ear,'ear','#fff1d9')
 outerEar.scale.set(k*1.07,.76,.78)
 const fold=x=>-.063*sin(PI*clamp(x/.71))-.17*x
 const p=outerEar.geometry.attributes.position
 for(let j=0;j<p.count;j++)p.setY(j,p.getY(j)+fold(p.getX(j)))
 outerEar.userData.inner=[]
 for(let j=0;j<form.lining[0].length;j+=3){
  let [x,y,z]=form.lining[0].slice(j,j+3)
  outerEar.userData.inner.push(x,y+fold(x)-.015,z)
 }
}
let crown=[]
for(let i=0;i<42;i++){let a=rand()*TAU,rad=sqrt(rand()),x=.31*rad*cos(a),z=.234*rad*sin(a)-.028,y=.37-.187*rad*rad+.051*sin(3*a),r=.037+rand()*.066;crown.push([cream,x,y,z,r,r*.91,r]);}
// Uneven little locks catch overhead light along the crown.
for(let j=0;j<16;j++){
 let a=j*2.4,r=.039+.022*sin(1.38*j)**2
 crown.push(['#fffef2',.236*cos(a),.396+.056*sin(j*3.36)-.055*cos(a)**2,.13*sin(a)-.018,r,r*1.22,r])
}
const tuft=batch(head3,crown);garland(head3,[[.11,.371,.09,.083,.35],[-.13,.356,.17,.067,-.28],[.037,.359,.203,.055,0]])
// Keep the back of the head woolly when the lamb turns away from the camera.
// Grow a continuous cap and nape from the actual rear surfaces.
function woolLayer(parent,skin,rows){
 const probe=new T.Mesh(skin.geometry,skinProbe.material),locks=[]
 for(let [row,[y,width,count]] of rows.entries()){
  for(let j=0;j<count;j++){
   let phase=row*3.76+j*2.4
   let x=width*(2*j/(count-1)-1)+.013*cos(phase),h=y+.022*sin(phase)
   let hit=new T.Raycaster(V(x,h,-1),V(0,0,1)).intersectObject(probe,false)[0]
   if(!hit)continue
   let p=hit.point.multiply(skin.scale),r=.092+.021*cos(phase*1.7)
   locks.push([j%3?'#fffdf0':'#fff4dc',p.x,p.y,p.z-.021,r,r*.97,r*.84,0,0,phase])
   locks.push([cream,p.x+.032*cos(phase),p.y+.048,p.z-.072,r*.64,r*.68,r*.58,0,0,phase])
  }
 }
 let layer=batch(parent,locks)
 layer.userData.floret=true;layer.userData.bias=.041
 return layer
}
const skullLocks=woolLayer(head3,faceMesh,[[.29,.224,5],[.2,.3,7],[.1,.344,8],[0,.36,9],[-.105,.33,8],[-.21,.254,6]])
const napeLocks=woolLayer(neck,throat,[[.78,.21,5],[.69,.29,7],[.59,.337,8],[.5,.39,9],[.4,.42,9],[.31,.455,10]])
let backWool=[]
for(let [x,y,z,r] of [[0,.34,-.274,.082],[-.17,.30,-.252,.068],[.17,.30,-.252,.068],[-.22,.20,-.245,.058],[.22,.20,-.245,.058],[0,.18,-.286,.061]])
 blossom(backWool,x,y,z,r,'#fff9ed',rand()*TAU)
const backFleece=batch(head3,backWool)
backFleece.userData.floret=true
backFleece.userData.bias=.038
// A soft wool collar closes the gap where the head meets the neck.
let neckWool=[]
for(let [x,y,z,s] of [[0,.69,-.34,.105],[-.16,.67,-.31,.091],[.16,.67,-.31,.091],[-.28,.59,-.25,.078],[.28,.59,-.25,.078],[-.10,.80,-.26,.074],[.10,.80,-.26,.074],[0,.57,-.37,.068]])
 neckWool.push(['#fff9ed',x,y,z,s,s*.88,s*.72,0,0,rand()*TAU])
const neckFleece=batch(neck,neckWool,sphere)
neckFleece.userData.floret=true
neckFleece.userData.bias=.045
const ruff=[]
for(let side of [-1,1]){
 let knots=[
  [.056,.393,.153,.084],[.154,.373,.19,.093],[.24,.328,.148,.099],
  [.316,.253,.15,.096],[.38,.162,.127,.083],[.416,.057,.113,.082],
  [.419,-.038,.119,.095],[.392,-.129,.153,.106],[.333,-.186,.183,.093],
  [.275,-.241,.148,.078],[.224,-.287,.16,.081],[.14,-.329,.198,.067]]
 for(let [i,[x,y,z,r]] of knots.entries()){
  for(let j=0;j<4;j++){
   let a=i*2.41+j*1.57+side*.55
   let q=r*(j===0?1.04:.62+.14*sin(a))
   let dx=j?.042*cos(a):0,dy=j?.047*sin(a):0
   let c=j===0&&i%3===1?'#fffef3':j===1?'#fff4dc':'#fffdf0'
   ruff.push([c,side*(x+dx),y+dy+.01*cos(i+side)-.063*smooth((y-.19)/.18),z-.052+(j===2?-.109:j===1?-.054:j===3?.028:0),q,q*.95,q*.77,-.12,side*.64,a])
  }
 }
}
let faceFlowers=batch(head3,ruff)
faceFlowers.userData.floret=true
faceFlowers.userData.bias=.054
const picks=[],buds=[]
function piece(parent,name,light,dark,x,y,z,r,rz=0){
 if(!geos[name]){
 let [v,q]=botanics[name],geo=new T.BufferGeometry()
 if(name==='orange'){
  v=v.slice()
  for(let i=0;i<v.length;i+=3){
   let y=v[i+1],round=sqrt(max(0,1-v[i]**2-v[i+2]**2))
   v[i+1]=.23*y+.77*Math.sign(y)*round*.94
  }
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(v,3))
 geo.setIndex(q.flatMap(([a,b,c,d])=>[a,b,c,a,c,d]));geos[name]=geo}
 let o=mesh(parent,geos[name],light,x,y,z,r,r,r);o.rotation.z=rz;o.userData.botany=[name,light,dark];return o}
function bloom(parent,x,y,z,r,light,dark,turn=0){
 let scarlet=light==='#ff7043',rose=!scarlet&&light!=='#fffef4'
 let bud=group(parent,x,y,z);bud.userData.radius=r;bud.rotation.order='YXZ';bud.rotation.y=turn;bud.rotation.z=rand()*.9
 for(let i=0;i<5;i++){let a=i*TAU/5
 const branch=stems.includes(parent)
 let spread=branch?.61:scarlet?.601:rose?.58:.565
 let pet=piece(bud,rose?'peachPetal':'petal',scarlet?'#ff5430':light==='#ffcab0'?'#ffa585':light,scarlet?'#d83118':light==='#ffcab0'?'#f46442':dark,-sin(a)*r*spread,cos(a)*r*spread,0,r*(.483+rand()*.055),a)
 if(branch){
  // Tilt outward petals around their tangents, lifting the rim above the core.
  pet.rotateX(.245+.107*cos(a+turn))
  pet.position.z=r*.101
  pet.scale.y*=1+.09*sin(a+turn)
 }
 pet.scale.x*=branch?.905:scarlet?.924:.91
 pet.scale.z*=scarlet?.68:1.18}
 // Project the entire stamen cluster in the flower's frame, including on a picked bloom.
 bud.userData.scarlet=scarlet
 return bud}
const leaf=(par,x,y,z,r,rot)=>piece(par,'leaf','#a2b365','#52754e',x,y,z,r,rot)
// Coordinates on the coat, +z toward chin, +x visible in the opening profile.
// [blessing, x,y,z, bearing, size]
const places=[
 [0,.998,-.151,.716,.93,.178],[0,-1.10,-.103,.51,-1.16,.105],
 [0,.96,.205,-.62,2.1,.088],[0,-1.04,-.18,-.42,-1.96,.167],
 [1,.628,.16,1.164,.47,.121],[1,.343,.282,1.313,.24,.085],
 [1,-.87,.35,-.61,-2.21,.119],[1,-.59,.29,1.19,-.53,.09],
 [2,.455,.64,1.19,.52,.076],[2,.55,.69,-1.04,2.58,.082],
 [3,-.91,.53,.22,-1.34,.106],[3,.86,.68,-.29,1.87,.103],
 [5,-1.115,-.29,.09,-1.5,.123],[5,1.03,-.21,-.57,2.10,.107]
]
const entries=places.map(([i,x,y,z,a])=>[flowers[i][0],a,...flowers[i].slice(2)])
places.forEach(([i,x,y,z,a,r],index)=>{
 let b=group(body,x,y,z);b.userData.rest=b.position.clone();picks.push(b)
 let gift=group(b);gift.rotation.y=a;gift.scale.set(1.15,i===0?1.35:1.23,1.09)
 if(i===0){
 piece(gift,'orange','#ffc55b','#fb722c',0,0,0,r)
 let stem=wire(gift,[[0,r*.77,0],[-.018,r+.021,0],[-.076,r+.069,-.12]],.006,'#63784a')
 leaf(gift,-.071,r+.012,.014,.048+.29*r,-.36)
 }else if(i===1)bloom(gift,0,0,0,r,index===6?'#ffba90':'#ff7043',index===6?'#fc7254':'#e8311e')
 else if(i===2)piece(gift,'heart','#ff754c','#ef3421',0,0,0,r,-.23)
 else if(i===3){wire(gift,[[0,-.1,0],[.018,0,0],[.09,.12,0]],.008,'#667b47');leaf(gift,-.052,.041,0,r,-.59);leaf(gift,.086,.08,.012,r,.76)}
 else{piece(gift,'star','#fff89b','#ffca52',0,0,0,r,-.105);piece(gift,'star','#fffef4','#fff5be',0,0,.033,r*.53,-.105)}
 gift.traverse(o=>o.userData.bias=i===0?.295:i===5?.326:.17)
})
// The lower fruit on the far side hangs off a long twig.
for(let [x,y,z,X,Y,Z] of [[-.78,.51,-.15,-1.1,.01,-.42],[-.73,.39,.78,-1.1,.003,.51],[.85,.26,.64,.998,.04,.716]]){
 wire(body,[[(x+X)/2,y*.64,(z+Z)/2],[(x+3*X)/4,y*.4,(z+3*Z)/4],[X,Y,Z]],.008,'#72834d')
 leaf(body,(x+X)/2,y*.64,(z+Z)/2,.104,.48).rotation.y=1.38
}
// Fork the upper and lower shoots from a common base; each terminal
// carries a flower or a bud, and each leaf joins at the branch node.
const flowerJoints=new WeakMap()
function calyx(b){
 let r=b.userData.radius
 for(let j=0;j<5;j++){
  let sepal=piece(b,'oval','#a5ae63','#637742',0,0,-.09*r,r*(.41+.04*cos(j*5)),j*TAU/5+.28)
  sepal.userData.sepal=true
 }
}
function spray(origin,tip,forks){
 // Trim internodes only, so petal and bud sizes stay consistent.
 // Keep the face opening clear; the reference branches rise from the back.
 origin=origin.map((v,i)=>i===2?min(v,-.02):v)
 tip=tip.map((v,i)=>i===2?min(v,-.06):v)
 const span=V(...tip).length(),trim=span>1.1?.79:span>.89?.82:.87
 tip=tip.map(v=>v*trim)
 let terminal,baseStem,stem=group(body,...origin);stems.push(stem)
 const at=u=>[tip[0]*u*(.67+ .33*u),tip[1]*u,tip[2]*u+.035*sin(PI*u)]
 for(let i=0;i<4;i++){
 let a=i*.25
 let line=wire(stem,[at(a),at(a+.125),at(a+.25)],.0062,'#65643e')
 if(i===0)baseStem=line
 if(i===3)terminal=line
 line.userData.bias=i===0?-.22:0
}
let collar=at(.25)
let rose=bloom(stem,...collar,.115,'#ffdfbf','#ff9073',origin[0]>0?1.12:-1.18)
calyx(rose);flowerJoints.set(baseStem,rose);rose.traverse(o=>o.userData.bias=.11);buds.push(rose)
 for(let [u,dx,dy,dz,r,turn,pitch] of forks){
  dx*=.92;dy*=.92;dz*=.92
  let [x,y,z]=at(u),end=[x+dx,y+dy,z+dz]
  let joint=u===1?terminal:wire(stem,[[x,y,z],[x+.56*dx,y+.41*dy,z+.59*dz],end],.0051,'#737347')
  if(u<1)joint.userData.bias=-.041
  if(r<.07){
   // Follow the 3D terminal tangent, including its component towards the viewer.
   let tangent=V(...end).sub(u<1?V(x+.56*dx,y+.41*dy,z+.59*dz):V(...at(.96))).normalize()
   let bud=piece(stem,'bud','#ffbc94','#ed805c',...end,r*1.1)
   bud.quaternion.setFromUnitVectors(V(0,1,0),tangent)
   bud.userData.bias=.077
  }
  else{
   let b=bloom(stem,...end,r*(u===1?1.19:1.1),turn>0?'#ffeed6':'#ffdfc3',turn>0?'#ff9f71':'#ff996a',turn)
   calyx(b);flowerJoints.set(joint,b)
   b.rotation.order='YXZ';b.userData.pitch=pitch;b.traverse(o=>o.userData.bias=.075);buds.push(b)
  }
 }
// Leaves grow from the stalk, never from a blossom centre.
// Search both sides of each node for a free interval below the corolla.
 const terminals=stem.children.filter(c=>c.userData.radius||c.userData.botany?.[0]==='bud')
 const used=[]
 function bladeAt(u,side,size){
  let best=null
  for(let du of [0,-.043,.041,-.087,.075])for(let a of [.48,.21,.75,.06]){
   let node=V(...at(u+du))
   let length=size*(1+.08*cos(19*u+side))
   let axis=V(side*.59*cos(a)+.13*tip[0],sin(a)+.12,side*.8*cos(a)).normalize()
   let end=node.clone().addScaledVector(axis,length),mid=node.clone().lerp(end,.54)
   let score=.12-abs(du)*.53-.053*abs(a-.43)
   for(let c of terminals){
    let r=(c.userData.radius||c.scale.x)*1.13
    let gap=min(node.distanceTo(c.position)-.009,mid.distanceTo(c.position)-length*.24,end.distanceTo(c.position)-.012)-r
    if(gap<.035){score=-1;break}
    let d=mid.clone().sub(c.position)
    score+=.16*min(.06,Math.hypot(d.z,d.y)-r-.025)
   }
   if(score<=0||used.some(p=>p.distanceTo(mid)<.073))continue
   if(!best||score>best.score)best={score,node,mid,axis,length}
  }
  if(!best)return
  let {node,mid,axis,length}=best
  used.push(mid)
  let blade=piece(stem,'oval',side>0?'#a3ae5a':'#919f51',side>0?'#718445':'#62733d',...node.toArray(),length)
  let normal=axis.clone().cross(V(0,1,0)).normalize()
  let across=normal.clone().cross(axis)
  blade.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(axis,across,normal))
  blade.rotateX(.23*side)
 }
 let stagger=.042*sin(4.2*stems.length)
 if(span>.92){
  bladeAt(.46+stagger,1,.179);bladeAt(.498+stagger,-1,.159)
  bladeAt(.654-stagger,-1,.163);bladeAt(.705-stagger,1,.139)
  if(span>1.24&&stems.length%2)bladeAt(.797,1,.103)
 }else{
  bladeAt(.55,-1,.104);bladeAt(.569,1,.096)
 }
}
spray([.29,.645,-.46],[.47,1.205,-.46],[
 [.29,-.12,.24,.08,.061,1,0],[.46,.122,.34,.274,.167,1.34,-.32],[.59,.18,.22,-.314,.127,2.34,-.26],[.84,-.09,.17,-.14,.046,1,0],[1,0,0,0,.058,1,0]])
spray([.43,.65,-.55],[.79,.425,-.7],[
 [.39,.08,.24,-.04,.053,1,0],[.64,.09,.21,-.18,.104,2.11,-.24],[1,0,0,0,.109,.62,-.38]])
spray([-.37,.62,-.54],[-.56,1.215,-.704],[
 [.35,-.21,.17, .096,.092,-.87,-.53],[.47,.14,.228,.315,.108,-1.84,-.42],[.58,-.164,.104,-.26,.117,-2.39,-.17],[1,0,0,0,.158,-1.39,-.21]])
spray([-.21,.75,-.2],[-.42,.94,-.045],[
 [.47,-.11,.2,-.21,.059,-1,0],[.65,.16,.25,.12,.055,-1,0],[1,0,0,0,.157,-1.27,-.67]])
spray([.29,.74,.22],[.18,.47,-.14],[
 [.48,.09,.23,.18,.107,1.93,-.55],[1,0,0,0,.094,.29,-.28]])
spray([-.56,.51,-.56],[-.69,.41,-.32],[
 [.51,-.16,.21,.12,.094,-.29,-.63],[1,0,0,0,.092,-1.93,-.38]])
// Lateral fruiting twigs and a lower tier of peach blossoms
spray([.67,.35,.35],[.49,.42,.53],[
 [.33,.09,.15,-.14,.077,1.4,-.24],[.65,.12,-.04,.19,.112,1.08,-.32],[1,0,0,0,.052,1,0]])
spray([-.63,.44,.28],[-.49,.49,.46],[
 [.34,-.12,.19,.03,.091,-1.67,-.25],[.62,-.14,-.08,.21,.082,-.92,-.21],[1,0,0,0,.045,-1,0]])
spray([.01,.61,-.89],[.16,.672,-.69],[
 [.35,-.22,.08,-.19,.108,-2.58,-.4],[.63,.19,.17,-.1,.078,2.14,-.12],[1,0,0,0,.138,2.92,-.27]])
spray([-.58,.47,-.57],[-.49,.27,-.59],[
 [.56,-.19,.1,.04,.093,-1.92,-.23],[1,0,0,0,.055,-1,0]])
for(let [x,y,z,a,r] of [[.54,.63,1,.54,.082],[-.58,.68,.93,-.59,.084],[-.81,.41,.78,-.85,.085],[-.95,.18,-.19,-1.7,.096],[-.84,.38,-.79,-2.2,.072],[.97,.32,-.36,1.94,.082],[.88,.48,.61,1,.082],[ .98,.37,-.1,1.6,.088],[.87,.1,-.78,2.35,.068],[.91,.02,-.22,1.89,.089],[-.96,.1,-.79,-2,.084],[-.83,.01,-.86,-2.26,.092],[-.93,.08,-.58,-1.94,.075],[-.93,.31,.15,-1.43,.093],[-.55,.54,.98,-.66,.085],[.72,.51,.85,.68,.079],[-.49,.64,-.97,-2.6,.09],[ .32,.32,-1.24,2.82,.087]]){
 let bl=bloom(body,x,y,z,r*1.11,'#ffcab0','#ff7951',a);bl.traverse(o=>o.userData.bias=.173);buds.push(bl)}
let legs=[]
for(let k of [-1,1])for(let f of [-1,1]){
let upper=group(root,k*.395,1.12,f*.61),lower=group(upper,0,-.575,0)
ball(upper,'#f8be9d',0,-.152,0,.078,.231,.071)
model(lower,'shin','#ffb699');legs.push({upper,lower,k,f})}

let tail=group(body,0,.235,-1.095)
let bob=model(tail,'bob','#fff6e4')
tail.scale.set(.79,.85,.82);bob.userData.bias=.044
let tailTufts=[]
for(let j=0;j<50;j++){
 let a=j*2.4,u=(j+.3)/50,r=.201*pow(sin(PI*u),.62),q=.043+.024*cos(j*4.62)**2
 tailTufts.push([j%4?'#fff5dc':'#fffef3',r*cos(a),.084*sin(PI*u)-.345*u+.89*r*sin(a),-.46*u-.56*r*sin(a),q,q,q*.74,a,.3,a])
}
let tailFlowers=batch(tail,tailTufts);tailFlowers.userData.floret=true;tailFlowers.userData.bias=.063
const land=model(scene,'downs','#8dae78').geometry,verts=land.attributes.position
// Fixed, repeating landscape. Keep the walking lane level and place every
// blossom and stem on the same immutable surface, including across tile seams.
const widthOfBed=24
function hill(x,z){
 let a=TAU*x/widthOfBed,dist=abs(z+2.6),edge=smooth((dist-3.35)/2.7)
 return edge*(.39+.29*sin(4*a+.28*z)+.16*cos(7*a-.32*z)+.054*sin(11*a+z)-.003*dist*dist)
}
let field=[],grass=[],bush=[]
function meadowTone(n){
 return n< -1.24?'#194957':n<-.94?'#34686a':n<-.68?'#719783':n<-.19?'#97b399':n<.42?'#aec19a':n<.87?'#caca8f':n<1.21?'#efd082':'#ffdb8a'
}
const wild=(x,z)=>.84*sin(TAU*x/24*5+z*1.43)+.68*cos(z*2.13-TAU*x/24*3)+.31*sin(x*PI+z*2.6)+.19*cos(TAU*x-z*4.1)
for(let row=0;row<59;row++)for(let col=0;col<66;col++){
 let x=(col+rand())*widthOfBed/66-12,z=(row+rand())*.37-12.4
 let y=hill(x,z),d=abs(z+2.6),n=wild(x,z)+rand()*.31
 let c=meadowTone(n)
 let q=.408+rand()*.18+d*.009
 bush.push([c,x,y-.123,z,q,.171+q*rand()*.21,q])
}
for(let j=0;j<585;j++){
 let x=rand()*24-12,z=rand()*18-10.5,shade=wild(x,z)
 let ink=shade<-.32?rand()<.79?cream:red:rand()<.31?cream:[apricot,peach,red,'#ffd081'][j%4]
 let count=shade<-.68?2+rand()*3:.65+rand()*1.7
 for(let k=0;k<count;k++){
  let ax=x+.46*sin(k*2.4)*(.38+.62*rand()),az=z+.32*cos(k*2.4)*rand()
  let s=(.04+.073*rand()**2)*(ink===cream?.94:1.31),high=.152+.117*rand()
  field.push([k===3&&ink!==cream?cream:ink,ax,hill(ax,az)+high,az,s,s,s,0,0,k])
 }
}
for(let j=0;j<54;j++){
 let x=24*rand()-12,z=j%2?1.24+rand()*1.62:-6.1-rand()*2.5
 let y=hill(x,z),length=.21+.35*rand(),tilt=rand()*.39-.19
 grass.push(['#50673b',x+tilt*.5,y+length*.5,z,.009,Math.hypot(length,tilt)*.5,.012,0,0,-Math.atan2(tilt,length)])
 for(let i=1;i<=3;i++){
  let side=i%2?1:-1,q=.22*i
  grass.push([i==1?'#4b7145':'#859341',x+tilt*q+side*.067,y+length*q+.04,z,.094,.029,.037,0,0,side*.61])}
 let s=.057+.053*rand()
 field.push([j%4?cream:red,x+tilt,y+length,z,s,s,s,0,0,j])
}
const bushes=batch(scene,bush),leaves=batch(scene,grass),meadow=batch(scene,field)
// Fixed plant positions repeat with the same 24-unit meadow tiles.
const garden=[]
for(let i=0;i<32;i++)for(let j=-24;j<=24;j++){
 let id=i*71+j,a=id*2.39996
 let x=(i+.5)*.75-12+.29*sin(a*3.1),z=j*.76+.27*cos(a*5.7)
 // Near-lens flowers fade out before entering the walking lane.
 garden.push({x,z,y:hill(x,z),a,height:.315+.129*sin(a),r:.16+.055*cos(3*a),
  colors:[[cream,'#ffb574'],['#ffcfaa','#ff8567'],['#ff653c','#ef3518'],['#ffe1c8','#ff9777']][abs(id)%4]})
}
let tallStems=[],tallBuds=[]
for(let [x,z] of [[-10,-6.2],[-4.8,-6.54],[.8,-6.18],[6.8,-6.28],[10.4,-6.6],[-8,1.35],[-1.9,1.18],[4.1,1.4],[9.8,1.51]]){
 let y=hill(x,z)
 for(let k=-3;k<=3;k++){
 let H=(.68+rand()*.42-.085*abs(k))*(z>0?.52:1),dx=(z>0?.077:.106)*k
 tallStems.push([k%2?'#849653':'#9dac53',x+dx*.5,y+H*.5,z,.026,Math.hypot(dx,H)*.51,.023,0,0,-Math.atan2(dx,H)])
 tallBuds.push(['#ffe37a',x+dx,y+H,z,.045,.055,.045])}}
const highGrass=batch(scene,tallStems),highTips=batch(scene,tallBuds)
// Perennial tufts in world space, with a separate canopy above the pigment.
let meadowSeed=seed,tufts=[]
for(let j=0;j<82;j++)for(let i=0;i<92;i++){
 let x=(i+rand())*24/92-12,z=(j+rand())*.247-11.9
 let shade=wild(x,z)+.16*rand(),size=.156+.105*rand()
 let height=.119+.096*rand()+.046*cos(3.14*x-2*z)
 let col=meadowTone(shade)
 tufts.push([col,x,hill(x,z)+height*.34,z,size,height*.89,size])
}
const cushions=batch(scene,tufts)
seed=meadowSeed
const beds=new Set([cushions,bushes,meadow,leaves,highGrass,highTips])
const drift=[]
for(let i=0;i<32;i++){
 let s=.014+.034*rand(),b=mesh(scene,tiny,[peach,cream,'#ff643b','#ffd6ac'][i%4],0,0,0,s,s*.54,s*.33)
 drift.push(b)}
let groundShadow=document.createElement('canvas');groundShadow.width=groundShadow.height=128
let gs=groundShadow.getContext('2d'),sh=gs.createRadialGradient(64,64,0,64,64,64);sh.addColorStop(0,'#213f47c9');sh.addColorStop(.55,'#2b5156a1');sh.addColorStop(.83,'#395b613b');sh.addColorStop(1,'#34596100');gs.fillStyle=sh;gs.fillRect(0,0,128,128)
let shadow=mesh(root,new T.PlaneGeometry(2.9,3.6),new T.MeshBasicMaterial({map:new T.CanvasTexture(groundShadow),transparent:true,depthWrite:false}),0,.081,0);shadow.rotation.x=-PI/2
const glints=[]
for(let i=0;i<205;i++){
 let [x,y,z]=surface(i,205),q=.004+rand()**3*.017,k=1.065+rand()*.152
 glints.push([i%4?'#fffff6':'#ffe6a1',x*k,y*k,z*k*1.17,q,q,q])}
const lightSeeds=batch(body,glints)
let dust=[]
for(let i=0;i<165;i++){let s=.008+rand()**5*.074,b=mesh(scene,tiny,i%3?cream:peach,0,0,rand()*12-7,s,s*.56,s*.19);dust.push(b)}

const loosePigment=new Set([...drift,...dust,lightSeeds])
const woolHits=new WeakMap()
let hits=[],pressed=null,selected=null,prize=null,fly=0,returnAt=-10,held=0
const charms=[]
function charm(obj,type,r){
 let item={obj,type,r}
 charms.push(item)
}
picks.forEach((b,i)=>charm(b,places[i][0],places[i][5]*1.19))
buds.forEach(b=>charm(b,1,b.userData.radius))
stems.forEach(s=>s.children.forEach(c=>{if(c.userData.botany?.[0]==='bud')charm(c,6,c.scale.x)}))
function hitAt(x,y){
 let best,score=Infinity
 for(let hit of hits){
  let dx=x-hit.x,dy=y-hit.y,range=max(hit.type===4?9:hit.type===6?15:13,hit.r*1.12)
  if(dx*dx+dy*dy>range*range)continue
  let dist=sqrt(dx*dx+dy*dy)
  let value=dist/max(hit.type===6?12:6,hit.r)+(hit.type===4?.63:0)+.42*hit.depth
  if(value<score){score=value;best=hit}
 }
 return best&&{...best}
}
main.addEventListener('pointerdown',e=>{
 if(stage==='pick'&&!e.target.closest('button'))pressed={x:e.clientX,y:e.clientY,hit:hitAt(e.clientX,e.clientY)}
})
main.addEventListener('pointermove',e=>{
 if(pressed&&Math.hypot(e.clientX-pressed.x,e.clientY-pressed.y)>=6)pressed=null
 if(stage==='pick'&&e.pointerType!=='touch')main.style.cursor=drag?'grabbing':hitAt(e.clientX,e.clientY)?'pointer':'grab'
})
main.addEventListener('pointercancel',()=>pressed=null)
main.addEventListener('pointerup',e=>{
 let pt=pressed;pressed=null
 if(pt&&pt.hit&&Math.hypot(e.clientX-pt.x,e.clientY-pt.y)<7)pick(pt.hit)
})
function clearPrize(){
 if(prize){scene.remove(prize);if(selected?.instance)prize.traverse(o=>{if(o.geometry?.type==="TubeGeometry")o.geometry.dispose()})}
 if(selected?.obj)selected.obj.visible=true
 selected=prize=null;flight=-20
}
function arrive(){
 clearPrize();stage=main.className='pick';title.textContent='摘一份祝福';story.textContent='轉一轉，摘下小羊身上的花或果實。';head.style.opacity=1;spots.hidden=false
}
function pick(hit){
 if(stage!=='pick'||!hit)return
 selected=hit;held=dance;choice=blessingFor(hit.type);stage='picking';drag=null;flight=t;head.style.opacity=0;chime(659);main.style.cursor=''
 target=az
 selected.start=[hit.x/w,hit.y/h,hit.r/h]
 if(hit.obj){
  let inner=picks.includes(hit.obj)?hit.obj.children[0]:hit.obj
  prize=inner.clone();prize.rotation.set(0,0,0)
  if(picks.includes(hit.obj))prize.scale.setScalar(1)
  selected.radius=picks.includes(hit.obj)?hit.size/1.19:hit.size
  hit.obj.visible=false
 }else{
  prize=bloom(scene,0,0,0,.1,'#fffef4','#ffe7c6')
  selected.radius=.1
 }
 scene.add(prize)
 delay=setTimeout(()=>{stage=main.className='gift';title.textContent=choice[2];story.innerHTML=choice[3]+'<br>'+choice[4];head.style.opacity=1;go.textContent='再摘一份';foot.hidden=save.hidden=false;chime(988)},1320)
}
function placePrize(){
 if(!prize)return
 let [sx,sy,sr]=selected.start,q=fly
 let px=sx*(1-q)+.5*q+.035*sin(q*PI),py=sy*(1-q)+.315*q-.054*sin(q*PI)
 let r=sr*(1-q)+q*(selected.type===3?.028:.042)
 let depth=3,scale=2*depth/cam.projectionMatrix.elements[5]
 prize.position.set((px-.5)*scale*w/h,(.5-py)*scale,-depth).applyMatrix4(cam.matrixWorld)
 prize.quaternion.copy(cam.quaternion);prize.rotateZ(.26*sin(q*PI)+.059*sin(t*1.67))
 prize.scale.setScalar(scale*r/(prize.userData.botany?1:selected.radius))
}
go.onclick=()=>{foot.hidden=true;restart.hidden=false;if(stage=='gift'){returnAt=t;arrive();return}stage='run';started=t;head.style.opacity=0}
restart.onclick=()=>{clearTimeout(delay);clearPrize();main.style.cursor="";held=dance=0;returnAt=-10;az=target=tilt=0;drag=null;stage='intro';main.className='';flight=-20;chosen=-1;spots.hidden=false;restart.hidden=save.hidden=true;foot.hidden=false;head.style.opacity=1;title.innerHTML=initial[0];story.innerHTML=initial[1];go.innerHTML=initial[2]}
onpointermove=e=>{tx=e.clientX/w*2-1;ty=e.clientY/h*2-1}
// One stride, four staggered contacts. Relative swing duration is shorter behind.
const duration=6.64,steps=16,beats=steps+.43
let leadBeat=0,scroll=0,travel=0,pan=0,approach=0
const heading=u=>-PI/2+PI/2*smooth(u/.58)
const trail=[{x:0,z:0}]
for(let j=1;j<=512;j++){
 let u=(j-.5)/512,a=heading(u),l=7.48/512*(1-smooth((u-.85)/.15))
 let {x,z}=trail[j-1];trail.push({x:x+l*sin(a),z:z+l*cos(a)})
}
function pathAt(s){
 let u=clamp(s),j=min(511,Math.floor(u*512)),q=u*512-j
 let x=trail[j].x*(1-q)+trail[j+1].x*q-trail[512].x,z=trail[j].z*(1-q)+trail[j+1].z*q-trail[512].z
 return {x:x-min(0,s)*7.48,z,yaw:heading(u),ground:.017*cos(1.6*x)*sin(z*1.27)}
}
function contact(s,k,f){
 const {x,z,yaw,ground}=pathAt(s>=1-1.7/beats?1:s)
 const lateral=k*(f>0?.335:.407),along=f*.601+.044*k
 return V(x+cos(yaw)*lateral+sin(yaw)*along,ground+.023,z+cos(yaw)*along-sin(yaw)*lateral)
}
const down=V(0,-1,0),upAxis=V(0,1,0)
let dance=0,landing=0
function pose(seconds){
 let q=max(0,seconds)%8.4
 let amount=smooth(q/.59)*(1-smooth((q-5.69)/.97)),beat=q*TAU/.84
 let yaw=-1.31*smooth(q/1.55)+2.63*smooth((q-2.01)/2.47)-1.32*smooth((q-4.99)/1.63)
 let lift=sin(beat-.28+.13*sin(beat*.5)),accent=.62+.24*cos(beat*.5-.3)+.14*sin(beat*.25)
 let rise=.127*max(0,lift)**1.46-.057*max(0,-lift)**1.8
 return {yaw,beat,amount,x:.11*amount*sin(beat*.5-.69),y:amount*accent*rise,z:.038*amount*sin(beat-.18),
 lead:-.28*sin(PI*smooth(q/1.57))+.38*sin(PI*smooth((q-1.61)/2.38))-.31*sin(PI*smooth((q-4.58)/1.65))}

}
function stepPoint(s,k,f){
 let p=pose(s),ankle=contact(1,k,f)
 return ankle.applyAxisAngle(upAxis,p.yaw).add(V(p.x*.68,0,p.z))
}
function walkLeg(leg,u,sway,bounce,restStep){
 const {upper:a,lower:b,k,f}=leg
 const offset=(k>0?1:0)+(f>0?.48:0),n=u*beats+leadBeat
 const cycle=Math.floor((n-offset)/2)*2+offset,span=f>0?.674:.622
 const q=clamp((n-cycle)/span),from=contact((cycle-1+span*.5-leadBeat)/beats,k,f),to=contact((cycle+1+span*.5-leadBeat)/beats,k,f)
 const stride=from.distanceTo(to)
 let lift=sin(PI*q)**2*min(.147,.185*stride)
 let foot=from.lerp(to,smooth(q))
 if(dance>0){
  let step=.84,off=(k*f>0?0:.42)+(f<0?.065:0)
  let start=Math.floor((dance-off)/step)*step+off,progress=clamp((dance-start)/.4)
  foot=stepPoint(start-.22,k,f).lerp(stepPoint(start+.62,k,f),smooth(progress))
  let settleFoot=contact(1,k,f).applyAxisAngle(upAxis,root.rotation.y).add(root.position).sub(V(0,root.position.y,0))
  // During the breathing pause, return each hoof to its contact point instead
  // of continuing the next step with zero lift (which reads as floor-sliding).
  let motion=pose(dance).amount*(1-landing)
  foot.lerp(settleFoot,1-motion)
  lift=(f>0?.246:.145)*sin(progress*PI)**2*motion
 }
 foot.y+=lift
 const world=foot.clone()
 foot.sub(root.position).applyAxisAngle(upAxis,-root.rotation.y)
 if(dance>0){foot.z+=lift*(f>0?.56:-.21);foot.x+=k*lift*.14}
 const hip=a.position.set(k*.376+sway*.7,1.082-.102*(1-smooth((u-.85)/.15))+bounce*.34-.085*pose(dance).amount*(1-landing),f*.61)
 // The visible cannon stays nearly straight. Flex high inside the fleece.
 const dir=foot.sub(hip)
 const joint=dir.clone().multiplyScalar(.342)
 joint.z+=(f>0?1:-1)*(.009+.22*lift)
 const shin=dir.clone().sub(joint)
 b.position.y=-joint.length()
 b.scale.set(.82,shin.length()/.535,.81)
 a.quaternion.setFromUnitVectors(down,joint.normalize())
 b.quaternion.copy(a.quaternion).invert().multiply(new T.Quaternion().setFromUnitVectors(down,shin.normalize()))
 return {world,lift}
}

let lastFrame=0
function frame(now){
if(wallpaperJob||preview.hasAttribute('open')){previewPaused=true;return}
if(stage==='gift'&&!drag&&az===target&&now-lastFrame<66){requestAnimationFrame(frame);return}
t=now/1000;let run=stage=='run',u=stage=='intro'?0:run?clamp((t-started)/duration):1,p=smooth(u)
if(run&&u>=1)arrive()
let elapsed=min(.1,(now-lastFrame)*.001);lastFrame=now;let ease=1-Math.exp(-elapsed*4);mx+=(tx-mx)*ease;my+=(ty-my)*ease
if(stage==='intro'){
 leadBeat=(t*beats/duration)%2
 scroll=t*7.48/duration
}
travel=scroll
// Keep camera tracking continuous when the lamb takes over from the moving field.
pan=scroll+pathAt(0).x-pathAt(u).x
approach=(pathAt(u).z-pathAt(0).z)/(-pathAt(0).z)
let speed=1-smooth((u-.858)/.142),phase=(u*beats+leadBeat)*PI,breathe=sin(t*1.88+.29*sin(t*.43))+.16*sin(t*3.15),idle=1-speed
let {x,z,yaw,ground}=pathAt(u)
let settle=stage==='intro'||run?0:max(0,t-started-duration)
fly=selected?smooth((t-flight)/1.27):1-smooth((t-returnAt)/.72)
if(stage==='pick'&&!drag&&!pressed)dance+=elapsed*smooth((settle-.3)/.45)
if(selected)dance=held
landing=smooth(fly/.68);let dp=pose(dance),energy=dp.amount*(1-landing)
root.position.set(x+dp.x,ground+dp.y*(1-landing),z+dp.z);root.rotation.y=yaw+dp.yaw
let restStep=0
let rebound=-.049*sin(11*settle)*Math.exp(-4.6*settle)
let bounce=speed*(-.022*cos(2*phase-.68)+.007*sin(phase)) +rebound
let sway=idle*(.024*sin(t*1.03)+.042*restStep)+.034*sin(phase-.25)*speed+.073*energy*sin(dp.beat*.5)
body.position.y=1.324+.012*breathe+bounce
body.position.x=sway
body.rotation.z=.062*energy*sin(dp.beat-1.02)+.041*dp.lead*energy+.018*cos(t*1.61)+speed*.035*sin(phase-.41)-.034*restStep
body.rotation.x=.068*energy*cos(dp.beat-.72)+.017*sin(phase*2-.28)*speed+.024*restStep
body.scale.set(.789+breathe*.011,.774+breathe*.012,.974+breathe*.005)
let look=sin(az-root.rotation.y),curious=idle*max(0,cos(t*.69))**6,listen=idle*max(0,cos(t*1.13+.7))**8
let nod=(1-cos(TAU*smooth((t-flight)/1.17)))*.14,graze=.5*(1+sin(t*.97))**3*.058*idle*(1-energy)*(1-fly)
neck.rotation.x=-.085*energy*max(0,sin(dp.beat*.25-.62))**4+energy*(.079*cos(dp.beat-.75)-.038-.06*sin(dp.beat*.5))+graze*.68+nod-.09*curious+.038*sin(phase*2-.87)*speed-.135*speed*sin(PI*smooth((u-.58)/.32))+.055*restStep-rebound
head3.rotation.x=.026*sin(t*2.62)+graze*.44+.084+nod*.4-.034*sin(phase*2-1.33)*speed
head3.rotation.y=dp.lead*energy+.052*energy*sin(dp.beat-.34)+(.156*sin(t*.92)+.08*sin(t*1.84))*(1-.78*energy)+.126*mx+.067*(1-p)+.27*look*p*idle+.3*sin(PI*smooth((u-.44)/.39))-.038*smooth((u-.78)/.22)+.052*sin(phase-.5)*speed
head3.rotation.z=.114*energy*sin(dp.beat*.5-1)+.07*sin(t*1.14)+.069*cos(t*1.62)+.134*listen
eyelid=1-.91*max(pow(max(0,cos(1.46*t+.38*sin(t))),170),pow(max(0,cos(t*2.04)),260))
ears.forEach((b,i)=>{b.rotation.z=(2*i-1)*(-.458+.068*sin(2*t+i)+.109*energy*sin(dp.beat-1.16)+.113*speed*sin(phase*2+.31)+.39*pow(max(0,cos(t*1.68+i*2)),20)*sin(19*t));b.rotation.y=(i*2-1)*.36+.095*sin(t*2+i)})
let wag=.055+.16*speed+.25*listen+.15*energy
tail.rotation.x=-.13+.085*sin(phase*2-.85)*speed+.07*sin(t*3.2)+.09*energy
tail.rotation.y=wag*sin(t*7.3+.36*sin(t*2))
tail.rotation.z=.53*wag*sin(t*7.3-.48)
legs.forEach(l=>walkLeg(l,u,sway,bounce,restStep))
az=abs(target-az)<.00008?target:az+(target-az)*(1-Math.exp(-elapsed*(drag?18:8)))
let angle=az
let near=max(7.52,5.16/(w/h)),far=max(11.32,5.94/(w/h))
let D=(near*p+max(10.3,6.12/(w/h))*(1-p))*(1-fly)+far*fly
cam.userData.orbitDistance=D
cam.position.set(x+D*sin(angle),1.73+tilt*D,D*cos(angle))
cam.lookAt(x,(2.56-.61*p)*(1-fly)+2.31*fly,0)
cam.updateMatrixWorld()
let wind=sin(1.26*t)+.36*sin(t*2.47)
stems.forEach((stem,i)=>{stem.rotation.z=energy*.083*sin(dp.beat-1.32-i*.093)+.064*wind+.042*sin(1.75*t+i)+speed*.096*sin(phase*2-.81-i*.11)+rebound*1.25;stem.rotation.x=.045*sin(t*1.86+i*.55)+.081*speed*cos(phase*2)})
buds.forEach((b,i)=>b.rotation.x=(b.userData.pitch||0)+.036*wind+.043*sin(2.62*t+i*.41))
lint.position.x=.015*wind;lint.position.y=.012*sin(t*2);fleece.rotation.z=.011*wind;
drift.forEach((b,i)=>{
 let a=i*2.4+t*.102,r=1.53+.73*cos(i*5.13)
 b.position.set(x+r*cos(a),.12+((i*1.737+4-t*.23%4)%4)*  .78+.115*sin(i+t*1.42),z+r*sin(a))
 b.rotation.set(.42*sin(t+i),.51*cos(t+i),i+.56*sin(t*1.3+i))})
dust.forEach((b,i)=>{b.position.x=x+((i*31.17+t*.21)%18)-9;b.position.y=6-((i*29.14+t*.24)%7)+.131*sin(t+i);b.rotation.set(t*1.4+i,t*.65,t*.96+i)})
root.updateMatrixWorld(true)
// Eyes are painted inside the portrait clip, independent of depth sorting.
picks.forEach((b,i)=>{
 let dist=cos(angle-root.rotation.y-entries[i][1])
 if(places[i][0]===0){
  b.visible=selected?.obj!==b
  b.scale.setScalar(i===0?.92:1)
  b.rotation.set(0,0,.033*sin(t*1.64+i))
  b.children[0].traverse(o=>o.userData.bias=.27*smooth((dist+.22)/.69))
  return
 }
 b.visible=dist>-.09&&selected?.obj!==b
 b.rotation.y=(places[i][0]===5?.69:.24)*Math.atan2(sin(angle-root.rotation.y-entries[i][1]),dist)
 b.rotation.z=.05*sin(t*1.64+i)
 b.scale.setScalar((i===0?.92:1)*max(.0001,smooth((dist+.09)/.33)))
})
placePrize()
hits.length=0
R.render(scene,cam)
if(stage==='pick'){
 for(let {obj,type,r} of charms){
  if(!obj.visible||obj.scale.x<.01)continue
  let pt=obj.getWorldPosition(V()),depth=-pt.clone().applyMatrix4(cam.matrixWorldInverse).z
  if(depth>cam.position.distanceTo(root.position.clone().add(V(0,1.3,0)))+.18&&pt.y<1.94&&type!==1&&type!==6)continue
  pt.project(cam)
  hits.push({obj,type,size:r,x:(pt.x+1)*w*.5,y:(1-pt.y)*h*.5,r:r*h*.47*cam.projectionMatrix.elements[5]/depth,depth})
 }
}
requestAnimationFrame(frame)}
// Keep the selected camera and pose fixed until the preview closes.
const preview=$('#wallpaper'),picture=$('#wallpaperImage'),note=$('#wallpaperNote')
const shareButton=$('#sharePicture'),download=$('#downloadPicture'),closePreview=$('#wallpaperClose')
let wallpaperJob=null,previewPaused=false
function releaseWallpaper(){
 const url=wallpaperJob?.url
 wallpaperJob=null
 // Allow outstanding downloads and long-press actions to finish.
 if(url)setTimeout(()=>URL.revokeObjectURL(url),60000)
 picture.hidden=download.hidden=shareButton.hidden=true
 picture.removeAttribute('src');download.removeAttribute('href')
 if(previewPaused){previewPaused=false;requestAnimationFrame(frame)}
 save.focus({preventScroll:true})
}
closePreview.onclick=()=>{
 if(typeof preview.close==='function')preview.close()
 else{preview.removeAttribute('open');releaseWallpaper()}
}
preview.addEventListener('close',releaseWallpaper)
function drawWallpaper(){
 let a=document.createElement('canvas');a.width=1080;a.height=1920
 let g=a.getContext('2d'),ow=w,oh=h,old=cam.aspect
 try{
  w=1080;h=1920;cam.aspect=w/h;cam.updateProjectionMatrix();placePrize()
  R.print(g)
 }finally{w=ow;h=oh;cam.aspect=old;cam.updateProjectionMatrix();placePrize()}
 g.setTransform(1,0,0,1,0,0)
 g.globalCompositeOperation='soft-light';g.globalAlpha=.72;g.drawImage(paper,0,0,1080,1920)
 g.globalCompositeOperation='source-over';g.globalAlpha=1
 g.textAlign='center';g.fillStyle='#254c62';g.font='700 40px ming';g.fillText('2027  ·  滿身是福',540,142)
 g.font='700 86px ming';g.fillText(choice[2],540,260)
 g.font='700 40px ming';g.fillText(choice[3],540,341);g.fillText(choice[4],540,411)
 return a
}
async function shareWallpaper(job){
 if(!job?.file||job!==wallpaperJob||shareButton.disabled)return
 shareButton.disabled=true
 try{
  // Send only the PNG. Extra text can change which photo actions iOS offers.
  await navigator.share({files:[job.file]})
 }catch(error){
  if(job===wallpaperJob&&error.name!=='AbortError'){
   note.textContent='請再點一次「分享圖片」，或直接下載圖片。'
  }
 }finally{
  if(job===wallpaperJob)shareButton.disabled=false
 }
}
shareButton.onclick=()=>shareWallpaper(wallpaperJob)
function openPreview(){
 if(typeof preview.showModal==='function')preview.showModal()
 else{preview.classList.add('fallback');preview.setAttribute('open','')}
}
save.onclick=async()=>{
 if(!prize||stage!=='gift'||wallpaperJob)return
 const job=wallpaperJob={file:null}
 drag=null
 save.disabled=true
 try{
  if(document.fonts){
   await document.fonts.load('700 40px ming','2027 · 滿身是福'+choice.slice(2).join('')).catch(()=>{})
  }
  if(job!==wallpaperJob)return
  const canvas=drawWallpaper()
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
  if(job!==wallpaperJob)return
  if(!blob)throw Error('PNG encoding failed')
  const name='滿身是福-'+choice[2]+'.png'
  const url=URL.createObjectURL(blob)
  job.url=url
  picture.alt=choice[2]+'・滿身是福羊年桌布'
  picture.src=url;download.href=url;download.download=name
  if(typeof picture.decode==='function')await picture.decode().catch(()=>{})
  if(job!==wallpaperJob)return
  picture.hidden=download.hidden=false
  const mobile=navigator.maxTouchPoints>0||matchMedia('(pointer:coarse)').matches
  if(navigator.share&&navigator.canShare&&typeof File==='function'){
   try{
    const file=new File([blob],name,{type:'image/png'})
    if(navigator.canShare({files:[file]}))job.file=file
   }catch{/* Keep long press and the direct download available. */}
  }
  shareButton.hidden=!job.file;shareButton.disabled=false
  const apple=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
  note.textContent=mobile&&job.file?(apple?'點「分享圖片」後選擇「儲存影像」，\n或長按圖片儲存。':'點「分享圖片」開啟分享選單，\n也可以長按圖片儲存。'):(mobile||w<=600)?'長按圖片儲存這份祝福，\n或點「下載圖片」。':'點「下載圖片」即可收藏這份祝福。'
  openPreview()
 }catch{
  if(job===wallpaperJob){
   note.textContent='桌布製作失敗，請關閉預覽後再試一次。'
   openPreview()
  }
 }finally{
  save.disabled=false
 }
}
let playing=false
function chime(){}
function syncSoundButton(){
 sound.ariaPressed=playing
 sound.ariaLabel=playing?'關閉音樂':'播放音樂'
 waves.setAttribute('d',playing?'M16 9q3 3 0 6M19 6q6 6 0 12':'m16 10 5 5m0-5-5 5')
}
sound.onclick=async()=>{
 if(playing){music.pause();playing=false}
 else{try{await music.play();playing=true}catch{playing=false}}
 syncSoundButton()
}
requestAnimationFrame(frame)
function software(){
let g=view.getContext('2d'),ratio,cache=new WeakMap,pigments=new Map,sm=new T.Matrix4,vp=new T.Matrix4,cm=new T.Matrix4
// Project the botanical meshes into a lower-resolution depth-of-field pass.
const gardenCanvas=document.createElement('canvas'),brush=gardenCanvas.getContext('2d')
const defocus=document.createElement('canvas'),soft=defocus.getContext('2d')
let gardenKey,printing=false
// A cupped plum petal in its local frame. The rim lifts away from the
// receptacle and curves inward slightly between the two rounded lobes.
const rimColors=Array.from({length:65},(_,i)=>'rgb(255,'+Math.round(216+34*i/64)+','+Math.round(170+59*i/64)+')')
const petalRim=[
 [0,-1,.02],[-.37,-.84,.02],[-.93,-.39,.12],[-.91,.23,.24],
 [-.90,.77,.36],[-.48,1.13,.41],[-.08,.96,.37],
 [-.02,.93,.36],[.02,.93,.36],[.09,.97,.38],
 [.49,1.12,.43],[.94,.74,.35],[.89,.18,.21],
 [.86,-.41,.1],[.35,-.89,.03],[0,-1,.02]]
function petalOutline(matrix,foc){
 let m=matrix.elements,p=[]
 for(let i=0;i<petalRim.length;i++){
  let [x,y,z]=petalRim[i],k=-foc/(m[2]*x+m[6]*y+m[10]*z+m[14])
  p.push(w*.5+k*(m[0]*x+m[4]*y+m[8]*z+m[12]),h*.5-k*(m[1]*x+m[5]*y+m[9]*z+m[13]))
 }
 return p
}
function tracePetal(ctx,p){
 ctx.beginPath();ctx.moveTo(p[0],p[1])
 for(let i=2;i<p.length;i+=6)ctx.bezierCurveTo(p[i],p[i+1],p[i+2],p[i+3],p[i+4],p[i+5])
 ctx.closePath()
}
function drawGarden(foc,key){
 const gKey=printing?key+':p':key
 if(gKey!==gardenKey){
 gardenKey=gKey
 const defocusScale=printing?min(.215,182/h):.215
 const scale=printing?defocusScale*2:.42
 if(gardenCanvas.width!==Math.ceil(w*scale)||gardenCanvas.height!==Math.ceil(h*scale)){
  gardenCanvas.width=Math.ceil(w*scale);gardenCanvas.height=Math.ceil(h*scale)
 }
 brush.setTransform(scale,0,0,scale,0,0);brush.clearRect(0,0,w,h)
 const cx=cam.position.x-travel,cz=cam.position.z,front=[],dirX=sin(az),dirZ=cos(az)
 const reach=min(9,cam.userData.orbitDistance-1.6)
 for(const plant of garden){
  const {x,z}=plant
  let dz=z-cz,dx=x-cx
  if(abs(dz)>reach+3)continue
  let tile=Math.round(-dx/24)
  for(let k=tile-1;k<=tile+1;k++){
   let X=dx+24*k,d=-X*dirX-dz*dirZ
   if(d<.7||d>reach||abs(X*dirZ-dz*dirX)>d*w/(2*foc)+.5)continue
   front.push({plant,d,X:x+travel+24*k})
  }
 }
 const point=V(),matrix=new T.Matrix4(),petal=new T.Matrix4(),rotation=new T.Matrix4()
 function project(p){
  p.applyMatrix4(cam.matrixWorldInverse)
  return [w*.5-p.x*foc/p.z,h*.5+p.y*foc/p.z]
 }
 function shape(name,base,rz,size,light,dark){
  matrix.makeRotationZ(rz).scale(V(size,size,size)).premultiply(base)
  if(name==='peachPetal'){
   let p=petalOutline(matrix.multiplyMatrices(cam.matrixWorldInverse,matrix),foc)
   tracePetal(brush,p)
   let wash=brush.createLinearGradient(p[0],p[1],p[18],p[19])
   wash.addColorStop(0,dark);wash.addColorStop(.72,light);wash.addColorStop(1,light)
   brush.fillStyle=wash;brush.fill();return
  }
  let pts=[],v=botanics[name][0]
  for(let i=0;i<v.length;i+=24)pts.push(project(point.fromArray(v,i).applyMatrix4(matrix)))
  let outline=hull(pts),ys=outline.map(p=>p[1])
  let fill=brush.createLinearGradient(0,min(...ys),0,max(...ys))
  fill.addColorStop(0,light);fill.addColorStop(1,dark)
  brush.fillStyle=fill;brush.beginPath()
  for(let p of outline)brush.lineTo(...p)
  brush.fill()
 }
 for(let {plant,d,X} of front.sort((a,b)=>b.d-a.d)){
  let {y,z,a,height,r,colors}=plant
  let lean=.115*cos(a)
  let top=V(X+lean,y+height,z),[px,py]=project(top.clone()),rad=r*foc/d
  if(py>h+rad*1.5||py<=h*.67)continue
  brush.globalAlpha=.94*smooth((reach-d)/1.65)*smooth((d-.7)/.9)*smooth((py/h-.67)/.16)
  brush.strokeStyle='#63834b';brush.lineWidth=.022*foc/d
  brush.beginPath();brush.moveTo(...project(V(X,y,z)))
  brush.quadraticCurveTo(...project(V(X,y+height*.5,z)),px,py);brush.stroke()
  for(let k of [-1,1]){
   let u=.45+k*.14
   let stem=new T.Matrix4().makeRotationY(az+.4*sin(a)).setPosition(X+lean*u*u,y+height*u,z)
   shape('leaf',stem,k*1.05,r*.85,'#a0b858','#476d41')
  }
  let flower=new T.Matrix4().makeRotationFromEuler(new T.Euler(-.14+.12*cos(a),az+.16*sin(a),0,'YXZ')).setPosition(top)
  for(let j=0;j<5;j++){
   let angle=j*TAU/5+a+.064*sin(j*7+a)
   petal.multiplyMatrices(flower,rotation.makeTranslation(-sin(angle)*r*.607,cos(angle)*r*.607,0))
   petal.multiply(rotation.makeRotationZ(angle)).multiply(rotation.makeRotationX(.26+.12*cos(angle)))
   shape('peachPetal',petal,0,r*(.555+.035*cos(angle*3)),...colors)
  }
  let center=project(V(0,0,r*.13).applyMatrix4(flower))
  let glow=brush.createRadialGradient(...center,0,...center,rad*.55)
  glow.addColorStop(0,'#da2f11');glow.addColorStop(1,'#ff492000')
  brush.fillStyle=glow;brush.beginPath();brush.arc(...center,rad*.55,0,TAU);brush.fill()
  for(let i=0;i<9;i++){
   let angle=a+i*TAU/9,q=r*(.34+.09*sin(i*4))
   let tip=project(V(q*cos(angle),q*sin(angle),r*.24).applyMatrix4(flower))
   brush.strokeStyle='#ff802c';brush.lineWidth=.052*rad
   brush.beginPath();brush.moveTo(...center);brush.lineTo(...tip);brush.stroke()
   brush.fillStyle=i%2?'#ffcd48':'#fff196';brush.beginPath();brush.arc(...tip,rad*.077,0,TAU);brush.fill()
  }
 }
 // Downsample and blend shifted passes even on browsers without Canvas filters.
 let dw=Math.ceil(w*defocusScale),dh=Math.ceil(h*defocusScale)
 if(defocus.width!==dw||defocus.height!==dh){defocus.width=dw;defocus.height=dh}
 soft.clearRect(0,0,dw,dh)
 soft.globalCompositeOperation='lighter';soft.globalAlpha=.2
 for(let [dx,dy] of [[0,0],[-.65,0],[.65,0],[0,-.65],[0,.65]])
  soft.drawImage(gardenCanvas,dx,dy,dw,dh)
 }
 g.save();g.globalAlpha=1;g.imageSmoothingEnabled=true
 g.drawImage(defocus,0,0,w,h);g.restore()
}
// Pigment stays in the local brush coordinates as a lock moves or turns.
function granulate(f,variant){
 let n=variant*971+53
 const noise=()=> (n=n*16807%2147483647)/2147483647
 f.save();f.setTransform(1,0,0,1,48,48)
 for(let i=0;i<33;i++){
  let t=noise()*TAU,d=36*sqrt(noise()),x=cos(t)*d,y=sin(t)*d
  f.fillStyle=i%4===0?'#ffaf704d':i%3===0?'#fff4bd99':'#fffff1bd'
  for(let j=0;j<6;j++){
   let r=.58+noise()**3*2.55
   f.beginPath();f.arc(x+noise()*11-5,y+noise()*11-5,r,0,TAU);f.fill()
  }
 }
 f.restore()
}
function stamp(col,kind){
let stamps=pigments.get(kind),id=col
if(!stamps){stamps=new Map();pigments.set(kind,stamps)}
let known=stamps.get(id);if(known)return known
let a=document.createElement('canvas');a.width=a.height=96;let f=a.getContext('2d'),q=f.createRadialGradient(48,48,0,48,48,48)
if(kind==='bud'){
 f.translate(48,48)
 let hue=f.createLinearGradient(0,-42,0,32)
 hue.addColorStop(0,'#ffc59f');hue.addColorStop(.55,'#ffad88');hue.addColorStop(1,'#eb845e')
 f.fillStyle=hue;f.beginPath();f.moveTo(0,38)
 f.bezierCurveTo(-40,35,-45,-28,-9,-42)
 f.bezierCurveTo(29,-54,50,23,0,38);f.fill()
 f.fillStyle='#ed805458';f.beginPath();f.moveTo(-14,27);f.quadraticCurveTo(13,1,9,-34);f.quadraticCurveTo(18,0,-14,27);f.fill()
 f.fillStyle='#788047';f.beginPath();f.moveTo(-25,14);f.quadraticCurveTo(-9,30,0,24);f.quadraticCurveTo(16,25,26,12);f.quadraticCurveTo(12,42,0,45);f.quadraticCurveTo(-16,41,-25,14);f.fill()
 stamps.set(id,a);return a
}
if(kind==='petal'){
f.translate(48,48)
f.filter='blur(2.1px)'
let petal=f.createRadialGradient(0,0,4,0,0,40);petal.addColorStop(0,col===cream?'#ffe8a9':'#fa6944');petal.addColorStop(.55,col);petal.addColorStop(1,col===cream?'#fffae9':col===red?'#ff6545':'#ffc2a0');f.fillStyle=petal
for(let j=0;j<5;j++){f.rotate(TAU/5);f.beginPath();f.ellipse(0,-19,16+(j%2)*2,21,0,0,TAU);f.fill()}
f.fillStyle=col===cream?'#ffc159':'#dc4725';f.beginPath();f.arc(0,0,10,0,TAU);f.fill()
f.fillStyle='#ffe19c';for(let j=0;j<7;j++){f.rotate(TAU/7);f.fillRect(0,8,3,4)}
stamps.set(id,a);return a}
if(kind==='lock'){
 let tone=col==='#fffbe5'?'#fffffa':col==='#ffe3c5'?'#fff7dc':'#ffe7c9'
 q.addColorStop(0,col+'cc');q.addColorStop(.6,col+'66');q.addColorStop(1,col+'00')
 f.fillStyle=q;f.fillRect(0,0,96,96)
 f.translate(48,48)
 for(let j=0;j<11;j++){
  let a=j*2.4,x=cos(a)*(13+j*1.8),y=sin(a)*(15+j*1.4),r=16+5*sin(j*4)
  let wash=f.createRadialGradient(x,y,0,x,y,r)
  wash.addColorStop(0,tone+'ec');wash.addColorStop(.53,col+'a8');wash.addColorStop(1,col+'00')
  f.fillStyle=wash;f.fillRect(x-r,y-r,2*r,2*r)
  f.strokeStyle=tone+'db';f.lineWidth=2.4
  f.beginPath();f.arc(x,y,r*.64,a-1.4,a+1.8);f.stroke()
 }
 granulate(f,7)
 stamps.set(id,a);return a
}
if(kind==='floret'){
 let white=col==='#fffef3'
 q.addColorStop(0,col+'bc');q.addColorStop(.44,col+'76');q.addColorStop(.82,col+'1e');q.addColorStop(1,col+'00')
 f.fillStyle=q;f.fillRect(0,0,96,96)
 f.translate(48,48)
 for(let j=0;j<5;j++){
  f.rotate(TAU/5)
  let hue=f.createRadialGradient(0,-15,0,0,-15,23)
  hue.addColorStop(0,white?'#fffff6':col);hue.addColorStop(.38,col);hue.addColorStop(.72,col+'e6');hue.addColorStop(1,col+'00')
  f.fillStyle=hue;f.beginPath();f.ellipse(0,-16,12+j%3,16+.85*j,.13*sin(j*4),0,TAU);f.fill()
 }
 let pollen=f.createRadialGradient(0,0,0,0,0,10)
 pollen.addColorStop(0,white?'#ed8532':col);pollen.addColorStop(.55,white?'#ffbc66cf':'#ffdaa47a');pollen.addColorStop(1,'#fff7c800')
 f.fillStyle=pollen;f.fillRect(-10,-10,20,20)
 granulate(f,white?2:3)
 // Broken, translucent curls around the wash, baked once per pigment.
 for(let j=0;j<70;j++){
  let a=rand()*TAU,r=sqrt(rand())*42
  f.strokeStyle=j%4?'#fffef0a3':'#ffd59b70';f.lineWidth=1.2+j%3*.48
  f.beginPath();f.arc(r*cos(a),r*sin(a),1.5+j%4*.57,a,a+2.4);f.stroke()
 }
 stamps.set(id,a);return a}
if(kind==='rice'){
 let grad=f.createRadialGradient(48,55,2,48,55,42)
 grad.addColorStop(0,col);grad.addColorStop(.62,col+'f7');grad.addColorStop(1,col+'00')
 f.fillStyle=grad;f.fillRect(0,0,96,96)
 let tone=parseInt(col.slice(1,3),16)
 let light=tone<100?"#82a29a":tone<185?"#f4e8bb":"#fff6c1"
 for(let j=0;j<158;j++){
  let a=j*2.3999,r=39*sqrt(rand()),x=48+cos(a)*r,y=49+sin(a)*r,q=2.6+rand()*3.9
  f.fillStyle=col;f.beginPath();f.arc(x,y,q,0,TAU);f.fill()
  f.fillStyle=y<48?light+'22':'#2447440e'
  f.beginPath();f.ellipse(x,y-1,q*.84,q*.72,a,0,TAU);f.fill()
 }
 for(let j=0;j<36;j++){
  let a=j*2.4,r=36*sqrt(rand()),x=48+cos(a)*r,y=42+sin(a)*r
  f.fillStyle=j%7===0?light+"58":col
  for(let k=0;k<4;k++){
   f.beginPath();f.arc(x+1.95*cos(k*1.57),y+2.4*sin(k*1.57),1.9,0,TAU);f.fill()
  }
 }
 stamps.set(id,a);return a
}
if(kind==='patch'){
 let base=f.createLinearGradient(0,4,0,87)
 base.addColorStop(0,col+'d9');base.addColorStop(.61,col);base.addColorStop(1,col+'60')
 f.fillStyle=base;f.beginPath();f.ellipse(48,49,39,34,0,0,TAU);f.fill()
 for(let j=0;j<350;j++){
  let a=rand()*TAU,r=rand()**.5,x=48+cos(a)*r*41,y=48+sin(a)*r*38
  f.fillStyle=j%5?col:(y<46?'#ffefa354':'#284e493f')
  f.beginPath();f.ellipse(x,y,1+rand()*2,2+rand()*5,a-PI*.5,0,TAU);f.fill()}
 stamps.set(id,a);return a
}
if(kind==='wisp'){
 q.addColorStop(0,col+'a0');q.addColorStop(.54,col+'42');q.addColorStop(1,col+'00');f.fillStyle=q;f.fillRect(0,0,96,96)
 for(let i=0;i<125;i++){let a=rand()*TAU,r=rand()**.6*46
 f.strokeStyle=i%4?col+'b8':'#fffaf0bf';f.lineWidth=1+rand()*2.1;f.beginPath();f.arc(48+cos(a)*r,48+sin(a)*r,1.6+rand()*3.3,a,a+3.4);f.stroke()}
 stamps.set(id,a);return a}
let soft=kind=='mist'||kind=='blur'||kind=='patch'
q.addColorStop(0,col);q.addColorStop(soft?.24:.69,col+(soft?'df':'ff'));q.addColorStop(soft?.75:.87,col+(soft?'32':'dc'));q.addColorStop(1,col+'00')
f.fillStyle=q;f.fillRect(0,0,96,96)
if(kind==='mist')granulate(f,5)
if(kind=='mist'||kind=='patch'){
f.globalAlpha=kind=='patch'?.7:.34
for(let i=0;i<650;i++){let ang=rand()*TAU,r=rand()**.69*46;f.fillStyle=i%11?col:'#fff1be';f.beginPath();f.arc(48+r*sin(ang),48+r*cos(ang),.6+rand()*2.7,0,TAU);f.fill()}}
stamps.set(id,a);return a}
function init(obj){
let entries=[],col=obj.material.color
if(obj.isInstancedMesh){
 let color=new T.Color
 for(let j=0;j<obj.count;j++){
  if(obj===lint&&j%4!==0)continue
  obj.getMatrixAt(j,sm)
  // Broader washes in the inner coat. Keep the outer locks and pick targets intact.
  if(obj===cushionWool){
   let p=sm.elements
   if(Math.hypot(p[12],p[13],p[14]*.83)<.7){
    if(j%2)continue
    sm.scale(V(1.39,1.39,1.39))
   }
  }
  obj.getColorAt(j,color);entries.push([sm.clone(),'#'+color.getHexString()])
 }
}
else if(obj.geometry.type=='TubeGeometry'){let a=obj.geometry.parameters;entries.push([a.path.getPoints(8), '#'+col.getHexString(),a.radius])}
else entries.push([obj.geometry===face?new T.Matrix4().makeScale(.42,.405,.36):new T.Matrix4,'#'+col.getHexString()])
if(beds.has(obj)){
 // Cull tiles in two-unit cells before examining each individual plant.
 let cells=new Map()
 for(let entry of entries){
  let m=entry[0].elements,x=2*Math.floor(m[12]/2)+1,z=2*Math.floor(m[14]/2)+1,id=x+z*64
  if(!cells.has(id))cells.set(id,{x,z,items:[]})
  cells.get(id).items.push(entry)
 }
 entries.cells=Array.from(cells.values())
}
cache.set(obj,entries);return entries}
// Neighbouring front triangles cancel along their shared edge. Trace only
// the remaining oriented loops, retaining concavities along the nose and ears.
const contours=new WeakMap()
function traceMesh(points,indices){
 let data=contours.get(indices)
 if(!data){
  let n=indices.length,pairs=new Int32Array(n).fill(-1),edges=new Map()
  for(let i=0;i<n;i++){
   let a=indices[i],b=indices[i%3===2?i-2:i+1],other=edges.get(b*points.length+a)
   if(other===undefined)edges.set(a*points.length+b,i)
   else{pairs[i]=other;pairs[other]=i;edges.delete(b*points.length+a)}
  }
  data={pairs,front:new Uint8Array(n),next:new Int32Array(n),heads:new Int32Array(points.length)}
  contours.set(indices,data)
 }
 let {pairs,front,next,heads}=data
 heads.fill(-1)
 for(let i=0;i<indices.length;i+=3){
  let a=points[indices[i]],b=points[indices[i+1]],c=points[indices[i+2]]
  front[i]=front[i+1]=front[i+2]=(b[0]-a[0])*(c[1]-a[1])>(c[0]-a[0])*(b[1]-a[1])
 }
 for(let i=0;i<indices.length;i++)if(front[i]&&(pairs[i]<0||!front[pairs[i]])){
  let v=indices[i];next[i]=heads[v];heads[v]=i
 }
 for(let j=0;j<points.length;j++)while(heads[j]>=0){
  let v=j
  g.moveTo(points[v][0],points[v][1])
  do{
   let edge=heads[v];heads[v]=next[edge]
   v=indices[edge%3===2?edge-2:edge+1]
   g.lineTo(points[v][0],points[v][1])
  }while(v!==j&&heads[v]>=0)
  g.closePath()
 }
}
const objectView=new T.Matrix4()
let list=[],vec=new T.Vector3,bedKey,paintKey
// Reuse transient draw records. Ground cache entries retain their own storage.
const transient=[],visibleCells=[],projectedForms=new WeakMap()
let usedRecords=0
function dab(depth,x,y,sx,sy,angle,color,kind,tint=0,density=1){
 let record=transient[usedRecords]
 if(!record)transient.push(record=new Array(10))
 usedRecords++
 record[0]=depth;record[1]=x;record[2]=y;record[3]=sx;record[4]=sy
 record[5]=angle;record[6]=color;record[7]=kind;record[8]=tint;record[9]=density
 list.push(record)
}
// Partition by depth before sorting. Exact depth and insertion order are
// retained inside each interval so sepals and stems keep their tiny offsets.
const slices=Array.from({length:2048},()=>[])
function depthOrder(){
 for(let i=0;i<list.length;i++){
  let item=list[i]
  slices[max(0,min(2047,Math.floor(item[0]*64)))].push(item)
 }
 let out=0
 for(let i=2047;i>=0;i--){
  let bucket=slices[i],n=bucket.length
  if(!n)continue
  if(n>32)bucket.sort((a,b)=>b[0]-a[0])
  else for(let j=1;j<n;j++){
   let v=bucket[j],k=j
   while(k>0&&bucket[k-1][0]<v[0]){bucket[k]=bucket[k-1];k--}
   bucket[k]=v
  }
  for(let j=0;j<n;j++)list[out++]=bucket[j]
  bucket.length=0
 }
}
const meadowLayer=document.createElement('canvas')
const bedCache=new Map()
const source=noonDirection
const shadeBands=Array.from({length:32},()=>[])
let shadeScale=1
function clampBand(y){return min(31,max(0,Math.floor(y*32/h)))}
function shadeCoat(pt,r){
 let p=pt.clone().addScaledVector(source,-.19)
 p.project(cam)
 let depth=cam.position.distanceTo(pt),y=h*(1-p.y)/2
 let sample=[w*(1+p.x)/2,y,r,depth]
 // At the nearest allowed depth the projected shadow has its largest radius.
 let bound=r*shadeScale/max(.5,depth-.12)
 let first=clampBand(y-bound),last=clampBand(y+bound)
 for(let j=first;j<=last;j++)shadeBands[j].push(sample)
}
function groundWash(pt,rx,ry,strength){
 let xy=pt.clone().project(cam)
 let x=(xy.x+1)*w/2,y=(1-xy.y)*h/2
 g.globalAlpha=strength
 g.drawImage(groundShadow,x-rx,y-ry,2*rx,2*ry)
}

return {print(out){let prev=g,n=ratio;try{g=out;ratio=1;printing=true;this.render()}finally{g=prev;ratio=n;printing=false}},setPixelRatio(n){ratio=min(1.5,n)},setSize(x,y){view.width=x*ratio;view.height=y*ratio},render(){
scene.updateMatrixWorld();cam.updateMatrixWorld();vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
g.setTransform(ratio,0,0,ratio,0,0);g.drawImage(sky,0,0,w,h)
const foc=h*.5*cam.projectionMatrix.elements[5]
vec.set(cam.position.x-sin(az)*19,-.83,cam.position.z-cos(az)*19).applyMatrix4(vp)
let horizon=h*(1-vec.y)*.5
let wash=g.createLinearGradient(0,horizon,0,h)
wash.addColorStop(0,'#a3bba3');wash.addColorStop(.45,'#d1c985');wash.addColorStop(1,'#548478')
// Distant headlands share the fixed travel direction, with less parallax.
for(let k=0;k<3;k++){
 g.fillStyle=k===0?'#98b9a4':k===1?'#81a889':wash
 g.beginPath()
 for(let i=-5;i<w+10;i+=5){
  let a=i/h-pan*(.035+k*.009)-az*1.25
  let slope=.032*cos(a*8+k*2.4)+.014*sin(a*16.4+1.2*k)
  g.lineTo(i,horizon+h*(slope+.036*k-.019))}
 g.lineTo(w,h);g.lineTo(0,h);g.fill()
}
list.length=0;usedRecords=0;shadeScale=foc
for(let band of shadeBands)band.length=0
const key=[w,h,foc,travel,az,...cam.matrixWorld.elements].join(',')
const settled=key===bedKey,paintID=key+':'+ratio
if(!settled){bedCache.clear();bedKey=key}
const sinAz=sin(az),cosAz=cos(az)
let coatCenter=body.getWorldPosition(V()).applyMatrix4(cam.matrixWorldInverse)
let sight=head3.worldToLocal(cam.position.clone()).normalize(),headCenter=head3.getWorldPosition(V()),lightScreen=source.clone().transformDirection(cam.matrixWorldInverse)
shadeCoat(headCenter,.44);shadeCoat(tail.localToWorld(V(0,-.12,-.28)),.105)
for(let ear of ears)shadeCoat(ear.localToWorld(V(.31,.02,-.08)),.22)
for(let b of picks)if(b.visible)shadeCoat(b.getWorldPosition(V()),.16)
for(let b of buds)if(b.visible)shadeCoat(b.getWorldPosition(V()),b.userData.radius*.88)

// Project the exposed facial surface each frame. Keep wool on the crown
// and nape, including when the head turns away from the viewer.
let faceGuard=null,guardBounds,cheekEdge=[]
const bloomCenters=new Map()
let feet=legs.map(l=>l.lower.localToWorld(V(0,-.535,0)))
scene.traverseVisible(obj=>{
if(obj.userData.radius){
 let m=cm.multiplyMatrices(cam.matrixWorldInverse,obj.matrixWorld).elements
 let projection=-foc/m[14]
 let size=obj.userData.radius*projection*Math.hypot(m[0],m[1],m[2])
 bloomCenters.set(obj,[w*.5+m[12]*projection,h*.5-m[13]*projection,size,stems.includes(obj.parent),-m[14]])
 let front=smooth((m[10]/Math.hypot(m[8],m[9],m[10])+.025)/.31)
 if(front>0&&m[14]<-.1){
  let r=obj.userData.radius,points=[]
  // Bent filaments rise from the heart above the petals.
  for(let j=-1;j<10;j++){
   let a=j*2.4,q=j<0?0:r*(.265+.091*sin(j*8)),x=q*cos(a),y=q*sin(a),z=r*(j<0?.16:.25+.04*sin(a))
   let f=-foc/(m[14]+m[2]*x+m[6]*y+m[10]*z)
   points.push(w*.5+(m[12]+m[0]*x+m[4]*y+m[8]*z)*f,h*.5-(m[13]+m[1]*x+m[5]*y+m[9]*z)*f)
  }

  list.push([-m[14]-(obj.userData.bias||0)-.001,points,obj.userData.scarlet,size,front,0,0,'pollen'])
 }
 return
}
if(!obj.isMesh||obj.geometry===land||obj===shadow)return
let bias=obj.userData.bias||0,world=objectView.multiplyMatrices(cam.matrixWorldInverse,obj.matrixWorld)
// Keep a flower's centre and petals together across depth-sort ties.
let flower=obj.parent.userData.radius?obj.parent:null
let joint=obj.geometry.type==='TubeGeometry'?flowerJoints.get(obj):null,back=false
if(joint||obj.userData.sepal){
 let m=(joint||flower).matrixWorld.elements,c=cam.matrixWorldInverse.elements
 let side=m[8]*c[2]+m[9]*c[6]+m[10]*c[10]
 back=side<0
 if(obj.userData.sepal){if(!back)return}

}
let layer=flower?bloomCenters.get(flower)[4]-bias:null
if(obj.userData.botany){
let [shape,light,dark]=obj.userData.botany,pp=obj.geometry.attributes.position,pts=[],z=-world.elements[14]
if(z<.1)return
if(flower&&(shape==='petal'||shape==='peachPetal')){


 list.push([layer+obj.position.y*.00025,petalOutline(world,foc),light,0,0,0,dark,'corolla',
  bloomCenters.get(flower)])
 return
}
if(shape==='bud'){
 let p=world.elements,sz=foc/z,rx=sz*Math.hypot(p[0],p[1],p[2]),ry=sz*Math.hypot(p[4],p[5],p[6])
 let length=Math.hypot(p[4],p[5])*sz,axis=Math.atan2(p[4]+p[12]*p[6]/z,p[5]+p[13]*p[6]/z)
 list.push([z-bias,w*.5+p[12]*sz,h*.5-p[13]*sz,.86*rx,.78*ry+.4*length,axis,light,'bud']);return
}
if(shape==='oval'){
 for(let j=0;j<pp.count;j+=obj.userData.sepal?9:5){
  vec.fromBufferAttribute(pp,j).applyMatrix4(world)
  pts.push([w*.5-vec.x*foc/vec.z,h*.5+vec.y*foc/vec.z])
 }
 list.push([obj.userData.sepal?layer-.003:z+.018,hull(pts),light,0,0,0,dark,obj.userData.sepal?'sepal':'oval']);return
}
let flat=shape==='star'||shape==='heart'
for(let j=shape==="star"?1152:flat?160:shape==='orange'?0:40;j<(shape==="star"?1344:flat?200:shape==='orange'?360:320);j+=flat||shape==='orange'?1:3){
vec.fromBufferAttribute(pp,j).applyMatrix4(world)
pts.push([w*.5-vec.x*foc/vec.z,h*.5+vec.y*foc/vec.z])}
list.push([z-bias,flat?pts:hull(pts),light,0,0,0,dark,shape==='orange'||shape==='star'?shape:'botany']);return}

if(obj.name==='lining')return
if(obj.name&&form[obj.name]){
let pts=projectedForms.get(obj),pp=obj.geometry.attributes.position,depth=0
const stride=obj.name==='cloud'?5:obj.name==='bob'?3:1
if(!pts){
 pts=Array.from({length:Math.ceil(pp.count/stride)},()=>[0,0])
 projectedForms.set(obj,pts)
}
const vertices=pp.array,mat=world.elements
for(let i=0,j=0;i<vertices.length;i+=3*stride,j++){
 let x=vertices[i],y=vertices[i+1],z=vertices[i+2]
 let d=-(mat[2]*x+mat[6]*y+mat[10]*z+mat[14]),k=foc/d
 depth+=d
 pts[j][0]=w*.5+(mat[0]*x+mat[4]*y+mat[8]*z+mat[12])*k
 pts[j][1]=h*.5-(mat[1]*x+mat[5]*y+mat[9]*z+mat[13])*k
}
if(obj===faceMesh&&sight.z>-.64){
 const threshold=.173+.079*smooth((.56-sight.z)/.7)+.38*smooth(-sight.z/.64)
 const edge=[]
 for(let i=0;i<pp.count;i+=2){
  const y=pp.getY(i)
  if(pp.getZ(i)>threshold+.127*smooth((y-.116)/.17)+.061*smooth((-y-.145)/.17))edge.push([pts[i][0],pts[i][1],pp.getZ(i),y])
 }
 if(edge.length>=3){
  let outline=hull(edge),xs=outline.map(p=>p[0]),ys=outline.map(p=>p[1])
  guardBounds=[min(...xs),max(...xs),min(...ys),max(...ys)]
  faceGuard=new Path2D()
  faceGuard.rect(0,0,w,h)
  // Only soften the seam at the base of the cheek. Leave the nose silhouette sharp.
  cheekEdge=outline.filter(p=>p[2]<.34&&p[3]<.21)
  faceGuard.moveTo(outline[0][0],outline[0][1])
  for(let p of outline)faceGuard.lineTo(p[0],p[1])
  faceGuard.closePath()
 }
}
if(obj.name==='ear'){
 let inner=[],v=obj.userData.inner,facing=world.elements[10]+.31*world.elements[2]
 if(facing>0)for(let i=0;i<v.length;i+=3){
  vec.fromArray(v,i).applyMatrix4(world)
  inner.push([w*.5-vec.x*foc/vec.z,h*.5+vec.y*foc/vec.z])}
 list.push([depth/pts.length-.13*smooth(sight.z),pts,'#fff1da',0,0,0,[hull(inner),smooth(facing/.54)],'ear'])
 return
}
list.push([depth/pts.length-(obj.name==='portrait'?.018:0),obj.name==='portrait'?pts:hull(pts),'#'+obj.material.color.getHexString(),0,0,0,0,obj.name]);return}
if(obj.userData.lip&&sight.x*obj.userData.lip<-.39)return
let kind=loosePigment.has(obj)?'spark':obj===lint?'wisp':obj===meadow?'petal':obj===bushes?'patch':obj===haze||obj===base||obj===throat||obj===lint||obj===tuft||obj===cushionWool?'mist':obj===fleece||obj.userData.floret?'floret':'ink'
// Draw all adjacent sections crossing the frustum; never recycle individual flowers.
const planted=beds.has(obj)
if(obj===bushes&&paintKey===paintID)return
const fixed=planted&&obj!==cushions
if(fixed&&bedCache.has(obj)){for(let entry of bedCache.get(obj))list.push(entry);return}
let startIndex=list.length
const margin=(cam.position.z+12.4)*w/(2*foc)+2
const range=abs(sin(az))<.0001&&cos(az)>0?margin:Math.max(31,margin)
const first=planted?Math.ceil((cam.position.x-travel-range-12)/widthOfBed):0
const last=planted?Math.floor((cam.position.x-travel+range+12)/widthOfBed):0
for(let tile=first;tile<=last;tile++){
 let offset=planted?travel+tile*widthOfBed:0
 let local=planted?world.clone().multiply(new T.Matrix4().makeTranslation(offset,0,0)):world
 let entries=cache.get(obj)||init(obj)
 if(planted){
  let visible=visibleCells;visible.length=0
  for(let cell of entries.cells){
   let x=cell.x+offset-cam.position.x,z=cell.z-cam.position.z
   let d=-x*sinAz-z*cosAz
   if(d< -1.1||d>31.42||abs(x*cosAz-z*sinAz)>(d+1.42)*w/(2*foc)+3.02)continue
   visible.push(...cell.items)
  }
  entries=visible
 }
 for(let [m,col,radius] of entries){
if(radius){let path=m.map(p=>{vec.copy(p).applyMatrix4(world);return [w*.5-vec.x*foc/vec.z,h*.5+vec.y*foc/vec.z]});list.push([-vec.z-(joint?joint.userData.bias+(back?.001:-.003):bias),path,col,radius*foc/-vec.z]);continue}
if(planted){
 let x=m.elements[12]+offset-cam.position.x,z=m.elements[14]-cam.position.z
 let depth=-x*sinAz-z*cosAz
 if(depth<.32||depth>30||abs(x*cosAz-z*sinAz)>depth*w/(2*foc)+1.6)continue
}
cm.multiplyMatrices(local,m)
let a=cm.elements,d=-a[14];if(d<.5)continue
// Omit buried fibres on the far side, keeping a broad band at the silhouette.
if(obj===fleece||obj===cushionWool){
 let behind=coatCenter.z-a[14]
 if(behind>.63&&Math.hypot(a[12]-coatCenter.x,a[13]-coatCenter.y)<.56)continue
}
let f=foc/d,x=w*.5+a[12]*f,y=h*.5-a[13]*f
if(x< -80||x>w+80||y< -80||y>h+80)continue
if(obj===cushions){
 let px=m.elements[12]+offset,pz=m.elements[14],height=m.elements[5],shade=0
 let r=m.elements[0]*f,high=height*f
 let radius=max(r*1.26,high*1.04+r*.13)*1.48
 if(x+radius<0||x-radius>w||y+radius<0||y-radius>h)continue
 for(let p of feet){
  let d2=(px-p.x)**2+(pz-p.z)**2
  if(d2<.17){
   let contact=smooth((.23-p.y)/.18)
   shade=max(shade,smooth(1-d2/.057)*contact)
  }
 }
 let shadow=smooth(1-((px-root.position.x)**2+(pz-root.position.z)**2)/1.33)
 let pigment=col
 let dim=.15*shadow+.105*shade
 if(dim>.014){
  let c=parseInt(col.slice(1),16),l=1-Math.round(dim*8)/8
  pigment='#'+((1<<24)+(Math.round((c>>16)*l)<<16)+(Math.round(((c>>8)&255)*l)<<8)+Math.round((c&255)*(.4+.6*l))).toString(16).slice(1)
 }
 dab(d-.024,x,y,r*1.26,high*1.04+r*.13,.31*sin(m.elements[12]*6.283+pz*2),pigment,'rice');continue
}
let u=a[0]*a[0]+a[4]*a[4]+a[8]*a[8],v=a[1]*a[1]+a[5]*a[5]+a[9]*a[9],b=a[0]*a[1]+a[4]*a[5]+a[8]*a[9],delta=sqrt((u-v)**2+4*b*b)
let sx=sqrt((u+v+delta)/2)*f,sy=sqrt(max(0,(u+v-delta)/2))*f
if(obj.userData.spray&&col!==green){sy=max(sy,sx*.68);sx*=1.28;sy*=1.31}
if(obj===bushes){sy=max(sy,sx*.47);sx*=.82;sy*=.87}
if(obj===meadow)kind='petal'
if(obj===lint){
 const seed=m.elements[12]*14+m.elements[14]*9+m.elements[13]*12
 const wave=sin(t*1.36+seed)+.44*sin(t*2.4+seed*.6)
 x+=wave*f*.024;y+=.019*f*cos(t*1.81+seed)
 sx*=1.18+.16*wave;sy*=1.32
 let height=a[13]-coatCenter.y
 col=height>.38?'#fffde7':height>-.04?'#fff0d4':'#ffdac3'
}
if(kind==='floret'){
 let p=m.elements,phase=p[12]*4+p[13]*5+p[14]*3
 let flutter=.009*sin(1.58*t+phase)+.004*sin(2.62*t+phase)+.007*sin(phase*.42+t*4.2)
 if(obj===faceFlowers||obj===skullLocks||obj===napeLocks)flutter*=.22
 sy=max(sy,sx*.62)
 x+=f*flutter*.5;y+=f*flutter
 if(selected?.instance===m)continue
 let brushKind=kind
 let tint=0,shadeSamples=shadeBands[clampBand(y)]
 for(let j=0;j<shadeSamples.length;j++){
  let sample=shadeSamples[j],dist=sample[3]
  if(d<dist-.12||d>dist+.95)continue
  let xx=sample[0],yy=sample[1],reach=sample[2]*f
  if(abs(x-xx)>=reach||abs(y-yy)>=reach)continue
  let q=((x-xx)**2+(y-yy)**2)/(reach*reach)
  if(q<1)tint=max(tint,smooth(1-q)*.46)
 }
 let center=coatCenter
 let side=(a[12]-center.x)*lightScreen.x+(a[13]-center.y)*lightScreen.y+(a[14]-center.z)*lightScreen.z
 tint+= .33*smooth((.015-side)/.94)
 tint*=obj===faceFlowers||obj===neckFleece||obj===backFleece||obj===skullLocks||obj===napeLocks?.13:.31
 let density=obj===fleece?(col==='#fffef3'?.81:.155+.38*smooth((side+.22)/.91)):1
 if(obj===fleece){
  let rim=smooth((.46-abs(a[14]-center.z))/.41)
  let sun=smooth((side+.18)/.8)
  density*=(.32+.68*smooth((p[13]+.65+.11*sin(p[12]*6+p[14]*4))/.71))*(.84+.20*sun)
  sx*=1+.18*rim;sy*=1+.22*rim
  if(col!=='#fffef3'){
   const puff=.5+.5*sin(11*p[12]+5*p[14])*cos(13*p[13]-p[14]*4)
   density*=.8+.59*puff-.16*rim+.25*rim*sun
   let pigment=p[13]+.34*(puff-.5)
   col=pigment>.41?'#fffbe5':pigment>-.18?'#ffe3c5':'#ffd2b3'
   sx*=1+.23*puff;sy*=1+.26*puff
   let lift=.067*rim*puff*f
   x+=lift*(a[12]-center.x);y-=lift*(a[13]-center.y)
   brushKind='lock'
  }else density*=1.2
 }
 if(obj===faceFlowers)density*=.68+.26*smooth((p[13]+.2)/.48)
 if(stage==='pick'){
  let hit=woolHits.get(m)
  if(!hit){hit={instance:m,type:4};woolHits.set(m,hit)}
  hit.x=x;hit.y=y;hit.r=sx*1.16;hit.depth=d;hits.push(hit)
 }
 dab(d-.022-bias,x,y,sx,sy,phase*.87+.07*sin(t*1.52+phase),col,brushKind,tint,density);continue}

if(obj===lightSeeds){let k=1.46+.39*sin(t*2.45+m.elements[12]*17+m.elements[14]*8);sx*=k;sy*=k}
if(sx<.2||sy<.04)continue
let rad=sqrt(a[2]**2+a[6]**2+a[10]**2)
if(obj.geometry===face){y+=.018*f;sy*=.98}
let depth=d-bias+(obj===bushes?.51:obj===meadow?-.17:obj.parent.parent===head3&&obj.parent!==neck?-.055:0)-rad*(kind==="mist"?.1:.48)
let rotation=obj===meadow?m.elements[12]*5.17+m.elements[14]*3.14:-.5*Math.atan2(2*b,u-v)
if(fixed)list.push([depth,x,y,sx,sy,rotation,col,kind])
else dab(depth,x,y,sx,sy,rotation,col,kind)
}}
if(fixed)bedCache.set(obj,list.slice(startIndex))
})
vec.set(0,.07,0).applyMatrix4(root.matrixWorld).applyMatrix4(vp);let s=foc/cam.position.distanceTo(root.position)
// Keep all projected petals in front of neighbouring leaves at grazing angles.

for(let item of list)if(item[7]==='oval'){
 let xs=item[1].map(p=>p[0]),ys=item[1].map(p=>p[1])
 let l=min(...xs),r=max(...xs),top=min(...ys),bottom=max(...ys),d=item[0]
 for(let [bloom,pet] of bloomCenters){
  let depth=pet[4]-(bloom.userData.bias||0)
  if(depth<d||depth-d>.64)continue
  let [x,y,flowerRadius]=pet,radius=flowerRadius*.62
  if(x+radius<l||x-radius>r||y+radius<top||y-radius>bottom)continue
  item[0]=max(item[0],depth+.003)
 }
}
depthOrder()
// Paint the meadow pigment under cast shadows and the individual stems over them.
const output=g
if(settled&&paintKey!==paintID){
 meadowLayer.width=Math.ceil(w*ratio);meadowLayer.height=Math.ceil(h*ratio)
 g=meadowLayer.getContext('2d')
 paintKey=paintID
}
if(g!==output||paintKey!==paintID)for(let row of list)if(row[7]==='patch'){
 let depth=row[0],x=row[1],y=row[2],sx=row[3],sy=row[4],ang=row[5],col=row[6],kind=row[7]
 let C=cos(ang)*ratio,S=sin(ang)*ratio
 g.setTransform(C,S,-S,C,x*ratio,y*ratio);g.globalAlpha=1-.27*smooth((depth-13)/2)
 sx*=1.26;sy*=1.32;g.drawImage(stamp(col,kind),-sx,-sy,2*sx,2*sy)
}
g.setTransform(ratio,0,0,ratio,0,0)
if(paintKey===paintID){
 g=output;g.globalAlpha=1;g.setTransform(1,0,0,1,0,0)
 g.drawImage(meadowLayer,0,0)
}
// Project the noon shadow onto the walking plane with the same camera as the legs.
function cast(part,rx,rz,strength){
 let center=part.getWorldPosition(V())
 center.addScaledVector(source,-center.y/source.y);center.y=.009
 let screen=v=>{v.project(cam);return [(1+v.x)*w*.5,(1-v.y)*h*.5]}
 let [x,y]=screen(center.clone())
 let [ax,ay]=screen(center.clone().add(V(rx,0,0).applyAxisAngle(upAxis,root.rotation.y)))
 let [bx,by]=screen(center.clone().add(V(0,0,rz).applyAxisAngle(upAxis,root.rotation.y)))
 g.setTransform(ratio*(ax-x),ratio*(ay-y),ratio*(bx-x),ratio*(by-y),ratio*x,ratio*y)
 g.globalAlpha=strength;g.drawImage(groundShadow,-1,-1,2,2)
}
cast(body,.97,1.43,.72)
cast(head3,.385,.58,.48)
for(let ear of ears)cast(ear,.39,.12,.31)
g.setTransform(ratio,0,0,ratio,0,0)
for(let {lower} of legs){
 let toe=lower.localToWorld(V(0,-.535,0)),lift=max(0,toe.y-.022)
 toe.y=.008
 groundWash(toe,s*(.134+lift*.23),s*.035,.88*(1-smooth(lift/.26)))
}
g.globalAlpha=1
let facePainted=false,clipWool=false
for(let index=0;index<list.length;index++){
 let row=list[index],depth=row[0],x=row[1],y=row[2],sx=row[3],sy=row[4],ang=row[5],col=row[6],kind=row[7],extra=row[8],density=row[9]
if(kind==="patch")continue
const fibre=kind==='lock'||kind==='floret'||kind==='mist'||kind==='wisp'||kind==='spark'

if(kind==='pollen'){
 g.setTransform(ratio,0,0,ratio,0,0);g.globalAlpha=sy
 g.beginPath();g.arc(x[0],x[1],sx*.148,0,TAU)
 g.fillStyle=y?'#ffbb35':'#e6552a';g.fill()
 g.beginPath()
 for(let i=2;i<x.length;i+=2){g.moveTo(x[0],x[1]);g.lineTo(x[i],x[i+1])}
 g.lineWidth=max(.48,.041*sx);g.strokeStyle=y?'#ffbf38':'#eb5729';g.stroke()
 g.beginPath()
 for(let i=2;i<x.length;i+=2){
  let radius=max(.48,sx*(i%6?.052:.069))
  g.moveTo(x[i]+radius,x[i+1]);g.arc(x[i],x[i+1],radius,0,TAU)
 }
 g.fillStyle=y?'#ffe980':'#ffdf75';g.fill()
 continue
}
if(kind==='corolla'){
 let [px,py,r,branch]=extra,p=x
 g.setTransform(ratio,0,0,ratio,0,0);g.globalAlpha=.97
 tracePetal(g,p)
 // The sunlit edge follows world up; pigment pools at the petal base.
 let upper=smooth(.5+(py-p[19])/(2*r))
 let wash=g.createRadialGradient(px,py,0,px,py,r*1.1)
 wash.addColorStop(0,col);wash.addColorStop(.22,col)
 wash.addColorStop(.84,branch?rimColors[Math.round(upper*37)]:y)
 wash.addColorStop(1,branch?rimColors[Math.round(upper*64)]:y)
 g.fillStyle=wash;g.fill()
 if(r>7){
  g.lineWidth=max(.38,r*.032);g.strokeStyle=branch?'#d4462350':'#ae342132';g.beginPath()
  for(let i of [6,18,24]){
   g.moveTo(.62*p[0]+.38*p[18],.62*p[1]+.38*p[19])
   g.quadraticCurveTo((p[0]+p[i])*.5,(p[1]+p[i+1])*.5,
    .32*p[0]+.51*p[i]+.17*p[18],.32*p[1]+.51*p[i+1]+.17*p[19])
  }
  g.stroke()
  g.globalAlpha=.08+(branch?.56:.27)*upper;g.strokeStyle='#fff9d7';g.lineWidth=r*.061
  g.beginPath();g.moveTo(p[6],p[7]);g.bezierCurveTo(p[8],p[9],p[10],p[11],p[12],p[13]);g.stroke()
 }
 continue
}
if(Array.isArray(x)){g.globalAlpha=1;g.setTransform(ratio,0,0,ratio,0,0);g.beginPath()
if(kind==='portrait'||kind==='ear'){
if(kind==='portrait')facePainted=true
traceMesh(x,kind==='ear'?form.ear[1]:face.index.array)
}else for(let pt of x)g.lineTo(...pt)
if(!sx){
g.closePath()
let ys=x.map(p=>p[1]),gradient=g.createLinearGradient(0,min(...ys),0,max(...ys))
gradient.addColorStop(0,kind=='portrait'?'#fff8e4':kind=='cloud'?'#fff1d7':y);if(kind==='portrait')gradient.addColorStop(.78,'#ffe0c6');gradient.addColorStop(1,kind=='portrait'?'#ffd7bd':kind=='cloud'?'#ffceb9':y)
if(kind==='orange'||kind==='star'){
 let xs=x.map(v=>v[0]),rx=(max(...xs)-min(...xs))*.5,ry=(max(...ys)-min(...ys))*.5
 let cx=min(...xs)+rx,cy=min(...ys)+ry,r=max(rx,ry)
 if(kind==='star'){
  let core=y==='#fffef4'
  gradient=g.createLinearGradient(cx-r*.4,cy-r,cx+r*.22,cy+r)
  gradient.addColorStop(0,core?'#fffde7':'#ffcd39');gradient.addColorStop(.48,core?'#ffffff':'#ffcf4b');gradient.addColorStop(1,core?'#fff4a6':'#ffa92b')
  g.save();g.fillStyle=gradient
  g.shadowColor=core?'#fffbd1':'#ffcc55aa';g.shadowBlur=r*ratio*.24;g.fill()
  g.restore()
  if(core){
   let rim=g.createRadialGradient(cx,cy,0,cx,cy,r*1.64)
   rim.addColorStop(0,'#fffce9e3');rim.addColorStop(.32,'#ffe4855e');rim.addColorStop(1,'#ffe09c00')
   g.fillStyle=rim;g.fillRect(cx-r*2,cy-r*2,4*r,4*r)
  }
 }else{
  let hx=cx+rx*lightScreen.x,hy=cy-ry*.61
  gradient=g.createLinearGradient(hx,cy-ry,cx-rx*lightScreen.x,cy+ry)
  gradient.addColorStop(0,'#ffbf69');gradient.addColorStop(.38,'#ffa348')
  gradient.addColorStop(.52,'#ff8b37');gradient.addColorStop(1,'#fa853e')
  g.fillStyle=gradient;g.fill();g.save();g.clip()
  for(let j=1;j<=135;j++){
   let q=sqrt(j/135),angle=j*2.39996
   g.fillStyle=j%3?'#ffe8a052':'#d663292b';g.beginPath()
   g.arc(cx+rx*q*cos(angle),cy+ry*q*sin(angle),r*(.009+.008*cos(j)),0,TAU);g.fill()
  }
  let gloss=g.createRadialGradient(hx,hy,0,hx,hy,.245*r)
  gloss.addColorStop(0,'#fffde6b8');gloss.addColorStop(.33,'#fffdde5c');gloss.addColorStop(1,'#fffccb00')
  g.fillStyle=gloss;g.fillRect(hx-r,hy-r,2*r,2*r)
  g.fillStyle='#fffbe2a8';g.beginPath();g.ellipse(hx,hy,.082*r,.048*r,-.39,0,TAU);g.fill()
  g.beginPath();g.arc(hx+.132*r,hy-.054*r,.024*r,0,TAU);g.fill()
  g.restore()
 }
 continue
}

if(kind==='botany'||kind==='oval'||kind==='sepal'){gradient=g.createLinearGradient(0,min(...ys),0,max(...ys));gradient.addColorStop(0,y);gradient.addColorStop(1,col);g.globalAlpha=.94}
if(kind==='bob'){
 let wash=g.createLinearGradient(0,min(...ys),0,max(...ys))
 wash.addColorStop(0,'#fffdf1');wash.addColorStop(.47,'#fffdf0');wash.addColorStop(.84,'#ffe8cc');wash.addColorStop(1,'#ffdabf')
 g.save();g.shadowBlur=ratio*(max(...ys)-min(...ys))*.075;g.shadowColor='#cd7c4b10';g.shadowOffsetY=ratio*(max(...ys)-min(...ys))*.045;g.fillStyle=wash;g.fill();g.restore();continue
}
if(kind==='portrait'||kind==='ear'){
 let xs=x.map(v=>v[0]),cx=(min(...xs)+max(...xs))/2,cy=(min(...ys)+max(...ys))/2
 let dx=.59*(max(...xs)-min(...xs))*lightScreen.x,dy=-.52*(max(...ys)-min(...ys))
 let fill=g.createLinearGradient(cx+dx,cy+dy,cx-dx,cy-dy)
 fill.addColorStop(0,'#fffef1');fill.addColorStop(.38,kind==='portrait'?'#fff2da':'#fff1d6')
 fill.addColorStop(.713,kind==='ear'?'#ffd8b9':'#ffdabe');fill.addColorStop(1,kind==='portrait'?'#ffcfaf':'#f4b097')
 g.save();g.fillStyle=fill;g.fill();g.clip()
 if(kind==='portrait'){
  for(let side of [-1,1]){
   let p=head3.localToWorld(V(.252*side,-.026,.203)).applyMatrix4(cam.matrixWorldInverse)
   let px=w*.5-p.x*foc/p.z,py=h*.5+p.y*foc/p.z,r=-.287*foc/p.z
   let blush=g.createRadialGradient(px,py,0,px,py,r)
   blush.addColorStop(0,'#ff996974');blush.addColorStop(.58,'#ffaf8140');blush.addColorStop(1,'#ffad8200')
   g.globalAlpha=smooth((side*sight.x+.48*sight.z)/.55);g.fillStyle=blush;g.fill()
  }
  g.globalAlpha=1
  // A soft cream blaze follows the bridge as the head turns.
  let bridge=faceMesh.localToWorld(V(0,.247,.304)).applyMatrix4(cam.matrixWorldInverse)
  let bx=w*.5-bridge.x*foc/bridge.z,by=h*.5+bridge.y*foc/bridge.z
  let nose=faceMesh.localToWorld(V(0,-.09,.646)).applyMatrix4(cam.matrixWorldInverse)
  let nx=w*.5-nose.x*foc/nose.z,ny=h*.5+nose.y*foc/nose.z,nr=-.174*foc/nose.z
  g.save()
  g.globalAlpha=.96*smooth((sight.z+.61)/.76)
  g.translate((bx+nx)*.5,(by+ny)*.5)
  g.rotate(Math.atan2(ny-by,nx-bx))
  g.scale(Math.hypot(nx-bx,ny-by)*.64+nr*.48,nr*(.91+.28*abs(sight.x)))
  let blaze=g.createRadialGradient(0,0,0,0,0,1)
  blaze.addColorStop(0,'#fffef2');blaze.addColorStop(.44,'#fffdf1f4');blaze.addColorStop(1,'#fffbee00')
  g.fillStyle=blaze;g.fillRect(-1,-1,2,2);g.restore()
  let muzzle=g.createRadialGradient(nx,ny,0,nx,ny,nr*1.26)
  muzzle.addColorStop(0,'#fff7e6e8');muzzle.addColorStop(.4,'#fff6e3ad');muzzle.addColorStop(1,'#fff5e200')
  g.fillStyle=muzzle;g.fill()
  let rose=g.createRadialGradient(nx,ny,0,nx,ny,nr)
  rose.addColorStop(0,'#ff805655');rose.addColorStop(1,'#ffa28b00')
  g.fillStyle=rose;g.fill()
  let soft=g.createRadialGradient(cx,cy-dy,0,cx,cy-dy,-dy*.71)
  soft.addColorStop(0,'#ef87671a');soft.addColorStop(1,'#ffb99700')
  g.fillStyle=soft;g.fill()
  // A dry-brush wash on the skin side of the guard never crosses the eye ink.
  let strength=smooth((sight.z+.48)/.61)
  for(let j=0;j<cheekEdge.length;j++){
   let [px,py,z,hairY]=cheekEdge[j]
   let r=nr*(.93+.19*cos(22*hairY))
   g.globalAlpha=strength*.21*smooth((.34-z)/.097)
   g.drawImage(stamp(hairY<-.12?'#ffe9cf':'#fff7df','mist'),px-r,py-r,2*r,2*r)
  }
  g.globalAlpha=1
  for(let {side,center} of eyes){
   let facing=.73*sight.z+.75*side*sight.x
   let alpha=smooth((facing+.06)/.43)
   if(!alpha)continue
   let p=center.clone().applyMatrix4(faceMesh.matrixWorld).applyMatrix4(cam.matrixWorldInverse)
   let r=-.026*foc/p.z
   g.globalAlpha=alpha;g.fillStyle='#67190e'
   g.beginPath();g.ellipse(w*.5-p.x*foc/p.z,h*.5+p.y*foc/p.z,r*(.18+.82*smooth(facing/1.03)),r*1.12*eyelid,-head3.rotation.z,0,TAU);g.fill()
  }
  g.restore();continue
 }
 g.globalAlpha=col[1]*.84;let lining=g.createLinearGradient(0,min(...ys),0,max(...ys))
 lining.addColorStop(0,'#de8161');lining.addColorStop(.52,'#f6a482');lining.addColorStop(1,'#ffe0b9')
 g.fillStyle=lining;g.beginPath()
 for(let pt of col[0])g.lineTo(...pt)
 g.fill();g.restore();continue}
if(kind==='cloud')g.globalAlpha=.76;g.fillStyle=gradient;g.fill();continue}
g.lineWidth=2*sx;g.strokeStyle=y;g.stroke();continue}
let gain=kind==='lock'?1.54:kind==='floret'?1.46:kind==='mist'?1.42:1.04
sx*=gain;sy*=gain
// Only reject dabs whose full, rotated rectangle lies beyond the canvas.
let C=cos(ang),S=sin(ang)
if(x<0||x>w||y<0||y>h){
 let rx=abs(C)*sx+abs(S)*sy,ry=abs(C)*sy+abs(S)*sx
 if(x+rx<0||x-rx>w||y+ry<0||y-ry>h)continue
}
C*=ratio;S*=ratio
if(facePainted&&faceGuard&&fibre){
 const [l,r,top,bottom]=guardBounds,pad=max(sx,sy)*1.11
 if(x+pad>l&&x-pad<r&&y+pad>top&&y-pad<bottom){
  g.save();g.setTransform(ratio,0,0,ratio,0,0);g.clip(faceGuard,'evenodd');clipWool=true
 }
}
g.setTransform(C,S,-S,C,x*ratio,y*ratio);g.globalAlpha=kind=='lock'?.44*density:kind=='wisp'?.71:kind=='mist'?.37:kind=='floret'?(col==='#fffef3'?.76:col==='#fffdf0'?.79:col==='#ffe7d1'?.41:col==='#ffe0c6'||col==='#ffd3b8'?.57:.34):1-.27*smooth((depth-13)/2)
if(kind==='floret')g.globalAlpha*=density
g.drawImage(stamp(col,kind),-sx,-sy,2*sx,2*sy)
if((kind==='floret'||kind==='lock')&&extra>.049){
 g.globalAlpha*=extra;g.drawImage(stamp('#e78c76','mist'),-sx,-sy,2*sx,2*sy)
}
if(clipWool){g.restore();clipWool=false}
}
g.setTransform(ratio,0,0,ratio,0,0)
drawGarden(foc,key)
g.globalAlpha=1
}}
}
