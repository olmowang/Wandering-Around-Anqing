// Written for Web Audio. Timing is always on the audio clock.
// Each cell is [quarter-note offset, pentatonic degree, duration]. All three
// modes share D E F# A B to let their tails coexist during a change of light.
const scenes={
 sun:{root:62,scale:[0,2,4,7,9],beats:2,bpm:96,wind:.068,cut:930,
  calls:[
   [[0,2,.75],[.75,3,.25],[1,4,.45],[1.5,3,.43]],
   [[0,0,.44],[.5,1,.44],[1,2,.87]],
   [[0,3,.68],[.75,4,.22],[1,5,.85]],
   [[.25,1,.22],[.5,2,.45],[1,3,.52],[1.6,2,.32]]],
  answers:[
   [[0,2,.46],[.5,1,.42],[1,0,.71]],
   [[0,4,.43],[.5,2,.45],[1,3,.87]],
   [[0,5,.47],[.5,4,.26],[.8,3,.17],[1,2,.65]],
   [[0,3,.47],[.5,1,.43],[1,0,.9]]]},
 dusk:{root:57,scale:[0,2,5,7,9],beats:4,bpm:68,wind:.056,cut:570,
  calls:[
   [[0,2,1.4],[1.5,3,.45],[2,4,1.65]],
   [[.5,0,.47],[1,2,1.3],[2.5,1,.46],[3,2,.92]],
   [[0,3,1.9],[2,2,.7],[2.75,1,.23],[3,0,.9]],
   [[0,4,1.3],[1.5,5,.44],[2,3,1.46]]],
  answers:[
   [[0,2,.94],[1,1,.88],[2,0,1.62]],
   [[0,5,1.38],[1.5,4,.47],[2,2,1.35]],
   [[0,3,.68],[.75,2,.24],[1,1,1.7],[3,-1,.6]],
   [[0,2,1.4],[1.5,1,.47],[2,0,1.85]]]},
 night:{root:59,scale:[0,3,5,7,10],beats:4,bpm:48,wind:.039,cut:370,
  calls:[
   [[0,2,1.6],[2,3,1.1]],[[.5,4,1.86]],[[0,3,.96],[1,1,1.76]],[[1,2,1.65]]],
  answers:[
   [[.5,0,1.75]],[[0,2,1.32],[1.5,1,1.08]],[],[[0,0,2.35]]]}
}
const choose=items=>items[Math.floor(Math.random()*items.length)]
const between=(a,b)=>a+Math.random()*(b-a)
function hz(s,n){
 const midi=s.root+s.scale[(n%5+5)%5]+12*Math.floor(n/5)
 return 440*2**((midi-69)/12)
}

// Question and answer phrases, with a tonic cadence every fourth bar.
// The lower string fills the gaps rather than doubling the melody.
function bar(mode,index,memory){
 const s=scenes[mode],odd=index%2,night=mode==='night',day=mode==='sun'
 const cells=odd?s.answers:s.calls
 // Keep calls and answers separate. In the second four bars, recall
 // the opening rhythm one scale step away, then settle on the tonic.
 const cadence=index%4===3,echo=index%8===4
 const pool=cadence?[cells[0],cells[3]]:cells
 const melody=echo?memory.theme:choose(pool.filter(c=>c!==memory[odd]))
 memory[odd]=melody
 if(index%8===0){
  memory.theme=melody
  memory.step=choose([-1,1])
  memory.strength=between(.87,1.08)
 }
 const pressure=memory.strength*(index%8===7?.73:cadence?.89:echo?1.08:1)
 const events=[],add=(at,n,len,voice,amp)=>events.push({at,n,len,voice,amp:amp*pressure})
 const lead=night?(odd?'bow':'plucked'):day?(index%8===5?'bow':'flute'):(index%8===6?'flute':'bow')
 for(const [i,[at,degree,len]] of melody.entries()){
  const last=i===melody.length-1
  const n=degree+(echo&&(!last||i===0)?memory.step:0)
  const turn=!night&&at>.3&&len>.55&&Math.random()<.38
  if(turn)add(at-.14,n+choose([1,-1]),.125,lead,.046)
  const breath=last&&odd?between(.74,.97):between(.93,1)
  add(at,n,len*breath,lead,between(.087,.113)*(night?.7:1))
 }
 if(day){
  add(0,choose([-5,-5,-2]),1.7,'plucked',.089)
  add(choose([.5,1]),choose([-2,0,2]),1.1,'plucked',.051)
  if(!cadence&&Math.random()<.45)add(1.5,choose([0,1,3]),.85,'plucked',.043)
 }else if(!night){
  add(0,odd?-5:choose([-5,-3]),2.4,'plucked',.083)
  add(choose([1,1.5]),choose([-2,0]),1.5,'plucked',.054)
  if(!cadence&&Math.random()<.65)add(3,choose([2,3,5]),1.6,'plucked',.04)
 }else if(!odd)add(0,choose([-5,-2]),2.7,'plucked',.054)
 return events.sort((a,b)=>a.at-b.at)
}

