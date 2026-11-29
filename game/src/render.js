// Crash Harbor — renderer (own vector art, canvas shapes + gradients, bright skies)
function CH_drawBackground(ctx, venue, rng, t){
  const g = ctx.createLinearGradient(0,0,0,720);
  g.addColorStop(0, venue.sky[0]); g.addColorStop(0.55, venue.sky[1]); g.addColorStop(1,'#fff2cf');
  ctx.fillStyle=g; ctx.fillRect(0,0,1280,720);
  ctx.fillStyle = venue.day===5 ? '#fff8d0' : '#fff3b0';
  ctx.beginPath(); ctx.arc(1120,80,42,0,7); ctx.fill();
  ctx.fillStyle='rgba(255,255,255,0.85)';
  for(let i=0;i<5;i++){ const cx=((i*260 + t*0.15)%1400)-60, cy=60+i*38;
    ctx.beginPath(); ctx.ellipse(cx,cy,70,20,0,0,7); ctx.ellipse(cx+40,cy+8,50,16,0,0,7); ctx.fill(); }
  ctx.fillStyle=venue.hill; ctx.beginPath(); ctx.moveTo(0,420);
  for(let x=0;x<=1280;x+=160) ctx.lineTo(x, 400+Math.sin(x*0.01+venue.day)*22);
  ctx.lineTo(1280,720); ctx.lineTo(0,720); ctx.fill();
  ctx.fillStyle='rgba(40,50,80,0.55)';
  for(let i=0;i<14;i++){ const bx=i*95+10, bh=60+((i*37)%90);
    ctx.fillRect(bx, 430-bh, 62, bh);
    ctx.fillStyle='rgba(255,220,120,0.8)';
    for(let wy=0;wy<3;wy++) for(let wx=0;wx<2;wx++) ctx.fillRect(bx+10+wx*26, 440-bh+14+wy*24, 12, 14);
    ctx.fillStyle='rgba(40,50,80,0.55)'; }
  ctx.strokeStyle='#8a4a1f'; ctx.lineWidth=10;
  ctx.beginPath(); ctx.moveTo(90,470); ctx.lineTo(90,180); ctx.lineTo(330,180); ctx.lineTo(330,470); ctx.stroke();
  ctx.strokeStyle='#c96a2e'; ctx.lineWidth=4;
  ctx.beginPath(); ctx.moveTo(90,180); ctx.lineTo(330,470); ctx.moveTo(330,180); ctx.lineTo(90,470); ctx.stroke();
  ctx.fillStyle='#d94f2e'; ctx.fillRect(300,180,60,26);
  ctx.strokeStyle='#444'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(320,206); ctx.lineTo(320,300); ctx.stroke();
  ctx.fillStyle='#ffb300'; ctx.fillRect(300,300,40,30);
  ctx.strokeStyle='#333'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(360,120); ctx.quadraticCurveTo(640,190,920,120); ctx.stroke();
  const cols=['#e33','#3a3','#37e','#fc0','#f6c'];
  for(let i=0;i<14;i++){ const bx=380+i*38, by=120+Math.sin(i/13*Math.PI)*52;
    ctx.fillStyle=cols[i%5]; ctx.beginPath(); ctx.moveTo(bx,by); ctx.lineTo(bx+16,by); ctx.lineTo(bx+8,by+20); ctx.fill(); }
  ctx.fillStyle=venue.sea; ctx.fillRect(0,560,1280,160);
  ctx.strokeStyle='rgba(255,255,255,0.6)'; ctx.lineWidth=3;
  for(let i=0;i<8;i++){ const wy=585+i*18; ctx.beginPath();
    for(let x=0;x<=1280;x+=40) ctx.lineTo(x, wy+Math.sin(x*0.02+t*0.05+i)*5); ctx.stroke(); }
  ctx.fillStyle='#7a4a26'; ctx.fillRect(0,520,1280,14);
  for(let x=20;x<1280;x+=90) ctx.fillRect(x,534,14,30);
  ctx.fillStyle='#c22e2e'; ctx.beginPath(); ctx.moveTo(1020,600); ctx.lineTo(1180,600); ctx.lineTo(1150,640); ctx.lineTo(1050,640); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#fff'; ctx.fillRect(1060,566,70,34); ctx.fillStyle='#1f6fb2'; ctx.fillRect(1075,540,26,26);
  ctx.fillStyle='#333'; ctx.beginPath(); ctx.arc(1115,556,4,0,7); ctx.fill();
  if(venue.day===5){ for(let i=0;i<3;i++){ const fx=300+i*320, fy=110+(i%2)*50;
    for(let k=0;k<10;k++){ const a=k/10*Math.PI*2;
      ctx.strokeStyle=['#ffd23f','#ff6a6a','#7ae0ff'][i]; ctx.lineWidth=2;
      ctx.beginPath(); ctx.moveTo(fx,fy); ctx.lineTo(fx+Math.cos(a)*26, fy+Math.sin(a)*26); ctx.stroke(); } } }
  if(venue.day===3){ ctx.strokeStyle='rgba(200,220,255,0.7)'; ctx.lineWidth=2;
    for(let i=0;i<40;i++){ const rx=(i*97+t*3)%1280, ry=(i*53+t*5)%560;
      ctx.beginPath(); ctx.moveTo(rx,ry); ctx.lineTo(rx-8,ry+16); ctx.stroke(); } }
  ctx.fillStyle='#d9b06a'; ctx.fillRect(0,648,1280,72);
  ctx.fillStyle='#b98f4e'; for(let x=0;x<1280;x+=64) ctx.fillRect(x,648,30,6);
}
function CH_drawWorld(ctx, world, tideSight){
  // filled crates (solid, readable at small size)
  for(const bx of world.boxes){
    const p=bx.pts;
    const alive = world.cons.some(c=>!c.broken && c.a===p[0] && c.b===p[1]);
    if(!alive && world.broken>0){ /* still draw: a wrecked crate is still a crate */ }
    ctx.fillStyle='#c98a3a'; ctx.strokeStyle='#6a4510'; ctx.lineWidth=3;
    ctx.beginPath(); ctx.moveTo(p[0].x,p[0].y); ctx.lineTo(p[1].x,p[1].y);
    ctx.lineTo(p[2].x,p[2].y); ctx.lineTo(p[3].x,p[3].y); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle='#6a4510'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.moveTo(p[0].x,p[0].y); ctx.lineTo(p[2].x,p[2].y);
    ctx.moveTo(p[1].x,p[1].y); ctx.lineTo(p[3].x,p[3].y); ctx.stroke(); }
  for(const cn of world.cons){ if(cn.broken) continue;
    if(cn.kind==='box') continue; // edges already drawn as filled crate
    if(cn.kind==='rope'){ ctx.strokeStyle='#7a5a2e'; ctx.lineWidth=2; }
    else if(cn.kind==='spring'){ ctx.strokeStyle='#2a7a4a'; ctx.lineWidth=4; }
    else ctx.strokeStyle='#ffe9a0'; ctx.lineWidth=7;
    if(tideSight){ const d=Math.hypot(cn.b.x-cn.a.x,cn.b.y-cn.a.y), s=Math.abs(d-cn.rest)/cn.rest;
      ctx.strokeStyle = s>0.18?'#e33': s>0.08?'#fa0':'#2e2'; ctx.lineWidth=6; }
    if(cn.kind==='spring'){ ctx.beginPath();
      for(let i=0;i<=8;i++){ const px=cn.a.x+(cn.b.x-cn.a.x)*i/8, py=cn.a.y+(cn.b.y-cn.a.y)*i/8 + (i%2?6:-6);
        i?ctx.lineTo(px,py):ctx.moveTo(px,py); } ctx.stroke(); }
    else { ctx.beginPath(); ctx.moveTo(cn.a.x,cn.a.y); ctx.lineTo(cn.b.x,cn.b.y); ctx.stroke(); }
    ctx.fillStyle='#333'; ctx.beginPath(); ctx.arc(cn.a.x,cn.a.y,4,0,7); ctx.fill();
    ctx.beginPath(); ctx.arc(cn.b.x,cn.b.y,4,0,7); ctx.fill(); }
  for(const c of world.circles){
    ctx.fillStyle = c.kind==='wheel' ? '#222' : '#e86a2e';
    ctx.beginPath(); ctx.arc(c.x,c.y,c.r,0,7); ctx.fill();
    ctx.strokeStyle='#fff'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(c.x,c.y,c.r-4,0,7); ctx.stroke();
    if(c.kind==='wheel'){ ctx.beginPath(); ctx.moveTo(c.x,c.y); ctx.lineTo(c.x+c.r*0.8,c.y); ctx.stroke(); } }
  for(const t of world.tnts){ ctx.fillStyle='#c22'; ctx.fillRect(t.x-11,t.y-11,22,22);
    ctx.fillStyle='#fff'; ctx.font='bold 13px sans-serif'; ctx.textAlign='center'; ctx.fillText('TNT',t.x,t.y+5); ctx.textAlign='left'; }
  for(const r of world.rockets){ ctx.save(); ctx.translate(r.p.x,r.p.y); ctx.rotate(r.ang);
    ctx.fillStyle='#c22'; ctx.beginPath(); ctx.moveTo(18,0); ctx.lineTo(-8,-9); ctx.lineTo(-8,9); ctx.closePath(); ctx.fill();
    ctx.fillStyle='#ffd23f'; ctx.fillRect(-14,-4,8,8);
    if(r.on){ ctx.fillStyle='#ff9a00'; ctx.beginPath(); ctx.moveTo(-14,0); ctx.lineTo(-34,-7); ctx.lineTo(-34,7); ctx.closePath(); ctx.fill(); }
    ctx.restore(); }
  for(const b of world.balloons){ ctx.fillStyle='#e33';
    ctx.beginPath(); ctx.ellipse(b.p.x,b.p.y-24,16,20,0,0,7); ctx.fill();
    ctx.strokeStyle='#333'; ctx.beginPath(); ctx.moveTo(b.p.x,b.p.y-6); ctx.lineTo(b.p.x,b.p.y+8); ctx.stroke(); }
  for(const e of world.events){ if(e.type==='boom'){ ctx.fillStyle='rgba(255,150,0,0.85)';
    ctx.beginPath(); ctx.arc(e.x,e.y,26,0,7); ctx.fill(); ctx.fillStyle='#fff';
    ctx.beginPath(); ctx.arc(e.x,e.y,12,0,7); ctx.fill(); } }
  world.events.length=0;
}
function CH_panel(ctx,x,y,w,h,fill){ ctx.fillStyle=fill||'rgba(255,250,235,0.94)'; ctx.fillRect(x,y,w,h);
  ctx.strokeStyle='#5a3a1a'; ctx.lineWidth=2; ctx.strokeRect(x,y,w,h); }
