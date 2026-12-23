import{o as e,s as t,t as n}from"./math.vector.pure-fvrN3Uzg.js";import{t as r}from"./mesh.pure-Cqm_3rXj.js";import{U as i,nn as a}from"./index-CAwvJkBL.js";import{n as o}from"./shaderMaterial.pure-DTaDIEpW.js";import{t as s}from"./shaderLanguage-CsgORKnQ.js";import"./shaderMaterial-BIixpbcE.js";import{t as c}from"./drawOrigin-VP1vzPH2.js";import{POINT_SIZE as l}from"./marks-DboaCxwP.js";var u=Math.fround;function d(e){let t=u(e);return[t,u(e-t)]}var f=2**22;function p(e,t,n){let r=Math.floor(e.length/3),i=r<2?0:t&&r>2?r:r-1,a=new Float32Array(i*12),o=new Float32Array(i*12),s=new Float32Array(i*12),c=new Float32Array(i*12),l=new Float32Array(i*16),u=new Uint32Array(i*6),p=new Float64Array(i),m=0;for(let t=0;t<i;t++){let n=t*3,i=(t+1)%r*3;p[t]=Math.hypot(e[i]-e[n],e[i+1]-e[n+1],e[i+2]-e[n+2]),m+=p[t]}let h=n>0&&m>0?Math.max(-40,Math.ceil(Math.log2(m/(n*f)))):0,g=n>0?n*2**h:0,_=0;for(let t=0;t<i;t++){let n=t*3,i=(t+1)%r*3,f=g>0?Math.floor(_/g):0,m=g>0?_-f*g:0,h=m+p[t];for(let r=0;r<4;r++){let u=r<2,p=u?n:i,g=u?i:n,_=(t*4+r)*3;for(let t=0;t<3;t++){let[n,r]=d(e[p+t]),[i,l]=d(e[g+t]);a[_+t]=n,o[_+t]=r,s[_+t]=i,c[_+t]=l}let v=(t*4+r)*4,y=r%2==0?1:-1;l[v]=u?y:-y,l[v+1]=f,l[v+2]=u?m:h,l[v+3]=u?h:m}let v=t*6,y=t*4;u.set([y,y+1,y+2,y+2,y+1,y+3],v),_+=p[t]}return{position:a,positionLow:o,other:s,otherLow:c,along:l,indices:u,unit:h,pieces:i}}var m=[-1,-1,1,-1,-1,1,1,1];function h(e,t,n,r,i){let a=Math.floor(e.length/3),o=new Float32Array(a*12),s=new Float32Array(a*12),c=new Float32Array(a*16),l=new Float32Array(a*12),u=new Uint32Array(a*6),f=0;for(let p=0;p<a;p++){let a=e[p*3],h=e[p*3+1],g=e[p*3+2];if(r){let e=Math.hypot(a,h,g);if(!(e>0)||!Number.isFinite(e))continue;a/=e,h/=e,g/=e}let _=[d(a),d(h),d(g)],v=t!==null&&p*4+3<t.length,y=n!==null&&p<n.length&&n[p]>0?Math.min(i.max,Math.max(i.min,n[p])):0;for(let e=0;e<4;e++){let n=(f*4+e)*3;for(let e=0;e<3;e++)o[n+e]=_[e][0],s[n+e]=r?0:_[e][1];let i=(f*4+e)*4;c[i]=v?t[p*4]:0,c[i+1]=v?t[p*4+1]:0,c[i+2]=v?t[p*4+2]:0,c[i+3]=v?Math.min(1,Math.max(0,t[p*4+3])):-1,l[n]=m[e*2],l[n+1]=m[e*2+1],l[n+2]=y}let b=f*4;u.set([b,b+1,b+2,b+2,b+1,b+3],f*6),f+=1}let p=(e,t)=>f===a?e:e.slice(0,t);return{position:p(o,f*12),positionLow:p(s,f*12),color:p(c,f*16),corner:p(l,f*12),indices:p(u,f*6),drawn:f}}var g={perPixel:1.5,most:.25};function _(e,t,n){let r=t/Math.max(1e-9,Math.abs(n));return Math.min(g.most,g.perPixel*e*r)}function v(e,t,n){switch(e){case`above`:return[0,n/2+4];case`below`:return[0,-n/2-4];case`left`:return[-t/2-4,0];case`right`:return[t/2+4,0];default:return[0,0]}}function y(e,t,n){let r=Math.max(2,Math.round(t*2*.12)),i=r/2+1,a=n??e.length*t*.56,o=Math.ceil(a+2*i),s=Math.ceil(t*1.3+2*i);return{widthPx:o,heightPx:s,texW:Math.min(4096,o*2),texH:Math.min(4096,s*2),font:`600 ${t*2}px system-ui, sans-serif`,outline:r}}var b=`
precision highp float;
uniform mat4 world;
uniform mat4 viewProjection;
uniform vec3 eyeHigh;
uniform vec3 eyeLow;
uniform vec4 view4;
vec3 fromEye(vec3 hi, vec3 lo) {
  return (world * vec4((hi - eyeHigh) + (lo - eyeLow), 0.0)).xyz;
}`,x=`
uniform world : mat4x4f;
uniform viewProjection : mat4x4f;
uniform eyeHigh : vec3f;
uniform eyeLow : vec3f;
uniform view4 : vec4f;
fn fromEye(hi: vec3f, lo: vec3f) -> vec3f {
  return (uniforms.world * vec4f((hi - uniforms.eyeHigh) + (lo - uniforms.eyeLow), 0.0)).xyz;
}`,S=`${b}
attribute vec3 position;
attribute vec3 posLow;
attribute vec3 other;
attribute vec3 otherLow;
attribute vec4 along;
uniform vec4 look;
varying vec2 vAlong;
void main(void) {
  vec4 a = viewProjection * vec4(fromEye(position, posLow), 1.0);
  vec4 b = viewProjection * vec4(fromEye(other, otherLow), 1.0);
  float da = along.z;
  float near = view4.w;
  float hidden = 0.0;
  if (a.w < near) {
    if (b.w < near) {
      hidden = 1.0;
    } else {
      float t = (near - a.w) / (b.w - a.w);
      a = mix(a, b, t);
      da = mix(da, along.w, t);
    }
  } else if (b.w < near) {
    b = mix(b, a, (near - b.w) / (a.w - b.w));
  }
  vec2 sa = a.xy / (a.w * view4.xy);
  vec2 sb = b.xy / (b.w * view4.xy);
  vec2 d = sb - sa;
  float len = length(d);
  d = len > 1e-6 ? d / len : vec2(1.0, 0.0);
  vec2 off = (vec2(-d.y, d.x) * along.x - d) * (look.x * 0.5);
  vAlong = vec2(da, along.y);
  gl_Position = hidden > 0.5 ? vec4(2.0, 2.0, 2.0, 1.0) : vec4(a.xy + off * view4.xy * a.w, a.z, a.w);
}`,C=`
precision highp float;
varying vec2 vAlong;
uniform vec4 color;
uniform vec4 look;
uniform vec4 view4;
void main(void) {
  float perPixel = max(length(vec2(dFdx(vAlong.x), dFdy(vAlong.x))) * view4.z, 1e-30);
  if (look.y > 0.0) {
    float scale = floor(log2(perPixel) + 0.5);
    float period = (look.y + look.z) * exp2(scale);
    float phase = fract(fract(vAlong.y * exp2(look.w - scale)) + vAlong.x / period);
    if (phase > look.y / (look.y + look.z)) discard;
  }
  gl_FragColor = color;
}`,w=`${x}
attribute position : vec3f;
attribute posLow : vec3f;
attribute other : vec3f;
attribute otherLow : vec3f;
attribute along : vec4f;
uniform look : vec4f;
varying vAlong : vec2f;
@vertex
fn main(input: VertexInputs) -> FragmentInputs {
  var a = uniforms.viewProjection * vec4f(fromEye(vertexInputs.position, vertexInputs.posLow), 1.0);
  var b = uniforms.viewProjection * vec4f(fromEye(vertexInputs.other, vertexInputs.otherLow), 1.0);
  var da = vertexInputs.along.z;
  let near = uniforms.view4.w;
  var hidden = false;
  if (a.w < near) {
    if (b.w < near) {
      hidden = true;
    } else {
      let t = (near - a.w) / (b.w - a.w);
      a = mix(a, b, t);
      da = mix(da, vertexInputs.along.w, t);
    }
  } else if (b.w < near) {
    b = mix(b, a, (near - b.w) / (a.w - b.w));
  }
  let sa = a.xy / (a.w * uniforms.view4.xy);
  let sb = b.xy / (b.w * uniforms.view4.xy);
  var d = sb - sa;
  let len = length(d);
  if (len > 1e-6) { d = d / len; } else { d = vec2f(1.0, 0.0); }
  let off = (vec2f(-d.y, d.x) * vertexInputs.along.x - d) * (uniforms.look.x * 0.5);
  vertexOutputs.vAlong = vec2f(da, vertexInputs.along.y);
  if (hidden) {
    vertexOutputs.position = vec4f(2.0, 2.0, 2.0, 1.0);
  } else {
    vertexOutputs.position = vec4f(a.xy + off * uniforms.view4.xy * a.w, a.z, a.w);
  }
}`,T=`
varying vAlong : vec2f;
uniform color : vec4f;
uniform look : vec4f;
uniform view4 : vec4f;
@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
  let perPixel = max(length(vec2f(dpdx(fragmentInputs.vAlong.x), dpdy(fragmentInputs.vAlong.x))) * uniforms.view4.z, 1e-30);
  if (uniforms.look.y > 0.0) {
    let scale = floor(log2(perPixel) + 0.5);
    let period = (uniforms.look.y + uniforms.look.z) * exp2(scale);
    let phase = fract(fract(fragmentInputs.vAlong.y * exp2(uniforms.look.w - scale)) + fragmentInputs.vAlong.x / period);
    if (phase > uniforms.look.y / (uniforms.look.y + uniforms.look.z)) { discard; }
  }
  fragmentOutputs.color = uniforms.color;
}`,E=`${b}
attribute vec3 position;
attribute vec3 posLow;
attribute vec4 color;
attribute vec3 corner;
uniform vec4 look;
uniform vec4 tint;
varying vec4 vColor;
varying vec3 vCorner;
void main(void) {
  vec3 r = look.y > 0.5 ? normalize((world * vec4(position, 0.0)).xyz) * view4.w : fromEye(position, posLow);
  vec4 c = viewProjection * vec4(r, 1.0);
  float size = corner.z > 0.0 ? corner.z : look.x;
  c.xy += corner.xy * (size * 0.5) * view4.xy * c.w;
  vec4 shown = color.a < 0.0 ? tint : color;
  vColor = vec4(shown.rgb, shown.a * look.z);
  vCorner = vec3(corner.xy, size * view4.z);
  gl_Position = c;
}`,D=`
precision highp float;
varying vec4 vColor;
varying vec3 vCorner;
uniform vec4 look;
void main(void) {
  float r = length(vCorner.xy);
  if (r > 1.0) discard;
  float disc = clamp((1.0 - r) * vCorner.z * 0.5, 0.0, 1.0);
  float glow = (1.0 - r) * (1.0 - r);
  gl_FragColor = vec4(vColor.rgb, vColor.a * mix(disc, glow, look.w));
}`,O=`${x}
attribute position : vec3f;
attribute posLow : vec3f;
attribute color : vec4f;
attribute corner : vec3f;
uniform look : vec4f;
uniform tint : vec4f;
varying vColor : vec4f;
varying vCorner : vec3f;
@vertex
fn main(input: VertexInputs) -> FragmentInputs {
  var r = fromEye(vertexInputs.position, vertexInputs.posLow);
  if (uniforms.look.y > 0.5) {
    r = normalize((uniforms.world * vec4f(vertexInputs.position, 0.0)).xyz) * uniforms.view4.w;
  }
  var c = uniforms.viewProjection * vec4f(r, 1.0);
  var size = uniforms.look.x;
  if (vertexInputs.corner.z > 0.0) { size = vertexInputs.corner.z; }
  c = vec4f(c.xy + vertexInputs.corner.xy * (size * 0.5) * uniforms.view4.xy * c.w, c.z, c.w);
  var shown = vertexInputs.color;
  if (vertexInputs.color.a < 0.0) { shown = uniforms.tint; }
  vertexOutputs.vColor = vec4f(shown.rgb, shown.a * uniforms.look.z);
  vertexOutputs.vCorner = vec3f(vertexInputs.corner.xy, size * uniforms.view4.z);
  vertexOutputs.position = c;
}`,k=`
varying vColor : vec4f;
varying vCorner : vec3f;
uniform look : vec4f;
@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
  let r = length(fragmentInputs.vCorner.xy);
  if (r > 1.0) { discard; }
  let disc = clamp((1.0 - r) * fragmentInputs.vCorner.z * 0.5, 0.0, 1.0);
  let glow = (1.0 - r) * (1.0 - r);
  fragmentOutputs.color = vec4f(fragmentInputs.vColor.rgb, fragmentInputs.vColor.a * mix(disc, glow, uniforms.look.w));
}`,A=`${b}
attribute vec3 position;
attribute vec3 posLow;
attribute vec2 uv;
uniform vec4 box;
varying vec2 vUV;
void main(void) {
  vec4 c = viewProjection * vec4(fromEye(position, posLow) * (1.0 - view4.w), 1.0);
  c.xy += ((uv - 0.5) * box.xy + box.zw) * view4.xy * c.w;
  vUV = uv;
  gl_Position = c;
}`,j=`
precision highp float;
varying vec2 vUV;
uniform vec4 color;
uniform sampler2D label;
void main(void) {
  vec4 t = texture2D(label, vUV);
  gl_FragColor = vec4(t.rgb * color.rgb, t.a * color.a);
}`,M=`${x}
attribute position : vec3f;
attribute posLow : vec3f;
attribute uv : vec2f;
uniform box : vec4f;
varying vUV : vec2f;
@vertex
fn main(input: VertexInputs) -> FragmentInputs {
  let c = uniforms.viewProjection * vec4f(fromEye(vertexInputs.position, vertexInputs.posLow) * (1.0 - uniforms.view4.w), 1.0);
  vertexOutputs.vUV = vertexInputs.uv;
  vertexOutputs.position = vec4f(c.xy + ((vertexInputs.uv - vec2f(0.5)) * uniforms.box.xy + uniforms.box.zw) * uniforms.view4.xy * c.w, c.z, c.w);
}`,N={line:{glsl:[S,C],wgsl:[w,T]},points:{glsl:[E,D],wgsl:[O,k]},label:{glsl:[A,j],wgsl:[M,`
varying vUV : vec2f;
uniform color : vec4f;
var labelSampler : sampler;
var label : texture_2d<f32>;
@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
  let t = textureSample(label, labelSampler, fragmentInputs.vUV);
  fragmentOutputs.color = vec4f(t.rgb * uniforms.color.rgb, t.a * uniforms.color.a);
}`]}};function P(e,t){let n=N[e];return t===`webgpu`?{shaderLanguage:s.WGSL,vertexSource:n.wgsl[0],fragmentSource:n.wgsl[1]}:{shaderLanguage:s.GLSL,vertexSource:n.glsl[0],fragmentSource:n.glsl[1]}}function F(e){let t=e.renderHeight===e.screenHeight&&e.cssHeight>0?e.screenHeight/e.cssHeight:1;return{x:2*t/Math.max(1,e.renderWidth*e.viewportWidth),y:2*t/Math.max(1,e.renderHeight*e.viewportHeight),ratio:t}}function I(e){return e>0&&Number.isFinite(e)?e*.99:0xe8d4a51000}var L=n.Identity(),R=[`world`,`viewProjection`,`eyeHigh`,`eyeLow`,`view4`],z={line:[`position`,`posLow`,`other`,`otherLow`,`along`],points:[`position`,`posLow`,`color`,`corner`],label:[`position`,`posLow`,`uv`]},B={line:[`look`,`color`],points:[`look`,`tint`],label:[`box`,`color`]};function V(e,t,n){e.clearRect(0,0,n.texW,n.texH),e.font=n.font,e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`,e.lineWidth=n.outline*2,e.strokeStyle=`rgba(0, 0, 0, 0.85)`,e.strokeText(t,n.texW/2,n.texH/2),e.fillStyle=`#ffffff`,e.fillText(t,n.texW/2,n.texH/2)}function H(s){let{scene:u}=s,f=u.getEngine(),m=new Map,g=new n,b=new e,x=!1,S=a=>{let l=P(a.kind,s.engineKind),p=new r(`mark:${a.id}`,u);p.isPickable=!1,p.checkCollisions=!1,p.receiveShadows=!1,p.alwaysSelectAsActiveMesh=!0,p.doNotSyncBoundingInfo=!0;let m=new o(`mark:${a.id}`,u,{vertexSource:l.vertexSource,fragmentSource:l.fragmentSource},{attributes:[...z[a.kind]],uniforms:[...R,...B[a.kind]],samplers:a.kind===`label`?[`label`]:[],needAlphaBlending:!0,shaderLanguage:l.shaderLanguage});m.backFaceCulling=!1,m.disableDepthWrite=!0,m.alphaMode=i.ALPHA_COMBINE;let h={kind:a.kind,mesh:p,material:m,world:new n,shape:-1,color:new t,look:new t};return c(m,u,(t,n)=>{h.world.invertToRef(g),b.set(n.x,n.y,n.z),e.TransformCoordinatesToRef(b,g,b);let[r,i]=d(b.x),[a,o]=d(b.y),[c,l]=d(b.z);t.setFloat3(`eyeHigh`,r,a,c),t.setFloat3(`eyeLow`,i,o,l);let p=u.activeCamera??s.camera,m=f.getRenderingCanvas(),v=F({renderWidth:f.getRenderWidth(),renderHeight:f.getRenderHeight(),screenHeight:f.getRenderHeight(!0),cssHeight:m?.clientHeight??0,viewportWidth:p.viewport.width,viewportHeight:p.viewport.height}),y=h.kind===`line`?p.minZ:h.kind===`points`?I(p.maxZ):_(h.layout?h.layout.heightPx:0,v.y,u.getProjectionMatrix().m[5]);t.setFloat4(`view4`,v.x,v.y,v.ratio,y)}),p.material=m,h},C=(e,t,n,r)=>{for(let[n,[r,i]]of Object.entries(t))e.setVerticesData(n,r,!1,i);e.setIndices(n,r)},w=(e,t)=>{let n=p(t.points,t.closed,t.dash+t.gap);return n.pieces!==0&&(C(e.mesh,{position:[n.position,3],posLow:[n.positionLow,3],other:[n.other,3],otherLow:[n.otherLow,3],along:[n.along,4]},n.indices,n.pieces*4),e.mesh.metadata={dashUnit:n.unit},!0)},T=(e,t)=>{let n=h(t.points,t.colors,t.sizes,t.atInfinity,l);return n.drawn!==0&&(C(e.mesh,{position:[n.position,3],posLow:[n.positionLow,3],color:[n.color,4],corner:[n.corner,3]},n.indices,n.drawn*4),!0)},E=(e,t)=>{if(e.texture?.dispose(),delete e.texture,t.text===``)return!1;let n;try{let e=globalThis.document?.createElement(`canvas`).getContext(`2d`);e&&(e.font=`600 ${t.size}px system-ui, sans-serif`,n=e.measureText(t.text).width)}catch{}let r=y(t.text,t.size,n);e.layout=r;try{let n=new a(`mark:${t.id}:text`,{width:r.texW,height:r.texH},u,!1),i=n.getContext();i?(e.texture=n,n.hasAlpha=!0,V(i,t.text,r),n.update(!0),e.material.setTexture(`label`,n)):n.dispose()}catch{}return!0},D=()=>{if(x)return;let e=new Set;for(let t of s.states()){let n=t.carrier.kind===`world`?s.worldNode():t.carrier.kind===`node`?t.carrier.node.isDisposed()?void 0:t.carrier.node:s.nodeOf(t.carrier.id)??void 0;if(n===void 0){s.drop(t.id);continue}e.add(t.id);let r=m.get(t.id);if(r||m.set(t.id,r=S(t)),r.shape!==t.shape){r.shape=t.shape;let e=t.kind===`line`?w(r,t):t.kind===`points`?T(r,t):E(r,t);r.mesh.metadata={...r.mesh.metadata,empty:!e}}let a=r.mesh.metadata;if(r.mesh.isVisible=t.visible&&t.opacity>0&&!a.empty&&(n===null||n.isEnabled()),r.mesh.isVisible){if(r.world.copyFrom(n?n.computeWorldMatrix(!0):L),r.mesh.freezeWorldMatrix(r.world),r.material.depthFunction=t.occluded?0:i.ALWAYS,r.material.alphaMode=t.additive?i.ALPHA_ADD:i.ALPHA_COMBINE,r.color.set(t.color[0],t.color[1],t.color[2],t.kind===`points`?t.color[3]:t.color[3]*t.opacity),t.kind===`line`)r.material.setVector4(`color`,r.color),r.material.setVector4(`look`,r.look.set(t.width,t.dash,t.gap,a.dashUnit??0));else if(t.kind===`points`)r.material.setVector4(`tint`,r.color),r.material.setVector4(`look`,r.look.set(t.size,+!!t.atInfinity,t.opacity,+!!t.soft));else{let e=r.layout,[n,i]=v(t.anchor,e.widthPx,e.heightPx),[a,o]=d(t.point[0]),[s,c]=d(t.point[1]),[l,u]=d(t.point[2]);r.mesh.metadata.at!==`${t.point[0]},${t.point[1]},${t.point[2]}`&&(r.mesh.metadata.at=`${t.point[0]},${t.point[1]},${t.point[2]}`,C(r.mesh,{position:[new Float32Array([a,s,l,a,s,l,a,s,l,a,s,l]),3],posLow:[new Float32Array([o,c,u,o,c,u,o,c,u,o,c,u]),3],uv:[new Float32Array([0,0,1,0,0,1,1,1]),2]},new Uint32Array([0,1,2,2,1,3]),4)),r.material.setVector4(`color`,r.color),r.material.setVector4(`box`,r.look.set(e.widthPx,e.heightPx,n,i))}}}for(let[t,n]of m)e.has(t)||(n.texture?.dispose(),n.material.dispose(),n.mesh.dispose(),m.delete(t))},O=u.onBeforeRenderObservable.add(D);return{meshOf:e=>m.get(e)?.mesh??null,update:D,dispose(){if(!x){x=!0,u.onBeforeRenderObservable.remove(O);for(let e of m.values())e.texture?.dispose(),e.material.dispose(),e.mesh.dispose();m.clear()}}}}export{H as createMarksRealizer,I as infinityDistance,V as paintLabel,F as pixelInClip,P as selectMarkShaderSources};
//# sourceMappingURL=marksChunk-C8_Wzfhu.js.map