// Crash Harbor — verlet physics engine (own code, vanilla JS, no libraries)
// Point masses + distance constraints with break strain, circles, boxes.
function CH_World(){
  const W = { pts:[], cons:[], circles:[], rockets:[], balloons:[], tnts:[], boxes:[], winds:0, gravity:0.42, time:0, broken:0, events:[] };
  W.addPoint = function(x,y,pinned){ const p={x:x,y:y,px:x,py:y,pinned:!!pinned, r:4}; W.pts.push(p); return p; };
  W.addCon = function(a,b,opts){ opts=opts||{}; const dx=b.x-a.x, dy=b.y-a.y;
    const c={a:a,b:b,rest:Math.hypot(dx,dy),stiff:opts.stiff||1,breakStrain:opts.breakStrain||0.35,kind:opts.kind||'beam',broken:false};
    W.cons.push(c); return c; };
  W.addCircle = function(x,y,r,kind){ const c={x:x,y:y,px:x,py:y,r:r,vx:0,vy:0,kind:kind||'ball'}; W.circles.push(c); return c; };
  W.addBox = function(x,y,w,h){ const hw=w/2, hh=h/2;
    const a=W.addPoint(x-hw,y-hh), b=W.addPoint(x+hw,y-hh), c=W.addPoint(x+hw,y+hh), d=W.addPoint(x-hw,y+hh);
    W.addCon(a,b,{kind:'box'}); W.addCon(b,c,{kind:'box'}); W.addCon(c,d,{kind:'box'}); W.addCon(d,a,{kind:'box'});
    W.addCon(a,c,{kind:'box',stiff:0.6}); W.addCon(b,d,{kind:'box',stiff:0.6});
    const box={pts:[a,b,c,d], w:w, h:h, cx:x, cy:y}; W.boxes.push(box); return box; };
  W.addBeam = function(x1,y1,x2,y2){ const a=W.addPoint(x1,y1), b=W.addPoint(x2,y2); return W.addCon(a,b,{kind:'beam'}); };
  W.addRope = function(x1,y1,x2,y2){ const a=W.addPoint(x1,y1), b=W.addPoint(x2,y2); return W.addCon(a,b,{kind:'rope',breakStrain:0.6,stiff:0.9}); };
  W.addSpring = function(x1,y1,x2,y2){ const a=W.addPoint(x1,y1), b=W.addPoint(x2,y2); const c=W.addCon(a,b,{kind:'spring',breakStrain:0.9,stiff:0.35}); c.spring=true; return c; };
  W.addTNT = function(x,y){ const t={x:x,y:y,px:x,py:y,r:11,timer:90,lit:false}; W.tnts.push(t); return t; };
  W.explode = function(x,y,pow){ W.events.push({type:'boom',x:x,y:y});
    for(const p of W.pts){ const dx=p.x-x, dy=p.y-y, d=Math.hypot(dx,dy)||1; if(d<pow){ const f=(1-d/pow)*9; p.px-=dx/d*f; p.py-=dy/d*f; } }
    for(const c of W.circles){ const dx=c.x-x, dy=c.y-y, d=Math.hypot(dx,dy)||1; if(d<pow){ const f=(1-d/pow)*11; c.px-=dx/d*f; c.py-=dy/d*f; } }
    for(const cn of W.cons){ const mx=(cn.a.x+cn.b.x)/2, my=(cn.a.y+cn.b.y)/2, d=Math.hypot(mx-x,my-y); if(d<pow*0.8){ cn.broken=true; W.broken++; } }
  };
  W.step = function(){
    W.time++;
    for(const p of W.pts){ if(p.pinned) continue;
      const vx=(p.x-p.px)*0.99, vy=(p.y-p.py)*0.99;
      p.px=p.x; p.py=p.y; p.x+=vx + W.winds*0.12; p.y+=vy + W.gravity; }
    for(const c of W.circles){ const vx=(c.x-c.px)*0.99, vy=(c.y-c.py)*0.99;
      c.px=c.x; c.py=c.y; c.x+=vx + W.winds*0.12; c.y+=vy + W.gravity;
      if(c.kind==='wheel'){ c.x+=0.35; } }
    for(const r of W.rockets){ if(r.on){ r.p.px-=Math.cos(r.ang)*1.4; r.p.py-=Math.sin(r.ang)*1.4; } }
    for(const b of W.balloons){ b.p.py+=0.55; }
    for(let i=0;i<3;i++) for(const cn of W.cons){ if(cn.broken) continue;
      const dx=cn.b.x-cn.a.x, dy=cn.b.y-cn.a.y, d=Math.hypot(dx,dy)||0.001;
      const strain=Math.abs(d-cn.rest)/cn.rest;
      if(strain>cn.breakStrain && cn.kind!=='spring'){ cn.broken=true; W.broken++; W.events.push({type:'snap',x:(cn.a.x+cn.b.x)/2,y:(cn.a.y+cn.b.y)/2}); continue; }
      const diff=(d-cn.rest)/d*0.5*cn.stiff;
      const ox=dx*diff, oy=dy*diff;
      if(!cn.a.pinned){ cn.a.x+=ox; cn.a.y+=oy; }
      if(!cn.b.pinned){ cn.b.x-=ox; cn.b.y-=oy; } }
    for(const p of W.pts){ if(p.y>648){ p.y=648; p.py=p.y; } if(p.x<8){p.x=8;} if(p.x>1272){p.x=1272;} }
    for(const c of W.circles){ if(c.y+c.r>648){ c.y=648-c.r; c.py=c.y; } if(c.x-c.r<8){c.x=8+c.r;} if(c.x+c.r>1272){c.x=1272-c.r;} }
    for(let i=W.tnts.length-1;i>=0;i--){ const t=W.tnts[i]; if(t.lit){ t.timer--; if(t.timer<=0){ W.explode(t.x,t.y,150); W.tnts.splice(i,1); } } }
  };
  return W;
}
