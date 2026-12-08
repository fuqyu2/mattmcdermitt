// Test rig only (not part of any build): in one running page, every draw of a rewritten shader is also drawn with the old one, both
// into a spare float sheet, and the two are compared pixel by pixel on the graphics card. Put in the page's head before its own
// script; window.__altFS(fs) returns the rewritten source or null.
(()=>{
  const G=WebGL2RenderingContext.prototype;
  const T=window.__tw={twins:new Map(),pend:[],cur:null,gl:null,log:[],armed:0,res:[],busy:false};
  const src=new WeakMap(),att=new WeakMap();
  const oSS=G.shaderSource,oAS=G.attachShader,oLP=G.linkProgram,oUP=G.useProgram;
  G.shaderSource=function(s,t){src.set(s,t);return oSS.call(this,s,t);};
  G.attachShader=function(p,s){if(!att.has(p))att.set(p,[]);att.get(p).push(s);return oAS.call(this,p,s);};
  G.linkProgram=function(p){const r=oLP.call(this,p);if(p.__tw)return r;let vs,fs;for(const s of att.get(p)||[]){if(this.getShaderParameter(s,this.SHADER_TYPE)===this.VERTEX_SHADER)vs=src.get(s);else fs=src.get(s);}
    let f2=null;try{f2=window.__altFS?window.__altFS(fs,vs):null;}catch(e){T.log.push('alt '+e);}
    if(f2&&f2!==fs)T.pend.push({p,vs,fs:f2,tag:fs.indexOf('glass71Cut')>=0?'title cube':'wall'});return r;};
  G.useProgram=function(p){if(!T.busy){T.cur=p;T.gl=this;}return oUP.call(this,p);};
  const mkP=(gl,vs,fs,bind)=>{const mk=(t,s)=>{const sh=gl.createShader(t);oSS.call(gl,sh,s);gl.compileShader(sh);return sh;};const q=gl.createProgram();q.__tw=1;
    const a=mk(gl.VERTEX_SHADER,vs),b=mk(gl.FRAGMENT_SHADER,fs);oAS.call(gl,q,a);oAS.call(gl,q,b);if(bind)bind(q);oLP.call(gl,q);return [q,b];};
  T.build=async()=>{const gl=T.gl,ext=gl.getExtension('KHR_parallel_shader_compile');gl.getExtension('EXT_color_buffer_float');const out=[];
    for(const it of T.pend){const t0=performance.now();
      const [q,b]=mkP(gl,it.vs,it.fs,(q)=>{const na=gl.getProgramParameter(it.p,gl.ACTIVE_ATTRIBUTES);for(let i=0;i<na;i++){const ai=gl.getActiveAttrib(it.p,i);const loc=gl.getAttribLocation(it.p,ai.name);if(loc>=0)gl.bindAttribLocation(q,loc,ai.name);}});
      gl.flush();while(ext&&!gl.getProgramParameter(q,ext.COMPLETION_STATUS_KHR))await new Promise(r=>setTimeout(r,20));
      if(!gl.getProgramParameter(q,gl.LINK_STATUS)){out.push('FAIL '+(gl.getProgramInfoLog(q)+'|'+gl.getShaderInfoLog(b)).slice(0,300));continue;}
      const U=[];const nu=gl.getProgramParameter(it.p,gl.ACTIVE_UNIFORMS);
      for(let i=0;i<nu;i++){const ui=gl.getActiveUniform(it.p,i);const base=ui.name.replace(/\[0\]$/,'');const arr=ui.size>1||/\[0\]$/.test(ui.name);
        for(let k=0;k<ui.size;k++){const nm=arr?base+'['+k+']':base;const l1=gl.getUniformLocation(it.p,nm),l2=gl.getUniformLocation(q,nm);if(l1&&l2)U.push({l1,l2,ty:ui.type,nm});}}
      T.twins.set(it.p,{q,U,tag:it.tag});out.push(it.tag+' ok '+Math.round(performance.now()-t0)+' ms, '+U.length+' uniforms');}
    T.pend=[];
    // the comparing shader: where the two sheets differ, and by how much
    const [cq]=mkP(gl,'#version 300 es\nvoid main(){ gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.); }',
      '#version 300 es\nprecision highp float; uniform sampler2D a0,a1,b0,b1; out vec4 o;\nvoid main(){ ivec2 p=ivec2(gl_FragCoord.xy); vec4 x0=texelFetch(a0,p,0),x1=texelFetch(a1,p,0),y0=texelFetch(b0,p,0),y1=texelFetch(b1,p,0);\n vec4 d4=max(abs(x0-y0),abs(x1-y1)); float d=max(max(d4.r,d4.g),max(d4.b,d4.a)); float lit=(dot(abs(x0),vec4(1.))+dot(abs(x1),vec4(1.)))>0.?1.:0.;\n o=vec4(d>0.?1.:0.,clamp(d*255.,0.,1.),lit,clamp(d*65025.,0.,1.)); }');
    T.cq=cq;T.cu=['a0','a1','b0','b1'].map(n=>gl.getUniformLocation(cq,n));return out;};
  const setU=(gl,ty,l,v)=>{switch(ty){
    case gl.FLOAT:gl.uniform1f(l,v);break;case gl.FLOAT_VEC2:gl.uniform2fv(l,v);break;case gl.FLOAT_VEC3:gl.uniform3fv(l,v);break;case gl.FLOAT_VEC4:gl.uniform4fv(l,v);break;
    case gl.INT:case gl.BOOL:gl.uniform1i(l,v);break;case gl.INT_VEC2:case gl.BOOL_VEC2:gl.uniform2iv(l,v);break;case gl.INT_VEC3:case gl.BOOL_VEC3:gl.uniform3iv(l,v);break;case gl.INT_VEC4:case gl.BOOL_VEC4:gl.uniform4iv(l,v);break;
    case gl.FLOAT_MAT2:gl.uniformMatrix2fv(l,false,v);break;case gl.FLOAT_MAT3:gl.uniformMatrix3fv(l,false,v);break;case gl.FLOAT_MAT4:gl.uniformMatrix4fv(l,false,v);break;
    default:gl.uniform1i(l,v);}};
  // the spare sheets: two outputs for each shader, and one for the comparison
  const SH={w:0,h:0};
  const sheets=(gl,w,h)=>{if(SH.w===w&&SH.h===h)return;SH.w=w;SH.h=h;const at=gl.getParameter(gl.ACTIVE_TEXTURE),tb=gl.getParameter(gl.TEXTURE_BINDING_2D);
    const tex=(fmt,ifmt,ty)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,ifmt,w,h,0,fmt,ty,null);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);return t;};
    const fbo=(ts)=>{const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);ts.forEach((t,i)=>gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0+i,gl.TEXTURE_2D,t,0));gl.drawBuffers(ts.map((t,i)=>gl.COLOR_ATTACHMENT0+i));return f;};
    SH.a=[tex(gl.RGBA,gl.RGBA32F,gl.FLOAT),tex(gl.RGBA,gl.RGBA32F,gl.FLOAT)];SH.b=[tex(gl.RGBA,gl.RGBA32F,gl.FLOAT),tex(gl.RGBA,gl.RGBA32F,gl.FLOAT)];SH.c=tex(gl.RGBA,gl.RGBA8,gl.UNSIGNED_BYTE);
    SH.fa=fbo(SH.a);SH.fb=fbo(SH.b);SH.fc=fbo([SH.c]);SH.ok=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;SH.px=new Uint8Array(w*h*4);gl.bindTexture(gl.TEXTURE_2D,tb);gl.activeTexture(at);};
  for(const fn of ['drawArrays','drawElements','drawArraysInstanced','drawElementsInstanced','drawRangeElements']){const o=G[fn];
    G[fn]=function(...a){const tw=T.armed===2&&!T.busy&&T.cur&&T.twins.get(T.cur);if(!tw)return o.apply(this,a);
      const gl=this,p=T.cur;T.busy=true;
      try{const vp=gl.getParameter(gl.VIEWPORT),dfb=gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING),rfb=gl.getParameter(gl.READ_FRAMEBUFFER_BINDING);
        const bl=gl.isEnabled(gl.BLEND),dt=gl.isEnabled(gl.DEPTH_TEST),sc=gl.isEnabled(gl.SCISSOR_TEST),cf=gl.isEnabled(gl.CULL_FACE),st=gl.isEnabled(gl.STENCIL_TEST),cm=gl.getParameter(gl.COLOR_WRITEMASK),cc=gl.getParameter(gl.COLOR_CLEAR_VALUE);
        const w=vp[0]+vp[2],h=vp[1]+vp[3];sheets(gl,w,h);
        gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.disable(gl.STENCIL_TEST);gl.colorMask(true,true,true,true);gl.clearColor(0,0,0,0);
        const orig=tw.U.map(u=>gl.getUniform(p,u.l1));const vals=orig.map((v,i)=>{const f=T.force&&T.force[tw.U[i].nm];if(!f)return v;const nv=f(v);setU(gl,tw.U[i].ty,tw.U[i].l1,nv);return nv;});
        const one=tw.tag!=='wall',DB=[gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1],D1=[gl.COLOR_ATTACHMENT0,gl.NONE];
        gl.bindFramebuffer(gl.FRAMEBUFFER,SH.fa);gl.drawBuffers(DB);gl.disable(gl.SCISSOR_TEST);gl.clear(gl.COLOR_BUFFER_BIT);if(sc)gl.enable(gl.SCISSOR_TEST);if(one)gl.drawBuffers(D1);o.apply(gl,a);
        oUP.call(gl,tw.q);tw.U.forEach((u,i)=>setU(gl,u.ty,u.l2,vals[i]));
        gl.bindFramebuffer(gl.FRAMEBUFFER,SH.fb);gl.drawBuffers(DB);gl.disable(gl.SCISSOR_TEST);gl.clear(gl.COLOR_BUFFER_BIT);if(sc)gl.enable(gl.SCISSOR_TEST);if(one)gl.drawBuffers(D1);o.apply(gl,a);
        // compare
        const at=gl.getParameter(gl.ACTIVE_TEXTURE);const keep=[];const units=[28,29,30,31];const tx=[SH.a[0],SH.a[1],SH.b[0],SH.b[1]];
        units.forEach((un,i)=>{gl.activeTexture(gl.TEXTURE0+un);keep.push([gl.getParameter(gl.TEXTURE_BINDING_2D),gl.getParameter(gl.SAMPLER_BINDING)]);gl.bindTexture(gl.TEXTURE_2D,tx[i]);gl.bindSampler(un,null);});
        gl.disable(gl.SCISSOR_TEST);gl.disable(gl.CULL_FACE);gl.bindFramebuffer(gl.FRAMEBUFFER,SH.fc);oUP.call(gl,T.cq);T.cu.forEach((l,i)=>gl.uniform1i(l,units[i]));
        const va=gl.getParameter(gl.VERTEX_ARRAY_BINDING);gl.bindVertexArray(null);G.drawArrays.__o.call(gl,gl.TRIANGLES,0,3);gl.bindVertexArray(va);
        const pb=gl.getParameter(gl.PIXEL_PACK_BUFFER_BINDING);if(pb)gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);
        gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,SH.px);if(pb)gl.bindBuffer(gl.PIXEL_PACK_BUFFER,pb);
        let nd=0,nl=0,m1=0,m2=0;const P=SH.px;for(let i=0;i<P.length;i+=4){if(P[i]){nd++;if(P[i+1]>m1)m1=P[i+1];if(P[i+3]>m2)m2=P[i+3];}if(P[i+2])nl++;}
        T.res.push({tag:tw.tag,fn,w,h,drawn:nl,differ:nd,max255:m1,max65025:m2,blend:bl,ok:SH.ok});
        units.forEach((un,i)=>{gl.activeTexture(gl.TEXTURE0+un);gl.bindTexture(gl.TEXTURE_2D,keep[i][0]);gl.bindSampler(un,keep[i][1]);});gl.activeTexture(at);
        oUP.call(gl,p);if(T.force)tw.U.forEach((u,i)=>{if(T.force[u.nm])setU(gl,u.ty,u.l1,orig[i]);});gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,dfb);gl.bindFramebuffer(gl.READ_FRAMEBUFFER,rfb);
        if(bl)gl.enable(gl.BLEND);if(dt)gl.enable(gl.DEPTH_TEST);if(sc)gl.enable(gl.SCISSOR_TEST);if(cf)gl.enable(gl.CULL_FACE);if(st)gl.enable(gl.STENCIL_TEST);gl.colorMask(cm[0],cm[1],cm[2],cm[3]);gl.clearColor(cc[0],cc[1],cc[2],cc[3]);
      }catch(e){T.log.push('cmp '+e);}
      T.busy=false;return o.apply(this,a);};
    G[fn].__o=o;}
  const oR=window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame=(cb)=>oR((ts)=>{if(T.armed===2&&ts!==T.ts)T.armed=0;if(T.armed===1){T.armed=2;T.ts=ts;}return cb(ts);});
  // one check: every draw of a rewritten shader in the next frame, compared
  T.check=async()=>{T.res=[];T.armed=1;while(T.armed)await new Promise(r=>setTimeout(r,20));
    const S={};for(const r of T.res){const s=S[r.tag]||(S[r.tag]={draws:0,drawn:0,differ:0,max255:0,max65025:0,blend:0,bad:0});s.draws++;s.drawn+=r.drawn;s.differ+=r.differ;s.max255=Math.max(s.max255,r.max255);s.max65025=Math.max(s.max65025,r.max65025);if(r.blend)s.blend++;if(!r.ok)s.bad++;}
    return S;};
})();
