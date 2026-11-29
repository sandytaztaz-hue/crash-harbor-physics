// Crash Harbor — WebAudio synth: music loop + SFX, no external files (own code)
const CH_Audio = (function(){
  let ctx=null, muted=false, musicTimer=null;
  function ensure(){ if(ctx) return ctx;
    try{ ctx = new (window.AudioContext||window.webkitAudioContext)(); }catch(e){ ctx=null; }
    return ctx; }
  function tone(freq,dur,type,vol,when){ if(muted) return; const c=ensure(); if(!c) return;
    try{ const o=c.createOscillator(), g=c.createGain(); o.type=type||'sine'; o.frequency.value=freq;
      g.gain.setValueAtTime(vol||0.12, c.currentTime+(when||0));
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime+(when||0)+dur);
      o.connect(g); g.connect(c.destination); o.start(c.currentTime+(when||0)); o.stop(c.currentTime+(when||0)+dur); }catch(e){} }
  function noise(dur,vol){ if(muted) return; const c=ensure(); if(!c) return;
    try{ const len=c.sampleRate*dur, buf=c.createBuffer(1,len,c.sampleRate), d=buf.getChannelData(0);
      for(let i=0;i<len;i++) d[i]=(Math.random()*2-1)*(1-i/len);
      const s=c.createBufferSource(), g=c.createGain(); s.buffer=buf; g.gain.value=vol||0.25;
      s.connect(g); g.connect(c.destination); s.start(); }catch(e){} }
  const notes=[262,330,392,523,392,330];
  function startMusic(){ if(musicTimer) return; let i=0;
    musicTimer=setInterval(()=>{ if(!muted){ tone(notes[i%notes.length],0.5,'triangle',0.05); tone(notes[i%notes.length]/2,0.5,'sine',0.04); } i++; },420); }
  return {
    unlock(){ ensure(); startMusic(); },
    click(){ tone(660,0.08,'square',0.06); },
    crash(){ noise(0.35,0.3); tone(90,0.3,'sawtooth',0.12); },
    boom(){ noise(0.7,0.45); tone(55,0.6,'sine',0.25); },
    pop(){ tone(880,0.1,'sine',0.12); tone(1320,0.08,'sine',0.08,0.05); },
    fanfare(){ [523,659,784,1046].forEach((f,i)=>tone(f,0.35,'triangle',0.12,i*0.12)); },
    toggleMute(){ muted=!muted; return muted; },
    isMuted(){ return muted; }
  };
})();
