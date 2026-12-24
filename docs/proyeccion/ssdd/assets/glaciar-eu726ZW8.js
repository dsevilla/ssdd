import{n as e}from"./rolldown-runtime-CGguqr29.js";import{C as t,D as n,I as r,M as i,N as a,O as o,P as s,S as c,b as l,g as u,h as d,w as f,y as p}from"./SlideWrapper-DnzrXYLu.js";var m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{d(),n(),l(),m=408,h=[452,176],g=6,_=`out vec2 uv; void main(){ vec2 k=vec2(gl_VertexID&1,gl_VertexID>>1)*2.; uv=k; gl_Position=vec4(k*2.-1.,0,1); }`,v=`precision highp float; in vec2 uv; out vec4 o;
const float HOR=${m}.; const vec2 LUNA=vec2(${h[0]}.,${h[1]}.);
float az(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float ru(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(az(i),az(i+vec2(1,0)),f.x),mix(az(i+vec2(0,1)),az(i+1.),f.x),f.y); }
`,y=`${v}
const vec3 LUZ=vec3(-.76,.53,.37);
float az3(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float r3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); vec2 e=vec2(0,1);
 return mix(mix(mix(az3(i),az3(i+e.yxx),f.x),mix(az3(i+e.xyx),az3(i+e.yyx),f.x),f.y),
  mix(mix(az3(i+e.xxy),az3(i+e.yxy),f.x),mix(az3(i+e.xyy),az3(i+e.yyy),f.x),f.y),f.z); }
float grieta(vec3 p){ return 1.-abs(2.*r3(p)-1.); }
float cresta(vec2 p){ float s=0.,a=.5; for(int i=0;i<6;i++){ float n=1.-abs(2.*ru(p)-1.); s+=a*n*n; p=mat2(.8,.6,-.6,.8)*p*2.07+1.7; a*=.48; } return s; }
float mapa(vec3 p);
vec3 normal(vec3 p,float e){ vec3 n=vec3(0.); for(int i=0;i<4;i++){ vec3 k=vec3((i+3)>>1&1,i>>1&1,i&1)*2.-1.; n+=k*mapa(p+k*e); } return normalize(n); }
float sombra(vec3 p,float a,float b){ float s=1.,t=a; for(int i=0;i<26&&t<b;i++){ float d=mapa(p+LUZ*t); s=min(s,7.*d/t); t+=max(d*.8,a); if(s<.01) break; } return clamp(s,0.,1.); }
float hueco(vec3 p,vec3 n,float e){ float s=0.; for(int i=0;i<2;i++){ s+=.5*mapa(p+n*e)/e; e*=3.; } return clamp(s,0.,1.); }
`,b=`${y}
float dentro(vec3 p){ // cuánto se adentra en el glaciar, desde su frente
 return p.x-(25.5-(p.z-36.)*.150+5.*(ru(vec2(p.z*.055,3.))-.5)+1.8*(ru(vec2(p.z*.19,7.))-.5)); }
float hielo(vec3 p){
 float d=dentro(p), e=max(d,0.);
 float corte=d-1.7*r3(vec3(p.x*.30,p.y*.13,p.z*.42))-1.05*grieta(vec3(p.x*.55,p.y*.26,p.z*.80))-.38*grieta(vec3(p.x*1.7,p.y*.9,p.z*2.1))-.12*r3(p*4.5)+.09*p.y;
 float alto=5.4+min(e,240.)*.098+1.5*ru(p.xz*.13);
 float seracs=grieta(vec3(p.x*.30,1.,p.z*.34))*1.5+grieta(vec3(p.x*.85,4.,p.z*.95))*.7+.25*ru(p.xz*3.1);
 alto-=seracs*mix(1.25,.7,smoothstep(0.,40.,e))-.9;
 return max(p.y-alto,-corte); }
float monte(vec2 q){ float b=q.x/q.y;
 float e=30.+92.*smoothstep(.02,.62,b)+58.*smoothstep(-.16,-.62,b)-52.*exp(-pow((b-.40)/.10,2.));
 return e*(.06+1.30*pow(cresta(q*.0068+vec2(2.3,.7)),1.25))*smoothstep(215.,500.,q.y)-4.; }
float mapa(vec3 p){ float d=1e3; if(p.z>190.) d=(p.y-monte(p.xz))*.62; if(p.z<430.) d=min(d,hielo(p)); return d; }
float viaja(vec3 a,vec3 r,float hasta){ float t=18.; for(int i=0;i<300;i++){ vec3 p=a+r*t; float d=mapa(p); if(d<.0009*t) return t; t+=max(d*.46,.0012*t); if(t>hasta||p.y>260.) break; } return -1.; }
void main(){
 vec2 p=vec2(uv.x,1.-uv.y)*vec2(1280.,720.); vec3 a=vec3(0.,.8,0.), r=normalize(vec3((p.x-640.)/900.,(HOR-p.y)/900.,1.));
 float directo=1., t=viaja(a,r,r.y<0.?min(-a.y/r.y,900.):900.);
 if(t<0.&&r.y<0.){ directo=0.; r.y=-r.y; a.y=-a.y; t=viaja(a,r,900.); p.y=2.*HOR-p.y; }
 float haz=exp(-abs(p.x-LUNA.x)/420.); vec3 aire=vec3(.017,.027,.038)*(.60+.9*haz), c;
 if(t<0.){
  c=mix(vec3(.0012,.0020,.0040),vec3(.0100,.0170,.0255),pow(clamp(p.y/HOR,0.,1.),2.2));
  vec2 d=p-LUNA; float l=length(d);
  // Luna llena tras la bruma, con sus mares. El disco no se refleja: su camino en el agua va aparte
  vec2 m=d+7.*(vec2(ru(d*.09+5.),ru(d*.09+9.))-.5);
  float mares=.30*(exp(-dot(m-vec2(-11,-9),m-vec2(-11,-9))/70.)+exp(-dot(m-vec2(5,-12),m-vec2(5,-12))/42.)+.8*exp(-dot(m-vec2(13,-3),m-vec2(13,-3))/38.)+.8*exp(-dot(m-vec2(-15,5),m-vec2(-15,5))/80.)+.5*exp(-dot(m-vec2(-5,14),m-vec2(-5,14))/40.))+.10*ru(d*.28);
  c+=vec3(.80,.86,.92)*.34*directo*smoothstep(32.6,30.6,l)*(1.-mares)*(1.-.12*l*l/1000.);
  c+=vec3(.60,.74,.90)*(.050*exp(-max(0.,l-30.)/26.)+.030*exp(-l/120.)+.012*exp(-l/330.))*mix(.5,1.,directo);
 } else {
  vec3 q=a+r*t; bool esHielo=hielo(q)<.02*t*.2&&q.z<430.; float e=esHielo?max(.03,.0011*t):.0016*t;
  vec3 n=normal(q,e); float luz=max(dot(n,LUZ),0.); luz*=esHielo?sombra(q+n*e*2.,.12,22.):sombra(q+n*2.,2.,120.);
  float h=hueco(q,n,esHielo?.45:4.);
  if(esHielo){
   float pared=1.-smoothstep(.35,.8,n.y), veta=r3(vec3(q.x*.5,q.y*2.3+.8*r3(q*.6),q.z*.5));
   vec3 color=mix(vec3(.205,.236,.258),vec3(.090,.158,.208),pared*(.45+.55*veta));
   c=color*(luz*1.30+.20*h*(.6+.4*n.y))+vec3(.002,.013,.022)*(1.-h)*pared;
   c*=mix(.35,1.,smoothstep(.0,.55,q.y));
  } else {
   float nieve=smoothstep(.42,.70,n.y+.22*(cresta(q.xz*.03)-.5)+.1*smoothstep(10.,60.,q.y));
   c=mix(vec3(.022,.028,.035),vec3(.165,.198,.230),nieve)*(luz*1.05+.17*h);
  }
  c=mix(aire,c,exp(-t/(esHielo?300.:430.)));
 }
 o=vec4(sqrt(max(c+(az(p*1.7)-.5)*.0010,0.)),directo); }`,x=`${y}
uniform float semilla;
float trozo(vec3 p,vec3 c,vec3 r,float s){ p=(p-c)/r; float d=p.y-1.;
 for(int i=0;i<9;i++){ float k=float(i)+s*13.; vec3 n=normalize(vec3(az(vec2(k,1.))*2.-1.,az(vec2(k,2.))*1.05-.12,az(vec2(k,3.))*2.-1.)+vec3(cos(k*2.4),0.,sin(k*2.4))*.75); d=max(d,dot(p,n)-.62-.22*az(vec2(k,4.))); }
 return d*min(r.x,min(r.y,r.z)); }
float une(float a,float b,float k){ float h=clamp(.5+.5*(b-a)/k,0.,1.); return mix(b,a,h)-k*h*(1.-h); }
float mapa(vec3 p){
 float s=semilla, d=trozo(p,vec3(-.24,.02,.05),vec3(.46,.72,.42),s);
 d=une(d,trozo(p,vec3(.30,-.02,-.02),vec3(.52,.40,.46),s+1.),.05); d=une(d,trozo(p,vec3(-.60,-.03,-.10),vec3(.34,.24,.34),s+2.),.04);
 d=une(d,trozo(p,vec3(.06,-.04,-.20),vec3(.86,.13,.40),s+3.),.05);
 return d+.050*(r3(p*vec3(5.,3.5,5.)+s)-.5)-.022*(grieta(p*vec3(8.,5.,8.)+s)-.6)-.010*(r3(p*26.)-.5)+.020*exp(-pow((p.y-.045)/.022,2.)); }
void main(){ vec3 a=vec3(uv.x*2.-1.,uv.y,-2.), r=vec3(0,0,1); float t=.6; bool toca=false;
 for(int i=0;i<150;i++){ float d=mapa(a+r*t); if(d<.0012){ toca=true; break; } t+=d*.6; if(t>3.4) break; }
 if(!toca){ o=vec4(0.); return; }
 vec3 p=a+r*t, n=normal(p,.004); float luz=max(dot(n,LUZ),0.)*sombra(p+n*.012,.02,1.4), h=hueco(p,n,.05), borde=pow(1.-max(-n.z,0.),2.5);
 float veta=r3(vec3(p.x*2.,p.y*13.+2.*r3(p*3.),p.z*2.));
 vec3 c=mix(vec3(.190,.245,.285),vec3(.080,.165,.225),veta*.85)*(luz*1.15+.30*h*(.65+.35*n.y));
 c+=vec3(.045,.064,.078)*borde*h*(.4+.6*smoothstep(.3,-.6,n.x)); c+=vec3(.002,.016,.024)*(1.-h);
 c=mix(vec3(.010,.032,.044)*(.5+luz),c,smoothstep(.0,.075,p.y));
 o=vec4(sqrt(c),1.); }`,S=`${v}
uniform sampler2D paisaje,hielo; uniform float t,luna,bruma,reflejo; uniform vec4 onda[${g}],bloque; uniform vec2 pasa;
vec4 I(vec2 q){ if(abs(q.x)>1.||q.y<0.||q.y>1.) return vec4(0.); vec4 c=texture(hielo,vec2(q.x*.5+.5,q.y)); return vec4(c.rgb*c.rgb,c.a); }
void main(){
 vec2 p=vec2(uv.x,1.-uv.y)*vec2(1280.,720.); vec4 fijo=texture(paisaje,uv); vec3 c=fijo.rgb*fijo.rgb; vec2 mov=vec2(0.); float brilla=0.;
 if(p.y>HOR&&fijo.a<.996){
  // Posición sobre el agua: las distancias se aprietan hacia el horizonte
  float hondo=p.y-HOR, lejos=2600./(hondo+7.); vec2 s=vec2((p.x-640.)*lejos/26.,lejos*4.);
  mov=(vec2(ru(s*.10+vec2(t*.05,t*.03)),ru(s*.085+vec2(9.-t*.04,t*.05)))-.5)*vec2(2.2,4.2)*smoothstep(0.,90.,hondo);
  for(int i=0;i<${g};i++) if(onda[i].w>0.){ float d=distance(vec2((p.x-640.)*lejos/225.,s.y),onda[i].xy)-onda[i].z*.75, w=exp(-d*d/2.6)*sin(d*3.6)*onda[i].w; mov.y+=w*4.; brilla+=w; }
  // Reflejo, más borroso cuanto más cerca; solo cuentan las muestras que son agua
  vec3 agua=vec3(0.); float suma=.0001, abre=.6+hondo*.036;
  for(int i=-3;i<=3;i++){ vec2 q=p+mov+vec2(float(i)*abre*.25,float(i)*abre); q.y=max(q.y,HOR+1.);
   vec4 m=texture(paisaje,vec2(q.x/1280.,1.-q.y/720.)); float w=(1.-m.a)*(1.-abs(float(i))*.2); agua+=m.rgb*m.rgb*w; suma+=w; }
  agua=agua/suma*reflejo*mix(1.,.40,smoothstep(20.,190.,hondo))+vec3(.0008,.0018,.0027);
  // Camino de la luna, muy difuso
  float ancho=20.+.24*(p.y-HOR), dx=(p.x+mov.x*3.-LUNA.x)/ancho; float vetas=.62+.76*ru(vec2(p.x*.010,p.y*.16+t*.035));
  agua+=vec3(.50,.62,.74)*luna*(.014+.036*reflejo)*exp(-dx*dx*.5)*vetas*smoothstep(0.,40.,p.y-HOR)*(1.-.45*smoothstep(470.,720.,p.y));
  agua+=vec3(.35,.46,.56)*brilla*.016*(.35+exp(-pow((p.x-LUNA.x)/260.,2.)));
  c=mix(agua,c,fijo.a);
 }
 // Bruma: una banda sobre el agua lejana y jirones que se mueven muy despacio
 float n=ru(vec2(p.x*.0042+t*.012,p.y*.013))*.62+ru(vec2(p.x*.0105-t*.009,p.y*.030+4.))*.38;
 float banda=exp(-pow((p.y-HOR-6.)/46.,2.))+.34*exp(-pow((p.y-HOR+70.)/110.,2.)); float cercania=1.-.62*smoothstep(700.,1200.,p.x);
 vec3 niebla=vec3(.027,.040,.053)*(.60+1.05*exp(-abs(p.x-LUNA.x)/330.)*luna);
 c=mix(c,niebla,clamp(banda*(.42+1.10*n)*bruma*1.7*cercania,0.,.94));
 // El bloque, su reflejo y el hielo que se adivina bajo el agua
 if(bloque.z>0.){ vec2 q=(p-bloque.xy)/bloque.z; q=mat2(pasa.x,-pasa.y,pasa.y,pasa.x)*q;
  if(abs(q.x)<1.1&&abs(q.y)<1.1){
   if(p.y<bloque.y){ vec4 h=I(vec2(q.x,-q.y)); c=mix(c,h.rgb,h.a); }
   else { vec2 e=mov/bloque.z; float f=q.y; vec4 h=vec4(0.); for(int i=-1;i<=1;i++) h+=I(vec2(q.x+e.x,q.y*1.04+e.y+float(i)*(.012+.05*f)))/3.;
    c=mix(c,h.rgb/max(h.a,.01)*.46,h.a*.86*(1.-.5*f)); c+=vec3(.002,.016,.022)*exp(-f*14.)*smoothstep(.95,.70,abs(q.x)); }
   c+=vec3(.012,.018,.022)*smoothstep(1.6,0.,abs(p.y-bloque.y))*smoothstep(.98,.80,abs(q.x)); } }
 c*=mix(.72,1.,luna*.5+.5);
 o=vec4(pow(c,vec3(.80))+(az(p+fract(t))-.5)/190.,1.); }`,C=(async e=>{let n=u(p),l=Math.random,d=e.gl(),v=e.capa();async function y(e,t,n,i){let a=d.createTexture();d.bindTexture(d.TEXTURE_2D,a),d.texImage2D(d.TEXTURE_2D,0,d.RGBA8,t,n,0,d.RGBA,d.UNSIGNED_BYTE,null),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_MIN_FILTER,d.LINEAR),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_S,d.CLAMP_TO_EDGE),d.texParameteri(d.TEXTURE_2D,d.TEXTURE_WRAP_T,d.CLAMP_TO_EDGE);let o=d.createFramebuffer();d.bindFramebuffer(d.FRAMEBUFFER,o),d.framebufferTexture2D(d.FRAMEBUFFER,d.COLOR_ATTACHMENT0,d.TEXTURE_2D,a,0),d.useProgram(e),d.viewport(0,0,t,n),d.enable(d.SCISSOR_TEST);for(let e=0;e<n;e+=i)d.scissor(0,e,t,i),d.drawArrays(d.TRIANGLES,0,3),await r(d);return d.disable(d.SCISSOR_TEST),d.bindFramebuffer(d.FRAMEBUFFER,null),d.deleteFramebuffer(o),a}let[C,w,T]=await Promise.all([b,x,S].map(e=>i(d,_,e))),E=performance.now();d.deleteTexture(await y(C,480,270,90));let D=performance.now()-E,[O,k]=D<80?[1920,90]:D<300?[1280,30]:[960,15],A=await y(C,O,O*9/16,k);d.useProgram(w),d.uniform1f(d.getUniformLocation(w,`semilla`),f(`semilla`,8));let j=await y(w,O>=1280?1024:512,O>=1280?512:256,64);d.deleteProgram(C),d.deleteProgram(w),d.useProgram(T),d.viewport(0,0,d.drawingBufferWidth,d.drawingBufferHeight);let M=e=>d.getUniformLocation(T,e),N=M(`t`),P=M(`onda`),F=M(`bloque`),I=M(`pasa`);d.activeTexture(d.TEXTURE1),d.bindTexture(d.TEXTURE_2D,j),d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,A),d.uniform1i(M(`hielo`),1),d.uniform1f(M(`luna`),n.luna),d.uniform1f(M(`bruma`),n.bruma),d.uniform1f(M(`reflejo`),n.reflejo);let L=s(21),R=Array.from({length:Math.round(300*n.estrellas)},()=>{let e=L()*t,n=L()**1.25*330,r=Math.hypot(e-h[0],n-h[1]);return{x:e,y:n,r:.45+L()*.55,a:(.13+L()**4*.5)*(1-n/360)*o((r-60)/260),brilla:0,c:L()<.2?[255,226,200]:[205,222,255]}}).filter(e=>e.a>.012&&!(e.x>860&&e.y>150)),z=3,B=Array.from({length:g},()=>({x:0,z:0,edad:0,fuerza:0})),V=[],H=n.peces?5:1/0;function U(){let e=2600/(530+l()*130-m+7),t=l()*c,n=(180+l()*900-640)*e/225,r=1+(l()*3|0);for(let i=0;i<r;i++)V.push({en:i*(1.3+l()),x:n+Math.cos(t)*i*1.6,z:e*4+Math.sin(t)*i*1.6,fuerza:.55+l()*.45})}let W=n.hielo*60,G=f(`paso`,.12+l()*.4),K=120,q=570,J=new Float32Array(24);return{detalle(){},avanza(e,t){(H-=t)<0&&(U(),H=n.peces*(.6+.8*l()));for(let e=V.length;e--;){if((V[e].en-=t)>0)continue;let{x:n,z:r,fuerza:i}=V.splice(e,1)[0];Object.assign(B.reduce((e,t)=>e.fuerza<=t.fuerza?e:t),{x:n,z:r,fuerza:i,edad:0})}for(let e of B)e.fuerza&&(e.edad+=t,e.edad>14&&(e.fuerza=0));(z-=t)<0&&R.length&&(R[l()*R.length|0].brilla=1,z=1.5+l()*5);for(let e of R)e.brilla&&=Math.max(0,e.brilla-t/2.2);W&&(G+=t/W)>1+75/W&&(G=0,K=80+l()*70,q=520+(K-80)*1.2)},pinta(e){B.forEach((e,t)=>J.set([e.x,e.z,e.edad,e.fuerza*Math.exp(-e.edad/4.5)*o(e.edad*2)],t*4)),d.uniform1f(N,e%3600),d.uniform4fv(P,J);let n=.008*Math.sin(e*.31)+.005*Math.sin(e*.17);d.uniform4f(F,t+K-G*(t+2*K),q+.8*Math.sin(e*.42),W&&G<1?K:0,0),d.uniform2f(I,Math.cos(n),Math.sin(n)),d.drawArrays(d.TRIANGLES,0,3),v.clearRect(0,0,t,720);for(let e of R){let t=e.brilla?Math.sin(e.brilla*Math.PI)*(.7+.3*Math.sin(e.brilla*23)):0;v.fillStyle=a(e.c,e.a*(1+1.6*t)),v.beginPath(),v.arc(e.x,e.y,e.r*(1+.25*t),0,c),v.fill()}}}})})))()}w();export{C as default};