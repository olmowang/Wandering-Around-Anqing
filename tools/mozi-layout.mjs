// The shopfront and the parking court use the same eastbound frame.
export const moziOrigin=[-2398.4,2558.5,-.606495]
export const returns={
 'oc-streets-0973':[1],'oc-streets-0982':[0],'fr021':[1],'oc-c2-0538':[3,4],'oc-c2-0537':[0],
 'oc-streets-0974':[3],'m025':[2]
}
export const moziReturns=Object.keys(returns)

export const courtBays=[22.79,25.56,31.04,33.81,36.58,39.35]
export const courtTrees=[[5.403,-4.163],[11.115,-3.04],[20.008,1.101],[28.42,1.256],[37.948,.97],[46.17,1.399],[47.998,7.536],[28.37,8.93],[60.506,1.202]]
export function moziParking(place){
 const [x,z,a]=moziOrigin,c=Math.cos(a),s=Math.sin(a)
 const park=(u,v,t,k)=>place(x+c*u-s*v,z+s*u+c*v,a+t,k)
 for(const [j,u] of courtBays.entries()){
  if(j===2||j===4)continue
  park(u,6.517,j%3?Math.PI/2:-Math.PI/2,[2,0,0,3,0,1][j])
 }
 for(const [u,v,n] of [[3.8,-5.85,4],[21.98,1.12,3],[30.97,1.12,4],[40.19,1.18,3],[42.12,6.78,3],[61.24,-5.738,3]]){
  for(let j=0;j<n;j++)park(u+1.482*j,v,(v<0?1:-1)*(1.13+(j%3)*.071),6+j%2)
 }
}
