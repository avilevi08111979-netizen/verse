/* drones.js · the drone show. Eight seconds after the film: lights rise from behind the hall and write the family's name
   in the night sky, over the business's own night shot (m/sky_v.mp4 for a standing screen, m/sky_h.mp4 for a lying one).
   The name comes from the customer's link: nobody types anything.

     Sky.init(container, {base:'m/', bust:'?v=..'})   builds the layer inside an empty, positioned container
     Sky.prepare()                                    loads the shot and its sky map; call it while the film plays
     Sky.play(name, done)                             runs the show and calls done() once. false means: no show, go on
     Sky.stop()                                       ends it now, without calling done()
     Sky.unlock()                                     call it inside the first tap (the start button): a phone plays the
                                                      show's music later only if it was opened by a tap

   The music: m/sky_music.mp3, eight seconds of the film's own song, so the show sounds like the film going on (make_sky.py
   cuts it from the film). Without the file, or when the phone refuses it, the show runs silent.

   Three files per shape: sky_v.mp4 (720x1280, 8 s, silent), sky_v.jpg (its first frame), sky_v.png (the sky map: white where
   the sky is, black where the hall and the people are; make_sky.py draws it). The lights are only ever seen on the white.
   Nothing here may keep a customer from the quote: any failure ends the show and calls done(). */
