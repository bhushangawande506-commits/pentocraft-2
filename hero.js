// Pictures further down wait, so the opening gets the whole connection first
{
const small=matchMedia('(max-width:760px)').matches,wait=[...document.querySelectorAll('img[data-src]')];let open=false;
const take=i=>{if(!i.dataset.src)return Promise.resolve();const s=small&&i.dataset.m||i.dataset.src;delete i.dataset.src;return new Promise(r=>{i.onload=i.onerror=r;i.src=s})};
// after the opening is ready: in page order, two at a time
window.restOfPage=()=>{if(open)return;open=true;const q=[...wait],go=()=>{const i=q.shift();if(i)take(i).then(go)};go();go()};
setTimeout(restOfPage,12000);
// a visitor who scrolls sooner gets the next pictures at once
const near=()=>{const v=innerHeight;let left=0;wait.forEach(i=>{if(!i.dataset.src)return;const b=(i.closest('#film')||i.closest('#pin')||i).getBoundingClientRect();if(b.top<v*2&&b.bottom>-v&&scrollY>20)take(i);else left++});if(!left)removeEventListener('scroll',near)};
addEventListener('scroll',near,{passive:true});
}
// Homepage opening. Needs hero.css and the pictures in images/hero
{
const $=i=>document.getElementById(i),room=$('h-room'),cv=$('h-gl'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,clock=()=>window.__t??performance.now()/1000;
const cl=x=>x<0?0:x>1?1:x,mix=(a,b,k)=>a+(b-a)*k,ss=x=>(x=cl(x),x*x*(3-2*x)),expo=x=>x>=1?1:x<=0?0:1-2**(-9*x);
const P=[['Saffron','#e8930f','House painting in Pune, by people with 30+ years in paint.'],['Emerald','#158763','Fresh in the morning, deep by lamplight.'],['Cobalt','#3a70cd','Cool and quiet, even in May.'],['Wine','#b02c4a','For the room where everyone ends up after dinner.']];
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),C=P.map(p=>rgb(p[1])),T=[...document.querySelectorAll('.h-t')];
$('h-chips').innerHTML=P.map(([n,c])=>`<button type="button" aria-label="${n}" aria-pressed="false"><i style="background:${c}"></i></button>`).join('');
const chips=[...$('h-chips').children];
// one headline at a time: the old one leaves completely, only then does the next one rise
let sayT=0,saying=-1;const say=k=>{if(k===saying)return;saying=k;clearTimeout(sayT);let busy=false;T.forEach(e=>{if(e.classList.contains('on')){e.classList.replace('on','off');busy=true}});
 const up=()=>T.forEach((e,i)=>{if(i===k){e.classList.add('cut');e.classList.remove('off');e.offsetWidth;e.classList.remove('cut');e.offsetWidth;e.classList.add('on')}else{e.classList.add('cut');e.classList.remove('off','on');e.offsetWidth;e.classList.remove('cut')}});
 if(k<0)return;busy||performance.now()<outAt+430?sayT=setTimeout(up,440):up();if(busy)outAt=performance.now()};let outAt=-1e9;
const label=i=>{$('h-name').textContent=P[i][0];$('h-line').textContent=P[i][2];chips.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));$('h-s').classList.remove('dull');};


// the room is measured from the photo: one unit is the distance to the back wall
const VS=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0,1);}`;
const FS=`#version 300 es
precision highp float;
uniform vec2 uR,uO;uniform float uEnd,uBusy,uNear;uniform float uS,uT,uA,uF,uW,uFlat,uFit,uBall,uSeed;uniform vec3 uC,uCa,uCb,uCn,uOff;uniform vec2 uPan,uHit;uniform vec4 uB[5];uniform vec4 uBound;
uniform sampler2D tN,tR,tS,t0,t1,t2;out vec4 o;
const vec2 VP=vec2(997.,786.);const float F=1600.;const float X0=-.5244,X1=.525,Y0=-.4088,Y1=.06;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return textureLod(tN,(i+f+.5)/128.,0.).r;}
float fb(vec2 p){return ns(p)*.55+ns(p*2.1+7.)*.28+ns(p*4.3+3.)*.17;}
// how far the wet edge has travelled past a point on the wall
float front(vec2 q){if(uF<=0.)return -1.;vec2 e=q-uHit;float g=min(uF*3.,1.),s=ns(vec2(q.x*40.+uSeed,1.5));if(e.y>0.)e.y/=1.+.75*g*smoothstep(.45,1.,s);float d=length(e);if(d<uF-.2-.02*g)return min(uF-d,1.);if(d>uF*1.3+.32)return -1.;
 float f=uF-d+(fb(q*6.+uSeed)-.5)*.26*g+(ns(q*21.+uSeed)-.5)*.035*g;
 // loose drops, two sizes, scattered
 for(int i=0;i<2;i++){float z=i==0?11.:27.;vec2 c=q*z+float(i)*4.7,ic=floor(c);float r=h1(ic+uSeed);vec2 m=(ic+.2+.6*vec2(h1(ic+3.1+uSeed),h1(ic+8.7+uSeed))-float(i)*4.7)/z;float md=length(m-uHit);
  float on=smoothstep(0.,.05,uF*1.22+.04-md);if(r>(i==0?.8:.8)&&on>0.){float rr=(i==0?.006+.013*h1(ic+5.5):.003+.005*h1(ic+5.5))*on;f=max(f,rr-length((q-m)*vec2(1.,.86+.2*r)));}}
 return f;}
