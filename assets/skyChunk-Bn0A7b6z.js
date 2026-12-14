import{o as e}from"./math.vector.pure-fvrN3Uzg.js";import{t}from"./math.color.pure-HuMj10qI.js";import{t as n}from"./mesh.pure-Cqm_3rXj.js";import{xt as r}from"./index-DT1MyD_7.js";import{n as i}from"./shaderMaterial.pure-b2ZG2XP0.js";import{t as a}from"./shaderLanguage-CsgORKnQ.js";import{n as o}from"./skyRange-C6aa9fFN.js";import"./shaderMaterial-abLQTZru.js";var s=Math.PI/180,c=2e3,l=`
precision highp float;
attribute vec3 position;
uniform mat4 worldViewProjection;
varying vec3 vDir;
void main(void) {
  vDir = normalize(position);
  gl_Position = worldViewProjection * vec4(position, 1.0);
}`,u=`
precision highp float;
varying vec3 vDir;
uniform vec3 groundColor;
uniform vec3 horizonColor;
uniform vec3 skyColor;
uniform vec3 sunColor;
uniform vec3 sunDirection;
uniform float sunCosInner;
uniform float sunCosOuter;
uniform float groundEnabled;
uniform float sunEnabled;
uniform float horizonSkyBlend;
uniform float groundFadeAmount;
void main(void) {
  vec3 dir = normalize(vDir);
  float y = dir.y;
  vec3 col;
  if (y >= 0.0) {
    float t = pow(clamp(y, 0.0, 1.0), 1.0 / max(horizonSkyBlend, 0.001));
    col = mix(horizonColor, skyColor, t);
  } else {
    float g = clamp(-y / max(groundFadeAmount, 0.001), 0.0, 1.0);
    col = (groundEnabled > 0.5) ? mix(horizonColor, groundColor, g) : horizonColor;
  }
  if (sunEnabled > 0.5) {
    float d = dot(dir, normalize(sunDirection));
    float disc = smoothstep(sunCosOuter, sunCosInner, d);
    col = mix(col, sunColor, disc);
  }
  gl_FragColor = vec4(col, 1.0);
}`,d=`
attribute position: vec3f;
uniform worldViewProjection: mat4x4f;
varying vDir: vec3f;
@vertex
fn main(input: VertexInputs) -> FragmentInputs {
  vertexOutputs.vDir = normalize(vertexInputs.position);
  vertexOutputs.position = uniforms.worldViewProjection * vec4f(vertexInputs.position, 1.0);
}`,f=`
varying vDir: vec3f;
uniform groundColor: vec3f;
uniform horizonColor: vec3f;
uniform skyColor: vec3f;
uniform sunColor: vec3f;
uniform sunDirection: vec3f;
uniform sunCosInner: f32;
uniform sunCosOuter: f32;
uniform groundEnabled: f32;
uniform sunEnabled: f32;
uniform horizonSkyBlend: f32;
uniform groundFadeAmount: f32;
@fragment
fn main(input: FragmentInputs) -> FragmentOutputs {
  var dir: vec3f = normalize(input.vDir);
  var y: f32 = dir.y;
  var col: vec3f = uniforms.horizonColor;
  if (y >= 0.0) {
    var t: f32 = pow(clamp(y, 0.0, 1.0), 1.0 / max(uniforms.horizonSkyBlend, 0.001));
    col = mix(uniforms.horizonColor, uniforms.skyColor, t);
  } else {
    var g: f32 = clamp(-y / max(uniforms.groundFadeAmount, 0.001), 0.0, 1.0);
    if (uniforms.groundEnabled > 0.5) {
      col = mix(uniforms.horizonColor, uniforms.groundColor, g);
    } else {
      col = uniforms.horizonColor;
    }
  }
  if (uniforms.sunEnabled > 0.5) {
    var dd: f32 = dot(dir, normalize(uniforms.sunDirection));
    var disc: f32 = smoothstep(uniforms.sunCosOuter, uniforms.sunCosInner, dd);
    col = mix(col, uniforms.sunColor, disc);
  }
  fragmentOutputs.color = vec4f(col, 1.0);
}`;function p(e){return e===`webgpu`?{shaderLanguage:a.WGSL,vertexSource:d,fragmentSource:f}:{shaderLanguage:a.GLSL,vertexSource:l,fragmentSource:u}}function m(a,l,u){let d=p(u),f=r(`proceduralSkyDome`,{diameter:c,segments:24,sideOrientation:n.BACKSIDE},l);f.infiniteDistance=!0,f.applyFog=!1,f.isPickable=!1,f.renderingGroupId=0;let m=new i(`proceduralSkyMaterial`,l,{vertexSource:d.vertexSource,fragmentSource:d.fragmentSource},{attributes:[`position`],uniforms:[`worldViewProjection`,`groundColor`,`horizonColor`,`skyColor`,`sunColor`,`sunDirection`,`sunCosInner`,`sunCosOuter`,`groundEnabled`,`sunEnabled`,`horizonSkyBlend`,`groundFadeAmount`],shaderLanguage:d.shaderLanguage});m.backFaceCulling=!1,m.disableDepthWrite=!0;let h=e=>new t(e.r,e.g,e.b);m.setColor3(`groundColor`,h(a.groundColor)),m.setColor3(`horizonColor`,h(a.horizonColor)),m.setColor3(`skyColor`,h(a.skyColor)),m.setColor3(`sunColor`,h(a.sunColor)),m.setFloat(`groundEnabled`,+!!a.groundEnabled),m.setFloat(`sunEnabled`,+!!a.sunEnabled),m.setFloat(`horizonSkyBlend`,a.horizonSkyBlend),m.setFloat(`groundFadeAmount`,a.groundFadeAmount);let g=Math.max(a.sunDiameter,.1)*s;m.setFloat(`sunCosInner`,Math.cos(g*.5)),m.setFloat(`sunCosOuter`,Math.cos(g)),f.material=m;let _=new e(.3,.6,.3).normalize();m.setVector3(`sunDirection`,_);let v=o(f,l);return{setPickableFalse(){f.isPickable=!1},setSunDirection(e){let t=e.clone().normalize();m.setVector3(`sunDirection`,t)},isReady(){return m.isReady(f)},dispose(){v(),f.dispose(!1,!1),m.dispose()}}}export{m as createProceduralSky};
//# sourceMappingURL=skyChunk-Bn0A7b6z.js.map