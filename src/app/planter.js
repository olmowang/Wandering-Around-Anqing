import * as T from '../lib/three.js'
import {rand} from './geo.js'

// A reusable cluster of leaf blades, including stems. Each blade is folded a little
// across the midrib, and all leaves in a fan share the same insertion point.
export function spray(kind){
 const vertex=[],colors=[],normals=[],ix=[]
 const flower=kind==='petals',wide=kind==='crown',n=flower?23:wide?64:54
 const V=(p,c,no)=>{
  vertex.push(p[0],p[1],p[2]);colors.push(c*.968,c,c*.935);normals.push(...no)
 }
 const {sin,cos,sqrt}=Math
 const s=wide?933:flower?541:2343
 for(let j=0;j<n;j++){
  const h=rand(s+j*79),a=j*2.39996+h*.377,r=rand(s+272*j)
  const dx=cos(a),dz=sin(a),elevation=(j+.4)/n
  const horizontal=sqrt(1-elevation*elevation)
  const u=(wide?.53:.5)*(.68+.35*r)*horizontal
  const x=u*dx,z=u*dz,y=(wide?.84:.96)*elevation-.365+.112*(r-.5)
  const bottom=-.43
  const scale=(flower?.172:wide?.087:.099)*(.7+.73*h)
  const amount=(.63+.79*r+.37*elevation)*(flower?1.17:1)
  const k=vertex.length/3
  const normal=[dx*horizontal,elevation+.34,dz*horizontal]
  const qx=x*.704,qz=z*.704,qy=bottom+(y-bottom)*.762+.091
  V([x*.06,bottom,z*.06],amount*.24,normal)
  V([qx-.77*scale*dz,qy-r*.065,qz+.77*scale*dx],amount*.81,[normal[0]-.51*dz,elevation+.27,normal[2]+.51*dx])
  V([qx,qy+.025,qz],amount*1.14,normal)
  V([qx+scale*dz,qy-.049,qz-scale*dx],amount*.72,[normal[0]+.44*dz,elevation+.47,normal[2]-.44*dx])
  V([x,y+.06,z],amount*1.24,[dx*.54,.73+elevation,dz*.54])
  ix.push(k,k+1,k+2,k,k+2,k+3,k+1,k+4,k+2,k+2,k+4,k+3)
 }
 const g=new T.BufferGeometry()
 for(let [key,val] of [['position',vertex],['color',colors],['normal',normals]])g.setAttribute(key,new T.Float32BufferAttribute(val,3))
 g.setIndex(ix);g.normalizeNormals();return g
}
