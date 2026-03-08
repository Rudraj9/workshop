// ─── TERMINAL ───
const termBody = document.getElementById('term-body');
const termInput = document.getElementById('term-input');

const commands = {
  help: ()=>[
    {t:'system', m:'══ AVAILABLE COMMANDS ══════════════'},
    {t:'response', m:'status    → system diagnostics'},
    {t:'response', m:'reveal    → classified project info'},
    {t:'response', m:'access    → open portfolio'},
    {t:'response', m:'whoami    → subject profile'},
    {t:'response', m:'skills    → tech stack readout'},
    {t:'response', m:'eta       → launch countdown'},
    {t:'response', m:'clear     → wipe terminal'},
    {t:'warn', m:'konami    → [CLASSIFIED]'},
  ],
  status: ()=>[
    {t:'system', m:'── SYSTEM STATUS REPORT ──────────'},
    {t:'response', m:'[✓] Neural Core         ONLINE'},
    {t:'response', m:'[✓] Build Engine        RUNNING'},
    {t:'response', m:'[✓] Creativity Module   OVERCLOCKED'},
    {t:'warn', m:'[!] Sleep Module        DISABLED'},
    {t:'warn', m:'[!] Distraction Filter  MAXED OUT'},
    {t:'response', m:'[✓] Classified Project  IN PROGRESS'},
    {t:'system', m:'Overall: NOMINAL. Rudra is cooking.'},
  ],
  reveal: ()=>[
    {t:'warn', m:'ACCESSING CLASSIFIED SECTOR...'},
    {t:'warn', m:'DECRYPTION IN PROGRESS...'},
    {t:'system', m:'...'},
    {t:'error', m:'ACCESS DENIED.'},
    {t:'', m:'Project details locked at Level-5.'},
    {t:'', m:"You'll know when it drops. Trust the process."},
  ],
  access: ()=>{
    setTimeout(()=>window.open('https://rudrajena.in','_blank'), 500);
    return [{t:'response', m:'CLEARANCE GRANTED.'}, {t:'response', m:'OPENING RUDRAJENA.IN...'}, {t:'system', m:'Redirecting to portfolio...'}];
  },
  whoami: ()=>[
    {t:'system', m:'── SUBJECT PROFILE ───────────────'},
    {t:'response', m:'NAME      : Rudra Narayan Jena'},
    {t:'response', m:'CLASS     : Builder / Architect / Innovator'},
    {t:'response', m:'MODE      : HARD MODE (self-imposed)'},
    {t:'response', m:'THREAT LVL: MAXIMUM (to mediocrity)'},
    {t:'warn', m:'PORTFOLIO : rudrajena.in'},
    {t:'system', m:'Currently: Deep in the lab.'},
  ],
  skills: ()=>[
    {t:'system', m:'── TECH STACK READOUT ────────────'},
    {t:'response', m:'[★★★★★] Problem Solving'},
    {t:'response', m:'[★★★★★] Building Cool Things'},
    {t:'response', m:'[★★★★☆] Full-Stack Dev'},
    {t:'response', m:'[★★★★☆] AI / ML Integration'},
    {t:'warn', m:'[LOADING] Secret Weapon... 89%'},
    {t:'system', m:'Full stack at: rudrajena.in'},
  ],
  eta: ()=>{
    const d = document.getElementById('cd-days').textContent;
    const h = document.getElementById('cd-hrs').textContent;
    const m = document.getElementById('cd-min').textContent;
    const s = document.getElementById('cd-sec').textContent;
    return [{t:'system', m:'── LAUNCH ETA ────────────────────'}, {t:'response', m:`${d}d ${h}h ${m}m ${s}s remaining`}, {t:'warn', m:"(or when it's perfect. Whichever is last.)"}];
  },
  clear: ()=>{ termBody.innerHTML='<div class="term-line system">Terminal cleared. Ready.</div>'; return []; },
  konami: ()=>{
    setTimeout(()=>document.getElementById('egg-modal').classList.add('show'), 600);
    return [{t:'easter', m:'...'}, {t:'easter', m:'UNAUTHORIZED SEQUENCE DETECTED.'}, {t:'easter', m:'BREACHING SECTOR OMEGA...'}, {t:'easter', m:'CLASSIFIED FILE DECRYPTED ✓'}];
  },
};

function addLine(text, type=''){
  const d = document.createElement('div');
  d.className = 'term-line' + (type ? ' '+type : '');
  d.innerHTML = text;
  termBody.appendChild(d);
  termBody.scrollTop = termBody.scrollHeight;
  // HP Diary: old lines vanish like Tom Riddle's diary
  if(currentTheme === 'hogwarts'){
    const delay = 9000 + Math.random()*7000;
    setTimeout(()=>{ if(d.parentNode){ d.classList.add('vanishing'); } }, delay);
  }
}

termInput.addEventListener('keydown', e=>{
  if(e.key !== 'Enter') return;
  const cmd = termInput.value.trim().toLowerCase();
  termInput.value = '';
  if(!cmd) return;
  beep(440, 'square', 0.05, 0.09);
  addLine(`rudra@ai-core:~$ ${cmd}`);
  if(commands[cmd]){
    const lines = commands[cmd]();
    lines.forEach((l,i)=>setTimeout(()=>{ addLine(l.m, l.t||''); beep(300+i*45,'sine',0.04,0.04); }, i*75));
  } else {
    addLine(`Command not found: <span style="color:var(--red)">${cmd}</span>. Type <span style="color:var(--cyan)">help</span>.`, 'warn');
    beep(200, 'sawtooth', 0.1, 0.08);
  }
});
document.getElementById('terminal-box').addEventListener('click', ()=>termInput.focus());
