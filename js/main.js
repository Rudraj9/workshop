// ─── BOOT SEQUENCE ───
const bootMsgs = ['LOADING NEURAL CORE...','INITIALIZING HUD OVERLAY...','SCANNING ENVIRONMENT...','DECRYPTING CLASSIFIED DATA...','ESTABLISHING SECURE CHANNEL...','RUDRA SYSTEMS ONLINE.'];
let bootPct = 0, booted = false;
const bootBar = document.getElementById('boot-bar'), bootTxt = document.getElementById('boot-text'), overlay = document.getElementById('boot-overlay');
function runBoot(){
  bootSound();
  let i = 0;
  const iv = setInterval(()=>{
    bootPct = Math.min(bootPct + Math.random()*16 + 6, 100);
    bootBar.style.width = bootPct + '%';
    if(i < bootMsgs.length) bootTxt.textContent = bootMsgs[i++];
    beep(200 + bootPct*5, 'square', 0.04, 0.04);
    if(bootPct >= 100){
      clearInterval(iv);
      bootTxt.textContent = 'SYSTEM READY. WELCOME.';
      beep(880, 'sine', 0.4, 0.12);
      setTimeout(()=>{ overlay.classList.add('fade-out'); setTimeout(()=>overlay.style.display='none', 1100); }, 700);
    }
  }, 140);
}
function startBoot(){ if(booted) return; booted = true; runBoot(); }
setTimeout(startBoot, 700);
document.addEventListener('click', startBoot, {once: true});

// ─── HOVER BEEPS ───
document.querySelectorAll('.portfolio-btn,.panel,.tile').forEach(el=>{
  el.addEventListener('mouseenter', ()=>beep(600,'sine',0.06,0.07));
});

// ─── 3D INTERACTIVE TILT ───
function initPanelTilt(){
  document.querySelectorAll('.panel,.skill-panel,.tile').forEach(el=>{
    el.addEventListener('mousemove', e=>{
      clearTimeout(el._tiltTimer);
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      const isHP = currentTheme === 'hogwarts';
      const str = isHP ? 20 : 13, tz = isHP ? 26 : 16;
      el.style.transform = `perspective(600px) rotateX(${-y*str}deg) rotateY(${x*str}deg) translateZ(${tz}px)`;
      const px = Math.round(x*100+50), py = Math.round(y*100+50);
      const lc = isHP ? `rgba(212,168,67,0.07)` : `rgba(0,212,255,0.06)`;
      el.style.backgroundImage = `radial-gradient(circle at ${px}% ${py}%, ${lc} 0%, transparent 55%)`;
    });
    el.addEventListener('mouseleave', ()=>{
      el.style.backgroundImage = '';
      el.style.transition = 'transform 0.6s cubic-bezier(0.23,1,0.32,1),border-color 0.3s,box-shadow 0.3s';
      el.style.transform = '';
      el._tiltTimer = setTimeout(()=>el.style.transition='', 620);
    });
  });
}
initPanelTilt();

// ─── WAND CURSOR ───
const wandEl = document.getElementById('wand-cursor');
let wandAngle = 0, wandTargetAngle = 0, prevMX = 0, prevMY = 0;
function lerpAngle(a, b, t){ const d = ((b-a)%360+540)%360-180; return a+d*t; }
(function animWand(){
  if(currentTheme === 'hogwarts'){
    wandAngle = lerpAngle(wandAngle, wandTargetAngle, 0.13);
    wandEl.style.transform = `rotate(${wandAngle}deg)`;
  }
  requestAnimationFrame(animWand);
})();