vec3 shade(vec3 c,vec2 q){vec2 m=texture(tS,vec2((q.x-X0)/(X1-X0),(q.y-Y0)/(Y1-Y0))).rg;m*=vec2(.66,.9*(1.-uFlat))*(1.-uEnd);return mix(c*(1.-m.r),vec3(1),m.g);}
vec3 photo(vec3 p){return texture(tR,(VP+F*p.xy/max(p.z,.05))/vec2(2000.,1333.)).rgb;}
vec3 wall(vec2 q){vec3 c=uA>.5?shade(uCa,q):photo(vec3(q,1.));float f=uBusy<.5?-1.:front(q);
 if(f>-.03){float w=fwidth(q.x)*1.2+.0008;vec3 n=shade(uCb,q);
  if(uW>0.&&f<.09&&f>0.){vec2 e=vec2(.004,0);float H=smoothstep(0.,.05,f);vec2 g=vec2(smoothstep(0.,.05,front(q+e.xy))-H,smoothstep(0.,.05,front(q+e.yx))-H)/.004;
   vec3 N=normalize(vec3(-g*.035,-1.));float sp=pow(max(dot(N,normalize(vec3(.5,-.65,-.75))),0.),26.);n=n*(1.+.22*dot(N.xy,vec2(.5,-.8))*uW)+sp*.55*uW;}
  c=mix(c,n,smoothstep(0.,w,f));}return c;}
vec4 spr(int i,vec2 px){vec4 r=i==0?vec4(604,694,1406,976):i==1?vec4(348,416,614,959):vec4(1388,526,1514,958);vec2 b=vec2(i==0?1000.:i==1?1000.:1000.,i==0?968.:950.);px=(px-b)/uFit+b;vec2 u=(px-r.xy)/(r.zw-r.xy);
 if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return vec4(0);vec4 c=i==0?texture(t0,u):i==1?texture(t1,u):texture(t2,u);return c;}
const vec3 Z=vec3(.527,.585,.592);
vec4 item(int i,vec3 O,vec3 D){float t=(Z[i]-O.z)/D.z;if(t<=0.)return vec4(0);vec3 p=O+D*t;p.x-=uOff[i];vec4 c=spr(i,VP+F*p.xy/Z[i]);if(c.a<.004)return vec4(0);float P0=max(uA,smoothstep(.1,1.,uF));vec3 tint=mix(uCa,uCb,uA>.5?smoothstep(.1,1.,uF):1.);float low=smoothstep(-.02,.062,p.y);c.rgb*=mix(vec3(1.02),tint*.75+.5,P0*(.2+.22*low))*(1.-.2*low);return c;}
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float sdf(vec3 p){float d=1e3;float k=uBound.w*.2;for(int i=0;i<5;i++)if(uB[i].w>.0005)d=sm(d,length(p-uB[i].xyz)-uB[i].w,k);float q=4.6/uBound.w;return d+sin(p.x*q+uT*1.7)*sin(p.y*q*1.1+uT*1.3)*sin(p.z*q+uT)*uBound.w*.014;}
vec3 env(vec3 p,vec3 d){vec3 c;if(d.z>0.){float tx=d.x>0.?(X1-p.x)/d.x:(X0-p.x)/d.x,ty=d.y>0.?(Y1-p.y)/d.y:(Y0-p.y)/d.y,tz=(1.-p.z)/d.z,t=min(tx,min(ty,tz));vec3 q=p+d*t;c=textureLod(tR,(VP+F*q.xy/max(q.z,.2))/vec2(2000.,1333.),4.).rgb;if(t==tz)c=mix(c,uCa*.8,uA);}
 else c=mix(vec3(.52),vec3(.2),smoothstep(-.4,.7,d.y));
 // light of the two windows, with their bars
 vec2 w=vec2(d.z*1.25+.12,d.y*1.25+.32);vec2 a=smoothstep(.52,.46,abs(w));vec2 g=abs(fract(w*2.)-.5);float bar=smoothstep(.02,.06,min(g.x,g.y));c+=a.x*a.y*bar*step(.35,abs(d.x))*1.5;
 c+=.35*smoothstep(.75,1.,-d.y);return c;}
