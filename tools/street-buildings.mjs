import {xsRow} from './xiaosu-row.mjs'
import {xsHospital,xsParking} from './xiaosu-hospital.mjs'
import {xsSpire,xsRainbow} from './xiaosu-yicheng.mjs'
import {bundWave,bundRed,sunshinePortal} from './bund-port.mjs'
import {bundBlock} from './bund-buildings.mjs'
import {minglun,minglunGallery,minglunWest,minglunRear} from './minglun.mjs'
import {porter,fourGatehouse,fourWing} from './fourth-campus.mjs'
import {westHospital} from './west23-hospital.mjs'
import {westHouse} from './west23-houses.mjs'
import {yuhongWall} from './west23-wall.mjs'
import {northLinghu} from './north23-linghu.mjs'
import {northJade} from './north23-jade.mjs'
import {northGate} from './north23-gate.mjs'
import {northRow} from './north23-row.mjs'
import {east23River} from './east23-river.mjs'
import {east23Facade} from './east23-facade.mjs'
import {xieShuiSpan,xieShuiGate} from './renmin-xieshui.mjs'
import {yingjiangFu,yingjiangPortal,yingjiangHall} from './yingjiang-fu.mjs'
import {fillingStation} from './renmin-station.mjs'
import {renminGate} from './renmin-gate.mjs'
import {avenueHouse,fitStreet,lakeCorner} from './renmin-avenue.mjs'
import {entryPavilion,hospitalCorner} from './renmin-foyers.mjs'
import {longRow} from './longshan-shops.mjs'
import {xiaosuCorner} from './xiaosu-corner.mjs'
import {shopRow} from './renmin-shops.mjs'
import {schoolLane} from './jin-facades.mjs'
import {moziLanding} from './mozi.mjs'
import {cutFront,qingRow} from './market-fronts.mjs'
import {longshanHotel233} from './longshan-hotel233.mjs'
import {renminShuguangYuanjing} from './renmin-shuguang-yuanjing.mjs'
import {ecdTank011} from './ecd-011-ring.mjs'
import {ecdOilLibrary} from './ecd-oil-library.mjs'
import {renminYilongNorth} from './renmin-yilong-north.mjs'
import {renminGangqingNorth} from './renmin-gangqing-north.mjs'
import {renminWenyuanEdge} from './renmin-wenyuan-edge.mjs'
import {renminShuguangFront} from './renmin-shuguang-front.mjs'
import {renminJiansheWestPodium} from './renmin-jianshe-west-podium.mjs'
import {renminEastTwins} from './renmin-east-twins.mjs'
import {longshanEastInfill} from './longshan-east-infill.mjs'
import {renminHospitalEast} from './renmin-hospital-east.mjs'
import {renminSouthCampus} from './renmin-south-campus.mjs'
import {renminC66} from './renmin-c66.mjs'
import {longshanEastrows} from './longshan-eastrows.mjs'
import {longshanNearLinghu} from './longshan-near-linghu.mjs'
import {longshanEndpoint} from './longshan-endpoint.mjs'
import {longshanWestRows} from './longshan-west-rows.mjs'
import {qingGalleryFront} from './qing-gallery-front.mjs'
import {qingSipailou12} from './qing-sipailou-12.mjs'
import {longshanTowardsLinghu} from './longshan-towards-linghu.mjs'
import {longshanBeyondXiaosu} from './longshan-beyond-xiaosu.mjs'
import {longshanXiaosuWing} from './longshan-xiaosu-wing.mjs'
import {renminQingEastTerrace} from './renmin-qing-east-terrace.mjs'
import {renminMast,yichengRow} from './yicheng-north.mjs'
import {yichengHotel} from './yicheng-hotel.mjs'
import {riverShops} from './river-shops.mjs'
import {longshanBankEnd} from './longshan-bank-end.mjs'
import {longshanNorthwest} from './longshan-northwest.mjs'
import {qingEastLane,qingNotchedRoof} from './qing-east-lane.mjs'
import {qingWestLane} from './qing-west-lane.mjs'
import {renminOlderWest} from './renmin-older-west.mjs'
import {longshanUpper} from './longshan-upper.mjs'
import {longshanApproach} from './longshan-approach.mjs'
import {sheetNorth} from './renmin-sheetnorth.mjs'
import {lakefrontNorth} from './renmin-lakefront-north.mjs'
import {lakewestSouth} from './renmin-lakewest-south.mjs'
import {lakeElbowFront} from './renmin-lake-elbow.mjs'
import {riverMidFront} from './renmin-rivermid-front.mjs'
import {bridgeNorthPair} from './renmin-bridge-north-pair.mjs'
import {renminNorthPlaza} from './renmin-north-plaza.mjs'
import {longshanRiverward} from './longshan-riverward.mjs'
import {renminWestYardFronts} from './renmin-west-yard-fronts.mjs'
import {renminWestAfterOpera} from './renmin-west-after-opera.mjs'
import {longshanSouthPair} from './longshan-south-pair.mjs'
import {longshanNorth} from './longshan-north.mjs'
import {renminHuxinFront} from './renmin-huxin-fronts.mjs'
// Ordinary street units share the existing picking table and streaming tiles.
// These are not registered with the landmark or label system.
import {Frame,read,H,min,max,rand,tint} from './architecture.mjs'
import {service} from './street-walls.mjs'
import {bank,atm,green,flats,mintWing} from './longshan-corner.mjs'
import {star,lodge} from './longshan-south.mjs'
import {longshanBranch} from './longshan-68.mjs'
import {longshanQuiet} from './longshan-ordinary.mjs'
import {classroom,languages} from './school-wings.mjs'
import {storeline,rowhomes} from './beizheng.mjs'
import {exchange,telebase,gridmast} from './telecom.mjs'
import {xinbai,oldstore} from './department.mjs'
import {times} from './times.mjs'
import {yunzhuHotel} from './yunzhu.mjs'
import {municipalHospital} from './municipal-hospital.mjs'
import {hotel563} from './hotel-563.mjs'
import {hotel529} from './hotel-529.mjs'
import {bank528} from './bank-528.mjs'
import {opera633} from './opera-633.mjs'
import {theatre559} from './theatre-559.mjs'
import {renmin48,parkGate} from './renmin-48.mjs'
import {bridgeYard} from './renmin-48-bridge.mjs'
import {bridgeEast} from './renmin-bridge-east.mjs'
import {yinTaiCorner} from './renmin-yintai-corner.mjs'
import {dujiangRow} from './renmin-dujiang-row.mjs'
import {dujiangSouth} from './renmin-dujiang-south.mjs'
import {midNorthRow} from './renmin-midnorth.mjs'
import {midSouthRow} from './renmin-midsouth.mjs'
import {renminNorthExtension} from './renmin-north-extensions.mjs'
import {renminMidNorth} from './renmin-mid-north.mjs'
import {changjiangyue} from './changjiangyue.mjs'
import {renminBlueSlab} from './renmin-blue-slab.mjs'
import {renminBlueEast,renminBlueCourt} from './renmin-slab-neighbors.mjs'
import fs from 'node:fs'
const specFile='work/along-route.json'
const sites=fs.existsSync(specFile)?read(specFile):{}
const palette={
 xsRow:[xsRow,0xb5ab9e,0x897669],xsHospital:[xsHospital,0xd6d4c7,0x9d8b78],
 xsParking:[xsParking,0xb6b8b3,0x9f9e98],xsSpire:[xsSpire,0xd8d5c8,0x89857e],
 xsRainbow:[xsRainbow,0xc18c82,0x7b7369],
 sunshinePortal:[sunshinePortal,0xb19883,0x5a4a40],
 bundBlock:[bundBlock,0xc1b59c,0x756e65],bundWave:[bundWave,0xb99987,0x8c8580],bundRed:[bundRed,0xa25244,0x87736a],
 minglunGallery:[minglunGallery,0xc5bfb0,0x535451],minglunWest:[minglunWest,0xc5c0b4,0x686762],
 minglunRear:[minglunRear,0xae856e,0x777570],
 minglun:[minglun,0xd2ccc0,0x545651],fourGatehouse:[fourGatehouse,0xc6c2b9,0x8b7870],fourWing:[fourWing,0xd9d2c6,0x888681],
 westHospital:[westHospital,0xcbc0aa,0x938978],
 westHouse:[westHouse,0xbfb9ab,0x776d5e],
 yuhongWall:[yuhongWall,0x796f60,0x857766],
 northLinghu:[northLinghu,0xc5bca8,0x8b8577],
 northJade:[northJade,0xbca788,0x9a9183],
 northGate:[northGate,0xb2a794,0x84776b],
 northRow:[northRow,0xbab6a9,0x83817a],
 east23River:[east23River,0xb6afa3,0x716b65],
 east23Facade:[east23Facade,0xb3a89c,0x69635d],
 longshanHotel233:[longshanHotel233,0xbcb5a4,0x6b6d69],
 renminShuguangYuanjing:[renminShuguangYuanjing,0xbca99a,0xbeb9ab],
 renminGangqingNorth:[renminGangqingNorth,0xcacac4,0xc6c7c3],
 renminYilongNorth:[renminYilongNorth,0xc8c5b9,0xc0c4bf],
 ecdTank011:[ecdTank011,0xbcbcac,0x7a8353],
 ecdOilLibrary:[ecdOilLibrary,0xbcb6a5,0xa5a79c],
 renminWenyuanEdge:[renminWenyuanEdge,0xc8c3b6,0x5f5c59],
 renminShuguangFront:[renminShuguangFront,0xb3a28e,0x9b9285],
 renminJiansheWestPodium:[renminJiansheWestPodium,0xb8aa95,0xc49a70],
 renminEastTwins:[renminEastTwins,0xbeb09e,0x999388],
 longshanEastInfill:[longshanEastInfill,0xb8b1a5,0x6f675e],
 renminHospitalEast:[renminHospitalEast,0xaaa499,0x898579],
 renminSouthCampus:[renminSouthCampus,0xb7aa97,0x81796f],
 renminC66:[renminC66,0xa39b8e,0x777571],
 xieShuiSpan:[xieShuiSpan,0xbabbb3,0x878985],
 xieShuiGate:[xieShuiGate,0xbabbb3,0x878985],
 yingjiangFu:[yingjiangFu,0xb39372,0x777675],
 yingjiangPortal:[yingjiangPortal,0xb4a18e,0x74716f],
 yingjiangHall:[yingjiangHall,0x7b8b8d,0x96958f],
 fillingStation:[fillingStation,0xd3d2cb,0xada998],
 yinTaiCorner:[yinTaiCorner,0xb8afa0,0x5e5751],
 dujiangRow:[dujiangRow,0xbcb6a8,0x605a53],
 dujiangSouth:[dujiangSouth,0xb9ad96,0x756d61],
 midNorthRow:[midNorthRow,0xbcb09d,0x706b64],
 midSouthRow:[midSouthRow,0xb9ad99,0x6b645c],
 bridgeEast:[bridgeEast,0xbab2a2,0x767267],
 renminNorthExtension:[renminNorthExtension,0xa99d8f,0x6b6259],
 longshanQuiet:[longshanQuiet,0xbdb7ab,0x777770],
 bridgeYard:[bridgeYard,0xaaa294,0x72706a],
 renminMidNorth:[renminMidNorth,0xb7ab9b,0x7c7368],
 longshanBranch:[longshanBranch,0xd0c8b5,0x88857c],
 parkGate:[parkGate,0x78412a,0x674337],
 renmin48:[renmin48,0xa26d55,0x57514d],
 theatre559:[theatre559,0xa9a69e,0xa65239],
 longshanEastrows:[longshanEastrows,0xbab3a8,0x625a54],
 longshanNearLinghu:[longshanNearLinghu,0xb9b3a7,0x625b55],
 longshanEndpoint:[longshanEndpoint,0xbab2a6,0x625c5c],
 longshanWestRows:[longshanWestRows,0xbcb2a4,0x71695e],
 qingGalleryFront:[qingGalleryFront,0xcac7b9,0x494b49],
 qingSipailou12:[qingSipailou12,0x93918a,0x494b4a],
 longshanTowardsLinghu:[longshanTowardsLinghu,0xb9b2a6,0x635d56],
 longshanBeyondXiaosu:[longshanBeyondXiaosu,0xb9b2a6,0x645e55],
 longshanXiaosuWing:[longshanXiaosuWing,0xbcb4a6,0x716a62],
 renminQingEastTerrace:[renminQingEastTerrace,0xaaa7a0,0xb7b4ab],
 renminMast:[renminMast,0xe3e1d8,0xbfc1bb],
 yichengRow:[yichengRow,0xbfb9ae,0x958f84],
 yichengHotel:[yichengHotel,0x817976,0x8b9599],
 riverShops:[riverShops,0xc1b7a6,0x5c5953],
 longshanBankEnd:[longshanBankEnd,0xb9b0a0,0x635950],
 longshanNorthwest:[longshanNorthwest,0xbdb6ab,0x645e59],
 qingEastLane:[qingEastLane,0xaaa397,0x45484f],
 qingNotchedRoof:[qingNotchedRoof,0xa59d91,0x6a6057],
 qingWestLane:[qingWestLane,0xa8a297,0x51545a],
 renminOlderWest:[renminOlderWest,0xaca094,0x6e685f],
 longshanUpper:[longshanUpper,0xbab3a6,0x615c57],
 longshanApproach:[longshanApproach,0xbab3a6,0x615c57],
 sheetNorth:[sheetNorth,0xb7ab96,0x706556],
 lakefrontNorth:[lakefrontNorth,0xb7ad98,0x6c665c],
 lakewestSouth:[lakewestSouth,0xbcae99,0x706557],
 lakeElbowFront:[lakeElbowFront,0xb5aa94,0x696256],
 riverMidFront:[riverMidFront,0xbab09a,0x7e7a6e],
 bridgeNorthPair:[bridgeNorthPair,0xb8ad9d,0x756e62],
 longshanRiverward:[longshanRiverward,0xbab3a6,0x615c57],
 renminNorthPlaza:[renminNorthPlaza,0xa29a95,0x514e50],
 renminWestYardFronts:[renminWestYardFronts,0xaa9d91,0x706a65],
 renminWestAfterOpera:[renminWestAfterOpera,0xa99b8b,0x686a6d],
 longshanSouthPair:[longshanSouthPair,0xbab4a7,0x5f5a5a],
 longshanNorth:[longshanNorth,0xbcb6a6,0x79736a],
 renminHuxinFront:[renminHuxinFront,0xa99f92,0x665c5b],
 xiaosuCorner:[xiaosuCorner,0xb9aca0,0x77776f],
 renminGate:[renminGate,0x875347,0x675a4d],
 avenueHouse:[avenueHouse,0xb8ac9e,0x676966],
 lakeCorner:[lakeCorner,0xc7bba4,0x716f6a],
 entryPavilion:[entryPavilion,0x818586,0x617779],
 hospitalCorner:[hospitalCorner,0xd1c6a7,0x8c877b],
 longRow:[longRow,0xaaa497,0x726859],
 shopRow:[shopRow,0xb8ab95,0x72675e],
 schoolLane:[schoolLane,0xc2b9a7,0x746e61],
 cutFront:[cutFront,0xb6ac9e,0x68635f],
 moziLanding:[moziLanding,0xb5b0a6,0x565654],
 qingRow:[qingRow,0xb9b2a5,0x54565a],
 bank528:[bank528,0xc5baaa,0x66625c],
 opera633:[opera633,0xbdb5a7,0x9a685b],
 renminBlueEast:[renminBlueEast,0xa39987,0x8b8074],renminBlueCourt:[renminBlueCourt,0xb7ad98,0x56525a],
 hotel529:[hotel529,0xdcd3c1,0x45484a],
 changjiangyue:[changjiangyue,0xdddcd4,0xcdd0cb],
 renminBlueSlab:[renminBlueSlab,0xb4aa94,0x436da6],
 municipalHospital:[municipalHospital,0xbab09d,0x8f8981],
 hotel563:[hotel563,0xb5ada0,0x6b6962],
 times:[times,0xc6baa5,0x99958e],yunzhuHotel:[yunzhuHotel,0xb09a86,0x74716c],
 xinbai:[xinbai,0xd1c8ba,0x9f988c],oldstore:[oldstore,0xc6b69f,0x9e9585],oldturn:[oldstore,0xb59484,0x958e84],
 exchange:[exchange,0x6f8996,0xa5a5a1],telebase:[telebase,0xb6b5a9,0xabada6],gridmast:[gridmast,0xccc9bf,0x94958a],
 storeline:[storeline,0xbfb5a4,0x9b8d7d],rowhomes:[rowhomes,0xb5aa95,0x8d8171],
 class:[classroom,0xddc5b9,0x9a938e],porter:[porter,0xb6afa1,0xa29582],flfront:[languages,0xe0dfd8,0x9a9690],
 star:[star,0xaaa99f,0x929184],lodge:[lodge,0xc4bca6,0x918775],
 bank:[bank,0xd2d1c9,0xb1b1aa],atm:[atm,0xc9c4b8,0xaeaba2],
 mintWing:[mintWing,0x99a682,0x6e7461],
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
export function alongRoute(m,id,type,seed,model,y,floorY,h,lv,rings,neighbours){
 const [x,z,a]=model.frame
 const g=model.opts.grade??y
 const f=new Frame({mesh:m,lod:2,neighbours,inscriptions:m.inscriptions??=[]},x,g,z,a).set(type,131+seed%55,id)
 const n=m.total
 const context={...model,f,h,lv,base:floorY-g,seed,type,rings}
 model.model(context)
 if(model.opts.streetFinish)fitStreet(context)
 if(m.total===n)throw Error('empty street unit '+model.name)
}
