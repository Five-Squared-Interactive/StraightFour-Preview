import{n as e,o as t,t as n}from"./math.vector.pure-fvrN3Uzg.js";import{U as r,sn as i}from"./index-cj26k6TX.js";import{t as a}from"./rawTexture-DGSEBHye.js";import"./thinInstanceMesh-BTeH7e8Z.js";import"./materialPluginBase-BCtJQ3h1.js";import{t as o}from"./shaderLanguage-CsgORKnQ.js";import{n as s,r as c}from"./drawOrigin-VP1vzPH2.js";var l=8,u=`gridValue`,d=Array.from({length:8},(e,t)=>`gridRampStop${t}`),f=`#ifdef GRIDRAMP
uniform vec3 gridRampBase;
uniform vec4 gridRampCircle;
uniform vec4 gridRampRange;
uniform vec4 gridRampLook;
${d.map(e=>`uniform vec3 ${e};`).join(`
`)}
#endif`,p=`#ifdef GRIDRAMP
uniform gridRampBase: vec3f;
uniform gridRampCircle: vec4f;
uniform gridRampRange: vec4f;
uniform gridRampLook: vec4f;
${d.map(e=>`uniform ${e}: vec3f;`).join(`
`)}
#endif`,m=`#ifdef GRIDRAMP
attribute float ${u};
varying float vGridValue;
varying vec3 vGridPlace;
#endif`,h=`#ifdef GRIDRAMP
attribute ${u}: f32;
varying vGridValue: f32;
varying vGridPlace: vec3f;
#endif`,g=`#ifdef GRIDRAMP
vGridValue = ${u};
vGridPlace = position;
#endif`,_=`#ifdef GRIDRAMP
vertexOutputs.vGridValue = vertexInputs.${u};
vertexOutputs.vGridPlace = vertexInputs.position;
#endif`,ee=`#ifdef GRIDRAMP
varying float vGridValue;
varying vec3 vGridPlace;
vec3 gridRampColor(float t) {
  vec3 c = gridRampStop0;
${d.slice(1).map((e,t)=>`  c = mix(c, ${e}, clamp(t - ${t}.0, 0.0, 1.0));`).join(`
`)}
  return c;
}
// The ramp's colour for a point's number, and how much of the ramp the point shows: all of its opacity inside the
// circle, fading evenly to none over the edge's width, and none for a number outside the range where that is asked.
vec3 gridRampOf(float value) {
  return gridRampColor(clamp((value - gridRampRange.x) / max(gridRampRange.y - gridRampRange.x, 1e-20), 0.0, 1.0) * gridRampRange.w);
}
float gridRampShown(vec3 place, float value) {
  float inside = clamp((gridRampCircle.w - distance(place, gridRampCircle.xyz)) / max(gridRampLook.x, 1e-20), 0.0, 1.0);
  float inRange = step(gridRampRange.x, value) * step(value, gridRampRange.y);
  return inside * mix(1.0, inRange, gridRampLook.y) * gridRampRange.z;
}
#endif`,v=`#ifdef GRIDRAMP
varying vGridValue: f32;
varying vGridPlace: vec3f;
fn gridRampColor(t: f32) -> vec3f {
  var c = uniforms.gridRampStop0;
${d.slice(1).map((e,t)=>`  c = mix(c, uniforms.${e}, clamp(t - ${t}.0, 0.0, 1.0));`).join(`
`)}
  return c;
}
fn gridRampOf(value: f32) -> vec3f {
  return gridRampColor(clamp((value - uniforms.gridRampRange.x) / max(uniforms.gridRampRange.y - uniforms.gridRampRange.x, 1e-20), 0.0, 1.0) * uniforms.gridRampRange.w);
}
fn gridRampShown(place: vec3f, value: f32) -> f32 {
  let inside = clamp((uniforms.gridRampCircle.w - distance(place, uniforms.gridRampCircle.xyz)) / max(uniforms.gridRampLook.x, 1e-20), 0.0, 1.0);
  let inRange = step(uniforms.gridRampRange.x, value) * step(value, uniforms.gridRampRange.y);
  return inside * mix(1.0, inRange, uniforms.gridRampLook.y) * uniforms.gridRampRange.z;
}
#endif`,y=`#ifdef GRIDRAMP
baseColor.rgb *= mix(gridRampBase, gridRampOf(vGridValue), gridRampShown(vGridPlace, vGridValue) * (1.0 - gridRampLook.z));
#endif`,b=`#ifdef GRIDRAMP
baseColor = vec4f(baseColor.rgb * mix(uniforms.gridRampBase, gridRampOf(fragmentInputs.vGridValue), gridRampShown(fragmentInputs.vGridPlace, fragmentInputs.vGridValue) * (1.0 - uniforms.gridRampLook.z)), baseColor.a);
#endif`,x=`#ifdef GRIDRAMP
color.rgb = mix(color.rgb, gridRampOf(vGridValue), gridRampShown(vGridPlace, vGridValue) * gridRampLook.z);
#endif`,S=`#ifdef GRIDRAMP
color = vec4f(mix(color.rgb, gridRampOf(fragmentInputs.vGridValue), gridRampShown(fragmentInputs.vGridPlace, fragmentInputs.vGridValue) * uniforms.gridRampLook.z), color.a);
#endif`;function C(e,t){let n=e===o.WGSL;return t===`vertex`?{CUSTOM_VERTEX_DEFINITIONS:n?h:m,CUSTOM_VERTEX_MAIN_END:n?_:g}:t===`fragment`?{CUSTOM_FRAGMENT_DEFINITIONS:n?v:ee,CUSTOM_FRAGMENT_UPDATE_DIFFUSE:n?b:y,CUSTOM_FRAGMENT_BEFORE_FOG:n?S:x}:null}function w(e){let t=Math.min(8,Math.max(2,Math.floor(e.stops.length/3))),n=[];for(let r=0;r<8;r++){let i=Math.min(r,t-1)*3;n.push([e.stops[i]??0,e.stops[i+1]??0,e.stops[i+2]??0])}return{circle:[e.center[0],e.center[1],e.center[2],e.radius],range:[e.low,e.high,e.opacity,t-1],look:[e.edge,+(e.outside===`none`),+!e.shaded,0],stops:n}}function T(e,t,n){let r=w(e),i=Math.min(1,Math.max(0,(r.circle[3]-n)/Math.max(r.look[0],1e-20))),a=+(t>=r.range[0]&&t<=r.range[1]),o=i*(r.look[1]===1?a:1)*r.range[2];return r.look[2]===1?{shaded:0,over:o}:{shaded:o,over:0}}var E=class extends i{ramp;constructor(e,t){super(e,`GridRamp`,205,{GRIDRAMP:!1},!0,!0),this.ramp=t}getClassName(){return`GridRampPlugin`}isCompatible(e){return e===o.GLSL||e===o.WGSL}prepareDefines(e){e.GRIDRAMP=!0}getAttributes(e,t,n){e.includes(`gridValue`)||e.push(u)}getUniforms(e=o.GLSL){return{ubo:[{name:`gridRampBase`,size:3,type:`vec3`},{name:`gridRampCircle`,size:4,type:`vec4`},{name:`gridRampRange`,size:4,type:`vec4`},{name:`gridRampLook`,size:4,type:`vec4`},...d.map(e=>({name:e,size:3,type:`vec3`}))],fragment:e===o.WGSL?p:f}}bindForSubMesh(e){let t=w(this.ramp);e.updateFloat3(`gridRampBase`,this.ramp.base[0],this.ramp.base[1],this.ramp.base[2]),e.updateFloat4(`gridRampCircle`,...t.circle),e.updateFloat4(`gridRampRange`,...t.range),e.updateFloat4(`gridRampLook`,...t.look),t.stops.forEach((t,n)=>e.updateFloat3(d[n],...t))}getCustomCode(e,t=o.GLSL){return C(t,e)}};function D(e,t){new E(e,t),e.emissiveColor.set(1,1,1)}function O(e,t,n,i,o){let s=a.CreateRGBATexture(o,n,i,e,!1,!1,r.TEXTURE_BILINEAR_SAMPLINGMODE);s.wrapU=r.TEXTURE_CLAMP_ADDRESSMODE,s.wrapV=r.TEXTURE_CLAMP_ADDRESSMODE;let c=t;return c.lightmapTexture=s,c.useLightmapAsShadowmap=!0,{width:n,height:i,update:e=>s.update(e),dispose(){c.lightmapTexture===s&&(c.lightmapTexture=null),s.dispose()}}}function k(e){if(!e)return[0,0,0,0];let t=t=>{let n=t/e.tile;return n-Math.floor(n)};return[1/e.tile,t(e.offset[0]),t(e.offset[2]),e.strength]}function A(e,t){let n=k(e);return[t[0]*n[0]+n[1],t[2]*n[0]+n[2]]}function j(e,t){return 1+(2*e-1)*t}function M(e){return!!e&&e.texture.isReady()}var N=`#ifdef GRIDDETAIL
uniform vec4 gridDetailLook;
#endif`,P=`#ifdef GRIDDETAIL
uniform gridDetailLook: vec4f;
#endif`,F=`#ifdef GRIDDETAIL
varying vec2 vGridDetailUv;
#endif`,I=`#ifdef GRIDDETAIL
varying vGridDetailUv: vec2f;
#endif`,L=`#ifdef GRIDDETAIL
vGridDetailUv = (position.xz * gridDetailLook.x + gridDetailLook.yz) * vec2(1.0, -1.0);
#endif`,te=`#ifdef GRIDDETAIL
vertexOutputs.vGridDetailUv = (vertexInputs.position.xz * uniforms.gridDetailLook.x + uniforms.gridDetailLook.yz) * vec2f(1.0, -1.0);
#endif`,R=`#ifdef GRIDDETAIL
varying vec2 vGridDetailUv;
uniform sampler2D gridDetailSampler;
#endif`,z=`#ifdef GRIDDETAIL
varying vGridDetailUv: vec2f;
var gridDetailSamplerSampler: sampler;
var gridDetailSampler: texture_2d<f32>;
#endif`,B=`#ifdef GRIDDETAIL
baseColor.rgb *= mix(vec3(1.0), 2.0 * texture2D(gridDetailSampler, vGridDetailUv).rgb, gridDetailLook.w);
#endif`,V=`#ifdef GRIDDETAIL
baseColor = vec4f(baseColor.rgb * mix(vec3f(1.0), 2.0 * textureSample(gridDetailSampler, gridDetailSamplerSampler, fragmentInputs.vGridDetailUv).rgb, uniforms.gridDetailLook.w), baseColor.a);
#endif`;function H(e,t){let n=e===o.WGSL;return t===`vertex`?{CUSTOM_VERTEX_DEFINITIONS:n?I:F,CUSTOM_VERTEX_MAIN_END:n?te:L}:t===`fragment`?{CUSTOM_FRAGMENT_DEFINITIONS:n?z:R,CUSTOM_FRAGMENT_UPDATE_DIFFUSE:n?V:B}:null}var U=class extends i{detail;shown=!1;constructor(e,t){super(e,`GridDetail`,207,{GRIDDETAIL:!1},!0,!0),this.detail=t}getClassName(){return`GridDetailPlugin`}isCompatible(e){return e===o.GLSL||e===o.WGSL}prepareDefines(e){e.GRIDDETAIL=this.shown=M(this.detail())}getSamplers(e){e.push(`gridDetailSampler`)}getActiveTextures(e){let t=this.detail();t&&e.push(t.texture)}hasTexture(e){return this.detail()?.texture===e}getUniforms(e=o.GLSL){let t=e===o.WGSL?P:N;return{ubo:[{name:`gridDetailLook`,size:4,type:`vec4`}],vertex:t,fragment:t}}bindForSubMesh(e){let t=this.detail();e.updateFloat4(`gridDetailLook`,...k(t)),M(t)===this.shown?this.shown&&e.setTexture(`gridDetailSampler`,t.texture):this.markAllDefinesAsDirty()}getCustomCode(e,t=o.GLSL){return H(t,e)}};function W(e,t){let n=new U(e,t);return()=>n.markAllDefinesAsDirty()}var G=`#ifdef MODELHOLE
uniform mat4 modelHoleToBox;
uniform vec3 modelHoleHalf;
uniform float modelHoleRound;
#endif`,K=`#ifdef MODELHOLE
uniform modelHoleToBox: mat4x4f;
uniform modelHoleHalf: vec3f;
uniform modelHoleRound: f32;
#endif`,q=`#ifdef MODELHOLE
bool modelHoleCut(vec3 p) {
  vec3 h = abs((modelHoleToBox * vec4(p, 1.0)).xyz);
  if (h.z >= modelHoleHalf.z) return false;
  if (modelHoleRound > 0.5) {
    vec2 q = h.xy / modelHoleHalf.xy;
    return dot(q, q) < 1.0;
  }
  return h.x < modelHoleHalf.x && h.y < modelHoleHalf.y;
}
#endif`,J=`#ifdef MODELHOLE
fn modelHoleCut(p: vec3f) -> bool {
  let h = abs((uniforms.modelHoleToBox * vec4f(p, 1.0)).xyz);
  if (h.z >= uniforms.modelHoleHalf.z) { return false; }
  if (uniforms.modelHoleRound > 0.5) {
    let q = h.xy / uniforms.modelHoleHalf.xy;
    return dot(q, q) < 1.0;
  }
  return h.x < uniforms.modelHoleHalf.x && h.y < uniforms.modelHoleHalf.y;
}
#endif`,Y=`#ifdef MODELHOLE
if (modelHoleCut(vPositionW)) discard;
#endif`,X=`#ifdef MODELHOLE
if (modelHoleCut(fragmentInputs.vPositionW)) { discard; }
#endif`;function Z(e,t){if(t!==`fragment`)return null;let n=e===o.WGSL;return{CUSTOM_FRAGMENT_DEFINITIONS:n?J:q,CUSTOM_FRAGMENT_MAIN_BEGIN:n?X:Y}}var Q=new t(1,1,1),ne=[0,0,0];function $(r,i){if(!r)return{toBox:n.Identity(),half:ne,round:0};let a=r.root.getWorldMatrix().clone().invert(),o=n.Compose(Q,new e(...r.rotation),new t(...r.center)).invert(),s=a.multiply(o);return{toBox:c(s,i,s),half:r.half,round:+!!r.round}}function re(e,t,n,r=0){let i=e.m,a=n[0]*i[0]+n[1]*i[4]+n[2]*i[8]+i[12],o=n[0]*i[1]+n[1]*i[5]+n[2]*i[9]+i[13],s=n[0]*i[2]+n[1]*i[6]+n[2]*i[10]+i[14];return Math.abs(s)<t[2]?r>.5?(a/t[0])**2+(o/t[1])**2<1:Math.abs(a)<t[0]&&Math.abs(o)<t[1]:!1}var ie=class extends i{holeFor;constructor(e,t){super(e,`ModelHole`,206,{MODELHOLE:!1},!0,!0),this.holeFor=t}getClassName(){return`ModelHolePlugin`}isCompatible(e){return e===o.GLSL||e===o.WGSL}prepareDefines(e){e.MODELHOLE=!0}getUniforms(e=o.GLSL){return{ubo:[{name:`modelHoleToBox`,size:16,type:`mat4`},{name:`modelHoleHalf`,size:3,type:`vec3`},{name:`modelHoleRound`,size:1,type:`float`}],fragment:e===o.WGSL?K:G}}bindForSubMesh(e,t,n,r){let i=$(this.holeFor(r.getMesh()),s(t));e.updateMatrix(`modelHoleToBox`,i.toBox),e.updateFloat3(`modelHoleHalf`,i.half[0],i.half[1],i.half[2]),e.updateFloat(`modelHoleRound`,i.round)}getCustomCode(e,t=o.GLSL){return Z(t,e)}};function ae(e,t){new ie(e,t)}export{u as GRID_VALUE,l as RAMP_STOPS,W as attachDetail,ae as attachHole,D as attachRamp,A as detailAt,M as detailShown,j as detailTimes,k as detailUniforms,H as gridDetailCode,C as gridRampCode,$ as holeUniforms,re as inHole,O as makeShadeMap,Z as modelHoleCode,T as rampShown,w as rampUniforms};
//# sourceMappingURL=gridLookChunk-DJkDmkVB.js.map