// ─── CURSOR TRAIL ───
let lastTrail = 0;
document.addEventListener('mousemove', e=>{
  const isHP = currentTheme === 'hogwarts';
  if(isHP){
    wandEl.style.left = (e.clientX - 4) + 'px';
    wandEl.style.top = (e.clientY - 8) + 'px';
    const dx = e.clientX - prevMX, dy = e.clientY - prevMY;
    if(dx*dx + dy*dy > 9) wandTargetAngle = Math.atan2(dy, dx) * 180 / Math.PI;
    prevMX = e.clientX; prevMY = e.clientY;
  }
  const now = Date.now();
  if(now - lastTrail < (isHP ? 38 : 28)) return; lastTrail = now;
  if(isHP){
    const sz = Math.random()*7 + 4;
    const ang = Math.random()*360;
    const cols = ['rgba(212,168,67,0.92)','rgba(210,180,255,0.82)','rgba(255,225,130,0.9)','rgba(185,140,255,0.82)'];
    const col = cols[Math.floor(Math.random()*cols.length)];
    const t = document.createElement('div');
    t.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;width:${sz}px;height:${sz}px;pointer-events:none;z-index:9998;transform:translate(-50%,-50%) rotate(${ang}deg);transition:opacity 0.7s,transform 0.7s;`;
    t.innerHTML = `<svg viewBox="0 0 12 12" style="width:100%;height:100%;overflow:visible"><path d="M6 0L6.9 4.8L12 6L6.9 7.2L6 12L5.1 7.2L0 6L5.1 4.8Z" fill="${col}" filter="url(#sg)"/></svg>`;
    document.body.appendChild(t);
    setTimeout(()=>{ t.style.opacity='0'; t.style.transform=`translate(-50%,-50%) rotate(${ang+120}deg) scale(0.15)`; }, 55);
    setTimeout(()=>t.remove(), 780);
  } else {
    const t = document.createElement('div');
    t.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;width:3px;height:3px;border-radius:50%;background:rgba(0,212,255,0.5);pointer-events:none;z-index:9998;transform:translate(-50%,-50%);transition:opacity 0.4s;box-shadow:0 0 5px rgba(0,212,255,0.4);`;
    document.body.appendChild(t);
    setTimeout(()=>t.style.opacity='0', 80); setTimeout(()=>t.remove(), 500);
  }
});

// ─── TYPEWRITER ───
const twLines = [
  '> INITIALIZING NEXT-GEN BUILD PROTOCOL...',
  '> RUDRA.EXE RUNNING AT 110% CAPACITY.',
  '> COMPILING GENIUS... PLEASE HOLD.',
  '> WARNING: OUTPUT MAY CHANGE THE GAME.',
  '> THE KITCHEN IS HOT. DO NOT PEEK.',
  '> ANOMALY DETECTED: TOO MUCH TALENT.',
  '> CLASSIFIED MODULE Ω AT 89%... ALMOST.',
];
const hpTwLines = [
  '~ Summoning ancient enchantments...',
  '~ The Wizard stirs in the Restricted Section.',
  '~ Accio: next-gen spellwork...',
  '~ Lumos — illuminating the path forward.',
  '~ The Elder Wand has chosen its wielder.',
  '~ The cauldron is hot. Do not peer inside.',
  '~ Mischief managed... almost.',
];
let twIdx = 0;
const tw = document.getElementById('typewriter');
function cycleTw(){
  const isHP = currentTheme === 'hogwarts';
  const lines = isHP ? hpTwLines : twLines;
  tw.style.animation = 'none'; tw.textContent = lines[twIdx++ % lines.length]; tw.style.width = '0';
  void tw.offsetWidth;
  tw.style.animation = 'typing 3.5s steps(60) forwards,blinkCursor 0.8s step-end infinite';
  setTimeout(cycleTw, 5500);
}
setTimeout(cycleTw, 6500);

// ─── COUNTDOWN (change target date here!) ───
const currentDate = new Date("03-09-2026 00:00:00"); // Set your target date here (MM-DD-YYYY HH:MM:SS)
const TARGET = new Date(currentDate.setDate(currentDate.getDate() + 90)); // 90 days from now
function tick(){
  let diff = Math.max(0, TARGET - new Date());
  const days = Math.floor(diff/86400000); diff %= 86400000;
  const hrs = Math.floor(diff/3600000); diff %= 3600000;
  const mins = Math.floor(diff/60000); diff %= 60000;
  const secs = Math.floor(diff/1000);
  document.getElementById('cd-days').textContent = String(days).padStart(2,'0');
  document.getElementById('cd-hrs').textContent = String(hrs).padStart(2,'0');
  document.getElementById('cd-min').textContent = String(mins).padStart(2,'0');
  document.getElementById('cd-sec').textContent = String(secs).padStart(2,'0');
}
tick(); const cdInterval = setInterval(tick, 1000);
