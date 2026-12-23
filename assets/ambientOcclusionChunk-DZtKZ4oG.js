import{t as e}from"./shaderStore-D-XQlhUT.js";import{t}from"./postProcess.pure-BL5YG0qf.js";import{U as n}from"./index-B_yU6Uqo.js";import{t as r}from"./shaderLanguage-CsgORKnQ.js";import{t as i}from"./depthRenderer.pure-BZ6SkzzW.js";import"./depthRenderer-hJAlWr0N.js";import"./postProcess-B4iOlIzR.js";var a={ratio:.5,radius:.9,gain:4.8,fade:60,samples:12,bias:.15,pictureSamples:4},o=`viewAmbientOcclusionPicture`,s=`viewAmbientOcclusion`,c=`viewAmbientOcclusionCombine`,l=e=>Number.isInteger(e)?`${e}.0`:String(e),u=`
varying vec2 vUV;
uniform sampler2D textureSampler;
void main(void) { gl_FragColor = texture2D(textureSampler, vUV); }
`,d=`
varying vec2 vUV;
uniform highp sampler2D depthSampler;
uniform vec4 lens;
uniform vec3 range;
uniform vec2 texel;
uniform float strength;
vec3 pointAt(vec2 uv) {
  // At the centre of the depth texel it falls in, so a point and its depth agree wherever this pass's own, coarser
  // pixels land: between two texels, a pixel would otherwise read one or the other and draw a seam as a line.
  uv = (floor(uv / texel) + 0.5) * texel;
  float z = texture2D(depthSampler, uv).r;
  return vec3((uv * 2.0 - 1.0 - lens.zw) / lens.xy * z, z);
}
// Sixteen turns, each once in every four by four pixels: what the blur averages, so none of the pattern is left.
float turnAt(vec2 pixel) { return (4.0 * mod(pixel.x + 2.0 * pixel.y, 4.0) + mod(pixel.y, 4.0)) / 16.0; }
void main(void) {
  // This pass draws half the view, so its pixels' middles fall on the line between two depth texels, and rounding
  // would pick either: a pixel and its neighbor could read the same one, leaving the surface no direction there, and
  // whole columns of such pixels show as lines. So everything is measured from the middle of one texel.
  vec2 here = (floor(vUV / texel + 0.25) + 0.5) * texel;
  vec3 p = pointAt(here);
  if (p.z <= 0.0 || p.z >= range.y * 0.999) { gl_FragColor = vec4(1.0); return; }
  vec3 r = pointAt(here + vec2(texel.x, 0.0)), l = pointAt(here - vec2(texel.x, 0.0));
  vec3 u = pointAt(here + vec2(0.0, texel.y)), b = pointAt(here - vec2(0.0, texel.y));
  vec3 dx = abs(r.z - p.z) < abs(p.z - l.z) ? r - p : p - l;
  vec3 dy = abs(u.z - p.z) < abs(p.z - b.z) ? u - p : p - b;
  vec3 n = normalize(cross(dx, dy));
  if (dot(n, p) > 0.0) n = -n;
  float reach = ${l(a.radius)} * lens.y / p.z * 0.5;
  float turn = turnAt(floor(gl_FragCoord.xy)) * 6.2831853;
  float occluded = 0.0;
  for (int i = 0; i < ${a.samples}; i++) {
    float k = (float(i) + 0.5) / ${l(a.samples)};
    float a = turn + float(i) * 2.3999632;
    vec2 at = here + vec2(cos(a), sin(a)) * reach * sqrt(k);
    vec3 q = pointAt(at) - p;
    float d = length(q);
    float rise = max(0.0, dot(n, q) / max(d, 1e-4) - ${l(a.bias)});
    occluded += rise * clamp(1.0 - d / ${l(a.radius*2)}, 0.0, 1.0);
  }
  float ao = clamp(1.0 - occluded / ${l(a.samples)} * ${l(a.gain)} * strength, 0.0, 1.0);
  ao = mix(ao, 1.0, clamp(p.z / range.z, 0.0, 1.0));
  gl_FragColor = vec4(ao, ao, ao, 1.0);
}
`,f=`
varying vec2 vUV;
uniform sampler2D textureSampler;
uniform sampler2D sceneSampler;
uniform highp sampler2D depthSampler;
uniform vec2 aoTexel;
void main(void) {
  float z = texture2D(depthSampler, vUV).r;
  float sum = 0.0;
  float weight = 0.0;
  for (int y = 0; y < 4; y++) {
    for (int x = 0; x < 4; x++) {
      vec2 at = vUV + (vec2(float(x), float(y)) - 1.5) * aoTexel;
      // All that is near in depth, for its distance, counts alike, so a surface seen aslant is blurred as one.
      float w = 1.0001 - smoothstep(0.02 * z, 0.06 * z, abs(texture2D(depthSampler, at).r - z));
      sum += texture2D(textureSampler, at).r * w;
      weight += w;
    }
  }
  vec4 colour = texture2D(sceneSampler, vUV);
  gl_FragColor = vec4(colour.rgb * (sum / weight), colour.a);
}
`,p=`
varying vUV: vec2f;
var textureSamplerSampler: sampler;
var textureSampler: texture_2d<f32>;
@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
  fragmentOutputs.color = textureSampleLevel(textureSampler, textureSamplerSampler, input.vUV, 0.0);
}
`,m=`
varying vUV: vec2f;
var depthSampler: texture_2d<f32>;
uniform lens: vec4f;
uniform range: vec3f;
uniform texel: vec2f;
uniform strength: f32;
fn pointAt(uv: vec2f) -> vec3f {
  // At the centre of the depth texel it falls in, as the GLSL pass does.
  let size = vec2i(textureDimensions(depthSampler, 0));
  let at = clamp(vec2i(floor(uv * vec2f(size))), vec2i(0), size - 1);
  let z = textureLoad(depthSampler, at, 0).r;
  let c = (vec2f(at) + 0.5) / vec2f(size);
  return vec3f((c * 2.0 - 1.0 - uniforms.lens.zw) / uniforms.lens.xy * z, z);
}
// Sixteen turns, each once in every four by four pixels, as the GLSL pass has.
fn turnAt(pixel: vec2f) -> f32 { return (4.0 * ((pixel.x + 2.0 * pixel.y) % 4.0) + (pixel.y % 4.0)) / 16.0; }
@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
  // Measured from the middle of one depth texel, as the GLSL pass does.
  let here = (floor(input.vUV / uniforms.texel + 0.25) + 0.5) * uniforms.texel;
  let p = pointAt(here);
  if (p.z <= 0.0 || p.z >= uniforms.range.y * 0.999) {
    fragmentOutputs.color = vec4f(1.0);
    return fragmentOutputs;
  }
  let r = pointAt(here + vec2f(uniforms.texel.x, 0.0));
  let l = pointAt(here - vec2f(uniforms.texel.x, 0.0));
  let u = pointAt(here + vec2f(0.0, uniforms.texel.y));
  let b = pointAt(here - vec2f(0.0, uniforms.texel.y));
  var dx = p - l;
  if (abs(r.z - p.z) < abs(p.z - l.z)) { dx = r - p; }
  var dy = p - b;
  if (abs(u.z - p.z) < abs(p.z - b.z)) { dy = u - p; }
  var n = normalize(cross(dx, dy));
  if (dot(n, p) > 0.0) { n = -n; }
  let reach = ${l(a.radius)} * uniforms.lens.y / p.z * 0.5;
  let turn = turnAt(floor(fragmentInputs.position.xy)) * 6.2831853;
  var occluded = 0.0;
  for (var i = 0; i < ${a.samples}; i++) {
    let k = (f32(i) + 0.5) / ${l(a.samples)};
    let a = turn + f32(i) * 2.3999632;
    let at = here + vec2f(cos(a), sin(a)) * reach * sqrt(k);
    let q = pointAt(at) - p;
    let d = length(q);
    let rise = max(0.0, dot(n, q) / max(d, 1e-4) - ${l(a.bias)});
    occluded += rise * clamp(1.0 - d / ${l(a.radius*2)}, 0.0, 1.0);
  }
  var ao = clamp(1.0 - occluded / ${l(a.samples)} * ${l(a.gain)} * uniforms.strength, 0.0, 1.0);
  ao = mix(ao, 1.0, clamp(p.z / uniforms.range.z, 0.0, 1.0));
  fragmentOutputs.color = vec4f(ao, ao, ao, 1.0);
}
`,h=`
varying vUV: vec2f;
var textureSamplerSampler: sampler;
var textureSampler: texture_2d<f32>;
var sceneSamplerSampler: sampler;
var sceneSampler: texture_2d<f32>;
var depthSampler: texture_2d<f32>;
uniform aoTexel: vec2f;
fn depthAt(uv: vec2f) -> f32 {
  let size = vec2i(textureDimensions(depthSampler, 0));
  return textureLoad(depthSampler, clamp(vec2i(uv * vec2f(size)), vec2i(0), size - 1), 0).r;
}
@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
  let z = depthAt(input.vUV);
  var sum = 0.0;
  var weight = 0.0;
  for (var y = 0; y < 4; y++) {
    for (var x = 0; x < 4; x++) {
      let at = input.vUV + (vec2f(f32(x), f32(y)) - 1.5) * uniforms.aoTexel;
      let w = 1.0001 - smoothstep(0.02 * z, 0.06 * z, abs(depthAt(at) - z));
      sum += textureSampleLevel(textureSampler, textureSamplerSampler, at, 0.0).r * w;
      weight += w;
    }
  }
  let colour = textureSampleLevel(sceneSampler, sceneSamplerSampler, input.vUV, 0.0);
  fragmentOutputs.color = vec4f(colour.rgb * (sum / weight), colour.a);
}
`;function g(l,g,_={}){let v=l.getEngine(),y=_.engineKind===`webgpu`,b=y?r.WGSL:r.GLSL,x=y?e.ShadersStoreWGSL:e.ShadersStore;x[`${o}PixelShader`]??=y?p:u,x[`${s}PixelShader`]??=y?m:d,x[`${c}PixelShader`]??=y?h:f;let S=v.getCaps().textureFloatRender?n.TEXTURETYPE_FLOAT:n.TEXTURETYPE_HALF_FLOAT,C=new i(l,S,g,!1,n.TEXTURE_NEAREST_SAMPLINGMODE,!0,`view-ambient-occlusion-depth`),w=C.getDepthMap();l.customRenderTargets.push(w);let T=new t(o,o,{camera:g,engine:v,size:1,samplingMode:n.TEXTURE_BILINEAR_SAMPLINGMODE,textureType:n.TEXTURETYPE_HALF_FLOAT,shaderLanguage:b}),E=Math.max(1,Math.min(a.pictureSamples,v.getCaps().maxMSAASamples??1)),D=new t(s,s,{camera:g,engine:v,size:a.ratio,uniforms:[`lens`,`range`,`texel`,`strength`],samplers:[`depthSampler`],samplingMode:n.TEXTURE_BILINEAR_SAMPLINGMODE,shaderLanguage:b}),O=new t(c,c,{camera:g,engine:v,size:a.ratio,uniforms:[`aoTexel`],samplers:[`sceneSampler`,`depthSampler`],samplingMode:n.TEXTURE_BILINEAR_SAMPLINGMODE,shaderLanguage:b});D.onApplyObservable.add(e=>{let t=g.getProjectionMatrix();e.setTexture(`depthSampler`,w),e.setFloat4(`lens`,t.m[0],t.m[5],t.m[8],t.m[9]),e.setFloat3(`range`,g.minZ,g.maxZ,a.fade),e.setFloat2(`texel`,1/Math.max(1,w.getSize().width),1/Math.max(1,w.getSize().height)),e.setFloat(`strength`,_.strength?.()??.25)}),O.onApplyObservable.add(e=>{e.setTextureFromPostProcess(`sceneSampler`,T),e.setTexture(`depthSampler`,w),e.setFloat2(`aoTexel`,1/Math.max(1,O.width),1/Math.max(1,O.height))});let k=[T,D,O],A=()=>g._postProcesses.filter(e=>e!==null),j=()=>{let e=A(),t=e.indexOf(T);if(t>=0&&e.slice(t).some(e=>!k.includes(e))){for(let e of k)g.detachPostProcess(e);for(let e of k)g.attachPostProcess(e)}let n=A()[0]===T?E:1;T.samples!==n&&(T.samples=n)};j();let M=l.onBeforeCameraRenderObservable.add(e=>{e===g&&j()});return{dispose(){l.onBeforeCameraRenderObservable.remove(M),O.dispose(g),D.dispose(g),T.dispose(g);let e=l.customRenderTargets.indexOf(w);e>=0&&l.customRenderTargets.splice(e,1),C.dispose()}}}export{a as AMBIENT_OCCLUSION,g as createAmbientOcclusion};
//# sourceMappingURL=ambientOcclusionChunk-DZtKZ4oG.js.map