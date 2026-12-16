// Reorder only the added coastline vertices by first use. Keep the DEM grid,
// mesh connectivity, triangle winding, mm quantization and water flags intact.
import fs from 'node:fs'
import z from 'node:zlib'
import {fileURLToPath} from 'node:url'
import {MeshoptDecoder as codec} from '../anqing-river/dist/lib/meshopt.js'
await codec.ready
export function unpack(source){
 const header=new Uint32Array(source.buffer,source.byteOffset,7)
 const [grid,I,V,F]=header
 let k=28
 function dec(m,n,w,mode='ATTRIBUTES'){
  const b=new Uint8Array(n*w)
  codec.decodeGltfBuffer(b,n,w,source.subarray(k,k+m),mode,'NONE')
  k+=m
  return new Uint32Array(b.buffer)
 }
 const wet=dec(header[4],I,4),points=new Int32Array(dec(header[5],V,12).buffer),idx=dec(header[6],3*F,4,'TRIANGLES')
 return {grid,I,V,F,wet,points,idx}
}
const zig=x=>(x<<1)^(x>>31)
function put(a,v){
 while(v>=128){a.push(128|(v&127));v>>>=7}
 a.push(v)
}
const zip=a=>z.gzipSync(Uint8Array.from(a),{level:6}).length
export function compactCoast(source,debug=false){
 const {grid,I,V,F,wet,points,idx}=unpack(source),mark=new Uint32Array(V)
 const x=[],y=[],z=[],cells=[],bitmap=new Uint8Array(Math.ceil(grid/8))
 let u=0,v=0,n=0,old=0,value=0
 for(let i of wet)bitmap[i>>>3]|=1<<(i&7)
 old=0
 const inverse=[]
 for(let i of idx){
  if(i<grid){
   put(cells,1+(zig(i-old)<<1));old=i;continue
  }
  let j=i-grid
  if(mark[j]){
   put(cells,(n-mark[j]+1)<<1);continue
  }
  mark[j]=++n;inverse.push(j)
  cells.push(0)
  const a=points[3*j],b=points[3*j+1],c=points[3*j+2]
  put(x,zig(a-u));put(z,zig(b-v));put(y,zig(c-value))
  u=a;v=b;value=c
 }
 if(debug)console.log('active vertices',n,'/',V)
 if(debug){
  for(let a of [bitmap,x,z,y,cells])console.log(a.length,zip(a))
 }
 const pieces=[bitmap,x,z,y,cells]
 const meta=Uint32Array.from([grid,0x32435141,n,F,...pieces.map(p=>p.length)])
 const out=Buffer.concat([Buffer.from(meta.buffer),...pieces.map(v=>Buffer.from(v))])
 return {out,inverse}
}
if(fileURLToPath(import.meta.url)===process.argv[1]){
 const {out}=compactCoast(fs.readFileSync('anqing-river/dist/data/shore.bin'),true)
 console.log('shore estimate',zip(out))
}

// Compare the two current browser decoding paths rather than offline arrays only.
export async function checkedShore(source){
 const {decodeShore}=await import('../anqing-river/dist/app/shore.js')
 const {out,inverse}=compactCoast(source)
 const {x,z}=JSON.parse(fs.readFileSync('anqing-river/dist/data/terrain.json'))
 const grid={x,z,w:x.length,h:z.length},start=x.length*z.length
 const load=b=>decodeShore(new Uint8Array(b).buffer,grid)
 const A=await load(source),B=await load(out)
 if(A.idx.length!==B.idx.length||!Buffer.from(A.wet).equals(B.wet))throw Error('index/mask')
 for(let i=0;i<B.idx.length;i++){
  const j=B.idx[i],u=j>=start?inverse[j-start]+start:j
  if(u!==A.idx[i])throw Error('face '+i)
 }
 for(let i=0;i<inverse.length;i++){
  const a=inverse[i]+start,b=i+start
  for(let t=0;t<3;t++)if(A.positions[3*a+t]!==B.positions[3*b+t])throw Error('vertex '+i)
  for(let t=0;t<2;t++)if(A.weight[2*a+t]!==B.weight[2*b+t])throw Error('flag '+i)
 }
 console.log('All',B.idx.length/3,'shore triangles match, weights and masks intact.',A.count-B.count,'unused points')
 return out
}
