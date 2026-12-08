// Test rig only (not part of any build): lets one running page draw the same frozen frame with the old shader and with a rewritten
// one, and read both frames back. Put in the page's head before its own script; window.__altFS(fs) returns the rewritten source or null.
(()=>{
  const G=WebGL2RenderingContext.prototype;
  const T=window.__tw={on:false,freeze:false,t:0,off:0,twins:new Map(),pend:[],cur:null,gl:null,shots:[],want:0,log:[],draws:0};
  const src=new WeakMap(),att=new WeakMap();
  const oSS=G.shaderSource,oAS=G.attachShader,oLP=G.linkProgram,oUP=G.useProgram;
  G.shaderSource=function(s,t){src.set(s,t);return oSS.call(this,s,t);};
  G.attachShader=function(p,s){if(!att.has(p))att.set(p,[]);att.get(p).push(s);return oAS.call(this,p,s);};
  G.linkProgram=function(p){const r=oLP.call(this,p);if(p.__tw)return r;let vs,fs;for(const s of att.get(p)||[]){if(this.getShaderParameter(s,this.SHADER_TYPE)===this.VERTEX_SHADER)vs=src.get(s);else fs=src.get(s);}
    let f2=null;try{f2=window.__altFS?window.__altFS(fs,vs):null;}catch(e){T.log.push('alt '+e);}
    if(f2&&f2!==fs)T.pend.push({p,vs,fs:f2});return r;};
  G.useProgram=function(p){T.cur=p;T.gl=this;return oUP.call(this,p);};
  // build the twins (call once the page is up): same attribute places as the original
  T.build=async()=>{const gl=T.gl,ext=gl.getExtension('KHR_parallel_shader_compile');const out=[];
    for(const it of T.pend){const mk=(t,s)=>{const sh=gl.createShader(t);oSS.call(gl,sh,s);gl.compileShader(sh);return sh;};
      const q=gl.createProgram();q.__tw=1;const a=mk(gl.VERTEX_SHADER,it.vs),b=mk(gl.FRAGMENT_SHADER,it.fs);oAS.call(gl,q,a);oAS.call(gl,q,b);
      const na=gl.getProgramParameter(it.p,gl.ACTIVE_ATTRIBUTES);for(let i=0;i<na;i++){const ai=gl.getActiveAttrib(it.p,i);const loc=gl.getAttribLocation(it.p,ai.name);if(loc>=0)gl.bindAttribLocation(q,loc,ai.name);}
      const t0=performance.now();oLP.call(gl,q);gl.flush();
      while(ext&&!gl.getProgramParameter(q,ext.COMPLETION_STATUS_KHR))await new Promise(r=>setTimeout(r,20));
      const ok=gl.getProgramParameter(q,gl.LINK_STATUS);
      if(!ok){out.push('FAIL '+(gl.getProgramInfoLog(q)+'|'+gl.getShaderInfoLog(b)).slice(0,300));continue;}
      // the list of uniforms to carry over at each draw
      const U=[];const nu=gl.getProgramParameter(it.p,gl.ACTIVE_UNIFORMS);
      for(let i=0;i<nu;i++){const ui=gl.getActiveUniform(it.p,i);const base=ui.name.replace(/\[0\]$/,'');const arr=ui.size>1||/\[0\]$/.test(ui.name);
        for(let k=0;k<ui.size;k++){const nm=arr?base+'['+k+']':base;const l1=gl.getUniformLocation(it.p,nm),l2=gl.getUniformLocation(q,nm);if(l1&&l2)U.push({l1,l2,ty:ui.type,nm});}}
      T.twins.set(it.p,{q,U});out.push('ok '+Math.round(performance.now()-t0)+' ms, '+U.length+' uniforms');}
    T.pend=[];return out;};
  const setU=(gl,ty,l,v)=>{switch(ty){
    case gl.FLOAT:gl.uniform1f(l,v);break;case gl.FLOAT_VEC2:gl.uniform2fv(l,v);break;case gl.FLOAT_VEC3:gl.uniform3fv(l,v);break;case gl.FLOAT_VEC4:gl.uniform4fv(l,v);break;
    case gl.INT:case gl.BOOL:gl.uniform1i(l,v);break;case gl.INT_VEC2:case gl.BOOL_VEC2:gl.uniform2iv(l,v);break;case gl.INT_VEC3:case gl.BOOL_VEC3:gl.uniform3iv(l,v);break;case gl.INT_VEC4:case gl.BOOL_VEC4:gl.uniform4iv(l,v);break;
    case gl.FLOAT_MAT2:gl.uniformMatrix2fv(l,false,v);break;case gl.FLOAT_MAT3:gl.uniformMatrix3fv(l,false,v);break;case gl.FLOAT_MAT4:gl.uniformMatrix4fv(l,false,v);break;
    default:gl.uniform1i(l,v);}};      // samplers
  for(const fn of ['drawArrays','drawElements','drawArraysInstanced','drawElementsInstanced','drawRangeElements']){const o=G[fn];
    G[fn]=function(...a){const tw=T.on&&T.cur&&T.twins.get(T.cur);if(!tw)return o.apply(this,a);
      const p=T.cur,vals=tw.U.map(u=>this.getUniform(p,u.l1));oUP.call(this,tw.q);tw.U.forEach((u,i)=>setU(this,u.ty,u.l2,vals[i]));
      const r=o.apply(this,a);oUP.call(this,p);T.draws++;return r;};}
  // the clock: frozen on demand (the page then draws the same frame again and again)
  const pn=performance.now.bind(performance),dn=Date.now.bind(Date);let fzReal=0;
  performance.now=()=>T.freeze?T.t:pn()-T.off;
  const d0=dn()-pn();Date.now=()=>Math.round(d0+performance.now());
  T.hold=(on)=>{if(on&&!T.freeze){T.t=pn()-T.off;fzReal=pn();T.freeze=true;}else if(!on&&T.freeze){T.off+=pn()-fzReal;T.freeze=false;}};
  let seed=1;const mr=Math.random;Math.random=()=>{if(!T.freeze)return mr();seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  const oR=window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame=(cb)=>oR((ts)=>{if(T.freeze)seed=12345;const r=cb(T.freeze?T.t:ts-T.off);
    if(T.want>0&&T.gl){const gl=T.gl;const fb=gl.getParameter(gl.READ_FRAMEBUFFER_BINDING),db=gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING),pb=gl.getParameter(gl.PIXEL_PACK_BUFFER_BINDING);
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);if(pb)gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;const px=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,px);
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER,fb);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,db);if(pb)gl.bindBuffer(gl.PIXEL_PACK_BUFFER,pb);
      T.shots.push({px,w,h,on:T.on,draws:T.draws});T.draws=0;T.want--;}
    return r;});
  // compare two shots: how many bytes differ, the largest step, how much of the frame is not black
  T.cmp=(a,b)=>{let n=0,mx=0,lit=0;const A=a.px,B=b.px;for(let i=0;i<A.length;i++){const d=Math.abs(A[i]-B[i]);if(d){n++;if(d>mx)mx=d;}if(A[i]>8&&(i&3)!==3)lit++;}return {diff:n,max:mx,lit:Math.round(lit/(A.length*.75)*1000)/10,w:a.w,h:a.h};};
  T.take=async(n)=>{T.shots=[];T.want=n;while(T.want>0)await new Promise(r=>setTimeout(r,30));return T.shots;};
  // one check: hold the clock, draw twice with the old shader, once with the new, once more with the old
  T.check=async()=>{T.hold(true);await T.take(2);const a=await T.take(2);T.on=true;const b=await T.take(2);T.on=false;const c=await T.take(1);T.hold(false);
    return {same:T.cmp(a[0],a[1]),alt:T.cmp(a[1],b[1]),back:T.cmp(a[1],c[0]),twinDraws:b[1].draws};};
})();
