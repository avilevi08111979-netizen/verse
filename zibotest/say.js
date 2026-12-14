/* Say · reads aloud, in Hebrew, exactly what is written on the screen.
   The opening of every personal film: "לכבוד משפחת בן משה" is shown and also said.
   Uses the phone's own Hebrew voice. A phone with no Hebrew voice says nothing,
   so a foreign voice never mangles the name. */
(function(){
  'use strict';
  var synth=null; try{ synth=window.speechSynthesis||null; }catch(e){}
  var voice=null, primed=false;
  function pick(){
    if(!synth) return null;
    try{
      var vs=synth.getVoices()||[], best=null, he=[];
      for(var i=0;i<vs.length;i++){ if(/^(he|iw)([-_]|$)/i.test(vs[i].lang||'')) he.push(vs[i]); }
      /* the voice chosen on this phone in the voices page comes first */
      var mine=''; try{ mine=localStorage.getItem('say_voice')||''; }catch(e){}
      for(i=0;i<he.length;i++) if(mine&&he[i].name===mine) return he[i];
      /* otherwise a man's voice, when the phone has one */
      for(i=0;i<he.length;i++) if(/avri|אברי|male|\bman\b|גבר/i.test(he[i].name)) return he[i];
      for(i=0;i<he.length;i++){ if(!best) best=he[i]; if(he[i].localService && !best.localService) best=he[i]; }
      return best;
    }catch(e){ return null; }
  }
  if(synth){ voice=pick(); try{ synth.addEventListener('voiceschanged',function(){ voice=pick(); }); }catch(e){} }

  /* what is written, the way it should be heard: one space between the lines, no marks */
  function textOf(el){
    if(!el) return '';
    var kids=el.children, parts=[];
    if(kids && kids.length){ for(var i=0;i<kids.length;i++) parts.push(kids[i].textContent); }
    else parts.push(el.textContent);
    return parts.join(' ').replace(/[״"׳'·•|]/g,' ').replace(/\s+/g,' ').trim();
  }

  /* phones speak only after a touch: the first touch on the page opens the voice */
  function prime(){
    if(primed||!synth) return; primed=true;
    try{ var u=new SpeechSynthesisUtterance(' '); u.volume=0; u.lang='he-IL'; if(voice) u.voice=voice; synth.speak(u); }catch(e){}
  }
  ['click','touchend','keydown'].forEach(function(ev){ document.addEventListener(ev,prime,{capture:true,passive:true}); });

  function hasHebrew(){ if(!voice) voice=pick(); return !!voice; }

  /* speak; the film under it goes quiet for the length of the sentence and comes back */
  function speak(text,opts){
    opts=opts||{};
    text=String(text||'').replace(/\s+/g,' ').trim();
    if(!synth||!text) return false;
    if(!hasHebrew()) return false;
    try{ synth.cancel(); }catch(e){}
    var u=new SpeechSynthesisUtterance(text);
    u.lang='he-IL'; u.voice=voice; u.rate=opts.rate||0.92; u.pitch=1; u.volume=1;
    var vid=opts.duck||null, was=null;
    function back(){ if(vid&&was!=null){ try{ vid.volume=was; }catch(e){} was=null; } }
    if(vid){ try{ was=vid.volume; vid.volume=Math.min(was,0.3); }catch(e){ was=null; } }
    u.onend=back; u.onerror=back;
    setTimeout(back,6000);
    try{ synth.speak(u); }catch(e){ back(); return false; }
    return true;
  }

  /* the recorded opening: our narrator (Charon), one file per family, made in AI Studio and uploaded in the owners' room */
  var rec=null, recUrl='';
  /* a clean address the phone can play: mp3, no settings the storage does not know */
  function fixUrl(u){ return String(u||'').replace(/\/upload\/[^\/]*(?:ac_1|f_mp3)[^\/]*\//,'/upload/'); }
  function recFor(url){
    url=fixUrl(url);
    if(!url) return null;
    if(rec&&recUrl===url) return rec;
    try{ rec=new Audio(); rec.preload='auto'; rec.src=url; recUrl=url; rec.load(); }catch(e){ rec=null; }
    return rec;
  }
  /* phones play sound only after a touch: the first touch opens the recording too, silently */
  var recOpen=false;
  function openRec(url){
    var a=recFor(url); if(!a||recOpen) return; recOpen=true;
    try{ a.muted=true; var p=a.play(); var done=function(){ try{ a.pause(); a.currentTime=0; }catch(e){} a.muted=false; };
      if(p&&p.then) p.then(done,function(){ a.muted=false; recOpen=false; }); else done(); }catch(e){ a.muted=false; recOpen=false; }
  }
  function playRec(url,video,onFail){
    var a=recFor(url); if(!a){ if(onFail) onFail('no file'); return false; }
    if(onFail){ a.onerror=function(){ onFail('error '+(a.error&&a.error.code)); }; }
    var was=null; if(video){ try{ was=video.volume; video.volume=Math.min(was,0.3); }catch(e){ was=null; } }
    function back(){ if(video&&was!=null){ try{ video.volume=was; }catch(e){} was=null; } }
    a.onended=back; if(!onFail) a.onerror=back; setTimeout(back,6000);
    try{ a.muted=false; a.currentTime=0; var p=a.play(); if(p&&p.catch) p.catch(function(e){ back(); if(onFail) onFail(e&&e.name||'blocked'); }); }catch(e){ back(); return false; }
    return true;
  }

  /* say the dedication once each time the film starts, when it appears on the screen.
     Only the recorded opening is played: without one the name is shown, and nothing is said. */
  function dedicate(video,ded){
    if(!video||!ded) return;
    var said=false;
    function url(){ return ded.getAttribute('data-voice')||''; }
    ['click','touchend'].forEach(function(ev){ document.addEventListener(ev,function(){ if(url()) openRec(url()); },{capture:true,passive:true}); });
    function check(){
      var on=ded.classList.contains('on');
      if(on&&!said){ said=true; if(url()) playRec(url(),video); }
    }
    try{ new MutationObserver(check).observe(ded,{attributes:true,attributeFilter:['class']}); }catch(e){ video.addEventListener('timeupdate',check); }
    video.addEventListener('seeking',function(){ if(video.currentTime<0.3) said=false; });
    video.addEventListener('play',function(){ if(video.currentTime<0.3) said=false; });
    video.addEventListener('ended',function(){ said=false; });
  }

  function voices(){ try{ return (synth.getVoices()||[]).filter(function(v){ return /^(he|iw)([-_]|$)/i.test(v.lang||''); }); }catch(e){ return []; } }
  function use(name){ try{ if(name) localStorage.setItem('say_voice',name); else localStorage.removeItem('say_voice'); }catch(e){} voice=pick(); }
  window.Say={fixUrl:fixUrl,playRec:playRec,recFor:recFor,speak:speak,textOf:textOf,dedicate:dedicate,hasHebrew:hasHebrew,voices:voices,use:use,current:function(){ if(!voice) voice=pick(); return voice; }};
})();
