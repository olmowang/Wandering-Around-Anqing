import {Scope,eye,turn,deg} from '../anqing-river/dist/app/scope.js'
import {airPose,airDuration} from '../anqing-river/dist/app/aerial.js'
import fs from 'node:fs'
const root='anqing-river/dist/data/'
const scope=new Scope(JSON.parse(fs.readFileSync(root+'oldtown.json')),fs.readFileSync(root+'clearance.bin'))
for(const a of [.36,.66,.88,1.08,1.48,2.15]){
 let clearance=[1e6],gap=[-1e6],spin=[0],side=[0],vel=[0],prev,pos,minpitch=90
 for(let i=0;i<=airDuration*20;i++){
  const t=i/20,p=airPose(t,a),[x,y,z]=eye(p),roof=scope.roof(x,z,3)
  const c=y-roof,e=scope.test(x,z).distance,s=scope.test(p.x,p.z).distance
  if(c<clearance[0])clearance=[c,t,x,y,z,roof]
  if(e>gap[0])gap=[e,t]
  if(s>side[0])side=[s,t]
  minpitch=Math.min(minpitch,p.pitch/deg)
  if(prev){
   const da=Math.hypot(turn(prev.yaw,p.yaw),p.pitch-prev.pitch)*20/deg,speed=Math.hypot(x-pos[0],y-pos[1],z-pos[2])*20
   if(da>spin[0])spin=[da,t]
   if(speed>vel[0])vel=[speed,t]
  }
  prev=p;pos=[x,y,z]
 }
 console.log(JSON.stringify({a,clearance,gap,side,spin,vel,minpitch},(k,v)=>typeof v==='number'?+v.toFixed(2):v))
 if(clearance[0]<6||gap[0]>149||side[0]>70||spin[0]>18||minpitch<9)process.exitCode=1
}
