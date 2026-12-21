const flowers=[
['橘子',1.03,'結果','願你今年的努力，','都能結出喜歡的果實。'],
['花朵',-.14,'花開','願你盛開的時候，','有人為你停下腳步。'],
['愛心',-.94,'相愛','願你喜歡的人，','也好好喜歡著你。'],
['嫩芽',-2.04,'新生','願你有勇氣，','重新開始一件事。'],
['羊毛',3.07,'柔軟','願生活待你','柔軟一些。'],
['星光',2.03,'心願','願那些偷偷許下的願望，','有一天成真。'],
['花苞',0,'花期','願你有自己的花期，','不必著急。']]
const bloomWishes=[
 flowers[1].slice(3),
 ['願你走過的地方，','都留下一點春天。'],
 ['願你忙著趕路時，','也有空看一朵花開。'],
 ['願有人記得，','你最喜歡哪一種花。'],
 ['願你種下的溫柔，','也在你身邊開花。'],
 ['願今年收到的花，','有一束是你送給自己的。']
]
let remainingWishes=[],lastWish=-1
function blessingFor(type){
 if(type!==1)return flowers[type]
 if(!remainingWishes.length)remainingWishes=bloomWishes.map((_,i)=>i)
 const pool=remainingWishes.filter(i=>i!==lastWish)
 lastWish=pool[Math.floor(Math.random()*pool.length)]
 remainingWishes.splice(remainingWishes.indexOf(lastWish),1)
 return [...flowers[1].slice(0,3),...bloomWishes[lastWish]]
}
let az=0,target=0,drag,tilt=0
const interaction=document.querySelector('main')
function canOrbit(){
 return (stage==='pick'||stage==='gift')&&!document.querySelector('#wallpaper[open]')
}
interaction.onpointerdown=e=>{
 if(!canOrbit()||!e.isPrimary||e.target.closest('button,footer'))return
 drag=[e.clientX,az,e.clientY,tilt]
 drag.pointer=e.pointerId;drag.direct=e.pointerType==='touch'||stage==='gift'
 if(!e.target.closest('button'))interaction.setPointerCapture(e.pointerId)}
interaction.onpointermove=e=>{
 if(!drag||drag.pointer!==e.pointerId)return
 if(!drag.moved&&Math.hypot(e.clientX-drag[0],e.clientY-drag[2])<6)return
 drag.moved=true
 if(!interaction.hasPointerCapture(e.pointerId))interaction.setPointerCapture(e.pointerId)
 target=drag[1]+(drag[0]-e.clientX)*4.3/min(w,h)
 if(drag.direct)az=target
 tilt=max(-.07,min(.18,drag[3]+(e.clientY-drag[2])/h*.54))}
interaction.onpointerup=interaction.onpointercancel=e=>{if(drag?.pointer===e.pointerId)drag=null}
onkeydown=e=>{if(canOrbit()&&['ArrowLeft','ArrowRight'].includes(e.key))target+=e.key=='ArrowLeft'?-.26:.26}
function model(parent,name,col,x=0,y=0,z=0){
let [v,f]=form[name],geometry=new T.BufferGeometry()
geometry.setAttribute('position',new T.Float32BufferAttribute(v,3));geometry.setIndex(f);geometry.computeVertexNormals()
let o=mesh(parent,geometry,col,x,y,z);o.name=name;return o}
function hull(p){
p.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let h=[]
for(let k=0;k<2;k++){let start=h.length
for(let c of p){while(h.length>=start+2){let a=h[h.length-2],b=h[h.length-1];if((b[0]-a[0])*(c[1]-a[1])>(b[1]-a[1])*(c[0]-a[0]))break;h.pop()}h.push(c)}h.pop();p.reverse()}return h}
