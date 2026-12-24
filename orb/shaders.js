/* הדום · shaders.js · v1
   The eye sits in the exact middle of the ball, so everything is a question of direction: the film, the hall, the glass and the light. */
'use strict';
window.DomeShaders = (() => {
  const V = `in vec3 aP;out vec2 vP;void main(){vP=aP.xy;gl_Position=vec4(aP.xy,0.,1.);}`;
  /* a small soft copy of the film: the light that falls on the hall, and what the film turns into beyond its edges */
  const SOFT = `in vec2 vP;uniform sampler2D uTx;uniform vec2 uD;out vec4 o;void main(){vec2 q=vP*.5+.5;vec3 c=vec3(0.);for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++)c+=texture(uTx,q+(vec2(x,y)-.5)*uD).rgb;o=vec4(c/16.,1.);}`;
  const F = `in vec2 vP;out vec4 o;
  uniform sampler2D uHall,uGlass,uFilm,uSoft,uRing,uCrowd;uniform float uJoy,uMist,uFire;uniform mat3 uV;uniform vec2 uL,uPx,uSway;uniform vec4 uS,uP;uniform vec3 uDisc,uGlow;uniform float uA0,uT,uOpen,uOn,uLight,uWind,uSpark,uBend,uHalf,uCalm;
  const float PI=3.14159265;float gJ=0.;
  float h1(float n){return fract(sin(n*127.1)*43758.5453);}
  float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float n1(float x){float i=floor(x),f=x-i;f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
  float n2(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
  float tri(float x){x=mod(x+1.,4.);return x<2.?x-1.:3.-x;}
  vec3 soft(vec2 q,float l){return textureLod(uSoft,q,l).rgb;}
  /* the film was made for this very seat: straight ahead it is exact, and beyond its edges it goes on round the ball and turns into light */
  vec2 place(vec3 d,out float far){
    vec3 c=vec3(d.x,d.y*uS.y-d.z*uS.x,d.y*uS.x+d.z*uS.y);float az=atan(c.x,c.z),A=abs(az),el=atan(c.y,length(c.xz)),E=abs(el),a0=atan(uS.z),ca=cos(min(A,a0)),e0=atan(uS.w*ca);
    float u=A<a0?mix(tan(A)/uS.z,A/a0,uBend):1.+(A-a0)*(uHalf-1.)/(PI-a0),v=E<e0?mix(tan(E)/ca/uS.w,E/e0,uBend):1.+(E-e0)/(1.5708-e0);
    far=max(max(u,v)-1.,0.);return vec2(sign(az)*u,sign(el)*v);}
  vec3 film(vec3 d){float far;vec2 p=place(d,far),q=vec2(tri(p.x),-tri(p.y))*.4925+.5;float k=smoothstep(.0,.55,far),top=smoothstep(1.25,1.95,abs(p.y));
    vec3 c=mix(texture(uFilm,q).rgb,soft(q,1.+2.*k),k);c=mix(c,soft(vec2(.5),5.),top);return c*mix(1.,.66,k);}
  /* the ball is made of panels, five degrees each. ar: where we are in the grid, pn: the number of the panel, pc: its middle */
  const float PR=11.4592;
  vec2 panel(vec3 d,out vec2 pn,out vec3 pc,out float cnt){float el=asin(clamp(d.y,-1.,1.)),rings=el*PR,rf=floor(rings),em=(rf+.5)/PR;cnt=max(5.,floor(72.*cos(em)+.5));float a=atan(d.x,d.z)/6.2831853*cnt,af=floor(a),am=(af+.5)/cnt*6.2831853;pn=vec2(mod(af,cnt),rf);pc=vec3(sin(am)*cos(em),sin(em),cos(am)*cos(em));return vec2(a,rings);}
  /* the dome before the film: almost nothing, a breath of cold air from the top */
  vec3 night(vec3 d){float t=max(0.,dot(d,normalize(vec3(0.,.80,.60)))),m=n2(d.xz*2.6+vec2(uT*.03,0.))*.5+n2(d.xy*5.2-vec2(0.,uT*.02))*.5;vec3 c=vec3(.0070,.0115,.0165)+vec3(.034,.066,.086)*pow(t,4.)*(.72+.56*m)+vec3(.004,.007,.009)*m;
    vec2 pn;vec3 pc;float cnt;vec2 ar=panel(d,pn,pc,cnt);vec2 f=abs(fract(ar)-.5),wd=vec2(cnt/6.2831853/max(length(d.xz),.08),PR)*.0019;float ln=max(smoothstep(.5-wd.x*1.6,.5,f.x),smoothstep(.5-wd.y*1.6,.5,f.y));
    float id=h2(pn),fall=exp(-1.15*acos(clamp(dot(d,uDisc),-1.,1.))),fl=.35+uSpark*1.0+uLight;c+=vec3(1.,.78,.52)*fall*fl*(.020*id*id+.040*ln)+vec3(.30,.52,.66)*pow(t,3.)*(.030*ln+.010*id);return c;}
  /* a piece of the filmed crowd. b: where it lies in the page, a: where it lies in the hall, both in points */
  vec3 page(vec2 px,vec4 a,vec4 b){vec2 k=clamp((px-a.xy)/(a.zw-a.xy),0.,1.),m=mix(b.xy+.6,b.zw-.6,k);return texture(uCrowd,m/vec2(1184.,1640.)).rgb;}
  vec4 joy(vec2 px,vec4 t){
    if(px.y>800.&&px.x>370.&&px.x<1550.){vec4 a=vec4(370.,800.,1550.,1080.);float e=smoothstep(370.,384.,px.x)*smoothstep(1550.,1536.,px.x);vec4 f=vec4(page(px,a,vec4(2.,2.,1182.,282.)),page(px,a,vec4(2.,286.,1182.,566.)).g);f.rgb*=.66;gJ=uJoy*e;return mix(t,f,uJoy*e);}
    if(px.y>372.&&(px.x<405.||px.x>1515.)){bool l=px.x<405.;vec3 f=page(px,l?vec4(0.,372.,405.,1080.):vec4(1515.,372.,1920.,1080.),l?vec4(2.,570.,302.,1094.):vec4(306.,570.,606.,1094.));float e=smoothstep(372.,392.,px.y)*(l?smoothstep(405.,392.,px.x):smoothstep(1515.,1528.,px.x));t.rgb=mix(t.rgb,f*.92,uJoy*e);}
    return t;}
  float mist(vec2 px){if(uMist<.01||px.x<400.||px.x>1520.)return 0.;float e=smoothstep(400.,520.,px.x)*smoothstep(1520.,1400.,px.x);return max(0.,page(px,vec4(400.,0.,1520.,1080.),vec4(612.,570.,1180.,1094.)).g-.03)*uMist*e;}
  /* the light that was filmed on black. above its own picture the shafts simply go on to the top of the ball */
  vec3 fire(vec2 px){if(uFire<.004||px.x<0.||px.x>1920.||px.y>1080.)return vec3(0.);float up=max(0.,-px.y);if(up>0.){float z=mod(up*.55,460.);px.y=z>230.?460.-z:z;}vec3 c=max(page(px,vec4(0.,0.,1920.,1080.),vec4(2.,1098.,962.,1638.))-.018,0.);float a=smoothstep(0.,90.,px.x)*smoothstep(1920.,1830.,px.x)*exp(-up/1500.)*(up>0.?smoothstep(420.,150.,abs(px.x-950.)):1.);return c*a*uFire*1.08;}
  /* the balconies, the crowd and the heads in front of you. beyond the picture the rows go on climbing, all the way behind your back */
  vec4 hall(vec3 d,out vec2 X){
    vec3 c=vec3(d.x,d.y*uP.w-d.z*uP.z,d.y*uP.z+d.z*uP.w);float az=atan(c.x,c.z),A=abs(az);vec2 q=vec2(9.);X=vec2(9.);
    if(A<uA0){q=vec2(c.x/c.z/uP.x,c.y/c.z/uP.y);X=q;
      float nr=smoothstep(-.66,-.88,q.y)*smoothstep(.47,.37,abs(q.x));
      nr*=1.-uJoy;if(nr>0.){float br=0.,ln=0.;const vec5x=0;for(int i=0;i<5;i++){float fi=float(i),x0=-.297+fi*.151,w=exp(-pow((q.x-x0)/.062,2.));br+=w*sin(uT*(1.05+.13*fi)+fi*2.1);ln+=w*(n1(uT*.16+fi*7.3)-.5);}
        float hr=smoothstep(-.93,-.79,q.y)*uCalm;q-=nr*(uSway*vec2(1.,.6)+vec2(ln*.020,br*.0042)*uCalm);
        q.x+=hr*(.0014+.0052*uWind)*(sin(q.y*74.+uT*(5.+6.*uWind)+q.x*31.)+.6*sin(q.y*151.-uT*9.+q.x*83.));q.y+=hr*(.0008+.0030*uWind)*sin(q.x*97.+uT*(4.+5.*uWind));}
      float cr=smoothstep(.50,.60,abs(q.x))*uCalm*(1.-uJoy);if(cr>0.){vec2 g=floor(q*vec2(84.,40.)),r=vec2(h2(g),h2(g+7.7));q+=cr*vec2(sin(uT*(.35+r.x)+r.y*40.)*.0011,sin(uT*(.7+1.1*r.y)+r.x*40.)*.0019);}
    }
    vec4 t=vec4(0.),r=vec4(0.);float mx=smoothstep(uA0-.075,uA0-.005,A);
    if(mx<1.){vec2 u=vec2(q.x*.5+.5,.5-q.y*.5);float un=smoothstep(1.05,1.0,u.y);u.y=min(u.y,.995);t=texture(uHall,u);if(uJoy>.004)t=joy(vec2(u.x*1920.,u.y*1080.),t);t.a=max(t.a,1.-un);t.rgb*=un;}
    if(mx>0.){float el=atan(c.y,length(c.xz)),sx=(.02941+.97059*(A-uA0)/(PI-uA0))*.5,sy=(.837758-el)/1.605703;if(az<0.)sx=1.-sx;vec2 g=floor(vec2(sx*300.,sy*96.)),w=vec2(h2(g),h2(g+3.3));sx+=uCalm*sin(uT*(.35+w.x)+w.y*40.)*.00018;sy+=uCalm*sin(uT*(.7+1.1*w.y)+w.x*40.)*.00055;
      r=sy<.002?vec4(0.):textureGrad(uRing,vec2(sx,min(sy,.998)),vec2(dFdx(A)/(PI-uA0)*.5,dFdx(sy)),vec2(dFdy(A)/(PI-uA0)*.5,dFdy(sy)));if(sy>.998)r=vec4(0.,0.,0.,1.);}
    return mix(t,r,mx);}
  /* light bursts out of the glass: a cylinder of thin shafts, seen from both its sides, and rays that open into the dome */
  float shaft(float a){return pow(n1(a*3.1+uT*.22)*.55+n1(a*9.7-uT*.45)*.45,2.6)*2.3+pow(n1(a*23.+uT*.8),9.)*1.9;}
  vec3 burst(vec2 q){float L=uLight;vec3 c=vec3(0.);if(L<.004||q.y<-3.||q.y>90.||abs(q.x)>60.)return c;float y=max(q.y,0.),w=1.+.17*y,s=q.x/w,H=mix(.42,3.6,clamp(L*.62,0.,1.));
    if(abs(s)<1.&&y<H*4.5){float e=sqrt(1.-s*s)*.255,p=asin(s),f=shaft(p+4.)*smoothstep(-e-.05,-e+.10,q.y),b=shaft(PI-p+4.)*smoothstep(e-.05,e+.12,q.y);float g=exp(-y/H)*smoothstep(1.,.93,abs(s));vec3 tint=mix(vec3(1.,.71,.36),mix(vec3(1.,.92,.76),uGlow,.35),n1(p*5.+9.));c+=tint*(f+b*.8)*g*.62*L;}
    float r=length(q*vec2(1.,3.1));c+=vec3(1.,.93,.80)*exp(-r*r*2.6)*1.5*L+vec3(1.,.70,.36)*exp(-r*1.5)*.75*L;
    if(L<.13)return c;float a=atan(q.y*1.35+.10,q.x),ry=pow(n1(a*7.+uT*.12)*.6+n1(a*19.-uT*.2)*.4,4.)*exp(-length(q)*.52)*smoothstep(-.35,.2,q.y);c+=mix(vec3(1.,.80,.52),uGlow,.45)*ry*1.5*L*smoothstep(.12,.7,L);return c;}
  void main(){
    vec3 d=normalize(uV*vec3(vP*uL,1.));vec2 X;vec4 H=hall(d,X);
    /* where we are on the glass, in its own radius */
    vec3 pc=vec3(d.x,d.y*uP.w-d.z*uP.z,d.y*uP.z+d.z*uP.w);vec2 Y=pc.z>.05?vec2(pc.x/pc.z/uP.x,pc.y/pc.z/uP.y):vec2(9.);vec2 pix=vec2(960.+960.*Y.x,540.-540.*Y.y),g=vec2(pix.x-959.5,866.5-pix.y)/204.5;
    float e=length(vec2(g.x,(g.y-.028)*3.86)),in1=smoothstep(1.,.985,e)*step(pc.z,9.)*step(.05,pc.z);
    vec3 fd=d;if(in1>0.)fd=normalize(d+uV*vec3(g*vec2(.020,.050)*smoothstep(.35,1.,e),0.));
    vec3 c=uOpen<1.?night(d):vec3(0.);
    /* the film goes up panel by panel, from the glass to behind your back. each one flashes, then it is a window */
    if(uOpen>.001){if(uOpen>=1.)c=film(fd)*uOn;else{vec2 pn;vec3 pm;float cnt;vec2 ar=panel(d,pn,pm,cnt);float id=h2(pn+3.1),r=acos(clamp(dot(pm,uDisc),-1.,1.))+(id-.5)*.34,fr=uOpen*3.85-.36,g0=(fr-r)*7.,k=smoothstep(0.,.55,g0);
      vec2 ed=abs(fract(ar)-.5);float fl=g0>0.?exp(-g0*1.35):0.,ln=max(smoothstep(.44,.5,ed.x),smoothstep(.44,.5,ed.y)),ah=g0>-1.6&&g0<=0.?(1.+g0/1.6)*(.05+.22*id*id):0.;
      if(k>0.)c=mix(c,film(fd)*uOn,k);c+=mix(vec3(1.,.80,.50),uGlow,.35)*(fl*(.55+.75*id)+ln*exp(-max(g0,0.)*.55)*step(0.,g0)*.34+ah);}}
    if(in1>0.&&uOpen>0.){float far;vec3 m=normalize(vec3(d.x,-d.y+.35,d.z));vec2 p=place(m,far);c=c*mix(1.,.90,in1)+soft(vec2(tri(p.x),-tri(p.y))*.5+.5,1.)*uOn*uOpen*in1*(.05+.16*smoothstep(-.3,1.,g.y*3.))+uGlow*.012*in1;}
    c+=burst(g)*(1.-.74*uFire);if(pc.z>.05&&uFire>.004){vec3 f=fire(pix);c=1.-(1.-min(c,1.))*(1.-min(f,1.))+max(c-1.,0.)+max(f-.92,0.)*.5;}
    if(pc.z>.05){float ms=mist(pix);if(ms>0.){vec3 w=vec3(1.,.90,.74)*min(ms*(.35+.55*min(uLight,1.3)),.8);c=1.-(1.-min(c,1.))*(1.-w)+max(c-1.,0.);}}
    vec2 gu=(pix-vec2(700.,480.))/vec2(520.,480.);if(pc.z>.05&&gu.x>0.&&gu.x<1.&&gu.y>.004&&gu.y<.996){vec3 rim=texture(uGlass,vec2(gu.x,gu.y*.5)).rgb;c+=rim*(1.-.7*uFire)*(.85+1.5*uLight)*mix(vec3(1.),uGlow*1.5+.25,.45*uOpen);if(uSpark>.003){float wb=sin(gu.y*17.+uT*1.7)*.010*(1.-gu.y)+sin(gu.y*39.-uT*2.9)*.004*(1.-gu.y);c+=texture(uGlass,vec2(gu.x+wb,.5+gu.y*.5)).rgb*uSpark;}}
    /* the hall is lit by the film itself, and by the glass */
    if(H.a>.003){vec2 at=vec2(clamp(d.x*.55+.5,.06,.94),clamp(.38-d.y*.25,.1,.7));vec3 lt=soft(at,3.)*uOn*uOpen;lt=lt*1.9+dot(lt,vec3(.3,.5,.2))*.75;float lum=dot(H.rgb,vec3(.3,.5,.2)),ds=length(vec2(d.x-uDisc.x,(d.y-uDisc.y)*1.2));
      vec3 st=vec3(1.,.74,.44)*uLight*(1.35*exp(-ds*2.0)+.16)+vec3(1.,.70,.40)*uSpark*.22*exp(-ds*2.6);float rim=smoothstep(.12,.62,lum)*(1.-.8*gJ);st*=1.-.62*gJ;vec3 hc=H.rgb*(vec3(.36,.40,.47)*(1.-.62*uOpen)+lt*(1.+rim*.9)+st*(1.+rim*2.2));{float hl=max(hc.r,max(hc.g,hc.b));hc*=hl>.70?(.70+.26*(1.-exp(-(hl-.70)/.26)))/hl:1.;}c=mix(c,hc,H.a);}
    /* air: a little of every light hangs in it */
    c+=soft(vec2(.5),5.)*uOn*uOpen*.022+vec3(1.,.72,.42)*uLight*.045*exp(-acos(clamp(dot(d,uDisc),-1.,1.))*1.6);
    c*=1.-.20*dot(vP*vec2(.72,.62),vP*vec2(.72,.62));{vec3 x=max(c-.80,0.);float hot=max(0.,max(c.r,max(c.g,c.b))-1.);c=min(c,.80)+.20*(1.-exp(-x/.24));c=mix(c,vec3(1.),smoothstep(0.,1.6,hot)*.85);}
    c+=(h2(gl_FragCoord.xy+fract(uT)*61.)-.5)/200.;o=vec4(c,1.);}`.replace('const vec5x=0;', '');
  /* what the wind carries: sparks and drops that leave the glass and fly past you */
  const PV = `uniform mat3 uW;uniform vec2 uL,uPx;uniform vec3 uC,uGlow;uniform float uT,uWind,uLight,uR,uN;out vec4 vC;out vec2 vQ;
  float h(float n){return fract(sin(n*91.3458)*47453.5453);}
  vec3 at(float a,vec4 r,float r5,float T){float s=a*T,ph=r.x*6.2831853,R=uR*sqrt(r.y);vec3 b=uC+vec3(cos(ph)*R,0.,sin(ph)*R*.9);float up=mix(2.5,13.,r.z*r.z),go=mix(4.,21.,r5)*(.35+uWind);
    vec3 v=vec3((r.x-.5)*go*.9,up+go*.22,-go);b+=v*s+vec3(0.,-1.1*s*s*(1.-r5),0.);b.x+=sin(s*1.7+r.w*30.)*.7*a;b.y+=sin(s*1.3+r.w*50.)*.5*a;return b;}
  void main(){float i=float(gl_InstanceID)+1.;vec4 r=vec4(h(i),h(i+.31),h(i+.57),h(i+.83));float r5=h(i+.11),T=mix(1.9,4.6,r.w),x=uT/T+r.z*7.,a=fract(x);
    vec3 p=at(a,r,r5,T)*1.,q=at(max(a-.016,0.),r,r5,T);p=transpose(uW)*p;q=transpose(uW)*q;vec2 k=vec2(float(gl_VertexID&1)*2.-1.,float(gl_VertexID>>1)*2.-1.);
    if(p.z<.6||q.z<.6){gl_Position=vec4(3.,3.,0.,1.);vC=vec4(0.);vQ=vec2(0.);return;}
    vec2 s1=p.xy/p.z/uL,s0=q.xy/q.z/uL,dr=(s1-s0)/uPx;float ln=length(dr);dr=ln>1e-4?dr/ln:vec2(0.,1.);vec2 nr=vec2(-dr.y,dr.x);float sz=mix(.035,.11,r5*r5)/p.z/uL.y/uPx.y,bl=smoothstep(7.,1.4,p.z);sz=clamp(sz,.62,26.);
    vec2 pos=mix(s0,s1,k.x*.5+.5)+(dr*k.x*sz+nr*k.y*sz)*uPx;gl_Position=vec4(pos,0.,1.);vQ=k;float tw=.45+.55*pow(.5+.5*sin(uT*(5.+9.*r.y)+i*3.),2.);
    float al=smoothstep(0.,.06,a)*smoothstep(1.,.62,a)*tw*mix(1.,.20,bl)*step(r.w*.999,uN);vC=vec4(mix(mix(vec3(1.,.66,.30),vec3(1.,.93,.80),r.y),uGlow*1.2,.35*step(.6,r.x)),al*clamp(uWind*.9+uLight*.45,0.,1.4));}`;
  const PF = `in vec4 vC;in vec2 vQ;out vec4 o;void main(){float d=dot(vQ,vQ);if(d>1.||vC.a<.004)discard;float k=(1.-d);o=vec4(vC.rgb*vC.a*k*k*1.25,0.);}`;
  return { V, SOFT, F, PV, PF };
})();
