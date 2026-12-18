// Test both before integer quantisation and after decoding. A mistaken application
// of a world transform twice can produce triangles with perfectly valid indices.
export function extent(row,key){
 const [id,rings,[x,z,w,d,a],h]=row,c=Math.cos(a),s=Math.sin(a)
 return {id,key,x,z,w:w/2,d:d/2,c,s,h,out:0,count:0,pos:null,apron:0,apronMax:0}
}
export function include(t,X,y,Z){
 let x=X-t.x,z=Z-t.z
 const du=Math.abs(x*t.c+z*t.s)-t.w,dv=Math.abs(z*t.c-x*t.s)-t.d
 const gap=Math.hypot(Math.max(0,du),Math.max(0,dv))
 t.count++
 if(!Number.isFinite(X+y+Z))throw Error('invalid building vertex '+t.id)
 // The mint includes its adjoining paved square in the same mesh.
 if(gap>3&&t.key==='oc-mint-1100'){
  const dx=X+1548.45,dz=Z-2816.33,c=Math.cos(.286),s=Math.sin(.286)
  const u=c*dx+s*dz,v=c*dz-s*dx
  if(u>=-9.95&&u<=25.295&&v>=-10.215&&v<=12.755&&y>=16.4&&y<=20.5){
   t.apron++;t.apronMax=Math.max(t.apronMax,gap);return
  }
 }
 if(gap>t.out){t.out=gap;t.pos=[X,y,Z]}
}
export function summary(t,key){
 return {id:t.id,key,excess:+t.out.toFixed(3),farthest:t.pos?.map(x=>+x.toFixed(3)),vertices:t.count,...(t.apron?{mintApron:t.apron,apronMax:+t.apronMax.toFixed(3)}:{})}
}

// A peripheral tile may contain a few individually reviewed street meshes.
// Record their exact low-detail offsets and tight world-space culling sphere;
// the other buildings in the same tile remain regular skyline instances.
export function streamSubset(rows,data){
 const offsets=rows.flatMap((r,i)=>r[7]?[i]:[])
 if(!offsets.length||offsets.length===rows.length)return undefined
 if(!data.length||data.length%11)throw Error('Invalid partial building geometry')
 const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity]
 for(let i=0;i<data.length;i+=11)for(let axis=0;axis<3;axis++){
  const a=data[i+axis]
  lo[axis]=Math.min(lo[axis],a)
  hi[axis]=Math.max(hi[axis],a)
 }
 const center=lo.map((a,j)=>+(a+(hi[j]-a)/2).toFixed(2))
 const radius=Math.ceil(Math.hypot(...lo.map((a,j)=>(hi[j]-a)/2)))+2
 return [...center,radius,offsets]
}
