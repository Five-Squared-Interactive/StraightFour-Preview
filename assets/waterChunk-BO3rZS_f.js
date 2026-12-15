import{s as e,t}from"./math.vector.pure-fvrN3Uzg.js";import{n}from"./math.color.pure-HuMj10qI.js";import"./index-2gjn1S8v.js";import{n as r}from"./shaderMaterial.pure-DrMt5jCc.js";import{t as i}from"./shaderLanguage-CsgORKnQ.js";import"./shaderMaterial-C52suHRi.js";import{r as a,t as o}from"./drawOrigin-VP1vzPH2.js";var s=8,c=`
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
}`,l=`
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
void main(void) {
  for (int i = 0; i < 8; i++) {
    if (float(i) < blockerCount) {
      vec3 l = (blockerInverse[i] * vec4(vWorldPos, 1.0)).xyz;
      if (all(lessThanEqual(abs(l), blockerHalf[i].xyz))) discard;
    }
  }
  float t = clarity > 0.0 ? clamp(vDepth / clarity, 0.0, 1.0) : 1.0;
  vec4 col = mix(shallowColor, deepColor, t);
  col.rgb += 0.04 * waves * sin(vWorldPos.x * 2.0 + vWorldPos.z * 1.7 + wavePhase.z + time * 2.0);
  gl_FragColor = col;
}`,u=`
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
}`,d=`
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
  let shimmer: f32 = 0.04 * uniforms.waves * sin(input.vWorldPos.x * 2.0 + input.vWorldPos.z * 1.7 + uniforms.wavePhase.z + uniforms.time * 2.0);
  col = vec4f(col.rgb + vec3f(shimmer), col.a);
  fragmentOutputs.color = col;
}`;function f(e){return e===`webgpu`?{shaderLanguage:i.WGSL,vertexSource:u,fragmentSource:d}:{shaderLanguage:i.GLSL,vertexSource:c,fragmentSource:l}}function p(e){let t=e%(2*Math.PI);return t<0?t+2*Math.PI:t}function m(i,s,c){let l=f(c),u=new r(`water:material`,s,{vertexSource:l.vertexSource,fragmentSource:l.fragmentSource},{attributes:[`position`,`depth`],uniforms:[`worldViewProjection`,`world`,`time`,`waves`,`shallowColor`,`deepColor`,`clarity`,`wavePhase`,`blockerCount`,`blockerInverse`,`blockerHalf`],needAlphaBlending:!0,shaderLanguage:l.shaderLanguage});u.backFaceCulling=!1;let d=e=>new n(e.r,e.g,e.b,e.a);u.setColor4(`shallowColor`,d(i.color)),u.setColor4(`deepColor`,d(i.deepColor)),u.setFloat(`clarity`,i.clarity),u.setFloat(`waves`,i.waves),u.setFloat(`time`,0);let m=i.blockers.slice(0,8),h=[],g=[];for(let n=0;n<8;n+=1){let r=m[n];h.push(r?r.inverse:t.Identity()),g.push(r?new e(r.half.x,r.half.y,r.half.z,0):new e(0,0,0,0))}u.setFloat(`blockerCount`,m.length);let _=new t,v=new Float32Array(128);return o(u,s,(e,t)=>{for(let e=0;e<8;e+=1)a(h[e],t,_).copyToArray(v,e*16);e.setMatrices(`blockerInverse`,v),e.setFloat4(`wavePhase`,p(t.x*.8),p(t.z*.6),p(t.x*2+t.z*1.7),0)}),u.setArray4(`blockerHalf`,g.flatMap(e=>[e.x,e.y,e.z,e.w])),{material:u,setTime(e){u.setFloat(`time`,e)},isReady(){try{return u.isReady()}catch{return!1}},dispose(){u.dispose()}}}export{s as WATER_SHADER_BLOCKER_MAX,m as createWaterMaterial,f as selectWaterShaderSources};
//# sourceMappingURL=waterChunk-BO3rZS_f.js.map