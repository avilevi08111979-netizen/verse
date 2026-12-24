/* הדום · shaders.js · v1
   The eye sits in the exact middle of the ball, so everything is a question of direction: the film, the hall, the glass and the light. */
'use strict';
window.DomeShaders = (() => {
  const V = `in vec3 aP;out vec2 vP;void main(){vP=aP.xy;gl_Position=vec4(aP.xy,0.,1.);}`;
  /* a small soft copy of the film: the light that falls on the hall, and what the film turns into beyond its edges */
  const SOFT = `in vec2 vP;uniform sampler2D uTx;uniform vec2 uD;out vec4 o;void main(){vec2 q=vP*.5+.5;vec3 c=vec3(0.);for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++)c+=texture(uTx,q+(vec2(x,y)-.5)*uD).rgb;o=vec4(c/16.,1.);}`;
  const F = `in vec2 vP;out vec4 o;
  uniform sampler2D uHall,uGlass,uFilm,uSoft,uMid,uRing,uCrowd;uniform float uTop,uNear,uK;uniform vec3 uLow;uniform vec2 uRes;uniform float uJoy,uMist;uniform mat3 uV;uniform vec2 uL,uPx,uSway;uniform vec4 uS,uP;uniform vec3 uDisc,uGlow;uniform float uA0,uT,uOpen,uOn,uLight,uWind,uSpark,uCalm;
  const float PI=3.14159265;float gJ=0.;
  float h1(float n){return fract(sin(n*127.1)*43758.5453);}
  float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float n1(float x){float i=floor(x),f=x-i;f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
  float n2(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
  float tri(float x){x=mod(x+1.,4.);return x<2.?x-1.:3.-x;}
  vec3 soft(vec2 q,float l){return textureLod(uSoft,q,l).rgb;}
  /* the film lies on the ball itself: from the heads of the crowd, up, over the ceiling. in this lens it is never bent and never smeared, and behind it goes on as in a mirror */
  vec2 place(vec3 d){vec3 c=vec3(d.x,d.y*uS.y-d.z*uS.x,d.y*uS.x+d.z*uS.y);return (2.*c.xy/max(1.+c.z,.012)-vec2(0.,uTop))/uS.zw;}
  vec3 film(vec3 d){vec2 p=place(d),q=vec2(tri(p.x),-tri(p.y))*.4985+.5;vec2 gx=dFdx(p)*uRes*.5,gy=dFdy(p)*uRes*.5;float m=max(dot(gx,gx),dot(gy,gy));
    if(m<3.2)return texture(uFilm,q).rgb;float l=.5*log2(m)-2.;vec3 c=textureLod(uMid,q,max(l,0.)).rgb;return m<9.?mix(texture(uFilm,q).rgb,c,(m-3.2)/5.8):c;}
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
    if(px.y>372.&&(px.x<405.||px.x>1515.)){bool l=px.x<405.;vec3 f=page(px,l?vec4(0.,372.,405.,1080.):vec4(1515.,372.,1920.,1080.),l?vec4(2.,570.,302.,1094.):vec4(306.,570.,606.,1094.));float e=smoothstep(372.,392.,px.y)*(l?smoothstep(405.,392.,px.x):smoothstep(1515.,1528.,px.x));t.rgb=mix(t.rgb,f*.92,uJoy*e);}
    return t;}
  float mist(vec2 px){if(uMist<.01||px.x<400.||px.x>1520.)return 0.;float e=smoothstep(400.,520.,px.x)*smoothstep(1520.,1400.,px.x);return max(0.,page(px,vec4(400.,0.,1520.,1080.),vec4(612.,570.,1180.,1094.)).g-.03)*uMist*e;}
  /* the five people right in front of you: they breathe, their hair moves, and when the wind hits they are the filmed ones */
  vec4 near(vec2 q0){
    vec2 q=vec2(q0.x,q0.y+1.)/uNear;if(abs(q.x)>.62||q.y>.52)return vec4(0.);float un=smoothstep(-.012,.075,q.y);q.y=max(q.y,.012)-1.;vec4 t=vec4(0.);
    if(uJoy<.996&&abs(q.x)<.367&&q.y<-.66){float br=0.,ln=0.;for(int i=0;i<5;i++){float fi=float(i),x0=-.297+fi*.151,w=exp(-pow((q.x-x0)/.062,2.));br+=w*sin(uT*(1.05+.13*fi)+fi*2.1);ln+=w*(n1(uT*.16+fi*7.3)-.5);}
      vec2 p=q;float hr=smoothstep(-.95,-.80,p.y)*uCalm,nr=smoothstep(-1.,-.86,p.y);p-=nr*(uSway*vec2(1.,.6)+vec2(ln*.020,br*.0042)*uCalm);p.x+=hr*(.0010+.0040*uWind)*(sin(p.y*74.+uT*(5.+6.*uWind)+p.x*31.)+.6*sin(p.y*151.-uT*9.+p.x*83.));p.y+=hr*(.0006+.0024*uWind)*sin(p.x*97.+uT*(4.+5.*uWind));
      t=textureLod(uHall,vec2(p.x*.5+.5,.5-p.y*.5),0.);t.a*=smoothstep(.367,.361,abs(q.x));}
    if(uJoy>.004){vec2 px=vec2(960.+960.*q.x,540.-540.*q.y);if(px.y>800.&&px.x>370.&&px.x<1550.){vec4 a=vec4(370.,800.,1550.,1080.);float e=smoothstep(372.,452.,px.x)*smoothstep(1548.,1468.,px.x);vec4 f=vec4(page(px,a,vec4(2.,2.,1182.,282.)),page(px,a,vec4(2.,286.,1182.,566.)).g*e);f.rgb*=.66;gJ=uJoy*f.a;t=vec4(mix(t.rgb*t.a,f.rgb*f.a,uJoy),mix(t.a,f.a,uJoy));t.rgb/=max(t.a,.001);}else t.a*=1.-uJoy;}
    t.rgb*=un;return t;}
  /* the balconies, the crowd and the heads in front of you. beyond the picture the rows go on climbing, all the way behind your back */
  vec4 hall(vec3 d,out vec2 X){
    vec3 c=vec3(d.x,d.y*uP.w-d.z*uP.z,d.y*uP.z+d.z*uP.w);float c0=c.y,az=atan(c.x,c.z),A=abs(az),lw=uLow.x*(.314*smoothstep(uLow.y,uLow.z,A)+.192*smoothstep(uLow.z+.05,1.66,A)-.244*smoothstep(1.75,3.14,A));if(lw>0.){float hz=length(c.xz);c.y=hz*tan(min(atan(c.y,hz)+lw,1.5));}vec2 q=vec2(9.);X=vec2(9.);
    if(A<uA0){q=vec2(c.x/c.z/uP.x,c.y/c.z/uP.y);X=q;
      float cr=smoothstep(.50,.60,abs(q.x))*uCalm*(1.-uJoy);if(cr>0.){vec2 g=floor(q*vec2(84.,40.)),r=vec2(h2(g),h2(g+7.7));q+=cr*vec2(sin(uT*(.35+r.x)+r.y*40.)*.0011,sin(uT*(.7+1.1*r.y)+r.x*40.)*.0019);}
    }
    vec4 t=vec4(0.),r=vec4(0.);float mx=smoothstep(uA0-.075,uA0-.005,A);
    if(mx<1.){vec2 u=vec2(q.x*.5+.5,.5-q.y*.5);float un=smoothstep(1.05,1.0,u.y);u.y=min(u.y,.995);t=texture(uHall,u);if(u.y>.80&&abs(u.x-.5)<.196)t.a=0.;if(uJoy>.004)t=joy(vec2(u.x*1920.,u.y*1080.),t);t.a=max(t.a,1.-un);t.rgb*=un;}
    if(mx>0.){float el=atan(c.y,length(c.xz))/mix(uK,1.,smoothstep(uA0,uA0+1.1,A)),sx=(.02941+.97059*(A-uA0)/(PI-uA0))*.5,sy=(.837758-el)/1.605703;if(az<0.)sx=1.-sx;vec2 g=floor(vec2(sx*300.,sy*96.)),w=vec2(h2(g),h2(g+3.3));sx+=uCalm*sin(uT*(.35+w.x)+w.y*40.)*.00018;sy+=uCalm*sin(uT*(.7+1.1*w.y)+w.x*40.)*.00055;
      r=sy<.002?vec4(0.):textureGrad(uRing,vec2(sx,min(sy,.998)),vec2(dFdx(A)/(PI-uA0)*.5,dFdx(sy)),vec2(dFdy(A)/(PI-uA0)*.5,dFdy(sy)));if(sy>.998)r=vec4(0.,0.,0.,1.);}
    t=mix(t,r,mx);if(A<1.35){vec4 n=near(vec2(c.x/c.z/uP.x,c0/c.z/uP.y));t=vec4(mix(t.rgb*t.a,n.rgb,n.a)/max(mix(t.a,1.,n.a),.001),mix(t.a,1.,n.a));}return t;}
  /* one flash of light where you touched: a glow and thin rays that open into the ball */
  vec3 burst(vec2 q){float L=uLight;vec3 c=vec3(0.);if(L<.004||q.y<-3.||q.y>90.||abs(q.x)>60.)return c;float r=length(q*vec2(1.,1.25));c+=vec3(1.,.93,.80)*exp(-r*r*2.6)*1.5*L+vec3(1.,.70,.36)*exp(-r*1.5)*.75*L;
    if(L<.13)return c;float a=atan(q.y*1.35+.10,q.x),ry=pow(n1(a*7.+uT*.12)*.6+n1(a*19.-uT*.2)*.4,4.)*exp(-length(q)*.52)*smoothstep(-.35,.2,q.y);c+=mix(vec3(1.,.80,.52),uGlow,.45)*ry*1.5*L*smoothstep(.12,.7,L);return c;}
  void main(){
    vec2 sp=vP*uL;float sq=dot(sp,sp)*.25;vec3 d=uV*(vec3(sp,1.-sq)/(1.+sq));vec2 X;vec4 H=hall(d,X);
    /* where we are, seen from the first light */
    vec3 pc=vec3(d.x,d.y*uP.w-d.z*uP.z,d.y*uP.z+d.z*uP.w);vec2 Y=pc.z>.05?vec2(pc.x/pc.z/uP.x,pc.y/pc.z/uP.y):vec2(9.);vec2 pix=vec2(960.+960.*Y.x,540.-540.*Y.y),g=vec2(pix.x-959.5,866.5-pix.y)/204.5;
    vec3 c=uOpen<1.?night(d):vec3(0.);
    /* the film goes up panel by panel, from the first light to behind your back. each one flashes, then it is a window */
    if(uOpen>.001){if(uOpen>=1.)c=film(d)*uOn;else{vec2 pn;vec3 pm;float cnt;vec2 ar=panel(d,pn,pm,cnt);float id=h2(pn+3.1),r=acos(clamp(dot(pm,uDisc),-1.,1.))+(id-.5)*.34,fr=uOpen*3.85-.36,g0=(fr-r)*7.,k=smoothstep(0.,.55,g0);
      vec2 ed=abs(fract(ar)-.5);float fl=g0>0.?exp(-g0*1.35):0.,ln=max(smoothstep(.44,.5,ed.x),smoothstep(.44,.5,ed.y)),ah=g0>-1.6&&g0<=0.?(1.+g0/1.6)*(.05+.22*id*id):0.;
      if(k>0.)c=mix(c,film(d)*uOn,k);c+=mix(vec3(1.,.80,.50),uGlow,.35)*(fl*(.55+.75*id)+ln*exp(-max(g0,0.)*.55)*step(0.,g0)*.34+ah);}}
    c+=burst(g);
    if(pc.z>.05){float ms=mist(pix);if(ms>0.){vec3 w=vec3(1.,.90,.74)*min(ms*(.35+.55*min(uLight,1.3)),.8);c=1.-(1.-min(c,1.))*(1.-w)+max(c-1.,0.);}}
    if(uSpark>.003&&pc.z>.05){vec2 gu=(pix-vec2(700.,480.))/vec2(520.,480.);if(gu.x>0.&&gu.x<1.&&gu.y>.004&&gu.y<.996){float wb=sin(gu.y*17.+uT*1.7)*.010*(1.-gu.y)+sin(gu.y*39.-uT*2.9)*.004*(1.-gu.y);c+=texture(uGlass,vec2(gu.x+wb,.5+gu.y*.5)).rgb*uSpark;}}
    /* the hall is lit by the film itself */
    if(H.a>.003){vec2 at=vec2(clamp(d.x*.55+.5,.06,.94),clamp(.38-d.y*.25,.1,.7));vec3 lt=soft(at,3.)*uOn*uOpen;lt=lt*1.9+dot(lt,vec3(.3,.5,.2))*.75;float lum=dot(H.rgb,vec3(.3,.5,.2));H.rgb=mix(H.rgb,vec3(lum)*1.12,smoothstep(.05,.30,lum)*.90*uOpen);float ds=length(vec2(d.x-uDisc.x,(d.y-uDisc.y)*1.2));
      vec3 st=vec3(1.,.74,.44)*uLight*(1.35*exp(-ds*2.0)+.16)+vec3(1.,.70,.40)*uSpark*.22*exp(-ds*2.6);float rim=smoothstep(.12,.62,lum)*(1.-.8*gJ);st*=1.-.62*gJ;vec3 hc=H.rgb*(vec3(.60,.62,.68)*(1.-.77*uOpen)+lt*(1.+rim*.9)+st*(1.+rim*2.2));{float hl=max(hc.r,max(hc.g,hc.b));hc*=hl>.70?(.70+.26*(1.-exp(-(hl-.70)/.26)))/hl:1.;}c=mix(c,hc,H.a);}
    /* air: a little of every light hangs in it */
    c+=soft(vec2(.5),5.)*uOn*uOpen*.022+vec3(1.,.72,.42)*uLight*.045*exp(-acos(clamp(dot(d,uDisc),-1.,1.))*1.6);
    c*=1.-.10*dot(vP*vec2(.72,.62),vP*vec2(.72,.62));{vec3 x=max(c-.80,0.);float hot=max(0.,max(c.r,max(c.g,c.b))-1.);c=min(c,.80)+.20*(1.-exp(-x/.24));c=mix(c,vec3(1.),smoothstep(0.,1.6,hot)*.85);}
    c+=(h2(gl_FragCoord.xy+fract(uT)*61.)-.5)/200.;o=vec4(c,1.);}`.replace('', '');
  /* what the wind carries: sparks that leave the light and fly past you */
  const PV = `uniform mat3 uW;uniform vec2 uL,uPx;uniform vec3 uC,uGlow;uniform float uT,uWind,uLight,uR,uN;out vec4 vC;out vec2 vQ;
  float h(float n){return fract(sin(n*91.3458)*47453.5453);}
  vec3 at(float a,vec4 r,float r5,float T){float s=a*T,ph=r.x*6.2831853,R=uR*sqrt(r.y);vec3 b=uC+vec3(cos(ph)*R,0.,sin(ph)*R*.9);float up=mix(2.5,13.,r.z*r.z),go=mix(4.,21.,r5)*(.35+uWind);
    vec3 v=vec3((r.x-.5)*go*.9,up+go*.22,-go);b+=v*s+vec3(0.,-1.1*s*s*(1.-r5),0.);b.x+=sin(s*1.7+r.w*30.)*.7*a;b.y+=sin(s*1.3+r.w*50.)*.5*a;return b;}
  void main(){float i=float(gl_InstanceID)+1.;vec4 r=vec4(h(i),h(i+.31),h(i+.57),h(i+.83));float r5=h(i+.11),T=mix(1.9,4.6,r.w),x=uT/T+r.z*7.,a=fract(x);
    vec3 p=at(a,r,r5,T)*1.,q=at(max(a-.016,0.),r,r5,T);p=transpose(uW)*p;q=transpose(uW)*q;vec2 k=vec2(float(gl_VertexID&1)*2.-1.,float(gl_VertexID>>1)*2.-1.);
    float lp=length(p),lq=length(q);if(lp<.6||lq<.6||p.z<-.55*lp||q.z<-.55*lq){gl_Position=vec4(3.,3.,0.,1.);vC=vec4(0.);vQ=vec2(0.);return;}
    vec2 s1=2.*p.xy/(lp+p.z)/uL,s0=2.*q.xy/(lq+q.z)/uL,dr=(s1-s0)/uPx;float ln=length(dr);dr=ln>1e-4?dr/ln:vec2(0.,1.);vec2 nr=vec2(-dr.y,dr.x);float sz=mix(.035,.11,r5*r5)/lp/uL.y/uPx.y,bl=smoothstep(7.,1.4,lp);sz=clamp(sz,.62,26.);
    vec2 pos=mix(s0,s1,k.x*.5+.5)+(dr*k.x*sz+nr*k.y*sz)*uPx;gl_Position=vec4(pos,0.,1.);vQ=k;float tw=.45+.55*pow(.5+.5*sin(uT*(5.+9.*r.y)+i*3.),2.);
    float al=smoothstep(0.,.06,a)*smoothstep(1.,.62,a)*tw*mix(1.,.20,bl)*step(r.w*.999,uN);vC=vec4(mix(mix(vec3(1.,.66,.30),vec3(1.,.93,.80),r.y),uGlow*1.2,.35*step(.6,r.x)),al*clamp(uWind*.9+uLight*.45,0.,1.4));}`;
  const PF = `in vec4 vC;in vec2 vQ;out vec4 o;void main(){float d=dot(vQ,vQ);if(d>1.||vC.a<.004)discard;float k=(1.-d);o=vec4(vC.rgb*vC.a*k*k*1.25,0.);}`;
  return { V, SOFT, F, PV, PF };
})();