function CH_drawHUD(ctx, S){
  const v=CH_VENUES[S.venue];
  CH_panel(ctx,0,0,1280,52,'rgba(20,30,60,0.92)');
  ctx.fillStyle='#ffd23f'; ctx.font='bold 24px sans-serif'; ctx.fillText('CRASH HARBOR',14,34);
  ctx.fillStyle='#fff'; ctx.font='bold 16px sans-serif';
  ctx.fillText(v.name+'  |  Day '+v.day+' of 5', 240,33);
  ctx.fillStyle='#ffd23f'; ctx.beginPath(); ctx.arc(560,26,20,0,7); ctx.fill();
  ctx.fillStyle='#111'; ctx.font='bold 13px sans-serif'; ctx.textAlign='center';
  ctx.fillText('SCORE',560,22); ctx.fillText(String(S.score),560,36); ctx.textAlign='left';
  ctx.fillStyle='#fff'; ctx.font='bold 16px sans-serif';
  ctx.fillText('Scrap '+S.scrap+'   Stars '+S.stars+'   Combo x'+S.combo, 600,33);
  ctx.fillStyle='#7ae0ff'; ctx.fillText('Wind '+S.wind+'  |  '+S.eventName, 960,33);
  const ch=CH_CHALLENGES[S.challenge];
  CH_panel(ctx,10,62,300,150);
  ctx.fillStyle='#b34724'; ctx.font='bold 17px sans-serif';
  ctx.fillText('CHALLENGE '+ch.n+': '+ch.name, 20,86);
  ctx.fillStyle='#222'; ctx.font='15px sans-serif';
  ctx.fillText(ch.goal, 20,110,280);
  ctx.fillText('Budget: '+S.budgetLeft+' scrap   Par: '+ch.par, 20,132);
  ctx.fillStyle='#ddd'; ctx.fillRect(20,142,260,14);
  ctx.fillStyle='#2a7a4a'; ctx.fillRect(20,142,260*Math.min(1,S.progress),14);
  ctx.fillStyle='#222'; ctx.font='bold 13px sans-serif'; ctx.fillText(Math.round(S.progress*100)+'% to goal', 20,172);
  ctx.fillStyle='#5a3a1a'; ctx.font='13px sans-serif'; ctx.fillText('TIP: '+ch.tip, 20,194,280);
  CH_panel(ctx,980,62,290,44);
  ctx.fillStyle='#222'; ctx.font='bold 13px sans-serif'; ctx.fillText('ROUTE — 5 HARBORS', 990,80);
  for(let i=0;i<5;i++){ const cx=1000+i*52, cy=94;
    ctx.fillStyle = i<=S.venue ? '#2a7a4a' : '#bbb';
    ctx.beginPath(); ctx.arc(cx,cy,8,0,7); ctx.fill();
    ctx.fillStyle='#fff'; ctx.font='bold 10px sans-serif'; ctx.textAlign='center'; ctx.fillText(String(i+1),cx,cy+4); ctx.textAlign='left'; }
  CH_panel(ctx,330,62,620,44,'rgba(20,30,60,0.9)');
  ctx.fillStyle='#fff'; ctx.font='bold 15px sans-serif';
  ctx.fillText('Wrecked '+Math.round(S.wrecked*100)+'%   Airtime '+S.airtime.toFixed(1)+'s   Combo x'+S.combo+'   Wind '+S.wind+'   Clock '+S.clock, 344,90);
  const sp=CH_CREW[S.speaker];
  CH_panel(ctx,330,560,620,80,'rgba(255,250,235,0.97)');
  ctx.fillStyle=sp.color; ctx.beginPath(); ctx.arc(362,600,22,0,7); ctx.fill();
  ctx.fillStyle='#fff'; ctx.font='bold 15px sans-serif'; ctx.textAlign='center'; ctx.fillText(sp.name[0],362,606); ctx.textAlign='left';
  ctx.fillStyle=sp.color; ctx.font='bold 15px sans-serif'; ctx.fillText(sp.name+' — '+sp.role, 396,588);
  ctx.fillStyle='#222'; ctx.font='15px sans-serif'; ctx.fillText(S.dialog, 396,614,540);
  CH_panel(ctx,0,648,1280,72,'rgba(20,30,60,0.95)');
  let tx=10;
  ctx.fillStyle='#ffd23f'; ctx.font='bold 13px sans-serif'; ctx.fillText('PARTS',tx,668); tx+=46;
  CH_PARTS.forEach((p,i)=>{ const sel = S.selPart===p.id;
    ctx.fillStyle = sel?'#ffd23f':'#fff'; ctx.fillRect(tx,660,52,44);
    ctx.strokeStyle='#5a3a1a'; ctx.strokeRect(tx,660,52,44);
    ctx.fillStyle='#111'; ctx.font='bold 10px sans-serif'; ctx.textAlign='center';
    ctx.fillText(p.name, tx+26, 678); ctx.fillText(p.cost+' scrap', tx+26, 696); ctx.textAlign='left';
    tx+=56; });
  ctx.fillStyle='#ffd23f'; ctx.font='bold 12px sans-serif';
  ctx.fillText('TOOLS: Grab  Rope  Spring  Pin  Erase', 860,668);
  ctx.fillText('Slow-mo  Tide-Sight '+(S.tideSight?'ON':'OFF')+'  Wind  Clear', 860,684);
  ctx.fillText((S.running?'PAUSE':'RUN')+'  Shop  Log  Help  Mute', 860,700);
}
function CH_drawTitle(ctx,S){
  CH_drawBackground(ctx, CH_VENUES[0], null, 0);
  CH_panel(ctx,240,90,800,180,'rgba(255,250,235,0.96)');
  ctx.fillStyle='#b34724'; ctx.font='bold 64px sans-serif'; ctx.textAlign='center';
  ctx.fillText('CRASH HARBOR',640,170); ctx.textAlign='left';
  ctx.fillStyle='#222'; ctx.font='bold 22px sans-serif'; ctx.textAlign='center';
  ctx.fillText('The Tide-Breaker Salvage Crew',640,208);
  ctx.font='16px sans-serif'; ctx.fillText('Build it. Break it. Salvage it. Score the wreck.',640,238); ctx.textAlign='left';
  CH_panel(ctx,240,290,800,60);
  ctx.fillStyle='#222'; ctx.font='bold 16px sans-serif'; ctx.fillText('THE JOURNEY — 5 HARBORS, 5 DAYS',260,316);
  for(let i=0;i<5;i++){ const cx=300+i*140, cy=336;
    ctx.fillStyle='#2a7a4a'; ctx.beginPath(); ctx.arc(cx,cy,10,0,7); ctx.fill();
    ctx.fillStyle='#222'; ctx.font='13px sans-serif'; ctx.fillText(CH_VENUES[i].name, cx+16, cy+5); }
  for(let i=0;i<3;i++){ CH_panel(ctx,240+i*270,370,250,90, i===S.slot?'#ffe9a0':'rgba(255,250,235,0.94)');
    ctx.fillStyle='#222'; ctx.font='bold 18px sans-serif'; ctx.fillText('SAVE SLOT '+(i+1), 260+i*270, 400);
    ctx.font='14px sans-serif'; ctx.fillText(i===0?'Day 3 — Storm Drydock':'New crew — Day 1', 260+i*270, 428);
    ctx.fillText('Click to start', 260+i*270, 450); }
  CH_panel(ctx,240,480,800,60,'rgba(20,30,60,0.92)');
  ctx.fillStyle='#fff'; ctx.font='bold 18px sans-serif';
  ctx.fillText('Bram: "Five harbors, eight jobs, one crew. Let us break something beautiful."', 260,516);
  ctx.fillStyle='#222'; ctx.font='14px sans-serif';
  ctx.fillText('Click a save slot to begin.  M = mute   H = help   P = pause', 240,566);
}
function CH_drawShop(ctx,S){
  CH_drawBackground(ctx, CH_VENUES[S.venue], null, 0);
  CH_panel(ctx,140,60,1000,560,'rgba(255,250,235,0.97)');
  ctx.fillStyle='#b34724'; ctx.font='bold 34px sans-serif'; ctx.fillText('HARBOR SHOP — between jobs',170,110);
  ctx.fillStyle='#222'; ctx.font='bold 18px sans-serif'; ctx.fillText('Stars: '+S.stars+'   Scrap: '+S.scrap,170,140);
  CH_UPGRADES.forEach((u,i)=>{ const y=170+i*62;
    CH_panel(ctx,170,y,940,52, S.owned[u.id]?'#d8f0d8':'#fff');
    ctx.fillStyle='#222'; ctx.font='bold 18px sans-serif'; ctx.fillText(u.name+' — '+u.desc, 190, y+22);
    ctx.fillStyle='#b34724'; ctx.fillText(S.owned[u.id]?'OWNED':u.price+' stars', 950, y+22);
    ctx.font='14px sans-serif'; ctx.fillText('Click to buy', 190, y+42); });
  ctx.fillStyle='#222'; ctx.font='bold 18px sans-serif'; ctx.fillText('Click CONTINUE to take the next job.',170,600);
}
function CH_drawResults(ctx,S){
  CH_drawBackground(ctx, CH_VENUES[S.venue], null, 0);
  CH_panel(ctx,140,50,1000,580,'rgba(255,250,235,0.97)');
  ctx.fillStyle='#b34724'; ctx.font='bold 40px sans-serif'; ctx.fillText('JOB RESULTS — '+CH_VENUES[S.venue].name,170,100);
  ctx.fillStyle='#222'; ctx.font='bold 60px sans-serif'; ctx.fillText('GRADE '+S.grade,170,170);
  ctx.fillStyle='#e8a400'; ctx.font='bold 30px sans-serif'; ctx.fillText('Stars: '+S.starsEarned+' / 3', 560,165);
  ctx.fillStyle='#222'; ctx.font='18px sans-serif';
  ctx.fillText('Score '+S.score+'  (par '+CH_CHALLENGES[S.challenge].par+')   Wrecked '+Math.round(S.wrecked*100)+'%   Airtime '+S.airtime.toFixed(1)+'s   Combo x'+S.combo,170,210);
  ctx.fillStyle='#222'; ctx.font='bold 18px sans-serif'; ctx.fillText('SCORE BY VENUE',170,250);
  const vals=[820,940,0,0,0]; vals[S.venue]=S.score;
  for(let i=0;i<5;i++){ const bx=190+i*180, bh=Math.min(180, vals[i]/8);
    ctx.fillStyle= i===S.venue?'#b34724':'#7a9a5a'; ctx.fillRect(bx,430-bh,90,bh);
    ctx.fillStyle='#222'; ctx.font='14px sans-serif'; ctx.fillText(CH_VENUES[i].name, bx, 452);
    ctx.fillText(String(vals[i]), bx, 430-bh-8); }
  ctx.fillStyle='#6a2a8a'; ctx.font='bold 16px sans-serif';
  ctx.fillText('Inspector Nara: "'+S.naraLine+'"',170,500,940);
  ctx.fillStyle='#222'; ctx.font='bold 18px sans-serif';
  ctx.fillText('SHOP — buy upgrades    NEXT JOB — continue    LOG — crew notebook',170,540);
  ctx.fillText('Click NEXT JOB to continue.',170,580);
}
function CH_drawLog(ctx,S){
  CH_drawBackground(ctx, CH_VENUES[0], null, 0);
  CH_panel(ctx,140,60,1000,560,'rgba(255,250,235,0.97)');
  ctx.fillStyle='#b34724'; ctx.font='bold 34px sans-serif'; ctx.fillText('CREW LOG — notebook',170,110);
  let y=150; ctx.fillStyle='#222'; ctx.font='16px sans-serif';
  const lines=[['Bram "Breaker" Kade','"The pier owes us scrap. Take it all."'],['Lila Rig','"I finally tied a rope that held! It held!"'],['Old Tug','"Towed three wrecks before breakfast. Slow day."'],['Inspector Nara','"Grades are final. Unless the wreck was spectacular."'],['Bram "Breaker" Kade','"Storm Drydock next. Mind the wind, mind the TNT."']];
  for(const [n,q] of lines){ ctx.font='bold 16px sans-serif'; ctx.fillText(n+':',170,y); ctx.font='16px sans-serif'; ctx.fillText(q,170,y+24); y+=56; }
  ctx.font='bold 18px sans-serif'; ctx.fillText('Click anywhere to return to the yard.',170,600);
}
function CH_drawHelp(ctx,S){
  CH_drawBackground(ctx, CH_VENUES[0], null, 0);
  CH_panel(ctx,200,80,880,500,'rgba(255,250,235,0.97)');
  ctx.fillStyle='#b34724'; ctx.font='bold 34px sans-serif'; ctx.fillText('HOW TO PLAY',230,130);
  ctx.fillStyle='#222'; ctx.font='17px sans-serif';
  const lines=['1. Pick a part in the bottom toolbar, click the yard to place it.','2. Spend scrap wisely — every part has a cost.','3. Press RUN (or Space) to start the physics.','4. Wreck the target, rescue cargo, chain breaks for combo.','5. TIDE-SIGHT colours joints green, amber, red by strain.','6. TNT: click it to light the fuse. Rockets push, balloons lift.','7. Win the challenge goal to earn stars. Spend stars in the shop.','8. Storms, quakes and festival nights change the yard.'];
  lines.forEach((l,i)=>ctx.fillText(l,230,170+i*34));
  ctx.font='bold 18px sans-serif'; ctx.fillText('Click anywhere to return.',230,540);
}
