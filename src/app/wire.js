// Client for the release packer's lossless point sequences. Retain all the
// polygon holes and the original 5 cm shoreline / 10 cm road grid.
export function lineTable(b){
 const head=new DataView(b)
 const end=head.getUint32(0,true)+8,step=head.getUint32(4,true)
 if(end>b.byteLength||(step!==10&&step!==20))throw Error('地图坐标索引不匹配')
 const tab=JSON.parse(new TextDecoder().decode(new Uint8Array(b,8,end-8)))
 const a=new Uint8Array(b)
 let k=end
 function read(){
  let n=0,p=0,t
  do{
   if(k>=a.length||p>=32)throw Error('地图坐标数据不完整')
   t=a[k++];n|=(t&127)<<p;p+=7
  }while(t&128)
  return (n>>>1)^-(n&1)
 }
 let x=0,z=0
 function line(n){
  const pts=[]
  for(let i=0;i<n;i++)pts.push([(x+=read())/step,(z+=read())/step])
  return pts
 }
 for(let row of tab){
  if(step===20)row[3]=row[3].map(line)
  else row[7]=line(row[7])
 }
 if(k!==a.length)throw Error('地图坐标数量不符')
 return tab
}
// Adjacent blocks share type, level, roof and wall information. Undo
// the component separation before the regular building loader and picker.
export function towers(b){
 const n=b.byteLength/24,out=new Uint8Array(b.byteLength)
 if(n!==(n|0))throw Error('楼群数据不完整')
 const src=new Uint8Array(b)
 for(let j=0;j<24;j++){
  let v=0
  for(let i=0;i<n;i++){
   const k=i*24+j,q=src[n*j+i]
   out[k]=j===17||j===18||j===21||j===22?q+out[k-1]:j===1||j===3?v+=q:q
  }
 }
 return out.buffer
}
