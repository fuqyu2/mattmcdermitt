window.__ready211=new Promise((resolve,reject)=>{
 const launch=()=>{try{

// 211. Compile the wall and title alongside the rest of the download.
window.__boot211=(()=>{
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
uniform vec4 uEye,uWin,uGeo,uGeo2,uNameC,uBoxK,uRigB,uLK,uNameZ,uBox,uSeam,uCam,uShd,uShA,uShB,uShC,uRip,uPd; uniform float uBoxS; uniform highp sampler2D uAux; uniform ivec4 uGrid; uniform mat3 uRoomR; uniform vec2 uCanvasV,uPc; uniform mat3 uTH; uniform vec4 uTM; uniform vec4 uFl; uniform ivec2 uFg;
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
// MATRIX 70, contact shadows in the entry's splash: a cube standing lower than the cube beside it takes a soft shadow from it along
// that edge (uCs: its depth; its soft edge for each unit of height; the height at which it is whole)
uniform vec4 uCs;
float csAt(ivec2 gc,vec3 P,float zc){ if(uCs.x<=0.) return 0.; vec2 hh=uGeo.xy, q=(P.xy-cellC(gc))/hh; float s=0.;
  for(int e=0;e<4;e++){ ivec2 dd=e==0?ivec2(1,0):(e==1?ivec2(-1,0):(e==2?ivec2(0,1):ivec2(0,-1))); ivec2 gn=gc+dd; if(!inW(gn)||blk(gn)) continue;
    float dz=lvl(gn)-zc; if(dz<=1e-3) continue;
    float de=e==0?(1.-q.x)*hh.x:(e==1?(1.+q.x)*hh.x:(e==2?(1.+q.y)*hh.y:(1.-q.y)*hh.y));
    s+=clamp(dz/uCs.z,0.,1.)*exp(-max(de,0.)/(uCs.y*dz+1e-3)); }
  return uCs.x*min(s,1.); }
float sc(float z){ return uEye.z/(uEye.z-z); }
// MATRIX 43: the title's place is an open hole: the cubes round it see nothing there, a long way down (their own backs stop them)
float lvE(ivec2 g,float z0,bool me){ return (!me&&blk(g))?z0-1e3:lvl(g); }
float fres(float ci){ ci=clamp(ci,0.,1.); float e=1./N0, s2=e*e*(1.-ci*ci); if(s2>=1.) return 1.; float ct=sqrt(1.-s2), rs=(ci-N0*ct)/(ci+N0*ct), rp=(ct-N0*ci)/(ct+N0*ci); return .5*(rs*rs+rp*rp); }
vec2 U[8]; int gN; float gOri; vec2 gHb;

// one edge of the piece, moved out (k over 0) or in by k boxes: its own direction (pointing out), and where it stands
vec3 offL(int e,float k){ vec2 a=U[e], d=U[e+1==gN?0:e+1]-a; float l=length(d); if(l<1e-6) return vec3(0.);
  vec2 nr=gOri*vec2(d.y,-d.x)/l; return vec3(nr,dot(nr,a)+k*(abs(nr.x)*gHb.x+abs(nr.y)*gHb.y)); }
// where two such edges meet (p: the corner between them, kept where the two run alongside)
// (the fill) the outline of the cube ox, oy cells from this one, counted away from the eye's foot: left, right, low, high on the screen
vec4 nbBox(ivec2 g,vec2 sg,int ox,int oy,vec2 eN,vec2 eF,vec2 pit){ ivec2 gn=g+ivec2(ox*int(sg.x),-oy*int(sg.y)); if(!inW(gn)) return vec4(BIG,-BIG,BIG,-BIG);
  float s=sc(lvR(gn)-uGeo.w); vec2 o=vec2(float(ox),float(oy))*pit, a=(eN+o)*s, b=(eF+o)*s; return vec4(min(a.x,b.x),max(a.x,b.x),min(a.y,b.y),max(a.y,b.y)); }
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
  float zB9=zT;
  if(fillK){ if(uFl.x>.5||me||wallc||(dS.x==0.&&dS.y==0.&&g.x>0&&g.y>0&&g.x<uGrid.x-1&&g.y<uGrid.y-1)){ hide(); return; } zB9=min(zT,min(lvE(gX,z0,me),min(lvE(gY,z0,me),lvE(gD,z0,me)))-ZR); if(uBox.x>0.&&!wallc) zB9=max(zB9,z0-uBox.x); }
  // the piece's corners: in the wall, then on the screen (pixels from the point under the eye, the cube on the positive side)
  vec3 L[8]; L[0]=aC0.xyz; L[1]=vec3(aC0.w,aC1.xy); L[2]=vec3(aC1.zw,aC2.x); L[3]=aC2.yzw; L[4]=aC3.xyz; L[5]=vec3(aC3.w,aC4.xy); L[6]=vec3(aC4.zw,aC5.x); L[7]=aC5.yzw;
  vec3 Wc[8];
  for(int i=0;i<8;i++){ vec3 c=L[i<n?i:n-1]; bool ft=c.z<-900.; vec3 w=vec3(cen+c.xy+(ft?fo:vec2(0.)),ft?zFd:z0+c.z); Wc[i]=w; U[i]=sg*((w.xy-E)*sc(w.z))*uWin.xy;
    if(fillK){ vec2 sn=sign(c.xy); bvec2 tw=bvec2(dS.x!=0.&&sn.x==-dS.x,dS.y!=0.&&sn.y==-dS.y), ob=bvec2((g.x==0&&sn.x<0.)||(g.x==uGrid.x-1&&sn.x>0.),(g.y==0&&sn.y>0.)||(g.y==uGrid.y-1&&sn.y<0.));
      vec2 pq=cc+sn*(h+vec2(tw.x||ob.x?1.5*GAP:0.,tw.y||ob.y?1.5*GAP:0.)), zz=vec2(ob.x?0.:(tw.x&&ft?zB9:zT),ob.y?0.:(tw.y&&ft?zB9:zT));
      Wc[i]=vec3(pq,zT); U[i]=sg*((pq-E)*vec2(sc(zz.x),sc(zz.y)))*uWin.xy; } }
  float ar=0.; for(int i=0;i<n;i++){ vec2 a=U[i], b=U[i+1==n?0:i+1]; ar+=a.x*b.y-a.y*b.x; }
  float ori=ar>=0.?1.:-1.;
  // the box: the pixel, wider and taller by half the cube's travel this frame
  vec2 trv=abs(((me?cen:cc)-E)*uWin.xy)*(sC*sC*abs(r0.y)/D*uBoxK.x), hb=.5+.5*min(trv,vec2(uBoxK.y));
  gN=n; gOri=ori; gHb=hb;
  // what the three cubes on the eye's side cover: plain boxes
  vec2 aN=vec2(dS.x>0.?lo.x-E.x:E.x-hi.x,dS.y>0.?lo.y-E.y:E.y-hi.y)*uWin.xy, bF=aN-GAP*uWin.xy;
  bool hX=dS.x!=0., hY=dS.y!=0., hD=hX&&hY, bX=blk(gX), bY=blk(gY), bD=blk(gD);
  if(me){ if(bX) hX=false; if(bY) hY=false; if(bD) hD=false; }
  if(uFl.x>.5){ hX=false; hY=false; hD=false; }      // (MASTER_LIGHT59: a floating cube: nothing on the eye's side covers it)
  float sX=hX?sc(lvl(gX)-ZR):0., sY=hY?sc(lvl(gY)-ZR):0., sD=hD?sc(lvl(gD)-ZR):0.;
  vec4 c0=vec4(-BIG), c1=vec4(-BIG); vec2 c2=vec2(-BIG);
  if(hD){ c1.xy=bF*sD;
    if(!(bX&&bD&&!me)){ float m=min(sX,sD); c1.zw=vec2(bF.x,aN.y)*m; }
    if(!(bY&&bD&&!me)){ float m=min(sY,sD); c2=vec2(bF.y,aN.x)*m; } }
  // (a cube beside: its own outline, far edge and all; where the cell stands over the eye's foot, both its edges that way)
  vec2 eA=sg*(lo-E)*uWin.xy, eB=sg*(hi-E)*uWin.xy, eN=min(eA,eB), eF=max(eA,eB), far=vec2(BIG);
  if(hX&&inW(gX)){ c0.x=bF.x*sX; c0.y=dS.y!=0.?(hD?max(bX&&bD&&!me?-BIG:aN.y*sX,bF.y*sD):aN.y*sX):eN.y*sX; far.y=eF.y*sX; }
  if(hY&&inW(gY)){ c0.z=bF.y*sY; c0.w=dS.x!=0.?(hD?max(bY&&bD&&!me?-BIG:aN.x*sY,bF.x*sD):aN.x*sY):eN.x*sY; far.x=eF.x*sY; }
  // the cube's own outline (its rim) on the screen
  vec2 rl=cen-hp, rh=cen+hp;
  vec2 ra=sg*((rl-E)*sC)*uWin.xy, rb=sg*((rh-E)*sC)*uWin.xy, rmn=min(ra,rb), rmx=max(ra,rb);
  vec2 O[4]; for(int q=0;q<4;q++){ vec2 ow=vec2((q&1)==0?rl.x:rh.x,(q&2)==0?rl.y:rh.y); O[q]=sg*((ow-E)*sC)*uWin.xy; }
  vec3 mw=vec3(cen+aPos.xy,z0); vec2 midU=sg*((mw.xy-E)*sc(mw.z))*uWin.xy;
  // where this corner of the mesh goes
  vec2 pv;
  if(role<4){ vec2 mn=U[0], mx=U[0]; for(int i=1;i<n;i++){ mn=min(mn,U[i]); mx=max(mx,U[i]); }
    pv=vec2((role&1)==0?mn.x-hb.x-.02:mx.x+hb.x+.02,(role&2)==0?mn.y-hb.y-.02:mx.y+hb.y+.02); }
  else if(role==4){ pv=midU; }      // (a front's middle: the same point in every part of its core)
  else if(role<24){ int i=role&7; bool outw=role>=16; float k=outw?1.:-1.02;
    int ia=i==0?n-1:i-1, ib=i; vec2 p=U[i]; vec3 A=offL(ia,k), B=offL(ib,k);
    pv=meetL(A,B,p);
    if(!outw){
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
  else if(role>=32&&role<40){      // the inner edge of a side's sheet: just inside its picture's core (the corner of the picture comes with this corner
    // of the mesh; its edges run as the side's own). A side too thin for that: the sheet is whole, a fan from its middle
    int i=role&3, ia=i==0?3:i-1; vec3 q3=aPos.xyz; float zq=q3.z<-900.?zFd:z0+q3.z; vec3 qw=vec3(cen+q3.xy+(q3.z<-900.?fo:vec2(0.)),zq); vec2 Qi=sg*((qw.xy-E)*sc(qw.z))*uWin.xy;
    vec3 A=offL(ia,-1.3), B=offL(i,-1.3); A.z+=dot(A.xy,Qi-U[ia]); B.z+=dot(B.xy,Qi-U[i]);
    pv=meetL(A,B,Qi);
    vec2 d=abs(U[0]-U[3]); if((si<2?d.x-2.6*hb.x:d.y-2.6*hb.y)<=.02) pv=.25*(U[0]+U[1]+U[2]+U[3]); }
  else{ int q=role&3; vec2 p=O[q], m=.5*(rmn+rmx);
    // the ring: out by this cube's own box; in by its own box or the widest box of the cubes round it (a farther cube's piece is
    // kept out of the outline by area, but while it moves its box is wider and can lie over a pixel just inside)
    if(role<28) pv=p+sign(p-m)*(hb+.02);
    else{ float hin=max(hb.x,hb.y)+.02; int n1=me?2:1;
      for(int j=-1;j<=n1;j++) for(int i=-1;i<=n1;i++){ ivec2 gn=(me?ivec2(uGrid.z,uGrid.w):g)+ivec2(i,j); if(!inW(gn)||gn==g||(me&&blk(gn))||uFl.x>.5) continue;
        vec4 rn=texelFetch(uRows,ivec2(0,gn.y*uGrid.x+gn.x),0); if(rn.y==0.) continue;
        float sn=sc(rn.x-ZR); vec2 tn=abs((cellC(gn)-E)*uWin.xy)*(sn*sn*abs(rn.y)/D*uBoxK.x); hin=max(hin,.52+.5*min(max(tn.x,tn.y),uBoxK.y)); }
      // (MATRIX 25: on a side toward the eye's foot the ring reaches in past the edge of any cube that stands over this one's outline
      // there, so every pixel that holds such an edge is claimed: a facet under it claims nothing by itself)
      vec2 rin=vec2(hin), sq=vec2((q&1)==0?-1.:1.,(q&2)==0?-1.:1.);
      if(hX&&sq.x==-dS.x) rin.x=max(rin.x,bF.x*max(sX,sD)-rmn.x+1.5); if(hY&&sq.y==-dS.y) rin.y=max(rin.y,bF.y*max(sY,sD)-rmn.y+1.5);
      vec2 pin=p-sign(p-m)*min(rin,.5*(rmx-rmn)); pv=pin;
      if(role>=40){      // the fill's outer corners. On a side toward the eye's foot, or toward the window's edge on a border cube: the box
        // round its eight corners, never past the far edges of the cubes on the eye's side. On any other side: the inner corner itself
        vec2 mn=U[0], mx=U[0]; for(int i=1;i<8;i++){ mn=min(mn,U[i]); mx=max(mx,U[i]); }
        if(hX) mn.x=max(mn.x,(bF.x-2.*h.x*uWin.x)*max(sX,sD)+2.); if(hY) mn.y=max(mn.y,(bF.y-2.*h.y*uWin.y)*max(sY,sD)+2.);
        vec2 sn=sq; bvec2 op=bvec2((dS.x!=0.&&sn.x==-dS.x)||(g.x==0&&sn.x<0.)||(g.x==uGrid.x-1&&sn.x>0.),(dS.y!=0.&&sn.y==-dS.y)||(g.y==0&&sn.y>0.)||(g.y==uGrid.y-1&&sn.y<0.));
        pv=vec2(op.x?(p.x>m.x?mx.x+hb.x+.5:mn.x-hb.x-.5):pin.x,op.y?(p.y>m.y?mx.y+hb.y+.5:mn.y-hb.y-.5):pin.y); } } }
  // the point of the piece's own plane that this corner looks at
  vec3 nP=sideK?mS:(kind==3?aNrm.xyz:vec3(0.,0.,1.)), P0=(kind==3||sideK)?Wc[0]:vec3(cen,z0);
  if(fillK) P0.z=zT;
  vec3 dir=vec3(sg*pv/uWin.xy,-D); float dn=dot(nP,dir); if(abs(dn)<1e-4) dn=dn<0.?-1e-4:1e-4;
  float t=clamp(dot(nP,P0-E3)/dn,.2,3.); vec3 Pw=E3+dir*t;
  float w=D-Pw.z;
  gl_Position=vec4(((uPc+E*uWin.xy+sg*pv)/uWin.zw-1.)*w,0.,w);
  if(uTM.x>.5){ vec3 q42=uTH*gl_Position.xyw; gl_Position=vec4(q42.xy,0.,q42.z); }      // (MASTER_LIGHT42: the tilt laid on the corners)
  // flat: the corners, the boxes, the picture's place on the sheet
  vP0=vec4(U[0],U[1]); vP1=vec4(U[2],U[3]); vP2=vec4(U[4],U[5]); vP3=vec4(U[6],U[7]);
  if(kind==4) vP0=vec4(rmn,rmx);
  if(fillK){      // the four cubes past the far ends of its bands: a band toward the eye's foot in x ends, away from the foot in y, at the
    // cube beyond this one and the cube beyond the one beside it; so for the band in y. With the foot inside the cell's own row or
    // column there is one band, and it has two far ends
    vec2 pit=(2.*h+GAP)*uWin.xy;
    if(dS.x!=0.&&dS.y!=0.){ vP0=nbBox(g,sg,0,1,eN,eF,pit); vP1=nbBox(g,sg,-1,1,eN,eF,pit); vP2=nbBox(g,sg,1,0,eN,eF,pit); vP3=nbBox(g,sg,1,-1,eN,eF,pit); }
    else if(dS.x!=0.){ vP0=nbBox(g,sg,0,1,eN,eF,pit); vP1=nbBox(g,sg,-1,1,eN,eF,pit); vP2=nbBox(g,sg,0,-1,eN,eF,pit); vP3=nbBox(g,sg,-1,-1,eN,eF,pit); }
    else{ vP0=nbBox(g,sg,1,0,eN,eF,pit); vP1=nbBox(g,sg,1,-1,eN,eF,pit); vP2=nbBox(g,sg,-1,0,eN,eF,pit); vP3=nbBox(g,sg,-1,-1,eN,eF,pit); }
 }
  vCv0=c0; vCv1=c1; vCv2=vec4(c2,sg);
  { float pk=max(r0.z,0.), cq=min(floor(pk*.125),319.); vK=vec4(float(kind)+16.*cq,float(n)*ori,aInf.w,pk-8.*cq); } vB=vec4(hb,far);      // (MASTER_LIGHT10: the colour's place on the loop rides beside the cube's kind (kinds are under 16); the brightness as before. No new number is passed down)
  vRC=texelFetch(uRows,ivec2(1,id),0); vCl=texelFetch(uRows,ivec2(2,id),0);
  vGr=vec4(0.,0.,aInf.z,float(ck)); vCn=vec4(0.); vNb=vec4(0.); vQ=vec4(0.,0.,1.,0.);
  if(kind<=2&&!me){      // a front's moire: off by the cube's own amount, along the cube's own line (uLK.y: pixels for each unit it travels; the row's fourth number: its snaps)
    float an=6.2831853*fract(sin(dot(vec2(g),vec2(12.9898,78.233)))*43758.5453); vCn.xy=vec2(cos(an),sin(an))*(uLK.y*z0+r3.w); } vD1=vec4(0.); vD2=vec4(0.);
  { float pk=r3.z, sfl=floor(pk/32.+1e-3); vS=vec4(-BIG,pk-32.*sfl,0.,sfl+32.*mod(float(g.x+2*g.y)+30.,3.)+.05+.9*fract(sin(dot(vec2(g),vec2(41.3,289.1)))*43758.5453));
    // (MATRIX 50: the block's shadow: the cuts of the ring round its hole (uShd.z) and of the ring beyond (uShd.w) keep so much of the studio's light)
    float dR=max(abs(float(g.x)-uShd.x),abs(float(g.y)-uShd.y)), sf=dR<1.?1.:(dR<2.?uShd.z:(dR<3.?uShd.w:1.)); vS.y=(1.+vS.y)*sf-1.; }      // (MATRIX 35: the row's light, its landing flash (31 parts), and the cube's own chance number)
  if(fillK){      // where the point lies on the cube's own rim plane (in half squares), how far the eye's foot stands from the cube's two edges on its side, the rim's distance from the eye
    vec2 de9=vec2(dS.x>0.?lo.x-E.x:(dS.x<0.?E.x-hi.x:0.),dS.y>0.?lo.y-E.y:(dS.y<0.?E.y-hi.y:0.))/h;
    vQ=vec4((Pw.xy-cc)/h,1.,0.); vD1=vec4(de9,D-zT,0.); vD2=vec4(dS,0.,0.);
    // (the name's whole block, the seam between its squares with it: the fill is kept out of it as out of any outline)
    vNb=vec4(BIG,-BIG,BIG,-BIG); if(uGrid.z>-50){ float sn=sc(lvR(ivec2(uGrid.z,uGrid.w))-ZR); vec2 a=sg*((uNameC.xy-uNameC.zw-E)*sn)*uWin.xy, b=sg*((uNameC.xy+uNameC.zw-E)*sn)*uWin.xy; vNb=vec4(min(a.x,b.x),max(a.x,b.x),min(a.y,b.y),max(a.y,b.y)); }
    return; }
  if(uBoxK.z>.5&&kind!=3&&kind!=8) return;
  vec3 rd=normalize(Pw-E3);
  if(kind<=2){      // a front: the picture's place under the glass, and the grille's anchor (the cube's own top left corner on the top level)
    // (the name's letters are fixed to the glass: they do not lie under it, so they hold still as the eye moves)
    vec3 r=refract(rd,vec3(0.,0.,1.),1./N0); vec2 q=Pw.xy-cen+(me?vec2(0.):r.xy*(uGeo2.z/max(-r.z,1e-3)));
    if(me){      // the title cube: where this point lies on its own front, and where the eye's line through it stands at the letters' back
      vec3 pt=Pw-vec3(cen,0.), dl=rd; q=pt.xy;
      vD1.xy=(q+dl.xy*(uNameZ.x/max(-dl.z,1e-3)))/hp; }
    vQ=vec4(q/hp,1.,0.);
    if(!me&&!wallc) vQ.xy+=a1.zw*uRip.y;      // (MATRIX 66: the picture bent by the water's slope; the other picture while a cut crosses; the cube's middle from the title's)
    if(!me&&!wallc&&a1.x>0.){
      vCn.z=a1.x; vNb=texelFetch(uAux,ivec2(0,id),0);
      vD1.zw=(Pw.xy-uNameC.xy)/(2.*h.x+GAP);
    }
    vec2 tl=uPc+vec2(cen.x-hp.x,cen.y+hp.y)*uWin.xy; vGr.xy=floor(vec2(tl.x,uCanvasV.y-tl.y)+.5);
    if(!me) vD2.x=min(1.,shAt(Pw,z0)+csAt(g,Pw,z0));      // (MATRIX 63; MATRIX 66: whether a cut crosses this cube, and whether it has switched)
  }else if(sideK){
    if(si<2&&dS.y!=0.){      // an x-side: the y-side that is toward the eye, if it shows (the two meet down one edge)
      float zB=lvl(gY)-ZR;
      if(zB<zT-1e-5&&!(me&&bY)){ float yb=dS.y>0.?rl.y:rh.y, yf=yb-dS.y*GAP;      // (its foot stands on the rim of the cube it faces, as this side's does)
        vec2 q0=sg*((vec2(rl.x,yb)-E)*sC)*uWin.xy, q1=sg*((vec2(rh.x,yb)-E)*sC)*uWin.xy; float sB=sc(zB);
        vP3=vec4(sg*((vec2(rh.x,yf)-E)*sB)*uWin.xy,sg*((vec2(rl.x,yf)-E)*sB)*uWin.xy);
        vP2=vec4(q0,q1); } else { vP2=vec4(0.); vP3=vec4(0.); } }
    else { vP2=vec4(0.); vP3=vec4(0.); }
    vGr.xy=wallc?vec2(BIG):rmn; vCn=vec4(wallc?vec2(BIG):rmx,(!me&&!wallc&&blk(g+(si==0?ivec2(1,0):(si==1?ivec2(-1,0):(si==2?ivec2(0,-1):ivec2(0,1))))))?1.:0.,0.);      // (MATRIX 40: z: this side is a wall of the title's pit)      // the cube's own outline (MATRIX 25: nothing is left of the seam under the side's foot)
    vNb=vec4(wallc?vec3(0.):texelFetch(uColT,ivec2(si,id),0).rgb,zF);      // MATRIX 24: the light of the lower screen it faces, and that screen's own height
    if(kind!=8&&!me&&!wallc){      // (MATRIX 62: the side as a mirror of the cube next door)
      ivec2 gm=g+(si==0?ivec2(1,0):(si==1?ivec2(-1,0):(si==2?ivec2(0,-1):ivec2(0,1))));
      if(uFl.x<.5&&inW(gm)&&!blk(gm)){ int jm=gm.y*uGrid.x+gm.x; vec4 rM=texelFetch(uRows,ivec2(0,jm),0);
        if(int(rM.w+.5)==0){ vec3 dm=reflect(rd,mS); float tM=(rM.x-Pw.z)/min(dm.z,-1e-3); vec3 Xm=Pw+dm*max(tM,0.);
          vD1=vec4((Xm.xy-cellC(gm))/hp,fres(clamp(abs(dot(rd,mS)),1e-4,1.)),1.); vCn.w=float(jm)+1.; } } }
    if(kind!=8&&!me) vD2.x=shAt(Pw,z0); vD2.y=length(cellC(g)-uNameC.xy);
    if((kind==6||kind==7)&&!me){ float rz=max(-rd.z,1e-3); vD2.zw=vec2(max(-dot(rd,mS),0.)/rz,(si<2?rd.y:rd.x)/rz); vec2 dh=cellC(g)-uNameC.xy; float aw=dot(dh,dh)>1e-6?max(dot(mS.xy,normalize(dh)),0.):0.; if(vCn.z>.5&&vCn.z<1.5) vD1.xy=vec2(si<2?cellC(g).y-uNameC.y:cellC(g).x-uNameC.x,0.); vCn.z+=2.*floor(aw*31.+.5); }      // (MASTER_LIGHT30)      // (MATRIX 63)
    // where along its picture's edge this point lies, and how deep
    vec3 pl=Pw-vec3(cen,z0); float apx=max(abs(dot(mS.xy,Wc[0].xy-E))*(si<2?uWin.x:uWin.y),1e-3);
    if(kind==8){      // a band of the cut laid flat: the picture as its facet would bend it
      vec3 r=refract(rd,aNrm.xyz,1./n0); float al=si<2?pl.y:pl.x, drop=aPos.x+aPos.y*al, tt=max(uGeo2.z-drop,0.)/max(-dot(r,mS),.2); pl+=r*tt; }
    float dl=-ZR-pl.z; vec2 nq=si==0?vec2(1.-dl/hp.x,pl.y/hp.y):(si==1?vec2(dl/hp.x-1.,pl.y/hp.y):(si==2?vec2(pl.x/hp.x,1.-dl/hp.y):vec2(pl.x/hp.x,dl/hp.y-1.)));
    vQ=vec4(nq,w*w/(D*apx)/(si<2?hp.x:hp.y),0.);
    vQ.w=-Pw.z; vS.z=-z0;      // for the lens (the side's picture, and the same picture in the bands of the cut at its two ends): how deep this point lies under the top level; how deep the cube's own front stands
  }
  if(kind==3||kind==8){      // a cut: the picture through it, both reflections, the horizon, the colour of the footage beside it
    vec3 nL=aNrm.xyz, fn=kind==3?vec3(0.,0.,1.):mS, v=Pw-E3, nW=(me||wallc)?nL:normalize(nL-vec3((a1.zw+gs)*uRip.x,0.)), rdl=rd;      // (MATRIX 66: tipped by the water's slope)
    if(kind==3){ vec3 pl=Pw-vec3(cen,z0), r=refract(rdl,nL,1./n0); float tz=max(pl.z+uGeo2.z,0.)/max(-r.z,1e-3); vec2 q=pl.xy+r.xy*tz;
      vec2 tw2=(hp-pl.xy*sign(r.xy))/(abs(r.xy)+1e-7); float tw=max(min(tw2.x,tw2.y),0.);
      vQ=vec4(q/hp+((me||wallc)?vec2(0.):a1.zw*uRip.y),tw<tz?exp(-uGeo2.w*.66*(tz-tw)):1.,uBoxK.w*clamp(-pl.z/ZR,0.,1.));
      // the cube across this edge: how high its top stands over this point, and the footage it plays
      int e=si; vec3 col=vec3(0.); float th=-BIG, idn=0., wN=0.;
      for(int k=0;k<2;k++){ int ee=e<4?e:(k==0?((e-4)&1):2+((e-4)>>1)); if(e<4&&k==1) break;
        ivec2 gn=g+(ee==0?ivec2(1,0):(ee==1?ivec2(-1,0):(ee==2?ivec2(0,-1):ivec2(0,1))));
        col+=texelFetch(uColT,ivec2(ee,id),0).rgb*(e<4?1.:.5);
        // (MATRIX 43: the cube across a straight edge, if it plays footage: which it is, and how much of it this cut can give back,
        // all of it while it stands level or higher, none once it has dropped seam.z cuts' depth away)
        if(e<4&&!me&&uFl.x<.5&&uSeam.w>0.&&inW(gn)&&!blk(gn)){ int jn=gn.y*uGrid.x+gn.x; vec4 rN=texelFetch(uRows,ivec2(0,jn),0);
          if(int(rN.w+.5)==0){ idn=float(jn)+1.; wN=clamp(1.+(rN.x-z0)/max(uSeam.z*ZR,1e-4),0.,1.); } }
        if(me&&blk(gn)) continue;
        float zn=lvl(gn)+((me||wallc)?0.:dot(gs,vec2(gn-g)*vec2(1.,-1.))*(2.*h.x+GAP)), dd=(ee<2?hp.x-abs(pl.x):hp.y-abs(pl.y))+GAP;
        th=max(th,max((zn-ZR-Pw.z)/max(dd,1e-3),(zn-Pw.z)/max(dd+uLK.z,1e-3))); }
      vCn=vec4(col,idn); vGr.xy=vec2(z0,wN); vS.x=th; vS.z=clamp((z0-Pw.z)/max(ZR,1e-5),0.,1.); if(!me) vS.y=(1.+vS.y)*(1.-min(1.,shAt(Pw,z0)+.6*csAt(g,Pw,z0)))-1.; }      // (MATRIX 42: vS.z, where across the cut: 0 at the front's edge, 1 at the rim)
    vec3 d1=uRoomR*reflect(v,nW); d1.xy*=uRigB.yz;
    vec3 n2=normalize(nW+(fn-nW)*.085), d2=uRoomR*reflect(v,n2); d2.xy*=uRigB.yz;
    float c=clamp(dot(-rd,nW),1e-4,1.), gz=1.-c;
    vD1=vec4(d1,fres(c)); vD2=vec4(d2,uLK.x*gz*gz);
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
// the share of the box on the inner side of one line (t: how far inside it the box's centre lies; n: the line's own direction, one long)
float hpS(float t,vec2 n){
  float a=2.*abs(n.x)*hb.x, b=2.*abs(n.y)*hb.y, e1=.5*(a+b), e2=.5*abs(a-b), u=abs(t), f;
  if(u>=e1) f=1.; else if(u<=e2) f=.5+u/max(a,b); else f=1.-(e1-u)*(e1-u)/(2.*a*b);
  return t>=0.?f:1.-f; }
// one edge of the piece: how far inside it the box's centre lies, less the box's own reach toward it (over 0: the box is clear of the edge)
float edgeT(int i,int n,float o,out vec2 nr){ vec2 a=P[i], e=P[i+1==n?0:i+1]-a; float l=length(e); if(l<1e-6){ nr=vec2(1.,0.); return BIG; } nr=o*vec2(e.y,-e.x)/l; return dot(a,nr); }
float rectA(vec2 lo,vec2 hi,vec2 a,vec2 b){ vec2 d=min(hi,b)-max(lo,a); return max(d.x,0.)*max(d.y,0.); }
float pieceA(int kind,int n,vec2 lo,vec2 hi,vec2 c){
  if(kind==1||kind==6) return (hi.x-lo.x)*(hi.y-lo.y);
  if(kind==4) return rectA(lo,hi,vP0.xy-c,vP0.zw-c);
  return areaIn(n,lo,hi); }
// what the cubes on the eye's side cover, as plain boxes (left, right, low, high): 0 the cube beside in u, 1 the cube beside in v,
// 2 the diagonal one (these three paint there); 3 and 4 the dark seams between the diagonal one and each cube beside
vec4 covR(int r){ return r==0?vec4(-BIG,vCv0.x,vCv0.y,vB.w):(r==1?vec4(vCv0.w,vB.z,-BIG,vCv0.z):(r==2?vec4(-BIG,vCv1.x,-BIG,vCv1.y):(r==3?vec4(-BIG,vCv1.z,vCv1.y,vCv1.w):vec4(vCv1.x,vCv2.y,-BIG,vCv2.x)))); }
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
// MATRIX 28, the title cube's own front: thick glass with a screen deep inside it. The name is the screen's own white pixels,
// dimmed by the glass. vD1.xy: where the eye's line through this point of the front stands one unit under it; a sheet g units
// down is seen at nq+(vD1.xy-nq)*g, so the name slides against the cube's edge as the eye moves. Two faint blue copies of the
// name: one nearer the front than the name (a reflection), one deeper and a little smaller; nearer and deeper, they slide
// opposite ways against the name. Past the glass's own inner side a sheet is seen in that side, mirrored. Round each letter its
// light spread a little. All through the page's grille and moire. With no distance map: flat white letters as MATRIX 23.1's
${GLASS_GLSL}
const vec3 GBLUE=vec3(.14,.40,1.); vec2 gDX141=vec2(0.),gDY141=vec2(0.); vec3 FR141=vec3(0.);
vec2 deep(vec2 nq,float g,vec2 o,out float w){ vec2 q=nq+(vD1.xy-nq)*g+o, a=abs(q); w=1.;
  if(a.x>1.){ q.x=sign(q.x)*(2.-a.x); w*=uGJ.z; } if(a.y>1.){ q.y=sign(q.y)*(2.-a.y); w*=uGJ.z; } return q; }
vec3 titleFace(vec2 nq,vec3 mo,vec3 L){
  float g=mix(1.,(mo.r+mo.g+mo.b)/3.,.5); vec3 Lg=vec3((L.r+L.g+L.b)/3.);
  if(uTitM.z<=0.){ vec2 lu=vRC.xy+vRC.zw*(nq/uGG.z); float m=0.; if(lu.x>0.&&lu.x<1.&&lu.y>0.&&lu.y<1.) m=textureGrad(uMask,vCl.xy+lu*vCl.zw,gDX141,gDY141).r;
    return grl(min(shoulder(min(vec3(uTit.w*uNameZ.z)*g,vec3(1.2))),vec3(1.)),Lg)*m; }
  float w0,wa,wb; vec2 q0=deep(nq,uGH.y,uGA.xy,w0), qa=deep(nq,uGH.z,uGI.xy,wa), qb=deep(nq,uGH.w,uGI.zw,wb);
  // MATRIX 36: each letter's light wavers by itself, a little: which letter this is (its line, and how many of the line's gaps
  // between letters lie to its left), and that letter's own two slow rates and moments
  float tw=1.; { vec2 qs=q0/uGG.z; int li=qs.y>uLy.x?0:(qs.y>uLy.y?1:2); float n=0.; for(int k=0;k<10;k++) n+=step(uLx[li*10+k],qs.x);
    float id=float(li)*10.+n, h1=fract(sin(id*12.9898+1.3)*43758.5453), h2=fract(sin(id*78.233+2.1)*24634.6345);
    tw=1.+uLy.w*(.6*sin(uLy.z*(1.7+2.2*h1)+6.2831853*h2)+.4*sin(uLy.z*(4.1+3.*h2)+6.2831853*h1)); }
  float d=gsdf(q0), pl=gpulse(q0.x)*w0*tw, pb=gpulse(nq.x), m=clamp(.5-d,0.,1.);
  float ma=clamp(.5-gsdf(qa)/2.5,0.,1.)*uGJ.x*wa, mb=clamp(.5-gsdf(qb)/3.,0.,1.)*uGJ.y*wb;
  vec3 scr=${STEEL}*uGD.w+GBLUE*((ma+mb)*pb);
  scr+=vec3(.82,.90,1.)*(uGD.x*exp(-max(d,0.)*uGD.y)*pl*uGD.z)*(1.-scr);
  vec3 a=grl(min(shoulder(min(scr*mo,vec3(1.2))),vec3(1.)),L);
  if(m<=0.) return a;
  vec3 lc=vec3(.94,.98,1.)*(pl*uGD.z*g)+GBLUE*(ma*pb*.3);
  return mix(a,grl(min(shoulder(min(lc,vec3(1.2))),vec3(1.)),Lg),m); }
// MATRIX 45: the TV grille at uCam.x times today's size as the camera comes in, read smoothly between whole sizes (at 1: exactly
// today's, pixel for pixel)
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
  if(ck==1) return mix(titleFace(nq,mo,L),vec3(.5),uTv.z);      // (the title cube)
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
// a cube's own picture as the light inside the glass meets it (past a side it is folded back); the grille is an even tone here
// MASTER_LIGHT59: a thick lens's rim. Flat in the middle; toward the edge a fast rounded shoulder (a Lame curve) bends the picture,
// red, green and blue each by its own amount
vec2 TU141(vec2 q){ vec2 lu=vRC.xy+vRC.zw*(q/uGG.z); return vCl.xy+lu*vCl.zw; }
vec3 cutPict(vec2 q){
  if(ck==2) return vec3(0.);
  vec2 nq=1.-abs(mod(q+1.,4.)-2.); vec3 v;
  if(ck==1){ vec2 lu=vRC.xy+vRC.zw*nq; float m=0.; if(lu.x>0.&&lu.x<1.&&lu.y>0.&&lu.y<1.) m=textureLod(uMask,vCl.xy+lu*vCl.zw,1.).r; v=vec3(m*uTit.w*uNameZ.z); }      // (the title cube: its letters, as its cut bends them)
  else v=textureLod(uAtlas,clamp(vRC.xy+vRC.zw*nq,vCl.xy,vCl.zw),0.).rgb*1.045;
  return min(v*uTv.y,vec3(1.2)); }
// MATRIX 24, a side: satin glass in the colours of its picture's own edge, carried straight down: one read of the small sheet (the
// footage sheet at a sixteenth, each picture from its own place only; uSd2.x: 0 until the page has checked it, and then the full
// sheet is read instead). With depth the colour deepens: bright colours stay, dark ones go darker, so a side gets richer, not greyer
// (uSd.x: what is left of white at the foot; uSd.y: the least any colour falls to). The foot takes the light of the lower screen it
// faces (vNb), falling off up the side as light from a screen one square wide does; it adds as light and never past white
const vec2 AS=vec2(2560.,1728.);
// MATRIX 39: the edges' light flickers softly, each cube by itself: three slow waves of its own rates and moments
float flk(){ float h=fract(vS.w), T=uFk.x;
  return 1.+uFk.y*(.5*sin(6.2831853*(T*(.35+.5*h)+h*3.7))+.3*sin(6.2831853*(T*(.9+.8*fract(h*7.31))+h*5.3))+.2*sin(6.2831853*(T*(1.9+1.3*fract(h*13.7))+h*1.9))); }
// MATRIX 40: two lights near the wall. A tall strip uSw.y in front of it crosses it (uSw.x where it stands now, uSw.z its half
// width, uSw.w its strength); a small light uPl.z in front of the wall stands over the pointer (uPl.xy; uPl.w its strength; uWp.z
// its size). Where a cut's reflection meets either, the cut glints: the glint runs along the cut as the light moves
// MATRIX 43: the strip and the three sparks hang at a fixed height in front of the wall (uSw.y; uPn0.z), so a cube's height moves
// where its cuts' reflections meet them: a rising cube's cuts swing through the lights and flash. The small light over the pointer
// stays a little above whatever it is over. z: the cube's own front
// MASTER_LIGHT27: the glints as light through crystal. Each lobe split into red, green and blue (sp: how far apart, a share of its
// width), the strips a soft band with a glow, the small lights and sparks with a halo (red widest, blue tightest), the whole of it
// turning white, amber, blue as the angle changes (uDsp.z)
vec3 x27G(float x,float w,float sp){ float iw=1./max(w*w,1e-8), o=sp*w; return vec3(exp(-(x+o)*(x+o)*iw),exp(-x*x*iw),exp(-(x-o)*(x-o)*iw)); }
vec3 x27B(float x,float w,float sp){ return x27G(x,1.3*w,sp)+.3*x27G(x,3.8*w,.6*sp); }
vec3 x27S(float d2,float k,float sp){ float q=clamp(sp,-1.,1.); return vec3(exp(-d2*k*(1.-.55*q)),exp(-d2*k),exp(-d2*k*(1.+.55*q)))+.12*exp(-d2*k*.09); }      // (MASTER_LIGHT28: held within reach both ways; a reversed split on a corner went to infinity)
vec3 x27H(vec3 r,float a){ float s=sin(dot(r.xy,vec2(9.1,6.7))+2.3*r.z); return vec3(1.)+a*s*vec3(.28,.03,-.42); }
float gWm=0.;
vec3 glints3(vec3 d,float z,float cm){ gWm=0.;
  vec3 r=normalize(uRoomT*vec3(d.xy*uRig.yw,d.z)); if(r.z<.03) return vec3(0.);
  float sp=uDsp.x*cm;
  vec2 P=(FCw.xy-.5*uCanvas)*uWp.xy, Q=uWp.w>0.?P*(uWp.w-z)/uWp.w:P;
  vec3 g=vec3(0.); float t=(uSw.y-z)/r.z;
  if(t>0.){ float xh=Q.x+r.x*t; g=uSw.w*x27B(xh-uSw.x,uSw.z,sp); }
  if(uSw2.w>0.){ float t2=(uSw2.y-z)/r.z; if(t2>0.){ float xh2=dot(Q+r.xy*t2,uSw3.xy); g+=uSw2.w*x27B(xh2-uSw2.x,uSw2.z,-sp); } }
  float kp=1./max(uWp.z*uWp.z,1e-8);
  if(uPl2.w>0.){ vec3 L2=vec3(uPl2.xy-Q,uPl2.z); float tq=max(dot(L2,r),0.); vec3 cq=r*tq-L2; g+=uPl2.w*x27S(dot(cq,cq),kp,sp); }
  vec3 L=vec3(uPl.xy-Q,uPl.z); float tp=max(dot(L,r),0.); vec3 cp=r*tp-L; g+=uPl.w*x27S(dot(cp,cp),kp,sp);
  float ts=(uPn0.z-z)/r.z;
  if(ts>0.){ vec2 h=Q+r.xy*ts, a=h-uPn0.xy, b=h-uPn1.xy, c=h-uPn2.xy, a4=h-uPn3.xy, b4=h-uPn3.zw, c4=h-uPn4.xy; float k=1./max(uPn1.z*uPn1.z,1e-6);
    g+=uPn0.w*(x27S(dot(a,a),k,sp)+x27S(dot(b,b),k,sp)+x27S(dot(c,c),k,sp)+x27S(dot(a4,a4),k,-sp)+x27S(dot(b4,b4),k,sp)+x27S(dot(c4,c4),k,sp)*vec3(1.3,1.,.6));
    gWm=uPn0.w*exp(-dot(c4,c4)*k); }      // (the sixth spark, warm)
  return g*x27H(r,uDsp.z)*vec3(.96,.98,1.); }
// MATRIX 62: polishing marks: fine lines along the cube's own direction, seen only in what the glass gives back
float hvw(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float wmk(vec2 p){ if(uMr.y<=0.) return 1.; float a=6.2832*fract(vS.w*3.17), cs=cos(a), sn=sin(a); vec2 q=vec2(cs*p.x+sn*p.y,-sn*p.x+cs*p.y)*vec2(2.3,45.);
  float px=1./max(uTM.w*fwidth(q.y),1e-4); vec2 i=floor(q), f=fract(q); f=f*f*(3.-2.*f);
  float v=mix(mix(hvw(i),hvw(i+vec2(1.,0.)),f.x),mix(hvw(i+vec2(0.,1.)),hvw(i+vec2(1.,1.)),f.x),f.y);
  return 1.+uMr.y*2.*(v-.5)*smoothstep(uMr.z*.67,uMr.z*1.33,px); }
// MASTER_LIGHT30: a side as thick glass you look into. The eye's line, bent as it enters the side (rho: how far it runs toward the
// side for each unit it falls; lam: how far along it), meets the picture, which for a side's eye lies pd under the front: above that
// depth it is seen from above, squeezed into the band, the further in the higher up the side; below it the same is given back,
// further in again. The inner sides are mirrors (folded as often as the line meets them). Over its run in the glass the light goes
// sea-green and dark, and softer
vec2 x30Look(float dep,int si,out vec3 tr,out float bl){
  float hp=max(uX30.x,1e-4), pd=uX30.y, rho=max(vD2.z,0.), lam=vD2.w;
  float iz=inversesqrt(1.+rho*rho+lam*lam), rz=iz/n0, ra=lam*iz/n0, rp=sqrt(max(1.-rz*rz-ra*ra,1e-4)), kd=max(rz/rp,.15), ka=ra/rp;
  float dd=dep-pd, s=abs(dd)/kd, a=si<2?vQ.y:vQ.x;
  float e=1.-s/hp, aa=a+ka*s/hp;
  e=1.-abs(mod(e+1.,4.)-2.); aa=1.-abs(mod(aa+1.,4.)-2.);
  vec2 m=si==0?vec2(e,aa):(si==1?vec2(-e,aa):(si==2?vec2(aa,e):vec2(aa,-e)));
  float L=(s*sqrt(1.+kd*kd+ka*ka)+(dd>0.?2.*dd:0.))/(2.*hp);      // (its run in the glass, in cube widths: under the picture, down and back)
  tr=exp(-L*vec3(.55,.10,.24))*(dd>0.?.6:1.)*exp(-.06*L);
  bl=dd>0.?min(.03+.07*L,.3):min(.012*L,.06); bl=max(bl,min(.5*uTM.w*fwidth(s)/hp,.6));
  return m; }
vec3 x30Tap(vec2 m,float bl){
  if(bl<=.001) return textureLod(uAtlas,clamp(vRC.xy+vRC.zw*m,vCl.xy,vCl.zw),0.).rgb;
  vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i==0||i==3?bl:-bl,i<2?bl:-bl)*.7071; c+=textureLod(uAtlas,clamp(vRC.xy+vRC.zw*clamp(m+o,-1.,1.),vCl.xy,vCl.zw),0.).rgb; }
  return c*.25; }
vec3 sidePict(bool pit){
  // MATRIX 42: a side shows its cube's own picture, sharp, as a glass cube shows it down its side: the front's picture mirrored at
  // the edge (nq: the side's own place on it, from the front's edge back to the far edge a cube's width away). Through the same
  // grille as the front, laid on the side itself (it narrows toward the back as the side turns away). A little dimmer than the
  // front, brighter as the cube comes forward, and a slow band of light travelling from the front edge to the back, each cube at its
  // own moment. Past the cube's back, the space behind; at its back, a lit edge; toward it, soft darkness
  int si=int(vGr.z+.5); vec2 nq=vQ.xy; bool pw=pit&&uPd.x>(uBoxS>0.?uBoxS:uBox.x);
  float dep=max(vQ.w-vS.z,0.), bk=dep-(pw?uPd.x:(pit?min(uBox.x,1.5*(uBoxS>0.?uBoxS:uBox.x)):uBox.x));
  // (MASTER_LIGHT13: down a wall of the hole, deeper than a cube, the picture folds back and forth as it does down a long glass block's side)
  float u27=0.; { if(si==0||si==2){ float u=1.-(si==0?nq.x:nq.y), f=2.-abs(mod(u,4.)-2.); u27=u; if(si==0) nq.x=1.-f; else nq.y=1.-f; } else { float u=(si==1?nq.x:nq.y)+1., f=2.-abs(mod(u,4.)-2.); u27=u; if(si==1) nq.x=f-1.; else nq.y=f-1.; } }
  if(uBox.x>0.&&bk>0.) return vec3(.006,.010,.020)*exp(-bk*uBox.z);
  vec3 c=vec3(.006,.010,.020);
  if(ck==0||ck==3){
    vec2 m=clamp(nq,-1.,1.); vec3 tr30=vec3(1.); float bl30=0.; bool lk30=x30V&&uX30.w>0.;
    if(lk30) m=x30Look(dep,si,tr30,bl30);      // (MASTER_LIGHT30: the picture as the glass shows it from the side)
    c=lk30?x30Tap(m,bl30):textureLod(uAtlas,clamp(vRC.xy+vRC.zw*m,vCl.xy,vCl.zw),0.).rgb; c=mix(min(c*1.045,vec3(1.)),vec3(.5),uTv.z);
    vec3 L=pow(texture(uGrille,vec2(m.x*uSg.x,-m.y*uSg.y)).rgb*2.,vec3(2.2))*uGrl.x;
    c=grl(min(shoulder(c),vec3(1.)),L)*tr30;
    float hs=fract(vS.w), s=uBox.x>0.?clamp(dep/(pw?uPd.y+.5*(uBoxS>0.?uBoxS:uBox.x):(uBoxS>0.?uBoxS:uBox.x)),0.,1.):0., bp=fract(uSg.w/mix(uSb.x,uSb.y,hs)+hs*7.31);
    float band=exp(-(s-bp)*(s-bp)*16.), zf=clamp((-vS.z-uSl3.x)*uSl3.y,0.,1.);
    c*=uSg.z*(1.-.5*uSb.z+uSb.z*band+uSb.w*zf); if(pit&&uTun.x>0.) c=min(c*(1.+uTun.x),vec3(1.));      // (MATRIX 52)
    // (MATRIX 62: toward its back the colour deepens, each cube's glass a hair its own; and the side gives back the cube next door)
    if(uBox.x>0.&&!(x30V&&uX30.w>0.)){ float ud=clamp((1.-exp(-dep/max(uSd3.x*(pw?max((uBoxS>0.?uBoxS:uBox.x),2.4*uPd.y):(uBoxS>0.?uBoxS:uBox.x)),1e-4)))*(1.+uSd3.w*(2.*fract(hs*7.31)-1.)),0.,1.);
      c*=max(pow(max(c,vec3(1e-3)),vec3(uSd3.y*ud))*(1.-uSd3.z*ud),vec3(mix(1.,uSd.y,ud))); }
    if(uMr.x>0.&&vD1.w>.5&&vCn.w>.5){ int jm=int(vCn.w+.5)-1; vec4 rm=texelFetch(uRows,ivec2(1,jm),0), cm=texelFetch(uRows,ivec2(2,jm),0); vec2 nm=vD1.xy;
      float inF=1.-smoothstep(1.,1.08,max(abs(nm.x),abs(nm.y)));
      vec3 mv=min(textureLod(uAtlas,clamp(rm.xy+rm.zw*clamp(nm,-1.,1.),cm.xy,cm.zw),0.).rgb*(1.045*uTv.y),vec3(1.));
      c=mix(c,mv*wmk(vQ.xy),clamp(vD1.z*inF*uMr.x,0.,1.)); } }
  // (MASTER_LIGHT27: past the first cube of depth a side is no longer the picture folded back on itself: it thins into dark clear glass,
  // a fine seam of light where each cube's depth ends, a slow colour running down it)
  if(uBox.x>0.&&!(x30V&&uX30.w>0.)){ float dk=smoothstep(2.,3.,u27); if(dk>0.){ float hs7=fract(vS.w), fw=max(1.5*uTM.w*fwidth(u27),.025), sd=abs(mod(u27+1.,2.)-1.), sm=exp(-sd*sd/(fw*fw));
      vec3 hc=.5+.5*cos(6.2832*(u27*.15-uSg.w*.08+hs7+vec3(0.,.33,.67)));
      vec3 gd=c*.09+vec3(.010,.016,.028)+vec3(.55,.62,.75)*(.3*sm)+hc*(.035*(.6+.4*sin(u27*1.3-uSg.w*.9+hs7*6.2832)));
      c=mix(c,gd,dk); } }
  // (MASTER_LIGHT30: the light down the hole, soft, inside the glass of its walls above the title cube; no lines)
  if(pit&&uPit.z>0.&&uX30.w>0.){ float ab=(uPd.y+uPit.w)-vQ.w, cu=max(uBoxS>0.?uBoxS:uBox.x,1e-4); if(ab>-.2*cu) c+=vec3(.93,.96,1.)*(uX31.w*uPit.z*exp(-max(ab,0.)/(1.2*cu))*(.85+.15*sin(uSg.w*.7+vS.w*6.2832))); }
  // (MATRIX 44: a wall of the title's hole: its back edge is where the title cube sits, and it takes the white light of the name
  // inside it, with its breath (uPit.z), over most of the studio's)
  if(uBox.x>0.){ float sl=pit&&uPit.z>0.?1.:0., be=1.-smoothstep(0.,uBox.y*(1.+.6*sl),-bk); if(be>0.){ float px=(FCw.x-.5*uCanvas.x)*uWp.x, sw=uSw.w*.5*exp(-(px-uSw.x)*(px-uSw.x)/(9.*uSw.z*uSw.z));
      vec3 ec=vec3(.80,.86,.95)*(uBox.w*flk()+sw); if(pit) ec*=uFly.w; ec=mix(ec,ec*.35+vec3(.93,.96,1.)*uPit.z,sl);
      c=mix(c,ec,be*(.85+.1*sl)); } }
  // (MATRIX 49: the cube coming home: a band of the name's white light where its face is now, down the hole's walls: uFly.x its
  // depth, uFly.y the band's half width, uFly.z its light)
  if(pit&&uFly.z>0.){ float bb=exp(-(dep-uFly.x)*(dep-uFly.x)/max(uFly.y*uFly.y,1e-6)); c=mix(c,c*.35+vec3(.93,.96,1.)*uFly.z,bb*.85); }
  if(pit&&uPit.w>0.&&uPit.z>0.){ float dd=max(uPit.w+uPd.y-dep,0.), hl=exp(-dd/max(.45*(uBoxS>0.?uBoxS:uBox.x),1e-4))*min(uPit.w/max(.5*(uBoxS>0.?uBoxS:uBox.x),1e-4),1.); c=mix(c,c*.35+vec3(.93,.96,1.)*uPit.z,clamp(hl*.8,0.,.85)); }      // (MATRIX 73: the name's light follows the cube down its hole and back)
  if(!pit&&uRb.x>0.){ float rr=max(vD2.y/max(uRb.w,1e-4)-1.55,0.), sa=uRb.x-uRb.y-(rr+rr*rr/(2.*uRc.y))/max(uRc.x,1e-3);      // (MASTER_LIGHT20: the ring's light down the sides it opens)
    if(sa>0.&&sa<uRb.z){ float dl=sa*uRc.z, bw=max(uRc.w,1e-4), bb=exp(-(dep-dl)*(dep-dl)/(bw*bw))*sin(3.14159265*sa/uRb.z); c+=vec3(.85,.9,1.)*(bb*uRd.y*exp(uRd.x*rr)); } }
  if(x30V&&uX30.w>0.){ float hp=max(uX30.x,1e-4), rho=max(vD2.z,0.), lam=vD2.w, iz=inversesqrt(1.+rho*rho+lam*lam), ci=clamp(rho*iz,0.,1.), F=.04+.96*pow(1.-ci,5.);
    // (MASTER_LIGHT30: a wall of the hole gives back the title cube's light as glass gives back at that angle, and its name in it, a ghost bent by the glass)
    if(pit&&uPit.z>0.){ float D=(uPd.y+uPit.w)-vQ.w;
      if(D>0.){ c+=vec3(.93,.96,1.)*(.35*F*uPit.z*exp(-D/(2.*hp)));
        if(uX31.z>0.&&uX32.z>0.){ float per=rho*D, alo=vD1.x+(si<2?vQ.y:vQ.x)*hp+lam*D; vec2 H=uX34.xy;
          vec2 q=si==0?vec2(-1.+per/H.x,alo/H.y):(si==1?vec2(1.-per/H.x,alo/H.y):(si==2?vec2(alo/H.x,-1.+per/H.y):vec2(alo/H.x,1.-per/H.y)));
          q+=.035*sin(q.yx*vec2(3.1,2.7)+uSg.w*vec2(.5,.37));
          vec2 n=(q*uX33.y+uX33.zw)/max(uX33.x,1e-4), lu=vec2(.5+.5*n.x,.5-.5*n.y);
          if(lu.x>.01&&lu.x<.99&&lu.y>.01&&lu.y<.99){ float mk=textureLod(uMask,uX32.xy+lu*uX32.zw,1.).r;
            c+=vec3(.78,.88,1.)*(smoothstep(.46,.6,mk)*uX31.z*uPit.z*(.25+.75*F)*exp(-D/(3.*hp))); } } } }
    // (MASTER_LIGHT30: the title cube's light carried out through the glass of the cubes round its hole: their far sides glow with it, most at the top)
    float aw=floor(vCn.z*.5)/31.;
    if(!pit&&aw>0.&&uPit.z>0.&&uX31.x>0.){ float k=uX31.x*uPit.z*aw*exp(-max(vD2.y-3.2*hp,0.)/max(uX31.y,1e-4)); c+=vec3(.90,.95,1.)*(k*(.25+.75*exp(-max(dep-uX30.z,0.)/(1.2*hp)))); }
    // (MASTER_LIGHT30: two lines of light along its top: the edge, and its echo where the picture lies)
    float w1=max(1.2*uTM.w*fwidth(dep),.008*hp), l1=exp(-pow((dep-uX30.z)/w1,2.)), l2=exp(-pow((dep-uX30.y)/(1.6*w1),2.));
    c+=vec3(.88,.94,1.)*((uX34.z*l1+uX34.w*l2)*uSg.z*(.6+.4*flk())); }
  return c; }
// ---- the studio on a cut, from three tables in the rig's own two coordinates: four sheets (above, below, right, left of the wall),
// each its place along the sheet by its height over the wall's plane. Plain two-by-two reads; no formula here
bool addr(vec3 d,float c0,float c1,out vec2 sh,out vec2 f){ vec2 A=abs(d.xy); bool yp=A.y>=A.x; float m=max(max(A.x,A.y),1e-5), c=d.z/m;
  sh=yp?vec2(0.,d.y>0.?0.:1.):vec2(1.,d.x>0.?0.:1.); f=vec2((yp?d.x:d.y)/m*.5+.5,(c-c0)/(c1-c0)); return d.z>.02&&c>=c0&&c<=c1; }
float softAt(vec3 d){ vec2 sh,f; if(!addr(d,.06,1.25,sh,f)) return 0.; vec2 v=textureLod(uSoft,(sh+f*vec2(1023./1024.,127./128.)+vec2(.5/1024.,.5/128.))*.5,0.).rg; return v.r*uRig.x+v.g*uRig.z; }
float pinAt(vec3 d){ vec2 sh,f; if(!addr(d,.3,1.8,sh,f)) return 0.; vec2 v=textureLod(uPins,(sh+f*vec2(1023./1024.,511./512.)+vec2(.5/1024.,.5/512.))*.5,0.).rg; return v.r*uPin.x+v.g*uPin.y; }
bool nearAt(vec3 d){ vec2 sh,f; if(!addr(d,.3,1.8,sh,f)) return false; return textureLod(uNear,(sh+f*vec2(127./128.,63./64.)+vec2(.5/128.,.5/64.))*.5,0.).r>0.; }
// how much of the light from the direction d (the rig's frame) clears the top of the cube across the edge (o: the way to it; th: the
// tangent of how high its top stands over this point), over a soft edge
float clearOf(vec3 d,vec2 o,float th){
  vec3 w=uRoomT*vec3(d.xy*uRig.yw,d.z); vec2 w2=vec2(dot(w.xy,o),w.z);
  return smoothstep(-uLook.w,uLook.w,(w2.y-th*w2.x)*inversesqrt((1.+th*th)*max(dot(w2,w2),1e-9))); }
// MASTER_LIGHT59: a side seen through the block: the front's picture, squeezed and streaked toward the back, dark with depth;
// one bright line where the light runs along inside it, the far edge dark as thick glass is
vec3 m59Side(vec3 col){ int si=int(vGr.z+.5); float dep=clamp((vQ.w-vS.z)/max(uBox.x,1e-4),0.,1.), sx=si==0||si==2?1.:-1.;
  vec2 nq=vQ.xy, q=si<2?vec2(sx*(1.-.26*dep),nq.y):vec2(nq.x,sx*(1.-.26*dep));
  vec3 st=FR141*mix(1.,.3,dep);
  float ln=exp(-pow((dep-.05)/.022,2.))*.32;
  return mix(col,st,.8*uFx.x)*(1.-.6*uFx.x*smoothstep(.5,1.,dep))+vec3(ln*uFx.x); }
// the cubes round it in its cuts (last frame's, a quarter size, soft), and the line of light that runs round its rim when it is touched
vec3 m59Cut(vec3 col,float F){
  vec3 dl=normalize(uRoomT*vec3(vD1.xy*uRig.yw,vD1.z)), dw=uFw*dl;
  vec2 uv=gl_FragCoord.xy/uTM.yz+dw.xy*.07;
  col+=textureLod(uEnv,clamp(uv,0.,1.),1.6).rgb*(.6*F*uFx.x);
  if(uFx.z>0.){ vec2 p=FCw.xy-uFc; float a=atan(p.y,p.x), da=mod(a-uFx.y+3.14159,6.28318)-3.14159; col+=vec3(1.,.97,.92)*uFx.z*exp(-da*da/.04); }
  return col; }
void main2(){
  int kq=int(vK.x+.5), kind=kq&15, n=int(abs(vK.y)+.5); float ori=vK.y<0.?-1.:1., on=vK.w; hb=vB.xy; ck=int(vGr.w+.5);
  float oe=on<1.?mix(1.,on,uEd.x):on; gT=pal(float(kq>>4)*.015625);      // (MASTER_LIGHT8: the cut glass's own level. MASTER_LIGHT10: this screen's colour)
  vec2 c=vCv2.zw*(FCw.xy-uFoot), lo=-hb, hi=hb; float boxA=4.*hb.x*hb.y;
  bool cov=(c.x-hb.x<max(max(vCv0.x,vCv1.x),max(vCv1.z,vCv2.y)))||(c.y-hb.y<max(max(vCv0.z,vCv1.y),max(vCv1.w,vCv2.x)));
  if(cov){      // a box wholly inside what a cube on the eye's side paints: nothing of this piece
    if((c.x+hb.x<=vCv0.x&&c.y-hb.y>=vCv0.y&&c.y+hb.y<=vB.w)||(c.y+hb.y<=vCv0.z&&c.x-hb.x>=vCv0.w&&c.x+hb.x<=vB.z)||(c.x+hb.x<=vCv1.x&&c.y+hb.y<=vCv1.y)){ discard; } }
  // MASTER_LIGHT141: the front's picture is worked out here, once, for every piece that shows it (a front, its rim, the fold of a
  // side): the same sums as before, written one time so the shader is ready sooner. FR141: the picture; FL141: a front's, lit
  vec3 FL141=vec3(0.);
  { bool isF=kind<=2&&uOpt.x<=1.5, isS=!isF&&(kind==6||kind==7)&&uFx.x>0., one=true; vec2 q=vQ.xy, q1=q, q2=q, q3=q;
    if(isF){ if(!(uLens2.z>.5&&kind==1)&&uFx.x>0.){ vec2 a=abs(q); float r=pow(pow(a.x,6.)+pow(a.y,6.),1./6.), s=smoothstep(.78,1.,r)*uFx.x;
        if(s>0.){ vec2 n=q/max(r,1e-4); float b=.12*s*s; q1=q-n*b*1.3; q2=q-n*b; q3=q-n*b*.72; one=false; } } }
    else if(isS){ int si=int(vGr.z+.5); float dep=clamp((vQ.w-vS.z)/max(uBox.x,1e-4),0.,1.), sx=si==0||si==2?1.:-1.;
      vec2 nq=vQ.xy, qs=si<2?vec2(sx*(1.-.26*dep),nq.y):vec2(nq.x,sx*(1.-.26*dep)); q1=clamp(qs,-1.,1.); }
    vec2 u1=TU141(q1), u2=TU141(q2), u3=TU141(q3), x1=dFdx(u1), y1=dFdy(u1), x2=dFdx(u2), y2=dFdy(u2), x3=dFdx(u3), y3=dFdy(u3);
    if(isF||isS){ int nt=one?1:3;
      for(int i=0;i<nt;i++){ gDX141=i==0?x1:(i==1?x2:x3); gDY141=i==0?y1:(i==1?y2:y3);
        vec3 A=frontPict(i==0?q1:(i==1?q2:q3)); if(i==0) FR141=A; else if(i==1) FR141.g=A.g; else FR141.b=A.b; }
      if(isF) FL141=lit(FR141,on,1.-vD2.x); } }
  if(uLens2.z>.5&&kind==1){ oC=vec4(uOpt.x>1.5?vec3(.5):fin(FL141),1.); return; }      // (MATRIX 28: the title's front is drawn after the wall, by what is left of each pixel: the cubes over it have claimed theirs)
  if(kind==9){      // MATRIX 25, the fill: what is left of the pixel takes the colour the cube's own side has there (its picture's edge,
    // carried down as a side's is, as deep as a side would stand at this point). The blend gives it only the share no piece claimed
    if((c.x-hb.x>=vP0.x&&c.x+hb.x<=vP0.y&&c.y-hb.y>=vP0.z&&c.y+hb.y<=vP0.w)||(c.x-hb.x>=vP1.x&&c.x+hb.x<=vP1.y&&c.y-hb.y>=vP1.z&&c.y+hb.y<=vP1.w)
      ||(c.x-hb.x>=vP2.x&&c.x+hb.x<=vP2.y&&c.y-hb.y>=vP2.z&&c.y+hb.y<=vP2.w)||(c.x-hb.x>=vP3.x&&c.x+hb.x<=vP3.y&&c.y-hb.y>=vP3.z&&c.y+hb.y<=vP3.w)||(c.x-hb.x>=vNb.x&&c.x+hb.x<=vNb.y&&c.y-hb.y>=vNb.z&&c.y+hb.y<=vNb.w)){ discard; }      // (wholly inside the outline of a cube past a band's far end)
    if(uOpt.x>3.5&&int(uOpt.x-3.5)!=9){ discard; }
    if(uOpt.x>1.5){ oC=vec4(vec3(.5),1.); return; }
    vec2 nq=vQ.xy, a=abs(nq), e=a.x>a.y?vec2(nq.x>0.?.94:-.94,clamp(nq.y,-.97,.97)):vec2(clamp(nq.x,-.97,.97),nq.y>0.?.94:-.94); vec3 c=vec3(0.);
    if(ck==0||ck==3){ vec2 uv=vRC.xy+vRC.zw*e;
      if(uSd2.x>.5){ vec2 tk=vec2(16.)/AS, pe=.61/AS, l2=(ceil((vCl.xy-pe)/tk)+.5)*tk, h2=max((floor((vCl.zw+pe)/tk)-.5)*tk,l2); c=textureLod(uSoA,clamp(uv,l2,h2),0.).rgb; }
      else c=textureLod(uAtlas,clamp(uv,vCl.xy,vCl.zw),0.).rgb;
      c=mix(min(c*1.045,vec3(1.)),vec3(.5),uTv.z); }
    vec2 ex=max(-vD2.xy*nq-1.,0.); float t=1.; if(vD1.x>1e-4) t=min(t,1.-ex.x/vD1.x); if(vD1.y>1e-4) t=min(t,1.-ex.y/vD1.y); t=max(t,.04);
    float dep=vD1.z*(1./t-1.)+uSd2.z, u=1.-exp(-dep/uSd.w);
    c*=max(pow(max(c,vec3(1e-3)),vec3(.6*u))*(1.-(1.-uSd.x)*u),vec3(mix(1.,uSd.y,u)));
    oC=vec4(fin(cry(tnt(c,on)*oe,on)),1.); return; }
  if(uOpt.x>3.5&&kind!=int(uOpt.x-3.5)){ discard; }
  if(!cov){      // nothing on the eye's side reaches this box: a front's core is the picture and nothing else; the sheet over a cut clears by the outline's share
    if(kind==1){ oC=vec4(uOpt.z>.5?vec3(0.):(uOpt.x>1.5?vec3(.5):fin(FL141)),1.); return; }
    if(kind==4){ float a=rectA(lo,hi,vP0.xy-c,vP0.zw-c);
      if(a<=boxA*1e-5){ discard; } oC=vec4(0.,0.,0.,min(a/boxA,1.)); return; } }
  P[0]=vP0.xy-c; P[1]=vP0.zw-c; P[2]=vP1.xy-c; P[3]=vP1.zw-c; P[4]=vP2.xy-c; P[5]=vP2.zw-c; P[6]=vP3.xy-c; P[7]=vP3.zw-c;
  bool sideK=kind>=5;
  // the piece's area in the box, less what the cubes on the eye's side cover; the box's own area, less what they will paint
  float num, den=boxA;
  if(cov){
    float sub=0.;
    // (MATRIX 23.1, uLens2.y: a side that runs on to the next cube's edge also shows where the eye sees it through the seam
    // between the cube beside and the cube cornerwise, so its foot does not stop at the corner. A front is kept out of those two
    // seams, as before)
    int nr=sideK&&uLens2.y>.5?3:5;
    for(int r=0;r<nr;r++){ vec4 R=covR(r);
      vec2 l=max(lo,R.xz-c), h=min(hi,R.yw-c); if(l.x>=h.x||l.y>=h.y) continue;
      sub+=pieceA(kind,n,l,h,c); if(r<3) den-=(h.x-l.x)*(h.y-l.y); }
    num=pieceA(kind,n,lo,hi,c)-sub;
  }else if(kind==1||kind==6) num=boxA;
  else if(kind==4) num=pieceA(kind,n,lo,hi,c);
  else if(kind==2&&uOpt.x<.5){      // a front's rim: its own edge alone, unless the edge before or after is within the box's reach
    int i=int(vK.z+.5); vec2 nr,na,nb; float t=edgeT(i,n,ori,nr), ta=edgeT(i==0?n-1:i-1,n,ori,na), tb=edgeT(i+1==n?0:i+1,n,ori,nb);
    if(ta<abs(na.x)*hb.x+abs(na.y)*hb.y||tb<abs(nb.x)*hb.x+abs(nb.y)*hb.y) num=areaIn(n,lo,hi); else num=hpS(t,nr)*boxA; }
  else if((kind==3||kind==8)&&vK.z>=0.&&uOpt.x<.5){      // a facet: its two long edges, unless an end is within the box's reach
    int k2=int(vK.z+.5); vec2 nr,n2,ne; float t0=edgeT(0,n,ori,nr), t2=edgeT(k2,n,ori,n2); bool ends=false;
    for(int j=1;j<n;j++){ if(j==k2) continue; float te=edgeT(j,n,ori,ne); if(te<abs(ne.x)*hb.x+abs(ne.y)*hb.y) ends=true; }
    num=ends?areaIn(n,lo,hi):max(hpS(t0,nr)+hpS(t2,n2)-1.,0.)*boxA; }
  else num=areaIn(n,lo,hi);
  if(sideK){      // a side: its share of what the cube's own front and its later-drawn side leave open (each counted once where a
    // cube on the eye's side paints over it as well)
    vec2 cl=max(lo,vGr.xy-c), ch=min(hi,vCn.xy-c); float ca=max(ch.x-cl.x,0.)*max(ch.y-cl.y,0.), ta=0., fa=0.; bool tr=vP2!=vec4(0.);
    vec2 s0=P[0],s1=P[1],s2=P[2],s3=P[3], fl=vec2(0.), fh=vec2(0.);
    if(kind==5){      // the sheet: the dark seam under the side's foot is no part of what it clears (what stands behind is never drawn in it)
      fl=min(s2,s3); fh=max(s2,s3); if(vGr.z<1.5){ fl.x=s3.x-vCn.z; fh.x=s3.x; } else { fl.y=s3.y-vCn.z; fh.y=s3.y; }
      fl=max(fl,lo); fh=min(fh,hi); fa=max(fh.x-fl.x,0.)*max(fh.y-fl.y,0.); }
    if(tr){ P[0]=P[4]; P[1]=P[5]; P[2]=P[6]; P[3]=P[7]; ta=areaIn(4,lo,hi); }
    // (the cube's own front paints nothing inside those two seams either: there it is no part of what the side leaves to it)
    int nq=uLens2.y>.5?5:3;
    if(cov&&(ca>0.||ta>0.||fa>0.)) for(int r=0;r<nq;r++){ vec4 R=covR(r); vec2 l=max(lo,R.xz-c), h=min(hi,R.yw-c); if(l.x>=h.x||l.y>=h.y) continue;
      vec2 l2=max(l,cl), h2=min(h,ch); if(ca>0.&&l2.x<h2.x&&l2.y<h2.y) ca-=(h2.x-l2.x)*(h2.y-l2.y);
      if(r>=3) continue;
      l2=max(l,fl); h2=min(h,fh); if(fa>0.&&l2.x<h2.x&&l2.y<h2.y) fa-=(h2.x-l2.x)*(h2.y-l2.y);
      if(ta>0.) ta-=areaIn(4,l,h); }
    if(tr){ P[0]=s0; P[1]=s1; P[2]=s2; P[3]=s3; }
    den-=max(ca,0.)+max(ta,0.)+max(fa,0.); }
  if(den<=boxA*1e-3||num<=boxA*1e-5){ discard; }
  float sh=min(num/den,1.);
  if(kind==4||kind==5){ oC=vec4(0.,0.,0.,sh); return; }
  vec3 col;
  if(uOpt.z>.5){      // the glow's first sheet: fronts and sides black, a cut at its first reflection only, keeping what is over white
    if(kind!=3&&kind!=8){ discard; }
    vec3 d=vD1.xyz; float l1=softAt(d); if(nearAt(d)) l1+=pinAt(d);
    if((kind==3&&vGr.z>3.5)||kind==8){ vec3 dm=vec3(d.y,d.x,d.z); l1+=softAt(dm); if(nearAt(dm)) l1+=pinAt(dm); }
    if(vS.x>-1e8){ int ee=int(vGr.z+.5); vec2 o=ee==0?vec2(1.,0.):(ee==1?vec2(-1.,0.):(ee==2?vec2(0.,1.):(ee==3?vec2(0.,-1.):vec2(((ee-4)&1)==0?.7071:-.7071,((ee-4)&2)==0?.7071:-.7071)))); l1*=clearOf(d,o,vS.x); }
    vec3 v=pow(clamp(shd(l1*uKey*(vD1.w*(1.+vS.y)*oe)*mix(vec3(1.),WARM,vD2.w)),0.,8.),vec3(2.2)); float l=dot(v,vec3(.2126,.7152,.0722));
    oC=vec4(min(v,vec3(24.))*(max(l-1.,0.)/max(l,1e-3))*sh,0.); return; }
  if(uOpt.x>1.5){ oC=vec4(vec3((kind==3||kind==8)&&uOpt.x>2.5?1.:.5)*sh,(kind==1||kind==6)?1.:0.); return; }      // (for the tests: every piece one flat tone)
  if(kind<=2) col=FL141;
  else if(kind==6||kind==7){ x30V=true; col=cry(lit(sidePict(mod(vCn.z,2.)>.5),oe,1.-vD2.x),on); x30V=false; if(uFx.x>0.) col=m59Side(col); }
  else{      // a cut
    // (a band of the cut laid flat at a side's end shows the side's own picture as its facet bends it, out of focus as the side
    // is. MATRIX 21 to 23 multiplied it by a number meant for the side's reads, which left the bands black)
    vec3 Pc=kind==8?sidePict(false)*on:cutPict(vQ.xy)*vQ.z; if(kind==3&&uX30.w>0.) Pc*=vec3(.86,.98,.94);      // (MASTER_LIGHT30: a hair of the glass's sea-green)
    Pc=vec3(1.04167*Pc.r-.07292*Pc.g+.03125*Pc.b,Pc.g,1.04167*Pc.b-.04167*Pc.g);
    float F=kind==8?min(vD1.w,.3):vD1.w; col=(1.-F)*(kind==8?Pc:mix(Pc,vCn.rgb,vQ.w));
    // MATRIX 43: where this cut faces the next cube's cut across the seam, it gives back a sliver of that cube's picture: the part
    // nearest the seam, mirrored, most where this facet looks straight across at it (the 45 degree facet), none where it looks out
    // at the room or down into the seam, and none once that cube has dropped away
    if(kind==3&&vCn.w>.5&&vGr.y>0.){ int e=int(vGr.z+.5), jn=int(vCn.w+.5)-1; vec2 o=e==0?vec2(1.,0.):(e==1?vec2(-1.,0.):(e==2?vec2(0.,1.):vec2(0.,-1.)));
      vec3 r=normalize(uRoomT*vec3(vD1.xy*uRig.yw,vD1.z)); float wr=exp(-r.z*r.z/.09)*clamp(2.*dot(r.xy,o),0.,1.);
      if(wr>.01){ vec4 rn=texelFetch(uRows,ivec2(1,jn),0), cn=texelFetch(uRows,ivec2(2,jn),0); float dd=(1.-vS.z)*uSeam.y;
        vec2 nq=clamp(vQ.xy,-1.,1.); nq=e==0?vec2(-1.+dd,nq.y):(e==1?vec2(1.-dd,nq.y):(e==2?vec2(nq.x,-1.+dd):vec2(nq.x,1.-dd)));
        vec3 sv=min(textureLod(uAtlas,clamp(rn.xy+rn.zw*nq,cn.xy,cn.zw),0.).rgb*1.045*uTv.y,vec3(1.2)); float pkn=texelFetch(uRows,ivec2(0,jn),0).z, cqn=floor(pkn*.125), onn=pkn-8.*cqn;
        { vec3 g0=gT; gT=pal(cqn*.015625); sv=tnt(sv*min(onn,1.7),onn)/max(oe,.2); gT=g0; }
        col=mix(col,sv,min(1.,uSeam.x*wr*vGr.y*(1.+uEd.y*max(onn-max(on,1.),0.)))); } }      // (MATRIX 25: a band down a side's end is seen almost edge on, where glass gives nearly all its face to reflections: it stood black. It keeps at least seven tenths of the side's own colour)
    if(uRig.x+uRig.z+uPin.x+uPin.y>0.){ vec3 d=vD1.xyz, d2=vD2.xyz, e=(d-d2)*11.765, fl=vec3(uRig.yw,1.);
      // the horizon: light from under the top of the cube across this edge is cut off
      float hz=1., hz2=1.;
      if(vS.x>-1e8){ int ee=int(vGr.z+.5); vec2 o=ee==0?vec2(1.,0.):(ee==1?vec2(-1.,0.):(ee==2?vec2(0.,1.):(ee==3?vec2(0.,-1.):vec2(((ee-4)&1)==0?.7071:-.7071,((ee-4)&2)==0?.7071:-.7071))));
        hz=clearOf(d,o,vS.x); hz2=clearOf(d2,o,vS.x); }
      // first reflection: one soft read; second, from just inside the glass: split into colours, three soft reads across the spectrum
      float l1=softAt(d); bool crn=(kind==3&&vGr.z>3.5)||kind==8; vec3 dm=vec3(d.y,d.x,d.z);      // (MATRIX 29: a corner's cut, and the cut down a side's end, give two reflections: the second from the light across the corner)
      // (MATRIX 41: the cuts' reflections as they were in MATRIX 35)
      if(crn){ l1+=softAt(dm); if(nearAt(dm)) l1+=pinAt(dm); }
      vec3 L2=(TINT[0]+TINT[1])*softAt(d2+e*(.5*(NB[0]+NB[1])-n0))+(TINT[2]+TINT[3])*softAt(d2+e*(.5*(NB[2]+NB[3])-n0))+(TINT[4]+TINT[5])*softAt(d2+e*(.5*(NB[4]+NB[5])-n0));
      // a pin within reach: two pin reads half a frame's travel of the light apart; six along the spectrum
      if(nearAt(d)) l1+=.5*(pinAt(d)+pinAt(d+fl*(uTrav*(fl*d))));
      if(nearAt(d2)) for(int b=0;b<6;b++) L2+=TINT[b]*pinAt(d2+e*(NB[b]-n0));
      // (where the cubes round it hide the studio, a cut keeps some of it: never black)
      if(crn) L2*=2.;
      vec3 Rl=(l1*max(hz,uBv.w)*mix(vec3(1.),WARM,vD2.w)+L2*(uLook.y*max(hz2,uBv.w)))*uKey*(F*(1.+vS.y));
      { vec3 gg=glints3(d,kind==3?vGr.x:-vS.z,crn?uDsp.y:1.); Rl+=gg*(F*(crn?1.4:1.)); if(uFx.x>0.) Rl+=uFx.x*F*1.4*gg*gg*gg/(1.+gg*gg); }
      col+=Rl*(flk()*wmk(vQ.xy)); }      // (MATRIX 62: the marks, in the reflections only)
    // MATRIX 42: a polished cut: a fine bright line where it meets the side, a fine dark line where it meets the front
    if(kind==3&&uSb.z>-1.){ float tc=vS.z, fw=max(uTM.w*fwidth(tc),1e-4); col=col*(1.-.45*(1.-smoothstep(0.,1.5*fw,tc)))+vec3(.62,.66,.72)*(.6+.4*flk())*(smoothstep(1.-1.5*fw,1.,tc)); }
    if(uFx.x>0.||uFx.z>0.) col=m59Cut(col,F);      // (MASTER_LIGHT59)
    col=cry(tnt(shd(col),on)*oe,on);
    // (MATRIX 41: never white: the brightest glints roll off just short of it. And a band down a side's end past the cube's back: the
    // space behind)
    { float cp=uBv.z*(1.+.15*clamp(abs(on-1.)*2.5,0.,1.)), lu=dot(col,vec3(.2126,.7152,.0722)), k0=.72*cp; if(lu>k0) col*=(k0+(cp-k0)*(1.-exp(-(lu-k0)/(cp-k0))))/lu; }
    if(kind==8&&uBox.x>0.){ float bk8=max(vQ.w-vS.z,0.)-uBox.x; if(bk8>0.) col=vec3(.006,.010,.020)*exp(-bk8*uBox.z); }
    col=clamp(col,0.,8.); }
  gSh=sh; oC=vec4(fin(col)*sh,(kind==1||kind==6)?1.:0.);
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
const COARSE=!!(window.matchMedia&&matchMedia('(pointer:coarse)').matches)&&Math.min(screen.width,screen.height)<700;
const C136=(()=>{const hh=location.hash,num=(re,d,lo,hi)=>{const m=hh.match(re);return m?Math.max(lo,Math.min(hi,+m[1])):d;};
  return {travel:num(/[#&]travel=([\d.]+)/,.25,0,2),spin:num(/[#&]spin=([\d.]+)/,5,1,120),zs:.015,zp:.01,lean:4*Math.PI/180,dim:.08,hovS:.05,hovZ:.2,part:.05,room:.12,roomV:.12,
    deep:!/[#&]nodeep\b/.test(location.hash),lead:.05,quiet:.16,rows:[.42,-.12,-.52],mir:num(/[#&]mir=([\d.]+)/,1.3,0,8),en:/[#&]edge3\b/.test(location.hash)?3:1,two:!/[#&]edge135\b/.test(location.hash),pass:.35,back:.12};})();
const G71_FNS=`// ---- MASTER_LIGHT71: real glass for the floating cubes. Light is added as light (linear), the studio is Matt's own photographs,
// the film sits inside the block with a clear border round it, and what is seen through the glass is the studio behind it.
uniform vec4 uF139[4],uX139,uY140,uZ140,uFacet185,uRay186,uSt193[2],uSs193;      // (MASTER_LIGHT139: the four brightest flashes, world place and strength; the light inside the pointed-at film)
uniform sampler2D uSt0,uSt1,uSt2; uniform vec4 uG71,uG71b,uG71c,uNbD[2],uNbC[2],uS75,uV95,uA95,uL96,uL96c;
const float N71=1.6, N71R=1.585, N71V=1.625;      // optical crystal; red and violet each bent by their own number
const mat3 P3M=mat3(.8225,.0332,.0171, .1774,.9669,.0724, 0.,0.,.9108);      // sRGB light -> Display P3 light
const vec3 ABS71=vec3(.10,.06,.04), LUM71=vec3(.2126,.7152,.0722); float gHot=1.;
vec3 lin71(vec3 c){ return pow(max(c,vec3(0.)),vec3(2.2)); }
vec3 p371(vec3 c){ return uG71b.w>.5?P3M*c:c; }
float fr71(float ci,float n){ ci=clamp(ci,0.,1.); float e=1./n, s2=e*e*(1.-ci*ci); if(s2>=1.) return 1.; float ct=sqrt(1.-s2), rs=(ci-n*ct)/(ci+n*ct), rp=(ct-n*ci)/(ct+n*ci); return .5*(rs*rs+rp*rp); }
// the studio, by world direction (lv: 0 sharp, 1 polished, 2 soft); where a box burns, hotter than white
vec3 st71s(vec3 w,float lv){
  vec2 uv=vec2(atan(w.x,w.z)*.15915494+.5,acos(clamp(w.y,-1.,1.))*.31830989);
  vec3 s=lv<1.?mix(textureLod(uSt0,uv,0.).rgb,textureLod(uSt1,uv,0.).rgb,lv):mix(textureLod(uSt1,uv,0.).rgb,textureLod(uSt2,uv,0.).rgb,clamp(lv-1.,0.,1.));
  return p371(lin71(s))*(1.+3.*gHot*smoothstep(.82,1.,dot(s,LUM71)))*uG71.x; }
// (MASTER_LIGHT72: on a hard flick the reflections stretch along the spin: three looks round the upright)
vec3 st71(vec3 w,float lv){ float a=uG71.y; if(a<=.001) return st71s(w,lv); float c=cos(a),s=sin(a);
  return (st71s(vec3(c*w.x+s*w.z,w.y,-s*w.x+c*w.z),lv)+st71s(w,lv)+st71s(vec3(c*w.x-s*w.z,w.y,s*w.x+c*w.z),lv))/3.; }
// the neighbours' films, as soft glows in the glass
vec3 nb71(vec3 w){ vec3 s=vec3(0.);
  for(int k=0;k<2;k++){ if(uNbD[k].w<=0.) continue; float g=smoothstep(.86,.97,dot(w,uNbD[k].xyz)); if(g<=0.) continue; vec4 R=uNbC[k];
    vec3 a=textureLod(uAtl,R.xy+R.zw*vec2(-.4,-.4),0.).rgb+textureLod(uAtl,R.xy+R.zw*vec2(.4,-.4),0.).rgb+textureLod(uAtl,R.xy+R.zw*vec2(-.4,.4),0.).rgb+textureLod(uAtl,R.xy+R.zw*vec2(.4,.4),0.).rgb;
    s+=p371(lin71(a*.25))*(g*uNbD[k].w); }
  return s; }
// the film, filtered properly when a face is small or turned away (four samples on a turned grid; no shimmer)
vec3 film71(int f,vec2 q,vec2 dq){ float tp=max(dq.x,dq.y)*uWa.z*float(textureSize(uAtl,0).x);
  if(tp<1.2) return wkFilm(f,q);
  vec2 o1=vec2(.25*dq.x,.08*dq.y), o2=vec2(-.08*dq.x,.25*dq.y);
  vec3 s=wkFilm(f,q+o1)+wkFilm(f,q-o1)+wkFilm(f,q+o2)+wkFilm(f,q-o2);
  if(tp>3.&&uG71c.w<1.5){ vec2 o3=vec2(.45*dq.x,.3*dq.y), o4=vec2(-.3*dq.x,.45*dq.y); s+=wkFilm(f,q+o3)+wkFilm(f,q-o3)+wkFilm(f,q+o4)+wkFilm(f,q-o4); return s*.125; }
  return s*.25; }
// polishing swirls and the odd speck of dust: each cube its own
float pol71(vec2 p,float sd){ float a=0.;
  for(int i=0;i<3;i++){ vec2 o=vec2(h21(vec2(sd,float(i)+.5)),h21(vec2(float(i)+.5,sd)))*2.4-1.2; float r=length(p-o);
    a+=pow(abs(sin(r*85.+float(i)*2.1+vn2(p*2.7+float(i)+sd)*7.)),36.)*(.4+.6*vn2(p*4.+sd)); }
  vec2 gp=p*48.+sd*13.; float ds=step(.9972,h21(floor(gp)))*(1.-smoothstep(.08,.34,length(fract(gp)-.5)));
  return a*.3+ds*2.2; }
// bright light rolls into a creamy white, as on film
vec3 cream71(vec3 x){ vec3 y=1.-exp(-x*1.15); float m=max(y.r,max(y.g,y.b)); return mix(y,vec3(1.,.97,.92)*m,.5*smoothstep(.55,1.,m)); }
// ---- MASTER_LIGHT140: the hovered crystal's own glow, steady and subtle: a soft even light through the glass (no hot point), the film lit a
// little from behind, the inner mirror lines just catching it; a touch green, like thick glass. The strobes never light the faces: the TVs never flash
const vec3 GL140=vec3(.13,.22,.06); const float GR140=.055;
vec3 face140(int f,vec3 rd,vec3 n,vec3 rr,vec2 qm,float fm,vec3 film){
  float G=uX139.w;
  vec2 q=abs(qm);
  float path=smoothstep(.35,1.,max(q.x,q.y)), grazing=1.-abs(dot(rd,n));
  vec3 ice=mix(vec3(.89,1.,.986),vec3(.31,.92,.89),clamp(.77*path+grazing,0.,1.));
  vec2 core=qm-vec2(.18,-.13);
  float pool=exp(-1.55*dot(core,core))+.44*exp(-3.8*dot(qm+.43,qm+.43));
  vec2 edge=exp(-abs(q-.962)*16.);
  return G*ice*(.024+.058*max(edge.x,edge.y))*(1.-fm); }
// 196. Four bevels, cut on the mitre. A coherent reflection across each plane.
vec2 ring193(vec2 q,vec2 dq,float fh,float ft,float sx){
  float s=sx>.5?q.x:q.y, d=sx>.5?dq.x:dq.y;
  float width=max(ft-fh,1e-3), z=clamp((abs(s)-fh)/width,0.,1.);
  float soft=min(.48,d/width);
  float key=(sx>.5?1.:3.)+step(0.,s);
  vec2 p=fract(uSs193.xy*vec2(7.59,6.17)+key*.618034+uRay186.z*.83);
  float polish=.43+.57*(1.-smoothstep(.02,.13+soft,abs(z-.22)));
  return (.18+.82*smoothstep(.11,.89,p))*polish;
}
// Shoulder on the flash contribution alone. Limit .218 linear is .50 on the display.
vec3 flash201(vec3 rgb){
  float x=max(rgb.r,max(rgb.g,rgb.b));
  float y=max(0.,x-.026);
  return rgb*((min(.026,x)+.192*y/(.192+y))/max(x,.000001));
}
vec3 rim201(vec3 n,float edge){
  if(uBeam200.w<=0.)return vec3(0.);
  vec3 light=beam200(vPw);
  if(light.g<=0.)return vec3(0.);
  vec3 w=normalize(uR*n),L=normalize(vec3(-.46,1.,.74));
  vec3 V=normalize(uEyeW.xyz-vPw);
  float incidence=max(0.,dot(w,L)),glint=max(0.,dot(w,normalize(L+V)));
  vec3 rel=(vPw-uBeam200.xyz)/max(.00001,uBeam200.w);
  float rake=dot(rel,vec3(.91,.419,0.))+.15*rel.z;
  float ribbon=exp2(-4.8*rake*rake)+.42*exp2(-27.*(rake-.48)*(rake-.48));
  float groove=.24+.16*glint+.09*incidence+.76*ribbon;
  return light*(.076+.19*incidence+.22*pow(glint,12.))*groove*edge;
}
vec4 glass71Face(){
  int f=int(vF.y+.5); vec3 n=FNf(f),u=FUf(f),v=FVf(f);
  if(uS75.z>.5){ vec3 a=p371(lin71(wkFilm(f,vec2(0.))*uWk.y))*.05; return vec4(a,1.); }      // (MASTER_LIGHT76: the back half in the shadows)
  vec3 rd=normalize(vPl-uEyeR.xyz); float c=clamp(-dot(rd,n),0.,1.), F=fr71(c,N71);
  vec3 rw=normalize(uR*reflect(rd,n)); float fp=length(fwidth(rw)), lv=clamp((1.+fp*8.)*uV95.w,1.,2.3); gHot=1.-smoothstep(.3,.8,fp);
  // Pan the reflected softbox over the glass, independent of the film plane.
  vec3 room204=rw;
  if(uBeam200.w>0.)room204=normalize(rw+vec3(.153*uShift204.x,.128*uShift204.y,0.));
  vec3 R=st71(room204,lv); if(uS75.x<.5){ R+=nb71(rw); R*=1.+pol71(vF.zw,uG71b.z)*smoothstep(.05,.6,dot(R,LUM71)); }      // marks only where a light crosses
  // into the block: the film on its sheet, mirrored in the inner sides past them
  vec3 rr=refract(rd,n,1./N71); float dn=max(-dot(rr,n),.05), g=uG71b.x;
  vec3 h=vPl+rr*(g/dn); vec2 q=vec2(dot(h,u),dot(h,v)), kq=floor((abs(q)+1.)*.5), qm=1.-abs(mod(q+1.,4.)-2.);
  float wM=pow(.86,kq.x+kq.y), fh=uCp.w*uG71b.y; vec2 dqm=max(fwidth(qm),vec2(1e-5));
  if(uWk.z>.5&&f==0){
    qm=(qm/uCp.w-uVr.xy)/max(uVr.zw,vec2(.001))*uCp.w;
    dqm/=max(uVr.zw,vec2(.001));fh=uCp.w;
  }
  vec2 inF=1.-smoothstep(fh-dqm,fh+dqm,abs(qm)); float fm=inF.x*inF.y;
  vec3 film=vec3(0.);
  if(fm>0.&&uL96.x<.999){ vec2 qf=qm/fh; vec3 fs=(uS75.x>.5&&uS75.w<.5)?wkFilm(f,qf):film71(f,qf,dqm/fh); vec3 raw178=min(shoulder(fs*uWk.y),vec3(1.)); fs=grl(raw178,mix(Lof(qf),vec3(1.),uG71c.z*max(clamp(kq.x+kq.y,0.,1.),smoothstep(.02,.05,max(dqm.x,dqm.y)/fh)))); fs=clamp(raw178+2.*(fs-raw178),0.,1.); film=p371(lin71(fs))*wM; }
  if(uL96.x>0.){ vec2 lq=(qm/fh-uL96.yz); film=mix(film,lin71(uL96c.rgb)*exp(-dot(lq,lq)*1.6)*uL96c.w*wM,uL96.x); }
  // the clear border: through the block and out into the studio behind (light through the glass), and the film's own light in it
  vec3 tc=vec3(0.);
  if(fm<1.){ vec3 pe,di,ro,ne; float L; if(uS75.x<.5&&thru(vPl,rr,N71,pe,di,ro,ne,L)) tc=st71(normalize(uR*ro),1.95)*(1.-fr71(abs(dot(ro,ne)),N71))*exp(-L*ABS71);
    float dd=max(max(abs(qm.x),abs(qm.y))-fh,0.); vec3 fa=(uS75.x>.5||uG71c.w>2.5)?wkFilm(f,vec2(0.)):(wkFilm(f,vec2(-.5,-.5))+wkFilm(f,vec2(.5,-.5))+wkFilm(f,vec2(-.5,.5))+wkFilm(f,vec2(.5,.5))+wkFilm(f,vec2(0.)))*.2;
    tc+=(p371(lin71(fa*uWk.y))*(1.-uL96.x)+lin71(uL96c.rgb)*uL96c.w*.35*uL96.x)*(uG71c.y*exp(-dd*14.)*wM); }      // (the film's light in the glass: its overall colour, not its edge pixels smeared)
  tc=tc/(1.+.87*tc); vec3 T=mix(tc,film,fm)*(1.-F)*exp(-(g/dn)*ABS71*uV95.x*vec3(1.+uV95.y,1.,1.-uV95.y))*uV95.z;
  vec3 glass175=T*exp(-(g/dn)*GR140*vec3(1.,0.,.85))+cream71(R*F)*(1.-.56*fm)+(uX139.w>0.?face140(f,rd,n,rr,qm,fm,film):vec3(0.));
  float oblique186=smoothstep(.04,.76,1.-c);
  glass175+=R*(.014*oblique186/(1.+dot(R,LUM71)));
  vec3 base201=glass175;
  float peak186=uFacet185.x;
  if(peak186>.001){
    // Project the lamp into this plane. The back surface returns a fainter, displaced image.
    vec3 ray=normalize(transpose(uR)*vec3(uRay186.xy,.32+.73*uRay186.z));
    float salt=fract(float(f)*.618+uRay186.z*4.37);
    vec2 axis=vec2(dot(ray,u),dot(ray,v))+vec2(.23,-.19)*(salt-.5);
    axis*=inversesqrt(.001+dot(axis,axis));
    vec2 pos=vec2(dot(vPl,u),dot(vPl,v));
    float along=dot(pos,axis),across=dot(pos,vec2(-axis.y,axis.x));
    float align187=.5+.5*dot(reflect(rd,n),ray);
    float sweep=along+(.5-uRay186.w)*1.86+.78*(salt-.5)+.19*align187;
    float taper=1.-smoothstep(.095,.52+.41*salt,abs(across+1.53*(salt-.5)-.33*sweep));
    float width=.034+.085*salt;
    float key=1.-smoothstep(.006,width,abs(sweep));
    float returnLight=1.-smoothstep(.004,.057,abs(sweep-.12-.14*across-.16*(1.-c)));
    float faceBeat=fract(uFacet185.y*(1.39+salt*.95)+salt*6.18);
    peak186*=.16+.76*(1.-smoothstep(.015,.32,abs(faceBeat-.5)))+.08*uFacet185.z;
    float weight=(.028+.68*oblique186+.32*(1.-fm))*mix(.16,1.,smoothstep(.19,.84,align187*.61+salt*.39));
    vec3 tone=mix(vec3(1.,.916,.81),vec3(.63,.86,1.),uFacet185.w);
    glass175+=peak186*weight*taper*(tone*(.18*key+.038/(1.+58.*sweep*sweep))+.052*returnLight*tone.bgr);
  }
  if(fm<1.&&uSt193[0].w+uSt193[1].w>.002){      // (193: the arena strobes in the frame's facets)
    vec2 aq193=abs(qm); float wm193=dqm.x+dqm.y, mit193=smoothstep(-wm193,wm193,aq193.x-aq193.y);
    vec2 lit193=mix(ring193(qm,dqm,fh,uCp.w,0.),ring193(qm,dqm,fh,uCp.w,1.),mit193);
    vec3 out193=uR*mix(v*sign(qm.y),u*sign(qm.x),mit193);
    for(int k=0;k<2;k++){ vec4 s193=uSt193[k]; if(s193.w<=.001) continue; float f193=.5+.5*dot(out193,s193.xyz);
      glass175+=mix(vec3(1.,.975,.94),vec3(.66,.87,1.),k==0?uSs193.z:uSs193.w)*(s193.w*(1.-fm)*(.10+.90*f193*f193)*(.035+.6*(k==0?lit193.x:lit193.y))); }
  }
  // Preserve the film aperture. Only clear glass receives the spot and strobes.
  if(fm<1.&&uPulse202.w>0.)base201+=internal202(n,rd,0.)*(1.-fm);
  glass175=base201+(1.-fm)*(flash201(max(vec3(0.),glass175-base201))+rim201(n,1.));
  if(uWk.z>.5&&f==0&&fm>0.)glass175=mix(glass175,p371(lin71(wkFilm(f,qm/fh))),fm*uWk.w);
  return vec4(glass175,1.); }
// ---- MASTER_LIGHT136: the light through a cut edge. One path of light for all three colours: at each inner wall it splits into the part that
// leaves and the part the glass gives back, and both are followed, so nothing switches on or off from one pixel to the next. The colours fan
// out only where the light leaves the glass. ix: the glass's index for red, green and violet
#define EN136 1
const float FAN71=1.7;
const vec3 AMB71=vec3(.03);
vec3 thru71(vec3 p,vec3 d,vec3 ix,float lv,float px){ vec3 T=vec3(0.), W=vec3(1.), A=AMB71*uG71.x; float L=0., S=0., wc=max(1.-uCp.w,1e-4); bool one=ix.x==ix.z;
  for(int i=0;i<5;i++){
    vec3 sg=mix(vec3(-1.),vec3(1.),step(vec3(0.),d)), tt=(sg-p)*sg/max(abs(d),vec3(1e-5)); float m0=min(tt.x,min(tt.y,tt.z)), te=max(m0,0.);
    vec3 fn=m0==tt.x?vec3(sg.x,0.,0.):(m0==tt.y?vec3(0.,sg.y,0.):vec3(0.,0.,sg.z));
    vec3 pe=p+d*te; L+=te; px+=S*te;
    vec3 q=clamp((abs(pe)-uCp.w)/wc,0.,1.)*(1.-abs(fn)); if(gCut>.5) S+=6.*smoothstep(0.,.12,max(q.x,max(q.y,q.z)))*px/wc;      // how far the light leaving here swings from one pixel to the next: a rounded edge spreads it
    float lq=mix(lv,2.3,smoothstep(.02,.10,S)), af=smoothstep(.08,.30,S);      // swinging faster than the studio's softest picture can follow: it settles to the studio's even light (no bars, no specks)
    vec3 ne=cutNs(pe,fn), r1=refract(d,-ne,ix.y), Fk, w;
    if(one){ Fk=vec3(fr71(abs(dot(r1,ne)),ix.y)); w=W*(1.-Fk); if(w.g>.02) T+=exp(-L*ABS71)*w*mix(st71s(normalize(uR*(r1+1e-5*d)),lq),A,af); }
    else{ vec3 r0=refract(d,-ne,ix.x), r2=refract(d,-ne,ix.z);
      Fk=vec3(fr71(abs(dot(r0,ne)),ix.x),fr71(abs(dot(r1,ne)),ix.y),fr71(abs(dot(r2,ne)),ix.z)); w=W*(1.-Fk);
      lq=max(lq,min(2.3,lv+14.*length(r0-r2)));      // the studio is taken as soft as the three colours stand apart: one unbroken run of colour, never three steps
      if(max(w.r,max(w.g,w.b))>.02){ vec3 e=A;
        if(af<1.){ if(lq>2.2) e=st71s(normalize(uR*(r0+r1+r2+1e-5*d)),lq); else e=vec3(st71s(normalize(uR*(r0+1e-5*d)),lq).r,st71s(normalize(uR*(r1+1e-5*d)),lq).g,st71s(normalize(uR*(r2+1e-5*d)),lq).b); e=mix(e,A,af); }
        T+=exp(-L*ABS71)*w*e; } }
    W*=Fk; if(max(W.r,max(W.g,W.b))<.06) break;
    d=reflect(d,-ne); float o=dot(d,fn); if(o>0.) d-=2.*o*fn; p=pe-fn*2e-3; }
  return T+exp(-L*ABS71)*W*A; }      // what is still inside after five walls leaves as the studio's even light
// ---- MASTER_LIGHT136 (56): the films on either side, mirrored in the name's glass. A real reflection: where the line the face gives back
// meets the neighbouring block, that block's own film is read (its faces all carry it on the wall). Faint, as glass is; first to give way.
uniform vec4 uN136a[2],uN136b[2],uN136c[2]; uniform mat3 uN136R[2];
vec3 mir136(vec3 pw,vec3 r){ vec3 s=vec3(0.); float fh=max(.92*uCp.w,.5), fa=length(fwidth(pw)), fb=length(fwidth(r));
  for(int k=0;k<2;k++){ float h=uN136a[k].w; if(h<=0.) continue;
    vec3 p=((pw-uN136a[k].xyz)*uN136R[k])/h, d=r*uN136R[k], sg=mix(vec3(-1.),vec3(1.),step(vec3(0.),d)), iv=sg/max(abs(d),vec3(1e-5)), t0=(-sg-p)*iv, t1=(sg-p)*iv;
    float tn=max(t0.x,max(t0.y,t0.z)), tf=min(t1.x,min(t1.y,t1.z)); if(tn<=0.||tn>=tf) continue;
    vec3 X=p+d*tn; int f=tn==t0.x?(sg.x>0.?3:2):(tn==t0.y?(sg.y>0.?5:4):(sg.z>0.?1:0));
    vec2 q=vec2(dot(X,FUf(f)),dot(X,FVf(f)))/fh; float dq=clamp((fa/h+fb*tn)/fh,.006,.08);
    vec2 e=1.-smoothstep(vec2(1.-dq),vec2(1.+dq),abs(q)); float m=e.x*e.y; if(m<=0.) continue;
    vec4 R=uN136c[k]; vec2 o1=vec2(.35,.15)*dq, o2=vec2(-.15,.35)*dq;
    vec3 a=textureLod(uAtl,R.xy+R.zw*clamp(q+o1,-1.,1.),0.).rgb+textureLod(uAtl,R.xy+R.zw*clamp(q-o1,-1.,1.),0.).rgb+textureLod(uAtl,R.xy+R.zw*clamp(q+o2,-1.,1.),0.).rgb+textureLod(uAtl,R.xy+R.zw*clamp(q-o2,-1.,1.),0.).rgb;
    s+=a*(.25*m*uN136b[k].x); }
  return s; }
// ---- MASTER_LIGHT140: on a cut edge: a strobe behind this cube comes through the glass and leaves by the cut lined up with it as a tiny
// faint glint, a little green (one strobe a cube, worked out once a frame; no colour split); and the hovered crystal's own steady light
vec3 cut140(vec3 nl,vec3 rd,vec3 rw){ vec3 o=vec3(0.); float Fl=uY140.w;
  if(Fl>.005){ vec3 di=-(transpose(uR)*normalize(uY140.xyz)); float ok=step(0.,dot(di,nl)); vec3 eG=refract(di,-nl,N71);
    o+=uZ140.rgb*(Fl*.25*ok*pow(max(dot(eG,-rd),0.),60.)); }
  if(uZ140.w>.002){ vec3 tl=normalize(transpose(uR)*normalize(uY140.xyz)); float fl=dot(nl,tl); o+=mix(uZ140.rgb*vec3(.55,1.,.95),uZ140.rgb,smoothstep(-.2,.8,fl))*(uZ140.w*.05*pow(clamp(fl*.5+.5,0.,1.),3.)); }      // (MASTER_LIGHT143)
  if(false&&uX139.w>0.){ vec3 Pl=transpose(uR)*uX139.xyz*.45, di=normalize(vPl-Pl); float ok=step(0.,dot(di,nl)); vec3 eG=refract(di,-nl,N71);
    o+=uX139.w*(vec3(.54,1.,.94)*(.7*ok*pow(max(dot(eG,-rd),0.),24.))+.10*exp(-length(vPl-Pl)*1.2)*vec3(.72,1.,.98)); }
  return o; }
// The moving light crosses a different length of each polished edge.
vec3 facet185(vec3 n,vec3 view185){
  if(uFacet185.x<.001)return vec3(0.);
  float id=floor(vF.z+.5),seed=vF.y,shot=uRay186.z;
  vec3 ray=normalize(transpose(uR)*vec3(uRay186.xy,.32+.73*shot));
  float grain=fract(id*.7548777+seed*3.87+shot*(2.1+fract(id*.38197)*3.));
  // Each cut has an independent pair of overlapping reflection paths.
  float speed=fract(id*.56984+shot*3.16+seed*.75);
  float phase=uFacet185.y*(1.55+1.93*speed)+grain*6.3+dot(n,ray)*.19;
  float p=fract(phase),q=fract(phase*.637+speed*4.3);
  float key188=1.-smoothstep(.014,.21+.12*grain,abs(p-.5));
  float echo188=1.-smoothstep(.008,.23,abs(q-.5));
  vec3 phases=uFacet185.x*vec3(.035+.79*key188+.17*uFacet185.z*grain,.8*echo188,.38*key188);
  vec3 reflected=reflect(view185,n);
  float facing=clamp(.5+.5*dot(reflected,ray),0.,1.);
  float graze=1.-clamp(abs(dot(n,view185)),0.,1.);
  float catch187=smoothstep(.33,.93,.53*facing+.47*grain+.08*graze);
  // Long axis of a bevel, with a second skew reflection off the inner cut.
  vec3 an=abs(n);
  vec3 edge=an.x<an.y&&an.x<an.z?vec3(1.,0.,0.):(an.y<an.z?vec3(0.,1.,0.):vec3(0.,0.,1.));
  float along=dot(vPl,edge),tilt=dot(ray,edge);
  float sweep=along+(uRay186.w-.46)*(tilt<0.?-1.23:1.23)+1.48*(fract(grain*6.47)-.5)+.19*tilt;
  float core=1.-smoothstep(.015,.102+.22*grain,abs(sweep));
  float wing=1./(1.+14.*sweep*sweep);
  float echo=1.-smoothstep(.009,.11+.08*seed,abs(sweep+.33*tilt+.16*dot(vPl,ray)));
  float hard=phases.x*(.034+catch187*(.14+.55*core+.45*wing))*(.71+.49*graze);
  float soft=phases.y*(.016+.29*echo*(.38+.62*facing))+phases.z*.13*core*grain;
  vec3 tint=mix(vec3(1.,.946,.862),vec3(.665,.878,1.),clamp(.75*uFacet185.w+.36*grain,0.,1.));
  vec3 st193=vec3(0.);      // (193: the arena strobes on the cut edges: a cut whose mirror line meets the strobe flashes; each pop its own set of cuts)
  for(int k=0;k<2;k++){ vec4 s193=uSt193[k]; if(s193.w<=.001) continue;
    float al193=max(dot(reflected,normalize(transpose(uR)*s193.xyz)),0.), p2=al193*al193, p4=p2*p2;
    float gt193=step(.4,fract(grain*7.31+id*.137+(k==0?uSs193.x:uSs193.y)*5.7));
    st193+=mix(vec3(1.,.975,.94),vec3(.66,.87,1.),k==0?uSs193.z:uSs193.w)*(s193.w*(.03+.82*p4*p4*p2)*(.3+.7*gt193)*(.6+.4*grain)); }
  return min(vec3(.345),tint*hard+tint.bgr*soft)+min(st193,vec3(.8));
}
vec4 glass71Cut(){
  vec3 nl=normalize(transpose(uR)*normalize(vNw)), rd=normalize(vPl-uEyeR.xyz); float c=clamp(-dot(rd,nl),0.,1.), F=fr71(c,N71);
  vec3 pass185=flash201(facet185(nl,rd))+rim201(nl,1.28)+internal202(nl,rd,1.);
  if(uS75.z>.5){ return vec4(.56*pass185+vec3(.012,.012,.014)+st71s(normalize(uR*reflect(rd,nl)),2.)*F*.25,1.); }      // (MASTER_LIGHT76: a dim edge in the shadows)
  vec3 rw=normalize(uR*reflect(rd,nl)); float fp=length(fwidth(rw)), lv=clamp((fp*12.+.87)*uV95.w,.3,2.3); gHot=(.45-.45*smoothstep(.09,.4,fp));      // (MASTER_LIGHT72: a cut thinner than a pixel or two gets the softer studio, never a hot point)
  vec3 R=st71(rw,lv)+nb71(rw), T=vec3(0.);
  if(uG71c.z>0.){
  // (MASTER_LIGHT136) through the cut, out the far side into the studio behind: worked out at three points inside the pixel and averaged
  { vec3 ix=mix(vec3(N71R,N71,N71V),vec3(N71),smoothstep(.15,.5,fp)); ix=vec3(N71)+(ix-vec3(N71))*FAN71;      // (MASTER_LIGHT72: on a cut thinner than a pixel or two the colours close up: no coloured specks)
    vec3 dx=dFdx(vPl), dy=dFdy(vPl); float px=max(length(dx),length(dy));
#if EN136==1
    // (MASTER_LIGHT141: the two cases share one written path, so the shader is ready sooner; each case's own numbers go in)
    { bool s75=uS75.x>.5; vec3 ps=s75?vPl:clamp(vPl+dx*0.+dy*0.,-1.,1.), rs=s75?rd:normalize(ps-uEyeR.xyz);
      vec3 t141=thru71(ps,refract(rs,inN136(ps,rs,nl),1./N71),s75?(uS75.w>1.5?ix:vec3(N71)):ix,lv,px); if(s75) T=t141; else{ T+=t141; T/=float(EN136); } }
#else
    if(uS75.x>.5||uG71c.w>1.5) T=thru71(vPl,refract(rd,inN136(vPl,rd,nl),1./N71),(uS75.x<.5||uS75.w>1.5)?ix:vec3(N71),lv,px);      // (137: the side cubes' colours on the phone)
    else{
      for(int s=0;s<EN136;s++){ vec2 o=EN136==1?vec2(0.):(s==0?vec2(-.31,-.19):(s==1?vec2(.33,-.11):vec2(-.03,.35))); vec3 ps=clamp(vPl+dx*o.x+dy*o.y,-1.,1.);      // (one point a pixel costs what 135's three colours cost; #edge3 works it out at three)
        vec3 rs=normalize(ps-uEyeR.xyz); T+=thru71(ps,refract(rs,inN136(ps,rs,nl),1./N71),ix,lv,px); }
      T/=float(EN136); }
#endif
  }
  }else{
  // through the cut: red, green and violet each bent their own way; out the far side into the studio behind (the rainbow fringe)
  bool s75=uS75.x>.5;      // (MASTER_LIGHT141: the side cubes' one path is the loop's first turn, with its own number)
  for(int ch=0;ch<3;ch++){ if(s75&&ch>0) break; float nn=s75?N71:mix(ch==0?N71R:(ch==1?N71:N71V),N71,smoothstep(.15,.5,fp));      // (MASTER_LIGHT72: on a cut thinner than a pixel or two the colours close up: no coloured specks)
    vec3 pe,di,ro,ne; float L;
    if(thru(vPl,refract(rd,nl,1./nn),nn,pe,di,ro,ne,L)){ vec3 sc=st71(normalize(uR*ro),lv)*(1.-fr71(abs(dot(ro,ne)),nn))*exp(-L*ABS71); if(s75) T=sc; else T[ch]=sc[ch]; } }
  }
  // the film inside, squeezed and bent by the cut (a crystal edge as a lens)
  { vec3 r=refract(rd,nl,1./N71); int fx=wkFace(r); vec3 n=FNf(fx),u=FUf(fx),v=FVf(fx); float dn=max(dot(r,n),1e-3), fh=uCp.w*uG71b.y;
    float t=((1.-uG71b.x)-dot(vPl,n))/dn; vec3 hq=vPl+r*t; vec2 qq=vec2(dot(hq,u),dot(hq,v))/fh, dq=clamp(fwidth(qq),vec2(.002),vec2(.16));
    vec3 fl=film71(fx,qq,min(dq,vec2(.25)));      // (filtered over what the narrow cut squeezes into one pixel)
    vec2 eo=1.-smoothstep(vec2(1.)-dq,vec2(1.)+dq,abs(qq)); float dt207=clamp(.55*fwidth(t),.0001,.055);
    float ok=step(.05,dot(r,n))*smoothstep(-dt207,dt207,min(t,3.-t))*eo.x*eo.y;
    T=mix(T,p371(lin71(fl*uWk.y))*exp(-clamp(t,0.,3.)*ABS71),.6*ok*(1.-uL96.x)); }
  float ao95=max(nl.x,0.)*uA95.x+max(-nl.x,0.)*uA95.y+max(nl.y,0.)*uA95.z+max(-nl.y,0.)*uA95.w;
  float wr95=1.-.045*smoothstep(.55,1.,fract(sin(dot(floor(vPl.xy*37.+uV95.x*91.),vec2(12.9898,78.233)))*43758.5453));
  wr95=mix(wr95,.97,uG71c.z*smoothstep(.12,.4,max(fwidth(vPl.x),fwidth(vPl.y))*37.));
  vec3 X139=vec3(0.); if(uX139.w>0.||uY140.w>.005||uZ140.w>.002) X139=cut140(nl,rd,rw);      // (MASTER_LIGHT140)
  T=T/(1.+.62*T); return vec4((T*exp(-1.2*GR140*vec3(1.,0.,.85))*(1.-F)+cream71(R*F*(1.+uG71.z))*wr95)*(1.-ao95)+X139+pass185,1.); }      // (MASTER_LIGHT140: a cut looks through more glass, so it reads greener)
`;
const FS_SPIN71=(()=>{let f=FS_SPIN.replace('void main(){',G71_FNS+'\nvoid main(){').replace('#define EN136 1','#define EN136 '+(COARSE?C136.en:3)).replace('/*NB136*/','if(kind==0&&uWk.x<.5&&uL136b.z>0.) Rf+=mir136(vPw,r)*uL136b.z;      // (MASTER_LIGHT136, 56: the films on either side, in the face)').replace('float A=holeA(); if(A<=0.){ oC=vec4(0.); return; }','float A=holeA(); if(A<=0.){ oC=vec4(0.); return; }\n  if(uWk.x>.5&&uG71.w>.5){ vec4 g71=int(vF.x+.5)==0?glass71Face():glass71Cut(); vec3 o71=pow(max(g71.rgb,vec3(0.)),vec3(.4545)); float op71=uG71c.x; oC=vec4(min(o71,vec3(1.))*(1.-uS75.y)*A*op71,A*op71); return; }');if(/[#&]glassfail\b/.test(location.hash))f=f.replace('void main(){','void main(){ this is not glsl;');return f;})();
function mkShader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s;}
const ready={GLS,STEEL,GLASS_GLSL,VS_WALL,FS_WALL,VS_SPIN,FS_SPIN,COARSE,C136,G71_FNS,FS_SPIN71};
if(gl){
 gl.getExtension('KHR_parallel_shader_compile');
 ready.at=performance.now();
 // Submit all four exact 207 stages before linking or asking the driver for status.
 const submit=(vs,fs,name)=>{
   const p=gl.createProgram(),a=mkShader(gl.VERTEX_SHADER,vs),b=mkShader(gl.FRAGMENT_SHADER,fs);
   gl.attachShader(p,a);gl.attachShader(p,b);p._n=name;p._s=[a,b];p.u={};return p;
 };
 ready.title=submit(VS_SPIN,FS_SPIN71,'title cube');
 ready.wall=submit(VS_WALL,FS_WALL,'wall');
 gl.flush();
 gl.linkProgram(ready.title);
 gl.linkProgram(ready.wall);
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
