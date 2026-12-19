import {read,out,save,H} from './geometry.mjs'
import {Footway} from '../anqing-river/dist/app/paths.js'
import fs from 'node:fs'
const ways=read(out+'paths.json').map(a=>new Footway(a))
const f=read(out+'fixture.json'),garden=read(out+'garden.json'),l=read(out+'bank-kit.json')
const small=fs.readFileSync(out+'woods.bin')
let fixtures=[]
for(let i=0;i<small.length;i+=8){
 const x=small.readInt16LE(i)/3,z=small.readInt16LE(i+2)/3
 if(z<=1780||z>3120||x<-2790||x>470)continue
 fixtures.push([x,z,H(x,z),.57,'wood'])
}
for(let [x,y,z,h] of garden)fixtures.push([x,z,y,.58,'garden'])
for(let [x,y,z] of l.lamps)fixtures.push([x,z,y,.47,'lantern'])
for(let [x,z,a,s,k] of f.lights){
 fixtures.push([x,z,H(x,z),.485,'lamp'])
 if(k===2)fixtures.push([x+1.81*Math.cos(a)+.49*Math.sin(a)*s,z+1.81*Math.sin(a)-.49*Math.cos(a)*s,H(x,z),.958,'seat'])
}
for(let [x,z] of f.signals)fixtures.push([x,z,H(x,z),.489,'signal'])
const result={},cuts={}
for(let road of ways){
 const hits=[]
 for(let [x,z,y,r,name] of fixtures){
  const {s,d}=road.nearest(x,z)
  if(d>road.delta+r)continue
  const [,Y]=road.frame(s)
  if(Y<y-.1||Y>y+8)continue
  hits.push([name,+s.toFixed(1),+d.toFixed(2),x,z])
 }
 const clean=p=>p.map(n=>+n.toFixed(3))
 const shots={entry:clean(road.pose()),near:clean(road.pose(road.at+8,0,0,0)),far:clean(road.pose(road.at+45,0,0,.04)),mid:clean(road.pose(road.length*.5,0,0,.024)),end:clean(road.pose(road.length-12,0,0,.037)),back:clean(road.pose(road.length-1,0,Math.PI,.036)),first:clean(road.pose(0,0,0,.03))}
 cuts[road.id]=shots
 const length=+road.length.toFixed(2)
 result[road.id]={length,hits}
 console.log(road.id,length,hits.length,hits.slice(0,7))
}
save('checks/06-paths-shots.json',cuts)
save('checks/06-paths-clear.json',result)
