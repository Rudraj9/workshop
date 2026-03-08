// ─── THEME STATE (shared global) ───
let currentTheme = 'jarvis';

// ─── CANVAS SETUP ───
const canvas = document.getElementById('neural-canvas');
const ctx = canvas.getContext('2d');
let nodes = [], hpStars = [], hpWisps = [];
function resize(){ canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resize();
window.addEventListener('resize', ()=>{
  resize();
  if(currentTheme === 'hogwarts'){ initMagicalParticles(); } else { initNodes(); }
});

// ─── JARVIS: Neural Network ───
function initNodes(){
  nodes = [];
  const n = Math.floor((canvas.width * canvas.height) / 16000);
  for(let i = 0; i < n; i++) nodes.push({x:Math.random()*canvas.width, y:Math.random()*canvas.height, vx:(Math.random()-0.5)*0.35, vy:(Math.random()-0.5)*0.35, r:Math.random()*1.5+0.5});
}
initNodes();

function drawJarvis(){
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  nodes.forEach(n=>{ n.x+=n.vx; n.y+=n.vy; if(n.x<0||n.x>canvas.width)n.vx*=-1; if(n.y<0||n.y>canvas.height)n.vy*=-1; });
  for(let i = 0; i < nodes.length; i++){
    for(let j = i+1; j < nodes.length; j++){
      const dx=nodes[i].x-nodes[j].x, dy=nodes[i].y-nodes[j].y, d=Math.sqrt(dx*dx+dy*dy);
      if(d<130){ ctx.beginPath(); ctx.strokeStyle=`rgba(0,212,255,${(1-d/130)*0.22})`; ctx.lineWidth=0.5; ctx.moveTo(nodes[i].x,nodes[i].y); ctx.lineTo(nodes[j].x,nodes[j].y); ctx.stroke(); }
    }
    ctx.beginPath(); ctx.arc(nodes[i].x,nodes[i].y,nodes[i].r,0,Math.PI*2); ctx.fillStyle='rgba(0,212,255,0.45)'; ctx.fill();
  }
}

// ─── HOGWARTS: Magical Particles ───
function initMagicalParticles(){
  hpStars = []; hpWisps = [];
  const ns = Math.floor((canvas.width * canvas.height) / 7000);
  const starColors = ['212,168,67','220,190,120','200,170,255','255,230,180','180,140,255'];
  for(let i = 0; i < ns; i++){
    hpStars.push({
      x:Math.random()*canvas.width, y:Math.random()*canvas.height,
      r:Math.random()*1.3+0.2,
      phase:Math.random()*Math.PI*2,
      speed:Math.random()*0.018+0.004,
      color:starColors[Math.floor(Math.random()*starColors.length)],
    });
  }
  const nw = Math.floor((canvas.width * canvas.height) / 18000);
  for(let i = 0; i < nw; i++){
    hpWisps.push({
      x:Math.random()*canvas.width,
      y:Math.random()*canvas.height,
      r:Math.random()*2.8+1.2,
      vy:Math.random()*0.28+0.07,
      phase:Math.random()*Math.PI*2,
      life:Math.random(),
      maxLife:Math.random()*0.6+0.4,
      gold:Math.random()>0.35,
    });
  }
}

function drawHogwarts(){
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  hpStars.forEach(s=>{
    s.phase += s.speed;
    const a = (Math.sin(s.phase)*0.5+0.5)*0.5+0.05;
    ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
    ctx.fillStyle = `rgba(${s.color},${a})`; ctx.fill();
  });
  hpWisps.forEach(w=>{
    w.y -= w.vy;
    w.x += Math.sin(w.phase)*0.45;
    w.phase += 0.016;
    w.life = (w.life+0.0025)%1;
    if(w.y < -25){ w.y = canvas.height+25; w.x = Math.random()*canvas.width; }
    const a = Math.sin(w.life*Math.PI)*0.6;
    if(a <= 0.01) return;
    const c = w.gold ? `rgba(212,168,67,${a})` : `rgba(180,130,255,${a*0.7})`;
    const g = ctx.createRadialGradient(w.x,w.y,0,w.x,w.y,w.r*5);
    g.addColorStop(0, c);
    g.addColorStop(0.45, w.gold ? `rgba(200,150,50,${a*0.2})` : `rgba(150,100,220,${a*0.15})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.beginPath(); ctx.arc(w.x,w.y,w.r*5,0,Math.PI*2); ctx.fillStyle=g; ctx.fill();
    if(w.r > 2.2 && a > 0.2){
      ctx.strokeStyle = w.gold ? `rgba(212,168,67,${a*0.55})` : `rgba(180,130,255,${a*0.45})`;
      ctx.lineWidth = 0.6;
      const arm = w.r*6.5;
      ctx.beginPath(); ctx.moveTo(w.x-arm,w.y); ctx.lineTo(w.x+arm,w.y); ctx.moveTo(w.x,w.y-arm); ctx.lineTo(w.x,w.y+arm); ctx.stroke();
      const darm = arm*0.55;
      ctx.beginPath(); ctx.moveTo(w.x-darm,w.y-darm); ctx.lineTo(w.x+darm,w.y+darm); ctx.moveTo(w.x+darm,w.y-darm); ctx.lineTo(w.x-darm,w.y+darm); ctx.stroke();
    }
  });
}

function draw(){
  if(currentTheme === 'hogwarts'){ drawHogwarts(); } else { drawJarvis(); }
  requestAnimationFrame(draw);
}
draw();
