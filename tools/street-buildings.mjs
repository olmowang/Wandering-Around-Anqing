// Ordinary street units share the existing picking table and streaming tiles.
// These are not registered with the landmark or label system.
import {Frame,read,H,min,max,rand,tint} from './architecture.mjs'
import {service} from './street-walls.mjs'
import {bank,atm,green,flats} from './longshan-corner.mjs'
import {star,lodge} from './longshan-south.mjs'
import {classroom,porter,languages} from './school-wings.mjs'
import {storeline,rowhomes} from './beizheng.mjs'
import {exchange,telebase,gridmast} from './telecom.mjs'
import {xinbai,oldstore} from './department.mjs'
import {times} from './times.mjs'
import fs from 'node:fs'
const specFile='work/along-route.json'
const sites=fs.existsSync(specFile)?read(specFile):{}
const palette={
 times:[times,0xc6baa5,0x99958e],
 xinbai:[xinbai,0xd1c8ba,0x9f988c],oldstore:[oldstore,0xc6b69f,0x9e9585],oldturn:[oldstore,0xb59484,0x958e84],
 exchange:[exchange,0x6f8996,0xa5a5a1],telebase:[telebase,0xb6b5a9,0xabada6],gridmast:[gridmast,0xccc9bf,0x94958a],
 storeline:[storeline,0xbfb5a4,0x9b8d7d],rowhomes:[rowhomes,0xb5aa95,0x8d8171],
 class:[classroom,0xddc5b9,0x9a938e],porter:[porter,0xb6afa1,0xa29582],flfront:[languages,0xe0dfd8,0x9a9690],
 star:[star,0xaaa99f,0x929184],lodge:[lodge,0xc4bca6,0x918775],
 bank:[bank,0xd2d1c9,0xb1b1aa],atm:[atm,0xc9c4b8,0xaeaba2],
 green:[green,0xb4c09e,0xb7b7a9],corner:[flats,0xd2c7b9,0xb4ac9c],
 southwest:[flats,0xc9c4b6,0x995345],flats:[flats,0xd8d2c2,0xb6b2a8],service:[service,0xd2cdc0,0xa6a498]
}
export function revised(key){
 const site=sites[key]
 if(!site)return
 const use=palette[site.form]
 if(!use)throw Error('missing street style '+key+' '+site.form)
 const [model,c,roof]=use,wall=site.opts.kind==='mint'?0xc0c3a6:site.opts.wall??c
 return {...site,wall,roof:site.opts.roof??roof,model}
}
export function alongRoute(m,id,type,seed,model,y,floorY,h,lv,rings){
 const [x,z,a]=model.frame
 const g=model.opts.grade??y
 const f=new Frame({mesh:m,lod:2,inscriptions:m.inscriptions??=[]},x,g,z,a).set(type,131+seed%55,id)
 const n=m.total
 model.model({...model,f,h,lv,base:floorY-g,seed,type,rings})
 if(m.total===n)throw Error('empty street unit '+model.name)
}
