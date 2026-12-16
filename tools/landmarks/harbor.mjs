import {tank} from '../harbor-tower.mjs'
import {pierNine} from '../harbor-pier.mjs'
import {greywater} from '../greywater.mjs'
const intake={id:'intake',title:'沿江东路旧取水塔',area:'湖心南路口',category:'江岸',keywords:'白塔 取水口 迎江寺 滨江之光 水厂 水站',origin:[-829.41,0,3011.23],a:-.226,focus:[-829.4,23.53,3011.23],pose:[-774,30,3052,-829.4,23.57,3011.23,42],range:46,priority:3,near:183,medium:945,
 story:'湖心南路口以东的白色取水塔，曾有上下两道环窗。它和大南门外的灰色老水塔相距约 1.6 公里，画面保留了改造前的样子。',dimensions:'旧塔上部直径估计约 22 米',detail:'按不同年份实拍及三期俯视影像还原，省略历年广告和后装环屏。高度、背面窗带和连桥形式有估算。',build:f=>tank(f,true)}
export default [intake,pierNine,greywater]
