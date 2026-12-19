import {binjiang,bridgeUV,bridgeOrigin,deckHalf,deckRise,deckSkew} from './longshan.js'
import * as T from '../lib/three.js'
import {uniform} from './model.js'
export function selection(env,scope,roads){
 const ray=new T.Raycaster(),uv=new T.Vector2(),picked=uniform(env,'picked',-1)
 const bridgeRoad=env.roads.findIndex(row=>row[0]===binjiang)
 function clear(){picked.value=-1;env.invalidate?.()}
 function cast(x,y,writing=false){
  uv.set(x*2/env.screen.w-1,1-y*2/env.screen.h)
  ray.setFromCamera(uv,env.camera)
  ray.far=Math.min(4800,Math.max(2340,env.camera.position.y*2.6))
  const list=[],hits=[]
  for(const g of [env.marks.root,env.city.high,env.ground,env.roadMesh,env.streetRoot]){
   if(!g)continue
   g.traverseVisible(a=>{if(a.isMesh&&!a.isInstancedMesh&&!a.userData.text)list.push(a)})
  }
  list.push(...env.waters)
  ray.intersectObjects(list,false,hits)
  const main=hits[0]
  if(!main)return
  const {x:u,y:h,z:v}=main.point,dist=scope.test(u,v).distance
  const point={x:u,y:h,z:v,distance:main.distance}
  if(main.object.userData.landmark)return {...point,place:main.object.userData.landmark}
  // Detailed frontage meshes can extend beyond the camera boundary.
  if(dist>71&&!(writing&&main.object.userData.building))return {far:true,...point}
  if(main.object.userData.building){
   const id=main.object.geometry.attributes.styleId.getX(main.face.a)
   return {...point,building:id}
  }
  if(bridgeRoad>=0&&Math.abs(u-bridgeOrigin[0])<27&&Math.abs(v-bridgeOrigin[1])<12){
   const [across,along]=bridgeUV(u,v)
   if(across>=-13.6&&across<=23.5&&Math.abs(along-across*deckSkew)<deckHalf+.24&&
      h>env.grid.height(...bridgeOrigin)+deckRise-.21)return {...point,road:bridgeRoad}
  }
  // Adjoining road and surface layers intentionally differ by a few cm.
  // Prefer the road identifier under the pedestrian surface when it coincides.
  if(Math.abs(u+2407.58)<8&&Math.abs(v-2973.1)<8&&h>15.15)return {...point,place:'bankgate'}
  if(Math.hypot(u+124,v-2920)<16.4&&h>16)return {...point,place:'riverside'}
  if(main.object.userData.isWater)return {...point,water:true}
  const street=hits.find(hit=>hit.distance<=main.distance+1.7&&hit.object.geometry.attributes._rid)
  if(street)return {...point,road:street.object.geometry.attributes._rid.getX(street.face.a)}
  const ri=roads.nearest(u,v,.16)
  if(ri!==undefined&&Math.abs(h-env.streetHeight(u,v))<1.36)return {...point,road:ri}
  // A loading tile still has its instanced boxes. Restrict the expensive
  // instance raycast to old-town tiles and check it against the terrain.
  const temp=env.city.low.children.filter(o=>o.visible&&o.userData.envelopes&&o.count<1000)
  if(temp.length){
   const low=ray.intersectObjects(temp,false)[0]
   if(low&&low.distance<main.distance-.2){
    const id=low.object.userData.envelopes[low.instanceId]
    const p=low.point
    if(scope.test(p.x,p.z).distance<1.5)return {x:p.x,y:p.y,z:p.z,building:id}
   }
  }
  return point
 }
 return {clear,cast,mark(id){picked.value=id??-1;env.invalidate?.()}}
}
