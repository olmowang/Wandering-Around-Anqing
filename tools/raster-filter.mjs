import {bankWindows} from '../anqing-river/dist/app/shore.js'
import {expandRaster,heightsFromBytes} from '../anqing-river/dist/app/raster.js'
import fs from 'node:fs'
import zlib from 'node:zlib'
import {fileURLToPath} from 'node:url'
const root='anqing-river/dist/data/'
export function heightBytes(b){
 const a=new Uint16Array(b.buffer,b.byteOffset,b.byteLength/2),n=a.length
 const c=Buffer.alloc(n*2),w=JSON.parse(fs.readFileSync(root+'terrain.json')).x.length
 if(w!==810)throw Error('Update the terrain row stride')
 for(let k=0;k<n;k++){
  const p=a[k]-(k<w?0:a[k-w])
  c[k]=p;c[n+k]=p>>8
 }
 if(!b.equals(Buffer.from(heightsFromBytes(c.buffer))))throw Error('terrain decode mismatch')
 return c
}
function filtered(a,w){
 const d=Buffer.alloc(a.length)
 d[0]=a[0]
 for(let k=1;k<w;k++)d[k]=a[k]-a[k-1]
 for(let k=w;k<d.length;k++){
  const p=a[k-1]+a[k-w]-(k===w?0:a[k-w-1])
  d[k]=a[k]-(p<0?0:p>255?255:p)
 }
 if(!a.equals(expandRaster(Uint8Array.from(d),w)))throw Error('coast decode mismatch')
 return d
}
export function shoreBytes(){
 const b=['bank','bank-city'].map((name,i)=>{
  const a=fs.readFileSync('work/'+name+'.raw')
  if(a.length!==3072*[2256,2304][i])throw Error(name+' mask size')
  const [x,y,w,h]=bankWindows[i]
  if(x+w>3072||y+h>a.length/3072||x%64||y%64||w%64||h%64)throw Error('colour window')
  const clipped=Buffer.alloc(w*h)
  for(let row=0;row<h;row++)a.copy(clipped,w*row,(row+y)*3072+x,(row+y)*3072+x+w)
  return filtered(clipped,w)
 })
 return Buffer.concat([Buffer.from('AQD2'),...b])
}
if(fileURLToPath(import.meta.url)===process.argv[1]){
 const s=shoreBytes(),h=heightBytes(fs.readFileSync(root+'terrain.bin'))
 for(let [id,f] of [['banks',s],['DEM',h]])console.log(id,f.length,zlib.gzipSync(f,{level:9}).length)
}
