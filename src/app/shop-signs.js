// Each shop inscription has its own canvas texture. Retain the tiny source
// record instead of allocating hundreds of canvases for distant street tiles.
// Projected letter height drives the fade. Hysteresis avoids rasterising the
// same characters repeatedly when a walker turns at a corner.
export function streetSigns(rows=[]){
 return rows.map(row=>{
  const [word,x,y,z,a,w,h]=row
  const vertical=row[9]?.vertical
  const letter=vertical?Math.min(w,h/word.length):Math.min(h,1.42*w/word.length)
  const range=Math.min(1230,Math.max(94,letter*275+Math.max(w,h)*5))
  return {row,x,y,z,range,nx:-Math.sin(a),nz:Math.cos(a),mesh:null}
 })
}
function drop(mesh){
 mesh.removeFromParent()
 mesh.geometry.dispose()
 mesh.material.map?.dispose()
 mesh.material.dispose()
}
export function showSigns(items,group,eye,visible,create,scale=1){
 for(const item of items){
  const dx=eye.x-item.x,dz=eye.z-item.z,dy=eye.y-item.y
  const d2=dx*dx+dy*dy+dz*dz,limit=item.range*scale
  const front=dx*item.nx+dz*item.nz>-.5
  if(visible&&front&&d2<limit*limit){
   if(!item.mesh){
    item.mesh=create(item.row)
    group.add(item.mesh)
   }
   const k=Math.min(1,(1-Math.sqrt(d2)/limit)*5)
   item.mesh.material.opacity=k*k*(3-2*k)
   item.mesh.visible=true
  }else if(item.mesh){
   if(d2>limit*limit*1.96){
    drop(item.mesh)
    item.mesh=null
   }else item.mesh.visible=false
  }
 }
}
