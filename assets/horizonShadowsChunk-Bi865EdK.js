import{o as e,t}from"./math.vector.pure-fvrN3Uzg.js";import{dn as n}from"./index-CAwvJkBL.js";import"./materialPluginBase-C87UscVP.js";import{t as r}from"./shaderLanguage-CsgORKnQ.js";import{t as i}from"./materialArrivals-BgDToscV.js";var a=[`horizon0`,`horizon1`,`horizon2`,`horizon3`,`horizon4`,`horizon5`,`horizon6`,`horizon7`],o=.008,s=`0.9999`,c=[0,4,8,12,16,20,24,28],l=[{sets:[0,1]},{define:`HORIZON16`,sets:[2,3]},{define:`HORIZON32`,sets:[4,5,6,7]}],u=e=>l.map(t=>(t.define?`#ifdef ${t.define}\n`:``)+t.sets.map(e).join(`
`)+(t.define?`
#endif`:``)).join(`
`),d={uniforms:`#ifdef HORIZON
uniform mat4 horizonToPlanet;
uniform vec3 horizonSun;
uniform vec3 horizonSunScene;
uniform float horizonSoft;
#endif
`,vertexDefinitions:`#ifdef HORIZON
${u(e=>`attribute vec4 ${a[e]};`)}
varying float vHorizonClear;
// Four directions' part of the horizon toward the sun: each counts by how near it is to the sun's heading, around the ring.
float horizonSet(vec4 stored, float first, float turn, float count) {
  vec4 off = vec4(turn - first) - vec4(0.0, 1.0, 2.0, 3.0);
  off -= count * floor(off / count + 0.5);
  return dot(max(vec4(0.0), 1.0 - abs(off)), stored * 2.0 - 1.0);
}
#endif
`,vertex:`#ifdef HORIZON
vec3 horizonUp = normalize((horizonToPlanet * vec4(position, 1.0)).xyz);
float horizonAcross = length(horizonUp.xz);
vec3 horizonEast = vec3(0.0, 0.0, 1.0);
vec3 horizonNorth = vec3(horizonUp.y > 0.0 ? -1.0 : 1.0, 0.0, 0.0);
if (horizonAcross >= 0.000001) {
  horizonEast = vec3(-horizonUp.z, 0.0, horizonUp.x) / horizonAcross;
  horizonNorth = vec3(-horizonUp.y * horizonUp.x / horizonAcross, horizonAcross, -horizonUp.y * horizonUp.z / horizonAcross);
}
float horizonCount = 8.0;
#ifdef HORIZON16
horizonCount = 16.0;
#endif
#ifdef HORIZON32
horizonCount = 32.0;
#endif
float horizonTurn = atan(dot(horizonSun, horizonEast), dot(horizonSun, horizonNorth)) / 6.283185307 * horizonCount;
float horizonSine = 0.0;
${u(e=>`horizonSine += horizonSet(${a[e]}, ${c[e].toFixed(1)}, horizonTurn, horizonCount);`)}
vHorizonClear = dot(horizonUp, horizonSun) - horizonSine;
#endif
`,fragmentDefinitions:`#ifdef HORIZON
varying float vHorizonClear;
float horizonLight() { return smoothstep(-horizonSoft, horizonSoft, vHorizonClear); }
#endif
`,light:e=>`#if defined(HORIZON) && defined(DIRLIGHT${e})
diffuse${e}.rgb *= mix(1.0, horizonLight(), step(${s}, dot(-normalize(light${e}.vLightData.xyz), horizonSunScene)));
#endif
`},f={uniforms:`#ifdef HORIZON
uniform horizonToPlanet: mat4x4f;
uniform horizonSun: vec3f;
uniform horizonSunScene: vec3f;
uniform horizonSoft: f32;
#endif
`,vertexDefinitions:`#ifdef HORIZON
${u(e=>`attribute ${a[e]}: vec4f;`)}
varying vHorizonClear: f32;
fn horizonSet(stored: vec4f, first: f32, turn: f32, count: f32) -> f32 {
  var off = vec4f(turn - first) - vec4f(0.0, 1.0, 2.0, 3.0);
  off = off - count * floor(off / count + 0.5);
  return dot(max(vec4f(0.0), 1.0 - abs(off)), stored * 2.0 - 1.0);
}
#endif
`,vertex:`#ifdef HORIZON
let horizonUp = normalize((uniforms.horizonToPlanet * vec4f(vertexInputs.position, 1.0)).xyz);
let horizonAcross = length(horizonUp.xz);
var horizonEast = vec3f(0.0, 0.0, 1.0);
var horizonNorth = vec3f(select(1.0, -1.0, horizonUp.y > 0.0), 0.0, 0.0);
if (horizonAcross >= 0.000001) {
  horizonEast = vec3f(-horizonUp.z, 0.0, horizonUp.x) / horizonAcross;
  horizonNorth = vec3f(-horizonUp.y * horizonUp.x / horizonAcross, horizonAcross, -horizonUp.y * horizonUp.z / horizonAcross);
}
var horizonCount = 8.0;
#ifdef HORIZON16
horizonCount = 16.0;
#endif
#ifdef HORIZON32
horizonCount = 32.0;
#endif
let horizonTurn = atan2(dot(uniforms.horizonSun, horizonEast), dot(uniforms.horizonSun, horizonNorth)) / 6.283185307 * horizonCount;
var horizonSine = 0.0;
${u(e=>`horizonSine += horizonSet(vertexInputs.${a[e]}, ${c[e].toFixed(1)}, horizonTurn, horizonCount);`)}
vertexOutputs.vHorizonClear = dot(horizonUp, uniforms.horizonSun) - horizonSine;
#endif
`,fragmentDefinitions:`#ifdef HORIZON
varying vHorizonClear: f32;
fn horizonLight(clear: f32) -> f32 { return smoothstep(-uniforms.horizonSoft, uniforms.horizonSoft, clear); }
#endif
`,light:e=>`#if defined(HORIZON) && defined(DIRLIGHT${e})
diffuse${e} = vec4f(diffuse${e}.rgb * mix(1.0, horizonLight(fragmentInputs.vHorizonClear), step(${s}, dot(-normalize(light${e}.vLightData.xyz), uniforms.horizonSunScene))), diffuse${e}.a);
#endif
`};function p(e){return e===`webgpu`?f:d}var m=`HorizonShadows`,h=8,g=16,_=class extends n{shared;_isEnabled=!0;fromScene=new t;toPlanet=new t;sun=new e;sunOnPlanet=new e;constructor(e,t){super(e,m,345,{HORIZON:!1,HORIZON16:!1,HORIZON32:!1},!0,!0),this.shared=t}get isEnabled(){return this._isEnabled}set isEnabled(e){this._isEnabled!==e&&(this._isEnabled=e,this.markAllDefinesAsDirty(),this._enable(e))}getClassName(){return`HorizonShadowsPlugin`}isCompatible(e){return e===r.GLSL||e===r.WGSL}carries(e){if(!this._isEnabled||!e)return!1;let t=a.filter(t=>e.isVerticesDataPresent(t)).length;if(t===0)return!1;let n=this.shared.directions/4,r=t===n&&a.slice(0,n).every(t=>e.isVerticesDataPresent(t)),i=e.getVerticesDataKinds?.().length??0;return!r||i>g?(this.shared.warned||this.shared.warn(`veml:planet:horizon-invalid`),this.shared.warned=!0,!1):!0}prepareDefines(e,t,n){let r=e,i=this.carries(n);r.HORIZON=i,r.HORIZON16=i&&this.shared.directions>=16,r.HORIZON32=i&&this.shared.directions===32}getAttributes(e,t,n){if(this.carries(n))for(let t of a.slice(0,this.shared.directions/4))e.includes(t)||e.push(t)}getUniforms(e=r.GLSL){let t=p(e===r.WGSL?`webgpu`:`webgl2`);return{ubo:[{name:`horizonToPlanet`,size:16,type:`mat4`},{name:`horizonSun`,size:3,type:`vec3`},{name:`horizonSunScene`,size:3,type:`vec3`},{name:`horizonSoft`,size:1,type:`float`}],vertex:t.uniforms,fragment:t.uniforms}}bindForSubMesh(t,n,r,i){if(!this._isEnabled)return;this.shared.root.getWorldMatrix().invertToRef(this.fromScene),i.getMesh().getWorldMatrix().multiplyToRef(this.fromScene,this.toPlanet),t.updateMatrix(`horizonToPlanet`,this.toPlanet);let a=n.lights.find(e=>e.getClassName()===`DirectionalLight`);a?this.sun.copyFrom(a.direction).scaleInPlace(-1).normalize():this.sun.set(0,1,0),e.TransformNormalToRef(this.sun,this.fromScene,this.sunOnPlanet),this.sunOnPlanet.normalize(),t.updateFloat3(`horizonSun`,this.sunOnPlanet.x,this.sunOnPlanet.y,this.sunOnPlanet.z),t.updateFloat3(`horizonSunScene`,this.sun.x,this.sun.y,this.sun.z),t.updateFloat(`horizonSoft`,o)}getCustomCode(e,t=r.GLSL){let n=p(t===r.WGSL?`webgpu`:`webgl2`);if(e===`vertex`)return{CUSTOM_VERTEX_DEFINITIONS:n.vertexDefinitions,CUSTOM_VERTEX_MAIN_END:n.vertex};let i={CUSTOM_FRAGMENT_DEFINITIONS:n.fragmentDefinitions};for(let e=0;e<h;e++)i[`CUSTOM_LIGHT${e}_COLOR`]=n.light(e);return i}};function v(e,t){let n={root:t.root,directions:t.directions,warn:t.warn,warned:!1},r=[],a=i(e),o=()=>a.take(e=>{if(!t.isTileMaterial(e)||e.pluginManager?.getPlugin(m))return;let i=e.getClassName();(i===`StandardMaterial`||i===`PBRMaterial`)&&r.push(new _(e,n))});return o(),{update:o,dispose(){a.dispose();for(let e of r)e.isEnabled=!1;r.length=0}}}export{v as createHorizonShadowsOn};
//# sourceMappingURL=horizonShadowsChunk-Bi865EdK.js.map