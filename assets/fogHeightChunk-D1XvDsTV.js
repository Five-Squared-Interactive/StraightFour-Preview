import{dn as e}from"./index-CAwvJkBL.js";import"./materialPluginBase-C87UscVP.js";import{t}from"./shaderLanguage-CsgORKnQ.js";import{t as n}from"./materialArrivals-BgDToscV.js";import{n as r,t as i}from"./fogMaths-C4jAUITW.js";import{n as a}from"./drawOrigin-VP1vzPH2.js";var o=`HeightFog`,s=50,c=`#ifdef HEIGHTFOG
uniform vec3 heightFogEye;
uniform vec4 heightFogAir;
uniform vec3 heightFogColor;
uniform float heightFogPatch;
uniform vec2 heightFogShift;
#endif`,l=`#ifdef HEIGHTFOG
uniform heightFogEye: vec3f;
uniform heightFogAir: vec4f;
uniform heightFogColor: vec3f;
uniform heightFogPatch: f32;
uniform heightFogShift: vec2f;
#endif`,u=`#ifdef HEIGHTFOG
float heightFogGathered(float k, float h, float f, float y) {
  return y <= f ? k * (y - f) : k * h * (1.0 - exp(-(y - f) / h));
}
float heightFogHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float heightFogNoise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(heightFogHash(i), heightFogHash(i + vec2(1.0, 0.0)), f.x), mix(heightFogHash(i + vec2(0.0, 1.0)), heightFogHash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float heightFogThickness(vec3 p) {
  float len = length(p - heightFogEye);
  float k = heightFogAir.x * mix(1.0, smoothstep(0.35, 0.65, heightFogNoise((p.xz + heightFogShift) / ${50 .toFixed(1)})), heightFogPatch);
  float h = heightFogAir.y;
  float f = heightFogAir.z;
  float t;
  if (h <= 0.0) { t = k * len; }
  else {
    float rise = p.y - heightFogEye.y;
    if (abs(rise) < 1e-4) { t = (heightFogEye.y <= f ? k : k * exp(-(heightFogEye.y - f) / h)) * len; }
    else { t = len * (heightFogGathered(k, h, f, p.y) - heightFogGathered(k, h, f, heightFogEye.y)) / rise; }
  }
  return t + heightFogAir.w * len;
}
#endif`,d=`#ifdef HEIGHTFOG
fn heightFogGathered(k: f32, h: f32, f: f32, y: f32) -> f32 {
  if (y <= f) { return k * (y - f); }
  return k * h * (1.0 - exp(-(y - f) / h));
}
fn heightFogHash(p: vec2f) -> f32 { return fract(sin(dot(p, vec2f(127.1, 311.7))) * 43758.5453); }
fn heightFogNoise(p: vec2f) -> f32 {
  let i = floor(p); var f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(heightFogHash(i), heightFogHash(i + vec2f(1.0, 0.0)), f.x), mix(heightFogHash(i + vec2f(0.0, 1.0)), heightFogHash(i + vec2f(1.0, 1.0)), f.x), f.y);
}
fn heightFogThickness(p: vec3f) -> f32 {
  let len = length(p - uniforms.heightFogEye);
  let k = uniforms.heightFogAir.x * mix(1.0, smoothstep(0.35, 0.65, heightFogNoise((p.xz + uniforms.heightFogShift) / ${50 .toFixed(1)})), uniforms.heightFogPatch);
  let h = uniforms.heightFogAir.y;
  let f = uniforms.heightFogAir.z;
  var t: f32;
  if (h <= 0.0) { t = k * len; }
  else {
    let rise = p.y - uniforms.heightFogEye.y;
    if (abs(rise) < 1e-4) {
      var at = k;
      if (uniforms.heightFogEye.y > f) { at = k * exp(-(uniforms.heightFogEye.y - f) / h); }
      t = at * len;
    } else { t = len * (heightFogGathered(k, h, f, p.y) - heightFogGathered(k, h, f, uniforms.heightFogEye.y)) / rise; }
  }
  return t + uniforms.heightFogAir.w * len;
}
#endif`,f=[t.GLSL,t.WGSL];function p(e,n){let r=e===t.WGSL,i=n?`finalColor`:`color`,a=r?`#ifdef HEIGHTFOG
${i} = vec4f(mix(${i}.rgb, uniforms.heightFogColor, 1.0 - exp(-heightFogThickness(fragmentInputs.vPositionW))), ${i}.a);
#endif`:`#ifdef HEIGHTFOG
${i}.rgb = mix(${i}.rgb, heightFogColor, 1.0 - exp(-heightFogThickness(vPositionW)));
#endif`;return{definitions:r?d:u,apply:a}}var m=class extends e{state;constructor(e,t){super(e,o,310,{HEIGHTFOG:!1},!0,!0),this.state=t}get pbr(){return this._material.getClassName()===`PBRMaterial`}getClassName(){return`HeightFogPlugin`}isCompatible(e){return e===t.GLSL||e===t.WGSL}prepareDefines(e){e.HEIGHTFOG=!0}getUniforms(e=t.GLSL){return{ubo:[{name:`heightFogEye`,size:3,type:`vec3`},{name:`heightFogAir`,size:4,type:`vec4`},{name:`heightFogColor`,size:3,type:`vec3`},{name:`heightFogPatch`,size:1,type:`float`},{name:`heightFogShift`,size:2,type:`vec2`}],fragment:e===t.WGSL?l:c}}bindForSubMesh(e,t){let{eye:n,fog:o}=this.state,s=a(t);e.updateFloat3(`heightFogEye`,n.x-s.x,n.y-s.y,n.z-s.z),e.updateFloat4(`heightFogAir`,o.amount*i,o.height??0,o.floor-s.y,o.haze*r),e.updateFloat3(`heightFogColor`,o.color.r,o.color.g,o.color.b),e.updateFloat(`heightFogPatch`,o.patchiness),e.updateFloat2(`heightFogShift`,s.x,s.z)}getCustomCode(e,n=t.GLSL){if(e!==`fragment`)return null;let r=p(n,this.pbr);return{CUSTOM_FRAGMENT_DEFINITIONS:r.definitions,CUSTOM_FRAGMENT_BEFORE_FOG:r.apply}}},h=e=>{let t=e.getClassName();return t===`StandardMaterial`||t===`PBRMaterial`};function g(e,t,r){let i={eye:{x:0,y:0,z:0},fog:r},a=[],s=n(e),c=e.fogMode;e.fogMode=0;let l=e.onBeforeRenderObservable.add(()=>{let e=t.globalPosition;i.eye={x:e.x,y:e.y,z:e.z},s.take(e=>{!h(e)||e.pluginManager?.getPlugin(o)||a.push(new m(e,i))})});return{count:()=>a.length,dispose(){e.onBeforeRenderObservable.remove(l),s.dispose();for(let e of a)e.dispose();a.length=0,e.fogMode=c}}}export{s as FOG_PATCH_M,f as HEIGHT_FOG_LANGUAGES,p as selectHeightFogCode,g as startHeightFog};
//# sourceMappingURL=fogHeightChunk-D1XvDsTV.js.map