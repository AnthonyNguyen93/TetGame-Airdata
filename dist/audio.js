/* User-supplied MP3 background music and procedural game effects. */
'use strict';
const GameAudio = (() => {
  let context, master, effects;
  const background = new Audio('assets/audio/tet-background.mp3');
  background.loop = true; background.preload = 'auto';
  for(const event of ['play','playing','pause','ended','emptied','error'])background.addEventListener(event,()=>{
    if(!enabled){background.muted=true;if(!background.paused)background.pause();publish('off');return;}
    if(!background.paused && background.readyState>=2)publish('on');
    else if(event==='error')publish('blocked');
    else window.dispatchEvent(new Event('gameaudiochange'));
  });
  let revision = 0, status = 'off';
  const publish = value => { status=value; window.dispatchEvent(new Event('gameaudiochange')); };
  let enabled = false, musicLevel = .30, effectsLevel = .65;
  const voices = new Set();
  const frequency = n => 440 * 2 ** ((n - 69) / 12);
  function init() {
    if (context) return;
    context = new (window.AudioContext || window.webkitAudioContext)();
    context.addEventListener('statechange',()=>window.dispatchEvent(new Event('gameaudiochange')));
    master = context.createGain(); master.gain.value = .7;
    const limiter = context.createDynamicsCompressor();
    limiter.threshold.value = -12; limiter.ratio.value = 6;
    master.connect(limiter); limiter.connect(context.destination);
    // MP3 plays directly: its state must not depend on the effect AudioContext.
    effects = context.createGain(); effects.gain.value = effectsLevel; effects.connect(master);
  }
  function track(source, cleanup = () => {}) {
    voices.add(source); source.onended = () => { voices.delete(source); source.disconnect(); cleanup(); };
  }
  function note(midi, time, duration, volume, bus, type = 'sine') {
    const osc = context.createOscillator(), gain = context.createGain();
    osc.type = type; osc.frequency.value = frequency(midi);
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(volume, time + .006);
    gain.gain.exponentialRampToValueAtTime(.0001, time + duration);
    osc.connect(gain); gain.connect(bus); track(osc, () => gain.disconnect());
    osc.start(time); osc.stop(time + duration + .02);
  }
  function noise(time, duration, volume, center, bus = effects) {
    const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * duration), context.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    const source = context.createBufferSource(), filter = context.createBiquadFilter(), gain = context.createGain();
    source.buffer = buffer; filter.type = 'bandpass'; filter.frequency.value = center; filter.Q.value = .7;
    gain.gain.setValueAtTime(0, time); gain.gain.linearRampToValueAtTime(volume, time + .005);
    gain.gain.exponentialRampToValueAtTime(.0001, time + duration);
    source.connect(filter); filter.connect(gain); gain.connect(bus); track(source, () => { filter.disconnect(); gain.disconnect(); });
    source.start(time); source.stop(time + duration + .01);
  }
  function stopVoices() {
    for (const voice of voices) { try { voice.stop(); } catch (_) {} }
    voices.clear();
  }
  async function setEnabled(value) {
    const request=++revision;
    enabled=value;
    background.muted=!value;
    if(!value){
      background.pause();stopVoices();
      if(master)master.gain.value=0;
      if(context)context.suspend().catch(()=>{});
      publish('off');return false;
    }
    background.volume=musicLevel;
    publish('starting');
    // Direct media playback is the source of truth for background music.
    const playback=background.play();
    try{init();master.gain.value=.7;context.resume().catch(()=>{});}catch(_){}
    let timeout;
    try{
      await Promise.race([playback,new Promise((_,reject)=>{timeout=setTimeout(()=>reject(new Error('autoplay')),1500);})]);
      if(request!==revision)return enabled;
      if(document.hidden){background.pause();publish('paused');}
      else publish(!background.paused?'on':'blocked');
    }catch(_){if(request===revision&&enabled)publish('blocked');}
    finally{clearTimeout(timeout);}
    return enabled;
  }
  function click(kind = 'tap') {
    if(!enabled||document.hidden)return;
    try{init();}catch(_){return;}
    if(context.state!=='running'){
      const request=revision;context.resume().then(()=>{if(enabled&&request===revision)click(kind);}).catch(()=>{});return;
    }
    const t = context.currentTime;
    const notes=kind==='close'?[76,72]:kind==='nav'?[76,81]:kind==='roll'?[79,86]:[79,84];
    note(notes[0],t,.065,.20,effects,'triangle');note(notes[1],t+.032,.085,.12,effects);
    noise(t,.018,.065,2200);
  }
  function dice(duration) {
    if (!enabled || !context || context.state !== 'running' || document.hidden) return;
    const t = context.currentTime;
    for (let dt = .03; dt < duration; dt += .06 + dt * .08) {
      noise(t + dt, .045, .22, 1800 + Math.random() * 2200);
      note(58 + Math.floor(Math.random() * 12), t + dt, .035, .055, effects, 'triangle');
    }
    noise(t + duration, .08, .20, 1200);
  }
  function reward(big = false) {
    if (!enabled || !context || context.state !== 'running' || document.hidden) return;
    const t = context.currentTime;
    [72,76,79,84].forEach((n,i) => note(n,t+i*.085,.4,.14,effects,'triangle'));
    if (!big) { noise(t + .15, .22, .10, 3200); return; }
    // Three bright reports, with a fast snap and irregular sparkling decay.
    [.06,.43,.84].forEach((delay,index)=>{
      const at=t+delay;
      note(38-index*2,at,.22,.34,effects,'triangle');
      fireworkCrack(at,index===0?.88:.72);
      for(let i=0;i<12;i++)noise(at+.035+i*.031+Math.random()*.014,.018,.11,3900+Math.random()*2700);
    });
  }
  function fireworkCrack(time, volume){
    const duration=.48;
    const buffer=context.createBuffer(1,Math.ceil(context.sampleRate*duration),context.sampleRate);
    const data=buffer.getChannelData(0);
    for(let i=0;i<data.length;i++){
      const age=i/context.sampleRate;
      // A hard initial crack followed by a much quieter, granular tail.
      const envelope=Math.exp(-age*48)+.15*Math.exp(-age*9);
      data[i]=(Math.random()*2-1)*envelope;
    }
    const source=context.createBufferSource(),high=context.createBiquadFilter(),gain=context.createGain();
    source.buffer=buffer;high.type='highpass';high.frequency.value=450;
    gain.gain.setValueAtTime(volume,time);
    source.connect(high);high.connect(gain);gain.connect(effects);
    track(source,()=>{high.disconnect();gain.disconnect();});
    source.start(time);source.stop(time+duration+.01);
  }

  function setLevels(bg, fx) {
    musicLevel = Math.max(0, Math.min(.7, Number(bg) || 0));
    background.volume=musicLevel;
    effectsLevel = Math.max(0, Math.min(1, Number(fx) || 0));
    if (context) {
      effects.gain.setTargetAtTime(effectsLevel, context.currentTime, .04);
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (!enabled) return;
    if (document.hidden) {
      revision++; background.pause(); stopVoices();
      if(context) context.suspend().catch(()=>{});
      publish('paused');
    } else setEnabled(true);
  });
  window.addEventListener('pagehide', () => {
    revision++; background.pause(); stopVoices();
    if(context) context.suspend().catch(()=>{});
  });
  function move(step, duration) {
    if (!enabled || !context || context.state !== 'running' || document.hidden) return;
    const time = context.currentTime;
    const pitch = [67,69,72,74,76][step % 5];
    note(pitch, time, Math.min(.13,duration), .075, effects, 'triangle');
    noise(time, Math.min(.19,duration), .055, 1300);
    if(duration > .25) note(pitch+7, time+.24, .10, .045, effects);
  }
  window.addEventListener('pageshow', event => {
    if (event.persisted && enabled && !document.hidden) {
      setEnabled(true);
    }
  });
  return {setEnabled, click, dice, move, reward, setLevels,
    get background(){return background;},
    get context(){return context;}, get enabled(){return enabled;},
    get status(){return status;},
    get playing(){return enabled && !background.muted && !background.paused && background.readyState>=2 && !document.hidden;},
    get levels(){return {music:musicLevel,effects:effectsLevel};}};
})();
