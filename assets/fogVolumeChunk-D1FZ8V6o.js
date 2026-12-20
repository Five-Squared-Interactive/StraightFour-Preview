import{a as e,o as t,t as n}from"./math.vector.pure-fvrN3Uzg.js";import{n as r}from"./math.color.pure-HuMj10qI.js";import{n as i}from"./renderTargetTexture.pure-q0vgXxZq.js";import{H as a,Tt as o}from"./index-BmgNflR_.js";import{n as s}from"./shaderMaterial.pure-v9pNjpWT.js";import"./renderTargetTexture-B_y4yMiG.js";import{t as c}from"./shaderLanguage-CsgORKnQ.js";import"./shaderMaterial-CKfJPV43.js";import{i as l,r as u}from"./fogMaths-C4jAUITW.js";import{r as d,t as f}from"./drawOrigin-VP1vzPH2.js";import{t as p}from"./depthRenderer.pure-CwdMtNVt.js";import"./depthRenderer-DUci1lNR.js";var m=12,h={box:0,sphere:1,cylinder:2,cone:3},g=`
precision highp float;
attribute vec3 position;
uniform mat4 worldViewProjection;
uniform mat4 world;
varying vec3 vWorldPos;
void main(void) {
  vWorldPos = (world * vec4(position, 1.0)).xyz;
  gl_Position = worldViewProjection * vec4(position, 1.0);
}`,_=`
precision highp float;
varying vec3 vWorldPos;
uniform vec3 eye;
uniform mat4 toLocal;
uniform float shape;
uniform float density;
uniform float falloff;
uniform vec4 color;
uniform float glow;
uniform float light;
uniform sampler2D sceneDepth;
uniform vec2 screenSize;
uniform vec3 camForward;
uniform float camFar;
float insideness(vec3 p) {
  float ay = 0.5 - abs(p.y);
  float r = length(p.xz);
  if (shape < 0.5) return min(min(0.5 - abs(p.x), ay), 0.5 - abs(p.z)) / 0.5;
  if (shape < 1.5) return (0.5 - length(p)) / 0.5;
  if (shape < 2.5) return min(0.5 - r, ay) / 0.5;
  return min(0.5 * (0.5 - p.y) - r, ay) / 0.5;
}
float share(float ins) {
  if (ins <= 0.0) return 0.0;
  return falloff <= 0.0 ? 1.0 : smoothstep(0.0, falloff, ins);
}
void main(void) {
  vec3 toFace = vWorldPos - eye;
  vec3 d = normalize(toFace);
  vec3 o = (toLocal * vec4(eye, 1.0)).xyz;
  vec3 dl = (toLocal * vec4(d, 0.0)).xyz;
  vec3 safe = sign(dl) * max(abs(dl), vec3(1e-6)) + vec3(equal(dl, vec3(0.0))) * 1e-6;
  vec3 t0 = (vec3(-0.5) - o) / safe;
  vec3 t1 = (vec3(0.5) - o) / safe;
  vec3 tn = min(t0, t1);
  vec3 tf = max(t0, t1);
  float tIn = max(max(max(tn.x, tn.y), tn.z), 0.0);
  float tOut = min(min(tf.x, tf.y), tf.z);
  float z = texture2D(sceneDepth, gl_FragCoord.xy / screenSize).r;
  if (z > 0.0 && z < camFar) tOut = min(tOut, z / max(dot(d, camForward), 1e-4));
  if (tOut <= tIn) discard;
  float dt = (tOut - tIn) / 12.0;
  float sum = 0.0;
  for (int i = 0; i < 12; i++) {
    sum += share(insideness(o + dl * (tIn + (float(i) + 0.5) * dt)));
  }
  float a = 1.0 - exp(-density * ${u.toFixed(7)} * sum * dt);
  gl_FragColor = vec4(color.rgb * (light * (1.0 - glow) + glow), a * color.a);
}`,v=`
attribute position: vec3f;
uniform worldViewProjection: mat4x4f;
uniform world: mat4x4f;
varying vWorldPos: vec3f;
@vertex
fn main(input: VertexInputs) -> FragmentInputs {
  vertexOutputs.vWorldPos = (uniforms.world * vec4f(vertexInputs.position, 1.0)).xyz;
  vertexOutputs.position = uniforms.worldViewProjection * vec4f(vertexInputs.position, 1.0);
}`,y=`
varying vWorldPos: vec3f;
uniform eye: vec3f;
uniform toLocal: mat4x4f;
uniform shape: f32;
uniform density: f32;
uniform falloff: f32;
uniform color: vec4f;
uniform glow: f32;
uniform light: f32;
var sceneDepthSampler: sampler;
var sceneDepth: texture_2d<f32>;
uniform screenSize: vec2f;
uniform camForward: vec3f;
uniform camFar: f32;
fn insideness(p: vec3f) -> f32 {
  let ay = 0.5 - abs(p.y);
  let r = length(p.xz);
  if (uniforms.shape < 0.5) { return min(min(0.5 - abs(p.x), ay), 0.5 - abs(p.z)) / 0.5; }
  if (uniforms.shape < 1.5) { return (0.5 - length(p)) / 0.5; }
  if (uniforms.shape < 2.5) { return min(0.5 - r, ay) / 0.5; }
  return min(0.5 * (0.5 - p.y) - r, ay) / 0.5;
}
fn share(ins: f32) -> f32 {
  if (ins <= 0.0) { return 0.0; }
  if (uniforms.falloff <= 0.0) { return 1.0; }
  return smoothstep(0.0, uniforms.falloff, ins);
}
@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
  let d = normalize(input.vWorldPos - uniforms.eye);
  let o = (uniforms.toLocal * vec4f(uniforms.eye, 1.0)).xyz;
  let dl = (uniforms.toLocal * vec4f(d, 0.0)).xyz;
  let safe = select(dl, vec3f(1e-6), abs(dl) < vec3f(1e-6));
  let t0 = (vec3f(-0.5) - o) / safe;
  let t1 = (vec3f(0.5) - o) / safe;
  let tn = min(t0, t1);
  let tf = max(t0, t1);
  let tIn = max(max(max(tn.x, tn.y), tn.z), 0.0);
  var tOut = min(min(tf.x, tf.y), tf.z);
  let z = textureSampleLevel(sceneDepth, sceneDepthSampler, fragmentInputs.position.xy / uniforms.screenSize, 0.0).r;
  if (z > 0.0 && z < uniforms.camFar) { tOut = min(tOut, z / max(dot(d, uniforms.camForward), 1e-4)); }
  if (tOut <= tIn) { discard; }
  let dt = (tOut - tIn) / 12.0;
  var sum = 0.0;
  for (var i: i32 = 0; i < 12; i++) {
    sum = sum + share(insideness(o + dl * (tIn + (f32(i) + 0.5) * dt)));
  }
  let a = 1.0 - exp(-uniforms.density * ${u.toFixed(7)} * sum * dt);
  fragmentOutputs.color = vec4f(uniforms.color.rgb * (uniforms.light * (1.0 - uniforms.glow) + uniforms.glow), a * uniforms.color.a);
}`;function b(e){return e===`webgpu`?{shaderLanguage:c.WGSL,vertexSource:v,fragmentSource:y}:{shaderLanguage:c.GLSL,vertexSource:g,fragmentSource:_}}function x(e){let t=e.ambientColor.r*.3+e.ambientColor.g*.59+e.ambientColor.b*.11;for(let n of e.lights){if(!n.isEnabled())continue;let e=n.diffuse;t+=n.intensity*(e.r*.3+e.g*.59+e.b*.11)}return Math.min(1,t)}function S(c,u,m,g=8){let _=b(m),v=c.getEngine(),y=v.getCaps().textureHalfFloatRender?a.TEXTURETYPE_HALF_FLOAT:a.TEXTURETYPE_FLOAT,S={width:v.getRenderWidth(),height:v.getRenderHeight()},C=new i(`fog-volumes-depth`,S,c,{generateMipMaps:!1,doNotChangeAspectRatio:!0,type:y,samplingMode:a.TEXTURE_NEAREST_SAMPLINGMODE,generateDepthBuffer:!0}),w=new p(c,y,u,!1,a.TEXTURE_NEAREST_SAMPLINGMODE,!0,`fog-volumes-depth`,C),T=[],E=-1;C.getCustomRenderList=(e,t,n)=>{let r=c.getFrameId();if(r===E)return T;E=r,T.length=0;for(let e=0;e<n;e++){let n=t?.[e];n?.material&&!n.material.needAlphaBlending()&&T.push(n)}return T};let D=!1,O=e=>{e!==D&&(D=e,e?c.customRenderTargets.unshift(C):c.customRenderTargets.splice(c.customRenderTargets.indexOf(C),1))},k=[],A=Math.max(0,Math.floor(g)),j=0,M=new e;return{add(e,t){let i=o(`fog-volume:${k.length}`,{size:1},c);i.parent=t,i.isPickable=!1,i.checkCollisions=!1;let l=new s(`fog-volume:${k.length}`,c,{vertexSource:_.vertexSource,fragmentSource:_.fragmentSource},{attributes:[`position`],uniforms:[`worldViewProjection`,`world`,`eye`,`toLocal`,`shape`,`density`,`falloff`,`color`,`glow`,`light`,`screenSize`,`camForward`,`camFar`],samplers:[`sceneDepth`],needAlphaBlending:!0,shaderLanguage:_.shaderLanguage});l.backFaceCulling=!0,l.cullBackFaces=!1,l.disableDepthWrite=!0,l.depthFunction=a.ALWAYS,l.alphaMode=a.ALPHA_COMBINE,l.setFloat(`shape`,h[e.shape]),l.setFloat(`density`,e.density),l.setFloat(`falloff`,e.falloff),l.setColor4(`color`,new r(e.color.r,e.color.g,e.color.b,e.color.a)),l.setFloat(`glow`,e.glow),l.setTexture(`sceneDepth`,C);let p=new n;f(l,c,(e,t)=>{let n=u.globalPosition;e.setFloat3(`eye`,n.x-t.x,n.y-t.y,n.z-t.z),i.getWorldMatrix().invertToRef(p),e.setMatrix(`toLocal`,d(p,t,p))}),i.material=l,k.push({mesh:i,material:l})},setCap(e){A=Math.max(0,Math.floor(e))},update(){let e=u.globalPosition,n=new Set(l(k.map(e=>e.mesh.getAbsolutePosition()),e,A));j=0;let r=u.getDirection(t.Forward());M.set(v.getRenderWidth(),v.getRenderHeight());let i=x(c);k.forEach((e,t)=>{let a=n.has(t);e.mesh.isVisible=a,!(!a||!e.mesh.isEnabled())&&(j+=1,e.mesh.computeWorldMatrix(!0),e.material.setVector3(`camForward`,r),e.material.setFloat(`camFar`,u.maxZ),e.material.setVector2(`screenSize`,M),e.material.setFloat(`light`,i))}),(C.getRenderWidth()!==M.x||C.getRenderHeight()!==M.y)&&C.resize({width:M.x,height:M.y}),O(j>0)},counts(){return{placed:k.length,drawn:j}},dispose(){O(!1);for(let e of k)e.material.dispose(),e.mesh.dispose();k.length=0,w.dispose(),C.dispose()}}}export{m as FOG_VOLUME_STEPS,S as createFogVolumeLayer,b as selectFogVolumeShaderSources};
//# sourceMappingURL=fogVolumeChunk-D1FZ8V6o.js.map