void main(){vec2 fc=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y),px=fc/uS+uO,s=(px-VP)/F;
 if(uNear>.5){o=vec4(wall(uC.xy+vec2(s-uPan)*(1.-uC.z))+(h1(fc+.37)-.5)/160.,1);return;}
 vec3 O=uC,D=vec3(s-uPan,1.);
 float tx=D.x>0.?(X1-O.x)/D.x:(X0-O.x)/D.x,ty=D.y>0.?(Y1-O.y)/D.y:(Y0-O.y)/D.y,tz=1.-O.z,t=min(tx,min(ty,tz));vec3 p=O+D*t,c;
 float P0=max(uA,smoothstep(.1,1.,uF));vec3 tint=mix(uCa,uCb,uA>.5?smoothstep(.1,1.,uF):1.);
 if(t==tz)c=wall(p.xy);
 else{c=photo(p);
  if(t==ty&&D.y>0.){vec3 r=vec3(D.x,-D.y,1.);vec2 q=p.xy+r.xy*(1.-p.z);float k=smoothstep(-.06,.16,uF-length(q-uHit));vec3 w=mix(uCa,uCb,k);float a=mix(uA,1.,k)*exp(-(1.-p.z)*2.)*.62;c*=mix(vec3(1),w*1.0+.14,a*(1.-uFlat));
   if(p.z>.28&&p.z<.8&&uOff[0]>-1.)for(int i=0;i<3;i++){float zs=Z[i];vec2 hw=i==0?vec2(.135*uFit,.03):i==1?vec2(.022,.022):vec2(.02,.018);float cx=i==0?.001:((i==1?481.:1451.)-1000.)*uFit/F*zs+.001;cx+=uOff[i];
    vec2 e=vec2(max(abs(p.x-cx)-hw.x*.86,0.)/(hw.y*.9),(p.z-zs-.012)/(hw.y*1.25));float sh=exp(-dot(e,e))*.68;vec2 e2=vec2(max(abs(p.x-cx)-hw.x*.8,0.)/(hw.y*3.6),(p.z-zs)/(hw.y*3.6));sh+=exp(-dot(e2,e2))*.34;c*=1.-sh;
    if(p.z<zs){vec3 m=p+r*(zs-p.z);m.x-=uOff[i];vec4 v=spr(i,VP+F*m.xy/zs);float f=.2*exp(-(zs-p.z)*7.);c=mix(c,v.rgb/max(v.a,.01),v.a*f);}}
   if(uBall>0.){vec3 b=uBound.xyz;float R=uBound.w;vec2 e=(p.xz-b.xz)/(R*1.5);float g=exp(-dot(e,e));c=mix(c,c*(uCn*.55+.12),g*.62*uBall);vec3 rd=normalize(r),ob=b-p;float u=dot(ob,rd),d=length(ob-rd*u);if(u>0.)c=mix(c,uCn*.9,smoothstep(R*1.1,R*.55,d)*.34*uBall);}
  }else{float a=P0*.3*exp(-(1.-p.z)*9.);c*=mix(vec3(1),tint*1.2+.25,a);}}
 float zb=9.;vec3 cb=vec3(0);float ab=0.;
 if(uBall>0.){vec3 d=normalize(D),ob=uBound.xyz-O;float u=dot(ob,d),m=length(ob-d*u),R=uBound.w*1.9;
  if(m<R&&u>0.){float a=max(u-sqrt(R*R-m*m),0.),en=u+R,mn=1.;float px1=1./(F*uS);bool hit=false;
   for(int i=0;i<44;i++){float q=sdf(O+d*a);mn=min(mn,q/a);if(q<.00025*a+.00004){hit=true;break;}a+=q*.92;if(a>en)break;}
   ab=hit?1.:smoothstep(px1*1.6,0.,mn);
   if(ab>0.){if(!hit)a=u;vec3 q=O+d*a;vec2 e=vec2(1,-1)*uBound.w*.02;vec3 N=normalize(e.xyy*sdf(q+e.xyy)+e.yyx*sdf(q+e.yyx)+e.yxy*sdf(q+e.yxy)+e.xxx*sdf(q+e.xxx));
    float nv=max(dot(N,-d),0.),fr=(.04+.6*pow(1.-nv,4.))*(hit?1.:.0);float lit=.5+.5*dot(N,normalize(vec3(.45,-.8,-.4)));vec3 base=uCn*(.42+.86*lit*lit)+uCn*uCn*.22*(1.-lit);
    base+=vec3(.5,.5,.47)*uCn*.35*max(N.y,0.);vec3 E=env(q,reflect(d,N));cb=mix(base,E,fr)+max(E-1.,0.)*.55;cb=cb/(1.+max(max(cb.r,max(cb.g,cb.b))-1.,0.)*.6);zb=q.z;}}}
 bool done=false;for(int j=2;j>=0;j--){if(!done&&zb>Z[j]){c=mix(c,cb,ab);done=true;}vec4 v=item(j,O,D);c=v.rgb+c*(1.-v.a);}if(!done)c=mix(c,cb,ab);
 c+=(h1(fc+.37)-.5)/255.*1.6;o=vec4(c,1);}`;

const gl=cv.getContext('webgl2',{antialias:false,alpha:false,preserveDrawingBuffer:false,powerPreference:'high-performance'});
const load=s=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=s});
let U,ready=false,dead=false;const lost=()=>{if(dead)return;dead=true;setTimeout(restOfPage,1500);cv.remove();$('film').classList.add('still');dispatchEvent(new Event('resize'));cur=0;room.querySelector('img').src=window.HERO_IMG?.still||'images/hero/still.webp';label(0);say(1);chips.forEach(b=>b.disabled=true);$('h-hint').classList.remove('on')};
const boot=async()=>{const im=await Promise.all(['room','shade','sofa','plant','lamp'].map(n=>load(window.HERO_IMG?.[n]||'images/hero/'+n+'.webp')));
 const pr=gl.createProgram();for(const[k,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const h=gl.createShader(k);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(pr,h)}
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(pr,'a'),2,gl.FLOAT,false,0,0);
 U=n=>U[n]??=gl.getUniformLocation(pr,n);
 gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
 im.forEach((i,k)=>{gl.activeTexture(gl.TEXTURE0+k);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,k===1?gl.LINEAR:gl.LINEAR_MIPMAP_LINEAR);for(const w of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE);gl.uniform1i(U(['tR','tS','t0','t1','t2'][k]),k)});
 {const n=new Uint8Array(128*128);let a=7;for(let i=0;i<n.length;i++){a=(a*1103515245+12345)%2147483648;n[i]=a>>>16}gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,128,128,0,gl.RED,gl.UNSIGNED_BYTE,n);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.uniform1i(U('tN'),5)}
 ready=true;restOfPage();cv.addEventListener('webglcontextlost',e=>{e.preventDefault();lost()})};

// size, kept light: fewer pixels if the phone cannot keep up
let stale=false;let W=1,H=1,S=1,OX=0,OY=0,q=1,phone=false;
let HF=1;const fit=()=>{W=room.clientWidth;HF=room.clientHeight;H=HF-$('h-cap').offsetHeight;phone=innerWidth<=760;S=Math.max(W/2000,H/1333)*(phone?1.12:1.03);OX=997-W/2/S;OY=phone?36:(1333-H/S)*.24;const d=Math.min(devicePixelRatio||1,2,Math.sqrt(1.15e6/(W*HF)))*q;const w=Math.round(W*d),h=Math.round(HF*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}};
addEventListener('resize',()=>stale=true);fit();

const t0=clock();let last=t0,cur=-1,nxt=0,uA=0,ca=C[0],cb=C[0],hit=[0,-.15],seed=3.7,imp=-9,throwAt=-9,born=t0+.35,home0=1e9,auto=t0+3.4,sayAt=0,sayK=-1,touched=false,held=false;
const ptr={x:0,y:0,on:false},cam={x:0,y:0,vx:0,vy:0};let tilt=null;
const B=[...Array(5)].map((_,i)=>({p:[0,-.02,.45],v:[0,0,0],s:[0,0,0],k:[95,62,48,74,38][i],r:[1.12,.6,.5,.2,.13][i]}));
// where the paint floats: large in the bare room, smaller above the sofa once there is one
const place=()=>{const phone=W/S<1250;const h=ss((clock()-home0)/1.2),big=h<.5;const z=big?.42:.4,px=big?997:phone?1010:1560,py=big?(phone?800:770):(phone?628:430);if(!big&&phone&&H<470){const z=.3;return{z,x:(790-997)/1600*z,y:(1040-786)/1600*z,r:46/1600*z}}return{z,x:(px-997)/1600*z,y:(py-786)/1600*z,r:(big?(phone?88:104):(phone?50:74))/1600*z}};
let at=place();
const toWall=(x,y)=>{const sx=(x/S+OX-997)/1600,sy=(y/S+OY-786)/1600;return[Math.max(-.47,Math.min(.47,sx)),Math.max(-.36,Math.min(0,sy))]};
const free=()=>clock()>born+.75&&throwAt<0;
const fling=(x,y,i=nxt)=>{if(calm||!ready){paint(i);return}if(!free())return false;nxt=i;hit2=toWall(x,y);throwAt=clock();B.forEach(b=>b.s=[...b.p]);$('h-hint').classList.remove('on');if(cur<0)say(-1);return true};let hit2=[0,0];
const land=()=>{const t=clock(),first=cur<0;if(cur>=0){uA=1;ca=C[cur]}cb=C[nxt];cur=nxt;hit=hit2;seed=(seed*1.7+2.3)%19;imp=t;label(cur);if(first)home0=t+.8;sayK=cur+1;sayAt=t+(first?1.5:.45);nxt=(cur+1)%4;auto=t+(touched?9:5.5)};
const paint=i=>{cur=i;uA=1;ca=cb=C[i];imp=-9;home0=-9;label(i);say(i+1);nxt=(i+1)%4};
room.addEventListener('pointermove',e=>{const r=room.getBoundingClientRect();ptr.x=e.clientX-r.left;ptr.y=e.clientY-r.top;ptr.on=true});
room.addEventListener('pointerdown',e=>{const r=room.getBoundingClientRect();ptr.x=e.clientX-r.left;ptr.y=e.clientY-r.top;ptr.on=held=true});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{held=false;if(e.pointerType!=='mouse')ptr.on=false});
room.addEventListener('pointerleave',()=>ptr.on=false);
room.addEventListener('click',e=>{const r=room.getBoundingClientRect();touched=true;want=[e.clientX-r.left,e.clientY-r.top,nxt]});let want=null;
chips.forEach((b,i)=>b.onclick=()=>{if(i===cur)return;touched=true;want=[W*(.3+.13*i),H*.36,i]});
addEventListener('deviceorientation',e=>{if(e.gamma==null)return;tilt??=[e.gamma,e.beta];tilt[0]+=(e.gamma-tilt[0])*.01;tilt[1]+=(e.beta-tilt[1])*.01;tilt.x=Math.max(-1,Math.min(1,(e.gamma-tilt[0])/16));tilt.y=Math.max(-1,Math.min(1,(e.beta-tilt[1])/18))});

const step=(t,dt)=>{// camera follows the hand with a soft spring
 let gx=Math.sin(t*.42)*.28,gy=Math.sin(t*.31+1)*.22;if(ptr.on){gx=(ptr.x/W-.5)*2;gy=(ptr.y/H-.5)*2}else if(tilt?.x!=null){gx+=tilt.x;gy+=tilt.y}
 const k=ptr.on?26:9,d=2*Math.sqrt(k);cam.vx+=((gx-cam.x)*k-cam.vx*d)*dt;cam.vy+=((gy-cam.y)*k-cam.vy*d)*dt;cam.x+=cam.vx*dt;cam.y+=cam.vy*dt;
 if(throwAt>=0)return;const h=place();let tx=h.x,ty=h.y;if(ptr.on){const f=1600/h.z,x=(ptr.x/S+OX-997)/f,y=(ptr.y/S+OY-786)/f,g=held?.8:.22;tx+=(x-tx)*g;ty+=(y-ty)*g}
 ty+=Math.sin(t*1.25)*h.r*.16;ty=Math.min(ty,.06-h.r*1.15);at=h;
 B.forEach((b,i)=>{const a=t*(.75+i*.13)+i*1.9,o=i?h.r*(i<3?.34+.1*Math.sin(t*.9+i*2):1.72+.14*Math.sin(t*.7+i*2)):0,g=[tx+Math.cos(a)*o,ty+Math.sin(a*1.13)*o*.85,h.z+Math.sin(a*.8+i)*o*.6],c=2*Math.sqrt(b.k)*.5;for(let j=0;j<3;j++){b.v[j]+=((g[j]-b.p[j])*b.k-b.v[j]*c)*dt;b.p[j]+=b.v[j]*dt}})};
const FLY=.62;let gone2=false,zp=0,hb=null,gone=false,kept='',slow=0,cnt=0,sp=0;const stars=[...document.querySelectorAll('.h-stars i')],facts=[...document.querySelectorAll('.h-fact')],SPAN=[[.42,.85,1.4,1.72],[1.72,2.05,2.55,2.87],[2.87,3.15,9,9]];
const draw=()=>{if(stale){stale=false;fit()}const t=clock(),dt=Math.min(t-last,.06);const raw=t-last;last=t;
 for(let n=Math.ceil(dt/.008),i=0;i<n;i++)step(t-dt+dt*(i+1)/n,dt/n);
 const p=0,sc=cl(p/1.1),go=ss(sc);
 if(throwAt>=0&&t>throwAt+FLY){if(imp<throwAt)land();if(t>throwAt+FLY+.3){throwAt=-1;born=t+1.1;const h=place();B.forEach(b=>{b.p=[h.x,h.y,h.z];b.v=[0,0,0]})}}
 if(p>1.15&&cur<0)paint(nxt);if(p>.25)want=null;if(want&&throwAt<0&&free()){fling(...want);want=null}
 if(cur<0&&sc>.02&&throwAt<0){if(free())fling(W*.5,H*.4)}else if(!calm&&t>auto&&throwAt<0&&sc<.05&&!held&&!document.hidden)fling(W*(cur<0?.5:.2+.6*Math.abs(Math.sin(seed*9))),H*(cur<0?.42:.36));
 if(sayAt&&t>sayAt){say(sayK);sayAt=0}
 // balls to the shader
 const grow=ss((t-born)/.9),gz=grow*(1+.12*Math.sin(cl((t-born)/1.2)*Math.PI*3)*(1-cl((t-born)/1.2))),A=new Float32Array(20);let c=[0,0,0],m=0;
 B.forEach((b,i)=>{let r=at.r*b.r*(i?.95:.86)*gz,p=b.p;if(throwAt>=0){const u=cl((t-throwAt-i*.035)/(FLY-.1)),e=u*u*(1.7-.7*u),back=Math.sin(cl(u/.42)*Math.PI)*.05;p=[mix(b.s[0],hit2[0]*1.0,e),mix(b.s[1],hit2[1],e)-Math.sin(u*Math.PI)*.035,mix(b.s[2],1,e)-back*(1-u)];r=at.r*b.r*.9*(1+e*.9)*(1-ss((u-.9)/.1))}
  A.set([...p,r],i*4);const w=r+1e-6;c=c.map((v,j)=>v+p[j]*w);m+=w});c=c.map(v=>v/m);let R=0;B.forEach((b,i)=>{if(A[i*4+3]>1e-4)R=Math.max(R,Math.hypot(...c.map((v,j)=>v-A[i*4+j]))+A[i*4+3])});
 const ball=(R>1e-4&&t>born||throwAt>=0&&R>1e-4)?1-ss(sc*5):0;
 const key=p>=1.1&&cur>=0&&t-imp>2.6?p+'|'+cur+'|'+cv.width:'';if(key&&key===kept)return;kept=key;
 gl.viewport(0,0,cv.width,cv.height);const f1=(n,v)=>gl.uniform1f(U(n),v),f2=(n,a,b)=>gl.uniform2f(U(n),a,b),f3=(n,v)=>gl.uniform3f(U(n),...v);
 const el=t-imp,amp=1-go,kick=imp>0&&el<1?Math.exp(-el*7)*Math.sin(el*30)*.014*amp:0,zx=-cam.x*.0+cam.x*.058*amp,zy=cam.y*.022*amp,z=.035+go*.6+kick;
 f2('uR',cv.width,cv.height);f2('uO',OX,OY);f1('uS',S*cv.width/W);f1('uT',t%600);f3('uC',[zx,zy-(phone?.19:.18)*ss(sc*1.7),z]);f2('uPan',zx/.78,zy/.78-ss(sc*1.4)*.0+go*(OY+HF/S/2-786)/1600);
 const ft=cl(el/2.5),fr=imp<0&&cur>=0?9:cur<0?0:(ft>=1?9:1.75*(1-(1-ft)**1.9));if(p>1.3&&cur>=0){// past the sofa the scroll itself pours the paint, forwards and back
  const two=p>2.4,k=cl((p-(two?2.4:1.3))/.82),c=cur+(two?1:0);f1('uF',k<=0||k>=1?0:.02+1.15*k**1.75);f1('uW',1-ss((k-.9)/.1)*.999);f1('uBusy',k<=0||k>=1?0:1);f1('uA',1);f3('uCa',C[(k>=1?c+1:c)%4]);f3('uCb',C[(c+1)%4]);f2('uHit',two?-.07:.06,two?-.1:-.25);f1('uSeed',two?11.3:5.9)
 }else{f1('uF',fr);f1('uW',1-ss((el-1.7)/1.2));{const full=fr>=1.74;f1('uBusy',full||fr<=0?0:1);f1('uA',full?1:uA);f3('uCa',full?cb:ca)}f3('uCb',cb);f2('uHit',...hit);f1('uSeed',seed)}
 f1('uFlat',ss((p-.35)/.6)*.55);f1('uNear',p>=1.1?1:0);f1('uEnd',ss((p-2.8)/.32));$('h-cue').classList.toggle('on',cur>=0&&throwAt<0&&t>home0+2.2&&p<.04);stars.forEach((e,i)=>{const u=cl((p-1.86-i*.045)/.12),x=1+2.2*(u-1)**3+1.2*(u-1)**2;e.style.transform=`scale(${Math.max(0,x).toFixed(3)})`});facts.forEach((e,i)=>{const[a,b,c,d]=SPAN[i],u=cl((p-a)/(b-a)),w=cl((p-c)/(d-c)),on=u>0&&w<1,x=1-(1-u)**3;e.style.visibility=on?'visible':'hidden';if(on){e.style.opacity=Math.min(cl(u*2.2),1-ss(w*1.05));e.style.transform=`translate3d(${(-cam.x*W*.01).toFixed(1)}px,${((1-x)*HF*.3-w*w*HF*.22).toFixed(1)}px,0) scale(${(.72+.28*x+.35*w*w).toFixed(4)})`}});f1('uFit',phone?.88:1);
 const hs=t-home0;f3('uOff',[-1.15*(1-expo(hs/1.9)),(phone?0:-.022)-1.0*(1-expo((hs-.22)/1.9)),(phone?0:.026)+1.0*(1-expo((hs-.34)/1.9))]);
 const away=!calm&&zp>.004;f1('uBall',away?0:ball);gone2=away;wd[0].style.setProperty('--c',P[nxt][1]);f3('uCn',C[nxt]);gl.uniform4fv(U('uB'),A);gl.uniform4f(U('uBound'),...c,Math.max(R*.8,.004));gl.drawArrays(gl.TRIANGLES,0,3);
 // page parts that travel with the camera
 const o=1-cl(sc*2.6);if(sc<.5||!gone)T.forEach(e=>{e.style.opacity=o;e.style.transform=`translate3d(${(-cam.x*W*.008).toFixed(1)}px,${(-cam.y*6-sc*H*.35).toFixed(1)}px,0)`});gone=sc>=.5;$('h-cap').style.transform=`translate3d(0,${(ss(sc*2)*110).toFixed(1)}%,0)`;
 const hx=((A[0]-zx)/(A[2]-z)+zx/.78)*1600+997,hy=((A[1]+R-zy)/(A[2]-z)+zy/.78)*1600+786;$('h-hint').style.transform=`translate3d(${((hx-OX)*S).toFixed(1)}px,${((hy-OY)*S+14).toFixed(1)}px,0) translate(-50%,0)`;
 if(throwAt<0&&grow>.98&&!away)hb={x:((A[0]-zx)/(A[2]-z)+zx/.78)*1600*S+(997-OX)*S,y:((A[1]-zy)/(A[2]-z)+zy/.78)*1600*S+(786-OY)*S,r:A[3]/(A[2]-z)*1600*S*1.04};$('h-hint').classList.toggle('on',cur<0&&throwAt<0&&t>t0+1.5&&sc<.03);
 if(window.__t==null&&raw<.2){slow+=raw;if(++cnt===14){if(slow/14>.0215&&q>.42){q=Math.max(.42,q*.8);stale=true}slow=cnt=0}}};
// ---- scroll: fall into the ball, find a room, fall into the next one
const wd=[...document.querySelectorAll('.h-wd')],wt=[...document.querySelectorAll('.h-wt')],sh=[...document.querySelectorAll('.h-sh')],base=[$('h-room'),$('h-cap'),document.getElementById('h-top')].filter(Boolean);
const IW=1600,IH=1067,B0=1000;const nextUp=document.getElementById('hang');let zl=0,zWas='';
const setup=()=>{const n=W/HF<1;return[{fx:n?.325:.5,fy:.5},{fx:n?.42:.5,fy:n?.8:.62,x:n?.76:.83,y:n?.53:.74,r:n?.115:.062},{fx:n?.8:.5,fy:.3,x:n?.8:.56,y:n?.41:.27,r:n?.11:.06},{fx:.5,fy:.5,x:n?.8:.545,y:n?.12:.83,r:n?.052:.03}]};
const vis=(e,v)=>{if(e._v!==v){e._v=v;e.style.visibility=v?'visible':'hidden'}};
const worlds=()=>{requestAnimationFrame(worlds);const t=clock(),dt=Math.min(t-zl,.05);zl=t;if(scrollY>$('film').offsetHeight){nextUp?.classList.add('in');zp=4.3;return}
 const go=Math.min(scrollY/(HF*2.16)*4.3,4.3);zp+=(go-zp)*(calm?1:1-Math.exp(-dt*10));if(Math.abs(go-zp)<.0005)zp=go;
 const cfg=setup(),U=[0,1,2,3].map(i=>cl((zp-i*1.15)/.85)),cx=W/2,cy=HF/2;
 wd.forEach((e,i)=>{const u=U[i],c=cfg[i],prev=i?U[i-1]:1,next=i<3?U[i+1]:0,born=i?ss((prev-.82)/.18):zp>.004?1:0;
  if(!born||next>=1||U[3]>=1){vis(e,false);return}vis(e,true);
  let sx,sy,r0;if(i){const b=t*1.1+i*2;sx=c.x*W+Math.cos(b*.7)*5;sy=c.y*HF+Math.sin(b)*9;r0=c.r*Math.max(W,HF*.7)*(W<HF?1.15:1)*born}else{const h=hb||{x:W/2,y:H*.5,r:50};sx=h.x;sy=h.y;r0=h.r}
  const B0=i<3?1000:320,k=i<3?u*u*(3-2*u)*.35+u*.65:u*u*(3-2*u)*.6+u*.4,m=ss(u/.8),x=mix(sx,cx,m),y=mix(sy,cy,m),R=Math.hypot(W,HF)/2+6;let r=calm&&u>0?R:r0*(R/r0)**k;
  const wob=calm?0:(1-ss(u*2.5))*.022*Math.sin(t*2.3+i),kx=2*r/B0*(1+wob),ky=2*r/B0*(1-wob);
  e.style.transform=`translate3d(${(x-B0/2*kx).toFixed(2)}px,${(y-B0/2*ky).toFixed(2)}px,0) scale(${kx.toFixed(5)},${ky.toFixed(5)})`;
  if(calm)e.style.opacity=i&&!u?0:ss(u);
  // the photo always fills what can be seen of the ball
  const hx=Math.min(r,cx+Math.abs(x-cx)),hy=Math.min(r,cy+Math.abs(y-cy)),q=Math.max(2*hx/IW,2*hy/IH)*1.01,a=Math.max(0,q*IW/2-hx),b=Math.max(0,q*IH/2-hy),ox=Math.max(-a,Math.min(a,(.5-c.fx)*q*IW)),oy=Math.max(-b,Math.min(b,(.5-c.fy)*q*IH));
  if(i<3)e.children[0].style.transform=`translate3d(${(B0/2+(ox-q*IW/2)/kx).toFixed(2)}px,${(B0/2+(oy-q*IH/2)/ky).toFixed(2)}px,0) scale(${(q/kx).toFixed(5)},${(q/ky).toFixed(5)})`;
  e.children[1].style.opacity=i?1-ss(u*1.5):(1-ss(u*1.5))*1;e.children[2].style.opacity=1-ss((u-.15)/.7)
 });
 wt.forEach((e,i)=>{const on=U[i]>.84&&!(U[i+1]>.42);e.classList.toggle('on',on);sh[i].classList.toggle('on',U[i]>.8&&!(U[i+1]>.97));vis(e,U[i]>.8&&!(U[i+1]>.97))});
 nextUp?.classList.toggle('in',U[3]>.9);base.forEach(e=>vis(e,U[0]<1))};
wd.forEach((e,i)=>e.onclick=ev=>{ev.stopPropagation();scrollTo({top:(i*1.15+1)/4.3*HF*2.16,behavior:calm?'auto':'smooth'})});
requestAnimationFrame(worlds);
const loop=()=>{if(dead)return;requestAnimationFrame(loop);if(document.hidden||scrollY>HF*.03&&gone2){last=clock();return}draw()};
requestAnimationFrame(()=>requestAnimationFrame(()=>cur<0&&say(0)));
(gl?boot():Promise.reject(Error('no webgl'))).then(()=>{last=clock();if(window.__t==null&&!calm){const px=new Uint8Array(4),go=()=>{draw();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px)};go();go();const b=performance.now();go();go();const ms=(performance.now()-b)/2;if(ms>9){q=Math.max(.46,Math.sqrt(8/ms));stale=true}}if(calm){$('film').classList.add('still');dispatchEvent(new Event('resize'));paint(0);born=1e9;const one=()=>{draw()};one();chips.forEach((b,i)=>b.addEventListener('click',()=>{paint(i);one()}));addEventListener('resize',one);addEventListener('scroll',one,{passive:true})}else loop()}).catch(e=>{console.error(e);window.__err=String(e);lost()});
}

// Four steps on one old wall: measured, estimated, primed, then rolled blue
{
const pin=document.getElementById('pin'),$4=i=>document.getElementById(i);
if(pin){const li=[...pin.querySelectorAll('li')],coats=[...pin.querySelectorAll('.coat4')],bars=coats.map(c=>[...c.children]),crew=$4('crew'),fam=$4('fam'),est=$4('est'),mw=$4('mw'),mh=$4('mh'),cl=x=>x<0?0:x>1?1:x,ez=x=>x*x*(3-2*x),still=matchMedia('(prefers-reduced-motion: reduce)').matches;const hm=$4('hm');let p=-.3,last=0,was=-9,now=-2,fw=0,fh=0,S0=6,tw=1,th=1;
 const see=(e,v)=>{if(e._v!==v){e._v=v;e.style.visibility=v?'visible':'hidden'}},tools=[...pin.querySelectorAll('.tool')],small=matchMedia('(max-width:760px),(max-aspect-ratio:1/1)');
 // one roller: up, across, down, across, up, from the right side of the wall to the left
 const ON=[[-.17,.14],[.14,.62],[.5,.98],[.88,1.06]],ON2=[[-.17,.14],[.14,.62],[.56,.98],[.94,1.06]],A=[.35,.7],LEN=.24;
const run=t=>{requestAnimationFrame(run);const dt=Math.min((t-last)/1000,.05);last=t;const r=pin.getBoundingClientRect(),vh=innerHeight;if(r.top>vh*1.1||r.bottom<0)return;
 const go=Math.max(-.35,Math.min(1,-r.top/(r.height-vh)));p+=(go-p)*(still?1:1-Math.exp(-dt*12));if(Math.abs(go-p)<.0004)p=go;if(p===was&&innerHeight===fh&&fam.offsetWidth===fw)return;was=p;
 const T4=p*1.595,Z=(T4-.24)/1.355;{const p=T4;
 (small.matches?ON2:ON).forEach(([a,b],i)=>{const v=p>a&&p<b;if(li[i]._on!==v){li[i]._on=v;li[i].classList.toggle('on',v)}});
 const m=ez(cl((p+.1)/.16)),off=p<.62;mw.style.transform=`scaleX(${m.toFixed(4)})`;mh.style.transform=`scaleY(${m.toFixed(4)})`;see(mw,m>0&&off);see(mh,m>0&&off);
 const e1=1-(1-cl((p-.15)/.1))**3,e2=cl((p-.3)/.06)**2;est.style.transform=`translate3d(0,${((1-e1+e2)*150).toFixed(2)}%,0) rotate(${(-1.5-3*(1-e1)).toFixed(2)}deg)`;see(est,e1>0&&e2<1);
 const N=small.matches?3:5,sw=innerWidth/N,tw4=sw*672/598,hr=tw4*92/672,lo=vh+hr*1.3,hi=-hr*1.3;
 A.forEach((a,c)=>{const t=(p-a)/LEN,on=t>0;see(coats[c],on);const T=tools[c];see(T,on&&t<1.14);if(!on)return;
  // each stroke has its own time; the short rest is the move to the next strip
  const u=Math.min(t,1)*N,k=Math.min(N-1,u|0),f=u-k,g=.84,v=cl(f/g),w=v+.5*(v*(1-v)*(2*v-1)),up=k%2===0,y=up?lo+(hi-lo)*w:hi+(lo-hi)*w;
  for(let i=0;i<N;i++){const b=bars[c][N-1-i],q=i<k?0:i>k?vh*1.02:0;let o=q;if(i===k)o=up?Math.max(0,y):Math.min(0,y-vh);else if(i>k)o=vh+9;b.style.transform=`translate3d(0,${o.toFixed(1)}px,0)`}
  if(t<1.14){const sl=k<N-1?ez(cl((f-g)/(1-g))):0,dn=ez(cl((t-1)/.14)),yy=t>1?hi+(vh+hr*4-hi)*dn:y;T.style.transform=`translate3d(${((N-1-k-sl)*sw-tw4*26/672).toFixed(1)}px,${(yy-hr).toFixed(1)}px,0)`}
 });
 const out=ez(cl((p-1.04)/.12));crew.style.transform=`translate3d(${(-out*60).toFixed(2)}%,0,0)`;see(crew,out<1);
 }
 // the painted wall turns out to be the inside of the frame the family is holding
 const W=fam.offsetWidth,H=fam.offsetHeight,L=fam.offsetLeft,T=fam.offsetTop,vw=innerWidth,X=L+W*.391,Y=T+H*.296;if(W!==fw||vh!==fh){fw=W;fh=vh;S0=Math.max(vw/(W*.146),vh/(H*.28))*1.1;hm.style.fontSize=(W*.05*S0).toFixed(1)+'px';tw=hm.offsetWidth;th=hm.offsetHeight}
 const z=cl((Z-.675)/.19),e=z*z*z*(z*(6*z-15)+10),s=S0**(1-e),q=(s-1)/(S0-1),x=X+(vw/2-X)*q,y=Y+(vh*.46-Y)*q,f=cl((Z-.575)/.05),n=ez(cl((Z-.6)/.06)),g=Math.min(s/S0,vw*.84/tw);
 see(fam,f>0);fam.style.opacity=f.toFixed(3);fam.style.transform=`translate3d(${(x-X).toFixed(2)}px,${(y-Y).toFixed(2)}px,0) scale(${s.toFixed(4)})`;
 see(hm,n>0);hm.style.opacity=n.toFixed(3);hm.style.transform=`translate3d(${(x-tw*g/2).toFixed(2)}px,${(y-th*g/2+(1-n)*vh*.06).toFixed(2)}px,0) scale(${g.toFixed(5)})`};
requestAnimationFrame(run)}
}

// Reviews: every review gives the wall a new colour, starting at the painter's brush
addEventListener('DOMContentLoaded',()=>{
const sec=document.getElementById('words'),rail=document.getElementById('rail');if(!sec||!rail||sec.hidden||!rail.children.length)return;
const $r=i=>document.getElementById(i),stage=$r('say'),base=$r('sw'),blob=$r('sb'),tip=$r('st'),man=$r('sm'),still=matchMedia('(prefers-reduced-motion: reduce)').matches,open=$r('so'),end=$r('se');
const all=[open,...rail.children,end];
[...rail.children].forEach(li=>{const q=li.querySelector('blockquote');if(q.children.length)return;const t=q.textContent.split(' ');q.textContent='';q.append(...t.flatMap((w,i)=>{const s=document.createElement('span');s.textContent=w;s.style.setProperty('--i',i);return i?[' ',s]:[s]}))});
all.forEach(e=>e.classList.add('sl'));sec.classList.add('go');sec.style.setProperty('--n',all.length-1);
const col=e=>getComputedStyle(e).getPropertyValue('--c').trim();
let now=0,anim=null;open.classList.add('on');base.style.background=col(open);tip.style.background=col(all[1]);
const finish=()=>{if(!anim)return;const a=anim;anim=null;a.onfinish=null;a.cancel();base.style.background=col(all[now]);blob.style.visibility='hidden';all.forEach((e,i)=>{e.classList.remove('old');e.classList.toggle('on',i===now)});tip.style.background=all[now+1]?col(all[now+1]):'#f2a11f'};
const show=n=>{finish();const a=all[now],b=all[n];now=n;tip.style.background=all[n+1]?col(all[n+1]):'#f2a11f';sec.style.setProperty('--t',getComputedStyle(b).getPropertyValue('--t'));
 $r('pv').disabled=n===0;$r('nx').disabled=n===all.length-1;
 if(still||!blob.animate){a.classList.remove('on');b.classList.add('on');base.style.background=col(b);return}
 a.classList.add('old');b.classList.add('on');
 const m=man.getBoundingClientRect(),s=stage.getBoundingClientRect(),x=m.left-s.left+m.width*.2358,y=m.top-s.top+m.height*.394,R=Math.hypot(Math.max(x,s.width-x),Math.max(y,s.height-y))*2.12/600;
 blob.style.cssText=`left:${x-300}px;top:${y-300}px;background:${col(b)};visibility:visible`;
 anim=blob.animate([{transform:'scale(.01) rotate(0deg)'},{transform:`scale(${(R*.2).toFixed(3)}) rotate(25deg)`,offset:.3,easing:'cubic-bezier(.3,.1,.3,1)'},{transform:`scale(${R.toFixed(3)}) rotate(60deg)`}],{duration:1150,easing:'cubic-bezier(.3,0,.6,.7)',fill:'forwards'});anim.onfinish=finish};
const top=()=>sec.getBoundingClientRect().top,room=()=>sec.offsetHeight-stage.offsetHeight;
let raf=0;const read=()=>{raf=0;const t=-top();if(t<-innerHeight||t>sec.offsetHeight)return;const n=Math.max(0,Math.min(all.length-1,Math.floor(t/room()*(all.length-.35)+.35)));if(n!==now)show(n)};
addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(read)},{passive:true});addEventListener('resize',()=>{finish();read()});
const go=n=>{n=Math.max(0,Math.min(all.length-1,n));scrollTo({top:scrollY+top()+room()*(n+.15)/(all.length-.35),behavior:still?'auto':'smooth'})};
$r('pv').onclick=()=>go(now-1);$r('nx').onclick=()=>go(now+1);$r('pv').disabled=true;read();
});
