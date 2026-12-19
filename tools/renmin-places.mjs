// Building-local metres. +Z points out into the square. Both routes are
// on the public apron and terminate before the entrance stairs.
import {bookFrame} from './book-spacing.mjs'
import {read} from './geometry.mjs'
const transform=([x,z,a],points)=>points.map(([u,v])=>
 [x+u*Math.cos(a)-v*Math.sin(a),z+u*Math.sin(a)+v*Math.cos(a)])
export function bankApproach(){
 const {frame}=read('work/along-route.json')['oc-renmin-bank528']
 return transform(frame,[[.25,59.92],[.25,45],[0,36],[0,32],[-2,30.66],
  [-17.63,30.66],[-22.85,28.5],[-25.157,24.32],[-25.157,2.86]])
}
export function bookApproach(){
 return transform(bookFrame,[[-25.6,40.9],[-24.46,44.23],[-19.3,47.23],[-12.04,46.36],
  [-5.59,40.94],[-1.22,39.98],[1.02,37.48],[1.11,32.46],[.27,22.735],[0,17.32]])
}
export function bookLane(){
 return transform(bookFrame,[[5.8,33.79],[13.97,32.35],[18.44,30.71],[21.12,28.06],
  [21.913,25.34],[21.914,11.18],[21.69,2.1],[21.55,-8.61]])
}
