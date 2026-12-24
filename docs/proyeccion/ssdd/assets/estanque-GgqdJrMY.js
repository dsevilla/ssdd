import{n as e}from"./rolldown-runtime-CGguqr29.js";import{A as t,D as n,F as r,I as i,L as a,M as o,R as s,S as c,T as l,g as u,h as d,j as ee,k as f,w as p,x as m}from"./SlideWrapper-BxF5wURA.js";var h,g,_,v;function y(){return(y=e((()=>{h={grillo:`x...Xxx. x...Xxx. x...Xxx. x...Xxx.`,trompa:`.X..x... ........ .X..x... ........`,rana:`X....... ........ x....... ........`,eco:`......X- -....... ........ .......x`,gota:`........ .....X.. ......xx xxxxxxXx`,zapatero:`........ ..xx.... ........ X.xx....`,libelula:`.....x.. ....x... ......x. x.....x.`,escribano:`......X- ---..... ....X--- -----...`},g={vueltas:2,voces:[`grillo`,`trompa`,`rana`,`eco`,`gota`,`zapatero`,`libelula`]},_={vueltas:1,voces:[`grillo`,`trompa`,`gota`,`zapatero`,`libelula`,`escribano`]},v=[{vueltas:1,voces:[`grillo`]},{vueltas:1,voces:[`grillo`,`trompa`]},{vueltas:1,voces:[`grillo`,`trompa`,`gota`]},...Array.from({length:5},()=>[g,_,{...g,vueltas:1}]).flat()]})))()}var b,x,S,C,w,T,E,D,te,O,ne,k,A,re,ie,ae,j;function M(){return(M=e((()=>{d(),t(),c(),y(),b=104,x=900,S=[905,292],C=14,w=(e,t)=>{let n=x/(t-b);return[(e-l/2)/x*n,n]},T=(e,t)=>[l/2+x*e/t,b+x/t,x/t],E=[[1120,600,120,2.2],[955,672,84,4.4],[1232,478,82,.9],[1045,512,66,5.2],[1268,704,96,3.4],[60,640,132,5.6],[206,708,88,1.2],[214,556,60,3.9],[28,508,72,.4],[304,634,40,5],[170,372,46,4.6],[92,404,42,2],[262,338,30,.7],[520,716,66,5.4],[642,662,30,2.6],[748,706,46,.6],[912,436,38,3.2],[1006,392,36,1.4],[1166,372,42,4.9],[838,372,24,5.8],[1100,330,30,2.9],[1236,338,34,.2],[482,424,23,4],[562,332,19,1.8],[398,474,20,5.5],[352,398,26,2.4]],D=[[1192,552,62,1,.1],[884,640,46,.86,1],[128,574,60,.95,.25],[330,690,40,.42,.8],[1068,368,27,.9,.15],[300,356,22,.8,.9]],te=[{px:1040,py:519,talla:47,lado:1},{px:172,py:377,talla:27,lado:-1}],O=56,ne=`out vec2 uv; void main(){ vec2 k=vec2(gl_VertexID&1,gl_VertexID>>1)*2.; uv=k; gl_Position=vec4(k*2.-1.,0,1); }`,k=`precision highp float; in vec2 uv; out vec4 o;
const float HOR=${b}., F=${x}., PI=3.14159265; const vec2 LUNA=vec2(${S[0]}.,${S[1]}.);
float az(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float ru(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(az(i),az(i+vec2(1,0)),f.x),mix(az(i+vec2(0,1)),az(i+1.),f.x),f.y); }
`,A=`${k}
const vec3 LUZ=vec3(.50,.62,.60);
float mapa(vec3 p);
vec3 normal(vec3 p,float e){ vec3 n=vec3(0.); for(int i=0;i<4;i++){ vec3 k=vec3((i+3)>>1&1,i>>1&1,i&1)*2.-1.; n+=k*mapa(p+k*e); } return normalize(n); }
float sombra(vec3 p,float a,float b){ float s=1.,t=a; for(int i=0;i<22&&t<b;i++){ float d=mapa(p+LUZ*t); s=min(s,9.*d/t); t+=max(d*.7,a); if(s<.01) break; } return clamp(s,0.,1.); }
float elipse(vec3 p,vec3 r){ float a=length(p/r), b=length(p/(r*r)); return a*(a-1.)/max(b,1e-4); }
`,re=`${A}
uniform vec4 hoja[${E.length}],lejos[${O}],flor[${D.length}]; uniform float rosa[${D.length}]; uniform int espejo,finura;
// x: distancia; y: ángulo desde el corte; z: de 0 (centro) a 1 (borde)
vec3 unaHoja(vec3 p,int i){ vec4 h=hoja[i]; vec2 q=p.xz-h.xy; float r=length(q), k=float(i);
 if(r>h.z*1.35) return vec3(length(vec2(r-h.z*1.1,p.y)),0.,2.);
 float a=mod(atan(q.y,q.x)-h.w+PI,2.*PI)-PI, R=h.z*(1.+.018*sin(a*5.+k)+.011*sin(a*9.+k*2.3)), u=r/R;
 float y=.005+mod(k,3.)*.0025+h.z*(.085*smoothstep(.78,1.02,u)*(.45+.55*sin(a*2.+k*1.7))+.014*sin(a*3.+k)*u*u);
 return vec3(max(max(abs(p.y-y)-.0032,r-R),-r*(abs(a)-.09)),a,u); }
// x: pétalos; y: estambres
vec2 unaFlor(vec3 p,vec4 f){ vec3 q=(p-vec3(f.x,.015,f.y))/f.z; float b=length(q-vec3(0,.4,0)); if(b>1.3) return vec2((b-1.12)*f.z,1e3);
 float d=1e3, R=length(q.xz), g=atan(q.z,q.x);
 for(int k=0;k<4;k++){ float c=float(k), L=1.-.10*c, i=mix(1.36,.26+.29*c,f.w), s=PI/4., a=g+c*s*.5+.2; a-=s*floor(a/s+.5);
  vec3 e=vec3(cos(a)*R,q.y,sin(a)*R); float u=e.x*cos(i)+e.y*sin(i), v=e.y*cos(i)-e.x*sin(i), w=clamp(u/L,0.,1.);
  v-=.20*w*w*L+1.3*e.z*e.z-.03; d=min(d,elipse(vec3(u-L*.52,v,e.z),vec3(L*.5,.030,.185*(1.30-.75*w)))); }
 float e=elipse(q-vec3(0,.20,0),vec3(.20,.24,.20))+.022*sin(g*13.)*sin(q.y*26.);
 return vec2(d,e)*f.z; }
vec2 flores(vec3 p){ vec2 d=vec2(1e3); for(int i=0;i<${D.length};i++) d=min(d,unaFlor(p,flor[i])); return d; }
float mapa(vec3 p){ vec2 f=flores(p); float d=min(f.x,f.y); if(espejo==0) for(int i=0;i<${E.length};i++) d=min(d,unaHoja(p,i).x); return d; }

// La orilla y el cielo, según la dirección en que se mira
vec3 orilla(vec2 q){
 float haz=exp(-abs(q.x-.29)/.34);
 vec3 c=mix(vec3(.0100,.0205,.0225)*(.55+.9*haz),vec3(.0018,.0036,.0062),smoothstep(0.,.42,q.y));
 vec2 e=q*62., i=floor(e); float s=az(i+3.); vec2 k=vec2(az(i+11.),az(i+17.))*.7+.15;
 if(s>.86) c+=vec3(.55,.66,.72)*(.12+.5*pow(az(i+23.),4.))*smoothstep(.085,.02,length(e-i-k))*smoothstep(.08,.2,q.y);
 float alto=.030+.050*ru(vec2(q.x*5.+8.,1.))+.018*ru(vec2(q.x*24.,2.))+.010*ru(vec2(q.x*90.,3.))+.06*smoothstep(.15,.75,abs(q.x));
 c=mix(c,vec3(.0030,.0062,.0066)+vec3(.006,.013,.014)*exp(-q.y/.022)*(.5+haz),smoothstep(.003,-.003,q.y-alto));
 for(int j=0;j<96;j++){ float n=float(j), a=az(vec2(n,5.)), h=.045+.125*pow(az(vec2(n,6.)),1.6), x=(a-.5)*1.75;
  x+=.05*sin(x*17.); h*=.55+.75*smoothstep(.10,.55,abs(x+.05)); float v=q.y/h; if(v>1.) continue;
  float w=(.0011+.0019*az(vec2(n,7.)))*(1.-v*v*.8), eje=x+(az(vec2(n,8.))-.5)*.05*v*v;
  if(az(vec2(n,9.))>.72&&v>.74&&v<.94) w=.0034;
  float d=q.x-eje; c=mix(c,vec3(.0020,.0042,.0040)+vec3(.030,.052,.046)*haz*smoothstep(0.,w,d)*v,smoothstep(w,w*.45,abs(d))); }
 return c; }

vec4 mira(vec2 p){
 vec3 r=vec3((p.x-640.)/F,(HOR-p.y)/F,1.), a=vec3(0.,1.,0.); if(p.y<=HOR) return vec4(orilla(r.xy),1.);
 float T=-1./r.y, t; if(espejo==1){ a=r*T+a; a.y=0.; r.y=-r.y; T=T<4.8?.19/r.y:0.; t=0.; } else t=T*.80;
 bool toca=false; if(espejo==1||T<5.) for(int i=0;i<130;i++){ float d=mapa(a+r*t); if(d<.0006){ toca=true; break; } t+=d*.55+.0002; if(t>T) break; }
 if(toca){
  vec3 q=a+r*t, n=normal(q,.0014), v=normalize(r); vec2 f=flores(q); float som=sombra(q+n*.004,.006,.32), dif=max(dot(n,LUZ),0.)*som, bri=pow(max(dot(n,normalize(LUZ-v)),0.),38.)*som;
  if(min(f.x,f.y)<.004){
   int j=0; float m=1e3; for(int i=0;i<${D.length};i++){ float d=distance(q.xz,flor[i].xy)/flor[i].z; if(d<m){ m=d; j=i; } }
   if(f.y<f.x) return vec4(vec3(.34,.22,.045)*(.25+.8*dif)+.02,1.);
   vec3 color=mix(vec3(.44,.50,.47),mix(vec3(.46,.42,.44),vec3(.42,.16,.27),smoothstep(1.,.15,m)),rosa[j]); color=mix(color*vec3(.75,.85,.55),color,smoothstep(.0,.35,m));
   color*=.92+.08*sin(atan(q.z-flor[j].y,q.x-flor[j].x)*70.);
   // A contraluz los pétalos dejan pasar algo de luna
   return vec4(color*(.15+.72*dif+.26*max(dot(-n,LUZ),0.)+.10*n.y)+vec3(.10,.12,.11)*bri,1.);
  }
  vec3 h=vec3(1e3); int j=0; for(int i=0;i<${E.length};i++){ vec3 e=unaHoja(q,i); if(e.x<h.x){ h=e; j=i; } }
  float k=float(j), u=h.z, x=h.y*13./(2.*PI), n1=abs(fract(x)-.5)*u, n2=abs(fract(x*2.)-.5)*.5*u;
  float nervio=max(smoothstep(.055,.0,n1)*(1.-.6*u),smoothstep(.035,.0,n2)*smoothstep(.40,.65,u)*.55)*smoothstep(1.,.86,u);
  float mancha=ru(q.xz*26.+k)*.6+ru(q.xz*70.)*.4;
  vec3 color=mix(vec3(.026,.078,.052),vec3(.066,.112,.046),mancha*.7+.3*az(vec2(k,4.)));
  color=mix(color,vec3(.105,.052,.046),smoothstep(.80,1.,u)*.65+.25*step(.8,az(vec2(k,8.)))*mancha); color*=1.+.75*nervio-.35*smoothstep(.62,.85,mancha);
  // Gotas sueltas sobre la hoja
  vec2 g=q.xz*62., gi=floor(g), gc=vec2(az(gi+k),az(gi+k+9.))*.6+.2; float gota=step(.90,az(gi+31.))*smoothstep(.22,.10,length(g-gi-gc));
  vec3 c=color*(.20+.95*dif)+vec3(.075,.105,.100)*bri*(.5+mancha)+vec3(.20,.25,.24)*gota*smoothstep(.02,.14,g.x-gi.x-gc.x)*som;
  return vec4(c,1.); }
 if(espejo==1) return vec4(orilla(r.xy),1.);
 // Las hojas lejanas son planas
 vec2 s=vec2(r.x,1.)*T; for(int i=0;i<${O};i++){ vec2 q=s-lejos[i].xy; float l=length(q)/lejos[i].z; if(l>1.) continue; float a=mod(atan(q.y,q.x)-lejos[i].w+PI,2.*PI)-PI; if(abs(a)<.12) continue;
  float haz=exp(-abs(r.x-.29)/.30); vec3 c=mix(vec3(.018,.044,.034),vec3(.034,.056,.034),az(vec2(float(i),2.)))*(.55+.8*haz)*(1.+.5*smoothstep(.8,1.,l)); return vec4(mix(c,vec3(.010,.020,.022),smoothstep(5.,17.,T)),1.); }
 return vec4(0.); }
void main(){ vec2 p=vec2(uv.x,1.-uv.y)*vec2(1280.,720.), px=fwidth(p); vec4 s=vec4(0.);
 for(int i=0;i<finura;i++) for(int j=0;j<finura;j++) s+=mira(p+px*((vec2(i,j)+.5)/float(finura)-.5));
 s/=float(finura*finura); o=vec4(sqrt(max(s.rgb+(az(p*1.7)-.5)*.0008,0.)),s.a); }`,ie=`${A}
float infla, cierra;
float une(float a,float b,float k){ float h=clamp(.5+.5*(b-a)/k,0.,1.); return mix(b,a,h)-k*h*(1.-h); }
float palo(vec3 p,vec3 a,vec3 b,float r){ vec3 q=p-a,e=b-a; return length(q-e*clamp(dot(q,e)/dot(e,e),0.,1.))-r; }
float saco(vec3 p){ return length((p-vec3(.60+.16*infla,.40-.05*infla,0.))/vec3(1.,.92,1.12))-mix(.13,.36,infla); }
float ojos(vec3 p){ vec3 q=vec3(p.x,p.y,abs(p.z)); return length(q-vec3(.38,.80,.215))-.108; }
float cuerpo(vec3 p){ vec3 q=vec3(p.x,p.y,abs(p.z)); vec3 b=p-vec3(-.20,.40,0.); b.xy=mat2(.90,-.436,.436,.90)*b.xy;
 float d=elipse(b,vec3(.60,.31,.40)); d=une(d,elipse(p-vec3(.38,.60,0.),vec3(.37,.20,.35)),.10); d=une(d,length(q-vec3(.35,.77,.20))-.115,.06);
 d=une(d,elipse(q-vec3(-.40,.22,.40),vec3(.38,.19,.15)),.05); d=min(d,palo(q,vec3(-.62,.10,.44),vec3(-.05,.05,.58),.055)); d=min(d,palo(q,vec3(-.05,.04,.56),vec3(.16,.02,.66),.030)); d=min(d,palo(q,vec3(-.05,.04,.56),vec3(.20,.02,.54),.030));
 d=une(d,palo(q,vec3(.16,.42,.32),vec3(.20,.20,.45),.075),.06); d=une(d,palo(q,vec3(.20,.20,.45),vec3(.36,.04,.42),.050),.03); d=min(d,palo(q,vec3(.36,.03,.42),vec3(.52,.02,.50),.026)); d=min(d,palo(q,vec3(.36,.03,.42),vec3(.54,.02,.38),.026));
 return d-.010*(ru(p.xz*17.+p.y*9.)-.5); }
float mapa(vec3 p){ return min(min(cuerpo(p),saco(p)),ojos(p)); }
void main(){ float n=floor(uv.x*8.); infla=min(n,6.)/6.; cierra=step(6.5,n); if(cierra>.5) infla=0.; vec4 s=vec4(0.);
 for(int m=0;m<4;m++){ vec2 e=vec2(fract(uv.x*8.),uv.y)+(vec2(m&1,m>>1)-.5)*.5/256.; vec3 r=normalize(vec3(0.,-.30,1.)), a=vec3(e.x*2.4-1.2,e.y*1.5-.12,0.)-r*3.;
  float g=2.42, c=cos(g), z=sin(g); r.xz=mat2(c,z,-z,c)*r.xz; a.xz=mat2(c,z,-z,c)*a.xz; float t=1.5; bool toca=false;
  for(int i=0;i<90;i++){ float d=mapa(a+r*t); if(d<.0015){ toca=true; break; } t+=d*.7; if(t>5.) break; } if(!toca) continue;
  vec3 p=a+r*t, k=normal(p,.004), luz=normalize(vec3(-.75,.60,-.30)); float dif=max(dot(k,luz),0.), alto=.5+.5*k.y, borde=pow(1.-max(dot(k,-r),0.),3.), bri=pow(max(dot(k,normalize(luz-r)),0.),30.);
  float man=smoothstep(.52,.66,ru(p.xz*6.+3.)*.7+ru(p.xz*15.)*.3); vec3 col;
  if(saco(p)<.004){ col=mix(vec3(.17,.19,.12),vec3(.40,.40,.22),infla)*(.22+.35*alto+.6*dif)+vec3(.10,.11,.06)*borde*infla; }
  else if(ojos(p)<.004&&cierra<.5){ vec3 q=normalize(vec3(p.x,p.y,abs(p.z))-vec3(.38,.80,.215)); float pup=smoothstep(.20,.13,abs(q.y-.10))*smoothstep(.50,.40,abs(q.x-.55)); col=mix(vec3(.34,.24,.06),vec3(.004),pup)*(.35+.8*alto)+vec3(.8)*pow(bri,2.); }
  else { col=mix(vec3(.060,.135,.058),vec3(.022,.050,.028),man); col=mix(col,vec3(.17,.18,.11),smoothstep(.15,-.5,k.y)*.8); col=mix(col,vec3(.14,.20,.08),smoothstep(.035,.015,abs(abs(p.z)-.17))*step(p.x,.2)*step(.3,k.y)); col*=.18+.42*alto+.95*dif; col+=vec3(.10,.13,.115)*(bri*.7+borde*.30*alto); }
  s+=vec4(col,1.); }
 s*=.25; o=vec4(sqrt(s.rgb),s.a); }`,ae=`${k}
uniform sampler2D delante,detras,ranas; uniform float t,luna,bruma,reflejo; uniform int cuantas; uniform vec4 onda[${C}],luz[${D.length}],rana[2];
vec4 casilla(vec2 q,float n){ vec2 k=vec2((n+clamp(q.x,.01,.99))/8.,q.y); vec4 c=texture(ranas,k); return vec4(c.rgb*c.rgb,c.a); }
void main(){
 vec2 p=vec2(uv.x,1.-uv.y)*vec2(1280.,720.); vec4 d=texture(delante,uv); vec3 obj=d.rgb*d.rgb, c=obj; vec2 g=vec2(0.); float aro=0.;
 if(p.y>HOR){
  float hondo=p.y-HOR, z=F/(hondo+1.), cerca=smoothstep(13.,4.5,z); vec2 s=vec2((p.x-640.)/F*z,z);
  // Cada onda: dónde nació, cuánto hace y con qué fuerza
  for(int i=0;i<cuantas;i++){ vec2 q=s-onda[i].xy; float l=length(q), x=l-onda[i].z*.17; if(x>.16||x<-.62) continue;
   float ancho=.085+.030*onda[i].z, e=x+ancho; e=exp(-e*e/(ancho*ancho))*onda[i].w/(1.+1.1*l); float w=cos(x*68.); g+=q/max(l,.02)*w*e; aro+=e*pow(max(w,0.),5.); }
  g*=cerca; aro*=cerca;
  if(d.a<.996){
   vec2 mece=vec2(ru(s*vec2(4.,2.4)+vec2(t*.13,-t*.09)),ru(s*vec2(3.2,2.8)+vec2(7.-t*.10,t*.12)))-.5;
   vec2 mov=vec2(-g.x*30.,g.y*42.)+mece*vec2(5.,13.)*smoothstep(0.,120.,hondo);
   vec3 a=vec3(0.); for(int i=-1;i<=1;i++){ vec2 q=p+mov+vec2(0.,float(i)*(.4+hondo*.0016)); q.y=max(q.y,HOR+1.); vec3 m=texture(detras,vec2(q.x/1280.,1.-q.y/720.)).rgb; a+=m*m/3.; }
   a=a*reflejo*1.5*mix(1.,.55,smoothstep(60.,520.,hondo))+vec3(.0009,.0034,.0034);
   // La luna, rota por las ondas
   vec2 q=(p+mov*1.5-LUNA)/vec2(1.,1.06); float l=length(q);
   a+=vec3(.62,.72,.66)*luna*reflejo*(.50*smoothstep(23.,20.,l)*(1.-.30*ru(q*.13+4.))+.050*exp(-l/34.)+.022*exp(-l/130.));
   if(p.y>LUNA.y-60.&&abs(p.x-LUNA.x)<190.){ float vetas=pow(ru(vec2(p.x*.018+mece.x*2.,p.y*.17+t*.10)),3.); a+=vec3(.36,.46,.42)*luna*reflejo*.16*vetas*exp(-pow((p.x-LUNA.x)/(26.+.10*hondo),2.))*smoothstep(LUNA.y-60.,LUNA.y+30.,p.y)*smoothstep(720.,380.,p.y); }
   // Los anillos, verdes como los de la portada del disco; amarillean junto a la luna
   a+=mix(vec3(.13,.50,.28),vec3(.40,.50,.17),exp(-abs(p.x-LUNA.x)/260.))*aro*(.35+.65*luna);
   c=a*(1.-d.a)+obj;
  }
  c+=obj*(g.y*.7+aro*.5);
 }
 // Las flores se encienden por dentro con las trompas
 float claro=dot(obj,vec3(.4)); for(int i=0;i<${D.length};i++) if(luz[i].w>.003){ vec2 q=(p-luz[i].xy)/luz[i].z; float e=exp(-dot(q,q)*1.5); c+=vec3(.62,.50,.13)*luz[i].w*(e*claro*2.6+.045*exp(-length(q)*1.5)); }
 for(int i=0;i<2;i++){ float k=abs(rana[i].z); vec2 q=vec2((p.x-rana[i].x)/(k*2.4)*sign(rana[i].z)+.5,(rana[i].y-p.y)/(k*1.5)+.08); if(q.x<0.||q.x>1.||q.y<0.||q.y>1.) continue;
  float n=rana[i].w; vec4 r=n>6.5?casilla(q,7.):mix(casilla(q,floor(n)),casilla(q,min(floor(n)+1.,6.)),fract(n)); c=c*(1.-r.a)+r.rgb*(i==0?.85:.55); }
 // Bruma sobre el agua lejana
 float banda=exp(-pow((p.y-HOR-12.)/40.,2.)); if(banda>.004){ float n=ru(vec2(p.x*.0040+t*.016,p.y*.016))*.6+ru(vec2(p.x*.011-t*.012,p.y*.034+4.))*.4; c=mix(c,vec3(.013,.026,.027)*(.55+.9*exp(-abs(p.x-LUNA.x)/330.)*luna),clamp(banda*(.35+1.1*n)*bruma*1.5,0.,.92)); }
 c*=mix(.70,1.,min(luna,1.)); c*=1.-.35*pow(length((p-vec2(640.,380.))/vec2(900.,560.)),3.);
 o=vec4(pow(max(c,0.),vec3(.80))+(az(p+fract(t))-.5)/190.,1.); }`,j=(async e=>{let t=u(m),c=a(11),d=Math.random,g=e.gl(),_=e.capa(),[y,b,S]=await Promise.all([re,ie,ae].map(e=>r(g,ne,e))),k=(e,t)=>g.getUniformLocation(e,t),A=E.map(([e,t,n,r])=>{let[i,a]=w(e,t);return[i,a,n*a/x,r]}),j=D.map(([e,t,n,r])=>{let[i,a]=w(e,t);return[i,a,n*a/x,r]}),M=Array.from({length:O},()=>{let e=[-.62,-.38,.05,.4,.66][c()*5|0],t=5.2+c()**1.4*12;return[(e+(c()+c()-1)*.16)*t,t,.1+c()*.13,c()*p]});g.useProgram(y),g.uniform4fv(k(y,`hoja`),A.flat()),g.uniform4fv(k(y,`flor`),j.flat()),g.uniform4fv(k(y,`lejos`),M.flat()),g.uniform1fv(k(y,`rosa`),D.map(e=>e[4]));let oe=k(y,`espejo`),N=k(y,`finura`);g.uniform1i(oe,0),g.uniform1i(N,1);let se=performance.now();g.deleteTexture(await f(g,y,480,270,90));let ce=performance.now()-se,[le,ue,de]=ce<90?[1920,60,2]:ce<350?[1280,30,2]:[960,15,1];g.uniform1i(N,de);let fe=await f(g,y,le,le*9/16,ue);g.uniform1i(oe,1),g.uniform1i(N,1);let pe=await f(g,y,1280,720,ue),me=await f(g,b,2048,256,64);g.deleteProgram(y),g.deleteProgram(b),g.useProgram(S),g.viewport(0,0,g.drawingBufferWidth,g.drawingBufferHeight),[fe,pe,me].forEach((e,t)=>{g.activeTexture(g.TEXTURE0+t),g.bindTexture(g.TEXTURE_2D,e),g.uniform1i(k(S,[`delante`,`detras`,`ranas`][t]),t)}),g.uniform1f(k(S,`luna`),t.luna),g.uniform1f(k(S,`bruma`),t.bruma),g.uniform1f(k(S,`reflejo`),t.reflejo);let he=k(S,`t`),ge=k(S,`onda`),_e=k(S,`cuantas`),ve=k(S,`luz`),ye=k(S,`rana`),P=Array.from({length:C},()=>({x:0,z:0,edad:0,fuerza:0})),be=C,xe=e=>e.fuerza*Math.exp(-e.edad/2.1)*s(e.edad*4);function F(e,t,n,r=0){let i=e=>e.fuerza*Math.exp(-e.edad/2.1),a=P.slice(0,be).reduce((e,t)=>i(e)<=i(t)?e:t);Object.assign(a,{x:e,z:t,fuerza:n,edad:r})}let I=(e,t,n=1.12)=>A.every(([r,i,a])=>Math.hypot(e-r,t-i)>a*n)&&j.every(([n,r,i])=>Math.hypot(e-n,t-r)>i);function Se(){for(let e=0;e<20;e++){let[e,t]=w(160+d()*960,300+d()*380);if(I(e,t))return[e,t]}return w(640,500)}let L=te.map(e=>({...e,sitio:w(e.px,e.py),nota:9,dura:0,parpadeo:2+d()*6})),R=D.map(()=>0),z=0,B=[[560,520],[760,560],[440,610],[690,420],[820,500],[610,590]].map(([e,t])=>{let[n,r]=w(e,t);return{x:n,z:r,vx:0,vz:0,rumbo:c()*p,tensa:0}}),V={x:0,z:0,prisa:0,dura:0};[V.x,V.z]=w(700,336);let H=Array.from({length:8},(e,t)=>({a:c()*p,r:.05+c()*.2,v:(t%2?1:-1)*(.7+c()*.8),f:c()*p,estela:[]})),Ce=Array.from({length:16},()=>[c()*p,c()*p,.6+c(),.7+c()]),U=(e,t,n,r)=>({x:e,h:t,w:n,incl:r,f:c()*p,tono:c(),golpe:0}),W=[U(-6,520,13,.02),U(16,392,10,.12),U(34,468,9,.03),U(58,286,9,.24),U(-14,620,10,.1),U(82,210,7,.38),U(1286,560,13,-.04),U(1262,430,11,-.09),U(1244,330,9,-.2),U(1296,640,10,-.1),U(1226,232,7,-.34),U(1274,500,8,-.02)],G=W[7],we=[W[2],W[11]],K=(e,t,n)=>{let r=.012*Math.sin(n*.7+e.f)+.006*Math.sin(n*1.7+e.f*2)+e.golpe*.006*Math.sin(n*46);return[e.x+e.h*(e.incl*t*t+r*t**1.6),744-e.h*t*(1-.1*Math.abs(e.incl)*t)]},q=0,J={x:0,y:0,vx:0,vy:0,mx:0,my:0,giro:-.4,vuelos:0,casa:0,espera:0};[J.x,J.y]=K(we[0],1,0);let Te={x:1150,y:470,f:0,en:0,dx:0,dy:0},Ee=Object.fromEntries(Object.entries(h).map(([e,t])=>[e,t.replace(/\s/g,``)])),Y=15/t.pulso,X=0,Z=0,Q=0,De=0,Oe=Ee.grillo.length,ke={x:0,z:0,dx:0,dz:0,paso:-9},Ae={grillo(e){q=e;for(let t of W)t.golpe=Math.max(t.golpe,.25*e);G.golpe=e},trompa(e){z=(z+1+(d()*2|0))%D.length,R[z]=e;let[t,n,r]=j[z];F(t,n-r*.5,.35*e)},zapatero(){if(!t.insectos)return;let e=B[d()*B.length|0];for(let t=0;t<12;t++){let n=e.rumbo+(d()-.5)*(1.6+t*.4),r=.16+d()*.16,i=e.x+Math.cos(n)*r,a=e.z+Math.sin(n)*r,[o,s]=T(i,a);if(!(o<190||o>1090||s<290||s>690||!I(i,a,1.2)||!I((i+e.x)/2,(a+e.z)/2,1.1))){F(e.x,e.z,.34),Object.assign(e,{rumbo:n,vx:Math.cos(n)*r*5,vz:Math.sin(n)*r*5,tensa:1});return}}e.rumbo+=Math.PI*(.5+d())},gota(e){if(e===1&&Z-ke.paso>1){let[e,t]=Se();return F(e,t,.9)}let t=ke;if(Z-t.paso>1){let[e,n]=w(300+d()*680,330+d()*200),r=(d()-.5)*1.2+(e>0?Math.PI:0);Object.assign(t,{x:e,z:n,dx:.11*Math.cos(r),dz:.11*Math.sin(r)})}t.paso=Z,t.x+=t.dx,t.z=Math.max(1.6,t.z+t.dz),I(t.x,t.z,1)&&F(t.x,t.z,.42*e)},escribano(e,t){V.prisa=1,V.dura=t,F(V.x,V.z,.3*e)},rana:(e,t)=>$(0,e,t),eco:(e,t)=>$(1,.8*e,t),libelula(){let e=J;e.vuelos===0&&(e.vuelos=3+(d()*3|0)),--e.vuelos<=0?(e.vuelos=0,e.casa=d()<.5?0:1):(e.mx=(e.x<640?!(d()<.8):+(d()<.8))?960+d()*260:70+d()*230,e.my=230+d()*330)}};function $(e,t,n){let r=L[e];r.nota=0,r.dura=n,F(r.sitio[0],r.sitio[1],1.15*t)}function je(){let e=Z%Oe;for(let t of v[Q].voces){let n=Ee[t],r=n[e];if(r!==`x`&&r!==`X`)continue;let i=/^-*/.exec(n.slice(e+1))[0].length;Ae[t](r===`X`?1:.65,i*Y)}++Z%Oe||++De<v[Q].vueltas||(Q=(Q+1)%v.length,De=0)}F(L[0].sitio[0],L[0].sitio[1],1.1,1.5),F(...w(600,500),.8,1.1);function Me(e,n,r){let a=[],o=[];for(let e=0;e<=12;e++){let t=e/12,[i,s]=K(n,t,r),c=n.w*.5*(1-t**2.2)+.3;a.push([i-c,s]),o.push([i+c,s])}e.beginPath(),a.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n));for(let t=12;t>=0;t--)e.lineTo(o[t][0],o[t][1]);e.closePath(),e.fillStyle=`rgb(${4+n.tono*5},${11+n.tono*9},${10+n.tono*5})`,e.fill(),e.beginPath(),(n.x<640?o:a).forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.strokeStyle=i([112,158,134],(.13+.12*n.tono+.12*n.golpe)*Math.min(t.luna,1.4)),e.lineWidth=.9,e.stroke()}function Ne(e,t){let[n,r]=K(G,.66,t),[a,s]=K(G,.72,t);e.save(),e.translate(n-5,r),e.rotate(Math.atan2(s-r,a-n));let c=q*Math.sin(t*60);e.lineCap=`round`,e.strokeStyle=`rgba(74,72,46,.95)`,e.lineWidth=1.5,e.beginPath(),e.moveTo(-5,-2),e.lineTo(-13,-11),e.lineTo(-17,4),e.moveTo(3,-1),e.lineTo(6,5),e.moveTo(7,-1),e.lineTo(11,5),e.stroke(),e.fillStyle=`#231f13`,e.beginPath(),e.ellipse(-2,-3,12,4.4,0,0,p),e.fill(),e.fillStyle=`#39321c`,e.beginPath(),e.arc(10,-3.4,4.2,0,p),e.fill(),e.save(),e.translate(5,-5),e.rotate(.1+q*.34+c*.1),e.fillStyle=i([o(74,168,q),o(66,146,q),o(36,70,q)],.92),e.beginPath(),e.ellipse(-8,-.6,10,2.7,0,0,p),e.fill(),e.restore(),e.fillStyle=`rgba(205,220,190,.75)`,e.fillRect(11.2,-5.2,1.3,1.3),e.strokeStyle=`rgba(128,128,88,.65)`,e.lineWidth=.6,e.beginPath(),e.moveTo(12,-6),e.quadraticCurveTo(24,-17,38+Math.sin(t*.9)*3,-13),e.moveTo(12,-6),e.quadraticCurveTo(20,-20,32,-23+Math.sin(t*.7+1)*3),e.stroke(),e.restore()}function Pe(e,t){let n=Math.cos(t.rumbo),r=Math.sin(t.rumbo),a=(e,i)=>T(t.x+(n*e-r*i)*.03,t.z+(r*e+n*i)*.03),[s,c,l]=T(t.x,t.z),u=l*.008,d=ee((l-200)/180,.35);e.lineWidth=Math.max(.5,l*.0016),e.strokeStyle=i([104,134,118],.55*d);let f=1+.35*t.tensa;for(let t of[-1,1])for(let[n,r,o]of[[.45,1.05,.42],[.1,.55*(2-f),1.25],[-.15,-1.15*f,.95]]){let[s,c]=a(n,0),[ee,f]=a((n+r)/2,t*o*.62),[m,h]=a(r,t*o);e.beginPath(),e.moveTo(s,c-u),e.lineTo(ee,f-u*1.6),e.lineTo(m,h),e.stroke(),e.fillStyle=i([150,196,172],.2*d),e.beginPath(),e.ellipse(m,h,l*.0046,l*.0021,0,0,p),e.fill()}let[m,h]=a(-.75,0),[g,_]=a(.62,0);e.lineCap=`round`,e.lineWidth=l*.0085,e.strokeStyle=i([26,34,28],1),e.beginPath(),e.moveTo(m,h-u),e.lineTo(g,_-u),e.stroke(),e.lineWidth=l*.0026,e.strokeStyle=i([150,178,154],.5*d),e.beginPath(),e.moveTo(o(m,s,.3),o(h,c,.3)-u*1.3),e.lineTo(g,_-u*1.3),e.stroke()}function Fe(e,t){let n=J,r=n.vuelos>0||Math.hypot(n.vx,n.vy)>40;e.save(),e.translate(n.x,n.y),e.rotate(n.giro);for(let[n,a,o]of[[5,1.38,40],[-1,1.82,37]])for(let s of[-1,1]){let c=r?3:1;for(let l=0;l<c;l++){if(e.save(),e.translate(n,0),e.rotate(s*(a+(r?(l-1)*.17+.05*Math.sin(t*70+n):.05*Math.sin(t*.8+n)))),e.scale(1,s),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(o*.3,-4.5,o*.8,-5.5,o,-1.5),e.bezierCurveTo(o*.98,4,o*.45,6,0,1.2),e.fillStyle=i([150,222,192],r?.07:.14),e.fill(),!r){e.strokeStyle=`rgba(176,226,204,.42)`,e.lineWidth=.55,e.stroke(),e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(o*.5,-2.4,o*.97,-.6),e.moveTo(0,.4),e.quadraticCurveTo(o*.5,1.4,o*.9,2);for(let t=.3;t<.95;t+=.13)e.moveTo(o*t,-3.6),e.lineTo(o*(t+.03),3.4);e.strokeStyle=`rgba(176,226,204,.17)`,e.stroke(),e.fillStyle=`rgba(196,186,92,.6)`,e.fillRect(o*.84,-4,4,1.7)}e.restore()}}for(let t=0;t<9;t++)e.fillStyle=t%2?`#123a37`:`#3f8f7c`,e.beginPath(),e.ellipse(-7-t*4.4,.02*t*t,2.6,t===8?1.7:1.35,0,0,p),e.fill();e.fillStyle=`#2b6a59`,e.beginPath(),e.ellipse(1,0,7,3.4,0,0,p),e.fill(),e.fillStyle=`#7da04c`;for(let t of[-1,1])e.beginPath(),e.arc(9.2,t*1.9,2.3,0,p),e.fill();e.restore()}function Ie(e){let t=Te,n=Math.abs(Math.sin(t.f));e.save(),e.translate(t.x,t.y),e.rotate(.3*Math.sin(t.f*.13));for(let t of[-1,1])e.save(),e.scale(t*(.25+.75*n),1),e.fillStyle=`rgba(196,196,170,${.42+.2*n})`,e.beginPath(),e.moveTo(0,-1),e.lineTo(9,-6),e.lineTo(7.5,1),e.lineTo(4,5),e.lineTo(0,2),e.fill(),e.restore();e.fillStyle=`rgba(120,112,88,.9)`,e.beginPath(),e.ellipse(0,0,1.2,3.8,0,0,p),e.fill(),e.restore()}let Le=1,Re=new Float32Array(56),ze=new Float32Array(D.length*4),Be=new Float32Array(8);return{detalle(e){Le=e,be=Math.max(5,Math.round(C*e))},avanza(e,t){for(X+=t;X>=Y;X-=Y)je();for(let e of P)e.fuerza&&(e.edad+=t,e.edad>9&&(e.fuerza=0));R.forEach((e,n)=>R[n]=e*Math.exp(-t/.75)),q*=Math.exp(-t/.09);for(let e of W)e.golpe*=Math.exp(-t/.16);for(let e of L)e.nota+=t,(e.parpadeo-=t)<-.14&&(e.parpadeo=3+d()*7);for(let e of B){let n=Math.exp(-5*t);e.x+=e.vx*(1-n)/5,e.z+=e.vz*(1-n)/5,e.vx*=n,e.vz*=n,e.tensa*=Math.exp(-t/.2)}(V.dura-=t)<0&&(V.prisa*=Math.exp(-t/.6));for(let n of H){n.a+=n.v*t*(1+7*V.prisa);let r=n.r*(1+.45*Math.sin(n.a*.37+n.f)),i=V.x+.1*Math.sin(e*.05+n.f)+Math.cos(n.a)*r,a=V.z+1.7*Math.sin(n.a)*r+.2*Math.sin(e*.07);n.estela.push([i,a]),n.estela.length>22&&n.estela.shift()}let n=J;n.vuelos||([n.mx,n.my]=K(we[n.casa],1,e));let r=Math.hypot(n.mx-n.x,n.my-n.y);if(!n.vuelos&&r<3){[n.x,n.y]=[n.mx,n.my],n.vx=n.vy=0;let e=n.casa?Math.PI+.45:-.45;n.giro+=Math.atan2(Math.sin(e-n.giro),Math.cos(e-n.giro))*Math.min(1,t*6)}else{let i=Math.min(1,t*7),a=Math.min(620,r*4.5);if(n.vx+=((n.mx-n.x)/(r||1)*a-n.vx)*i,n.vy+=((n.my-n.y)/(r||1)*a-n.vy)*i,n.x+=n.vx*t,n.y+=n.vy*t+Math.sin(e*5)*6*t,r>25){let e=Math.atan2(n.vy*.45,n.vx);n.giro+=Math.atan2(Math.sin(e-n.giro),Math.cos(e-n.giro))*i}}let i=Te;if((i.en-=t)<0){let e=d()*p;i.dx=1172+Math.cos(e)*74-i.x,i.dy=468+Math.sin(e)*58-i.y,i.en=.35+d()*.7}i.f+=t*27,i.x+=i.dx*t*1.1,i.y+=i.dy*t*1.1+Math.sin(i.f*.5)*22*t},pinta(e){let r=0;for(let e of P){let n=xe(e)*t.coro;n>.004&&Re.set([e.x,e.z,e.edad,n],4*r++)}D.forEach(([e,t,n],r)=>ze.set([e,t-n*.3,n,R[r]],r*4)),L.forEach((e,t)=>{let n=s(e.nota/.1)*(1-s((e.nota-.14-e.dura)/.3))*(e.dura?.9+.1*Math.sin(e.nota*55):1);Be.set([e.px,e.py,e.talla*e.lado,e.parpadeo<0&&n<.05?7:n*5.99],t*4)}),g.uniform1f(he,e%3600),g.uniform1i(_e,r),g.uniform4fv(ge,Re),g.uniform4fv(ve,ze),g.uniform4fv(ye,Be),g.drawArrays(g.TRIANGLES,0,3);let a=_,o=Le*t.insectos;a.clearRect(0,0,l,720),a.lineJoin=`round`,a.fillStyle=`rgba(150,176,160,.34)`;for(let[t,n,r,i]of Ce.slice(0,Math.round(Ce.length*o)))a.fillRect(930+46*Math.sin(e*1.3*r+t)+13*Math.sin(e*5.1*i+n),206+21*Math.sin(e*1.7*i+n)+9*Math.sin(e*6.3*r+t),1.3,1.3);for(let e of H.slice(0,Math.round(H.length*o))){let t=e.estela.map(([e,t])=>T(e,t));a.lineWidth=.9;for(let e=1;e<t.length;e++)a.strokeStyle=i([104,186,134],(e/t.length)**2*(.16+.4*V.prisa)),a.beginPath(),a.moveTo(t[e-1][0],t[e-1][1]),a.lineTo(t[e][0],t[e][1]),a.stroke();let n=t.at(-1);n&&(a.fillStyle=`#0a100e`,a.beginPath(),a.ellipse(n[0],n[1]-1,3.1,2,0,0,p),a.fill(),a.fillStyle=`rgba(214,232,214,.7)`,a.fillRect(n[0]+.3,n[1]-2.3,1.3,1))}for(let e of B.slice(0,Math.round(B.length*o)).sort((e,t)=>t.z-e.z))Pe(a,e);t.insectos&&Ie(a);for(let t of W)Me(a,t,e);t.insectos&&(q>.03&&n(a,...K(G,.67,e),34,[190,180,90],.1*q),Ne(a,e),Fe(a,e))}}})})))()}M();export{j as default};