export function createScore(ctx){
 const gain=(to,amount=1)=>{
  const node=ctx.createGain();node.gain.value=amount;node.connect(to);return node
 }
 const filter=(to,type,frequency,q=.65)=>{
  const node=ctx.createBiquadFilter();node.type=type;node.frequency.value=frequency;node.Q.value=q;node.connect(to);return node
 }
 const wave=partials=>ctx.createPeriodicWave(new Float32Array(partials.length),Float32Array.from(partials))
 const waves={
  flute:wave([0,1,.19,.086,.036,.01]),
  bow:wave([0,1,.59,.36,.21,.145,.10,.09,.044,.018]),
  plucked:wave([0,1,.39,.17,.045,.08,.022])
 }
 const master=gain(ctx.destination,0),room=gain(master)
 // Two short, dark, asymmetric reflections. No convolution or audio assets.
 for(const pan of [-.62,.62]){
  const side=ctx.createStereoPanner(),delay=ctx.createDelay()
  side.pan.value=pan;side.connect(master)
  delay.delayTime.value=pan<0?.193:.311
  room.connect(delay);delay.connect(filter(gain(side,.16),'lowpass',2150))
 }
 function lfo(dest,speed,amount,start=ctx.currentTime,end){
  const osc=ctx.createOscillator()
  osc.frequency.value=speed
  osc.connect(gain(dest,amount));osc.start(start)
  if(end)osc.stop(end)
 }
 const buffer=ctx.createBuffer(1,Math.round(ctx.sampleRate*3.7),ctx.sampleRate)
 const data=buffer.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=between(-1,1)
 const noise=ctx.createBufferSource();noise.buffer=buffer;noise.loop=true
 const breeze=gain(master,0),swell=gain(breeze,.74)
 const colour=filter(swell,'lowpass',550)
 noise.connect(filter(colour,'highpass',110))
 lfo(swell.gain,.063,.18);lfo(swell.gain,.109,.077)
 lfo(colour.frequency,.043,117)
 noise.start()

 function note(to,s,{n,len,voice,amp},t){
  const frequency=hz(s,n),bow=voice==='bow',pluck=voice==='plucked'
  const d=len*60/s.bpm,attack=pluck?.009:Math.min(d*.31,bow?.19:.083)
  const end=t+d+(pluck?.48:bow?.17:.091)
  const volume=gain(to,0),env=volume.gain
  env.setValueAtTime(0,t);env.linearRampToValueAtTime(amp,t+attack)
  const osc=ctx.createOscillator()
  osc.setPeriodicWave(waves[voice]);osc.frequency.value=frequency
  if(pluck){
   env.exponentialRampToValueAtTime(.0001,end)
   // String attack: a bright partial that dies before the body rings out.
   const pick=ctx.createOscillator(),spark=gain(volume,.38)
   pick.frequency.value=frequency*3.013
   spark.gain.setValueAtTime(.38,t);spark.gain.exponentialRampToValueAtTime(.001,t+.21)
   pick.connect(spark);pick.start(t);pick.stop(t+.22)
   osc.detune.setValueAtTime(9,t);osc.detune.linearRampToValueAtTime(0,t+.075)
  }else{
   env.linearRampToValueAtTime(amp*between(.67,.87),t+d*.78)
   env.linearRampToValueAtTime(0,end)
   // Gentle scoops into sustained syllables and delayed vibrato.
   osc.detune.setValueAtTime(bow?between(-86,-23):between(-27,-7),t)
   osc.detune.linearRampToValueAtTime(0,t+attack*1.2)
   if(d>.31)lfo(osc.detune,between(4.6,5.5),bow?15:7,t+attack,end)
   if(!bow){
    const breath=filter(gain(volume,.23),'bandpass',frequency*3,1.7)
    noise.connect(breath)
    osc.onended=()=>noise.disconnect(breath)
   }
  }
  osc.connect(volume);osc.start(t);osc.stop(end)
 }

 const tracks=new Map()
 let active=null,lastWind=-1
 function update(mode,river=0,now=ctx.currentTime){
  const scene=scenes[mode]
  if(mode!==active){
   const fade=active?4:1.3
   if(!tracks.has(mode)){
    const bus=gain(room,0),voices={}
    for(const [voice,pan] of Object.entries({flute:.24,plucked:-.31,bow:.07})){
     const side=ctx.createStereoPanner();side.pan.value=pan;side.connect(bus);voices[voice]=side
    }
    tracks.set(mode,{bus,voices,at:now+.045,index:0,memory:{},notes:[],until:Infinity})
   }
   for(const [key,tr] of tracks){
    const param=tr.bus.gain
    if(key!==mode&&tr.until!==Infinity)continue
    // Preserve the current level even if the user reverses a fade midway.
    const level=param.value
    param.cancelScheduledValues(now);param.setValueAtTime(level,now)
    param.linearRampToValueAtTime(key===mode?1:0,now+fade)
    tr.until=key===mode?Infinity:now+fade
   }
   colour.frequency.setTargetAtTime(scene.cut,now,1.1)
   active=mode;lastWind=-1
  }
  if(Math.abs(river-lastWind)>.025){
   breeze.gain.setTargetAtTime(scene.wind*(1+river*.78),now,1.12)
   lastWind=river
  }
  for(const [key,tr] of tracks){
   if(now>=tr.until){tr.bus.disconnect();tracks.delete(key);continue}
   const s=scenes[key],beat=60/s.bpm,horizon=Math.min(now+.55,tr.until)
   while(tr.at<horizon){
    const events=bar(key,tr.index++,tr.memory)
    for(const e of events)tr.notes.push({...e,time:tr.at+e.at*beat})
    tr.at+=s.beats*beat
   }
   while(tr.notes.length&&tr.notes[0].time<horizon){
    const e=tr.notes.shift()
    if(e.time>now-.08)note(tr.voices[e.voice],s,e,Math.max(now+.005,e.time))
   }
  }
 }
 return {update,get mode(){return active},volume:v=>master.gain.setTargetAtTime(v,ctx.currentTime,.024)}
}
