import{o as e}from"./math.vector.pure-fvrN3Uzg.js";import{t}from"./math.color.pure-HuMj10qI.js";import{n}from"./texture.pure-1CFFpn12.js";import{H as r,wt as i}from"./index-gz5PSGOp.js";import{t as a}from"./rawTexture-DGSEBHye.js";import{n as o}from"./shaderMaterial.pure-DMvIMFr3.js";import{t as s}from"./shaderLanguage-CsgORKnQ.js";import"./shaderMaterial-DRfyNCP6.js";import{t as c}from"./drawOrigin-VP1vzPH2.js";var l=[`world`,`worldViewProjection`,`eye`,`centre`,`toPlanet`,`sunDirection`,`cloudColor`,`opacity`,`mixShare`,`hazeBeta`,`hazeHeight`,`planetRadius`],u=[`world`,`worldViewProjection`,`eye`,`centre`,`toPlanet`,`sunDirection`,`planetRadius`,`drawnScale`,`strength`],d=10,f=9,p=`
vec2 pictureUv(vec3 d) {
  return vec2(atan(d.z, d.x) * 0.15915494 + 0.5, 0.5 - asin(clamp(d.y, -1.0, 1.0)) * 0.31830989);
}`,m=`
fn pictureUv(d: vec3f) -> vec2f {
  return vec2f(atan2(d.z, d.x) * 0.15915494 + 0.5, 0.5 - asin(clamp(d.y, -1.0, 1.0)) * 0.31830989);
}`,h=`
precision highp float;
attribute vec3 position;
uniform mat4 world;
uniform mat4 worldViewProjection;
varying vec3 vWorld;
void main(void) {
  vWorld = (world * vec4(position, 1.0)).xyz;
  gl_Position = worldViewProjection * vec4(position, 1.0);
}`,g=`
attribute position: vec3f;
uniform world: mat4x4f;
uniform worldViewProjection: mat4x4f;
varying vWorld: vec3f;
@vertex
fn main(input: VertexInputs) -> FragmentInputs {
  vertexOutputs.vWorld = (uniforms.world * vec4f(vertexInputs.position, 1.0)).xyz;
  vertexOutputs.position = uniforms.worldViewProjection * vec4f(vertexInputs.position, 1.0);
}`,_=`
precision highp float;
varying vec3 vWorld;
uniform vec3 eye;
uniform vec3 centre;
uniform mat4 toPlanet;
uniform vec3 sunDirection;
uniform vec3 cloudColor;
uniform float opacity;
uniform float mixShare;
uniform float hazeBeta;
uniform float hazeHeight;
uniform float planetRadius;
uniform sampler2D pictureA;
uniform sampler2D pictureB;
${p}
float pictureBrightness(vec3 c) {
  return dot(c, vec3(0.2126, 0.7152, 0.0722));
}
float cloudHazeDepth(float a0, float a1, float len) {
  if (hazeBeta <= 0.0 || len <= 0.0) return 0.0;
  float u0 = max(a0, 0.0) / hazeHeight;
  float u1 = max(a1, 0.0) / hazeHeight;
  float du = u1 - u0;
  if (abs(du) < 1e-4) return hazeBeta * len * exp(-u0);
  return hazeBeta * len * (exp(-u0) - exp(-u1)) / du;
}
void main(void) {
  if (opacity <= 0.0) discard;
  vec3 up = normalize(vWorld - centre);
  vec3 d = normalize((toPlanet * vec4(up, 0.0)).xyz);
  vec2 uv = pictureUv(d);
  float density = mix(pictureBrightness(texture2D(pictureA, uv).rgb), pictureBrightness(texture2D(pictureB, uv).rgb), mixShare);
  if (density <= 0.001) discard;
  float sunUp = dot(up, normalize(sunDirection));
  float day = smoothstep(-0.1, 0.2, sunUp);
  float warm = 1.0 - smoothstep(0.0, 0.3, sunUp);
  vec3 night = vec3(0.12, 0.13, 0.17);
  vec3 light = (night + (cloudColor - night) * day) * (vec3(1.0) - warm * (vec3(1.0) - vec3(1.0, 0.62, 0.42)));
  float alpha = density * opacity * (0.35 + 0.65 * day);
  float hd = cloudHazeDepth(length(eye - centre) - planetRadius, length(vWorld - centre) - planetRadius, length(vWorld - eye));
  alpha *= exp(-hd * hd * 1.4427);
  gl_FragColor = vec4(light, alpha);
}`,v=`
varying vWorld: vec3f;
uniform eye: vec3f;
uniform centre: vec3f;
uniform toPlanet: mat4x4f;
uniform sunDirection: vec3f;
uniform cloudColor: vec3f;
uniform opacity: f32;
uniform mixShare: f32;
uniform hazeBeta: f32;
uniform hazeHeight: f32;
uniform planetRadius: f32;
var pictureASampler: sampler;
var pictureA: texture_2d<f32>;
var pictureBSampler: sampler;
var pictureB: texture_2d<f32>;
${m}
fn pictureBrightness(c: vec3f) -> f32 {
  return dot(c, vec3f(0.2126, 0.7152, 0.0722));
}
fn cloudHazeDepth(a0: f32, a1: f32, len: f32) -> f32 {
  if (uniforms.hazeBeta <= 0.0 || len <= 0.0) { return 0.0; }
  let u0 = max(a0, 0.0) / uniforms.hazeHeight;
  let u1 = max(a1, 0.0) / uniforms.hazeHeight;
  let du = u1 - u0;
  if (abs(du) < 1e-4) { return uniforms.hazeBeta * len * exp(-u0); }
  return uniforms.hazeBeta * len * (exp(-u0) - exp(-u1)) / du;
}
@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
  if (uniforms.opacity <= 0.0) { discard; }
  let up = normalize(input.vWorld - uniforms.centre);
  let d = normalize((uniforms.toPlanet * vec4f(up, 0.0)).xyz);
  let uv = pictureUv(d);
  let density = mix(pictureBrightness(textureSampleLevel(pictureA, pictureASampler, uv, 0.0).rgb), pictureBrightness(textureSampleLevel(pictureB, pictureBSampler, uv, 0.0).rgb), uniforms.mixShare);
  if (density <= 0.001) { discard; }
  let sunUp = dot(up, normalize(uniforms.sunDirection));
  let day = smoothstep(-0.1, 0.2, sunUp);
  let warm = 1.0 - smoothstep(0.0, 0.3, sunUp);
  let night = vec3f(0.12, 0.13, 0.17);
  let light = (night + (uniforms.cloudColor - night) * day) * (vec3f(1.0) - warm * (vec3f(1.0) - vec3f(1.0, 0.62, 0.42)));
  var alpha = density * uniforms.opacity * (0.35 + 0.65 * day);
  let hd = cloudHazeDepth(length(uniforms.eye - uniforms.centre) - uniforms.planetRadius, length(input.vWorld - uniforms.centre) - uniforms.planetRadius, length(input.vWorld - uniforms.eye));
  alpha *= exp(-hd * hd * 1.4427);
  fragmentOutputs.color = vec4f(light, alpha);
}`,y=`
precision highp float;
varying vec3 vWorld;
uniform vec3 eye;
uniform vec3 centre;
uniform mat4 toPlanet;
uniform vec3 sunDirection;
uniform float planetRadius;
uniform float drawnScale;
uniform float strength;
uniform sampler2D picture;
${p}
void main(void) {
  if (strength <= 0.0) discard;
  // The eye from the centre at the planet's own size, and the line from it through this point of the sphere.
  vec3 o = eye - centre;
  vec3 dir = normalize((vWorld - centre) / drawnScale - o);
  float b = dot(o, dir);
  float h = b * b - (dot(o, o) - planetRadius * planetRadius);
  if (h < 0.0 || b > 0.0) discard;
  vec3 up = normalize(o + (-b - sqrt(h)) * dir);
  float sunUp = dot(up, normalize(sunDirection));
  float x = clamp(-sunUp / 0.104528, 0.0, 1.0);
  float share = x * x * (3.0 - 2.0 * x) * strength;
  if (share <= 0.0) discard;
  vec3 d = normalize((toPlanet * vec4(up, 0.0)).xyz);
  gl_FragColor = vec4(texture2D(picture, pictureUv(d)).rgb * share, 1.0);
}`,b=`
varying vWorld: vec3f;
uniform eye: vec3f;
uniform centre: vec3f;
uniform toPlanet: mat4x4f;
uniform sunDirection: vec3f;
uniform planetRadius: f32;
uniform drawnScale: f32;
uniform strength: f32;
var pictureSampler: sampler;
var picture: texture_2d<f32>;
${m}
@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
  if (uniforms.strength <= 0.0) { discard; }
  let o = uniforms.eye - uniforms.centre;
  let dir = normalize((input.vWorld - uniforms.centre) / uniforms.drawnScale - o);
  let b = dot(o, dir);
  let h = b * b - (dot(o, o) - uniforms.planetRadius * uniforms.planetRadius);
  if (h < 0.0 || b > 0.0) { discard; }
  let up = normalize(o + (-b - sqrt(h)) * dir);
  let sunUp = dot(up, normalize(uniforms.sunDirection));
  let x = clamp(-sunUp / 0.104528, 0.0, 1.0);
  let share = x * x * (3.0 - 2.0 * x) * uniforms.strength;
  if (share <= 0.0) { discard; }
  let d = normalize((uniforms.toPlanet * vec4f(up, 0.0)).xyz);
  fragmentOutputs.color = vec4f(textureSampleLevel(picture, pictureSampler, pictureUv(d), 0.0).rgb * share, 1.0);
}`;function x(e,t){let n=t===`webgpu`,r=e===`cloud-map`?n?v:_:n?b:y;return{shaderLanguage:n?s.WGSL:s.GLSL,vertexSource:n?g:h,fragmentSource:r}}async function S(e,t,n){let r=await createImageBitmap(new Blob([e]),{resizeWidth:t,resizeHeight:n,resizeQuality:`medium`,premultiplyAlpha:`none`,colorSpaceConversion:`none`});try{let e=new OffscreenCanvas(t,n).getContext(`2d`);if(!e)throw Error(`no canvas to read the picture with`);return e.drawImage(r,0,0,t,n),{width:t,height:n,data:e.getImageData(0,0,t,n).data}}finally{r.close()}}function C(e,t){let i=t.data instanceof Uint8Array?t.data:new Uint8Array(t.data.buffer,t.data.byteOffset,t.data.byteLength),o=a.CreateRGBATexture(i,t.width,t.height,e,!1,!1,r.TEXTURE_BILINEAR_SAMPLINGMODE);return o.wrapU=n.WRAP_ADDRESSMODE,o.wrapV=n.CLAMP_ADDRESSMODE,o}function w(n,r,a){let s=x(`cloud-map`,a.engineKind),u=i(`cloud-map`,{diameter:2,segments:192},n);u.isPickable=!1,u.applyFog=!1,u.alphaIndex=d;let f=new o(`cloud-map`,n,{vertexSource:s.vertexSource,fragmentSource:s.fragmentSource},{attributes:[`position`],uniforms:[...l],samplers:[`pictureA`,`pictureB`],needAlphaBlending:!0,shaderLanguage:s.shaderLanguage});f.backFaceCulling=!1,f.disableDepthWrite=!0,u.material=f;let p=r.radius,m=1,h=1,g=!1,_=!0,v=e=>{p=e.radius,u.scaling.setAll(p),m=e.opacity,f.setFloat(`opacity`,m*h),f.setColor3(`cloudColor`,new t(...e.color))};v(r),f.setFloat(`mixShare`,0),u.setEnabled(!1);let y={eye:new e,centre:new e};return c(f,n,(e,t)=>{e.setFloat3(`eye`,y.eye.x-t.x,y.eye.y-t.y,y.eye.z-t.z),e.setFloat3(`centre`,y.centre.x-t.x,y.centre.y-t.y,y.centre.z-t.z)}),{setLayer:v,setPictures(e){g=e!==null,e&&(f.setTexture(`pictureA`,e.a),f.setTexture(`pictureB`,e.b),f.setFloat(`mixShare`,Math.max(0,Math.min(1,e.mix)))),u.setEnabled(g&&_)},update(e,t,n,r,i,a,o=1,s){o!==h&&(h=o,f.setFloat(`opacity`,m*h)),u.position.copyFrom(s?.centre??t),u.scaling.setAll(p*(s?.scale??1)),y.eye.copyFrom(e),y.centre.copyFrom(t),f.setMatrix(`toPlanet`,n),f.setVector3(`sunDirection`,r),f.setFloat(`hazeBeta`,a.beta),f.setFloat(`hazeHeight`,a.height),f.setFloat(`planetRadius`,a.planetRadius)},isReady:()=>!g||f.isReady(u),setGroup(e){u.renderingGroupId=e},setOutside(e){f.backFaceCulling=e,f.zOffsetUnits=e?-64:0},setEnabled(e){_=e,u.setEnabled(g&&_)},dispose(){u.dispose(!1,!1),f.dispose()}}}function T(t,n){let a=x(`night-lights`,n.engineKind),s=i(`night-lights`,{diameter:2,segments:96},t);s.isPickable=!1,s.applyFog=!1,s.alphaIndex=f,s.scaling.setAll(n.carrierRadius);let l=new o(`night-lights`,t,{vertexSource:a.vertexSource,fragmentSource:a.fragmentSource},{attributes:[`position`],uniforms:[...u],samplers:[`picture`],needAlphaBlending:!0,shaderLanguage:a.shaderLanguage});l.alphaMode=r.ALPHA_ADD,l.backFaceCulling=!0,l.disableDepthWrite=!0,l.setFloat(`planetRadius`,n.planetRadius),l.setFloat(`drawnScale`,1),l.setFloat(`strength`,0),s.material=l,s.setEnabled(!1);let d=!1,p=!0,m=0,h={eye:new e,centre:new e};c(l,t,(e,t)=>{e.setFloat3(`eye`,h.eye.x-t.x,h.eye.y-t.y,h.eye.z-t.z),e.setFloat3(`centre`,h.centre.x-t.x,h.centre.y-t.y,h.centre.z-t.z)});let g=()=>s.setEnabled(d&&p&&m>0);return{setPicture(e){d=e!==null,e&&l.setTexture(`picture`,e),g()},update(t,r,i,a,o){let c=o?.scale??1;s.position.copyFrom(o?.centre??r),s.scaling.setAll(n.carrierRadius*c),h.eye.copyFrom(t),h.centre.copyFrom(r),m=E(e.Distance(t,r),n.planetRadius,n.carrierRadius),l.setFloat(`strength`,m),l.setFloat(`drawnScale`,c),l.setMatrix(`toPlanet`,i),l.setVector3(`sunDirection`,a),g()},setGroup(e){s.renderingGroupId=e},setOutside(e){l.zOffsetUnits=e?-64:0},setEnabled(e){p=e,g()},dispose(){s.dispose(!1,!1),l.dispose()}}}function E(e,t,n){let r=n-t;return r>0?Math.max(0,Math.min(1,(e-n)/r)):+(e>n)}export{l as CLOUD_MAP_UNIFORMS,u as NIGHT_LIGHTS_UNIFORMS,w as createCloudMap,T as createNightLights,S as decodePicture,E as nightLightsStrength,x as selectPictureShaderSources,C as uploadPicture};
//# sourceMappingURL=picturesChunk-CavRHe0E.js.map