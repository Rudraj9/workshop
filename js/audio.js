// ─── AUDIO ENGINE ───
const AC = window.AudioContext || window.webkitAudioContext;
let ac = null;
function getAC(){ if(!ac) ac = new AC(); return ac; }
function beep(freq=440,type='sine',dur=0.08,vol=0.1){
  try{
    const c=getAC(),o=c.createOscillator(),g=c.createGain();
    o.connect(g);g.connect(c.destination);
    o.type=type;o.frequency.value=freq;
    g.gain.setValueAtTime(vol,c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001,c.currentTime+dur);
    o.start();o.stop(c.currentTime+dur);
  }catch(e){}
}
function bootSound(){
  try{
    const c=getAC();
    [180,260,380,520,740,1000].forEach((f,i)=>{
      const o=c.createOscillator(),g=c.createGain();
      o.connect(g);g.connect(c.destination);
      o.type='sine';o.frequency.value=f;
      const t=c.currentTime+i*0.1;
      g.gain.setValueAtTime(0.07,t);
      g.gain.exponentialRampToValueAtTime(0.001,t+0.18);
      o.start(t);o.stop(t+0.18);
    });
  }catch(e){}
}
function wandSound(){
  try{
    const c=getAC();
    [392,523,659,784,1047].forEach((f,i)=>{
      const o=c.createOscillator(),g=c.createGain();
      o.connect(g);g.connect(c.destination);
      o.type='sine';
      o.frequency.setValueAtTime(f,c.currentTime+i*0.07);
      o.frequency.exponentialRampToValueAtTime(f*1.4,c.currentTime+i*0.07+0.18);
      g.gain.setValueAtTime(0.06,c.currentTime+i*0.07);
      g.gain.exponentialRampToValueAtTime(0.001,c.currentTime+i*0.07+0.28);
      o.start(c.currentTime+i*0.07);o.stop(c.currentTime+i*0.07+0.3);
    });
  }catch(e){}
}
