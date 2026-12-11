import{a as e,o as t,t as n}from"./math.vector.pure-fvrN3Uzg.js";import{n as r}from"./math.color.pure-HuMj10qI.js";import{n as i}from"./renderTargetTexture.pure-q0vgXxZq.js";import{L as a,bt as o}from"./index-CAbNgQaL.js";import{n as s}from"./shaderMaterial.pure-CxeqxOrh.js";import"./renderTargetTexture-B_y4yMiG.js";import{t as c}from"./shaderLanguage-CsgORKnQ.js";import"./shaderMaterial-CY1vYIRN.js";import{i as l,r as u}from"./fogMaths-C4jAUITW.js";import{t as d}from"./depthRenderer.pure-CaiYCegY.js";import"./depthRenderer-BX16AVoe.js";var f=12,p={box:0,sphere:1,cylinder:2,cone:3},m=`
precision highp float;
attribute vec3 position;
uniform mat4 worldViewProjection;
uniform mat4 world;
varying vec3 vWorldPos;
void main(void) {
  vWorldPos = (world * vec4(position, 1.0)).xyz;
  gl_Position = worldViewProjection * vec4(position, 1.0);
}`,h=`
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
}`,g=`
attribute position: vec3f;
uniform worldViewProjection: mat4x4f;
uniform world: mat4x4f;
varying vWorldPos: vec3f;
@vertex
fn main(input: VertexInputs) -> FragmentInputs {
  vertexOutputs.vWorldPos = (uniforms.world * vec4f(vertexInputs.position, 1.0)).xyz;
  vertexOutputs.position = uniforms.worldViewProjection * vec4f(vertexInputs.position, 1.0);
}`,_=`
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
}`;function v(e){return e===`webgpu`?{shaderLanguage:c.WGSL,vertexSource:g,fragmentSource:_}:{shaderLanguage:c.GLSL,vertexSource:m,fragmentSource:h}}function y(e){let t=e.ambientColor.r*.3+e.ambientColor.g*.59+e.ambientColor.b*.11;for(let n of e.lights){if(!n.isEnabled())continue;let e=n.diffuse;t+=n.intensity*(e.r*.3+e.g*.59+e.b*.11)}return Math.min(1,t)}function b(c,u,f,m=8){let h=v(f),g=c.getEngine(),_=g.getCaps().textureHalfFloatRender?a.TEXTURETYPE_HALF_FLOAT:a.TEXTURETYPE_FLOAT,b={width:g.getRenderWidth(),height:g.getRenderHeight()},x=new i(`fog-volumes-depth`,b,c,{generateMipMaps:!1,doNotChangeAspectRatio:!0,type:_,samplingMode:a.TEXTURE_NEAREST_SAMPLINGMODE,generateDepthBuffer:!0}),S=new d(c,_,u,!1,a.TEXTURE_NEAREST_SAMPLINGMODE,!0,`fog-volumes-depth`,x),C=[],w=-1;x.getCustomRenderList=(e,t,n)=>{let r=c.getFrameId();if(r===w)return C;w=r,C.length=0;for(let e=0;e<n;e++){let n=t?.[e];n?.material&&!n.material.needAlphaBlending()&&C.push(n)}return C};let T=!1,E=e=>{e!==T&&(T=e,e?c.customRenderTargets.unshift(x):c.customRenderTargets.splice(c.customRenderTargets.indexOf(x),1))},D=[],O=Math.max(0,Math.floor(m)),k=0,A=new n,j=new e;return{add(e,t){let n=o(`fog-volume:${D.length}`,{size:1},c);n.parent=t,n.isPickable=!1,n.checkCollisions=!1;let i=new s(`fog-volume:${D.length}`,c,{vertexSource:h.vertexSource,fragmentSource:h.fragmentSource},{attributes:[`position`],uniforms:[`worldViewProjection`,`world`,`eye`,`toLocal`,`shape`,`density`,`falloff`,`color`,`glow`,`light`,`screenSize`,`camForward`,`camFar`],samplers:[`sceneDepth`],needAlphaBlending:!0,shaderLanguage:h.shaderLanguage});i.backFaceCulling=!0,i.cullBackFaces=!1,i.disableDepthWrite=!0,i.depthFunction=a.ALWAYS,i.alphaMode=a.ALPHA_COMBINE,i.setFloat(`shape`,p[e.shape]),i.setFloat(`density`,e.density),i.setFloat(`falloff`,e.falloff),i.setColor4(`color`,new r(e.color.r,e.color.g,e.color.b,e.color.a)),i.setFloat(`glow`,e.glow),i.setTexture(`sceneDepth`,x),n.material=i,D.push({mesh:n,material:i})},setCap(e){O=Math.max(0,Math.floor(e))},update(){let e=u.globalPosition,n=new Set(l(D.map(e=>e.mesh.getAbsolutePosition()),e,O));k=0;let r=u.getDirection(t.Forward());j.set(g.getRenderWidth(),g.getRenderHeight());let i=y(c);D.forEach((t,a)=>{let o=n.has(a);t.mesh.isVisible=o,!(!o||!t.mesh.isEnabled())&&(k+=1,t.mesh.computeWorldMatrix(!0).invertToRef(A),t.material.setVector3(`eye`,e),t.material.setMatrix(`toLocal`,A),t.material.setVector3(`camForward`,r),t.material.setFloat(`camFar`,u.maxZ),t.material.setVector2(`screenSize`,j),t.material.setFloat(`light`,i))}),(x.getRenderWidth()!==j.x||x.getRenderHeight()!==j.y)&&x.resize({width:j.x,height:j.y}),E(k>0)},counts(){return{placed:D.length,drawn:k}},dispose(){E(!1);for(let e of D)e.material.dispose(),e.mesh.dispose();D.length=0,S.dispose(),x.dispose()}}}export{f as FOG_VOLUME_STEPS,b as createFogVolumeLayer,v as selectFogVolumeShaderSources};
//# sourceMappingURL=fogVolumeChunk-CN7Mymlz.js.map