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
