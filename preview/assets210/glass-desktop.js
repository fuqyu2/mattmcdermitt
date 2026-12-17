window.__ready210=new Promise((resolve,reject)=>{
 const launch=()=>{try{

// 210. Compile the wall and title alongside the rest of the download.
window.__boot210=(()=>{
const cv=document.getElementById('c');
const gl=cv.getContext('webgl2',{antialias:false,alpha:true,premultipliedAlpha:true,depth:false,stencil:false,powerPreference:'high-performance'});
const GLS=(()=>{const B=[1.34533359,0.209073176,0.937357162],C=[0.00997743871,0.0470450767,111.886764],n=nm=>{const l=nm*nm/1e6;return Math.sqrt(1+B[0]*l/(l-C[0])+B[1]*l/(l-C[1])+B[2]*l/(l-C[2]));};
  const NB=[650,600,560,520,480,440].map(w=>+n(w).toFixed(4)),NBW=[.0036,.0036,.0041,.0052,.0069,.0079];      // six bands of the spectrum, and the slice each stands for (half the way to the band on either side)
  return {n,NB,NBW,N0:NB[3],n0:+(NB.reduce((a,b)=>a+b,0)/6).toFixed(4),red:NB[0],violet:NB[5]};})();
const STEEL='vec3(.55,.72,1.)';
const GLASS_GLSL=`
uniform vec4 uGA,uGB,uGC,uGD,uGF,uGG,uGH,uGI,uGJ,uLy; uniform float uLx[30];
float gsdf(vec2 q){ q/=uGG.z; vec2 lu=vec2(.5+.5*q.x,.5-.5*q.y); float s=uGG.x*uGA.z*uGG.z/uGG.y, e=1./uGG.y; if(lu.x<=e||lu.x>=1.-e||lu.y<=e||lu.y>=1.-e) return s;      // (the sheet's last two pixels are left out: the next picture on the same sheet shows through them)
  return (textureLod(uMask,uGF.xy+lu*uGF.zw,0.).r-.5)*2.*s; }
float gpulse(float x){ float xx=.5+.5*clamp(x,-1.,1.), u=fract((uGC.x-uGC.y*xx)/uGB.z), up=uGB.w, s=u<up?u/up:1.-(u-up)/(1.-up); s=s*s*(3.-2.*s);
  return (uGB.x+(uGB.y-uGB.x)*s)*(1.+uGC.z)*clamp((uGC.w-(uGH.x-.12)*xx)/.12,0.,1.); }
`;
const VS_WALL=`#version 300 es
precision highp float; precision highp int;
layout(location=0) in vec4 aPos; layout(location=1) in vec4 aNrm; layout(location=2) in vec4 aInf;
layout(location=3) in vec4 aC0; layout(location=4) in vec4 aC1; layout(location=5) in vec4 aC2; layout(location=6) in vec4 aC3; layout(location=7) in vec4 aC4; layout(location=8) in vec4 aC5;
uniform highp sampler2D uRows; uniform sampler2D uColT;
uniform vec4 uEye,uWin,uGeo,uGeo2,uNameC,uBoxK,uRigB,uLK,uNameZ,uBox,uSeam,uCam,uShd,uShA,uShB,uShC,uRip,uPd; uniform float uBoxS; uniform highp sampler2D uAux; uniform ivec4 uGrid; uniform mat3 uRoomR; uniform vec2 uCanvasV,uPc; uniform mat3 uTH; uniform vec4 uTM; const vec4 uFl=vec4(0.); uniform ivec2 uFg;
flat out vec4 vP0; flat out vec4 vP1; flat out vec4 vP2; flat out vec4 vP3; flat out vec4 vCv0; flat out vec4 vCv1; flat out vec4 vCv2;
flat out vec4 vK; flat out vec4 vB; flat out vec4 vRC; flat out vec4 vCl; flat out vec4 vGr; flat out vec4 vCn; flat out vec4 vNb;
out vec4 vQ; out vec4 vD1; out vec4 vD2; out vec4 vS;
const float BIG=1e9, N0=${GLS.N0}, n0=${GLS.n0};
// MATRIX 63, the risen screen's shadow on a cube that stands lower (zc: that cube's own front). The screen's outline, shifted away
// from the light by how far the screen stands over the cube; a soft edge that widens with that height, and a tight dark at the edge
float shAt(vec3 P,float zc){ float h=uShA.x-zc; if(uShA.y<=0.||h<=1e-3) return 0.;
  vec2 q=abs(P.xy-uShB.xy-uShC.xy*h)-uShB.zw; float d=length(max(q,0.))+min(max(q.x,q.y),0.), pen=uShC.z*h+1e-3;
  return uShA.y*clamp(h/uShA.z,0.,1.)*(.7*(1.-smoothstep(-.1*pen,pen,d))+.3*exp(-max(d,0.)/(uShC.w*h+1e-3))); }
vec2 cellC(ivec2 g){ return vec2((float(g.x)-.5*float(uGrid.x-1))*uGeo2.x,(.5*float(uGrid.y-1)-float(g.y))*uGeo2.y); }
bool inW(ivec2 g){ return g.x>=0&&g.y>=0&&g.x<uGrid.x&&g.y<uGrid.y; }
bool blk(ivec2 g){ return g.x>=uGrid.z&&g.x<=uGrid.z+1&&g.y>=uGrid.w&&g.y<=uGrid.w+1; }
float lvR(ivec2 g){ if(uFl.x>.5) return g==uFg?uFl.z:uFl.y; return inW(g)?texelFetch(uRows,ivec2(0,g.y*uGrid.x+g.x),0).x:0.; }
float lvl(ivec2 g){ float z=lvR(g); return (uPd.w>.5&&blk(g))?min(z,uPd.z):z; }      // (MASTER_LIGHT13: the title's cells stand where its face stands now, under the wall's face)      // a cube's level (an outer cube stands on the top level)
float sc(float z){ return uEye.z/(uEye.z-z); }
// MATRIX 43: the title's place is an open hole: the cubes round it see nothing there, a long way down (their own backs stop them)
float lvE(ivec2 g,float z0,bool me){ return (!me&&blk(g))?z0-1e3:lvl(g); }
vec2 U[8]; int gN; float gOri; vec2 gHb;

// one edge of the piece, moved out (k over 0) or in by k boxes: its own direction (pointing out), and where it stands
vec3 offL(int e,float k){ vec2 a=U[e], d=U[e+1==gN?0:e+1]-a; float l=length(d); if(l<1e-6) return vec3(0.);
  vec2 nr=gOri*vec2(d.y,-d.x)/l; return vec3(nr,dot(nr,a)+k*(abs(nr.x)*gHb.x+abs(nr.y)*gHb.y)); }
vec2 meetL(vec3 A,vec3 B,vec2 p){ float det=A.x*B.y-A.y*B.x; if(abs(det)>1e-3) return vec2(A.z*B.y-B.z*A.y,A.x*B.z-B.x*A.z)/det;
  return p+A.xy*(A.z-dot(A.xy,p)); }
void hide(){ gl_Position=vec4(2.,2.,2.,1.); vP0=vP1=vP2=vP3=vCv0=vCv1=vCv2=vK=vB=vRC=vCl=vGr=vCn=vNb=vec4(0.); vQ=vD1=vD2=vS=vec4(0.); }
void main(){
  int id=int(aInf.x+.5), kind=int(aNrm.w+.5), n=int(aInf.y+.5), role=int(aPos.w+.5);
  vec4 r0=texelFetch(uRows,ivec2(0,id),0), r3=texelFetch(uRows,ivec2(3,id),0), a1=texelFetch(uAux,ivec2(1,id),0);
  if(uFl.x>.5){ r0.x=uFl.z; r0.y=0.; }      // (MASTER_LIGHT59: a floating cube: its own level, still)
  vec2 gs=vec2(0.); if(a1.y>.5){ float qx=floor(a1.y/4096.); gs=(vec2(qx,a1.y-4096.*qx)-2048.)*.000732421875; }      // (MASTER_LIGHT11: MATRIX69's water under the cut glass: its slope here)
  ivec2 g=ivec2(int(floor(r3.x+.5)),int(floor(r3.y+.5)));
  float z0=r0.x, ZR=uGeo.w, GAP=uGeo.z, D=uEye.z; vec2 h=uGeo.xy, E=uEye.xy; vec3 E3=vec3(E,D);
  int ck=int(r0.w+.5); bool me=ck==1, wallc=ck==3;
  vec2 cc=cellC(g), cen=me?uNameC.xy:cc, hp=me?uNameC.zw:h;
  // MATRIX 45: only what is on screen. A cube whose box (front to back, its seams and a margin round it) falls wholly off the window
  // is not drawn: its vertices go nowhere, and nothing after this point is worked out for them
  if(uCam.y>0.&&!me&&!wallc){ vec2 hq=hp+2.*GAP; float sf=sc(z0+uCam.w), sb=sc(z0-uBox.x-uCam.w);
    vec2 qa=cen-hq-E, qb=cen+hq-E, lo9=E+min(qa*sf,qa*sb), hi9=E+max(qb*sf,qb*sb), P0=uPc+lo9*uWin.xy, P1=uPc+hi9*uWin.xy;
    if(P1.x<-uCam.z||P0.x>2.*uWin.z+uCam.z||P1.y<-uCam.z||P0.y>2.*uWin.w+uCam.z){ hide(); return; } }
  // which way the cell lies from the point straight under the eye, and the three cubes on the eye's side
  vec2 lo=cc-h, hi=cc+h, dS=vec2(lo.x>E.x?1.:(hi.x<E.x?-1.:0.),lo.y>E.y?1.:(hi.y<E.y?-1.:0.)), sg=vec2(dS.x==0.?1.:dS.x,dS.y==0.?1.:dS.y);
  ivec2 gX=g-ivec2(int(dS.x),0), gY=g+ivec2(0,int(dS.y)), gD=ivec2(gX.x,gY.y);
  float zT=z0-ZR, sC=sc(zT);
  // a side: is it toward the eye, and how far down does it show (the top of the cube it faces)
  int si=int(aInf.z+.5); bool fillK=kind==9, sideK=kind>=5&&!fillK; float zF=zT, zFd=zT; vec2 fo=vec2(0.); vec3 mS=vec3(0.,0.,1.);
  if(sideK){
    mS=si==0?vec3(1.,0.,0.):(si==1?vec3(-1.,0.,0.):(si==2?vec3(0.,1.,0.):vec3(0.,-1.,0.)));
    bool vis=si==0?dS.x<0.:(si==1?dS.x>0.:(si==2?dS.y<0.:dS.y>0.));
    zF=lvE(g+ivec2(int(mS.x),-int(mS.y)),z0,me)-ZR;
    // MATRIX 43: a whole box one cube deep: a side ends at its own back, wherever the cube beside it stands; standing on that
    // cube (it is less than a cube lower) it covers the seam to it, as before, and otherwise it stops at its own outline
    bool onN=true; if(uBox.x>0.&&!me&&!wallc){ bool hb=blk(g+ivec2(int(mS.x),-int(mS.y))), pw=uPd.x>(uBoxS>0.?uBoxS:uBox.x)&&hb; float zb=z0-(pw?uPd.x:(hb?min(uBox.x,1.5*(uBoxS>0.?uBoxS:uBox.x)):uBox.x)); if(zF<zb){ zF=zb; onN=false; } }      // (MASTER_LIGHT13: a wall of the title's hole runs on down to the cube)
    if(!vis||zF>=zT-1e-5){ hide(); return; }
    // MATRIX 25: a side's foot is the rim of the cube it faces, corner to corner. Its two lower corners stand on that cube's own
    // edge (a seam away, at that cube's rim), so on the screen the side runs from its own edge to that edge along their whole
    // length, wherever the eye stands: nothing is left of the seam under it, at its ends or looking straight down it
    zFd=zF; fo=onN?mS.xy*GAP:vec2(0.);
  }
  // MATRIX 25, the fill (kind 9), drawn last, by what is left of each pixel (the screen keeps how much of a pixel the pieces have
  // claimed). One ring a cube: from just inside its own outline out to a box that holds everything round it that can be left
  // open: on its sides toward the eye's foot, the seams, its own sides down to the lowest of the three cubes on the eye's side and
  // the crossing of the four; on a border cube's outer side, out to the top level's own edge (the window's). On every other side
  // the ring is closed: that seam is the next cube's. A facet adds its light without claiming the pixel, so the fill never lies
  // inside another cube's outline (it is not drawn there, and its box stops short of the far edges of the cubes on the eye's side)
  
  if(fillK&&(me||wallc)){hide();return;}
  vec3 L[8]; L[0]=aC0.xyz; L[1]=vec3(aC0.w,aC1.xy); L[2]=vec3(aC1.zw,aC2.x); L[3]=aC2.yzw; L[4]=aC3.xyz; L[5]=vec3(aC3.w,aC4.xy); L[6]=vec3(aC4.zw,aC5.x); L[7]=aC5.yzw;
  
  vec3 Pbase=vec3(cen+L[0].xy,z0+L[0].z);
  for(int i=0;i<n;i++){
    vec3 a=L[i]; bool foot=a.z<-900.;
    U[i]=((cen+a.xy+(foot?fo:vec2(0.))-E)*sc(foot?zFd:z0+a.z))*uWin.xy;
  }
  for(int i=n;i<8;i++)U[i]=U[n-1];
  sg=vec2(1.);
  float ar=0.; for(int i=0;i<n;i++){ vec2 a=U[i], b=U[i+1==n?0:i+1]; ar+=a.x*b.y-a.y*b.x; }
  float ori=ar>=0.?1.:-1.;
  // the box: the pixel, wider and taller by half the cube's travel this frame
  vec2 trv=abs(((me?cen:cc)-E)*uWin.xy)*(sC*sC*abs(r0.y)/D*uBoxK.x), hb=.5+.5*min(trv,vec2(uBoxK.y));
  gN=n; gOri=ori; gHb=hb;
  vec2 rl=cen-hp, rh=cen+hp;
  vec2 ra=sg*((rl-E)*sC)*uWin.xy, rb=sg*((rh-E)*sC)*uWin.xy, rmn=min(ra,rb), rmx=max(ra,rb);
  vec2 O[4]; for(int q=0;q<4;q++){ vec2 ow=vec2((q&1)==0?rl.x:rh.x,(q&2)==0?rl.y:rh.y); O[q]=sg*((ow-E)*sC)*uWin.xy; }
  vec3 mw=vec3(cen+aPos.xy,z0); vec2 midU=sg*((mw.xy-E)*sc(mw.z))*uWin.xy;
  // where this corner of the mesh goes
  vec2 pv;
  if(role<4){ vec2 mn=U[0], mx=U[0]; for(int i=1;i<n;i++){ mn=min(mn,U[i]); mx=max(mx,U[i]); }
    pv=vec2((role&1)==0?mn.x-hb.x-.02:mx.x+hb.x+.02,(role&2)==0?mn.y-hb.y-.02:mx.y+hb.y+.02); }
  else if(role==4){ pv=midU; }      // (a front's middle: the same point in every part of its core)
  else if(role<24||(role>=32&&role<40)){ int i=role&7; bool outw=role>=16; float k=role>=32?-1.3:outw?1.:-1.02;
    int ia=i==0?n-1:i-1, ib=i; vec2 p=U[i]; vec3 A=offL(ia,k), B=offL(ib,k);
    pv=meetL(A,B,p);
    
    if(role>=32){
      vec2 d=abs(U[0]-U[3]);
      if((si<2?d.x-2.6*hb.x:d.y-2.6*hb.y)<=.02)pv=.25*(U[0]+U[1]+U[2]+U[3]);
    }else if(!outw){
      if(kind<=2){      // a front. An edge so short that, drawn in, its two corners would change places: the two are one corner,
        // where the edges before and after it meet (every part of the front works this out from the same corners)
        int ic=ib+1==n?0:ib+1, iz=ia==0?n-1:ia-1; vec3 C=offL(ic,k), Z=offL(iz,k);
        if(dot(meetL(B,C,U[ic])-pv,U[ic]-p)<=0.) pv=meetL(A,C,p);
        else if(dot(pv-meetL(Z,A,U[ia]),p-U[ia])<=0.) pv=meetL(Z,B,p); }
      vec2 ct=midU; if(kind>2){ ct=vec2(0.); for(int j=0;j<n;j++) ct+=U[j]; ct/=float(n); }
      // a piece too thin to have a core: none. A side thinner than two boxes from its rim to its foot: its rim is then a fan
      // from its middle, all of it
      if(dot(pv-ct,p-ct)<=0.) pv=ct;
      if(sideK){ vec2 d=abs(U[0]-U[3]); if((si<2?d.x-2.04*hb.x:d.y-2.04*hb.y)<=.02) pv=ct; } } }
  
  else{
    vec2 p=O[role&3],m=.5*(rmn+rmx);
    vec2 pad=role<28?hb+.02:role>=40?hb+vec2(2.)+uWin.xy*1.5*GAP:-min(vec2(4.)+hb,.5*(rmx-rmn));
    pv=p+sign(p-m)*pad;
  }
  vec3 nP=sideK?mS:(kind==3?aNrm.xyz:vec3(0.,0.,1.)), P0=(kind==3||sideK)?Pbase:vec3(cen,z0);
  if(fillK) P0.z=zT;
  vec3 dir=vec3(sg*pv/uWin.xy,-D); float dn=dot(nP,dir); if(abs(dn)<1e-4) dn=dn<0.?-1e-4:1e-4;
  float t=clamp(dot(nP,P0-E3)/dn,.2,3.); vec3 Pw=E3+dir*t;
  float w=D-Pw.z;
  gl_Position=vec4(((uPc+E*uWin.xy+sg*pv)/uWin.zw-1.)*w,0.,w);
  if(uTM.x>.5){ vec3 q42=uTH*gl_Position.xyw; gl_Position=vec4(q42.xy,0.,q42.z); }      // (MASTER_LIGHT42: the tilt laid on the corners)
  // flat: the corners, the boxes, the picture's place on the sheet
  vP0=vec4(U[0],U[1]); vP1=vec4(U[2],U[3]); vP2=vec4(U[4],U[5]); vP3=vec4(U[6],U[7]);
  if(kind==4) vP0=vec4(rmn,rmx);
  
  vCv2=vec4(0.,0.,1.,1.);
  { float pk=max(r0.z,0.), cq=min(floor(pk*.125),319.); vK=vec4(float(kind)+16.*cq,float(n)*ori,aInf.w,pk-8.*cq); } vB=vec4(hb,vec2(0.));      // (MASTER_LIGHT10: the colour's place on the loop rides beside the cube's kind (kinds are under 16); the brightness as before. No new number is passed down)
  vRC=texelFetch(uRows,ivec2(1,id),0); vCl=texelFetch(uRows,ivec2(2,id),0);
  vGr=vec4(0.,0.,aInf.z,float(ck)); vCn=vec4(0.); vNb=vec4(0.); vQ=vec4(0.,0.,1.,0.);
  if(kind<=2&&!me){      // a front's moire: off by the cube's own amount, along the cube's own line (uLK.y: pixels for each unit it travels; the row's fourth number: its snaps)
    float an=6.2831853*fract(sin(dot(vec2(g),vec2(12.9898,78.233)))*43758.5453); vCn.xy=vec2(cos(an),sin(an))*(uLK.y*z0+r3.w); } vD1=vec4(0.); vD2=vec4(0.);
  { float pk=r3.z, sfl=floor(pk/32.+1e-3); vS=vec4(-BIG,pk-32.*sfl,0.,sfl+32.*mod(float(g.x+2*g.y)+30.,3.)+.05+.9*fract(sin(dot(vec2(g),vec2(41.3,289.1)))*43758.5453));
    // (MATRIX 50: the block's shadow: the cuts of the ring round its hole (uShd.z) and of the ring beyond (uShd.w) keep so much of the studio's light)
    float dR=max(abs(float(g.x)-uShd.x),abs(float(g.y)-uShd.y)), sf=dR<1.?1.:(dR<2.?uShd.z:(dR<3.?uShd.w:1.)); vS.y=(1.+vS.y)*sf-1.; }      // (MATRIX 35: the row's light, its landing flash (31 parts), and the cube's own chance number)
  
  if(fillK){vQ.xy=(Pw.xy-cc)/h;return;}
  vec3 rd=normalize(Pw-E3);vec2 rel=Pw.xy-cen;
  vQ.xy=rel/hp+a1.zw*uRip.y;
  vD2.x=shAt(Pw,z0);
  if(kind<=2){
    vGr.xy=floor(vec2(uPc.x+(cen.x-hp.x)*uWin.x,uCanvasV.y-uPc.y-(cen.y+hp.y)*uWin.y)+.5);
    vCn.z=a1.x; vNb=texelFetch(uAux,ivec2(0,id),0);
    vD1.zw=(Pw.xy-uNameC.xy)/(2.*h.x+GAP);
  }else if(sideK){
    float q=1.-(zT-Pw.z)/hp.x;
    vQ.xy=si<2?vec2(mS.x*q,rel.y/hp.y):vec2(rel.x/hp.x,mS.y*q);
    vQ.w=z0-Pw.z;vD2.y=float(blk(g+ivec2(int(mS.x),-int(mS.y)))&&!me);
    vD2.z=length(cc-uNameC.xy);
  }else if(kind==3){
    vec3 nL=normalize(aNrm.xyz-vec3((a1.zw+gs)*uRip.x,0.));
    vec3 d=uRoomR*reflect(Pw-E3,nL);d.xy*=uRigB.yz;
    float c=1.-clamp(dot(-rd,aNrm.xyz),0.,1.),occ=1.-vD2.x;
    vD1=vec4(d,.064+.936*c*c*c*c*c);
    vD2=vec4(z0,occ,clamp((z0-Pw.z)/max(ZR,1e-5),0.,1.),uLK.x*c*c);
    vCn.rgb=texelFetch(uColT,ivec2(si&3,id),0).rgb;
  }
}`;
const FS_WALL=`#version 300 es
precision highp float; precision highp int;
flat in vec4 vP0; flat in vec4 vP1; flat in vec4 vP2; flat in vec4 vP3; flat in vec4 vCv0; flat in vec4 vCv1; flat in vec4 vCv2;
flat in vec4 vK; flat in vec4 vB; flat in vec4 vRC; flat in vec4 vCl; flat in vec4 vGr; flat in vec4 vCn; flat in vec4 vNb;
in vec4 vQ; in vec4 vD1; in vec4 vD2; in vec4 vS;
uniform sampler2D uAtlas,uMask,uGrille,uMoire,uGlow,uSoft,uPins,uNear,uSoA; uniform highp sampler2D uRows;
uniform vec2 uFoot,uCanvas,uCell,uFc; uniform vec4 uFx; uniform sampler2D uEnv; uniform mat3 uFw; uniform float uBoxS; uniform vec4 uRb,uRc,uRd,uSw2,uSw3,uPl2,uPn3,uPn4,uDsp,uX30,uX31,uX32,uX33,uX34; uniform vec4 uCam; uniform vec4 uTv,uGrl,uLens2,uOpt,uRig,uPin,uLook,uNameZ,uTit,uTitM,uSd,uSd2,uSl,uSl2,uSl3,uFk,uBv,uSw,uPl,uWp,uPit,uBox,uPn0,uPn1,uPn2,uSg,uSb,uSeam,uFly,uTun,uSd3,uMr,uTn,uEd,uPd; uniform vec3 uPal[5]; uniform vec3 uKey; uniform mat3 uTrav,uRoomT; uniform mat3 uTHi; uniform vec4 uTM; vec4 FCw;      // (MASTER_LIGHT42: FCw: this pixel's place on the old sheet)
layout(location=0) out vec4 oC; layout(location=1) out vec4 oM; float gSh=1.;
const float BIG=1e9, n0=${GLS.n0};
const float NB[6]=float[6](${GLS.NB.join(',')});
const vec3 TINT[6]=vec3[6](vec3(.41667,-.175,0.),vec3(.625,.175,0.),vec3(.14583,.5,-.125),vec3(-.21875,.5,.08333),vec3(-.0625,.175,.625),vec3(.09375,-.175,.41667));
const vec3 WARM=vec3(1.,.93,.82);
vec2 P[8]; vec2 hb; int ck; bool x30V=false;
// the area of a piece inside a rect: summed over its edges, the rect's width left of that edge within the edge's own height
float areaIn(int n,vec2 lo,vec2 hi){
  float tot=0., W=hi.x-lo.x;
  for(int i=0;i<n;i++){ vec2 p=P[i], q=P[i+1==n?0:i+1]; float dy=q.y-p.y; if(abs(dy)<1e-5) continue;
    float ya=clamp(p.y,lo.y,hi.y), yb=clamp(q.y,lo.y,hi.y); if(ya==yb) continue;
    float inv=1./dy, xa=p.x+(q.x-p.x)*((ya-p.y)*inv), xb=p.x+(q.x-p.x)*((yb-p.y)*inv), l=min(xa,xb), h=max(xa,xb), d=h-l, m;
    if(d<1e-3) m=clamp(.5*(l+h)-lo.x,0.,W);
    else{ float cl=clamp(l,lo.x,hi.x)-lo.x, ch=clamp(h,lo.x,hi.x)-lo.x; m=(.5*(ch*ch-cl*cl)+W*max(h-max(l,hi.x),0.))/d; }
    tot+=(yb-ya)*m; }
  return abs(tot); }
float hsh(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
vec3 shoulder(vec3 c){ float m=max(c.r,max(c.g,c.b)); if(m>.9) c*=(.9+.1*(1.-exp(-(m-.9)*10.)))/m; return c; }
vec3 shd(vec3 v){ float m=max(v.r,max(v.g,v.b)), k=.8, M=uLook.x; if(m<=k||M<=k) return v; return v*((k+(M-k)*(1.-exp(-(m-k)/(M-k))))/m); }
vec3 gT=vec3(1.);      // (MASTER_LIGHT10: this screen's own colour)
vec3 pal(float c){ c=mod(c,5.); int i=min(int(c),4); return mix(uPal[i],uPal[i>=4?0:i+1],clamp(c-float(i),0.,1.)); }      // (a place on the loop of five colours: the two it lies between, mixed)
vec3 tnt(vec3 e,float o){ if(ck==1||o<=1.) return e; float c=uTn.w*smoothstep(1.,1.15,o); return mix(e,gT*dot(e,vec3(.2126,.7152,.0722)),c); }      // (MASTER_LIGHT8: the show's one colour)
vec3 cry(vec3 e,float o){ if(ck==1) return e; float s=clamp(abs(o-1.)*2.5,0.,1.); return mix(e,gT*dot(e,vec3(.2126,.7152,.0722)),.6*uTn.w*s)*(1.+uEd.z*s); }      // (crystal: cut glass on a screen the show is on)
vec3 lit(vec3 p,float o,float x){ if(o<=1.) return p*(o*x); vec3 q=clamp(p,0.,.9995); float l=dot(q,vec3(.3,.59,.11)), g=(o-1.)*(.35+.65*smoothstep(.02,.3,l)); vec3 e=q+(vec3(1.,.985,.94)-q)*(1.-exp(-g*q/(1.-q))); e=mix(vec3(dot(e,vec3(.3,.59,.11))),e,1.+.45*(o-1.)*(1.-uTn.w)); return clamp(tnt(e,o),0.,1.)*x; }      // (MASTER_LIGHT6: exposure, not white. Blacks hold, colour deepens, highlights roll to cream; at 1 or under, the picture untouched)
// to the screen: the glow is added as light, and a grain of one step
vec3 fin(vec3 c){
  if(uLook.z>0.){ vec3 g=textureLod(uGlow,FCw.xy/uCanvas,0.).rgb*uLook.z;
    if(g.r+g.g+g.b>1e-5) c=pow(pow(max(c,vec3(0.)),vec3(2.2))+g,vec3(.4545)); }
  return min(c,vec3(1.))+(hsh(FCw.xy)-.5)*(uOpt.w/255.); }
// The grille on a picture moves light between its stripes and takes none away. Worked in light, not in the picture's own numbers:
// the stripes' light is divided by its own mean (uGrl.x), so over one cell of the grille the light that leaves equals the picture's.
// Where the picture is too bright for the lit stripes to go higher, the grille gives way, down to the share of its strength it
// keeps in whites (uGrl.w). p: the picture as shown (0 to 1); L: the stripes' light there, mean 1
vec3 grl(vec3 p,vec3 L){
  vec3 pl=max(pow(p,vec3(2.2)),vec3(1e-4)), s=clamp((1./pl-1.)/uGrl.y,vec3(uTv.x*uGrl.w),vec3(uTv.x));
  return p*pow(min(1.-s+s*L,1./pl),vec3(.4545)); }
vec3 grilleAt(vec2 p){
  if(uCam.x<=1.0001) return texelFetch(uGrille,ivec2(mod(floor(p),uCell)),0).rgb;
  vec2 q=p/uCam.x-.5, f=fract(q), b=floor(q);
  vec3 a=texelFetch(uGrille,ivec2(mod(b,uCell)),0).rgb, c=texelFetch(uGrille,ivec2(mod(b+vec2(1.,0.),uCell)),0).rgb,
       d=texelFetch(uGrille,ivec2(mod(b+vec2(0.,1.),uCell)),0).rgb, e=texelFetch(uGrille,ivec2(mod(b+vec2(1.,1.),uCell)),0).rgb;
  return mix(mix(a,c,f.x),mix(d,e,f.x),f.y); }
vec3 frontPict(vec2 nq){
  if(ck==2) return vec3(0.);
  vec2 px=vec2(FCw.x,uCanvas.y-FCw.y), mu=1.-abs(1.-mod((FCw.xy+vCn.xy)/uCanvas,2.));
  vec3 L=pow(grilleAt(px-vGr.xy)*2.,vec3(2.2))*uGrl.x, mo=textureLod(uMoire,mu,0.).rgb*2., c;
  if(ck==1) return vec3(0.);      // (the title cube)
  c=textureLod(uAtlas,clamp(vRC.xy+vRC.zw*nq,vCl.xy,vCl.zw),0.).rgb;
  if(vCn.z>0.){
    vec2 p=vD1.zw;
    float r=length(p),radius=vCn.z-3.;
    float drift=.61*sin(.57*p.x+.35*p.y+.24*radius)
               +.39*sin(.27*p.x-.74*p.y-.16*radius)
               +.18*sin(.93*p.y+.31*p.x);
    float feather=1.65+.24*sin(.34*p.y-.22*p.x);
    float w=1.-smoothstep(radius-feather,radius+feather,r+drift);
    vec2 uv=vNb.xy+vNb.zw*clamp(nq,-.998,.998);
    c=mix(c,textureLod(uAtlas,uv,0.).rgb,w);
  }
  c=mix(min(c*1.045,vec3(1.2)),vec3(.5),uTv.z);
  return grl(min(shoulder(min(c*mo,vec3(1.2))),vec3(1.)),L); }
float flk(){ float h=fract(vS.w), T=uFk.x;
  return 1.+uFk.y*(.5*sin(6.2831853*(T*(.35+.5*h)+h*3.7))+.3*sin(6.2831853*(T*(.9+.8*fract(h*7.31))+h*5.3))+.2*sin(6.2831853*(T*(1.9+1.3*fract(h*13.7))+h*1.9))); }
bool addr(vec3 d,float c0,float c1,out vec2 sh,out vec2 f){ vec2 A=abs(d.xy); bool yp=A.y>=A.x; float m=max(max(A.x,A.y),1e-5), c=d.z/m;
  sh=yp?vec2(0.,d.y>0.?0.:1.):vec2(1.,d.x>0.?0.:1.); f=vec2((yp?d.x:d.y)/m*.5+.5,(c-c0)/(c1-c0)); return d.z>.02&&c>=c0&&c<=c1; }
float softAt(vec3 d){ vec2 sh,f; if(!addr(d,.06,1.25,sh,f)) return 0.; vec2 v=textureLod(uSoft,(sh+f*vec2(1023./1024.,127./128.)+vec2(.5/1024.,.5/128.))*.5,0.).rg; return v.r*uRig.x+v.g*uRig.z; }
float pinAt(vec3 d){ vec2 sh,f; if(!addr(d,.3,1.8,sh,f)) return 0.; vec2 v=textureLod(uPins,(sh+f*vec2(1023./1024.,511./512.)+vec2(.5/1024.,.5/512.))*.5,0.).rg; return v.r*uPin.x+v.g*uPin.y; }

vec3 wallSpark(vec3 d,float z) {
  vec3 r=normalize(uRoomT*vec3(d.xy*uRig.yw,d.z));
  vec2 Q=(FCw.xy-.5*uCanvas)*uWp.xy*(1.-z/max(uWp.w,.001));
  float rz=1./max(r.z,.03);
  vec2 ray=r.xy*rz;
  float x=(Q.x+ray.x*(uSw.y-z)-uSw.x)/max(uSw.z,.001);
  float y=(dot(Q+ray*(uSw2.y-z),uSw3.xy)-uSw2.x)/max(uSw2.z,.001);
  vec3 shift=vec3(uDsp.x,0.,-uDsp.x);
  vec3 a=vec3(x)+shift,b=vec3(y)-shift;
  vec3 g=uSw.w*exp(-a*a*.59)+uSw2.w*exp(-b*b*.59);
  g+=.3*(uSw.w*exp(-.069*x*x)+uSw2.w*exp(-.069*y*y));
  for(int i=0;i<2;i++){
    vec4 L=i==0?uPl:uPl2;vec3 V=vec3(L.xy-Q,L.z);vec3 B=r*max(dot(V,r),0.)-V;
    g+=L.w*exp(-dot(B,B)/max(uWp.z*uWp.z,1e-6));
  }
  vec2 B=Q+ray*(uPn0.z-z);
  for(int i=0;i<6;i++){
    vec2 q=B-(i==0?uPn0.xy:i==1?uPn1.xy:i==2?uPn2.xy:i==3?uPn3.xy:i==4?uPn3.zw:uPn4.xy);
    float t=dot(q,q)/max(uPn1.z*uPn1.z,1e-6);
    g+=uPn0.w*(exp(-t)+.12*exp(-t*.09))*(i==5?vec3(1.3,1.,.6):vec3(1.));
  }
  return g*step(.03,r.z)*vec3(.96,.98,1.);
}
void main2(){
  int kq=int(vK.x+.5),kind=kq&15,n=int(abs(vK.y)+.5);
  float on=vK.w,oe=on<1.?mix(1.,on,uEd.x):on;
  hb=vB.xy;ck=int(vGr.w+.5);gT=pal(float(kq>>4)*.015625);
  vec2 c=FCw.xy-uFoot;
  float sh=1.;
  bool cut=kind==3||kind==8,glow=uOpt.z>.5;
  if(kind==4){
    vec2 m=max(min(vP0.zw-c,hb)-max(vP0.xy-c,-hb),0.)/(2.*hb);
    oC=vec4(0.,0.,0.,m.x*m.y);return;
  }
  if(kind!=1&&kind!=6&&kind!=9){
    P[0]=vP0.xy-c;P[1]=vP0.zw-c;P[2]=vP1.xy-c;P[3]=vP1.zw-c;
    P[4]=vP2.xy-c;P[5]=vP2.zw-c;P[6]=vP3.xy-c;P[7]=vP3.zw-c;
    sh=min(1.,areaIn(n,-hb,hb)/(4.*hb.x*hb.y));if(sh<1e-5)discard;
  }
  if(kind==5){oC=vec4(0.,0.,0.,sh);return;}
  vec3 col;
  if(kind<=2)col=lit(frontPict(vQ.xy),on,1.-vD2.x);
  else{
    vec2 uv=1.-abs(mod(vQ.xy+1.,4.)-2.);
    vec3 sheet=textureLod(uAtlas,clamp(vRC.xy+vRC.zw*uv,vCl.xy,vCl.zw),0.).rgb*1.045;
    if(kind==9){oC=vec4(fin(cry(tnt(sheet*.45,on)*oe,on)),1.);return;}
    if(!cut){
      float depth=clamp(vQ.w/max(uBox.x,.001),0.,1.);
      float band=depth-fract(uSg.w/mix(uSb.x,uSb.y,fract(vS.w))+fract(vS.w)*7.31);
      vec3 transmission=exp(-depth*vec3(.73,.32,.49));
      vec3 face=sheet*transmission*uSg.z*(1.-.5*uSb.z+uSb.z*exp(-band*band*16.));
      float gt=exp(-pow(abs(depth-.05)*40.,2.));
      float bell=exp(-pow(abs(vQ.w-uFly.x)/max(uFly.y,.001),2.));
      face+=vec3(.83,.91,1.)*(.22*gt+.14*flk()*smoothstep(.91,1.,depth)+vD2.y*(bell*uFly.z+uPit.z*.26));
      float rr=max(vD2.z/max(uRb.w,.001)-1.55,0.),sa=uRb.x-uRb.y-(rr+rr*rr/(2.*max(uRc.y,.001)))/max(uRc.x,.001);
      face+=vec3(.85,.90,1.)*(uRd.y*exp(uRd.x*rr)*sin(3.14159*clamp(sa/max(uRb.z,.001),0.,1.))*exp(-pow(abs(vQ.w-sa*uRc.z)/max(uRc.w,.001),2.)));
      col=cry(lit(face,oe,1.-vD2.x),on);
    }else{
      vec3 d=vD1.xyz;
      float corner=step(3.5,vGr.z),F=vD1.w;
      float l1=softAt(d)+pinAt(d);
      vec3 ref=l1*uKey*(F*(1.+vS.y)*vD2.y)*mix(vec3(1.),WARM,vD2.w);
      if(glow){
        vec3 g=pow(clamp(shd(ref*oe),0.,8.),vec3(2.2));float y=dot(g,vec3(.2126,.7152,.0722));
        oC=vec4(min(g,vec3(24.))*(max(y-1.,0.)/max(y,1e-3))*sh,0.);return;
      }
      vec3 reflected=(ref*vec3(1.14,1.18,1.23)+wallSpark(d,vD2.x)*F)*(1.+.46*corner)*flk();
      vec3 glass=mix(sheet*vec3(.86,.98,.94),vCn.rgb,.08*vD2.z)*(1.-F);
      float rim=max(uTM.w*fwidth(vD2.z),1e-4);
      col=(glass+reflected)*(1.-.45*(1.-smoothstep(0.,1.5*rim,vD2.z)))+vec3(.62,.66,.72)*(.6+.4*flk())*smoothstep(1.-1.5*rim,1.,vD2.z);
      col=cry(tnt(shd(col),on)*oe,on);
    }
  }
  gSh=sh;oC=vec4(fin(col)*sh,(kind==1||kind==6)?1.:0.);
}
// (MATRIX 63: the second sheet keeps where the pictures are (fronts and sides), by the same shares, for the grille laid on after a tilt)
void main(){ if(uTM.x>.5){ vec3 s42=uTHi*vec3(gl_FragCoord.xy/uTM.yz*2.-1.,1.); FCw=vec4((s42.xy/s42.z*.5+.5)*uCanvas,gl_FragCoord.zw); } else FCw=gl_FragCoord;
  oM=vec4(0.); main2(); oC.rgb*=1.-uFx.w; int kd=int(vK.x+.5)&15; oM=vec4((kd<=2)?(oC.a>=.999?1.:gSh):0.,0.,0.,oC.a); }`;
const VS_SPIN=`#version 300 es
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec4 aF;
uniform mat3 uR,uH; uniform vec4 uC,uPr,uSub,uS,uEo;
centroid out vec3 vPl,vPw; out vec3 vNw; out vec4 vF;
void main(){ vec3 P=uC.xyz+uR*(aP*uS.xyz); vPl=aP; vNw=uR*normalize(aN/uS.xyz); vPw=P; vF=aF;
  float w=uPr.z-P.z; vec3 hh=uH*vec3((P.xy-uEo.xy)*uPr.xy+uEo.zw*w,w); gl_Position=vec4((hh.xy-uSub.xy*hh.z)/uSub.zw,0.,hh.z); }`;
const FS_SPIN=`#version 300 es
precision highp float;
centroid in vec3 vPl,vPw; in vec3 vNw; in vec4 vF; out vec4 oC;
uniform sampler2D uMask,uGrille,uMoire,uEnv,uBg,uSoft,uPins,uNear,uAtl,uFz; uniform float uBgL; uniform vec4 uSw2,uSw3,uPl2,uDsp,uX30,uL135,uL135b,uL136,uL136b; uniform vec4 uRig,uPin,uGh; uniform vec3 uKey;
uniform vec4 uBeam200;
// World-space follow spot. A slightly elliptic lens with a blue/red split at the stop.
vec3 beam200(vec3 P){
  vec3 q=(P-uBeam200.xyz)/max(uBeam200.w,1.e-5);
  vec3 axis=normalize(vec3(-.46,1.,.74));
  float z=dot(q,axis);
  vec3 radial=q-z*axis;
  float r=length(radial)/max(1.28,2.68-.115*z);
  vec3 edge=vec3(.947,.986,1.031);
  vec3 pupil=1.-smoothstep(edge-.118,edge+.111,vec3(r));
  vec3 fringe=1.-smoothstep(vec3(0.),vec3(.098),abs(vec3(r)-edge));
  float falloff=.24+.76/(1.+1.65*r*r);
  return ((pupil*falloff+.19*fringe)*vec3(.60,.82,1.)+vec3(.065,.115,.17)*(1.-smoothstep(.8,1.66,r)))
        *smoothstep(-6.5,-.2,z)*(1.-smoothstep(6.,15.,z));
}
uniform vec2 uName200,uShift204;
uniform mat3 uR,uRm;
uniform vec4 uPulse202;
// An emitter inside the glass. Integrate its falloff along the refracted viewing ray.
// Return paths through adjacent walls lift the cuts nearest the source.
vec3 internal202(vec3 N,vec3 view,float facet){
  if(uPulse202.w<.001)return vec3(0.);
  vec3 src=transpose(uR)*vec3(.59*uPulse202.xy,.18);
  vec3 ray=refract(view,N,.658),v=src-vPl;
  float travel=clamp(dot(v,ray),0.,1.94);
  vec3 perp=v-ray*travel;
  float depth=dot(perp,perp),dist=dot(v,v);
  float core=1./(1.+3.75*depth),wash=1./(1.+1.38*dist);
  vec3 p=abs(vPl),wall=1.-p;
  vec3 gap=abs(sign(vPl)*2.-src-vPl);
  vec3 bounce=1./(1.+3.4*gap*gap);
  float lift=dot(bounce,exp(-wall*7.3));
  float glint=pow(max(0.,dot(ray,normalize(v))),10.);
  vec3 pigment=mix(vec3(.025,.96,.73),vec3(.50,.128,1.),uPulse202.z);
  vec3 transmitted=pigment*(.25*core+.23*wash+.185*lift);
  vec3 cut=mix(pigment,vec3(.94,1.,1.),.32)*(.28*glint+.097*lift);
  return (transmitted+facet*cut)*uPulse202.w;
}
uniform vec4 uEyeV,uEyeR,uEyeW,uC,uGF,uSd,uInk,uLy,uPu,uPt,uDp,uCp,uOa,uLk,uGrl,uTv,uOrg,uSw,uPl,uWp,uBgR,uBgS,uEn,uGs,uFr,uPn0,uPn1,uPn2,uRg,uRz,uBgF,uS,uHl,uOn,uWl,uPan,uSh2;
uniform vec4 uCut,uCut2; uniform vec4 uLxA[12],uLxB[12],uLeA[2],uLeB[2],uLyB,uGF2,uSd2,uInk2; uniform vec4 uVA,uVB,uVm,uSl,uVr,uVc; uniform float uGx,uAir,uFq; uniform vec4 uRs,uRc,uWk,uWa,uWr; uniform vec4 uLq,uLp[4],uLc[4],uLf,uLt,uDk,uDk2,uDk3,uGwA,uGwB;
// (MATRIX 48: the face coming round (face 2) reads its own title: B; every other face, A)
bool gB=false; vec4 gGF=vec4(0.),gSd=vec4(1.); vec2 gInk=vec2(0.),gLy=vec2(9.,-9.); float gGh=1.,gCut=1.; bool gOk=true;
float LX(int i){ vec4 v=gB?uLxB[i>>2]:uLxA[i>>2]; return v[i&3]; }
float LE(int i){ vec4 v=gB?uLeB[i>>2]:uLeA[i>>2]; return v[i&3]; }
const vec3 GBLUE=vec3(.14,.40,1.), STEEL=vec3(.55,.72,1.), WARM=vec3(1.,.93,.82); const float N0=${GLS.N0}, NR=${GLS.NB[0]}, NV=${GLS.NB[5]};
float fres(float ci){ ci=clamp(ci,0.,1.); float e=1./N0, s2=e*e*(1.-ci*ci); if(s2>=1.) return 1.; float ct=sqrt(1.-s2), rs=(ci-N0*ct)/(ci+N0*ct), rp=(ct-N0*ci)/(ct+N0*ci); return .5*(rs*rs+rp*rp); }
// the wall's own studio (its tables, its strengths, its frame): the same lights the wall's cuts give back
bool addr(vec3 d,float c0,float c1,out vec2 sh,out vec2 f){ vec2 A=abs(d.xy); bool yp=A.y>=A.x; float m=max(max(A.x,A.y),1e-5), c=d.z/m;
  sh=yp?vec2(0.,d.y>0.?0.:1.):vec2(1.,d.x>0.?0.:1.); f=vec2((yp?d.x:d.y)/m*.5+.5,(c-c0)/(c1-c0)); return d.z>.02&&c>=c0&&c<=c1; }
float softAt(vec3 d){ vec2 sh,f; if(!addr(d,.06,1.25,sh,f)) return 0.; vec2 v=textureLod(uSoft,(sh+f*vec2(1023./1024.,127./128.)+vec2(.5/1024.,.5/128.))*.5,0.).rg; return v.r*uRig.x+v.g*uRig.z; }
float pinAt(vec3 d){ vec2 sh,f; if(!addr(d,.3,1.8,sh,f)) return 0.; vec2 v=textureLod(uPins,(sh+f*vec2(1023./1024.,511./512.)+vec2(.5/1024.,.5/512.))*.5,0.).rg; return v.r*uPin.x+v.g*uPin.y; }
bool nearAt(vec3 d){ vec2 sh,f; if(!addr(d,.3,1.8,sh,f)) return false; return textureLod(uNear,(sh+f*vec2(127./128.,63./64.)+vec2(.5/128.,.5/64.))*.5,0.).r>0.; }
vec3 studio(vec3 r,vec3 r2,float c){ vec3 d=uRm*r, d2=uRm*r2; d.xy*=uRig.yw; d2.xy*=uRig.yw;
  float l1=softAt(d); if(nearAt(d)) l1+=pinAt(d);
  return (l1*mix(vec3(1.),WARM,.35*(1.-c)*(1.-c))+vec3(.62,.74,1.)*(softAt(d2)*uGh.x*gGh))*uKey; }
vec3 FNf(int f){ return f==0?vec3(0.,0.,1.):(f==1?vec3(0.,0.,-1.):(f==2?vec3(1.,0.,0.):(f==3?vec3(-1.,0.,0.):(f==4?vec3(0.,1.,0.):vec3(0.,-1.,0.))))); }
vec3 FUf(int f){ return f==0?vec3(1.,0.,0.):(f==1?vec3(-1.,0.,0.):(f==2?vec3(0.,0.,-1.):(f==3?vec3(0.,0.,1.):vec3(1.,0.,0.)))); }
vec3 FVf(int f){ return f<4?vec3(0.,1.,0.):(f==4?vec3(0.,0.,-1.):vec3(0.,0.,1.)); }
vec3 shoulder(vec3 c){ float m=max(c.r,max(c.g,c.b)); if(m>.9) c*=(.9+.1*(1.-exp(-(m-.9)*10.)))/m; return c; }
vec3 grl(vec3 p,vec3 L){ vec3 pl=max(pow(max(p,vec3(0.)),vec3(2.2)),vec3(1e-4)), s=clamp((1./pl-1.)/uGrl.y,vec3(uTv.x*uGrl.w),vec3(uTv.x));
  return p*pow(min(1.-s+s*L,1./pl),vec3(.4545)); }
// the studio, as glass gives it back (in the studio's own turning frame): a soft box overhead, two tall strips, the soft box behind
// the eye whose reflection lies on the front (uFr), and the footage of the cubes round it, toward the sides
vec3 envL(vec3 r,vec3 rw){
  float top=smoothstep(.45,.8,r.y)*(1.-smoothstep(.3,.62,abs(r.x)))*smoothstep(-.7,0.,r.z);
  float side=smoothstep(.6,.86,abs(r.x))*(1.-smoothstep(.32,.62,abs(r.y)));
  vec2 dr=r.xy/max(max(abs(r.x),abs(r.y)),1e-3); vec3 ft=texture(uEnv,vec2(.5+.4167*dr.x,.5-.4167*dr.y)).rgb*pow(1.-abs(r.z),1.5);
  return ft*(.9*uWl.y*(1.+uFr.y)); }      // (MATRIX 71: no drawn band; the cubes round it show more the higher they stand)
// three small hard lights, drifting (in the room's own frame, still): sparks where a facet meets one
float pins(vec3 r){ vec3 a=r-uPn0.xyz, b=r-uPn1.xyz, c=r-uPn2.xyz; return uPn0.w*(exp(-dot(a,a)*900.)+exp(-dot(b,b)*900.)+exp(-dot(c,c)*900.)); }
// the strip crossing the wall and the small light over the pointer (as on the wall's own cuts)
float glintsT(vec3 r){ if(r.z<.03) return 0.; float t=(uSw.y-vPw.z)/r.z, xh=vPw.x+r.x*t, g=uSw.w*exp(-(xh-uSw.x)*(xh-uSw.x)/(uSw.z*uSw.z));
  vec3 L=vec3(uPl.xy,uPl.z)-vPw; float tp=max(dot(L,r),0.); vec3 cp=r*tp-L; g+=uPl.w*exp(-dot(cp,cp)/(uWp.w*uWp.w));
  if(uSw2.w>0.){ float t2=(uSw2.y-vPw.z)/r.z; if(t2>0.){ float xh2=dot(vPw.xy+r.xy*t2,uSw3.xy); g+=uSw2.w*exp(-(xh2-uSw2.x)*(xh2-uSw2.x)/(uSw2.z*uSw2.z)); } }
  if(uPl2.w>0.){ vec3 L2=vec3(uPl2.xy,uPl2.z)-vPw; float tq=max(dot(L2,r),0.); vec3 cq=r*tq-L2; g+=uPl2.w*exp(-dot(cq,cq)/(uWp.w*uWp.w)); }
  return g; }
// MASTER_LIGHT27: the same, split into colour as crystal splits it, a halo on the small lights, white amber blue by the angle; and
// the turn's flare: at the top of the turn the cuts that look toward the lights flash the full spectrum for an instant
vec3 x27G(float x,float w,float sp){ float iw=1./max(w*w,1e-8), o=sp*w; return vec3(exp(-(x+o)*(x+o)*iw),exp(-x*x*iw),exp(-(x-o)*(x-o)*iw)); }
vec3 x27B(float x,float w,float sp){ return x27G(x,1.3*w,sp)+.3*x27G(x,3.8*w,.6*sp); }
vec3 x27S(float d2,float k,float sp){ float q=clamp(sp,-1.,1.); return vec3(exp(-d2*k*(1.-.55*q)),exp(-d2*k),exp(-d2*k*(1.+.55*q)))+.12*exp(-d2*k*.09); }      // (MASTER_LIGHT28: held within reach both ways; a reversed split on a corner went to infinity)
vec3 x27H(vec3 r,float a){ float s=sin(dot(r.xy,vec2(9.1,6.7))+2.3*r.z); return vec3(1.)+a*s*vec3(.28,.03,-.42); }
vec3 pins3(vec3 r,float sp){ vec3 a=r-uPn0.xyz, b=r-uPn1.xyz, c=r-uPn2.xyz; return uPn0.w*(x27S(dot(a,a),900.,sp)+x27S(dot(b,b),900.,sp)+x27S(dot(c,c),900.,sp)); }
vec3 glintsT3(vec3 r,float sp){ if(r.z<.03) return vec3(0.); float t=(uSw.y-vPw.z)/r.z, xh=vPw.x+r.x*t; vec3 g=uSw.w*x27B(xh-uSw.x,uSw.z,sp);
  float kp=1./max(uWp.w*uWp.w,1e-8); vec3 L=vec3(uPl.xy,uPl.z)-vPw; float tp=max(dot(L,r),0.); vec3 cp=r*tp-L; g+=uPl.w*x27S(dot(cp,cp),kp,sp);
  if(uSw2.w>0.){ float t2=(uSw2.y-vPw.z)/r.z; if(t2>0.){ float xh2=dot(vPw.xy+r.xy*t2,uSw3.xy); g+=uSw2.w*x27B(xh2-uSw2.x,uSw2.z,-sp); } }
  if(uPl2.w>0.){ vec3 L2=vec3(uPl2.xy,uPl2.z)-vPw; float tq=max(dot(L2,r),0.); vec3 cq=r*tq-L2; g+=uPl2.w*x27S(dot(cq,cq),kp,sp); }
  return g; }
vec3 flare27(vec3 r){ if(uDsp.w<=0.) return vec3(0.); vec2 o=r.xy-vec2(.22,.32); float m=exp(-dot(o,o)/.25), h=fract(dot(r,vec3(2.1,1.7,.6))*1.3);
  return uDsp.w*m*clamp(abs(fract(h+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.); }
// the name's distance on a screen (the screen's own units; under 0 inside a letter), and where on the name's drawing it is
vec2 gAs=vec2(1.);      // (MATRIX 44: the face's half width and height, of the smaller: the name keeps its shape on a face a hair off square)
float sdq(vec2 q,out vec2 n){ n=(q*gAs*gSd.w+gInk)/gSd.z; vec2 lu=vec2(.5+.5*n.x,.5-.5*n.y); float k=gSd.x*gSd.z/gSd.y, e=1./gSd.y;
  if(gGF.z<=0.||lu.x<=e||lu.x>=1.-e||lu.y<=e||lu.y>=1.-e) return k;
  return (textureLod(uMask,gGF.xy+lu*gGF.zw,0.).r-.5)*2.*k; }
vec2 sheet(float g,vec3 rr,float dn,vec3 u,vec3 v,out float w){ vec3 h=vPl+rr*(g/dn); vec2 q=vec2(dot(h,u),dot(h,v)), k=floor((abs(q)+1.)*.5); w=pow(uDp.w,k.x+k.y);
  return 1.-abs(mod(q+1.,4.)-2.); }      // (MATRIX 62: the inner side walls are true mirrors: folded as often as the line meets them)
float gp(float x){ float xx=.5+.5*clamp(x,-1.,1.), u=fract((uPt.x-uPt.y*xx)/uPu.z), up=uPu.w, s=u<up?u/up:1.-(u-up)/(1.-up); s=s*s*(3.-2.*s);
  return (uPu.x+(uPu.y-uPu.x)*s)*(1.+uPt.z); }
vec3 Lof(vec2 q){ return pow(texture(uGrille,q*uLk.xy,1.).rgb*2.,vec3(2.2))*uGrl.x; }
// MATRIX 46: the opening. A letter's pixels come on as the strip light's reflection passes the letter's middle: the middle found on
// the name's drawing, carried to the glass where the eye sees it, and the strip's reflection there worked out as glintsT does. Each
// letter whole, at once
float letC(vec2 nn){ int li=nn.y>gLy.x?0:(nn.y>gLy.y?1:2); float a=LE(2*li), b=LE(2*li+1);
  for(int k=0;k<16;k++){ float x=LX(li*16+k); if(x>8.) break; if(x<=nn.x) a=max(a,x); else b=min(b,x); }
  return .5*(a+b); }
float onL(vec2 nn,vec3 u,float kq,vec3 N){ if(uOn.z<=0.) return 1.;
  vec3 pl=vPl+u*((letC(nn)-nn.x)*kq), P=uC.xyz+uR*(pl*uS.xyz), V=normalize(uEyeW.xyz-P), rr=reflect(-V,N); if(rr.z<.03) return 0.;
  float xh=P.x+rr.x*(uSw.y-P.z)/rr.z; return clamp((uSw.x-xh)/uOn.y+.5,0.,1.); }
// MATRIX 62: one true path through the glass. A line of sight, once inside, runs to the next wall of the box; where that wall is one
// of the cuts (the band round each face) it meets the cut's own facet; where the glass gives all of it back it is mirrored and runs
// on, up to four times; else it leaves. pe: where it leaves; di: its way inside there; ro: its way outside; ne: the surface there;
// L: how far it ran in the glass (half sizes). Still inside after four mirrors: nothing comes back along it
float gSm=0.;
vec3 cutNs(vec3 p,vec3 fn){ if(gCut<.5) return fn; vec3 q=clamp((abs(p)-uCp.w)/max(1.-uCp.w,1e-4),0.,1.)*(1.-abs(fn)); q=q*q*(3.-2.*q);
  return normalize(fn+sign(p)*q); }      // (MASTER_LIGHT136) the cut as one rounded edge: the same normal from both walls where they meet, and at the corners (for the light passing through only)
vec3 cutN(vec3 p,vec3 fn){ if(gSm>.5) return cutNs(p,fn); vec3 q=(abs(p)-uCp.w)/max(1.-uCp.w,1e-4)*(1.-abs(fn)); float m=max(q.x,max(q.y,q.z)), md=max(min(q.x,q.y),min(max(q.x,q.y),q.z)); if(m<=0.||md>0.||gCut<.5) return fn;
  vec3 ax=q.x>=m?vec3(sign(p.x),0.,0.):(q.y>=m?vec3(0.,sign(p.y),0.):vec3(0.,0.,sign(p.z)));
  float th=m<.5?.2618:(m<.866?.7854:1.309); return normalize(fn*cos(th)+ax*sin(th)); }
bool thru(vec3 p,vec3 d,float nn,out vec3 pe,out vec3 di,out vec3 ro,out vec3 ne,out float L){
  L=0.; pe=p; di=d; ro=d; ne=vec3(0.,0.,1.);
  for(int i=0;i<5;i++){
    vec3 sg=sign(d+vec3(1e-6)), tt=(sg-p)/(d+sg*1e-5); float m0=min(tt.x,min(tt.y,tt.z)), te=max(m0,0.);
    vec3 fn=m0==tt.x?vec3(sg.x,0.,0.):(m0==tt.y?vec3(0.,sg.y,0.):vec3(0.,0.,sg.z));
    pe=p+d*te; L+=te; di=d; ne=cutN(pe,fn);
    ro=refract(d,-ne,nn); if(dot(ro,ro)>.5) return true;
    d=reflect(d,-ne); float o=dot(d,fn); if(o>0.) d-=2.*o*fn; p=pe-fn*2e-3; }
  return false; }
// the glass's tint, by how far the line ran in it (straight through: MATRIX 58's own)
vec3 gT(float L){ return pow(max(uGs.rgb,vec3(1e-3)),vec3(L*.5))*uLt.rgb; }
// MASTER_LIGHT60: a work's montage on a face's screen (front, back, top, bottom: its middle square; right and left: its right and left)
uniform float uOwn135;
vec3 wkFilm(int f,vec2 q){ float ox=uOwn135>.5?0.:(f==2?1.:(f==3?-1.:0.)); return textureLod(uAtl,uWa.xy+vec2(ox*uWa.z,0.)+uWa.zw*clamp(q,-1.,1.),0.).rgb; }
int wkFace(vec3 p){ vec3 a=abs(p); return a.x>=a.y&&a.x>=a.z?(p.x>0.?2:3):(a.y>=a.z?(p.y>0.?4:5):(p.z>0.?0:1)); }
// what stands behind, where a line that has left the glass meets the pit's floor (bl: pixels of softness, deep in the glass)
vec3 bgAt(vec3 pe,vec3 ro,float bl){
  vec3 pw=uC.xyz+uR*(pe*uS.xyz), rw=uR*ro; float s=rw.z<-.02?(uBgR.w-pw.z)/rw.z:4.; vec3 X=pw+rw*max(s,0.);
  float kk=uWp.z/max(uWp.z-X.z,1e-3); vec2 sp=vec2(uOrg.z*.5+(X.x-uPan.x)*uWp.x*kk,uOrg.w*.5+(X.y-uPan.y)*uWp.y*kk), c0=(sp-uBgR.xy)/uBgR.z;
  float fo=1.; if(uAir>0.){ vec2 w=(uBgS.zw-uBgS.xy)*.08, a=smoothstep(vec2(0.),w,c0-uBgS.xy)*smoothstep(vec2(0.),w,uBgS.zw-c0); fo=mix(1.,a.x*a.y,uAir); } float ld=2.6*uAir+uBgL;
  if(bl<=0.) return textureLod(uBg,clamp(c0,uBgS.xy,uBgS.zw),ld).rgb*fo;      // (MATRIX 42: only the hole and its walls)
  vec2 o=vec2(bl/uBgR.z);
  return .25*(textureLod(uBg,clamp(c0+o,uBgS.xy,uBgS.zw),ld).rgb+textureLod(uBg,clamp(c0-o,uBgS.xy,uBgS.zw),ld).rgb
    +textureLod(uBg,clamp(c0+vec2(o.x,-o.y),uBgS.xy,uBgS.zw),ld).rgb+textureLod(uBg,clamp(c0+vec2(-o.x,o.y),uBgS.xy,uBgS.zw),ld).rgb)*fo; }
// the hidden frame: never drawn. Light arriving from behind, between two angles off the straight-back line, in the seat's own frame
// (it does not turn with the cube); hotter toward its inner edge; a cut is lit from the opposite side behind
vec3 frameL(vec3 rw,float sf){ if(uDk.w<=0.||rw.z>-.05) return vec3(0.);
  vec2 a=abs(rw.xy)/(-rw.z); float m=max(a.x,a.y), e=uDk.z+sf, b=smoothstep(uDk.x-e,uDk.x+e,m)*(1.-smoothstep(uDk.y-e,uDk.y+e,m)); if(b<=0.) return vec3(0.);
  float lv=a.x>=a.y?(rw.x>0.?uDk2.x:uDk2.y):(rw.y>0.?uDk2.w:uDk2.z);
  return vec3(.92,.96,1.)*(uDk.w*b*lv*(1.-.6*clamp((m-uDk.x)/max(uDk.y-uDk.x,1e-4),0.,1.))); }
// what a line of sight, inside the glass at p and heading d, brings back from behind (fg: how much of the frame; bl, sf: softness)
vec3 see(vec3 p,vec3 d,float nn,float fg,float bl,float sf){ vec3 pe,di,ro,ne; float L; gOk=thru(p,d,nn,pe,di,ro,ne,L); if(!gOk) return vec3(0.);
  vec3 b0=bgAt(pe,ro,bl); if(uWk.x>.5){ int fx=wkFace(pe); b0=mix(b0,wkFilm(fx,vec2(dot(pe,FUf(fx)),dot(pe,FVf(fx))))*uWk.y,.8); }      // (MASTER_LIGHT60: the far face's film, through the glass)
  return (b0+frameL(uR*ro,sf)*(fg*(1.-uAir)))*gT(L); }
// the way into a corner for the light passing through: a corner is nine small flat facets, each of which sent the light its own way (flat blocks of light at
// the corners). There the corner is taken as round, so the nine blend into each other; along the straight of a cut the facet's own way in stays (the colours)
vec3 inN136(vec3 p,vec3 rd,vec3 nl){ vec3 ap=abs(p); float wc=max(1.-uCp.w,1e-4), k=smoothstep(uCp.w-.6*wc,uCp.w+.1*wc,min(ap.x,min(ap.y,ap.z))); if(k<=0.) return nl;
  vec3 nr=sign(p)*max(ap-uCp.w+.6*wc,0.); float l=length(nr); if(l<1e-5) return nl; nr/=l;
  float c0=dot(rd,nr), cl=dot(rd,nl); if(c0>-.06) nr=normalize(mix(nr,nl,clamp((c0+.06)/(c0-cl+1e-4),0.,1.))); return normalize(mix(nl,nr,k)); }
float k136(float d2){ return .65*exp(-d2*5.)+.35/(1.+d2*9.); }
// (MASTER_LIGHT136) the same through a cut edge of the name cube: one path, and red and violet part from it only where the light leaves the glass
vec3 see136(vec3 p,vec3 d,float fg){ vec3 pe,di,ro,ne; float L; gSm=1.; gOk=thru(p,d,N0,pe,di,ro,ne,L); gSm=0.; if(!gOk) return vec3(0.);
  vec3 rR=refract(di,-ne,NR), rV=refract(di,-ne,NV); if(dot(rR,rR)<.5) rR=ro; if(dot(rV,rV)<.5) rV=ro; float k=fg*(1.-uAir);
  return vec3((bgAt(pe,rR,0.)+frameL(uR*rR,0.)*k).r,(bgAt(pe,ro,0.)+frameL(uR*ro,0.)*k).g,(bgAt(pe,rV,0.)+frameL(uR*rV,0.)*k).b)*gT(L); }
// the far face's own reflection, inside: the line is given back there by what glass gives back at that angle, runs back through the
// glass and out to the studio. Twice through the glass: tinted twice
vec3 studio1(vec3 r){ vec3 d=uRm*r; d.xy*=uRig.yw; return softAt(d)*uKey; }
vec3 inner(vec3 p,vec3 d){ vec3 pe,di,ro,ne,p2,d2,r2,n2; float L,L2; if(!thru(p,d,N0,pe,di,ro,ne,L)) return vec3(0.);
  float F1=fres(dot(ro,ne)); if(!thru(pe*.998,reflect(di,-ne),N0,p2,d2,r2,n2,L2)) return vec3(0.);
  vec3 rw=uR*r2; return studio1(rw)*(F1*(1.-fres(dot(r2,n2)))*uLf.x)*gT(L+L2); }      // (the studio's soft lights only: the front's own band is not doubled over the name)
// MATRIX 43: the walls of its hole as they stand now (the ring round it moves as one, its fronts at uRz.x, its backs at uRz.y),
// given back by its glass: where a reflected ray meets one, the wall there as the wall's own pass has just drawn it
vec3 ringR(vec3 r,out float w){ w=0.; if(uRz.z<=0.) return vec3(0.);
  float tx=abs(r.x)>1e-4?(uRg.x+sign(r.x)*uRg.z-vPw.x)/r.x:1e9, ty=abs(r.y)>1e-4?(uRg.y+sign(r.y)*uRg.w-vPw.y)/r.y:1e9, t=min(tx,ty);
  if(t<=0.||t>1e8) return vec3(0.);
  vec3 X=vPw+r*t; if(X.z>uRz.x||X.z<uRz.y) return vec3(0.);
  w=smoothstep(uRz.y,uRz.y+.08*(uRz.x-uRz.y),X.z)*(1.-smoothstep(uRz.x-.03*(uRz.x-uRz.y),uRz.x,X.z));
  float kk=uWp.z/max(uWp.z-X.z,1e-3); vec2 sp=vec2(uOrg.z*.5+(X.x-uPan.x)*uWp.x*kk,uOrg.w*.5+(X.y-uPan.y)*uWp.y*kk);
  return textureLod(uBg,clamp((sp-uBgR.xy)/uBgR.z,vec2(0.),uBgF.zw),0.).rgb; }
// Intersect the eye segment with the twelve moving solids bordering the seat.
uniform vec4 uRim173[12];
uniform vec2 uHalf173;
float holeA(){
  if(uHl.x<=0.||vPw.z>=uHl.w)return 1.;
  vec2 slope=(uEyeW.xy-vPw.xy)/max(.0001,uEyeW.z-vPw.z);
  vec2 inv= mix(vec2(-1.),vec2(1.),step(vec2(0.),slope))/max(abs(slope),vec2(.0000001));
  for(int j=0;j<12;j++){
    vec4 box=uRim173[j];float hi=box.z-vPw.z;if(hi<=0.)continue;
    vec2 a=(box.xy-vPw.xy-uHalf173)*inv,b=(box.xy-vPw.xy+uHalf173)*inv;
    vec2 lo=min(a,b),up=max(a,b);
    if(max(max(lo.x,lo.y),max(0.,hi-box.w))<min(hi,min(up.x,up.y)))return 0.;
  }
  return 1.;
}
// ---- MATRIX 62: the light inside. Hidden LEDs, never drawn. Clear glass shows their light only where it meets something: the
// letters (lit like an edge-lit engraving: the edge toward the light hot), the engraved points behind them (the letters' hard
// shadow on them), whole facets of the cuts, the polished line round a face. Nothing is lit in the body of the glass
float h21(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float vn2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),f.x),f.y); }
// polishing marks: fine lines, seen only in what the glass gives back (gone where a mark would be under about a pixel)
float pmk(vec2 p,float a,float fq){ if(uDk3.w<=0.) return 1.; float cs=cos(a), sn=sin(a); vec2 q=vec2(cs*p.x+sn*p.y,-sn*p.x+cs*p.y); float px=1./max(fq*fwidth(q.y),1e-4);
  return 1.+uDk3.w*2.*(vn2(vec2(q.x*2.3,q.y*fq))-.5)*smoothstep(.8,1.6,px); }
// MATRIX 75c: what handling leaves on glass, fixed to it. x: a thin uneven wipe film; y: hairline scratches; z: dust specks.
// Denser toward the corners and edges. The page shows them only where light reaches them
vec3 gtx(vec2 p,float sd){ float mx=max(abs(p.x),abs(p.y)), e=smoothstep(.45,1.,mx), c=smoothstep(.95,1.38,length(p)), w=.1+.5*e+.6*c;      // (MASTER_LIGHT2: polish residue. x: a soft bloom in broad feathered patches; y: wide polish bows; z: soft contact loops. No lines)
  float bl=smoothstep(.40,.80,vn2(p*1.25+sd)*.62+vn2(p*2.7-sd*1.3)*.38)*w;
  vec2 o=vec2(1.9+.5*h21(vec2(sd,3.)),-1.5-.5*h21(vec2(sd,5.))); float rr=length(p-o);
  float ar=smoothstep(.35,1.,.5+.5*sin(rr*8.5+2.2*vn2(p*.9+sd)))*smoothstep(.35,.75,vn2(p*1.7+sd+5.))*(.3+.7*e);
  float cn=vn2(p*1.6+sd+11.), ct=(1.-smoothstep(0.,.11,abs(cn-.52)))*smoothstep(.3,.9,mx)*.7;
  return vec3(bl,ar,ct); }
// MASTER_LIGHT5: residue, from his picture. A thin film in broad feathered patches; its colour runs lavender, blue-violet, steel blue, grey-green
// with its thickness and with the angle it is seen at, so the colours slide as the cube turns. rgb: its colour here; a: how much of it lies here
const vec3 RS0=vec3(.80,.64,1.), RS1=vec3(.68,.68,1.), RS2=vec3(.58,.80,1.), RS3=vec3(.88,1.,.86);
vec4 resid(vec2 p,float sd,float c){ float n1=vn2(p*1.15+sd+7.)*.62+vn2(p*2.5-sd*1.7)*.38, cov=smoothstep(.34,.66,n1);
  float th=fract((vn2(p*.85+sd*.5)*.7+vn2(p*1.9+sd)*.3)*1.9+1.6*(1.-c)+.13*sd)*4.; int k=int(th); float f=fract(th); f=f*f*(3.-2.*f);
  vec3 A=k==0?RS0:k==1?RS1:k==2?RS2:RS3, B=k==0?RS1:k==1?RS2:k==2?RS3:RS0; return vec4(mix(A,B,f),cov); }
// the name's sheet between a light and a point: the letters' shadow (hard by fw)
float letSh(vec3 S,vec3 X,float gL,vec3 n,vec3 u,vec3 v,float fw){ float gS=1.-dot(S,n), gX=1.-dot(X,n); if((gS-gL)*(gX-gL)>=0.) return 1.;
  vec3 C=S+(X-S)*((gL-gS)/(gX-gS)); vec2 nn; float d=sdq(vec2(dot(C,u),dot(C,v)),nn); return 1.-.85*clamp(.5-d/(4.*fw),0.,1.); }
void main(){
  vec2 qv=(vF.zw*uVc.x-uVr.xy)/max(uVr.zw,vec2(1e-4)), qw=max(fwidth(qv),vec2(1e-5));      // (MATRIX 57: where in the player's window)
  float A=holeA(); if(A<=0.){ oC=vec4(0.); return; }
  int kind=int(vF.x+.5);
  vec3 N=normalize(vNw), V=normalize(uEyeW.xyz-vPw); float c=clamp(dot(N,V),0.,1.);
  vec3 r=reflect(-V,N), r2=normalize(r+vec3(.05,-.09,0.));
  float wR; vec3 rc=ringR(r,wR);
  vec3 wl=vec3(0.); if(kind!=0&&uWl.x>0.){ vec2 d2=r.xy/max(max(abs(r.x),abs(r.y)),1e-3); wl=texture(uEnv,vec2(.5+.4167*d2.x,.5-.4167*d2.y)).rgb*(uWl.x*smoothstep(0.,.7,r.z)); }      // (MATRIX 52: the wall, still on the eye's side, on the cube's cuts)
  float fl=kind==0?uLf.x:uLf.y; gGh=(kind==0&&uLq.y>.5)?0.:1.; vec3 pop=vec3(0.);      // (MATRIX 62: the studio back on its glass; a face's second reflection is followed through the glass itself)
  vec3 Rf=mix(studio(r,r2,c)*fl,rc*uRz.w,wR)+(pins3(r,(kind==0?.25:1.4)*uDsp.x)+glintsT3(r,(kind==0?.25:1.4)*uDsp.x)*(kind==0?.5:1.)+flare27(r)*(kind==0?0.:1.))*x27H(r,uDsp.z)*vec3(.97,.98,1.)*fl;
  // (MASTER_LIGHT13: the rim's shadow. The line from here to the studio's lights must leave the hole through its mouth. What the glass
  // gives back of the studio is shaded by it; the letters, lit from inside, only a little)
  float rsl=1.; { float zd=uHl.y-vPw.z; if(uSh2.w>0.&&zd>0.){ vec2 X=vPw.xy+uSh2.xy*zd-uRg.xy, e=uRg.zw-abs(X); float sp=max(uSh2.z*zd,1e-3); rsl=1.-uSh2.w*(1.-smoothstep(-sp,sp,e.x)*smoothstep(-sp,sp,e.y)); } } Rf*=rsl; /*NB136*/      // (MATRIX 41: the wall's studio, as the wall's cuts give it back; and its own soft box on the front)
  vec3 col; float va=0.; vec3 vcol=vec3(0.);
  if(kind==0){
    int f=int(vF.y+.5); vec3 n=FNf(f), u=FUf(f), v=FVf(f); gAs=vec2(dot(abs(u),uS.xyz),dot(abs(v),uS.xyz))/max(uS.w,1e-6);
    float iris=uInk2.z;
    float blend=iris>=0.?1.-smoothstep(iris-.20,iris+.20,length(vF.zw*gAs)):0.;
    gB=(iris>=0.?blend>=.5:(f==int(uOn.w+.5)||(uWk.w>.5&&f==3)))&&uGF2.z>0.;
    gGF=gB?uGF2:uGF; gSd=gB?uSd2:uSd; gInk=gB?uInk2.xy:uInk.xy; gLy=gB?uLyB.xy:uLy.xy;
    va=f==0?uVm.x:(f==int(uOn.w+.5)?uVm.y:0.); if(va>0.){ vec4 R4=f==0?uVA:uVB; vcol=textureLod(uAtl,R4.xy+R4.zw*clamp(qv,-1.,1.),0.).rgb; va*=(1.-smoothstep(1.-qw.x,1.+qw.x,abs(qv.x)))*(1.-smoothstep(1.-qw.y,1.+qw.y,abs(qv.y))); }      // (MATRIX 57: a film on this face)
    vec3 rd=normalize(vPl-uEyeV.xyz), rr=refract(rd,n,1./N0); float dn=max(-dot(rr,n),.08);
    float w0,wa,wb; vec2 n0,na,nb;
    vec2 q0=sheet(uDp.x,rr,dn,u,v,w0), qa=sheet(uDp.y,rr,dn,u,v,wa)+uOa.xy, qb=sheet(uDp.z,rr,dn,u,v,wb)*1.05+uOa.zw;
    // MATRIX 75d, the cut. Only the letters' light moves: the glass, its edges, its texture and the grille (read at qG) hold still
    vec2 qG=q0; float cst=uCut.x, cmk=1., csx=0.;
    if(cst>.5){
      if(cst<3.5){ float y1=-.6+.35*h21(vec2(uCut.y,1.)), y2=y1+.25+.3*h21(vec2(uCut.y,2.)), y3=y2+.25+.3*h21(vec2(uCut.y,4.)), sl=step(y1,q0.y)+step(y2,q0.y)+step(y3,q0.y);
        float sx=(.12+.26*h21(vec2(uCut.y,3.+sl)))*(mod(sl+floor(uCut.y),2.)<.5?1.:-1.); q0.x+=sx; csx=sx; if(abs(q0.x)>1.) cmk=0.; }      // smash: four hard slabs thrown sideways, cut off where they leave the glass
      else if(cst>5.5&&cst<7.5) cmk=0.;      // dark
      else if(cst>7.5&&cst<10.5){ q0=q0/uCut.w+vec2(0.,uCut2.x); qa=qa/uCut.w+vec2(0.,uCut2.x); qb=qb/uCut.w+vec2(0.,uCut2.x); } }      // the new title slams in oversize, the first frame out of lock
    float d=sdq(q0,n0), da=sdq(qa,na), db=sdq(qb,nb);
    float fwd=max(fwidth(d),1e-5), m=clamp(.5-d/fwd,0.,1.)*w0;
    float ca=clamp(.5-da/(5.*max(fwidth(da),1e-5)),0.,1.);      // (MATRIX 75c: the copies deep in the glass are softer and dimmer)
    float cb=clamp(.5-db/(8.*max(fwidth(db),1e-5)),0.,1.);
    if(blend>0.&&blend<1.){
      vec4 keepGF=gGF,keepSd=gSd;vec2 keepInk=gInk;
      gGF=gB?uGF:uGF2;gSd=gB?uSd:uSd2;gInk=gB?uInk.xy:uInk2.xy;
      vec2 nn;float d0=sdq(q0,nn),d1=sdq(qa,nn),d2=sdq(qb,nn),other=gB?1.-blend:blend;
      float fw=max(length(fwidth(q0)),.001);
      m=mix(m,clamp(.5-d0/fw,0.,1.)*w0,other);
      ca=mix(ca,clamp(.5-d1/(2.5*fw),0.,1.),other);
      cb=mix(cb,clamp(.5-d2/(3.*fw),0.,1.),other);
      gGF=keepGF;gSd=keepSd;gInk=keepInk;
    }
    // (MATRIX 62: what stands behind, the hidden frame and the far face's reflection, along the glass's own path. Through a face the
    // path meets plain walls: the far side's cuts are never drawn across the lettering; they show through the near cuts only)
    int qd=int(uLq.y+.5); vec3 rrR=refract(normalize(vPl-uEyeR.xyz),n,1./N0);
    gCut=0.; vec3 bg=see(vPl,rrR,N0,uDk3.x,qd==2?uDk3.z:0.,.03), inr=qd>0?inner(vPl,rrR):vec3(0.); gCut=1.; if(uGx>0.) bg=mix(vec3(dot(bg,vec3(.3,.59,.11)))*vec3(.92,.96,1.),bg*1.8*smoothstep(.2,.6,c),uAir);      // (MATRIX 75c: through a face the hole's walls come as light, not as picture)
    float pm=pmk(vF.zw,float(f)*1.3+.4,110.);
    float ma=ca*uCp.x*wa, mb=cb*uCp.y*wb;
    int li=n0.y>gLy.x?0:(n0.y>gLy.y?1:2); float cnt=0.; for(int k=0;k<16;k++) cnt+=step(LX(li*16+k),n0.x);
    float id=float(li)*16.+cnt, h1=fract(sin(id*12.9898+1.3)*43758.5453), h2=fract(sin(id*78.233+2.1)*24634.6345);
    float lv=1.; if(uVm.z<.999){ if(uVm.w<0.) lv=uVm.z; else { float th=.1+.8*fract(sin(id*45.71+3.3)*24634.6345); lv=uVm.z>th+.07?1.:(uVm.z<th-.07?0.:step(.45,fract(sin(id*91.7+floor(uVm.w*24.))*43758.5453))); } }      // (MATRIX 57: each letter goes out by itself, flickering)
    m*=lv; ma*=lv*.75; mb*=lv*.55;
    m*=cmk; lv*=cmk; { float ck=cst>.5&&cst<7.5?0.:1.; ma*=ck; mb*=ck; inr*=ck; }      // (no copies deep in the glass, and no far face behind them, while the letters are smashed, flashed or dark)
    float tw=1.+uLy.w*(.6*sin(uLy.z*(1.7+2.2*h1)+6.2831853*h2)+.4*sin(uLy.z*(4.1+3.*h2)+6.2831853*h1));
    float pl=gp(n0.x)*tw*uPt.w*uCut.z, pb=gp(q0.x)*min(uCut.z,1.5);
    float kq=gSd.z/max(gAs.x*gSd.w,1e-4), o0=onL(n0,u,kq,N), oa=onL(na,u,kq,N), ob=onL(nb,u,kq,N), sc0=1.;
    if(uOn.z>0.){ float xh=r.z>.03?vPw.x+r.x*(uSw.y-vPw.z)/r.z:1e9; sc0=clamp((uSw.x-xh)/(4.*uOn.y)+.5,0.,1.); }
    pl*=o0*lv;
    vec2 fc=floor(gl_FragCoord.xy*uFq)+.5+uOrg.xy, mu=1.-abs(1.-mod(fc/uOrg.zw,2.)); vec3 mo=textureLod(uMoire,mu,0.).rgb*2.; float g=mix(1.,(mo.r+mo.g+mo.b)/3.,uLk.z);
    vec3 L=Lof(qG), Lg=vec3((L.r+L.g+L.b)/3.);
    // the letters' body: engraved points behind each letter, each layer deeper, glinting one by one as a light passes
    float pt=0.; int nk=int(uLq.x+.5); vec3 ptp=vec3(0.);
    for(int i=1;i<=4;i++){ if(float(i)>uEn.x) break; float wi; vec2 qi=sheet(uDp.x+float(i)*uEn.y,rr,dn,u,v,wi), cl; qi.x+=csx; if(abs(qi.x)>1.) continue; if(cst>7.5&&cst<10.5) qi=qi/uCut.w+vec2(0.,uCut2.x); cl=floor(qi/uEn.z);      // (MATRIX 75d: the points behind the letters go with their slab)
      vec2 hh=fract(sin(vec2(dot(cl,vec2(127.1,311.7))+float(i)*17.3,dot(cl,vec2(269.5,183.3))+float(i)*29.1))*43758.5453), cc=(cl+.5+(hh-.5)*.5)*uEn.z, nn;
      if(sdq(cc,nn)>0.) continue;
      float dd=length(qi-cc)/uEn.z, pd=1.-smoothstep(.16,.34,dd), gl=pow(max(cos(6.2831853*(hh.x+uGs.w)),0.),70.);
      pt+=pd*wi*(uEn.w*(1.-float(i)*.17)+gl*2.6);
      if(pd>0.&&nk>0){ float gi=uDp.x+float(i)*uEn.y; vec3 X=n*(1.-gi)+u*cc.x+v*cc.y;      // (MATRIX 62: a pop on the points, the letters' hard shadow on them)
        for(int k=0;k<4;k++){ if(k>=nk) break; vec3 Lp=uLp[k].xyz; float wl2=1.-smoothstep(uLt.w*.55,uLt.w,length(Lp-X)); if(wl2<=0.) continue;
          ptp+=uLc[k].rgb*(uLp[k].w*wl2*letSh(Lp,X,uDp.x,n,u,v,fwd*.5)*pd*wi*(1.+2.6*gl)); } } }
    vec3 em=grl(min(shoulder(min((STEEL*(uCp.z*sc0*min(uCut.z,1.))+vec3(.82,.90,1.)*(uInk.w*exp(-max(d,0.)*uInk.z)*pl))*mo,vec3(1.2))),vec3(1.)),L)
      +grl(min(GBLUE*(ma*pb*oa),vec3(1.)),Lof(qa))+grl(min(GBLUE*(mb*pb*ob),vec3(1.)),Lof(qb))+vec3(.86,.93,1.)*(pt*pl);
    em*=mix(uLk.w,1.,smoothstep(1.,.72,max(abs(q0.x),abs(q0.y))));
    if(uWk.x>.5){ vec2 qf=q0; { vec2 aa=abs(qf); float rq=pow(pow(aa.x,6.)+pow(aa.y,6.),1./6.), s=smoothstep(.74,1.,rq); qf-=qf/max(rq,1e-4)*.1*s*s; }      // (MASTER_LIGHT60: the film on the screen inside the glass, bent a little more toward the edge)
      vec3 fc=wkFilm(f,qf)*uWk.y; em=grl(min(shoulder(fc),vec3(1.)),L)*mix(uLk.w,1.,smoothstep(1.,.72,max(abs(q0.x),abs(q0.y)))); bg*=.22; inr*=.5; }      // (deep in thick glass the screen darkens toward the inner sides)
    vec3 lc=grl(min(shoulder(min(vec3(.94,.98,1.)*(pl*g)+GBLUE*(ma*pb*.3*oa),vec3(1.2))),vec3(1.)),Lg);
    float F=fres(c);
    col=mix(bg+inr*pm+em,lc+em*.3,m*.92)*(1.-F)+Rf*(F*pm*(1.-.85*m)*uFr.x*mix(uFr.z,1.,clamp((1.-c)/.034,0.,1.)));
    // CODEX 200. Cool transmitted light stays in the crystal behind the ink.
    if(uWk.x<.5&&(gB?uName200.y:uName200.x)>.5){
      float path200=max(0.,-dot(vPl,rr));
      vec3 heart200=vPl+rr*path200;
      if(uBeam200.w>0.)heart200.xy-=uShift204*vec2(.28,.32);
      float pool200=exp(-1.8*dot(heart200,heart200));
      vec3 ice200=vec3(.35,.68,1.)*(.051+.135*pool200);
      if(uBeam200.w>0.){
        vec3 patch200=beam200(vPw);
        float tooth200=h21(floor((vPl.xy+vPl.zy*.63)*143.));
        ice200+=patch200*(.155+.037*tooth200);
      }
      ice200+=internal202(normalize(transpose(uR)*vNw),normalize(vPl-uEyeR.xyz),0.);
      col+=ice200*(1.-F)*(1.-m)*(1.-clamp(col,0.,1.));
    }
    if(uL135b.w>0.&&uWk.x<.5){      // (MASTER_LIGHT135: light from inside the block, as lightning seen in a far cloud: no bolt, only the cloud lit from within, behind the letters)
      vec3 a5=uL135.xyz-vPl; float t5=max(dot(a5,rr),0.); vec3 p5=vPl+rr*t5, e5=uL135.xyz-p5; float d5=dot(e5,e5), w5=uL135b.z;
      vec2 c5=vec2(p5.x+p5.z*.6,p5.y-p5.z*.45);
      float n5=vn2(c5*1.9+vec2(w5*.05,-w5*.035)), o5=vn2(c5*3.7-vec2(w5*.04,w5*.06)+7.3), k5=.35+.9*n5*(.6+.8*o5);
      float g5=exp(-d5*4.5), h5=exp(-d5*1.3), v5=uL135.w*(.3+.7*h5)*(.5+.9*n5)+uL135b.x*(g5*1.3+h5*.5*k5);
      vec3 l5=mix(vec3(.50,.66,1.),vec3(1.,.95,.86),clamp(.2+uL135b.x*(g5*1.5+h5*.3),0.,1.));
      col+=l5*((1.-exp(-v5*1.5))*.66*uL135b.w*(1.-F)*(1.-.9*m)*mix(.28,1.,smoothstep(0.,.05,d))); }      // the letters stand in front of the light: it never crosses them, and falls away close round them, so the name stays crisp
    if(uL136.w>0.){      // (MASTER_LIGHT136: the second light. It sits at the heart of the block, on the line the cube turns about, behind the name: a backlight. uL136: flicker, quiet level, the flicker's height, how much)
      float fz6=uL136.x/(uL136.x+uL136.y+1e-4); vec3 P6=vec3(0.,uL136.z,0.), Pm=P6*fz6, w6=vec3(1.,.88,.66);
      vec3 a0=-vPl, a1=P6-vPl; float t0=max(dot(a0,rr),0.), t1=max(dot(a1,rr),0.); vec3 e0=a0-rr*t0, e1=a1-rr*t1; float d0=dot(e0,e0), d1=dot(e1,e1);
      float g6=uL136.y*k136(d0)+uL136.x*k136(d1);      // the light itself, seen in the gaps of the name: quiet at the centre, each flicker at its own height. Deep in the block, so it slides behind the letters as the cube turns
      float b6=g6*(1.-.9*m)*(1.-.6*cb*wb);      // the name stands in front of it; the deeper copy of the name, just in front of the light, shows as a soft shape against it
      // a thin bright edge on the sides of the letters that face it
      vec2 n6; vec2 gq=vec2(sdq(q0+vec2(.012,0.),n6)-d,sdq(q0+vec2(0.,.012),n6)-d), l0=vec2(dot(e0,u),dot(e0,v)), l1=vec2(dot(e1,u),dot(e1,v)); gq/=max(length(gq),1e-5);
      float r6=smoothstep(0.,.005,d)*exp(-max(d,0.)/.02)*w0*(uL136.y*max(dot(gq,l0/max(length(l0),1e-4)),0.)/(1.+d0*4.)+uL136.x*max(dot(gq,l1/max(length(l1),1e-4)),0.)/(1.+d1*4.));
      // the letters' soft shadows toward the viewer, on the glass just under the face: they shift against the name as the cube turns
      float sh6=1., gS6=1.-dot(Pm,n); vec3 X6=vPl+rr*(.12/dn);
      if(gS6>uDp.x+.08){ vec3 C6=Pm+(X6-Pm)*((uDp.x-gS6)/(.12-gS6)); sh6=smoothstep(-.03,.08,sdq(vec2(dot(C6,u),dot(C6,v))+vec2(csx,0.),n6)); }
      vec3 x1=X6-P6; float c0=1./(1.+dot(X6,X6)*2.5), c1=1./(1.+dot(x1,x1)*2.5), h6=2.2*(uL136.y*c0*c0+uL136.x*c1*c1)*mix(.2,1.,sh6)*(1.-.9*m);
      float i6=0.; if(uL136b.y>.5){ float pv=dot(Pm,v), pu=dot(Pm,u);      // the same light again, smaller and dimmer, in the four inner side walls
        for(int k=0;k<4;k++){ vec3 Pi=k==0?Pm+2.*(1.-pu)*u:(k==1?Pm+2.*(-1.-pu)*u:(k==2?Pm+2.*(1.-pv)*v:Pm+2.*(-1.-pv)*v)), ai=Pi-vPl; float ti=max(dot(ai,rr),0.); vec3 ei=ai-rr*ti; i6+=k136(dot(ei,ei)); }
        i6*=uDp.w*(uL136.x+uL136.y)*.6*(1.-.9*m); }
      // and the name itself: its engraved body lets the light through, so the letters nearest the light fill with it from behind
      float t6=(uL136.y/(1.+d0*5.)+uL136.x/(1.+d1*5.))*m*(.35+.65*clamp(dot(lc,vec3(.4)),0.,1.));
      float v6=(b6+h6+i6)*(1.-.8*smoothstep(.8,1.35,length(vF.zw)));      // (the corners of the block stay dark)
      col+=w6*(((1.-exp(-v6*1.5))*.62+r6*1.+t6*.5)*uL136.w*(1.-F))*(1.-.85*clamp(col,0.,1.))+(h21(gl_FragCoord.xy+uL136b.x)-.5)*(1.5/255.); }      // (a grain finer than the eye: no bands in the soft fall-off)
    { float ed=smoothstep(.76,1.,max(abs(vF.z),abs(vF.w))); col*=mix(vec3(1.),uX30.w>0.?vec3(.24,.46,.40):vec3(.30,.43,.41),(uX30.w>0.?.62:.5)*ed); }      // (MASTER_LIGHT2: thick glass: toward a face's edges the eye looks through more of it, so it goes dark and takes its bottle colour there only)
    if(uGx>0.){ vec3 gx=gtx(vF.zw,float(f)*3.7+1.); float gw=min(uInk.w*exp(-max(d,0.)*uInk.z*.3)*pl,1.), rl=dot(Rf,vec3(.3333))*F*uFr.x;      // (MATRIX 75c: the film dims what is seen through it and lifts the dark a hair; scratches and specks catch the name's glow and the reflections)
      { vec4 rs=resid(vF.zw,float(f)*3.7+1.,c); float lb=dot(bg,vec3(.3,.59,.11)), ca=min(1.,1.4*gw+9.*rl+2.*uRs.x), li=(.30*(.6+.4*ca)*(1.-uAir)+.34*uAir*(.6+.4*min(1.,2.*lb+2.*uRs.x))+.20*uRs.y)*(1.+1.2*(1.-c)); col+=rs.rgb*(uGx*rs.a*li*(1.-.85*m)); } }      // (MASTER_LIGHT5: the residue from his picture. It shows only in light the glass catches: the name's glow, a reflection, the screens round the hole, the wall seen through it, the flash. It adds no white and nothing evenly)
    if(nk>0){      // (MATRIX 62: a pop on the letters: the body lifts, the edge toward the light goes hot, a tight halo round it)
      float eq=max(max(fwidth(q0.x),fwidth(q0.y)),1e-4)*1.5; vec2 nx; vec2 gd=vec2(sdq(q0+vec2(eq,0.),nx)-d,sdq(q0+vec2(0.,eq),nx)-d); gd/=max(length(gd),1e-6);
      float dpx=max(d,0.)/fwd, hal=dot(uGwA,exp(-dpx*vec4(1.,.5,.25,.125)))+dot(uGwB.xyz,exp(-dpx*vec3(.0625,.03125,.015625))), eb=1.-smoothstep(.5,2.,abs(d)/fwd);
      vec3 pc=vec3(0.);
      for(int k=0;k<4;k++){ if(k>=nk) break; vec3 Lp=uLp[k].xyz; vec2 lq=vec2(dot(Lp,u),dot(Lp,v))-q0; float wl2=1.-smoothstep(uLt.w*.55,uLt.w,length(vec3(lq,(1.-dot(Lp,n))-uDp.x))); if(wl2<=0.) continue;
        float fc=max(dot(gd,lq/max(length(lq),1e-4)),0.);
        pc+=uLc[k].rgb*(uLp[k].w*wl2*(m*.55+(eb*fc*fc*1.6+hal*(1.-m)*.6*uLf.w)*w0*lv)); }
      pop=(pc+ptp*(1.2*lv))*(1.-.5*F); }
    if(uCut2.y>.5){ float fa=smoothstep(1.,.84,max(abs(qG.x),abs(qG.y))), mk=clamp(.5-d/fwd,0.,1.)*w0; vec3 gq=uGx>0.?gtx(vF.zw,float(f)*3.7+1.):vec3(0.); pop+=vec3(3.)*(fa*(1.-mk)*(1.-min(uGx*(.3*gq.x+.5*gq.y+.5*gq.z),.7))); col*=1.-.92*fa*mk; }      // (the flash frame: black letters on a white-hot face; for those two frames the film, scratches and specks on the glass stand dark against it)
    float ed=uCp.w-max(abs(vF.z),abs(vF.w)), le=1.-smoothstep(0.,1.4*max(fwidth(ed),1e-5),ed);      // the polished line where the face meets its cut
    col+=vec3(.42,.45,.5)*le*clamp(Rf.g*.2,0.,1.);      // (MATRIX 62: only as bright as what it gives back)
    if(uX30.w>0.){      // (MASTER_LIGHT30: thick glass: the edge line never lost, its echo just inside it, and the cube's own back edges seen through the face, never over the letters)
      float wq=max(1.5*fwidth(ed),.004), le2=exp(-pow((ed-.06)/wq,2.));
      float fq=max(uX30.w-1.,0.); col+=vec3(.50,.55,.60)*(le*(.25+.5*fq)+le2*uX30.z*.5*(1.+.6*fq))*(1.-.85*m);      // (MASTER_LIGHT31: the flash at the bottom of the press)
      vec3 sg3=sign(rrR+vec3(1e-6)), tt3=(sg3-vPl)/(rrR+sg3*1e-5); float te3=max(min(tt3.x,min(tt3.y,tt3.z)),0.); vec3 pe3=abs(vPl+rrR*te3);
      float s2=max(min(pe3.x,pe3.y),min(max(pe3.x,pe3.y),pe3.z)), bw=max(1.5*fwidth(s2),.006), be=exp(-pow((s2-uCp.w)/bw,2.))+.35*smoothstep(uCp.w,1.,s2);
      col+=vec3(.62,.80,.76)*(uX30.x*be*(1.-m)*(1.-.7*ma)); }
    col+=uRc.rgb*(uRc.w*(.5*le+.14*smoothstep(.8,1.,max(abs(vF.z),abs(vF.w)))));      // (MASTER_LIGHT10: the edge takes the coming colour)
    if(nk>0&&le>0.){ vec3 ee=vec3(0.); for(int k=0;k<4;k++){ if(k>=nk) break; ee+=uLc[k].rgb*(uLp[k].w*(1.-smoothstep(uLt.w*.55,uLt.w,length(uLp[k].xyz-vPl)))); } pop+=ee*le*uLf.z; }
  }else{      // a facet of the cut: clear glass that bends what stands behind hard, and gives back the studio more than a face does
    float Fb=fres(c); vec3 nl=transpose(uR)*N, rdL=normalize(vPl-uEyeR.xyz), sc; int qd=int(uLq.y+.5);      // (the same glass as the wall's cuts)
    // (MATRIX 62: what stands behind and the hidden frame, through the glass's own path; red, green and violet each bent by F2's own number)
    if(qd==2&&uWk.x<.5&&uL136b.w>0.) sc=see136(vPl,refract(rdL,inN136(vPl,rdL,nl),1./N0),uDk3.y);      // (the desktop wall's name cube only: the opening screen and the phone keep 135's)
    else{ sc=see(vPl,refract(rdL,nl,1./N0),N0,uDk3.y,0.,0.);
    if(qd==2&&gOk){ vec3 sr=see(vPl,refract(rdL,nl,1./NR),NR,uDk3.y,0.,0.); if(gOk) sc.r=sr.r; vec3 sv=see(vPl,refract(rdL,nl,1./NV),NV,uDk3.y,0.,0.); if(gOk) sc.b=sv.b; } }      // (a colour whose own path is lost keeps the middle one's: no stray specks)
    { vec3 rf6=Rf*(Fb*(.85+.3*vF.y)*pmk(vec2(dot(vPl,vec3(1.,.37,.61)),dot(vPl,vec3(-.41,1.,.29))),vF.y*6.2832,90.));
      if(uL136b.w>0.&&min(abs(vPl.x),min(abs(vPl.y),abs(vPl.z)))>uCp.w-.004) rf6=mix(rf6,rf6/(1.+dot(rf6,vec3(1.))),uL136b.w);      // (MASTER_LIGHT136: the turning name cube's corner facets take a studio light as a soft sheen, never a white blink)
      col=sc*(uX30.w>0.?vec3(.70,.93,.86):vec3(.8,.95,.9))*(1.-Fb)+rf6; }
    if(uX30.w>0.&&uX30.y>0.){      // (MASTER_LIGHT30: through a cut, the inside of the block: its letters, bent and drawn in close)
      vec3 nF=FNf(0), uF=FUf(0), vFv=FVf(0), ri=refract(rdL,nl,1./N0); float dn0=dot(ri,nF);
      if(dn0<-.02&&uGF.z>0.){ float tq=((1.-uDp.x)-dot(vPl,nF))/dn0;
        if(tq>0.&&tq<3.){ vec3 hq=vPl+ri*tq; vec2 qq=vec2(dot(hq,uF),dot(hq,vFv));
          if(max(abs(qq.x),abs(qq.y))<1.){ gGF=uGF; gSd=uSd; gInk=uInk.xy; gAs=vec2(dot(abs(uF),uS.xyz),dot(abs(vFv),uS.xyz))/max(uS.w,1e-6);
            vec2 nn; float dq=sdq(qq,nn), mq=clamp(.5-dq/(2.*max(fwidth(dq),1e-4)),0.,1.);
            col+=vec3(.82,.92,1.)*(mq*uX30.y*min(uPt.w,1.5)*min(uCut.z,1.)*(1.-Fb))*gT(tq); } } } }
    if(uGx>0.){ vec3 gx=gtx(vec2(dot(vPl,vec3(1.,.37,.61)),dot(vPl,vec3(-.41,1.,.29)))*1.3,vF.y*5.+11.); { vec4 rs=resid(vec2(dot(vPl,vec3(1.,.37,.61)),dot(vPl,vec3(-.41,1.,.29)))*1.3,vF.y*5.+11.,c); col+=Rf*rs.rgb*(Fb*uGx*rs.a*.9); } }
    if(uSl.x>0.){ vec2 sd=N.xy/max(length(N.xy),1e-3), pp=floor(gl_FragCoord.xy*uFq)+.5+uOrg.xy+sd*uSl.y; col+=textureLod(uBg,clamp((pp-uBgR.xy)/uBgR.z,vec2(0.),uSl.zw),0.).rgb*uSl.x; }      // (MATRIX 57: the screen round it lights its cuts)
    if(uLq.x>.5) pop=texelFetch(uFz,ivec2(int(vF.z+.5),0),0).rgb*(uLf.z*2.2);      // (MATRIX 62: a pop fires whole facets, chosen in the script)
    if(uWr.y>0.){ float a=atan(vPl.y,vPl.x), da=mod(a-uWr.x+3.14159,6.28318)-3.14159; col+=vec3(1.,.97,.92)*(uWr.y*exp(-da*da/.06)*smoothstep(.2,.8,vPl.z)); }      // (MASTER_LIGHT60)
    col+=vec3(.95,.97,1.)*uWr.z;
    col+=uRc.rgb*(uRc.w*.36);      // (MASTER_LIGHT10)
    if(uL135b.w>0.&&uWk.x<.5){ vec3 e5=uL135.xyz-vPl; float g5=exp(-dot(e5,e5)*.9);      // (MASTER_LIGHT135: the light inside leaves through the cuts nearest it; a flash splits into a thin line of colour there, as crystal does)
      vec3 l5=mix(vec3(.50,.66,1.),vec3(1.,.95,.86),clamp(.25+uL135b.x*g5,0.,1.));
      vec3 f5=.5+.5*cos(6.2832*(dot(vPl,vec3(.37,.53,.29))*1.6+vec3(0.,.33,.67)));
      col+=(l5*((uL135.w*.3+uL135b.x*.5)*g5)+f5*(uL135b.y*uL135b.x*.2*g5))*uL135b.w; }
    if(uWk.x<.5&&max(uName200.x,uName200.y)>.5){
      col+=vec3(.023,.046,.076)+internal202(normalize(transpose(uR)*vNw),normalize(vPl-uEyeR.xyz),1.);
      if(uBeam200.w>0.)col+=beam200(vPw)*(.19+.32*abs(dot(normalize(vNw),normalize(vec3(-.46,1.,.74)))));
    }
    if(uL136.w>0.){ vec3 e6=vec3(0.,uL136.z*uL136.x/(uL136.x+uL136.y+1e-4),0.)-vPl; float g6=exp(-dot(e6,e6)*.8);      // (MASTER_LIGHT136: the second light catches in the cut edges nearest it)
      col+=vec3(1.,.88,.66)*((uL136.y*.22+uL136.x*.42)*g6*uL136.w); }
  }
  col*=mix(1.,rsl,.3);      // (MASTER_LIGHT13)
  col=shoulder(col); float lu=dot(col,vec3(.2126,.7152,.0722)), k0=.72*uGh.y;      // (never white: held under uGh.y in light, as the wall's cuts)
  if(lu>k0) col*=(k0+(uGh.y-k0)*(1.-exp(-(lu-k0)/(uGh.y-k0))))/lu;
  if(pop.r+pop.g+pop.b>0.){ vec3 cr=vec3(1.,.99,.96); col+=(cr-min(col,cr))*(1.-exp(-pop*1.5)); }      // (MATRIX 62: a pop goes over white and rolls to a creamy white)
  if(va>0.) col=mix(col,vcol,va);
  oC=vec4(min(col,vec3(1.))*A,A); }`;
function mkShader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s;}
function mkProg(vs,fs,name){const p=gl.createProgram(),a=mkShader(gl.VERTEX_SHADER,vs),b=mkShader(gl.FRAGMENT_SHADER,fs);
  gl.attachShader(p,a);gl.attachShader(p,b);p._n=name;gl.linkProgram(p);p._s=[a,b];p.u={};return p;}

function home210(src){
  return panel210(src,false);
}
function panel210(src,work){
  const a=src.indexOf('void main(){');
  if(a<0)throw Error('Missing title program');
  const span=(begin,end)=>{
    const i=src.indexOf(begin,a),j=src.indexOf(end,i+1);
    if(i<0||j<0)throw Error(begin);
    return src.slice(i,j);
  };
  // Keep the original vertex geometry, projected hole, iris, atlas crop,
  // three layers of type, chromatic sweeps, face light and temporal cut.
  const head=src.slice(0,a).replace('precision highp float;','precision highp float; uniform int z210;')
    .replace('for(int j=0;j<12;j++)','for(int j=z210;j<12;j++)');
  const ink=span('int f=int(vF.y+.5); vec3 n=FNf(f)','int li=n0.y>')
    .replace(/float iris=uInk2.z;[\s\S]*?gGF=gB/,'gB=(f==int(uOn.w+.5)||(uWk.w>.5&&f==3))&&uGF2.z>0.; gGF=gB')
    .replace(/if\(blend>0\.[\s\S]*?float pm=pmk[^;]*;/,'float pm=1.;');
  const finish=span('col*=mix(1.,rsl,.3);','oC=vec4(min(col')+'oC=vec4(min(col,vec3(1.))*A,A); }';
  const pulse=src.includes("uniform vec4 uPulse202;");
  let result=head+`
void main(){
  float A=holeA(); if(A<=0.){oC=vec4(0.);return;}
  vec2 qv=(vF.zw*uVc.x-uVr.xy)/max(uVr.zw,vec2(1e-4)), qw=max(fwidth(qv),vec2(1e-5));
  int kind=int(vF.x+.5); bool face=kind==0;
  vec3 N=normalize(vNw),V=normalize(uEyeW.xyz-vPw);
  float c=clamp(dot(N,V),0.,1.),F=.052+.948*pow(1.-c,5.);
  vec3 r=reflect(-V,N),ru=uRm*r;ru.xy*=uRig.yw;
  float fl=face?uLf.x:uLf.y;float wR;vec3 rc=ringR(r,wR);
  vec3 Rf=mix(softAt(ru)*uKey*fl,rc*uRz.w,wR)
    +(glintsT3(r,(face?.25:1.4)*uDsp.x)*(face?.5:1.)+flare27(r)*(face?0.:1.))*x27H(r,uDsp.z)*fl;
  float rsl=1.;float zd=uHl.y-vPw.z;
  if(uSh2.w>0.&&zd>0.){vec2 e=uRg.zw-abs(vPw.xy+uSh2.xy*zd-uRg.xy);float sp=max(uSh2.z*zd,1e-3);rsl=1.-uSh2.w*(1.-smoothstep(-sp,sp,e.x)*smoothstep(-sp,sp,e.y));}
  Rf*=rsl;
  vec3 rdL=normalize(vPl-uEyeR.xyz),nl=normalize(transpose(uR)*N);
  vec3 bend=refract(rdL,nl,1./N0);
  vec3 back=bgAt(vPl+1.72*bend,rdL,0.)*gT(1.72);
  vec3 edgeTint=vec3(.70,.93,.86),vcol=vec3(0.),pop=vec3(0.);
  vec3 col;
  float va=0.;
  if(face){
`+ink+`
    float id=floor(n0.x*9.)+floor(n0.y*3.)*16.;
    float h1=fract(sin(id*12.9898+1.3)*43758.5453),h2=fract(sin(id*78.233+2.1)*24634.6345);
    float lv=cmk*uVm.z;
    m*=lv;float ck=cst>.5&&cst<7.5?0.:1.;ma*=ck*lv*.75;mb*=ck*lv*.55;
    float tw=1.+uLy.w*(.6*sin(uLy.z*(1.7+2.2*h1)+6.2831853*h2)+.4*sin(uLy.z*(4.1+3.*h2)+6.2831853*h1));
    float pl=gp(n0.x)*tw*uPt.w*uCut.z*lv,pb=gp(q0.x)*min(uCut.z,1.5);
    vec2 fc=floor(gl_FragCoord.xy*uFq)+.5+uOrg.xy,mu=1.-abs(1.-mod(fc/uOrg.zw,2.));
    vec3 mo=textureLod(uMoire,mu,0.).rgb*2.,L=Lof(qG);
    float g=mix(1.,dot(mo,vec3(.333333)),uLk.z);
    vec3 em=grl(min((STEEL*(uCp.z*min(uCut.z,1.))+vec3(.82,.90,1.)*(uInk.w*exp(-max(d,0.)*uInk.z)*pl))*mo,vec3(1.)),L)
     +GBLUE*(ma*pb+mb*pb);
    vec2 p=q0/uEn.z;float sd=h21(floor(p));
    em+=vec3(.86,.93,1.)*m*pl*pow(max(cos(6.2831853*(sd+uGs.w)),0.),70.)*(1.-smoothstep(.16,.34,length(fract(p)-.5)));
    em*=mix(uLk.w,1.,smoothstep(1.,.72,max(abs(q0.x),abs(q0.y))));
    vec3 lc=grl(min(vec3(.94,.98,1.)*(pl*g)+GBLUE*(ma*pb*.3),vec3(1.)),vec3(dot(L,vec3(.333333))));
    vec3 bg=mix(back,back*1.8*smoothstep(.2,.6,c),uAir);
    float core=1.-smoothstep(.68,.98,max(abs(q0.x),abs(q0.y)));
    bg*=1.-core*.61;
    col=mix(bg+em,lc*1.12+em*.3,m*.92)*(1.-F)+Rf*(F*(1.-.85*m)*uFr.x*mix(uFr.z,1.,clamp((1.-c)/.034,0.,1.)));
`+span('if(uWk.x<.5&&(gB?uName200.y:uName200.x)>.5)','if(uL135b.w>0.')+`
    float ed=uCp.w-max(abs(vF.z),abs(vF.w)),le=1.-smoothstep(0.,1.4*max(fwidth(ed),1e-5),ed);
    col*=mix(vec3(1.),vec3(.24,.46,.40),.62*smoothstep(.76,1.,max(abs(vF.z),abs(vF.w))));
    col+=vec3(.42,.45,.5)*le*clamp(Rf.g*.2,0.,1.)+uRc.rgb*(uRc.w*(.5*le+.14*smoothstep(.8,1.,max(abs(vF.z),abs(vF.w)))));
    if(uCut2.y>.5){float fa=smoothstep(1.,.84,max(abs(qG.x),abs(qG.y))),mk=clamp(.5-d/fwd,0.,1.)*w0;pop+=vec3(3.)*(fa*(1.-mk));col*=1.-.92*fa*mk;}
    for(int k=z210;k<int(uLq.x+.5);k++){
      vec3 dp=uLp[k].xyz-vPl;
      float intensity=1.-smoothstep(uLt.w*.55,uLt.w,length(dp));
      pop+=uLc[k].rgb*(uLp[k].w*intensity*(m*.55+le*uLf.z+exp(-abs(d)/fwd*.25)*uLf.w));
    }
  }else{
    col=back*edgeTint*(1.-F)+Rf*(F*(.85+.3*vF.y));
    if(uSl.x>0.){vec2 sd=N.xy/max(length(N.xy),1e-3),pp=floor(gl_FragCoord.xy*uFq)+.5+uOrg.xy+sd*uSl.y;col+=textureLod(uBg,clamp((pp-uBgR.xy)/uBgR.z,vec2(0.),uSl.zw),0.).rgb*uSl.x;}
    if(uLq.x>.5)pop=texelFetch(uFz,ivec2(int(vF.z+.5),0),0).rgb*(uLf.z*2.2);
    col+=uRc.rgb*(uRc.w*.36);
    if(max(uName200.x,uName200.y)>.5)col+=vec3(.023,.046,.076)+(uBeam200.w>0.?beam200(vPw)*(.19+.32*abs(dot(N,normalize(vec3(-.46,1.,.74))))):vec3(0.))${pulse&&work?"+internal202(nl,rdL,1.)":""};
  }
  vec3 da5=uL135.xyz-vPl;vec3 e5=da5-bend*max(0.,dot(da5,bend));
  vec3 bolt=mix(vec3(.50,.66,1.),vec3(1.,.95,.86),clamp(.25+uL135b.x,0.,1.));
  col+=bolt*((uL135.w*.3+uL135b.x*.5)*exp(-dot(e5,e5)*4.5)*uL135b.w);
  col+=vec3(1.,.88,.66)*(uL136.y*.22+uL136.x*.42)*exp(-dot(vPl,vPl)*.8)*uL136.w;
`+finish;
  if(!work)result=result.replaceAll("uPulse202.w","0.").replace(/uWk\.[xw]\b|uVm\.[xy]\b|uL136\.w\b|uBeam200\.w\b/g,'0.').replaceAll('uVm.z','1.');
  return result;
}

const OPEN210=home210(FS_SPIN);
const ready={GLS,STEEL,GLASS_GLSL,VS_WALL,FS_WALL,VS_SPIN,FS_SPIN,OPEN210};
if(gl){
 gl.getExtension('KHR_parallel_shader_compile');
 ready.at=performance.now();
 ready.wall=mkProg(VS_WALL,FS_WALL,'wall');
 ready.title=mkProg(VS_SPIN,OPEN210,'title cube');
 gl.flush();
}
return ready;
})();

 resolve();
 }catch(e){reject(e)}};
 const until=performance.now()+185;
 function shown(){
   if(performance.getEntriesByName('first-contentful-paint').length||performance.now()>until)launch();
   else requestAnimationFrame(shown);
 }
 shown();
});
