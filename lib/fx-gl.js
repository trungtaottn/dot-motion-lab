/* Liquid & glass — small WebGL fragment shaders. Uniforms: R (px size), T (s), M (pointer 0..1, y up), C0 C1 C2 (palette). */
function hex3(h){return [1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255)}
const GLHEAD=`precision highp float;uniform vec2 R;uniform float T;uniform vec2 M;uniform vec3 C0;uniform vec3 C1;uniform vec3 C2;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.02+vec2(1.7,9.2);a*=.5;}return s;}
float grain(){return (h21(gl_FragCoord.xy+fract(T))-.5)*.035;}
`;
const SH={
mesh:`void main(){vec2 uv=gl_FragCoord.xy/R;vec2 p=uv;p.x*=R.x/R.y;float t=T*.18;
  p+=.18*vec2(fbm(p*1.6+t),fbm(p*1.6-t+3.));
  vec2 a=vec2(.3+.25*sin(t*1.3),.3+.2*cos(t)),b=vec2(1.2+.3*cos(t*.9),.7+.2*sin(t*1.1)),c=vec2(.8+.35*sin(t*.7+2.),.2+.25*cos(t*1.4)),d=vec2(M.x*R.x/R.y,M.y);
  float wa=exp(-dot(p-a,p-a)*3.),wb=exp(-dot(p-b,p-b)*3.),wc=exp(-dot(p-c,p-c)*3.),wd=exp(-dot(p-d,p-d)*5.)*.8,w0=.25;
  vec3 col=(C0*w0+C1*wa+C2*wb+mix(C1,C2,.5)*wc+C2*wd)/(w0+wa+wb+wc+wd);gl_FragColor=vec4(col+grain(),1.);}`,
glass:`vec3 bg(vec2 uv){vec2 p=uv;p.x*=R.x/R.y;float s=step(.5,fract((p.x+p.y)*7.+T*.25));vec3 c=mix(C0,mix(C0,C1,.55),s);
  float b=smoothstep(.32,.3,length(p-vec2(.35+.2*sin(T*.4),.55)));float b2=smoothstep(.22,.2,length(p-vec2(1.25+.15*cos(T*.5),.35)));c=mix(c,C2,b);c=mix(c,C1,b2);
  float g=step(.92,fract(p.y*14.))*step(.5,fract(p.x*3.))*.0;return c+g;}
float sdR(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
void main(){vec2 uv=gl_FragCoord.xy/R;float ar=R.x/R.y;vec2 c=M;vec2 p=(uv-c)*vec2(ar,1.);
  float d=sdR(p,vec2(.26,.14),.14);vec3 col=bg(uv);
  if(d<0.){float e=clamp(-d/.07,0.,1.);vec2 n=normalize(p+1e-5)*(1.-e);vec2 off=n*.06/vec2(ar,1.);
    vec3 r;r.r=bg(uv-off*1.15).r;r.g=bg(uv-off).g;r.b=bg(uv-off*.85).b;
    vec3 bl=(bg(uv-off+vec2(.004,0))+bg(uv-off-vec2(.004,0))+bg(uv-off+vec2(0,.004))+bg(uv-off-vec2(0,.004)))*.25;
    col=mix(r,bl,.45)*.92+.08;float rim=smoothstep(.02,0.,abs(d+.008))*(.5+.5*dot(normalize(p+1e-5),normalize(vec2(-.6,.8))));col+=rim*.55;
    col+=smoothstep(.0,-.12,d)*0.;}
  float sh=smoothstep(.06,0.,d)*(d>0.?1.:0.)*.18;col-=sh;gl_FragColor=vec4(col+grain()*.6,1.);}`,
chrome:`void main(){vec2 uv=gl_FragCoord.xy/R;vec2 p=uv*vec2(R.x/R.y,1.)*2.5;float t=T*.2;
  float v=fbm(p+fbm(p*1.3+t)*1.6+(M-.5)*1.5);float band=.5+.5*sin(v*14.+t*3.);float spec=pow(band,18.);
  vec3 col=mix(C0*.35,mix(C1,C2,band),band);col+=spec*.8;col=mix(col,vec3(dot(col,vec3(.33))),.25);gl_FragColor=vec4(col+grain(),1.);}`,
aurora:`void main(){vec2 uv=gl_FragCoord.xy/R;vec3 col=C0*.55;float t=T*.25;
  for(int i=0;i<3;i++){float fi=float(i);float y=.55+.12*sin(uv.x*3.+t*(1.+fi*.3)+fi*2.)+.08*fbm(vec2(uv.x*4.+t,fi));
    float k=exp(-abs(uv.y-y)*(9.+fi*4.))*(.55+.45*fbm(vec2(uv.x*30.,t*2.+fi)));col+=mix(C1,C2,fi/2.)*k*(uv.y>y?.6:1.);}
  col+=step(.996,h21(floor(gl_FragCoord.xy/2.)))*.6*(1.-uv.y);gl_FragColor=vec4(col+grain(),1.);}`,
ink:`void main(){vec2 uv=gl_FragCoord.xy/R;vec2 p=uv*vec2(R.x/R.y,1.)*2.2;float t=T*.08;
  vec2 q=vec2(fbm(p+t),fbm(p+vec2(5.2,1.3)-t));vec2 r=vec2(fbm(p+4.*q+vec2(1.7,9.2)+t*1.5+(M-.5)),fbm(p+4.*q+vec2(8.3,2.8)-t));float f=fbm(p+4.*r);
  vec3 col=mix(C0,C1,clamp(f*f*2.4,0.,1.));col=mix(col,C2,clamp(length(q)*.9-.25,0.,1.)*.8);col=mix(col,C0*.5,clamp(abs(r.x)*.6,0.,1.)*.4);gl_FragColor=vec4(col+grain(),1.);}`,
caustics:`void main(){vec2 uv=gl_FragCoord.xy/R;vec2 p=mod(uv*vec2(R.x/R.y,1.)*6.28,6.28)-250.;vec2 i=p;float c=1.,inten=.005;float t=T*.5+23.;
  for(int n=0;n<5;n++){float tt=t*(1.-(3.5/float(n+1)));i=p+vec2(cos(tt-i.x)+sin(tt+i.y),sin(tt-i.y)+cos(tt+i.x));c+=1./length(vec2(p.x/(sin(i.x+tt)/inten),p.y/(cos(i.y+tt)/inten)));}
  c/=5.;c=1.17-pow(c,1.4);float v=pow(abs(c),8.);vec3 col=mix(C0,C1,uv.y*.6+.2)+C2*clamp(v,0.,1.);gl_FragColor=vec4(col+grain(),1.);}`,
lava:`void main(){vec2 uv=gl_FragCoord.xy/R;vec2 p=uv;p.x*=R.x/R.y;float t=T*.35;float f=0.;
  for(int i=0;i<7;i++){float fi=float(i);vec2 c=vec2(.2+fi*.17*R.x/R.y/1.2,.5+.38*sin(t*(.5+fi*.13)+fi*1.7));c.x+=.06*sin(t+fi);float r=.09+.03*sin(fi*2.3);f+=r*r/dot(p-c,p-c);}
  vec2 m=vec2(M.x*R.x/R.y,M.y);f+=.012/dot(p-m,p-m);
  float e=smoothstep(.95,1.05,f);float core=smoothstep(1.6,3.,f);vec3 col=mix(mix(C0,C0*.6,uv.y),mix(C1,C2,uv.y),e);col+=core*.15;float rim=smoothstep(.9,1.,f)-smoothstep(1.,1.15,f);col+=rim*.25;gl_FragColor=vec4(col+grain(),1.);}`,
satin:`void main(){vec2 uv=gl_FragCoord.xy/R;vec2 p=uv*vec2(R.x/R.y,1.);float t=T*.3;
  float f=sin(p.x*3.+sin(p.y*2.3+t)*1.6+fbm(p*1.5+t*.2)*2.5+(M.x-.5)*2.);float sh=.5+.5*f;
  vec3 col=mix(C0,C1,sh);col+=pow(sh,14.)*mix(C2,vec3(1.),.4)*.9;col*=.75+.25*smoothstep(-1.,1.,cos(p.y*2.+f));gl_FragColor=vec4(col+grain(),1.);}`,
plasma:`void main(){vec2 uv=gl_FragCoord.xy/R;vec2 p=(uv-.5)*vec2(R.x/R.y,1.)*3.;float t=T*.6;
  float v=sin(p.x+t)+sin((p.y+t)*.8)+sin((p.x+p.y+t)*.6)+sin(length(p-(M-.5)*3.)*2.-t*1.5);v=.5+.5*sin(v*1.6);
  vec3 col=v<.5?mix(C0,C1,v*2.):mix(C1,C2,(v-.5)*2.);gl_FragColor=vec4(col+grain(),1.);}`,
iridescent:`void main(){vec2 uv=gl_FragCoord.xy/R;vec2 p=uv*vec2(R.x/R.y,1.);float t=T*.15;float h=fbm(p*2.+t)+.4*fbm(p*5.-t);
  float a=h*6.2832+length(p-vec2(M.x*R.x/R.y,M.y))*3.;vec3 film=.5+.5*cos(a+vec3(0.,2.1,4.2));vec3 col=mix(C0,mix(C1,C2,film.r)*(.7+.5*film.g),.7);col+=pow(max(0.,sin(h*12.+t*4.)),30.)*.5;gl_FragColor=vec4(col+grain(),1.);}`
};
function fxShader(name){
  let gl=null,pr=null,U={},initialized=false,fallbackPal=null;
  function fallback(st){
    if(fallbackPal===st.pal)return;
    fallbackPal=st.pal;
    const [a,b,c]=st.pal;
    const glow=(x,y,color)=>'radial-gradient(ellipse at '+x+'% '+y+'%,'+color+',transparent 60%)';
    const base='linear-gradient(130deg,'+a+','+b+')';
    st.cv.style.backgroundImage={
      mesh:glow(20,30,c)+','+glow(75,70,b)+','+base,
      glass:'radial-gradient(circle,'+c+'33 32%,'+c+' 33%,transparent 35%),'+base,
      chrome:'linear-gradient(165deg,'+[a,c,b,a,c,a].join(',')+')',
      aurora:glow(20,0,b)+','+glow(75,0,c)+',linear-gradient('+a+',#101020)',
      ink:glow(10,80,a)+','+glow(50,30,b)+',linear-gradient('+c+','+a+')',
      caustics:'repeating-radial-gradient(ellipse at 25% 10%,transparent 0 16px,'+c+' 19px,transparent 22px),'+base,
      lava:glow(10,65,c)+','+glow(80,20,b)+',linear-gradient('+a+','+a+')',
      satin:'repeating-linear-gradient(120deg,'+a+','+b+' 40px,'+c+' 52px,'+a+' 90px)',
      plasma:'repeating-radial-gradient(ellipse at 80% 90%,'+a+','+b+' 18%,'+c+' 24%,'+a+' 38%)',
      iridescent:'conic-gradient(from 40deg at 25% 80%,'+[a,b,c,a,c,b,a].join(',')+')'
    }[name]||base;
    st.cv.title='Bản tĩnh · WebGL không khả dụng';
  }
  function build(st){
    gl=st.gl;
    if(!gl||gl.isContextLost())return;
    const vs=gl.createShader(gl.VERTEX_SHADER),fs=gl.createShader(gl.FRAGMENT_SHADER);
    if(!vs||!fs)return;
    gl.shaderSource(vs,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}');gl.compileShader(vs);
    gl.shaderSource(fs,GLHEAD+SH[name]);gl.compileShader(fs);
    const program=gl.createProgram();
    if(!program)return;
    gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
    gl.deleteShader(vs);gl.deleteShader(fs);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)){
      console.warn(name,gl.getProgramInfoLog(program));gl.deleteProgram(program);return
    }
    pr=program;gl.useProgram(pr);
    const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
    ['R','T','M','C0','C1','C2'].forEach(k=>U[k]=gl.getUniformLocation(pr,k));
    if(fallbackPal){st.cv.style.backgroundImage='';st.cv.title='';fallbackPal=null}
  }
  let mx=.5,my=.5;
  return {gl:true,init(st){
      if(initialized)return;
      initialized=true;
      if(st.gl){
        st.cv.addEventListener('webglcontextlost',e=>{e.preventDefault();pr=null;fallback(st)});
        st.cv.addEventListener('webglcontextrestored',()=>build(st));
      }
      build(st)
    },
    frame(st){if(!pr){fallback(st);return}const t=st.t/1000;let tx,ty;if(st.ptr.in){tx=st.ptr.x/st.w;ty=1-st.ptr.y/st.h}else{tx=.5+.3*Math.sin(t*.6);ty=.5+.25*Math.sin(t*.9+1)}
      mx+=(tx-mx)*.08;my+=(ty-my)*.08;gl.viewport(0,0,st.cv.width,st.cv.height);gl.useProgram(pr);
      gl.uniform2f(U.R,st.cv.width,st.cv.height);gl.uniform1f(U.T,t);gl.uniform2f(U.M,mx,my);
      gl.uniform3fv(U.C0,hex3(st.pal[0]));gl.uniform3fv(U.C1,hex3(st.pal[1]));gl.uniform3fv(U.C2,hex3(st.pal[2]));gl.drawArrays(gl.TRIANGLES,0,3)}};
}
