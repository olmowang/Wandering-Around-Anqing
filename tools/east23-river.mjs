// Independent ordinary-building models for the north side of Yanjiang East.
// Existing footprints and picking IDs are shared with the district chart.
import {waterOffice,waterEntry,riverLodge} from './east23-river-water.mjs'
import {riverHousing,jianghuaGate} from './east23-river-homes.mjs'
import {riverTowers} from './east23-river-towers.mjs'
export function east23River(ctx){
 const {variant}=ctx.opts
 switch(variant){
 case 'water':return waterOffice(ctx)
 case 'waterEntry':return waterEntry(ctx)
 case 'shelter':case 'lodge':return riverLodge(ctx)
 case 'gate':return jianghuaGate(ctx)
 case 'alley':case 'back':case 'oldSlab':case 'riverWest':case 'riverEast':return riverHousing(ctx)
 case 'curveTower':case 'greySlab':case 'westTower':case 'westWing':return riverTowers(ctx)
 default:throw Error('沿江东路缺少建筑样式 '+variant)
 }
}
