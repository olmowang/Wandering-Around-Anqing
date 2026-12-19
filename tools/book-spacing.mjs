// Local X runs across the bookstore's front. Look at the whole depth of
// each model, so the test also covers eaves and balconies behind the sign.
export const bookFrame=[-2143.06,2407.94,-1.19415]
export function bookSpacing(units){
 const [x,z,a]=bookFrame,c=Math.cos(a),s=Math.sin(a)
 const next=units.findIndex(u=>u[0]==='m084')+1
 if(!next)throw Error('缺少劝业场北侧住宅')
 let end=-Infinity,start=Infinity
 function inspect(name,{attributes:{position:p,styleId}}){
  const book=name==='marks/quanye-2.glb'
  if(!book&&!name.startsWith('block/'))return
  for(let i=0;i<p.count;i++){
   if(book){
    // Paving extends through the alley. Keep all above-ground building
    // surfaces, the rain spouts, grates and brackets in the projection.
    if(((styleId.getY(i)>>4)&15)===9)continue
   }else if(styleId.getX(i)!==next)continue
   const u=(p.getX(i)-x)*c+(p.getZ(i)-z)*s
   if(book)end=Math.max(end,u)
   else start=Math.min(start,u)
  }
 }
 function verify(){
  const gap=start-end
  if(!Number.isFinite(gap)||gap<4)throw Error('劝业场与右侧住宅之间的模型净宽不足 4 米或模型缺失')
  return {landmark:'quanye',neighbour:'m084',clearStrip:Math.floor(gap*1000)/1000}
 }
 return {inspect,verify}
}
