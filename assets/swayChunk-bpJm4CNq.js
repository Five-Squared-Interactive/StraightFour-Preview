import{on as e}from"./index-B8IY7b-W.js";import{t}from"./shadowDepthWrapper-Dy_7T1fz.js";import"./materialPluginBase-CcII_614.js";import{t as n}from"./shaderLanguage-CsgORKnQ.js";import{t as r}from"./materialArrivals-BgDToscV.js";import{n as i}from"./drawOrigin-VP1vzPH2.js";import{r as a,t as o}from"./awayMaterials-BFHT3hIB.js";import{a as s,c,i as l,n as u,o as d,r as f,s as p}from"./planetSystem-AzA-mR55.js";var m=[`swayOrigin`,`swayWind`,`swaySide`,`swayStrength`,`swayPhase`,`swayGust`],h=`#ifdef SWAY
uniform vec3 swayOrigin;
uniform vec3 swayWind;
uniform vec3 swaySide;
uniform float swayStrength;
uniform vec4 swayPhase;
uniform vec2 swayGust;
#endif
`,g=`#ifdef SWAY
uniform swayOrigin: vec3f;
uniform swayWind: vec3f;
uniform swaySide: vec3f;
uniform swayStrength: f32;
uniform swayPhase: vec4f;
uniform swayGust: vec2f;
#endif
`;function _(e,t){let n=f.map(([t,n,r],i)=>`${c(r)} * sin(6.2831853 / ${c(t)} * a + 6.2831853 / ${c(n)} * b - ${e(`swayGust`)}.${`xy`[i]})`).join(` + `),r=(n,r)=>`  ${t} down = (${c(n.lean)} + ${c(n.gust)} * g + ${c(n.flutter)} * swing * sin(${e(`swayPhase`)}.${r[0]} + spread)) * scale;
  ${t} across = ${c(n.side)} * swing * sin(${e(`swayPhase`)}.${r[1]} + ${c(d)} * spread) * scale;`;return{gust:n,plant:r(s,`xy`),leaves:r(l,`zw`)}}function v(){let e=_(e=>e,`float`);return`#ifdef SWAY
#if defined(SWAYWEIGHT) && !defined(UV2)
attribute vec2 uv2;
#endif
// How far the wind moves the world point p, weighed 0 (held) to 1: along the ground, with the wind and across it.
vec3 swayOffset(vec3 p, float weight) {
  float scale = weight * swayStrength;
  if (scale == 0.0) return vec3(0.0);
  vec3 r = p - swayOrigin;
  float a = dot(r, swayWind);
  float b = dot(r, swaySide);
  float g = 0.5 + ${e.gust};
  g = g * g;
  float spread = ${c(p[0])} * a + ${c(p[1])} * b;
  float swing = ${c(u)} + g;
#ifdef SWAYPLANT
${e.plant}
#else
${e.leaves}
#endif
  return swayWind * down + swaySide * across;
}
#endif
`}function y(){let e=_(e=>`uniforms.${e}`,`let`);return`#ifdef SWAY
#if defined(SWAYWEIGHT) && !defined(UV2)
attribute uv2: vec2f;
#endif
fn swayOffset(p: vec3f, weight: f32) -> vec3f {
  let scale = weight * uniforms.swayStrength;
  if (scale == 0.0) { return vec3f(0.0); }
  let r = p - uniforms.swayOrigin;
  let a = dot(r, uniforms.swayWind);
  let b = dot(r, uniforms.swaySide);
  var g: f32 = 0.5 + ${e.gust};
  g = g * g;
  let spread = ${c(p[0])} * a + ${c(p[1])} * b;
  let swing = ${c(u)} + g;
#ifdef SWAYPLANT
${e.plant}
#else
${e.leaves}
#endif
  return uniforms.swayWind * down + uniforms.swaySide * across;
}
#endif
`}function b(e){return e===`webgpu`?{uniforms:g,definitions:y(),vertex:`#ifdef SWAY
#ifdef SWAYPLANT
#ifdef SWAYWEIGHT
worldPos = vec4f(worldPos.xyz + swayOffset(worldPos.xyz, vertexInputs.uv2.x), worldPos.w);
#endif
#else
worldPos = vec4f(worldPos.xyz + swayOffset(worldPos.xyz, 1.0), worldPos.w);
#endif
#endif
`}:{uniforms:h,definitions:v(),vertex:`#ifdef SWAY
#ifdef SWAYPLANT
#ifdef SWAYWEIGHT
worldPos.xyz += swayOffset(worldPos.xyz, uv2.x);
#endif
#else
worldPos.xyz += swayOffset(worldPos.xyz, 1.0);
#endif
#endif
`}}var x=`Sway`,S=class extends e{state;_isEnabled=!0;constructor(e,t){super(e,x,320,{SWAY:!1,SWAYPLANT:!1,SWAYWEIGHT:!1},!0,!0),this.state=t}rebind(e){this.state=e}get plant(){return this._material.name===`plants`}get isEnabled(){return this._isEnabled}set isEnabled(e){this._isEnabled!==e&&(this._isEnabled=e,this.markAllDefinesAsDirty(),this._enable(e))}getClassName(){return`SwayPlugin`}isCompatible(e){return e===n.GLSL||e===n.WGSL}weighed(e){return this.plant&&e!==void 0&&e.isVerticesDataPresent(`uv2`)}prepareDefines(e,t,n){let r=e;r.SWAY=this._isEnabled,r.SWAYPLANT=this._isEnabled&&this.plant,r.SWAYWEIGHT=this._isEnabled&&this.weighed(n)}getAttributes(e,t,n){this._isEnabled&&this.weighed(n)&&!e.includes(`uv2`)&&e.push(`uv2`)}getUniforms(e=n.GLSL){return{ubo:[{name:`swayOrigin`,size:3,type:`vec3`},{name:`swayWind`,size:3,type:`vec3`},{name:`swaySide`,size:3,type:`vec3`},{name:`swayStrength`,size:1,type:`float`},{name:`swayPhase`,size:4,type:`vec4`},{name:`swayGust`,size:2,type:`vec2`}],vertex:e===n.WGSL?g:h}}bindForSubMesh(e,t){if(!this._isEnabled)return;let n=this.state.now;if(!n){e.updateFloat(`swayStrength`,0);return}let r=i(t);e.updateFloat3(`swayOrigin`,n.origin[0]-r.x,n.origin[1]-r.y,n.origin[2]-r.z),e.updateFloat3(`swayWind`,n.wind[0],n.wind[1],n.wind[2]),e.updateFloat3(`swaySide`,n.side[0],n.side[1],n.side[2]),e.updateFloat(`swayStrength`,n.strength),e.updateFloat4(`swayPhase`,n.phase[0],n.phase[1],n.phase[2],n.phase[3]),e.updateFloat2(`swayGust`,n.gust[0],n.gust[1])}getCustomCode(e,t=n.GLSL){if(e!==`vertex`)return null;let r=b(t===n.WGSL?`webgpu`:`webgl2`);return{CUSTOM_VERTEX_DEFINITIONS:r.definitions,CUSTOM_VERTEX_UPDATE_WORLDPOS:r.vertex}}},C=e=>{if(e.name!==`leaves`&&e.name!==`plants`)return!1;let t=e.getClassName();return t===`StandardMaterial`||t===`PBRMaterial`};function w(e){return e===`webgpu`?{remappedVariables:[`worldPos`,`worldPos`,`vNormalW`,`vertexOutputs.vNormalW`]}:void 0}var T=new WeakMap,E=0,D=class extends t{constructor(...e){super(...e);let t=this,n=t._subMeshToDepthWrapper,r=n.set.bind(n);n.set=(e,n,i)=>{let a=t._subMeshToEffect.get(e)?.[0];if(a){let e=T.get(a);e===void 0&&T.set(a,e=`swayShadow${E++}`),i.token=e}r(e,n,i)}}isReadyForSubMesh(...e){let t=e[0],n=this._subMeshToEffect.get(t);return n&&!t._getDrawWrapper(n[1])?.defines?!1:super.isReadyForSubMesh(...e)}};function O(e,t){let n=w(t.engineKind),i={now:null},s=[],c=[],l=r(e),u=()=>l.take(t=>{if(C(t)&&o(t))return!1;let r=C(t)?a(t,x,i,()=>new S(t,i)):void 0;if(r&&(s.push(r),!t.shadowDepthWrapper)){let r=new D(t,e,n);t.shadowDepthWrapper=r,c.push({material:t,wrapper:r})}});u();let d=!1;return{update(e){d||(u(),i.now=e)},dispose(){d=!0,l.dispose();for(let e of s)e.isEnabled=!1;s.length=0;for(let{material:e,wrapper:t}of c)e.shadowDepthWrapper===t&&(e.shadowDepthWrapper=null),t.dispose();c.length=0}}}export{m as SWAY_UNIFORMS,O as createSwayOn,b as selectSwayCode};
//# sourceMappingURL=swayChunk-bpJm4CNq.js.map