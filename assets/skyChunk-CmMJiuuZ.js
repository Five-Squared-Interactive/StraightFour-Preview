import{o as e}from"./math.vector.pure-fvrN3Uzg.js";import{t}from"./math.color.pure-HuMj10qI.js";import{t as n}from"./mesh.pure-Cqm_3rXj.js";import{Mt as r}from"./index-B_yU6Uqo.js";import{n as i}from"./shaderMaterial.pure-CB2ZprLT.js";import{t as a}from"./shaderLanguage-CsgORKnQ.js";import{r as o,t as s}from"./skyRange-B2Ru5EIK.js";import"./shaderMaterial-BVtC2jQV.js";var c=Math.PI/180,l=2e3,u=`
precision highp float;
attribute vec3 position;
uniform mat4 worldViewProjection;
varying vec3 vDir;
void main(void) {
  vDir = normalize(position);
  gl_Position = worldViewProjection * vec4(position, 1.0);
}`,d=`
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
}`,f=`
attribute position: vec3f;
uniform worldViewProjection: mat4x4f;
varying vDir: vec3f;
@vertex
fn main(input: VertexInputs) -> FragmentInputs {
  vertexOutputs.vDir = normalize(vertexInputs.position);
  vertexOutputs.position = uniforms.worldViewProjection * vec4f(vertexInputs.position, 1.0);
}`,p=`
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
}`;function m(e){return e===`webgpu`?{shaderLanguage:a.WGSL,vertexSource:f,fragmentSource:p}:{shaderLanguage:a.GLSL,vertexSource:u,fragmentSource:d}}function h(a,u,d){let f=m(d),p=r(`proceduralSkyDome`,{diameter:l,segments:24,sideOrientation:n.BACKSIDE},u);p.infiniteDistance=!0,p.applyFog=!1,p.isPickable=!1,p.renderingGroupId=0;let h=new i(`proceduralSkyMaterial`,u,{vertexSource:f.vertexSource,fragmentSource:f.fragmentSource},{attributes:[`position`],uniforms:[`worldViewProjection`,`groundColor`,`horizonColor`,`skyColor`,`sunColor`,`sunDirection`,`sunCosInner`,`sunCosOuter`,`groundEnabled`,`sunEnabled`,`horizonSkyBlend`,`groundFadeAmount`],shaderLanguage:f.shaderLanguage});h.backFaceCulling=!1,h.disableDepthWrite=!0;let g=e=>new t(e.r,e.g,e.b);h.setColor3(`groundColor`,g(a.groundColor)),h.setColor3(`horizonColor`,g(a.horizonColor)),h.setColor3(`skyColor`,g(a.skyColor)),h.setColor3(`sunColor`,g(a.sunColor)),h.setFloat(`groundEnabled`,+!!a.groundEnabled),h.setFloat(`sunEnabled`,+!!a.sunEnabled),h.setFloat(`horizonSkyBlend`,a.horizonSkyBlend),h.setFloat(`groundFadeAmount`,a.groundFadeAmount);let _=Math.max(a.sunDiameter,.1)*c;h.setFloat(`sunCosInner`,Math.cos(_*.5)),h.setFloat(`sunCosOuter`,Math.cos(_)),p.material=h;let v=new e(.3,.6,.3).normalize();h.setVector3(`sunDirection`,v);let y=o(p,u),b=s(p,u);return{setPickableFalse(){p.isPickable=!1},setSunDirection(e){let t=e.clone().normalize();h.setVector3(`sunDirection`,t)},isReady(){return h.isReady(p)},dispose(){y(),b(),p.dispose(!1,!1),h.dispose()}}}export{h as createProceduralSky};
//# sourceMappingURL=skyChunk-CmMJiuuZ.js.map