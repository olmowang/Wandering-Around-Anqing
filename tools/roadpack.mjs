import assert from 'node:assert/strict'
import {lineTable,towers} from '../anqing-river/dist/app/wire.js'
export function lines(src,isWater){
 const step=isWater?20:10,buf=[]
 let x=0,z=0
 function write(n){
  let a=((n<<1)^(n>>31))>>>0
  while(a>127){buf.push((a&127)|128);a>>>=7}
  buf.push(a)
 }
 function line(q){
  for(let [a,b] of q){
   const u=Math.round(a*step),v=Math.round(b*step)
   if(u/step!==a||v/step!==b)throw Error('source precision')
   write(u-x);write(v-z);x=u;z=v
  }
  return q.length
 }
 const rows=JSON.parse(src)
 for(let row of rows){
   if(isWater)row[3]=row[3].map(line)
   else row[7]=line(row[7])
 }
 const packed=Buffer.from(JSON.stringify(rows)),size=Buffer.alloc(8)
 size.writeUInt32LE(packed.length);size.writeUInt32LE(step,4)
 const bytes=Buffer.concat([size,packed,Buffer.from(buf)])
 // Compare every coordinate, hole, name, type and source identifier.
 const decoded=lineTable(Uint8Array.from(bytes).buffer)
 assert.deepStrictEqual(decoded,JSON.parse(JSON.stringify(JSON.parse(src))))
 return bytes
}
export function cityColumns(b){
 const n=b.length/24,out=Buffer.alloc(b.length)
 for(let j=0;j<24;j++){
  for(let i=0;i<n;i++){
   const k=i*24+j
   out[n*j+i]=b[k]-(j===17||j===18||j===21||j===22?b[k-1]:i&&(j===1||j===3)?b[k-24]:0)
  }
 }
 assert.ok(b.equals(new Uint8Array(towers(Uint8Array.from(out).buffer))))
 return out
}