(function(){
'use strict';
var N=900, DUR=8.0, T_GO=0.30, T_LOCK=3.10, T_OUT=6.50, T_FADE=7.55;
var CLIP={v:{w:720,h:1280},h:{w:1280,h:720}};
var GOLD=[1,0.76,0.34], WARM=[1,0.93,0.80], BLUE=[0.55,0.72,1];
var FF='"Secular One","Heebo","Arial Hebrew",Arial,sans-serif';

var root=null, box=null, video=null, canvas=null, gl=null, ok=false, base='m/', bust='', music=null, musicOk=false, unlocked=false;
var P_DOT=null, P_AIR=null, U={}, aP=0, aC=0, aQ=0, vbo=null, quad=null, tex=null;
var cur=null, maskOK=false, maskW=0, roof=null, maskSeq=0;
var W=2, H=2, dpr=1, unit=100, cx=0, cy=0, GROUND=-1.4, GX=1, GAP=0.034;
var FORMS=[], doneCb=null, raf=0, running=false, clock=0, last=0, locked=false, noShot=false, startTimer=0, seq=0;

function rng(seed){ var a=seed>>>0; return function(){ a=(a+0x6D2B79F5)>>>0; var t=a; t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0)/4294967296; }; }
function clamp01(x){ return x<0?0:x>1?1:x; }
function smooth(a,b,x){ var u=clamp01((x-a)/(b-a)); return u*u*(3-2*u); }
function easeIO(u){ return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2; }
function easeO(u){ return 1-Math.pow(1-u,3); }
var R0=rng(20261211), PH=new Float32Array(N), PH2=new Float32Array(N), BUL=new Float32Array(N), RND=new Float32Array(N);
for(var i0=0;i0<N;i0++){ PH[i0]=R0()*6.283; PH2[i0]=R0()*6.283; BUL[i0]=(0.2+R0()*0.4)*(R0()<.5?-1:1); RND[i0]=R0(); }

/* ---------- the shapes ---------- */
function blank(){ return {p:new Float32Array(N*3), c:new Float32Array(N*4), n:0, gap:0.034}; }
function put(F,i,x,y,z,col,b){ F.p[i*3]=x; F.p[i*3+1]=y; F.p[i*3+2]=z; F.c[i*4]=col[0]; F.c[i*4+1]=col[1]; F.c[i*4+2]=col[2]; F.c[i*4+3]=b; }
/* a drawing becomes dots: the canvas is cut to a grid, and a cell that is mostly covered gets one drone */
function cells(src,cw,ch,cols){
  var rows=Math.max(2,Math.round(cols*ch/cw)), sum=new Float32Array(cols*rows), cnt=new Float32Array(cols*rows), d=src.data, x, y;
  for(y=0;y<ch;y++){ var j=Math.min(rows-1,(y*rows/ch)|0);
    for(x=0;x<cw;x++){ var k=j*cols+Math.min(cols-1,(x*cols/cw)|0); cnt[k]++; sum[k]+=d[(y*cw+x)*4+3]; } }
  var out=[];
  for(var j2=0;j2<rows;j2++) for(var i2=0;i2<cols;i2++){ var q=j2*cols+i2, cov=sum[q]/(255*cnt[q]); if(cov>0.42) out.push({x:(i2+.5)/cols*cw, y:(j2+.5)/rows*ch, cov:cov}); }
  return out;
}
function dots(c,target){
  var cw=c.width, ch=c.height, src=c.getContext('2d').getImageData(0,0,cw,ch), lo=16, hi=170, best=[], bestCols=60;
  while(lo<=hi){ var mid=(lo+hi)>>1, pts=cells(src,cw,ch,mid); if(pts.length>target) hi=mid-1; else { if(pts.length>=best.length){ best=pts; bestCols=mid; } lo=mid+1; } }
  best.sort(function(a,b){ return (b.x-a.x)||(a.y-b.y); });        /* right to left, the way Hebrew is read */
  best.gap=cw/Math.max(1,bestCols)/600;
  return best;
}
/* the name. Standing screen: משפחת above, the name under it. Lying screen: one line, so the letters stay big */
function fName(name,wide){
  var cw=wide?1720:1200, ch=wide?560:840, c=document.createElement('canvas'); c.width=cw; c.height=ch; var x=c.getContext('2d'), white;
  x.direction='rtl'; x.textBaseline='alphabetic';
  if(wide){
    var size=330, w1=0, w2=0, sp=0;
    var fit=function(){ x.font='400 '+Math.round(size*0.62)+'px '+FF; w1=x.measureText('משפחת').width; x.font='400 '+size+'px '+FF; w2=x.measureText(name).width; sp=size*0.24; return w1+sp+w2; };
    while(size>80 && fit()>cw-90) size-=6;
    var right=(cw+fit())/2, by=Math.min(ch-size*0.27,ch/2+size*0.36), cut=right-w1-sp/2;
    x.textAlign='right';
    x.fillStyle='#fff'; x.font='400 '+Math.round(size*0.62)+'px '+FF; x.fillText('משפחת',right,by);
    x.font='400 '+size+'px '+FF; x.fillText(name,right-w1-sp,by);
    white=function(p){ return p.x>cut; };
  } else {
    x.textAlign='center'; x.fillStyle='#fff';
    x.font='400 212px '+FF; x.fillText('משפחת',cw/2,205);
    var s2=430; x.font='400 '+s2+'px '+FF;
    while(s2>90 && x.measureText(name).width>1130){ s2-=6; x.font='400 '+s2+'px '+FF; }
    x.fillText(name,cw/2,Math.min(205+s2*0.93+46,ch-s2*0.25));       /* room under the line for ן ך ף ץ ק */
    white=function(p){ return p.y<250; };
  }
  var pts=dots(c,wide?770:760), F=blank(), i=0, k, x0=1e9, x1=-1e9, y0=1e9, y1=-1e9;
  for(k=0;k<pts.length&&i<N;k++,i++){ var p=pts[k]; put(F,i,(p.x-cw/2)/600,-(p.y-ch/2)/600,0,white(p)?WARM:GOLD,0.80+0.20*p.cov);
    if(p.x<x0) x0=p.x; if(p.x>x1) x1=p.x; if(p.y<y0) y0=p.y; if(p.y>y1) y1=p.y; }
  if(!pts.length) return null;
  F.n=i; F.gap=pts.gap;
  var hw=Math.max(cw/2-x0,x1-cw/2)/600, mid=((x0+x1)/2-cw/2)/600, yt=-(y0-ch/2)/600+0.09, yb=-(y1-ch/2)/600-0.08, step=pts.gap*1.12;
  var na=Math.round(2*hw*0.97/step), nu=Math.round(2*hw*0.72/step), u;
  for(k=0;k<=na&&i<N;k++,i++){ u=k/na*2-1; put(F,i,mid-u*hw*0.97,yt+0.13*(1-u*u),0,BLUE,0.55); }            /* an arc of light above */
  for(k=0;k<=nu&&i<N;k++,i++){ u=k/nu*2-1; put(F,i,mid-u*hw*0.72,yb-0.035*(1-u*u),0,WARM,0.6); }             /* and a line under */
  for(;i<N;i++) put(F,i,(RND[i]*2-1)*hw,yb-0.2,RND[(i*7)%N],WARM,0);
  F.hw=hw+0.04; F.mid=mid; F.top=yt+0.13+0.04; F.bot=yb-0.035-0.04;
  return F;
}
function fGround(){ var F=blank(), r=rng(5);
  for(var i=0;i<N;i++) put(F,i,GX*(1-2*i/N)+(r()-.5)*0.25,GROUND-r()*0.10,r()*1.1-0.2,WARM,0.5);
  return F; }
function fBurst(from){ var F=blank(), r=rng(99);
  for(var i=0;i<N;i++){ var a=r()*6.283, b=Math.acos(r()*2-1), d=0.35+r()*1.25, o=i*3;
    put(F,i,from.p[o]+Math.sin(b)*Math.cos(a)*d,from.p[o+1]+Math.cos(b)*d*0.8,from.p[o+2]+Math.sin(b)*Math.sin(a)*d,r()<.5?GOLD:WARM,0); }
  return F; }

/* ---------- where every light is at second t ---------- */
var buf=new Float32Array(N*7);
function compute(t){
  var G=FORMS[0], NM=FORMS[1], BU=FORMS[2], i, o, j, x, y, z, br, e, u;
  var sweep=-9, q=(t-T_LOCK-0.45)/1.5; if(q>0&&q<1) sweep=NM.mid+(NM.hw+0.2)*(1-2*q);
  var flash=t>T_LOCK?Math.exp(-(t-T_LOCK)*3.2)*0.9:0, span=T_LOCK-T_GO-1.15;
  for(i=0;i<N;i++){
    o=i*7; j=i*4;
    var nx=NM.p[i*3]+0.0028*Math.sin(t*1.3+PH[i]), ny=NM.p[i*3+1]+0.0028*Math.cos(t*1.1+PH2[i]), nz=NM.p[i*3+2]+0.010*Math.sin(t*0.9+PH2[i]);
    if(t<T_OUT){
      u=clamp01((t-T_GO-1.15*(i/N))/span); e=easeIO(u);
      var f=1-e, th=2.3*Math.sin(Math.PI*e), dx=G.p[i*3]-nx, dy=G.p[i*3+1]-ny, dz=G.p[i*3+2]-nz, cs=Math.cos(th), sn=Math.sin(th);
      x=nx+(dx*cs-dz*sn)*f; z=nz+(dx*sn+dz*cs)*f+Math.sin(Math.PI*e)*BUL[i];           /* each light spirals in to its place */
      y=ny+dy*f+Math.sin(Math.PI*e)*0.16*(0.4+RND[i]);
      var m=clamp01((e-0.3)/0.4);
      buf[o+3]=G.c[j]+(NM.c[j]-G.c[j])*m; buf[o+4]=G.c[j+1]+(NM.c[j+1]-G.c[j+1])*m; buf[o+5]=G.c[j+2]+(NM.c[j+2]-G.c[j+2])*m;
      br=(0.5+(NM.c[j+3]-0.5)*e)*(u>0?1:clamp01(t/0.3));
      if(NM.c[j+3]===0) br*=1-e;                                                        /* spare lights go dark on the way */
      br*=1+flash;
      if(sweep>-5){ var w=(x-sweep)/0.12; br*=1+1.1*Math.exp(-w*w); }
    } else {
      u=clamp01((t-T_OUT)/(DUR-T_OUT)); e=easeO(u);
      x=nx+(BU.p[i*3]-nx)*e; y=ny+(BU.p[i*3+1]-ny)*e-0.5*u*u; z=nz+(BU.p[i*3+2]-nz)*e;
      var m2=clamp01(e/0.5); buf[o+3]=NM.c[j]+(BU.c[j]-NM.c[j])*m2; buf[o+4]=NM.c[j+1]+(BU.c[j+1]-NM.c[j+1])*m2; buf[o+5]=NM.c[j+2]+(BU.c[j+2]-NM.c[j+2])*m2;
      br=NM.c[j+3]*(1-u*u)*(0.7+0.6*Math.sin(t*30+PH[i]));
    }
    br*=0.90+0.10*Math.sin(t*5.5+PH[i]);
    buf[o]=x; buf[o+1]=y; buf[o+2]=z; buf[o+6]=br;
  }
  GAP=t<T_OUT?0.04+(NM.gap-0.04)*easeIO(clamp01((t-T_GO)/(T_LOCK-T_GO))):NM.gap;
  if(!locked&&t>T_LOCK&&t<T_LOCK+0.5){ locked=true; try{ if(navigator.vibrate) navigator.vibrate([18,36,70]); }catch(err){} }
}

/* ---------- drawing ---------- */
function sh(type,src){ var s=gl.createShader(type); gl.shaderSource(s,src); gl.compileShader(s); if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
function prog(v,f){ var p=gl.createProgram(); gl.attachShader(p,sh(gl.VERTEX_SHADER,v)); gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f)); gl.linkProgram(p); if(!gl.getProgramParameter(p,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); return p; }
function setupGL(){
  gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'high-performance'});
  if(!gl) return false;
  /* the canvas only ever adds light to the shot under it, and dims it a little behind the name so the letters read */
  P_AIR=prog('attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',
   'precision mediump float;uniform vec2 uRes;uniform vec2 uC;uniform vec2 uR;uniform float uAir;uniform sampler2D uMask;'+
   'void main(){vec2 px=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);vec2 q=(px-uC)/uR;float d=dot(q,q);float m=texture2D(uMask,px/uRes).r;'+
   'gl_FragColor=vec4(vec3(.085,.070,.045)*uAir*exp(-d*2.2)*m,uAir*.40*exp(-d*1.4)*m);}');
  P_DOT=prog('attribute vec3 aPos;attribute vec4 aCol;uniform vec2 uRes;uniform vec2 uCen;uniform float uUnit;uniform float uRot;uniform float uSize;varying vec4 vCol;'+
   'void main(){float c=cos(uRot),s=sin(uRot);float x=aPos.x*c-aPos.z*s;float z=aPos.x*s+aPos.z*c;float p=1./(1.+z*.30);'+
   'vec2 px=uCen+vec2(x,-aPos.y)*uUnit*p;vec2 cl=px/uRes*2.-1.;gl_Position=vec4(cl.x,-cl.y,0.,1.);'+
   'gl_PointSize=max(uSize*p*(.6+.4*min(aCol.a,1.6)),1.);vCol=aCol;}',
   'precision mediump float;varying vec4 vCol;uniform vec2 uInv;uniform sampler2D uMask;void main(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q);if(d>1.)discard;'+
   'float m=texture2D(uMask,vec2(gl_FragCoord.x*uInv.x,1.-gl_FragCoord.y*uInv.y)).r;float halo=exp(-d*7.)-.0009;float core=exp(-d*52.);'+
   'gl_FragColor=vec4((vCol.rgb*halo*.8+vec3(1.,.97,.90)*core*.9)*vCol.a*m,0.);}');
  ['uRes','uC','uR','uAir','uMask'].forEach(function(n){ U['a_'+n]=gl.getUniformLocation(P_AIR,n); });
  ['uRes','uCen','uUnit','uRot','uSize','uMask','uInv'].forEach(function(n){ U['d_'+n]=gl.getUniformLocation(P_DOT,n); });
  aQ=gl.getAttribLocation(P_AIR,'a'); aP=gl.getAttribLocation(P_DOT,'aPos'); aC=gl.getAttribLocation(P_DOT,'aCol');
  quad=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,quad); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  vbo=gl.createBuffer(); tex=gl.createTexture();
  gl.clearColor(0,0,0,0);
  return true;
}
function draw(t){
  compute(t);
  var NM=FORMS[1], air=smooth(1.0,T_LOCK,t)*(1-smooth(T_OUT,T_OUT+0.9,t)), un=unit*(1+0.02*Math.sin(t*0.4-0.6));
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  gl.useProgram(P_AIR); gl.bindBuffer(gl.ARRAY_BUFFER,quad); gl.enableVertexAttribArray(aQ); gl.vertexAttribPointer(aQ,2,gl.FLOAT,false,0,0);
  gl.uniform2f(U.a_uRes,W,H); gl.uniform2f(U.a_uC,cx+NM.mid*unit,cy-(NM.top+NM.bot)/2*unit); gl.uniform2f(U.a_uR,(NM.hw+0.35)*unit,((NM.top-NM.bot)/2+0.3)*unit);
  gl.uniform1f(U.a_uAir,air); gl.uniform1i(U.a_uMask,0); gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  gl.blendFuncSeparate(gl.ONE,gl.ONE,gl.ZERO,gl.ONE);
  gl.useProgram(P_DOT); gl.bindBuffer(gl.ARRAY_BUFFER,vbo); gl.bufferData(gl.ARRAY_BUFFER,buf,gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(aP); gl.enableVertexAttribArray(aC);
  gl.vertexAttribPointer(aP,3,gl.FLOAT,false,28,0); gl.vertexAttribPointer(aC,4,gl.FLOAT,false,28,12);
  gl.uniform2f(U.d_uRes,W,H); gl.uniform2f(U.d_uInv,1/W,1/H); gl.uniform2f(U.d_uCen,cx,cy); gl.uniform1f(U.d_uUnit,un); gl.uniform1f(U.d_uRot,Math.sin(t*0.5+0.4)*0.10);
  gl.uniform1f(U.d_uSize,Math.min(un*0.10,Math.max(5*dpr,GAP*un*2.35))); gl.uniform1i(U.d_uMask,0);
  gl.drawArrays(gl.POINTS,0,N);
}

/* ---------- the shot, its sky map, and where the name fits ---------- */
function want(){ var w=root.clientWidth||window.innerWidth, h=root.clientHeight||window.innerHeight; return w>h?'h':'v'; }
function roofAt(xn){ return roof?roof[Math.max(0,Math.min(maskW-1,Math.round(xn*(maskW-1))))]:0.45; }
function layout(){
  var cw=root.clientWidth||window.innerWidth, ch=root.clientHeight||window.innerHeight, c=CLIP[cur];
  var same=(cw>ch)===(c.w>c.h), s=same?Math.max(cw/c.w,ch/c.h):Math.min(cw/c.w,ch/c.h);     /* fills the screen; a turned phone sees it whole */
  var bw=c.w*s, bh=c.h*s, left=(cw-bw)/2, top=(ch-bh)/2;
  box.style.left=left+'px'; box.style.top=top+'px'; box.style.width=bw+'px'; box.style.height=bh+'px';
  dpr=Math.min(window.devicePixelRatio||1,2.5,Math.sqrt(2400000/(bw*bh)));
  W=Math.max(2,Math.round(bw*dpr)); H=Math.max(2,Math.round(bh*dpr)); canvas.width=W; canvas.height=H; gl.viewport(0,0,W,H);
  /* the part of the shot the screen shows, and inside it the clear sky above the roof */
  var vx0=Math.max(0,-left/bw), vx1=Math.min(1,(cw-left)/bw), vy0=Math.max(0,-top/bh), vy1=Math.min(1,(ch-top)/bh);
  var x0=vx0+0.045, x1=vx1-0.045, y0=vy0+0.06, low=1, k;
  for(k=0;k<=24;k++){ var r=roofAt(x0+(x1-x0)*k/24); if(r<low) low=r; }
  var y1=Math.min(low-0.035,vy1-0.08); if(y1-y0<0.10) y1=y0+0.22;
  var NM=FORMS[1], bh2=NM.top-NM.bot;
  unit=Math.min((x1-x0)*W/(2*NM.hw),(y1-y0)*H/bh2);
  cx=(x0+x1)/2*W-NM.mid*unit; cy=y0*H+NM.top*unit+((y1-y0)*H-bh2*unit)*0.45;
  GX=(x1-x0)*W/2/unit*0.8; GROUND=-((roofAt((x0+x1)/2)+0.045)*H-cy)/unit;
}
function setClip(k){
  cur=k; maskOK=false; noShot=false; var my=++maskSeq, img=new Image();
  video.poster=base+'sky_'+k+'.jpg'+bust; video.src=base+'sky_'+k+'.mp4'+bust; video.preload='auto'; try{ video.load(); }catch(e){}
  img.onload=function(){
    if(my!==maskSeq) return;
    try{
      var c=document.createElement('canvas'); c.width=img.naturalWidth; c.height=img.naturalHeight; var x=c.getContext('2d'); x.drawImage(img,0,0);
      var d=x.getImageData(0,0,c.width,c.height).data, w=c.width, h=c.height; roof=new Float32Array(w); maskW=w;
      for(var i=0;i<w;i++){ var y=0; while(y<h&&d[(y*w+i)*4]>127) y++; roof[i]=y/h; }
      gl.bindTexture(gl.TEXTURE_2D,tex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      maskOK=true;
    }catch(e){ maskOK=false; }
  };
  img.src=base+'sky_'+k+'.png'+bust;
}

/* ---------- running ---------- */
function finish(call){
  if(!running&&!startTimer) return;
  running=false; cancelAnimationFrame(raf); clearTimeout(startTimer); startTimer=0; seq++;
  try{ video.pause(); }catch(e){}
  musicOff();
  var cb=doneCb; doneCb=null; if(call&&cb) cb();
}
function musicOff(){ if(!music) return; try{ music.pause(); music.currentTime=0; }catch(e){} }
function musicOn(){
  if(!music||!musicOk) return;
  try{ music.muted=false; music.volume=1; music.currentTime=0; var p=music.play(); if(p&&p.catch) p.catch(function(){}); }catch(e){}
}
function tick(now){
  if(!running) return;
  var dt=Math.min(0.1,(now-last)/1000); last=now;
  var playing=!video.paused&&!video.ended&&video.readyState>=2;
  if(playing){ clock+=dt; var vt=video.currentTime; if(Math.abs(vt-clock)>0.25) clock=vt; }       /* the lights keep the shot's own time */
  else if(noShot||video.ended) clock+=dt;                                                       /* no shot: the show runs over its still picture */
  if(clock>=DUR){ box.style.opacity='0'; finish(true); return; }
  try{ draw(clock); }catch(e){ finish(true); return; }
  box.style.opacity=clock>T_FADE?String(Math.max(0,1-(clock-T_FADE)/(DUR-T_FADE))):'1';
  if(music&&clock>T_FADE){ try{ music.volume=Math.max(0,1-(clock-T_FADE)/(DUR-T_FADE)); }catch(e){} }
  raf=requestAnimationFrame(tick);
}
function begin(name,my){
  if(my!==seq) return;
  var F=null; try{ F=fName(name,cur==='h'); }catch(e){}
  if(!F){ finish(true); return; }
  FORMS[1]=F; layout(); FORMS[0]=fGround(); FORMS[2]=fBurst(F);
  clock=0; locked=false; box.style.opacity='1'; gl.clear(gl.COLOR_BUFFER_BIT);
  try{ video.currentTime=0; }catch(e){}
  var p; try{ p=video.play(); }catch(e){ noShot=true; }
  if(p&&p.catch) p.catch(function(){ noShot=true; });
  startTimer=setTimeout(function(){ startTimer=0; if(running&&(video.paused||video.readyState<2)&&clock<0.05) noShot=true; },1400);
  running=true; last=performance.now(); raf=requestAnimationFrame(tick);
  musicOn();
}

var Sky={};
Sky.init=function(container,opts){
  root=container; opts=opts||{}; base=opts.base||'m/'; bust=opts.bust||'';
  try{
    box=document.createElement('div'); box.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;transition:none';
    video=document.createElement('video'); video.muted=true; video.defaultMuted=true; video.setAttribute('muted',''); video.playsInline=true;
    video.setAttribute('playsinline',''); video.setAttribute('webkit-playsinline',''); video.preload='none'; video.setAttribute('aria-hidden','true'); video.tabIndex=-1;
    video.disablePictureInPicture=true;
    video.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:fill;background:#000;pointer-events:none';
    canvas=document.createElement('canvas'); canvas.setAttribute('aria-hidden','true'); canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
    box.appendChild(video); box.appendChild(canvas); root.insertBefore(box,root.firstChild);
    video.addEventListener('error',function(){ noShot=true; });
    canvas.addEventListener('webglcontextlost',function(e){ e.preventDefault(); ok=false; finish(true); });
    ok=setupGL();
  }catch(e){ ok=false; Sky.why=String(e&&e.message||e); }
  try{
    music=new Audio(); music.preload='auto'; music.src=base+'sky_music.mp3'+bust;
    music.addEventListener('canplaythrough',function(){ musicOk=true; });
    music.addEventListener('loadeddata',function(){ musicOk=true; });
    music.addEventListener('error',function(){ musicOk=false; });
  }catch(e){ music=null; }
  window.addEventListener('resize',function(){ if(running&&FORMS[1]){ try{ layout(); FORMS[0]=fGround(); }catch(e){} } });
  return ok;
};
Sky.prepare=function(){ if(!ok||running) return; var k=want(); if(k!==cur) setClip(k); };
Sky.ready=function(){ return !!(ok&&maskOK); };
Sky.play=function(name,done){
  if(!ok||running||startTimer) return false;
  name=String(name||'').replace(/\s+/g,' ').trim(); if(!name) return false;
  var k=want(); if(k!==cur) setClip(k);
  doneCb=done||null; var my=++seq, t0=performance.now();
  var fonts=(document.fonts&&document.fonts.load)?document.fonts.load('400 200px "Secular One"','משפחת '+name).catch(function(){}):Promise.resolve();
  /* the sky map is small and usually here already; without it within a second and a half there is no show */
  startTimer=setTimeout(function wait(){
    if(my!==seq) return;
    if(maskOK){ startTimer=0; fonts.then(function(){ begin(name,my); },function(){ begin(name,my); }); }
    else if(performance.now()-t0>1500){ startTimer=0; var cb=doneCb; doneCb=null; seq++; if(cb) cb(); }
    else startTimer=setTimeout(wait,60);
  },0);
  return true;
};
Sky.stop=function(){ finish(false); };
Sky.unlock=function(){         /* inside a tap: a silent play and pause, so the phone lets the music play when the show comes */
  if(unlocked||!music) return; unlocked=true;
  try{ music.muted=true; var p=music.play(); var off=function(){ try{ music.pause(); music.currentTime=0; music.muted=false; }catch(e){} };
    if(p&&p.then) p.then(off,function(){ unlocked=false; music.muted=false; }); else off(); }catch(e){ unlocked=false; }
};
Sky.hasMusic=function(){ return !!(music&&musicOk); };
Sky.still=function(name,t){          /* one frame, for checking the picture */
  var F=fName(name,cur==='h'); FORMS[1]=F; layout(); FORMS[0]=fGround(); FORMS[2]=fBurst(F); locked=true; box.style.opacity='1'; draw(t); };
Sky.count=function(){ return FORMS[1]?FORMS[1].n:0; };
window.Sky=Sky;
})();
