// One instanced strip per physical stay. The pixel filter makes thin lines
// proportional to their projected area, without stepping the density with LOD.
import * as T from '../lib/three.js'
import {uniform} from './model.js'
export function cableFan(env,p,sphere){
 const g=new T.InstancedBufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute([0,-1,0,1,-1,0,1,1,0,0,1,0],3))
 g.setIndex([0,1,2,0,2,3])
 const a=[],b=[]
 for(let i=0;i<p.length;i+=6){
  for(let j=0;j<3;j++){a.push(p[i+j]*.01);b.push(p[i+j+3]*.01)}
 }
 g.setAttribute('anchorageA',new T.InstancedBufferAttribute(new Float32Array(a),3))
 g.setAttribute('anchorageB',new T.InstancedBufferAttribute(new Float32Array(b),3))
 g.instanceCount=p.length/6;g.boundingSphere=sphere.clone()
 const m=new T.MeshBasicMaterial({color:0xd8d6cf,transparent:true,depthWrite:false,side:T.DoubleSide})
 m.forceSinglePass=true
 const viewport=new T.Vector4(),screen={value:new T.Vector2(1,1)}
 m.customProgramCacheKey=()=> 'river-bridge-fan'
 m.onBeforeCompile=s=>{
  s.uniforms.uDusk=uniform(env,'dusk',0);s.uniforms.uNight=uniform(env,'night',0)
  s.uniforms.uDrawSize=screen
  let varying='varying vec3 vCable;\n'
  s.vertexShader=varying+'attribute vec3 anchorageA,anchorageB;uniform vec2 uDrawSize;\n'+s.vertexShader
   .replace('#include <begin_vertex>','vec3 transformed=mix(anchorageA,anchorageB,position.x);')
   .replace('#include <project_vertex>',`#include <project_vertex>
    vec4 a=projectionMatrix*modelViewMatrix*vec4(anchorageA,1.);
    vec4 b=projectionMatrix*modelViewMatrix*vec4(anchorageB,1.);
    vec2 tangent=normalize((b.xy/max(.1,b.w)-a.xy/max(.1,a.w))*uDrawSize+vec2(.00001));
    vec2 normal2=vec2(-tangent.y,tangent.x);
    float pixelsPerMeter=.5*projectionMatrix[1].y*uDrawSize.y/max(.1,gl_Position.w);
    float width=clamp(.342*pixelsPerMeter+.19,.384,3.2);
    float size=.5*width+1.15;
    float offset=position.y*size;
    gl_Position.xy+=normal2*(2.*offset/uDrawSize)*gl_Position.w;
    vCable=vec3(offset,width,position.x);
   `)
  s.fragmentShader='#define AQ_MIST_FACTOR 0.492\n'+varying+'uniform float uNight,uDusk;\n'+s.fragmentShader.replace('#include <color_fragment>',`
    float l=-.5*vCable.y-vCable.x,r=.5*vCable.y-vCable.x;
    float mask=smoothstep(-.765,.765,r)-smoothstep(-.765,.765,l);
    diffuseColor.a=mask*(.9+.083*uNight);
    vec3 line=mix(vec3(.176,.192,.214),vec3(.193,.134,.123),uDusk);
    diffuseColor.rgb=mix(line,vec3(.244,.301,.483),uNight);
  `)
 }
 const mesh=new T.Mesh(g,m)
 mesh.name='安庆长江大桥 · 128 根斜拉索'
 mesh.renderOrder=2
 mesh.raycast=()=>{}
 mesh.onBeforeRender=renderer=>{
  renderer.getCurrentViewport(viewport)
  screen.value.set(viewport.z,viewport.w)
 }
 return mesh
}
