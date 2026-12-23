import{a as e,o as t,s as n,t as r}from"./math.vector.pure-C0qb8_DJ.js";import{n as i}from"./math.color.pure-CkEBM6c0.js";import{t as a}from"./math.frustum-BtH0vkh3.js";import{t as o}from"./math.plane-DKvmNq5-.js";import{n as s}from"./texture.pure-DEIEHbsx.js";import{n as c}from"./renderTargetTexture.pure-J5Ouvih2.js";import{C as l}from"../webverse-boot.js";import{t as u}from"./rawTexture-DtY7KnfQ.js";import{n as d}from"./shaderMaterial.pure-B1uQ8XQ8.js";import{t as f}from"./shaderLanguage-CsgORKnQ.js";import"./shaderMaterial-Ck1P8OyW.js";import{r as p,t as m}from"./drawOrigin-VP1vzPH2.js";import{t as h}from"./waterMotion-Dk7CtirC.js";import{t as g}from"./blurPostProcess.pure-CwDQYeJK.js";var _=class n extends c{set blurRatio(e){this._blurRatio!==e&&(this._blurRatio=e,this._preparePostProcesses())}get blurRatio(){return this._blurRatio}set adaptiveBlurKernel(e){this._adaptiveBlurKernel=e,this._autoComputeBlurKernel()}set blurKernel(e){this.blurKernelX=e,this.blurKernelY=e}set blurKernelX(e){this._blurKernelX!==e&&(this._blurKernelX=e,this._preparePostProcesses())}get blurKernelX(){return this._blurKernelX}set blurKernelY(e){this._blurKernelY!==e&&(this._blurKernelY=e,this._preparePostProcesses())}get blurKernelY(){return this._blurKernelY}_autoComputeBlurKernel(){let e=this.getScene().getEngine(),t=this.getRenderWidth()/e.getRenderWidth(),n=this.getRenderHeight()/e.getRenderHeight();this.blurKernelX=this._adaptiveBlurKernel*t,this.blurKernelY=this._adaptiveBlurKernel*n}resize(e){super.resize(e),this._adaptiveBlurKernel?this._autoComputeBlurKernel():this._preparePostProcesses()}_onRatioRescale(){this._sizeRatio&&(this.resize(this._initialSizeParameter),this._adaptiveBlurKernel||this._preparePostProcesses()),this._adaptiveBlurKernel&&this._autoComputeBlurKernel()}_updateGammaSpace(){let e=this.getScene();e&&(this.gammaSpace=!e.imageProcessingConfiguration.isEnabled||!e.imageProcessingConfiguration.applyByPostProcess)}constructor(e,n,i,a,c=0,l=s.BILINEAR_SAMPLINGMODE,u=!0){if(super(e,n,i,a,!0,c,!1,l,u),this.mirrorPlane=new o(0,1,0,1),this._transformMatrix=r.Zero(),this._mirrorMatrix=r.Zero(),this._adaptiveBlurKernel=0,this._blurKernelX=0,this._blurKernelY=0,this._blurRatio=1,i=this.getScene(),!i)return this;this.ignoreCameraViewport=!0,this._updateGammaSpace(),this._imageProcessingConfigChangeObserver=i.imageProcessingConfiguration.onUpdateParameters.add(()=>{this._updateGammaSpace()}),i.getEngine().supportsUniformBuffers&&(this._sceneUBO=i.createSceneUniformBuffer(`Scene for Mirror Texture (name "${e}")`,{forceMono:!0}));let d;this.onBeforeRenderObservable.add(()=>{this._sceneUBO&&(this._currentSceneUBO=i.getSceneUniformBuffer(),i.setSceneUniformBuffer(this._sceneUBO),i.getSceneUniformBuffer().unbindEffect()),r.ReflectionToRef(this.mirrorPlane,this._mirrorMatrix),this._mirrorMatrix.multiplyToRef(i.getViewMatrix(),this._transformMatrix),i.setTransformMatrix(this._transformMatrix,i.getProjectionMatrix()),d=i.clipPlane,i.clipPlane=this.mirrorPlane;let e=t.TransformCoordinates(i.activeCamera.globalPosition,this._mirrorMatrix);i._mirroredCameraPosition=e,i._forcedViewPosition=e}),this.onAfterRenderObservable.add(()=>{this._sceneUBO&&i.setSceneUniformBuffer(this._currentSceneUBO),i.updateTransformMatrix(),i._mirroredCameraPosition=null,i._forcedViewPosition=null,i.clipPlane=d})}_preparePostProcesses(){if(this.clearPostProcesses(!0),this._blurKernelX&&this._blurKernelY){let t=this.getScene().getEngine(),n=t.getCaps().textureFloatRender&&t.getCaps().textureFloatLinearFiltering?1:2;this._blurX=new g(`horizontal blur`,new e(1,0),this._blurKernelX,this._blurRatio,null,s.BILINEAR_SAMPLINGMODE,t,!1,n),this._blurX.autoClear=!1,this._blurRatio===1&&this.samples<2&&this._texture?this._blurX.inputTexture=this._renderTarget:this._blurX.alwaysForcePOT=!0,this._blurY=new g(`vertical blur`,new e(0,1),this._blurKernelY,this._blurRatio,null,s.BILINEAR_SAMPLINGMODE,t,!1,n),this._blurY.autoClear=!1,this._blurY.alwaysForcePOT=this._blurRatio!==1,this.addPostProcess(this._blurX),this.addPostProcess(this._blurY)}else this._blurY&&=(this.removePostProcess(this._blurY),this._blurY.dispose(),null),this._blurX&&=(this.removePostProcess(this._blurX),this._blurX.dispose(),null)}clone(){let e=this.getScene();if(!e)return this;let t=this.getSize(),r=new n(this.name,t.width,e,this._renderTargetOptions.generateMipMaps,this._renderTargetOptions.type,this._renderTargetOptions.samplingMode,this._renderTargetOptions.generateDepthBuffer);return r.hasAlpha=this.hasAlpha,r.level=this.level,r.mirrorPlane=this.mirrorPlane.clone(),this.renderList&&(r.renderList=this.renderList.slice(0)),r}serialize(){if(!this.name)return null;let e=super.serialize();return e.mirrorPlane=this.mirrorPlane.asArray(),e}dispose(){super.dispose();let e=this.getScene();e&&e.imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingConfigChangeObserver),this._sceneUBO?.dispose()}},v=!1;function y(){v||(v=!0,s._CreateMirror=(e,t,n,r)=>new _(e,t,n,r))}y();function b(e){return e===`ultra`?.75:e===`high`?.5:0}function x(e,t){return r.Reflection(new o(0,1,0,-t)).multiply(e)}function S(e,t){let i=r.Invert(e).m,a=e=>i[e*4+1]-t*i[e*4+3];return new n(a(0),a(1),a(2),a(3))}function C(e,t,n){let i=r.Invert(e),a=e=>t.x*i.m[e*4]+t.y*i.m[e*4+1]+t.z*i.m[e*4+2]+t.w*i.m[e*4+3],o=n.reversed?n.halfZ?0:-1:1,s=Math.abs(a(0))+Math.abs(a(1))+o*a(2)+a(3);if(!(s>1e-9))return e.clone();let c=(n.halfZ?1:2)/s,l=e.clone(),u=[...e.m];return[t.x,t.y,t.z,t.w].forEach((e,t)=>{let r=u[t*4+3];u[t*4+2]=n.reversed?r-c*e:n.halfZ?c*e:c*e-r}),r.FromArrayToRef(u,0,l),l}var w=8,T=4,E=.02,D=.006,O=150,k=3,A=2.5,j=e=>Number.isInteger(e)?e.toFixed(1):String(e),M=h.map(([e,t,n,r])=>{let i=2*Math.PI/e,a=t*Math.PI/180,[o,s]=[Math.sin(a),Math.cos(a)];return{k:i,x:o,z:s,slope:n,phase:r,length:e,speed:Math.sqrt(9.81*i)*.6}}),N=(e,t,n)=>M.map((r,i)=>`  s += ${e}(${j(r.x)}, ${j(r.z)}) * (${j(r.slope)} * cos(${j(r.k)} * dot(${t}, ${e}(${j(r.x)}, ${j(r.z)})) + ${n(i)} - ${j(r.speed)} * t + ${j(r.phase)}) / (1.0 + pow(far * 0.0025 / ${j(r.length)}, 2.0)));`).join(`
`),P=`
precision highp float;
attribute vec3 position;
attribute float depth;
uniform mat4 worldViewProjection;
uniform mat4 world;
uniform float time;
uniform float waves;
uniform vec4 wavePhase;
varying float vDepth;
varying vec3 vWorldPos;
void main(void) {
  vec4 wp = world * vec4(position, 1.0);
  float lift = waves * 0.15 * 0.5 * (sin(wp.x * 0.8 + wavePhase.x + time * 1.3) + sin(wp.z * 0.6 + wavePhase.y + time * 0.9));
  wp.y += lift;
  vWorldPos = wp.xyz;
  vDepth = depth;
  gl_Position = worldViewProjection * vec4(position.x, position.y + lift, position.z, 1.0);
}`,F=`
precision highp float;
varying float vDepth;
varying vec3 vWorldPos;
uniform vec4 shallowColor;
uniform vec4 deepColor;
uniform float clarity;
uniform float waves;
uniform float time;
uniform vec4 wavePhase;
uniform float blockerCount;
uniform mat4 blockerInverse[8];
uniform vec4 blockerHalf[8];
uniform vec3 eye;
uniform float mirrorOn;
uniform mat4 mirrorMatrix;
uniform vec4 ripplePhase[${h.length}];
uniform sampler2D mirrorPicture;
vec2 rippleSlope(vec2 at, float far, float t) {
  vec2 s = vec2(0.0);
${N(`vec2`,`at`,e=>`ripplePhase[${e}].x`)}
  return s * min(waves * ${j(A)}, 1.5);
}
void main(void) {
  for (int i = 0; i < 8; i++) {
    if (float(i) < blockerCount) {
      vec3 l = (blockerInverse[i] * vec4(vWorldPos, 1.0)).xyz;
      if (all(lessThanEqual(abs(l), blockerHalf[i].xyz))) discard;
    }
  }
  float t = clarity > 0.0 ? clamp(vDepth / clarity, 0.0, 1.0) : 1.0;
  vec4 col = mix(shallowColor, deepColor, t);
  if (mirrorOn > 0.5) {
    vec3 away = eye - vWorldPos;
    float far = length(away);
    vec3 v = away / far;
    vec2 s = rippleSlope(vWorldPos.xz, far, time);
    vec3 n = normalize(vec3(-s.x, 1.0, -s.y));
    vec3 r = reflect(-v, n);
    r.y = max(r.y, 0.02);
    vec4 at = mirrorMatrix * vec4(vWorldPos + r * ${j(k)}, 1.0);
    vec3 seen = texture2D(mirrorPicture, clamp(at.xy / at.w * 0.5 + 0.5, 0.002, 0.998)).rgb;
    float share = 0.02 + 0.98 * pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 5.0);
    float a = share + col.a * (1.0 - share);
    col = vec4((seen * share + col.rgb * col.a * (1.0 - share)) / a, a);
  } else {
    col.rgb += 0.04 * waves * sin(vWorldPos.x * 2.0 + vWorldPos.z * 1.7 + wavePhase.z + time * 2.0);
  }
  gl_FragColor = col;
}`,I=`
attribute position: vec3f;
attribute depth: f32;
uniform worldViewProjection: mat4x4f;
uniform world: mat4x4f;
uniform time: f32;
uniform waves: f32;
uniform wavePhase: vec4f;
varying vDepth: f32;
varying vWorldPos: vec3f;
@vertex
fn main(input: VertexInputs) -> FragmentInputs {
  var wp: vec4f = uniforms.world * vec4f(vertexInputs.position, 1.0);
  var lift: f32 = uniforms.waves * 0.15 * 0.5 * (sin(wp.x * 0.8 + uniforms.wavePhase.x + uniforms.time * 1.3) + sin(wp.z * 0.6 + uniforms.wavePhase.y + uniforms.time * 0.9));
  wp.y = wp.y + lift;
  vertexOutputs.vWorldPos = wp.xyz;
  vertexOutputs.vDepth = vertexInputs.depth;
  vertexOutputs.position = uniforms.worldViewProjection * vec4f(vertexInputs.position.x, vertexInputs.position.y + lift, vertexInputs.position.z, 1.0);
}`,L=`
varying vDepth: f32;
varying vWorldPos: vec3f;
uniform shallowColor: vec4f;
uniform deepColor: vec4f;
uniform clarity: f32;
uniform waves: f32;
uniform time: f32;
uniform wavePhase: vec4f;
uniform blockerCount: f32;
uniform blockerInverse: array<mat4x4f, 8>;
uniform blockerHalf: array<vec4f, 8>;
uniform eye: vec3f;
uniform mirrorOn: f32;
uniform mirrorMatrix: mat4x4f;
uniform ripplePhase: array<vec4f, ${h.length}>;
var mirrorPictureSampler: sampler;
var mirrorPicture: texture_2d<f32>;
fn rippleSlope(at: vec2f, far: f32, t: f32) -> vec2f {
  var s = vec2f(0.0);
${N(`vec2f`,`at`,e=>`uniforms.ripplePhase[${e}].x`)}
  return s * min(uniforms.waves * ${j(A)}, 1.5);
}
@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
  for (var i: i32 = 0; i < 8; i++) {
    if (f32(i) < uniforms.blockerCount) {
      let l: vec3f = (uniforms.blockerInverse[i] * vec4f(input.vWorldPos, 1.0)).xyz;
      if (all(abs(l) <= uniforms.blockerHalf[i].xyz)) { discard; }
    }
  }
  var t: f32 = 1.0;
  if (uniforms.clarity > 0.0) { t = clamp(input.vDepth / uniforms.clarity, 0.0, 1.0); }
  var col: vec4f = mix(uniforms.shallowColor, uniforms.deepColor, t);
  if (uniforms.mirrorOn > 0.5) {
    let away = uniforms.eye - input.vWorldPos;
    let far = length(away);
    let v = away / far;
    let s = rippleSlope(input.vWorldPos.xz, far, uniforms.time);
    let n = normalize(vec3f(-s.x, 1.0, -s.y));
    var r = reflect(-v, n);
    r.y = max(r.y, 0.02);
    let at = uniforms.mirrorMatrix * vec4f(input.vWorldPos + r * ${j(k)}, 1.0);
    let seen = textureSampleLevel(mirrorPicture, mirrorPictureSampler, clamp(at.xy / at.w * 0.5 + 0.5, vec2f(0.002), vec2f(0.998)), 0.0).rgb;
    let share = 0.02 + 0.98 * pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 5.0);
    let a = share + col.a * (1.0 - share);
    col = vec4f((seen * share + col.rgb * col.a * (1.0 - share)) / a, a);
  } else {
    let shimmer: f32 = 0.04 * uniforms.waves * sin(input.vWorldPos.x * 2.0 + input.vWorldPos.z * 1.7 + uniforms.wavePhase.z + uniforms.time * 2.0);
    col = vec4f(col.rgb + vec3f(shimmer), col.a);
  }
  fragmentOutputs.color = col;
}`;function R(e){return e===`webgpu`?{shaderLanguage:f.WGSL,vertexSource:I,fragmentSource:L}:{shaderLanguage:f.GLSL,vertexSource:P,fragmentSource:F}}function z(e){let t=e%(2*Math.PI);return t<0?t+2*Math.PI:t}var B=new WeakMap;function V(e,n,r){let{minimumWorld:i,maximumWorld:a}=e.getBoundingInfo().boundingBox,o=Math.hypot(Math.max(i.x-r.x,0,r.x-a.x),Math.max(i.z-r.z,0,r.z-a.z));for(let{inverse:i,half:a}of n){if(Math.abs(i.m[5])<.999)continue;let n=t.TransformCoordinates(new t(r.x,e.position.y,r.z),i);Math.abs(n.y)<=a.y&&(o=Math.max(o,Math.min(a.x-Math.abs(n.x),a.z-Math.abs(n.z))))}return o}function H(e){let t=e?.emissiveColor;return t!==void 0&&t.r+t.g+t.b>0}function U(e){return!e.isEnabled()||!e.isVisible||e.visibility<=0||!e.subMeshes?.length||!e.material?!1:!(e.material instanceof d&&e.material.needAlphaBlending())}function W(e){let n=B.get(e);if(n)return n;let i=e.getEngine(),s=[],c=0,u=r.Identity(),d=()=>{let t=h.picture?e.customRenderTargets.indexOf(h.picture):-1;t>=0&&e.customRenderTargets.splice(t,1)},f=()=>{d(),h.picture?.dispose(),h.picture=null},p=()=>{let t=i.getCaps(),n=t.textureHalfFloatRender&&t.textureHalfFloatLinearFiltering?l.TEXTURETYPE_HALF_FLOAT:l.TEXTURETYPE_UNSIGNED_BYTE,r=new _(`water:mirror`,{ratio:c},e,!1,n);return r.getCustomRenderList=()=>s,r.renderParticles=!0,r.samples=T,r.onBeforeRenderObservable.add(()=>{e.clipPlane=null,e.setTransformMatrix(e.getViewMatrix(),u)}),r},m=e.onBeforeRenderTargetsRenderObservable.add(()=>{h.shown=null;let n=e.activeCamera;if(!n)return;let r=n.globalPosition,l,m=O;for(let[e,{tier:t,blockers:i}]of h.surfaces){if(r.y<=e.position.y||!e.isEnabled())continue;let a=V(e,i,r);a>=m||!n.isInFrustum(e)||(m=a,h.shown=e,l=t())}let g=h.shown?b(l):c;if(g!==c&&(f(),c=g),c<=0&&(h.shown=null),s.length=0,!h.shown){d();return}let _=h.shown.position.y;h.picture??=p(),e.customRenderTargets.includes(h.picture)||e.customRenderTargets.push(h.picture),h.picture.mirrorPlane=new o(0,-1,0,_);let v=x(n.getViewMatrix(),_),y=n.getProjectionMatrix();v.multiplyToRef(y,h.matrix),u=C(y,S(v,_-.05),{halfZ:i.isNDCHalfZRange,reversed:i.useReverseDepthBuffer});let w=a.GetPlanes(h.matrix);for(let n of e.meshes){if(!U(n))continue;let{boundingBox:e,boundingSphere:i}=n.getBoundingInfo(),a=e.maximumWorld.y>_&&i.radiusWorld>(H(n.material)?D:E)*t.Distance(i.centerWorld,r)&&n.isInFrustum(w);(n.alwaysSelectAsActiveMesh||a)&&s.push(n)}}),h={surfaces:new Map,shown:null,matrix:r.Identity(),picture:null,dispose(){e.onBeforeRenderTargetsRenderObservable.remove(m),f(),B.delete(e)}};return B.set(e,h),h}function G(e,t,a){let o=R(a),s=new d(`water:material`,t,{vertexSource:o.vertexSource,fragmentSource:o.fragmentSource},{attributes:[`position`,`depth`],uniforms:[`worldViewProjection`,`world`,`time`,`waves`,`shallowColor`,`deepColor`,`clarity`,`wavePhase`,`blockerCount`,`blockerInverse`,`blockerHalf`,`eye`,`mirrorOn`,`mirrorMatrix`,`ripplePhase`],samplers:[`mirrorPicture`],needAlphaBlending:!0,shaderLanguage:o.shaderLanguage});s.backFaceCulling=!1;let c=e=>new i(e.r,e.g,e.b,e.a);s.setColor4(`shallowColor`,c(e.color)),s.setColor4(`deepColor`,c(e.deepColor)),s.setFloat(`clarity`,e.clarity),s.setFloat(`waves`,e.waves),s.setFloat(`time`,0);let l=u.CreateRGBATexture(new Uint8Array([0,0,0,255]),1,1,t,!1),f=l.getInternalTexture();f&&(f.isReady=!0),s.setTexture(`mirrorPicture`,l),s.setFloat(`mirrorOn`,0);let g=W(t);g.surfaces.set(e.surface,{tier:()=>e.tier(),blockers:e.blockers});let _=new r,v=Array(4*h.length).fill(0),y=e.blockers.slice(0,8),b=[],x=[];for(let e=0;e<8;e+=1){let t=y[e];b.push(t?t.inverse:r.Identity()),x.push(t?new n(t.half.x,t.half.y,t.half.z,0):new n(0,0,0,0))}s.setFloat(`blockerCount`,y.length);let S=new r,C=new Float32Array(128);m(s,t,(e,n)=>{for(let e=0;e<8;e+=1)p(b[e],n,S).copyToArray(C,e*16);e.setMatrices(`blockerInverse`,C);let r=t.activeCamera?.globalPosition??n;e.setFloat3(`eye`,r.x-n.x,r.y-n.y,r.z-n.z),e.setMatrix(`mirrorMatrix`,p(g.matrix,n,_)),M.forEach((e,t)=>{v[t*4]=z(e.k*(n.x*e.x+n.z*e.z))}),e.setArray4(`ripplePhase`,v),e.setFloat4(`wavePhase`,z(n.x*.8),z(n.z*.6),z(n.x*2+n.z*1.7),0)}),s.setArray4(`blockerHalf`,x.flatMap(e=>[e.x,e.y,e.z,e.w]));let w=t.onBeforeDrawPhaseObservable.add(()=>{let t=g.shown===e.surface&&g.picture!==null;s.setFloat(`mirrorOn`,+!!t),s.setTexture(`mirrorPicture`,t?g.picture:l)});return{material:s,setTime(e){s.setFloat(`time`,e)},isReady(){try{return s.isReady()}catch{return!1}},dispose(){t.onBeforeDrawPhaseObservable.remove(w),g.surfaces.delete(e.surface),g.surfaces.size===0&&g.dispose(),s.dispose(),l.dispose()}}}export{w as WATER_SHADER_BLOCKER_MAX,G as createWaterMaterial,R as selectWaterShaderSources};
//# sourceMappingURL=waterChunk-CAaFOaCC.js.map