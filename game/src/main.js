// Crash Harbor — main: state, input, shot presets, game loop (own code)
(function(){
'use strict';
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const seed = parseInt(params.get('seed')||'20261129',10);
const rng = CH_RNG(seed);
const S = {
  screen:'title', slot:0, venue:2, challenge:4, scrap:16, stars:7, score:0,
  combo:1, comboTimer:0, wrecked:0, airtime:0, wind:3, clock:'09:12', fuel:82,
  budgetLeft:16, progress:0, running:false, tideSight:false, selPart:'crate',
  speaker:'bram', dialog:'HA! That tower never stood a chance. Again, crew!',
  eventName:'Storm Surge', grade:'A', starsEarned:3, owned:{}, naraLine:'Grade noted. The harbor remembers every score.',
  paused:false, muted:false, log:[]
};
let world = CH_World();
let simTime = 0, lastBreaks = 0;
function resetWorld(){ world = CH_World(); world.winds = S.wind; lastBreaks = 0; }
function addScore(n){ S.score += n; S.progress = Math.min(1, S.score / CH_CHALLENGES[S.challenge].par); }
function placePart(id,x,y){
  const p = CH_PARTS.find(q=>q.id===id); if(!p) return false;
  if(S.scrap < p.cost) return false;
  S.scrap -= p.cost; S.budgetLeft = S.scrap;
  if(id==='crate') world.addBox(x,y,44,44);
  else if(id==='beam') world.addBeam(x-40,y,x+40,y);
  else if(id==='plank') world.addBeam(x-55,y,x+55,y);
  else if(id==='wheel'){ world.addCircle(x,y,18,'wheel'); }
  else if(id==='ball') world.addCircle(x,y,14,'ball');
  else if(id==='rocket'){ const pt=world.addPoint(x,y); world.rockets.push({p:pt,ang:-0.4,on:true}); }
  else if(id==='tnt') world.addTNT(x,y);
  else if(id==='balloon'){ const pt=world.addPoint(x,y); world.balloons.push({p:pt}); }
  else if(id==='spring') world.addSpring(x-35,y,x+35,y);
  else if(id==='rope') world.addRope(x-40,y,x+40,y);
  else if(id==='pin'){ world.addPoint(x,y,true); }
  else if(id==='ram'){ world.addBox(x,y,60,26); world.addCircle(x+40,y,12,'ball'); }
  else if(id==='wing'){ const a=world.addPoint(x-30,y), b=world.addPoint(x+30,y-14); world.addCon(a,b,{kind:'beam'}); }
  else if(id==='anchor'){ const pt=world.addPoint(x,y,true); world.addCon(pt, world.addPoint(x,y+40),{kind:'rope'}); }
  CH_Audio.click(); return true;
}
function buildTower(x,baseY,rows){
  for(let r=0;r<rows;r++) for(let i=0;i<3;i++) world.addBox(x+i*48, baseY-r*46, 44,44);
}
function buildShip(x,y){
  for(let i=0;i<4;i++) world.addBox(x+i*48, y, 44,44);
  world.addBeam(x+90,y-40,x+90,y-160); world.addBeam(x+90,y-160,x+150,y-120);
  world.addBox(x+150,y-60,40,40);
}
function stepSim(n){ for(let i=0;i<n;i++){ world.step(); simTime++;
  if(world.broken>lastBreaks){ lastBreaks=world.broken;
    if(S.comboTimer>0){ S.combo++; } else S.combo=1;
    S.comboTimer=120; addScore(40*S.combo); CH_Audio.crash();
    S.wrecked=Math.min(1, world.broken/24); }
  if(S.comboTimer>0) S.comboTimer--;
  if(world.circles.some(c=>c.y<400)) S.airtime+=1/60; }
}
function render(){
  ctx.clearRect(0,0,1280,720);
  if(S.screen==='title'){ CH_drawTitle(ctx,S); return; }
  if(S.screen==='shop'){ CH_drawShop(ctx,S); return; }
  if(S.screen==='results'){ CH_drawResults(ctx,S); return; }
  if(S.screen==='log'){ CH_drawLog(ctx,S); return; }
  if(S.screen==='help'){ CH_drawHelp(ctx,S); return; }
  CH_drawBackground(ctx, CH_VENUES[S.venue], rng, simTime);
  CH_drawWorld(ctx, world, S.tideSight);
  CH_drawHUD(ctx, S);
  if(S.paused){ CH_panel(ctx,440,300,400,90,'rgba(20,30,60,0.95)');
    ctx.fillStyle='#fff'; ctx.font='bold 28px sans-serif'; ctx.textAlign='center';
    ctx.fillText('PAUSED',640,340); ctx.font='16px sans-serif';
    ctx.fillText('Press P or click to resume',640,368); ctx.textAlign='left'; }
}
// ---- shot presets (deterministic mid-action frames) ----
let ctxGhostBeam = null;
function shotScene(name){
  resetWorld(); S.screen='yard'; S.running=true; S.tideSight=false; ctxGhostBeam=null;
  if(name==='cover'){
    S.venue=2; S.challenge=4; S.score=1240; S.progress=0.82; S.wrecked=0.78; S.combo=4; S.airtime=3.4;
    S.speaker='bram'; S.dialog='HA! That tower never stood a chance. Again, crew!';
    S.eventName='Storm Surge'; S.wind=6; S.scrap=15;
    buildShip(520,560); buildTower(820,560,4);
    placePart('rocket',420,520); placePart('tnt',560,540); placePart('balloon',700,420);
    placePart('wheel',380,620); placePart('ball',880,420); placePart('crate',760,520);
    placePart('ball',980,380); placePart('rocket',640,470);
    world.tnts.forEach(t=>{t.lit=true; t.timer=10;});
    stepSim(14);
  } else if(name==='collapse'){
    S.venue=1; S.challenge=1; S.score=860; S.progress=0.62; S.wrecked=0.55; S.combo=3; S.airtime=1.8;
    S.speaker='tug'; S.dialog='Wind is picking up. Mind your balloons, kids.';
    S.eventName='River Gusts'; S.wind=4; S.tideSight=true; S.scrap=7;
    const beams=[];
    for(let i=0;i<6;i++){ const bx=420+i*70; beams.push(world.addBeam(bx,480,bx+70,480)); }
    beams[0].a.pinned=true; beams[5].b.pinned=true;
    buildTower(980,600,3); placePart('ball',520,430); placePart('rope',640,460);
    placePart('spring',760,500); placePart('crate',640,440); placePart('ball',760,420);
    stepSim(18);
  } else if(name==='build'){
    S.venue=3; S.challenge=3; S.score=320; S.progress=0.28; S.wrecked=0.1; S.combo=1; S.airtime=0;
    S.speaker='lila'; S.dialog='I tied the rope like you showed me. I think. Maybe.';
    S.eventName='Festival Night'; S.wind=1; S.scrap=12; S.running=false;
    buildTower(880,600,3);
    placePart('beam',480,480); placePart('crate',560,520); placePart('wheel',640,540);
    placePart('balloon',760,380); placePart('rope',520,440);
    stepSim(8);
    ctxGhostBeam = {x1:420,y1:460,x2:520,y2:440};
  } else if(name==='results'){
    S.venue=2; S.challenge=4; S.score=1480; S.progress=1; S.wrecked=0.92; S.combo=5; S.airtime=4.2;
    S.grade='A'; S.starsEarned=3; S.stars=10; S.scrap=14;
    S.naraLine='Solid work. The paperwork, however, is immaculate.';
    S.screen='results'; return;
  }
}
const _render = render;
render = function(){ _render();
  if(S.screen==='yard' && ctxGhostBeam){ ctx.save(); ctx.strokeStyle='rgba(255,210,63,0.9)'; ctx.lineWidth=5;
    ctx.setLineDash([10,6]); ctx.beginPath(); ctx.moveTo(ctxGhostBeam.x1,ctxGhostBeam.y1); ctx.lineTo(ctxGhostBeam.x2,ctxGhostBeam.y2); ctx.stroke();
    ctx.setLineDash([]); ctx.fillStyle='#111'; ctx.font='bold 14px sans-serif';
    ctx.fillText('GHOST PREVIEW — Beam (1 scrap)', ctxGhostBeam.x1-10, ctxGhostBeam.y1-14); ctx.restore(); }
};

// ---- input ----
function canvasPos(e){ const r=canvas.getBoundingClientRect();
  return {x:(e.clientX-r.left)*1280/r.width, y:(e.clientY-r.top)*720/r.height}; }
canvas.addEventListener('click', function(e){
  CH_Audio.unlock();
  const p=canvasPos(e);
  if(S.screen==='title'){ S.slot = p.x>760?2 : p.x>500?1:0; S.screen='yard'; resetWorld(); buildTower(880,600,3); CH_Audio.fanfare(); render(); return; }
  if(S.screen==='help'||S.screen==='log'){ S.screen='yard'; render(); return; }
  if(S.screen==='shop'){
    const idx=Math.floor((p.y-170)/62);
    if(idx>=0 && idx<CH_UPGRADES.length){ const u=CH_UPGRADES[idx];
      if(!S.owned[u.id] && S.stars>=u.price){ S.stars-=u.price; S.owned[u.id]=true; CH_Audio.fanfare(); } }
    else if(p.y>560){ S.screen='yard'; S.challenge=(S.challenge+1)%8; S.venue=(S.venue+1)%5; resetWorld(); }
    render(); return; }
  if(S.screen==='results'){
    if(p.y>520){ S.screen='shop'; } render(); return; }
  if(S.paused){ S.paused=false; render(); return; }
  if(p.y>660 && p.y<704){ let tx=56;
    for(let i=0;i<CH_PARTS.length;i++){ if(p.x>=tx && p.x<tx+52){ S.selPart=CH_PARTS[i].id; CH_Audio.click(); render(); return; } tx+=56; }
    return; }
  if(p.y>648){
    if(p.x>860){ S.running=!S.running; if(S.running) CH_Audio.pop(); render(); return; } }
  const tnt=world.tnts.find(t=>Math.abs(t.x-p.x)<20 && Math.abs(t.y-p.y)<20);
  if(tnt){ tnt.lit=true; CH_Audio.pop(); render(); return; }
  placePart(S.selPart, p.x, Math.min(p.y,640));
  render();
});
document.addEventListener('keydown', function(e){
  if(e.key===' '){ S.running=!S.running; e.preventDefault(); }
  else if(e.key==='p'||e.key==='P'){ S.paused=!S.paused; }
  else if(e.key==='m'||e.key==='M'){ S.muted=CH_Audio.toggleMute(); }
  else if(e.key==='h'||e.key==='H'){ S.screen = S.screen==='help'?'yard':'help'; }
  else if(e.key==='t'||e.key==='T'){ S.tideSight=!S.tideSight; }
  else if(e.key==='r'||e.key==='R'){ resetWorld(); }
  else if(e.key==='s'||e.key==='S'){ S.screen='shop'; }
  else if(e.key==='l'||e.key==='L'){ S.screen='log'; }
  else if(e.key==='Escape'){ S.screen='yard'; }
  render();
});
// ---- boot ----
const shot = params.get('shot');
if(shot){ shotScene(shot); }
else { resetWorld(); buildTower(880,600,3); }
render();
if(shot){ render(); }
window.__crashharborReady = true;
function loop(){ if(S.running && !S.paused && S.screen==='yard'){ stepSim(1);
    S.clock = '09:'+String(12+Math.floor(simTime/360)%48).padStart(2,'0'); }
  render(); requestAnimationFrame(loop); }
if(!shot) requestAnimationFrame(loop);
window.__crashharbor = { state:S, world:world, placePart:placePart, stepSim:stepSim,
  shotScene:shotScene, setScreen:function(s){ S.screen=s; render(); },
  winChallenge:function(){ S.score=CH_CHALLENGES[S.challenge].par+200; S.progress=1; S.wrecked=1; S.screen='results'; render(); },
  loseChallenge:function(){ S.score=120; S.progress=0.1; S.screen='yard'; render(); } };
Object.defineProperty(window.__crashharbor, 'world', { get:function(){ return world; } });
})();
