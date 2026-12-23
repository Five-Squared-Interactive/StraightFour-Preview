const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./gridLookChunk-DJkDmkVB.js","./math.vector.pure-fvrN3Uzg.js","./performanceConfigurator-UtxC_Odd.js","./engineStore-BfWggCZa.js","./observable.pure-BmPG9gPP.js","./math.scalar.functions-BoB7CvbQ.js","./rolldown-runtime-hePW80VL.js","./typeStore-Cu_sj2zM.js","./index-cj26k6TX.js","./shaderStore-D-XQlhUT.js","./vertexColorMixing-CLFsEsyT.js","./sceneUboDeclaration-B5VhSG0v.js","./meshUboDeclaration-BmNu2KU_.js","./defaultUboDeclaration-C53xcSdv.js","./helperFunctions-BXbvU0Ia.js","./mainUVVaryingDeclaration-BBamQlxR.js","./logDepthDeclaration-3gXGtHbI.js","./oitFragment-BYDkS-ga.js","./shadowsFragmentFunctions-CXgXm7dh.js","./lightFragment-CCmNhay_.js","./samplerFragmentDeclaration-3yaLawFX.js","./tools.functions-CqW-SPU8.js","./logger-CuBYPcDK.js","./domManagement-BqltO0ki.js","./devTools-Bh3wKyVb.js","./shaderProcessor-6ig155yw.js","./timingTools-DJ40Zbjg.js","./precisionDate-Uyb-ubD0.js","./abstractEngine.pure-BmhhcQK0.js","./effect.pure-CYUuPRVT.js","./internalTexture-BAAzY2db.js","./thinEngine.pure-AT75eKXw.js","./decorators-C_ra_8EP.js","./smartArray-BRfcgNbX.js","./tools.pure-B1OBNFID.js","./webRequest-dqz0dHXK.js","./fileTools.pure-C6eimILT.js","./bufferUtils-q0fDaU_r.js","./halfFloat-Ce77JD5z.js","./instantiationTools-1WO2H_H6.js","./guid-BXdVC_j_.js","./scene.pure-B2KY2W5y.js","./decorators.serialization-DKfdsw1x.js","./math.color.pure-HuMj10qI.js","./imageProcessingConfiguration.pure-Bsg8B6jZ.js","./uniformBuffer-Bp30X9fY.js","./math.frustum-W9T6XWut.js","./buffer.pure-B9PujaVE.js","./math.plane-AVigh-My.js","./renderingManager-BLBR7SGB.js","./sceneComponent-BJDthpAO.js","./pointerEvents-BaAbMMbu.js","./keyboardEvents-CGYiptFb.js","./perfCounter-CRcs6GOv.js","./lightConstants-DEt5a_Bl.js","./material.pure-C04uRV7H.js","./drawWrapper-ejx5f7ki.js","./preload-helper-HclGiUj8.js","./baseTexture.pure-D6W7skrN.js","./math.size-BHZaDYSv.js","./texture.pure-1CFFpn12.js","./compatibilityOptions-LFsOr3TN.js","./mesh.pure-Cqm_3rXj.js","./math.axis-CZ4XGrud.js","./math.viewport-Cp0w6PSE.js","./abstractEngine.renderPass.pure-84iYTj5m.js","./node-CjDJFNE0.js","./sphericalPolynomial.pure-BGQfluqi.js","./postProcess.pure-BL5YG0qf.js","./effectRenderer.pure-9NGiUN4P.js","./abstractEngine.texture.pure-NuknKzFQ.js","./textureLoaderManager-BQ3a_T7e.js","./light-DI5LwwnI.js","./rawTexture-DGSEBHye.js","./thinInstanceMesh-BTeH7e8Z.js","./materialPluginBase-BCtJQ3h1.js","./shaderLanguage-CsgORKnQ.js","./drawOrigin-VP1vzPH2.js"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-hePW80VL.js";import{t}from"./typeStore-Cu_sj2zM.js";import{t as n}from"./preload-helper-HclGiUj8.js";var r=33554432,i=8388608,a=200,o=`application/octet-stream`,s=new Map([[`text/plain`,{extensions:[`.txt`],text:!0,label:`Text`}],[`text/csv`,{extensions:[`.csv`],text:!0,label:`Comma-separated values`}],[`application/json`,{extensions:[`.json`],text:!0,label:`JSON`}],[`image/png`,{extensions:[`.png`],text:!1,label:`PNG image`}],[`image/jpeg`,{extensions:[`.jpg`,`.jpeg`],text:!1,label:`JPEG image`}],[o,{extensions:[`.bin`],text:!1,label:`Data`}]]),c=e=>typeof e==`string`?e.trim().toLowerCase():null;function l(e,t){if(e==null)return t===`text`?`text/plain`:o;let n=c(e);return n!==null&&s.has(n)?n:null}function u(e){let t=e==null?[]:Array.isArray(e)?e:[e];if(t.length===0)return{types:[...s.keys()],dropped:[]};let n=[],r=[];for(let e of t.slice(0,32)){let t=c(e);t!==null&&s.has(t)?n.includes(t)||n.push(t):r.push(typeof e==`string`?e.slice(0,80):typeof e)}return{types:n,dropped:r}}function d(e,t){let n=e.toLowerCase();for(let e of t)if(e===`application/octet-stream`||s.get(e)?.extensions.some(e=>n.endsWith(e)&&n.length>e.length))return e;return null}function f(e){return e.includes(`application/octet-stream`)?``:e.flatMap(e=>[...s.get(e)?.extensions??[],e]).join(`,`)}var p=/[\u0000-\u001f\u007f-\u009f\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069<>:"|?*]/g,m=/^[\s.]+|[\s.]+$/g,h=/^(con|prn|aux|nul|com[0-9]|lpt[0-9])(\.|$)/i,g=e=>new TextEncoder().encode(e).length;function _(e,t){let n=s.get(t)?.extensions??s.get(`application/octet-stream`).extensions,r=typeof e==`string`?e.slice(0,4096):``;r=r.slice(Math.max(r.lastIndexOf(`/`),r.lastIndexOf(`\\`))+1),r=Array.from(r).filter(e=>e.length===2||e<`\ud800`||e>`\udfff`).join(``).replace(p,``).replace(m,``);let i=r.toLowerCase(),o=n.find(e=>i.endsWith(e)&&i.length>e.length),c;o?(o=r.slice(r.length-o.length),c=r.slice(0,r.length-o.length)):(o=n[0],c=r),c=c.replace(m,``),h.test(c)&&(c=`_${c}`);let l=Array.from(c).slice(0,100-o.length);for(;l.length>0&&g(l.join(``)+o)>a;)l=l.slice(0,-1);return c=l.join(``).replace(m,``),(c===``?`file`:c)+o}function v(e){let t=typeof e==`string`?e:``,n=t.slice(Math.max(t.lastIndexOf(`/`),t.lastIndexOf(`\\`))+1).replace(/[\u0000-\u001f\u007f-\u009f]/g,``);return Array.from(n).slice(0,255).join(``)}function y(e){return new TextDecoder(`utf-8`).decode(e)}async function b(e){let t=x(await e),[r,i,{QuickJSWASMModule:a}]=await Promise.all([t.importModuleLoader().then(x),t.importFFI(),n(()=>import(`./module-ES6BEMUI-CDTIpMiA.js`).then(x),[],import.meta.url)]),o=await r();return o.type=`sync`,new a(o,new i(o))}function x(e){return e&&`default`in e&&e.default?e.default&&`default`in e.default&&e.default.default?e.default.default:e.default:e}var S={type:`sync`,importFFI:()=>n(()=>import(`./ffi-4V2b7xu3.js`).then(e=>e.QuickJSFFI),[],import.meta.url),importModuleLoader:()=>n(()=>import(`./emscripten-module.browser-XIKQQPVU-CjcPeGu2.js`).then(e=>e.default),[],import.meta.url)},C=`
(function () {
  var store = Object.create(null);
  var nextId = 1;
  // Taken once, before any world script runs, so that what the host calls cannot be slowed by a world rewriting them.
  var parseJson = JSON.parse;
  var isArray = Array.isArray;
  var reflectApply = Reflect.apply;
  globalThis.__cb = {
    store: function (fn) {
      // A named-global-string callback (the legacy World API convention) resolves to
      // its global function; a real closure is stored directly. Anything
      // non-callable is rejected (returns 0 — an id that never resumes).
      var target = fn;
      if (typeof target === 'string') {
        target = globalThis[target];
      }
      if (typeof target !== 'function') {
        return 0;
      }
      var id = nextId++;
      store[id] = target;
      return id;
    },
    resume: function (id, argsJson) {
      // Own-property guard: a wire id must never resolve to a prototype member. The store has no prototype, so \`in\`
      // sees only its own keys. Here and below nothing is looked up that a script could have replaced since the
      // bootstrap ran (a world may rewrite Object.prototype.hasOwnProperty, JSON.parse or Function.prototype.apply):
      // the host calls this, and only the world's own callback should spend the world's time.
      if (!(id in store)) {
        return;
      }
      var fn = store[id];
      var args = [];
      if (typeof argsJson === 'string' && argsJson.length > 0) {
        try {
          var parsed = parseJson(argsJson);
          if (isArray(parsed)) {
            args = parsed;
          }
        } catch (e) {
          args = [];
        }
      }
      var ret = reflectApply(fn, undefined, args);
      // A callback (timer / onLoaded / CallAsynchronously) may be an
      // ASYNC function whose returned promise REJECTS later; that rejection would
      // otherwise be dropped silently (no host rejection tracker in emscripten-core
      // 0.32). Route it to console.error — the SAME surface a SYNC handler throw uses.
      // __reportAsyncError is defined by the World-API prelude (injected AFTER this
      // bootstrap; present by the time resume runs at tick time).
      if (ret && typeof ret.then === 'function') {
        ret.then(undefined, function (e) {
          if (typeof globalThis.__reportAsyncError === 'function') {
            globalThis.__reportAsyncError(e);
          }
        });
      }
      return ret;
    },
    release: function (id) {
      // The host calls this, often while a script's deadline runs and sometimes after it. It looks up nothing a script
      // can change: the store has no prototype, so deleting a key it lacks does nothing.
      delete store[id];
    },
    // The count of live stored callbacks, so a test can prove that a
    // re-registered message callback does NOT leak store entries over N
    // re-registrations. Own-property-safe key count.
    count: function () {
      return Object.keys(store).length;
    },
  };

  // Timer shims — store the callback + hand the integer id to the host.
  // The World API's Time.* (in the prelude) rides the same plumbing.
  globalThis.setTimeout = function (fn, ms) {
    var id = globalThis.__cb.store(fn);
    if (id === 0) return 0;
    return globalThis.__scheduleTimer('timeout', id, (ms | 0));
  };
  globalThis.setInterval = function (fn, ms) {
    var id = globalThis.__cb.store(fn);
    if (id === 0) return 0;
    return globalThis.__scheduleTimer('interval', id, (ms | 0));
  };
  globalThis.clearTimeout = function (timerId) {
    globalThis.__clearTimer(timerId | 0);
  };
  globalThis.clearInterval = function (timerId) {
    globalThis.__clearTimer(timerId | 0);
  };
})();
`,w=`
(function () {
  'use strict';
  var G = globalThis;
  var hasOwn = Object.prototype.hasOwnProperty;

  function defGetter(ctor, name, fn) {
    Object.defineProperty(ctor, name, { get: fn, configurable: false, enumerable: false });
  }

  // ==================== WorldTypes ====================

  // ---- Vector3 ----
  function Vector3(x, y, z) {
    this.x = x === undefined ? 0 : x;
    this.y = y === undefined ? 0 : y;
    this.z = z === undefined ? 0 : z;
  }
  defGetter(Vector3.prototype, 'magnitude', function () {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  });
  defGetter(Vector3.prototype, 'squaredMagnitude', function () {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  });
  Vector3.prototype.GetNormalized = function () {
    var m = this.magnitude; var s = m === 0 ? 0 : 1 / m;
    return new Vector3(this.x * s, this.y * s, this.z * s);
  };
  Vector3.prototype.Normalize = function () {
    var m = this.magnitude; var s = m === 0 ? 0 : 1 / m;
    this.x *= s; this.y *= s; this.z *= s;
  };
  Vector3.prototype.AreEqual = function (o) {
    return !!o && o.x === this.x && o.y === this.y && o.z === this.z;
  };
  Vector3.prototype.ToString = function () {
    return '(' + this.x + ', ' + this.y + ', ' + this.z + ')';
  };
  defGetter(Vector3, 'zero', function () { return new Vector3(0, 0, 0); });
  defGetter(Vector3, 'one', function () { return new Vector3(1, 1, 1); });
  defGetter(Vector3, 'up', function () { return new Vector3(0, 1, 0); });
  defGetter(Vector3, 'down', function () { return new Vector3(0, -1, 0); });
  defGetter(Vector3, 'left', function () { return new Vector3(-1, 0, 0); });
  defGetter(Vector3, 'right', function () { return new Vector3(1, 0, 0); });
  defGetter(Vector3, 'forward', function () { return new Vector3(0, 0, 1); });
  defGetter(Vector3, 'back', function () { return new Vector3(0, 0, -1); });
  defGetter(Vector3, 'positiveInfinity', function () { return new Vector3(Infinity, Infinity, Infinity); });
  defGetter(Vector3, 'negativeInfinity', function () { return new Vector3(-Infinity, -Infinity, -Infinity); });
  Vector3.GetDotProduct = function (a, b) { return a.x * b.x + a.y * b.y + a.z * b.z; };
  Vector3.GetCrossProduct = function (a, b) {
    return new Vector3(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);
  };
  Vector3.GetDistance = function (a, b) {
    var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  };
  Vector3.GetAngle = function (a, b) {
    var m = a.magnitude * b.magnitude;
    if (m === 0) return 0;
    var c = Vector3.GetDotProduct(a, b) / m;
    if (c > 1) c = 1; if (c < -1) c = -1;
    return Math.acos(c) * 180 / Math.PI;
  };
  Vector3.LinearlyInterpolatePercent = function (a, b, t) {
    if (t < 0) t = 0; if (t > 1) t = 1;
    return new Vector3(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, a.z + (b.z - a.z) * t);
  };
  Vector3.LinearlyInterpolatePercentUnclamped = function (vector1, vector2, percent) {
    return new Vector3(vector1.x + (vector2.x - vector1.x) * percent, vector1.y + (vector2.y - vector1.y) * percent, vector1.z + (vector2.z - vector1.z) * percent);
  };
  // Move from vector1 toward vector2 by at most maxDistance; a negative
  // distance moves away. Arriving exactly returns vector2.
  Vector3.LinearlyInterpolate = function (vector1, vector2, maxDistance) {
    var tx = vector2.x - vector1.x, ty = vector2.y - vector1.y, tz = vector2.z - vector1.z;
    var sq = tx * tx + ty * ty + tz * tz;
    if (sq === 0 || (maxDistance >= 0 && sq <= maxDistance * maxDistance)) return new Vector3(vector2.x, vector2.y, vector2.z);
    var d = Math.sqrt(sq);
    return new Vector3(vector1.x + tx / d * maxDistance, vector1.y + ty / d * maxDistance, vector1.z + tz / d * maxDistance);
  };
  // The component of vector along normal; a zero normal projects to zero.
  Vector3.Project = function (vector, normal) {
    var sq = Vector3.GetDotProduct(normal, normal);
    if (sq < 1.17549435e-38) return new Vector3(0, 0, 0);
    var k = Vector3.GetDotProduct(vector, normal) / sq;
    return new Vector3(normal.x * k, normal.y * k, normal.z * k);
  };
  // vector with its component along the plane's normal removed; a zero normal leaves it whole.
  Vector3.ProjectOnPlane = function (vector, normalOfPlane) {
    var sq = Vector3.GetDotProduct(normalOfPlane, normalOfPlane);
    if (sq < 1.17549435e-38) return new Vector3(vector.x, vector.y, vector.z);
    var k = Vector3.GetDotProduct(vector, normalOfPlane) / sq;
    return new Vector3(vector.x - normalOfPlane.x * k, vector.y - normalOfPlane.y * k, vector.z - normalOfPlane.z * k);
  };
  // Reflect vector off the plane the normal describes (the normal is used as given).
  Vector3.GetReflectedVector = function (vector, normal) {
    var f = -2 * Vector3.GetDotProduct(normal, vector);
    return new Vector3(f * normal.x + vector.x, f * normal.y + vector.y, f * normal.z + vector.z);
  };
  // The angle between two vectors in degrees, signed by whether their cross
  // product points along axis; a zero cross product reads as positive.
  Vector3.GetSignedAngle = function (vector1, vector2, axis) {
    var c = Vector3.GetCrossProduct(vector1, vector2);
    var sign = Vector3.GetDotProduct(axis, c) >= 0 ? 1 : -1;
    return Vector3.GetAngle(vector1, vector2) * sign;
  };
  Vector3.GetMin = function (vector1, vector2) {
    return new Vector3(Math.min(vector1.x, vector2.x), Math.min(vector1.y, vector2.y), Math.min(vector1.z, vector2.z));
  };
  Vector3.GetMax = function (vector1, vector2) {
    return new Vector3(Math.max(vector1.x, vector2.x), Math.max(vector1.y, vector2.y), Math.max(vector1.z, vector2.z));
  };
  // The vector, shortened to maxLength when longer.
  Vector3.GetClampedVector3 = function (vector, maxLength) {
    var sq = vector.x * vector.x + vector.y * vector.y + vector.z * vector.z;
    if (sq > maxLength * maxLength) {
      var k = maxLength / Math.sqrt(sq);
      return new Vector3(vector.x * k, vector.y * k, vector.z * k);
    }
    return new Vector3(vector.x, vector.y, vector.z);
  };
  // A unit vector perpendicular to a unit n: whichever axis pairing is well conditioned.
  function orthoNormalVector(n) {
    if (Math.abs(n.z) > 0.7071067811865476) {
      var a = 1 / Math.sqrt(n.y * n.y + n.z * n.z);
      return new Vector3(0, -n.z * a, n.y * a);
    }
    var b = 1 / Math.sqrt(n.x * n.x + n.y * n.y);
    return new Vector3(-n.y * b, n.x * b, 0);
  }
  // Normalise vector1 and make vector2 unit and perpendicular to it; a
  // vector2 along vector1 becomes some unit perpendicular. The legacy API
  // returns a pair as Item1 (the normal) and Item2 (the tangent).
  Vector3.prototype.GetNormalizedAndOrthagonal = function (vector1, vector2) {
    var m = Math.sqrt(vector1.x * vector1.x + vector1.y * vector1.y + vector1.z * vector1.z);
    var n = m > 1e-6 ? new Vector3(vector1.x / m, vector1.y / m, vector1.z / m) : new Vector3(1, 0, 0);
    var d = Vector3.GetDotProduct(vector2, n);
    var t = new Vector3(vector2.x - n.x * d, vector2.y - n.y * d, vector2.z - n.z * d);
    var tm = t.magnitude;
    if (tm > 1e-6) { t.x /= tm; t.y /= tm; t.z /= tm; } else { t = orthoNormalVector(n); }
    return { Item1: n, Item2: t };
  };

  // ---- Vector2 / Vector4 (cheap siblings) ----
  function Vector2(x, y) {
    this.x = x === undefined ? 0 : x;
    this.y = y === undefined ? 0 : y;
  }
  defGetter(Vector2.prototype, 'magnitude', function () {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  });
  Vector2.prototype.ToString = function () { return '(' + this.x + ', ' + this.y + ')'; };
  defGetter(Vector2, 'zero', function () { return new Vector2(0, 0); });
  defGetter(Vector2, 'one', function () { return new Vector2(1, 1); });

  function Vector4(x, y, z, w) {
    this.x = x === undefined ? 0 : x;
    this.y = y === undefined ? 0 : y;
    this.z = z === undefined ? 0 : z;
    this.w = w === undefined ? 0 : w;
  }
  Vector4.prototype.ToString = function () {
    return '(' + this.x + ', ' + this.y + ', ' + this.z + ', ' + this.w + ')';
  };
  defGetter(Vector4, 'zero', function () { return new Vector4(0, 0, 0, 0); });
  defGetter(Vector4, 'one', function () { return new Vector4(1, 1, 1, 1); });

  // ---- Quaternion ----
  // NOTE: the parameterless ctor is (0,0,0,0), NOT identity, as in the legacy API.
  // Two shapes: (x, y, z, w) components, or (angle, axis) — degrees about a
  // Vector3, as the legacy API's second constructor. A zero axis is the identity.
  function Quaternion(x, y, z, w) {
    if (y !== null && typeof y === 'object' && z === undefined && w === undefined) {
      var ax = y.x, ay = y.y, az = y.z;
      var am = Math.sqrt(ax * ax + ay * ay + az * az);
      if (!(am > 1e-6) || typeof x !== 'number' || x !== x) { this.x = 0; this.y = 0; this.z = 0; this.w = 1; return; }
      var half = x * DEG2RAD / 2, sn = Math.sin(half) / am;
      this.x = ax * sn; this.y = ay * sn; this.z = az * sn; this.w = Math.cos(half);
      return;
    }
    this.x = x === undefined ? 0 : x;
    this.y = y === undefined ? 0 : y;
    this.z = z === undefined ? 0 : z;
    this.w = w === undefined ? 0 : w;
  }
  var DEG2RAD = Math.PI / 180, RAD2DEG = 180 / Math.PI;
  defGetter(Quaternion, 'identity', function () { return new Quaternion(0, 0, 0, 1); });
  Quaternion.Combine = function (a, b) {
    // Hamilton product (the '*' operator's impl — pure math).
    return new Quaternion(
      a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y,
      a.w * b.y - a.x * b.z + a.y * b.w + a.z * b.x,
      a.w * b.z + a.x * b.y - a.y * b.x + a.z * b.w,
      a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z
    );
  };
  Quaternion.GetDotProduct = function (a, b) {
    return a.x * b.x + a.y * b.y + a.z * b.z + a.w * b.w;
  };
  Quaternion.GetNormalized = function (q) {
    var m = Math.sqrt(q.x * q.x + q.y * q.y + q.z * q.z + q.w * q.w);
    var s = m === 0 ? 0 : 1 / m;
    return new Quaternion(q.x * s, q.y * s, q.z * s, q.w * s);
  };
  Quaternion.prototype.AreEqual = function (o) {
    return !!o && o.x === this.x && o.y === this.y && o.z === this.z && o.w === this.w;
  };
  Quaternion.prototype.ToString = function () {
    return '(' + this.x + ', ' + this.y + ', ' + this.z + ', ' + this.w + ')';
  };
  // The angle between two rotations in degrees; rotations within 1e-6 of equal read as 0.
  Quaternion.GetAngle = function (quaternion1, quaternion2) {
    var d = Math.min(Math.abs(Quaternion.GetDotProduct(quaternion1, quaternion2)), 1);
    return d > 1 - 1e-6 ? 0 : Math.acos(d) * 2 * RAD2DEG;
  };
  // Euler angles in degrees: z about z, then x about x, then y about y, each
  // about the world axes (left-handed, +y up) — the product Qy·Qx·Qz.
  Quaternion.FromEulerAngles = function (x, y, z) {
    var hx = x * DEG2RAD / 2, hy = y * DEG2RAD / 2, hz = z * DEG2RAD / 2;
    var cX = Math.cos(hx), sX = Math.sin(hx), cY = Math.cos(hy), sY = Math.sin(hy), cZ = Math.cos(hz), sZ = Math.sin(hz);
    return new Quaternion(
      sX * cY * cZ + cX * sY * sZ,
      cX * sY * cZ - sX * cY * sZ,
      cX * cY * sZ - sX * sY * cZ,
      cX * cY * cZ + sX * sY * sZ
    );
  };
  // Each angle in [0, 360): a value within 0.0001 rad under zero reads as zero.
  function makePositive(deg) {
    var negativeFlip = -0.0001 * RAD2DEG, positiveFlip = 360 + negativeFlip;
    if (deg < negativeFlip) return deg + 360;
    if (deg > positiveFlip) return deg - 360;
    return deg;
  }
  // The inverse of FromEulerAngles: the same order, read back from the
  // rotation matrix. At the poles (x = ±90°) z is 0 and y carries the rest.
  Quaternion.prototype.GetEulerAngles = function () {
    var n = Quaternion.GetNormalized(this), x = n.x, y = n.y, z = n.z, w = n.w;
    var m12 = 2 * (y * z - w * x);
    var ex, ey, ez;
    if (m12 < 0.999999 && m12 > -0.999999) {
      ex = Math.asin(-m12);
      ey = Math.atan2(2 * (x * z + w * y), 1 - 2 * (x * x + y * y));
      ez = Math.atan2(2 * (x * y + w * z), 1 - 2 * (x * x + z * z));
    } else {
      var m00 = 1 - 2 * (y * y + z * z), m01 = 2 * (x * y - w * z);
      ex = m12 <= -0.999999 ? Math.PI / 2 : -Math.PI / 2;
      ey = m12 <= -0.999999 ? Math.atan2(m01, m00) : Math.atan2(-m01, m00);
      ez = 0;
    }
    return new Vector3(makePositive(ex * RAD2DEG), makePositive(ey * RAD2DEG), makePositive(ez * RAD2DEG));
  };
  // The rotation whose +z is forward and whose +y is as near up as that allows;
  // a zero forward, or an up along forward, gives the identity.
  Quaternion.CreateLookRotation = function (forward, up) {
    if (up === undefined) up = Vector3.up;
    var fm = forward.magnitude;
    if (!(fm > 1e-6)) return Quaternion.identity;
    var f = new Vector3(forward.x / fm, forward.y / fm, forward.z / fm);
    var r = Vector3.GetCrossProduct(up, f);
    var rm = r.magnitude;
    if (!(rm > 1e-6)) return Quaternion.identity;
    r.x /= rm; r.y /= rm; r.z /= rm;
    var u = Vector3.GetCrossProduct(f, r);
    // Columns r, u, f of the rotation matrix → quaternion.
    var m00 = r.x, m01 = u.x, m02 = f.x, m10 = r.y, m11 = u.y, m12 = f.y, m20 = r.z, m21 = u.z, m22 = f.z;
    var t = m00 + m11 + m22, q;
    if (t > 0) {
      var s = Math.sqrt(t + 1) * 2;
      q = new Quaternion((m21 - m12) / s, (m02 - m20) / s, (m10 - m01) / s, 0.25 * s);
    } else if (m00 > m11 && m00 > m22) {
      var s0 = Math.sqrt(1 + m00 - m11 - m22) * 2;
      q = new Quaternion(0.25 * s0, (m01 + m10) / s0, (m02 + m20) / s0, (m21 - m12) / s0);
    } else if (m11 > m22) {
      var s1 = Math.sqrt(1 + m11 - m00 - m22) * 2;
      q = new Quaternion((m01 + m10) / s1, 0.25 * s1, (m12 + m21) / s1, (m02 - m20) / s1);
    } else {
      var s2 = Math.sqrt(1 + m22 - m00 - m11) * 2;
      q = new Quaternion((m02 + m20) / s2, (m12 + m21) / s2, 0.25 * s2, (m10 - m01) / s2);
    }
    return Quaternion.GetNormalized(q);
  };
  // The conjugate over the squared length: the inverse of any quaternion, the conjugate of a unit one.
  Quaternion.GetInverse = function (quaternion) {
    var sq = quaternion.x * quaternion.x + quaternion.y * quaternion.y + quaternion.z * quaternion.z + quaternion.w * quaternion.w;
    if (sq === 0) return new Quaternion(0, 0, 0, 0);
    return new Quaternion(-quaternion.x / sq, -quaternion.y / sq, -quaternion.z / sq, quaternion.w / sq);
  };
  // Blend toward the nearer spelling of quaternion2 (q and −q are one rotation), normalised.
  function lerpQuaternion(a, b, t) {
    var sign = Quaternion.GetDotProduct(a, b) < 0 ? -1 : 1;
    return Quaternion.GetNormalized(new Quaternion(
      a.x + (b.x * sign - a.x) * t, a.y + (b.y * sign - a.y) * t, a.z + (b.z * sign - a.z) * t, a.w + (b.w * sign - a.w) * t
    ));
  }
  Quaternion.LinearlyInterpolatePercent = function (quaternion1, quaternion2, percent) {
    if (percent < 0) percent = 0; if (percent > 1) percent = 1;
    return lerpQuaternion(quaternion1, quaternion2, percent);
  };
  Quaternion.LinearlyInterpolatePercentUnclamped = function (quaternion1, quaternion2, percent) {
    return lerpQuaternion(quaternion1, quaternion2, percent);
  };
  // Spherical interpolation along the shorter path; near-equal inputs blend linearly.
  function slerpQuaternion(a, b, t) {
    var d = Quaternion.GetDotProduct(a, b), sign = 1;
    if (d < 0) { d = -d; sign = -1; }
    if (d > 0.9995) return lerpQuaternion(a, b, t);
    var theta = Math.acos(d), st = Math.sin(theta);
    var wa = Math.sin((1 - t) * theta) / st, wb = Math.sin(t * theta) / st * sign;
    return new Quaternion(a.x * wa + b.x * wb, a.y * wa + b.y * wb, a.z * wa + b.z * wb, a.w * wa + b.w * wb);
  }
  Quaternion.SphericallyInterpolate = function (quaternion1, quaternion2, percent) {
    if (percent < 0) percent = 0; if (percent > 1) percent = 1;
    return slerpQuaternion(quaternion1, quaternion2, percent);
  };
  Quaternion.SphericallyInterpolateUnclamped = function (quaternion1, quaternion2, percent) {
    return slerpQuaternion(quaternion1, quaternion2, percent);
  };
  // Rotate from quaternion1 toward quaternion2 by at most maxDegrees.
  Quaternion.Interpolate = function (quaternion1, quaternion2, maxDegrees) {
    var angle = Quaternion.GetAngle(quaternion1, quaternion2);
    if (angle === 0) return new Quaternion(quaternion2.x, quaternion2.y, quaternion2.z, quaternion2.w);
    return slerpQuaternion(quaternion1, quaternion2, Math.min(1, maxDegrees / angle));
  };
  // The legacy name for the same step: a distance in degrees.
  Quaternion.LinearlyInterpolate = function (quaternion1, quaternion2, maxDistance) {
    return Quaternion.Interpolate(quaternion1, quaternion2, maxDistance);
  };
  // The shortest arc from one direction to another; antiparallel directions
  // turn half a circle about a perpendicular; a zero direction is the identity.
  Quaternion.GetRotationFromToVector3s = function (from, to) {
    var fm = from.magnitude, tm = to.magnitude;
    if (!(fm > 1e-6) || !(tm > 1e-6)) return Quaternion.identity;
    var f = new Vector3(from.x / fm, from.y / fm, from.z / fm), t = new Vector3(to.x / tm, to.y / tm, to.z / tm);
    var d = Vector3.GetDotProduct(f, t);
    if (d > 1 - 1e-6) return Quaternion.identity;
    if (d < -1 + 1e-6) {
      var axis = orthoNormalVector(f);
      return new Quaternion(axis.x, axis.y, axis.z, 0);
    }
    var s = Math.sqrt((1 + d) * 2), c = Vector3.GetCrossProduct(f, t);
    return Quaternion.GetNormalized(new Quaternion(c.x / s, c.y / s, c.z / s, s * 0.5));
  };
  // The angle in degrees and the unit axis; the identity's axis is (1, 0, 0).
  Quaternion.prototype.GetAngleAxis = function () {
    var n = Quaternion.GetNormalized(this);
    var w = Math.min(1, Math.max(-1, n.w));
    var angle = 2 * Math.acos(w);
    var s = Math.sqrt(1 - w * w);
    var axis = s < 1e-6 ? new Vector3(1, 0, 0) : new Vector3(n.x / s, n.y / s, n.z / s);
    return { Item1: angle * RAD2DEG, Item2: axis };
  };

  // ---- Color ---- (the legacy API has NO default ctor and NO ToString)
  function Color(r, g, b, a) {
    this.r = r; this.g = g; this.b = b; this.a = a;
  }
  defGetter(Color, 'black', function () { return new Color(0, 0, 0, 1); });
  defGetter(Color, 'blue', function () { return new Color(0, 0, 1, 1); });
  defGetter(Color, 'clear', function () { return new Color(0, 0, 0, 0); });
  defGetter(Color, 'cyan', function () { return new Color(0, 1, 1, 1); });
  defGetter(Color, 'gray', function () { return new Color(0.5, 0.5, 0.5, 1); });
  defGetter(Color, 'grey', function () { return new Color(0.5, 0.5, 0.5, 1); });
  defGetter(Color, 'green', function () { return new Color(0, 1, 0, 1); });
  defGetter(Color, 'magenta', function () { return new Color(1, 0, 1, 1); });
  defGetter(Color, 'red', function () { return new Color(1, 0, 0, 1); });
  defGetter(Color, 'white', function () { return new Color(1, 1, 1, 1); });
  defGetter(Color, 'yellow', function () { return new Color(1, 0.92, 0.016, 1); });

  // ---- EntityPhysicalProperties ----
  // A plain value class world scripts construct: \`new EntityPhysicalProperties(
  // angularDrag, centerOfMass, drag, gravitational, mass)\` (all nullable — a
  // typical call is \`(null, null, null, gravity, null)\`). Handed to
  // CharacterEntity.SetPhysicalProperties(props); crosses to the host as plain data.
  function EntityPhysicalProperties(angularDrag, centerOfMass, drag, gravitational, mass) {
    this.angularDrag = angularDrag === undefined ? null : angularDrag;
    this.centerOfMass = centerOfMass === undefined ? null : centerOfMass;
    this.drag = drag === undefined ? null : drag;
    this.gravitational = gravitational === undefined ? null : gravitational;
    this.mass = mass === undefined ? null : mass;
  }

  // ---- UUID ---- (randomness via the host bridge __uuid)
  var EMPTY_UUID = '00000000-0000-0000-0000-000000000000';
  function UUID(input) {
    this._value = (input === undefined || input === null) ? EMPTY_UUID : String(input);
  }
  UUID.NewUUID = function () {
    var s = (typeof G.__uuid === 'function') ? G.__uuid() : EMPTY_UUID;
    return new UUID(s || EMPTY_UUID);
  };
  UUID.Parse = function (input) { return new UUID(input); };
  UUID.prototype.ToString = function () { return this._value; };

  // ==================== Logging (host-bridged) ====================
  function logAt(level, message) {
    if (typeof G.__log === 'function') {
      G.__log(level, message === undefined || message === null ? '' : String(message));
    }
  }
  var Logging = {
    Type: { Default: 'default', Debug: 'debug', Warning: 'warning', Error: 'error' },
    Log: function (message, type) { logAt(typeof type === 'string' ? type : 'default', message); },
    LogDebug: function (message) { logAt('debug', message); },
    LogWarning: function (message) { logAt('warning', message); },
    LogError: function (message) { logAt('error', message); }
  };

  // ==================== Time (rides the callback-registry timer plumbing) ====================
  var intervalIds = Object.create(null); // uuid-string -> host timerId (own-prop-guarded)
  var frameIds = Object.create(null); // uuid-string -> host frame-callback id (own-prop-guarded)
  function toMs(seconds) {
    var s = Number(seconds);
    if (!isFinite(s) || s < 0) s = 0;
    return Math.round(s * 1000);
  }
  var Time = {
    // SetInterval(function, seconds) -> UUID. The callback is a closure OR a
    // function-NAME string (the legacy World API convention) — both ride __cb.store.
    SetInterval: function (fn, seconds) {
      var cbId = G.__cb.store(fn);
      if (cbId === 0) return null;
      var timerId = G.__scheduleTimer('interval', cbId, toMs(seconds));
      var uuid = UUID.NewUUID();
      intervalIds[uuid.ToString()] = timerId;
      return uuid;
    },
    // StopInterval(id) — accepts a UUID or its string form.
    StopInterval: function (id) {
      var key = (id && typeof id.ToString === 'function') ? id.ToString() : String(id);
      if (!hasOwn.call(intervalIds, key)) return false;
      G.__clearTimer(intervalIds[key]);
      delete intervalIds[key];
      return true;
    },
    // SetTimeout(function, seconds) -> fires once. Deliberately differs from the
    // legacy API's code-string + ms: a callback + seconds is safer (no code
    // string to evaluate) and matches SetInterval.
    SetTimeout: function (fn, seconds) {
      var cbId = G.__cb.store(fn);
      if (cbId === 0) return false;
      G.__scheduleTimer('timeout', cbId, toMs(seconds));
      return true;
    },
    // CallAsynchronously(function) — one-shot on the next tick.
    CallAsynchronously: function (fn) {
      var cbId = G.__cb.store(fn);
      if (cbId === 0) return false;
      G.__scheduleTimer('timeout', cbId, 0);
      return true;
    },
    // OnFrame(function) -> UUID, or null when refused (script interface §2.1). The callback gets the frame's step in
    // seconds, once for every frame drawn. A closure or a function's NAME, as for SetInterval.
    OnFrame: function (fn) {
      var cbId = G.__cb.store(fn);
      if (cbId === 0) return null;
      var frameId = G.__onFrame(cbId);
      if (!frameId) {
        G.__cb.release(cbId);
        return null;
      }
      var uuid = UUID.NewUUID();
      frameIds[uuid.ToString()] = frameId;
      return uuid;
    },
    // StopOnFrame(id) — a UUID or its string form; false for one that is not running.
    StopOnFrame: function (id) {
      var key = (id && typeof id.ToString === 'function') ? id.ToString() : String(id);
      if (!hasOwn.call(frameIds, key)) return false;
      var stopped = G.__stopOnFrame(frameIds[key]) === true;
      delete frameIds[key];
      return stopped;
    },
    // SetWorldClock(time, rate) — the world's time in seconds now, and its seconds per second of the visitor's (1 if
    // left out; 0 holds it, negative runs it backward). SetWorldClock(null) gives the clock back (script interface §2.2).
    SetWorldClock: function (time, rate) {
      if (time === null) return G.__timeSetWorldClock(null, 1) === true;
      if (rate === undefined) rate = 1;
      if (typeof time !== 'number' || typeof rate !== 'number' || !isFinite(time) || !isFinite(rate)) return false;
      return G.__timeSetWorldClock(time, rate) === true;
    },
    // GetWorldClock() -> { time, rate } as of this call, or null where the world has set none.
    GetWorldClock: function () {
      var c = G.__timeGetWorldClock();
      return c ? { time: c.time, rate: c.rate } : null;
    }
  };

  // ==================== Context (sandbox-side) ====================
  var CONTEXTS = Object.create(null);
  G.INTERNAL_CONTEXTS_ = CONTEXTS; // the global name legacy world scripts expect
  var Context = {
    DefineContext: function (name, value) {
      if (typeof name !== 'string') return;
      CONTEXTS[name] = value;
    },
    GetContext: function (name) {
      if (typeof name !== 'string' || !hasOwn.call(CONTEXTS, name)) return null;
      return CONTEXTS[name];
    }
  };

  // ==================== WorldStorage (host-bridged, world-scoped) ====================
  var WorldStorage = {
    SetItem: function (key, value) {
      G.__worldStorageSet(String(key), value === undefined || value === null ? null : String(value));
    },
    GetItem: function (key) {
      var v = G.__worldStorageGet(String(key));
      return v === undefined ? null : v;
    }
  };

  // ==================== LocalStorage (host-bridged, per world folder) ====================
  var LocalStorage = {
    SetItem: function (key, value) {
      G.__localStorageSet(String(key), value === undefined || value === null ? null : String(value));
    },
    GetItem: function (key) {
      var v = G.__localStorageGet(String(key));
      return v === undefined ? null : v;
    },
    RemoveItem: function (key) {
      G.__localStorageRemove(String(key));
    }
  };

  // ==================== console (v4-native) ====================
  // Routes to the SAME leveled runtime logger as Logging.* (via logAt → the host
  // __log bridge → the shell's runtime logger). Level map: log/info → 'default'
  // (log.info), debug → 'debug' (log.debug), warn → 'warning' (log.warn), error →
  // 'error' (log.error) — so the \`log\` reserved URL param governs console.* EXACTLY
  // as it governs Logging.*, and console.log + Logging.Log land in ONE place. The
  // legacy World API had NO console; this modern tier fills that gap. Multi-arg + object
  // stringify happens SANDBOX-SIDE (a plain string reaches the host — no live
  // handle crosses; toHostSafe is the backstop).
  function consoleStr(v) {
    if (typeof v === 'string') return v;
    if (v === null) return 'null';
    if (v === undefined) return 'undefined';
    if (typeof v === 'object') {
      // Read the ToString PROPERTY inside the try too — a throwing
      // ToString GETTER must not throw into the world (a diagnostic must never crash
      // the script). Fall through to guarded JSON.stringify → '[object]'.
      try { var ts = v.ToString; if (typeof ts === 'function') return String(ts.call(v)); } catch (e) {}
      try { return JSON.stringify(v); } catch (e) { return '[object]'; }
    }
    return String(v);
  }
  function consoleJoin(args) {
    var parts = [];
    for (var i = 0; i < args.length; i++) parts.push(consoleStr(args[i]));
    return parts.join(' ');
  }
  var consoleObj = {
    log: function () { logAt('default', consoleJoin(arguments)); },
    info: function () { logAt('default', consoleJoin(arguments)); },
    debug: function () { logAt('debug', consoleJoin(arguments)); },
    warn: function () { logAt('warning', consoleJoin(arguments)); },
    error: function () { logAt('error', consoleJoin(arguments)); }
  };

  // ==================== unhandled-rejection surfacing ====================
  // QuickJS-emscripten 0.32 has NO host promise-rejection tracker (the SETTER is
  // absent — applyBaseRuntimeOptions never reads promiseRejectionHandler; verified),
  // so a rejection that reaches no handler is otherwise dropped SILENTLY. We route
  // the two places the HOST discards a callback result (an async timer/onLoaded via
  // __cb.resume, an async input/on-load handler via sandbox.dispatch) + a
  // fire-and-forget *Async factory rejection to console.error — the SAME surface a
  // SYNC handler throw uses. A BARE Promise.reject not passed through our wrappers is
  // still dropped (the residual web-platform-limit).
  function reportAsyncError(err) {
    var msg = (err && err.message != null) ? err.message : err;
    consoleObj.error('Uncaught (in promise):', msg);
  }
  // Attach a rejection route to a value IF it is a thenable; return it unchanged.
  // Used by sandbox.dispatch on a handler's result (an async input/on-load handler
  // that throws → logged, dropped-not-fatal). A non-thenable value is untouched.
  function guardAsync(v) {
    if (v && typeof v.then === 'function') {
      v.then(undefined, function (e) { reportAsyncError(e); });
    }
    return v;
  }
  G.__reportAsyncError = reportAsyncError;
  G.__guardAsync = guardAsync;

  // ==================== Entity surface (handle-as-id) ====================
  // A handle is a SANDBOX-SIDE wrapper over an entity-ID string (this._id). Every
  // accessor calls a __entity*/__world*/__camera* host bridge keyed by the id;
  // NO live Babylon node ever crosses the boundary. Host returns are re-wrapped
  // as Vector3/Quaternion/handles here (the value types stay sandbox-side).

  function BaseEntity(id) { this._id = id == null ? null : String(id); }
  Object.defineProperty(BaseEntity.prototype, 'id', {
    get: function () { return new UUID(this._id); },
    configurable: false, enumerable: false
  });
  Object.defineProperty(BaseEntity.prototype, 'tag', {
    get: function () { var t = G.__entityGetTag(this._id); return t === undefined ? null : t; },
    configurable: false, enumerable: false
  });
  BaseEntity.prototype.GetPosition = function (local) {
    var p = G.__entityGetPosition(this._id, !!local);
    return p ? new Vector3(p.x, p.y, p.z) : null;
  };
  BaseEntity.prototype.SetPosition = function (position, local) {
    return G.__entitySetPosition(this._id, position, !!local);
  };
  BaseEntity.prototype.GetRotation = function (local) {
    var r = G.__entityGetRotation(this._id, !!local);
    return r ? new Quaternion(r.x, r.y, r.z, r.w) : null;
  };
  BaseEntity.prototype.SetRotation = function (rotation, local) {
    return G.__entitySetRotation(this._id, rotation, !!local);
  };
  BaseEntity.prototype.GetScale = function () {
    var s = G.__entityGetScale(this._id);
    return s ? new Vector3(s.x, s.y, s.z) : null;
  };
  BaseEntity.prototype.SetScale = function (scale) {
    return G.__entitySetScale(this._id, scale);
  };
  // ---- Transform: GetTransform / Size / Euler ----
  // GetTransform returns a PLAIN snapshot from the host (no live node crosses);
  // the value types are re-wrapped SANDBOX-SIDE as Vector3/Quaternion so a
  // script's \`.forward.x\`/\`.right.x\`/\`.position.x\` reads (and .magnitude etc.)
  // work. forward/right/up are in the runtime's LH Y-up convention (host-derived
  // from Babylon's own axes). Size is REAL-WORLD dimensions (distinct from Scale);
  // Euler is DEGREES (round-trips against the stored quaternion). The trailing
  // \`local\`/\`synchronizeChange\` args mirror the legacy API signature (sync ignored).
  BaseEntity.prototype.GetTransform = function () {
    var t = G.__entityGetTransform(this._id);
    if (!t) return null;
    return {
      position: new Vector3(t.position.x, t.position.y, t.position.z),
      rotation: new Quaternion(t.rotation.x, t.rotation.y, t.rotation.z, t.rotation.w),
      scale: new Vector3(t.scale.x, t.scale.y, t.scale.z),
      forward: new Vector3(t.forward.x, t.forward.y, t.forward.z),
      right: new Vector3(t.right.x, t.right.y, t.right.z),
      up: new Vector3(t.up.x, t.up.y, t.up.z)
    };
  };
  BaseEntity.prototype.SetSize = function (size, synchronizeChange) {
    return G.__entitySetSize(this._id, size);
  };
  BaseEntity.prototype.GetSize = function () {
    var s = G.__entityGetSize(this._id);
    return s ? new Vector3(s.x, s.y, s.z) : null;
  };
  BaseEntity.prototype.SetEulerRotation = function (euler, local, synchronizeChange) {
    return G.__entitySetEulerRotation(this._id, euler, !!local);
  };
  BaseEntity.prototype.GetEulerRotation = function (local) {
    var e = G.__entityGetEulerRotation(this._id, !!local);
    return e ? new Vector3(e.x, e.y, e.z) : null;
  };
  BaseEntity.prototype.GetParent = function () {
    var pid = G.__entityGetParent(this._id);
    return pid ? wrapEntity(pid) : null;
  };
  BaseEntity.prototype.SetParent = function (parent) {
    var pid = (parent && parent._id != null) ? parent._id : null;
    return G.__entitySetParent(this._id, pid);
  };
  BaseEntity.prototype.GetChildren = function () {
    var ids = G.__entityGetChildren(this._id);
    var out = [];
    if (ids && ids.length) { for (var i = 0; i < ids.length; i++) out.push(wrapEntity(ids[i])); }
    return out;
  };
  BaseEntity.prototype.SetVisibility = function (visible) {
    return G.__entitySetVisibility(this._id, !!visible);
  };
  BaseEntity.prototype.GetVisibility = function () {
    return G.__entityGetVisibility(this._id);
  };
  BaseEntity.prototype.SetHighlight = function (highlight) {
    return G.__entitySetHighlight(this._id, !!highlight);
  };
  BaseEntity.prototype.GetHighlight = function () {
    return G.__entityGetHighlight(this._id);
  };
  BaseEntity.prototype.Delete = function () {
    return G.__entityDelete(this._id);
  };
  BaseEntity.prototype.Compare = function (other) {
    return !!other && G.__entityCompare(this._id, other._id);
  };

  // ---- BaseEntity interaction state (Static/Hidden/Physical/Placing) ----
  // TOLERANT: SetInteractionState never throws — a
  // forged/unknown state degrades to false host-side. Hidden↔visibility-off,
  // Static real, Physical/Placing degrade to Static (v4 has no physics
  // engine). The state crosses as a plain STRING (the InteractionState enum
  // values), never a live node.
  BaseEntity.prototype.SetInteractionState = function (state) {
    return G.__entitySetInteractionState(this._id, String(state));
  };
  BaseEntity.prototype.GetInteractionState = function () {
    var s = G.__entityGetInteractionState(this._id);
    return s === undefined ? null : s;
  };

  // ---- BaseEntity solid (VEML §4.1): a boolean either way, false refused if not one ----
  BaseEntity.prototype.SetSolid = function (solid) {
    return typeof solid === 'boolean' ? G.__entitySetSolid(this._id, solid) : false;
  };
  BaseEntity.prototype.GetSolid = function () {
    var s = G.__entityGetSolid(this._id);
    return s === undefined ? null : s;
  };

  // ---- BaseEntity sunlight (script interface §2.2): the share of the sun's direct light that reaches it, 0 to 1 ----
  BaseEntity.prototype.SetSunlight = function (share) {
    if (typeof share !== 'number' || !isFinite(share)) return false;
    return G.__entitySetSunlight(this._id, share < 0 ? 0 : share > 1 ? 1 : share) === true;
  };
  BaseEntity.prototype.GetSunlight = function () {
    var s = G.__entityGetSunlight(this._id);
    return typeof s === 'number' ? s : null;
  };

  // ---- BaseEntity model nodes (script interface §2.3): the parts of its model, moved by name ----
  BaseEntity.prototype.GetNodeNames = function () {
    return G.__entityGetNodeNames(this._id) || [];
  };
  BaseEntity.prototype.GetNodeTransform = function (name) {
    var t = typeof name === 'string' ? G.__entityGetNodeTransform(this._id, name) : null;
    if (!t || !t.position || !t.rotation) return null;
    return { position: new Vector3(t.position.x, t.position.y, t.position.z), rotation: new Quaternion(t.rotation.x, t.rotation.y, t.rotation.z, t.rotation.w) };
  };
  BaseEntity.prototype.SetNodeTransform = function (name, position, rotation) {
    if (typeof name !== 'string') return false;
    var p = position == null ? null : { x: position.x, y: position.y, z: position.z };
    var r = rotation == null ? null : { x: rotation.x, y: rotation.y, z: rotation.z, w: rotation.w };
    return G.__entitySetNodeTransform(this._id, name, p, r) === true;
  };
  // Whether a part is shown, and its glow: the colour its surface gives off and how many times over.
  BaseEntity.prototype.GetNodeVisible = function (name) {
    var v = typeof name === 'string' ? G.__entityGetNodeVisible(this._id, name) : null;
    return typeof v === 'boolean' ? v : null;
  };
  BaseEntity.prototype.SetNodeVisible = function (name, visible) {
    if (typeof name !== 'string' || typeof visible !== 'boolean') return false;
    return G.__entitySetNodeVisible(this._id, name, visible) === true;
  };
  BaseEntity.prototype.GetNodeEmissive = function (name) {
    var e = typeof name === 'string' ? G.__entityGetNodeEmissive(this._id, name) : null;
    if (!e || !e.color) return null;
    return { color: new Color(e.color.r, e.color.g, e.color.b, 1), strength: e.strength };
  };
  BaseEntity.prototype.SetNodeEmissive = function (name, color, strength) {
    if (typeof name !== 'string') return false;
    var c = color == null ? null : { r: color.r, g: color.g, b: color.b };
    return G.__entitySetNodeEmissive(this._id, name, c, strength == null ? null : strength) === true;
  };

  // ---- BaseEntity sounds: the ones its model carries, by name or all at once ----
  BaseEntity.prototype.GetSoundNames = function () {
    return G.__entityGetSoundNames(this._id) || [];
  };
  BaseEntity.prototype.PlaySound = function (name) {
    return G.__entityPlaySound(this._id, name === undefined ? null : String(name));
  };
  BaseEntity.prototype.StopSound = function (name) {
    return G.__entityStopSound(this._id, name === undefined ? null : String(name));
  };
  BaseEntity.prototype.SetSoundVolume = function (volume, name) {
    return G.__entitySetSoundVolume(this._id, Number(volume), name === undefined ? null : String(name));
  };

  // ---- LightEntity type + properties, on BaseEntity.prototype ----
  // v4 handle-as-id: every onLoaded/lookup handle is structurally a BaseEntity,
  // so the light setters live here; the HOST guards that the id names a light
  // (else false + warn). SetLightType takes the LightType enum string
  // ('directional'/'point'/'spot'); SetLightProperties folds the legacy API's three
  // overloads into ONE plain-data spec {color,intensity,range,innerSpotAngle,
  // outerSpotAngle,temperature} — a Color crosses as {r,g,b,a}, never a node.
  // ---- UI methods on BaseEntity.prototype (handle-as-id) ----
  // Every onLoaded/lookup handle is structurally a BaseEntity (wrapEntity returns
  // a BaseEntity), so SetText/GetText + MakeScreenCanvas/etc. live HERE (like the
  // light methods); the HOST guards the entity type (a non-text/input SetText
  // → false; a non-canvas MakeScreenCanvas → false). SetText/GetText drive a
  // text/input entity's live DynamicTexture glyph content. MakeScreenCanvas
  // degrades to WORLD-SPACE: it SUCCEEDS (a script's call chain must
  // not break) but does NOT change render mode / reposition; IsScreenCanvas → false.
  BaseEntity.prototype.SetText = function (text) {
    return G.__entitySetText(this._id, text == null ? '' : String(text));
  };
  BaseEntity.prototype.GetText = function () {
    var t = G.__entityGetText(this._id);
    return t === undefined ? null : t;
  };
  BaseEntity.prototype.MakeScreenCanvas = function (synchronize) {
    return G.__canvasMakeScreen(this._id);
  };
  BaseEntity.prototype.MakeWorldCanvas = function () {
    return G.__canvasMakeWorld(this._id);
  };
  // ---- PlaceCameraOn on BaseEntity.prototype (camera-follows-entity) ----
  // PlaceCameraOn parents the camera to the entity — the desktop third-person
  // path (a script typically follows with Camera.SetPosition(0,1,-2, true) for
  // the offset). Structurally every handle is a BaseEntity (like the light /
  // UI methods), so it lives here.
  BaseEntity.prototype.PlaceCameraOn = function () {
    return G.__entityPlaceCameraOn(this._id);
  };
  // ---- PostMessage: the world's message to an html entity's page ----
  // The page receives a copy of the plain data as a message event; false for
  // an entity that is not an html entity of this document.
  BaseEntity.prototype.PostMessage = function (data) {
    return G.__htmlPostMessage(this._id, data === undefined ? null : data);
  };
  // ---- SetScreen / GetScreen: an html entity's page on the visitor's view ----
  // A rectangle is [left, top, width, height] in fractions of the view; null
  // returns the page to the world. False and null for any other entity.
  BaseEntity.prototype.SetScreen = function (rect) {
    return G.__htmlSetScreen(this._id, rect == null ? null : rect);
  };
  BaseEntity.prototype.GetScreen = function () {
    var rect = G.__htmlGetScreen(this._id);
    return rect == null ? null : rect;
  };
  function HTMLEntity(id) { BaseEntity.call(this, id); }
  HTMLEntity.prototype = Object.create(BaseEntity.prototype);
  HTMLEntity.prototype.constructor = HTMLEntity;
  // Create(options): a new html entity, made as a document's own is. Only the
  // named options cross, as plain data; the host decides everything else.
  HTMLEntity.Create = function (options) {
    if (!options || typeof options !== 'object') return null;
    var o = {};
    if (typeof options.url === 'string') o.url = options.url;
    if (options.screen != null) o.screen = options.screen;
    if (options.passThrough != null) o.passThrough = options.passThrough;
    if (typeof options.tag === 'string') o.tag = options.tag;
    if (typeof options.id === 'string') o.id = options.id;
    if (typeof options.onMessage === 'string') o.onMessage = options.onMessage;
    if (options.position) o.position = { x: options.position.x, y: options.position.y, z: options.position.z };
    if (options.rotation) o.rotation = { x: options.rotation.x, y: options.rotation.y, z: options.rotation.z, w: options.rotation.w };
    if (options.size) o.size = { x: options.size.x, y: options.size.y, z: options.size.z };
    if (options.parent && options.parent._id != null) o.parent = options.parent._id;
    var id = G.__htmlCreate(o);
    return typeof id === 'string' ? wrapEntity(id) : null;
  };
  // ---- CharacterEntity Move/Jump/SetPhysicalProperties/GetPhysicalProperties ----
  // On BaseEntity.prototype (handle-as-id — every onLoaded/lookup handle is
  // structurally a BaseEntity; the host GUARDS the id names a character → else
  // false/null). Kinematic without a body (a Physical one has one): Move = grounded collision-
  // resolved WORLD displacement (SAME primitives as the player); Jump = grounded-
  // gated vertical arc; SetPhysicalProperties RECORDS the props (gravitational
  // toggles SURFACE↔FREE, the rest recorded-not-simulated). A Vector3 / the props
  // object crosses as PLAIN DATA (never a live node).
  BaseEntity.prototype.Move = function (amount) {
    return G.__characterMove(this._id, amount);
  };
  BaseEntity.prototype.Jump = function (amount, discardIfFalling) {
    // Legacy API signature: Jump(float amount, bool discardIfFalling = true).
    return G.__characterJump(this._id, amount, discardIfFalling === undefined ? true : !!discardIfFalling);
  };
  BaseEntity.prototype.SetPhysicalProperties = function (properties) {
    return G.__characterSetPhysicalProperties(this._id, properties);
  };
  BaseEntity.prototype.GetPhysicalProperties = function () {
    var p = G.__characterGetPhysicalProperties(this._id);
    if (!p) return null;
    // Re-wrap centerOfMass as a Vector3 sandbox-side (value types stay sandbox-side).
    var com = (p.centerOfMass && typeof p.centerOfMass === 'object')
      ? new Vector3(p.centerOfMass.x, p.centerOfMass.y, p.centerOfMass.z) : null;
    return new EntityPhysicalProperties(
      p.angularDrag === undefined ? null : p.angularDrag,
      com,
      p.drag === undefined ? null : p.drag,
      p.gravitational === undefined ? null : p.gravitational,
      p.mass === undefined ? null : p.mass
    );
  };
  BaseEntity.prototype.IsScreenCanvas = function () {
    return G.__canvasIsScreen(this._id);
  };
  BaseEntity.prototype.SetLightType = function (type) {
    return G.__lightSetType(this._id, String(type));
  };
  BaseEntity.prototype.SetLightProperties = function (a, b, c, d, e, f) {
    var spec = {};
    if (a && typeof a === 'object' && a.r !== undefined) {
      // Overload 1: (color, temperature, intensity)
      spec.color = a; spec.temperature = b; spec.intensity = c;
    } else if (a && typeof a === 'object') {
      // v4-native: a single plain {color?,intensity?,range?,...} spec object.
      spec = a;
    } else if (typeof a === 'number' && d && typeof d === 'object' && d.r !== undefined) {
      // Overload 2: (range, innerSpotAngle, outerSpotAngle, color, temperature, intensity)
      spec.range = a; spec.innerSpotAngle = b; spec.outerSpotAngle = c;
      spec.color = d; spec.temperature = e; spec.intensity = f;
    } else if (typeof a === 'number') {
      // Overload 3: (range, intensity)
      spec.range = a; spec.intensity = b;
    }
    return G.__lightSetProperties(this._id, spec);
  };

  // ---- SetLitEntities / GetLitEntities: a light a script made, limited to chosen entities ----
  // A list of entities: the light lights those and the entities under them, and nothing else. null: no limit.
  BaseEntity.prototype.SetLitEntities = function (entities) {
    if (entities == null) return G.__lightSetLit(this._id, null) === true;
    if (!Array.isArray(entities)) return false;
    var ids = [];
    for (var i = 0; i < entities.length; i++) {
      var e = entities[i];
      if (!e || typeof e !== 'object' || typeof e._id !== 'string') return false;
      ids.push(e._id);
    }
    return G.__lightSetLit(this._id, ids) === true;
  };
  BaseEntity.prototype.GetLitEntities = function () {
    var ids = G.__lightGetLit(this._id);
    if (!Array.isArray(ids)) return null;
    var out = [];
    for (var i = 0; i < ids.length; i++) out.push(new BaseEntity(ids[i]));
    return out;
  };

  function wrapEntity(id) { return new BaseEntity(id); }

  // Named-function-string (the legacy World API convention) OR closure callback
  // — invoked with the reconstructed handle. RETURN the
  // user fn's result so __cb.resume can route an async user-callback's rejection.
  function invokeUserCallback(cb, handle) {
    var f = cb;
    if (typeof f === 'string') { f = G[f]; }
    if (typeof f === 'function') { return f(handle); }
  }
  // Mint a hollow handle synchronously; onLoaded fires on a SUBSEQUENT tick
  // (deferResume) with the reconstructed handle (the id never leaves the sandbox
  // for the callback). Returns the handle. An OPTIONAL onError
  // (message) is the ASYNC-failure channel — the host mesh-load path fires it when
  // an async glb load fails, so createAsync can REJECT (not resolve to a dead
  // handle / stall). The two callbacks MUTUALLY RELEASE each other on settle (a
  // settled guard) so a create leaks NEITHER __cb id intra-world; a sync-null
  // return releases both. When onError is absent (the sync Create path) behavior is
  // unchanged — the host fires onLoaded on both success and failure.
  function doCreate(spec, onLoaded, onError, make) {
    var handle = null;
    var settled = false;
    var loadedCbId = 0;
    var errorCbId = 0;
    if (onLoaded != null) {
      loadedCbId = G.__cb.store(function () {
        if (settled) return; settled = true;
        if (errorCbId) G.__cb.release(errorCbId);
        return invokeUserCallback(onLoaded, handle);
      });
    }
    if (onError != null) {
      errorCbId = G.__cb.store(function (msg) {
        if (settled) return; settled = true;
        if (loadedCbId) G.__cb.release(loadedCbId);
        onError(msg);
      });
    }
    var id = make ? make(spec, loadedCbId) : G.__entityCreate(spec, loadedCbId, errorCbId);
    if (id == null) {
      if (loadedCbId) G.__cb.release(loadedCbId);
      if (errorCbId) G.__cb.release(errorCbId);
      return null;
    }
    handle = wrapEntity(id);
    return handle;
  }
  function parentId(parent) { return (parent && parent._id != null) ? parent._id : null; }
  function orNullId(id) { return id != null ? String(id) : null; }

  // The v4-native PROMISE form of doCreate. Wraps the SAME sync
  // hollow-handle + deferred-onLoaded mechanism: the promise's
  // resolve BECOMES the onLoaded callback, so \`await MeshEntity.CreateCubeAsync(...)\`
  // resolves to the SAME handle the sync CreateCube returns — registry-identical,
  // walkable after SetVisibility(true), disposable. The promise settles when the
  // entity is LIVE (onLoaded fires on a later tick; the host pumps the job queue
  // in tick() so the awaiting continuation then runs). A creation that FAILS
  // SYNCHRONOUSLY (bad/forged spec, absent entityApi → __entityCreate returns
  // null → doCreate returns null) REJECTS with a catchable Error, NEVER an
  // uncaught host throw. Handle-as-id preserved: the promise resolves to a
  // sandbox-side handle (an id wrapper), no live Babylon node crosses.
  function createAsync(spec) {
    var p = new Promise(function (resolve, reject) {
      var h = doCreate(
        spec,
        function (loaded) { resolve(loaded); },
        function (msg) { reject(new Error(typeof msg === 'string' && msg ? msg : 'entity load failed')); }
      );
      if (h == null) { reject(new Error('entity creation failed')); }
    });
    return makeAsyncResult(p);
  }

  // A THENABLE WRAPPER around the native factory promise so a
  // fire-and-forget rejection is SURFACED (there is no engine rejection tracker in
  // emscripten-core 0.32). QuickJS \`await\` on a NATIVE promise bypasses the JS-level
  // .then, but \`await\` on a NON-native thenable calls .then via
  // PromiseResolveThenableJob — so any consumption (await / .then / .catch) sets
  // \`handled\`, and an internal reaction reports via console.error ONLY if the wrapper
  // is still untouched one microtask after the native promise rejects. An AWAITED /
  // caught rejection stays catchable and is NOT double-logged; the resolved value is
  // the SAME registry-identical handle.
  function makeAsyncResult(nativePromise) {
    var handled = false;
    nativePromise.then(undefined, function (err) {
      // Defer one microtask so a synchronous await/.then/.catch (registered right
      // after createAsync returns) flips \`handled\` before we decide to report.
      Promise.resolve().then(function () { if (!handled) reportAsyncError(err); });
    });
    return {
      then: function (onF, onR) { handled = true; return nativePromise.then(onF, onR); },
      catch: function (onR) { handled = true; return nativePromise.then(undefined, onR); },
      finally: function (onFin) {
        handled = true;
        return nativePromise.then(
          function (v) { if (typeof onFin === 'function') onFin(); return v; },
          function (e) { if (typeof onFin === 'function') onFin(); throw e; }
        );
      }
    };
  }

  // The SINGLE-SOURCE spec/arg-fold. Each sync factory AND its
  // *Async twin build the spec through the SAME builder, so a sync-only spec change
  // cannot silently diverge the async form. (A positional resolver-append is NOT
  // used because MeshEntity.Create's two-overload fold makes appending onLoaded
  // ambiguous — a shared builder is the robust single-source.) Both forms
  // therefore produce registry-identical entities.
  function meshSpec(parent, meshObject, meshResources, position, rotation, a6, a7, a8) {
    var scale = null, isSize = false, id = null;
    if (a6 && typeof a6 === 'object') { scale = a6; isSize = !!a7; id = a8; }
    else { id = a6; }
    return {
      kind: 'mesh', parentId: parentId(parent), position: position, rotation: rotation,
      scale: scale, isSize: isSize, id: orNullId(id), meshObject: meshObject,
      meshResources: meshResources
    };
  }
  function primSpec(vemlKind, parent, color, position, rotation, id) {
    return {
      kind: vemlKind, parentId: parentId(parent), color: color, position: position,
      rotation: rotation, id: orNullId(id)
    };
  }
  function containerSpec(parent, position, rotation, scale, isSize, tag, id) {
    return {
      kind: 'container', parentId: parentId(parent), position: position, rotation: rotation,
      scale: scale, isSize: !!isSize, tag: orNullId(tag), id: orNullId(id)
    };
  }
  function lightSpec(parent, position, rotation, id, tag) {
    return {
      kind: 'light', parentId: parentId(parent), position: position, rotation: rotation,
      id: orNullId(id), tag: orNullId(tag)
    };
  }

  // ---- MeshEntity (glb Create + the 11 primitive statics) ----
  function MeshEntity(id) { BaseEntity.call(this, id); }
  MeshEntity.prototype = Object.create(BaseEntity.prototype);
  MeshEntity.prototype.constructor = MeshEntity;
  // Create(parent, meshObject, meshResources, position, rotation[, scale, isSize], id?, onLoaded?)
  // — two legacy API overloads folded: if arg6 is an object it is scale (long form),
  // else it is id (short form).
  MeshEntity.Create = function (parent, meshObject, meshResources, position, rotation, a6, a7, a8, a9) {
    // two legacy API overloads folded: if arg6 is an object it is scale (long form,
    // onLoaded=a9), else it is id (short form, onLoaded=a7).
    var onLoaded = (a6 && typeof a6 === 'object') ? a9 : a7;
    return doCreate(meshSpec(parent, meshObject, meshResources, position, rotation, a6, a7, a8), onLoaded);
  };
  function primFactory(vemlKind) {
    return function (parent, color, position, rotation, id, onLoaded) {
      return doCreate(primSpec(vemlKind, parent, color, position, rotation, id), onLoaded);
    };
  }
  MeshEntity.CreateCube = primFactory('cubemesh');
  MeshEntity.CreateSphere = primFactory('spheremesh');
  MeshEntity.CreateCapsule = primFactory('capsulemesh');
  MeshEntity.CreateCylinder = primFactory('cylindermesh');
  MeshEntity.CreatePlane = primFactory('planemesh');
  MeshEntity.CreateTorus = primFactory('torusmesh');
  MeshEntity.CreateCone = primFactory('conemesh');
  MeshEntity.CreateRectangularPyramid = primFactory('rectangularpyramidmesh');
  MeshEntity.CreateTetrahedron = primFactory('tetrahedronmesh');
  MeshEntity.CreatePrism = primFactory('prismmesh');
  MeshEntity.CreateArch = primFactory('archmesh');

  // ---- A grid a script fills (script interface §2.6) ----
  // A Float32Array crosses as its buffer, where in the buffer it starts and
  // how many numbers it holds: the host reads the bytes where they lie.
  // Anything else crosses as nothing, and the host refuses it.
  function floatsArg(a) { return a instanceof Float32Array ? [a.buffer, a.byteOffset, a.length] : [null, 0, 0]; }
  // CreateGrid(parent, { columns, rows, positions, shade?, color? }, position, rotation, id?, onLoaded?)
  MeshEntity.CreateGrid = function (parent, grid, position, rotation, id, onLoaded) {
    var g = grid && typeof grid === 'object' ? grid : null;
    var places = floatsArg(g && g.positions);
    var shadeGiven = !!g && g.shade != null;
    var shade = floatsArg(g && g.shade);
    var spec = g && {
      parentId: parentId(parent), position: position, rotation: rotation, id: orNullId(id),
      columns: g.columns, rows: g.rows, color: g.color ? { r: g.color.r, g: g.color.g, b: g.color.b } : null
    };
    return doCreate(spec, onLoaded, null, function (s, loadedCbId) {
      return G.__gridCreate(s, loadedCbId, places[0], places[1], places[2], shadeGiven, shade[0], shade[1], shade[2]);
    });
  };
  BaseEntity.prototype.SetGridPositions = function (positions) {
    var a = floatsArg(positions);
    return G.__gridSetPositions(this._id, a[0], a[1], a[2]) === true;
  };
  BaseEntity.prototype.SetGridShade = function (shade) {
    var a = floatsArg(shade);
    return G.__gridSetShade(this._id, a[0], a[1], a[2]) === true;
  };
  // Filled from the world's own server: the script gives a plugin and the
  // name of its data, and hears true or false. The bytes never come here.
  function gridFillFrom(entity, which, plugin, name, a, b, c) {
    return new Promise(function (resolve) {
      var cbId = G.__cb.store(function (filled) { resolve(filled === true); });
      if (G.__gridFillFrom(entity._id, which, plugin, name, cbId, a === undefined ? null : a, b === undefined ? null : b, c === undefined ? null : c) !== true) {
        G.__cb.release(cbId);
        resolve(false);
      }
    });
  }
  BaseEntity.prototype.SetGridPositionsFrom = function (plugin, name) { return gridFillFrom(this, 'positions', plugin, name); };
  BaseEntity.prototype.SetGridShadeFrom = function (plugin, name) { return gridFillFrom(this, 'shade', plugin, name); };
  // A grid's second number at every point, and the ramp that colours by it inside a circle.
  BaseEntity.prototype.SetGridValues = function (values) {
    var a = floatsArg(values);
    return G.__gridSetValues(this._id, a[0], a[1], a[2]) === true;
  };
  BaseEntity.prototype.SetGridValuesFrom = function (plugin, name) { return gridFillFrom(this, 'values', plugin, name); };
  // SetGridRamp({ low, high, colors, center, radius, opacity? }); null turns it off. Only numbers cross.
  BaseEntity.prototype.SetGridRamp = function (ramp) {
    if (ramp === undefined) return false;
    if (ramp === null) return G.__gridSetRamp(this._id, null) === true;
    if (typeof ramp !== 'object') return false;
    var colors = null;
    if (ramp.colors && typeof ramp.colors.length === 'number') {
      colors = [];
      for (var i = 0; i < ramp.colors.length && i < 9; i++) {
        var c = ramp.colors[i];
        colors.push(c ? { r: c.r, g: c.g, b: c.b } : null);
      }
    }
    var at = ramp.center;
    return G.__gridSetRamp(this._id, {
      low: ramp.low, high: ramp.high, colors: colors, center: at ? { x: at.x, y: at.y, z: at.z } : null,
      radius: ramp.radius, opacity: ramp.opacity === undefined ? null : ramp.opacity,
      outside: ramp.outside === undefined ? null : ramp.outside, shaded: ramp.shaded === undefined ? null : ramp.shaded,
      edge: ramp.edge === undefined ? null : ramp.edge
    }) === true;
  };
  // A grid's detail: a picture named by its address, repeated every tile. SetGridDetail({ image, tile, strength?, offset? }); null takes it away.
  BaseEntity.prototype.SetGridDetail = function (detail) {
    if (detail === undefined) return false;
    if (detail === null) return G.__gridSetDetail(this._id, null) === true;
    if (typeof detail !== 'object') return false;
    var o = detail.offset;
    return G.__gridSetDetail(this._id, {
      image: detail.image, tile: detail.tile, strength: detail.strength === undefined ? null : detail.strength,
      offset: o == null ? null : (typeof o === 'object' ? { x: o.x, y: o.y, z: o.z } : o)
    }) === true;
  };
  // A grid's shade map: a picture of one or four bytes a pixel, multiplied over the surface; null takes it away.
  function bytesArg(a) { return a instanceof Uint8Array ? [a.buffer, a.byteOffset, a.length] : [null, 0, 0]; }
  BaseEntity.prototype.SetGridShadeMap = function (map) {
    if (map === undefined) return false;
    if (map === null) return G.__gridSetShadeMap(this._id, null, null, 0, 0) === true;
    if (typeof map !== 'object') return false;
    var a = bytesArg(map.pixels);
    if (a[0] === null) return false;
    return G.__gridSetShadeMap(this._id, { width: map.width, height: map.height }, a[0], a[1], a[2]) === true;
  };
  BaseEntity.prototype.SetGridShadeMapFrom = function (plugin, name, width, height, channels) { return gridFillFrom(this, 'shademap', plugin, name, width, height, channels); };
  // Many copies of an entity's model: eleven numbers a copy (a place, a turn, a size, a tint); null gives the one back.
  // A second argument of 13 reads a size for each axis: x y z, the turn, three sizes, the tint.
  BaseEntity.prototype.SetCopies = function (copies, floats) {
    if (copies === undefined) return false;
    if (copies === null) return G.__copiesSet(this._id, true, null, 0, 0, null) === true;
    var a = floatsArg(copies);
    return G.__copiesSet(this._id, false, a[0], a[1], a[2], floats === undefined ? null : floats) === true;
  };
  BaseEntity.prototype.SetCopiesFrom = function (plugin, name, count, floats) { return gridFillFrom(this, 'copies', plugin, name, count, floats); };
  // A hole in what the entity draws: a box, or a round one, in its own frame. SetHole(center, rotation, halfX, halfY, depth?, shape?).
  BaseEntity.prototype.SetHole = function (center, rotation, halfX, halfY, depth, shape) {
    if (!center || typeof center !== 'object') return false;
    var r = rotation == null ? null : { x: rotation.x, y: rotation.y, z: rotation.z, w: rotation.w };
    return G.__entitySetHole(this._id, { x: center.x, y: center.y, z: center.z }, r,
      halfX === undefined ? null : halfX, halfY === undefined ? null : halfY, depth === undefined ? null : depth,
      shape === undefined ? null : shape) === true;
  };
  BaseEntity.prototype.ClearHole = function () { return G.__entityClearHole(this._id) === true; };

  // ---- ContainerEntity ----
  function ContainerEntity(id) { BaseEntity.call(this, id); }
  ContainerEntity.prototype = Object.create(BaseEntity.prototype);
  ContainerEntity.prototype.constructor = ContainerEntity;
  ContainerEntity.Create = function (parent, position, rotation, scale, isSize, tag, id, onLoaded) {
    return doCreate(containerSpec(parent, position, rotation, scale, isSize, tag, id), onLoaded);
  };

  // ---- LightEntity (NOTE: id BEFORE tag, as in the legacy API) ----
  function LightEntity(id) { BaseEntity.call(this, id); }
  LightEntity.prototype = Object.create(BaseEntity.prototype);
  LightEntity.prototype.constructor = LightEntity;
  LightEntity.Create = function (parent, position, rotation, id, tag, onLoaded) {
    return doCreate(lightSpec(parent, position, rotation, id, tag), onLoaded);
  };

  // ---- The v4-native PROMISE-returning factory forms ----
  // Each *Async mirrors its sync sibling's spec but returns a Promise that
  // resolves to the loaded handle (createAsync above). The sync forms are
  // UNCHANGED (additive-not-replacement). The async forms drop the trailing
  // onLoaded arg — the promise IS the onLoaded.
  MeshEntity.CreateAsync = function (parent, meshObject, meshResources, position, rotation, a6, a7, a8) {
    return createAsync(meshSpec(parent, meshObject, meshResources, position, rotation, a6, a7, a8));
  };
  function primFactoryAsync(vemlKind) {
    return function (parent, color, position, rotation, id) {
      return createAsync(primSpec(vemlKind, parent, color, position, rotation, id));
    };
  }
  MeshEntity.CreateCubeAsync = primFactoryAsync('cubemesh');
  MeshEntity.CreateSphereAsync = primFactoryAsync('spheremesh');
  MeshEntity.CreateCapsuleAsync = primFactoryAsync('capsulemesh');
  MeshEntity.CreateCylinderAsync = primFactoryAsync('cylindermesh');
  MeshEntity.CreatePlaneAsync = primFactoryAsync('planemesh');
  MeshEntity.CreateTorusAsync = primFactoryAsync('torusmesh');
  MeshEntity.CreateConeAsync = primFactoryAsync('conemesh');
  MeshEntity.CreateRectangularPyramidAsync = primFactoryAsync('rectangularpyramidmesh');
  MeshEntity.CreateTetrahedronAsync = primFactoryAsync('tetrahedronmesh');
  MeshEntity.CreatePrismAsync = primFactoryAsync('prismmesh');
  MeshEntity.CreateArchAsync = primFactoryAsync('archmesh');
  ContainerEntity.CreateAsync = function (parent, position, rotation, scale, isSize, tag, id) {
    return createAsync(containerSpec(parent, position, rotation, scale, isSize, tag, id));
  };
  LightEntity.CreateAsync = function (parent, position, rotation, id, tag) {
    return createAsync(lightSpec(parent, position, rotation, id, tag));
  };

  // ==================== The remaining entity factories ====================
  // Character (KINEMATIC — SetPosition-driven; Move/Jump are kinematic, above) +
  // the world-space UI factories (Canvas/Button/Text/Image/Input), each wrapping
  // the SAME uiEntity builders the VEML path uses → registry-identical. All
  // ride the SAME doCreate/createAsync hollow-handle + deferred-onLoaded + onError
  // mechanism. Handle-as-id: only ids + plain data cross.

  // CharacterEntity.Create folds the legacy API's two overloads: short form
  // (parent, position, rotation, scale, isSize, tag, id, onLoaded) — the common
  // null-mesh call — and the long form (parent, meshObject, meshResources,
  // meshOffset, meshRotation, avatarLabelOffset, position, rotation, scale, isSize,
  // tag, id, onLoaded). Disambiguated by arg2: a STRING → the mesh (long) form.
  function characterSpec(args) {
    var a = args;
    var spec = { kind: 'character', parentId: parentId(a[0]) };
    if (typeof a[1] === 'string') {
      // long (mesh) form
      spec.meshObject = a[1];
      spec.meshResources = a[2];
      spec.meshOffset = a[3]; spec.meshRotation = a[4]; spec.labelOffset = a[5];
      spec.position = a[6]; spec.rotation = a[7]; spec.scale = a[8];
      spec.isSize = !!a[9]; spec.tag = orNullId(a[10]); spec.id = orNullId(a[11]);
    } else {
      // short form (default-body kinematic character)
      spec.position = a[1]; spec.rotation = a[2]; spec.scale = a[3];
      spec.isSize = !!a[4]; spec.tag = orNullId(a[5]); spec.id = orNullId(a[6]);
    }
    return spec;
  }
  function characterOnLoaded(args) {
    return (typeof args[1] === 'string') ? args[12] : args[7];
  }
  function CharacterEntity(id) { BaseEntity.call(this, id); }
  CharacterEntity.prototype = Object.create(BaseEntity.prototype);
  CharacterEntity.prototype.constructor = CharacterEntity;
  CharacterEntity.Create = function () {
    return doCreate(characterSpec(arguments), characterOnLoaded(arguments));
  };
  CharacterEntity.CreateAsync = function () {
    return createAsync(characterSpec(arguments));
  };

  // ---- Canvas / Button / Text / Image / Input specs (world-space UI) ----
  function canvasSpec(parent, position, rotation, scale, isSize, id, tag) {
    return {
      kind: 'canvas', parentId: parentId(parent), position: position, rotation: rotation,
      scale: scale, isSize: !!isSize, id: orNullId(id), tag: orNullId(tag)
    };
  }
  function buttonSpec(parent, onClick, positionPercent, sizePercent, id, tag) {
    return {
      kind: 'button', parentId: parentId(parent),
      onClick: (onClick == null ? null : String(onClick)),
      positionPercent: positionPercent, sizePercent: sizePercent,
      id: orNullId(id), tag: orNullId(tag)
    };
  }
  function textSpec(parent, text, fontSize, positionPercent, sizePercent, id, tag) {
    return {
      kind: 'text', parentId: parentId(parent),
      text: (text == null ? null : String(text)),
      fontSize: (typeof fontSize === 'number' ? fontSize : undefined),
      positionPercent: positionPercent, sizePercent: sizePercent,
      id: orNullId(id), tag: orNullId(tag)
    };
  }
  function imageSpec(parent, imageFile, positionPercent, sizePercent, id, tag) {
    return {
      kind: 'image', parentId: parentId(parent),
      imageFile: (imageFile == null ? null : String(imageFile)),
      positionPercent: positionPercent, sizePercent: sizePercent,
      id: orNullId(id), tag: orNullId(tag)
    };
  }
  function inputSpec(parent, positionPercent, sizePercent, id, tag) {
    return {
      kind: 'input', parentId: parentId(parent),
      positionPercent: positionPercent, sizePercent: sizePercent,
      id: orNullId(id), tag: orNullId(tag)
    };
  }

  // ---- CanvasEntity (id BEFORE tag) ----
  function CanvasEntity(id) { BaseEntity.call(this, id); }
  CanvasEntity.prototype = Object.create(BaseEntity.prototype);
  CanvasEntity.prototype.constructor = CanvasEntity;
  CanvasEntity.Create = function (parent, position, rotation, scale, isSize, id, tag, onLoaded) {
    return doCreate(canvasSpec(parent, position, rotation, scale, isSize, id, tag), onLoaded);
  };
  CanvasEntity.CreateAsync = function (parent, position, rotation, scale, isSize, id, tag) {
    return createAsync(canvasSpec(parent, position, rotation, scale, isSize, id, tag));
  };

  // ---- ButtonEntity ----
  function ButtonEntity(id) { BaseEntity.call(this, id); }
  ButtonEntity.prototype = Object.create(BaseEntity.prototype);
  ButtonEntity.prototype.constructor = ButtonEntity;
  ButtonEntity.Create = function (parent, onClick, positionPercent, sizePercent, id, tag, onLoaded) {
    return doCreate(buttonSpec(parent, onClick, positionPercent, sizePercent, id, tag), onLoaded);
  };
  ButtonEntity.CreateAsync = function (parent, onClick, positionPercent, sizePercent, id, tag) {
    return createAsync(buttonSpec(parent, onClick, positionPercent, sizePercent, id, tag));
  };

  // ---- TextEntity (SetText/GetText live glyph content) ----
  function TextEntity(id) { BaseEntity.call(this, id); }
  TextEntity.prototype = Object.create(BaseEntity.prototype);
  TextEntity.prototype.constructor = TextEntity;
  TextEntity.Create = function (parent, text, fontSize, positionPercent, sizePercent, id, tag, onLoaded) {
    return doCreate(textSpec(parent, text, fontSize, positionPercent, sizePercent, id, tag), onLoaded);
  };
  TextEntity.CreateAsync = function (parent, text, fontSize, positionPercent, sizePercent, id, tag) {
    return createAsync(textSpec(parent, text, fontSize, positionPercent, sizePercent, id, tag));
  };

  // ---- ImageEntity ----
  function ImageEntity(id) { BaseEntity.call(this, id); }
  ImageEntity.prototype = Object.create(BaseEntity.prototype);
  ImageEntity.prototype.constructor = ImageEntity;
  ImageEntity.Create = function (parent, imageFile, positionPercent, sizePercent, id, tag, onLoaded) {
    return doCreate(imageSpec(parent, imageFile, positionPercent, sizePercent, id, tag), onLoaded);
  };
  ImageEntity.CreateAsync = function (parent, imageFile, positionPercent, sizePercent, id, tag) {
    return createAsync(imageSpec(parent, imageFile, positionPercent, sizePercent, id, tag));
  };

  // ---- InputEntity — DEGRADES to a text-field-shaped plane
  // (v4 has no world-space keyboard-capture widget). SetText/GetText work. ----
  function InputEntity(id) { BaseEntity.call(this, id); }
  InputEntity.prototype = Object.create(BaseEntity.prototype);
  InputEntity.prototype.constructor = InputEntity;
  InputEntity.Create = function (parent, positionPercent, sizePercent, id, tag, onLoaded) {
    return doCreate(inputSpec(parent, positionPercent, sizePercent, id, tag), onLoaded);
  };
  InputEntity.CreateAsync = function (parent, positionPercent, sizePercent, id, tag) {
    return createAsync(inputSpec(parent, positionPercent, sizePercent, id, tag));
  };

  // ---- Entity lookup ----
  var Entity = {
    Get: function (id) { var s = G.__entityGet(String(id)); return s ? wrapEntity(s) : null; },
    GetByTag: function (tag) { var s = G.__entityGetByTag(String(tag)); return s ? wrapEntity(s) : null; },
    // v4 additive (not in the legacy API): all live entities as handles.
    GetAllEntities: function () {
      var ids = G.__entityGetAll(); var out = [];
      if (ids && ids.length) { for (var i = 0; i < ids.length; i++) out.push(wrapEntity(ids[i])); }
      return out;
    }
  };

  // ==================== World (host-bridged) ====================
  var World = {
    // GetQueryParam EXCLUDES reserved names (the host returns null for them):
    // a world never sees world-url/spawn/log/debug/limits.
    GetQueryParam: function (key) {
      // Host null marshals to undefined across the boundary — normalize to null
      // (a reserved/absent param returns null, not undefined).
      var v = G.__worldGetQueryParam(String(key));
      return v === undefined ? null : v;
    },
    // LoadWorld/LoadWebPage route through the SAME NavigationController the
    // portals use (script nav == portal nav == hash nav).
    LoadWorld: function (url) { G.__worldLoadWorld(String(url)); },
    LoadWebPage: function (url) { G.__worldLoadWebPage(String(url)); },
    GetWorldLoadState: function () { return G.__worldGetLoadState(); }
  };

  // ==================== Camera (host-bridged) ====================
  // Drives the browser-owned first-person controller (v4 has no CharacterEntity
  // player — degrade-tier). SetPosition = the teleport idiom; SetRotation feeds
  // yaw/pitch back.
  var Camera = {
    GetPosition: function (local) {
      var p = G.__cameraGetPosition(!!local); return p ? new Vector3(p.x, p.y, p.z) : null;
    },
    SetPosition: function (position, local) { return G.__cameraSetPosition(position, !!local); },
    GetRotation: function (local) {
      var r = G.__cameraGetRotation(!!local); return r ? new Quaternion(r.x, r.y, r.z, r.w) : null;
    },
    SetRotation: function (rotation, local) { return G.__cameraSetRotation(rotation, !!local); },
    // The CAMERA FOLLOWER family (handle-as-id: only the entity's
    // id crosses). AttachToEntity(entity[, offset]) PARENTS the camera to the
    // entity (camera-follows-entity); AttachToEntity(null) DETACHES + restores
    // free-look. offset is a v4-additive local Vector3 (the legacy AttachToEntity
    // takes none — scripts reach it via Camera.SetPosition after PlaceCameraOn).
    // AddCameraFollower(entity)/RemoveCameraFollower(entity) are the REVERSE
    // direction (the ENTITY follows the camera each frame).
    AttachToEntity: function (entity, offset) {
      return G.__cameraAttachToEntity(entity == null ? null : String(entity._id), offset);
    },
    AddCameraFollower: function (entity) {
      return entity == null ? false : G.__cameraAddFollower(String(entity._id));
    },
    RemoveCameraFollower: function (entity) {
      return entity == null ? false : G.__cameraRemoveFollower(String(entity._id));
    },
    // The main view's vertical field of view in force, in degrees.
    GetFieldOfView: function () { return G.__cameraGetFieldOfView(); },
    // The world's own cameras (at most four): a handle holds only an id, and
    // every call crosses as plain data. Nothing on a handle returns a picture.
    Create: function (options) {
      var o = {};
      if (options && typeof options === 'object') {
        if (options.position) o.position = { x: options.position.x, y: options.position.y, z: options.position.z };
        if (options.rotation) o.rotation = { x: options.rotation.x, y: options.rotation.y, z: options.rotation.z, w: options.rotation.w };
        if (typeof options.fov === 'number') o.fov = options.fov;
        if (typeof options.near === 'number') o.near = options.near;
        if (typeof options.far === 'number') o.far = options.far;
      }
      var id = G.__worldCameraCreate(o);
      return typeof id === 'string' ? new WorldCamera(id) : null;
    },
    GetAll: function () {
      var ids = G.__worldCameraAll(); var out = [];
      if (ids && ids.length) { for (var i = 0; i < ids.length; i++) out.push(new WorldCamera(ids[i])); }
      return out;
    }
  };

  function WorldCamera(id) { this._id = String(id); }
  function camCall(cam, method, args) { return G.__worldCameraCall(cam._id, method, args); }
  function vecArg(vector) { return vector ? { x: vector.x, y: vector.y, z: vector.z } : null; }
  function quatArg(quaternion) { return quaternion ? { x: quaternion.x, y: quaternion.y, z: quaternion.z, w: quaternion.w } : null; }
  WorldCamera.prototype.SetPosition = function (position) { return camCall(this, 'setPosition', [vecArg(position)]); };
  WorldCamera.prototype.GetPosition = function () {
    var p = camCall(this, 'getPosition', []); return p ? new Vector3(p.x, p.y, p.z) : null;
  };
  WorldCamera.prototype.SetRotation = function (rotation) { return camCall(this, 'setRotation', [quatArg(rotation)]); };
  WorldCamera.prototype.GetRotation = function () {
    var r = camCall(this, 'getRotation', []); return r ? new Quaternion(r.x, r.y, r.z, r.w) : null;
  };
  WorldCamera.prototype.LookAt = function (position) { return camCall(this, 'lookAt', [vecArg(position)]); };
  WorldCamera.prototype.AttachToEntity = function (entity, offset, rotation) {
    return camCall(this, 'attachToEntity', [entity == null ? null : String(entity._id), vecArg(offset), quatArg(rotation)]);
  };
  WorldCamera.prototype.SetFieldOfView = function (degrees) { return camCall(this, 'setFieldOfView', [degrees]); };
  WorldCamera.prototype.GetFieldOfView = function () { return camCall(this, 'getFieldOfView', []); };
  WorldCamera.prototype.SetClipPlanes = function (near, far) { return camCall(this, 'setClipPlanes', [near, far]); };
  WorldCamera.prototype.SetRate = function (perSecond) { return camCall(this, 'setRate', [perSecond]); };
  WorldCamera.prototype.ShowInViewport = function (x, y, width, height) { return camCall(this, 'showInViewport', [x, y, width, height]); };
  WorldCamera.prototype.ShowOnEntity = function (entity, options) {
    var o = {};
    if (options && typeof options === 'object') {
      if (typeof options.material === 'string') o.material = options.material;
      if (typeof options.width === 'number') o.width = options.width;
      if (typeof options.height === 'number') o.height = options.height;
    }
    return camCall(this, 'showOnEntity', [entity == null ? null : String(entity._id), o]);
  };
  WorldCamera.prototype.Hide = function () { return camCall(this, 'hide', []); };
  WorldCamera.prototype.Remove = function () { return camCall(this, 'remove', []); };

  // ==================== Marks: lines, points and labels (host-bridged) ====================
  // A handle holds only an id; every call crosses as plain data. A list of
  // Vector3 or Color is flattened here, so one list of numbers crosses.
  function flatList(list, keys) {
    if (list == null) return null;
    if (typeof list !== 'object' || typeof list.length !== 'number') return false;
    if (list.length === 0 || typeof list[0] === 'number') return Array.prototype.slice.call(list);
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var v = list[i];
      for (var k = 0; k < keys.length; k++) out.push(v ? v[keys[k]] : undefined);
    }
    return out;
  }
  var XYZ = ['x', 'y', 'z']; var RGBA = ['r', 'g', 'b', 'a'];
  function colorArg(color) { return color ? { r: color.r, g: color.g, b: color.b, a: color.a } : null; }
  function entityArg(entity) { return entity == null ? null : String(entity._id); }
  function markOptions(options) {
    var o = {};
    if (!options || typeof options !== 'object') return o;
    for (var key in options) {
      var v = options[key];
      if (v === undefined) continue;
      if (key === 'entity') o.entity = entityArg(v);
      else if (key === 'points') o.points = flatList(v, XYZ);
      else if (key === 'colors') o.colors = flatList(v, RGBA);
      else if (key === 'sizes') o.sizes = flatList(v, []);
      else if (key === 'color') o.color = colorArg(v);
      else if (key === 'point') o.point = vecArg(v);
      else o[key] = v;
    }
    return o;
  }
  function Mark(id) { this._id = String(id); }
  function markCall(mark, method, args) { return G.__markCall(mark._id, method, args) === true; }
  function makeMark(kind, options) {
    var id = G.__markCreate(kind, markOptions(options));
    return typeof id === 'string' ? new Mark(id) : null;
  }
  Mark.prototype.SetPoints = function (points, colors, sizes) {
    return markCall(this, 'setPoints', [flatList(points, XYZ), flatList(colors, RGBA), flatList(sizes, [])]);
  };
  Mark.prototype.SetColor = function (color) { return markCall(this, 'setColor', [colorArg(color)]); };
  Mark.prototype.SetWidth = function (pixels) { return markCall(this, 'setWidth', [pixels]); };
  Mark.prototype.SetDash = function (dash, gap) { return markCall(this, 'setDash', [dash, gap === undefined ? null : gap]); };
  Mark.prototype.SetSize = function (pixels) { return markCall(this, 'setSize', [pixels]); };
  Mark.prototype.SetText = function (text) { return markCall(this, 'setText', [text]); };
  Mark.prototype.SetPoint = function (v) { return markCall(this, 'setPoint', [vecArg(v)]); };
  Mark.prototype.SetOccluded = function (on) { return markCall(this, 'setOccluded', [on]); };
  Mark.prototype.SetOpacity = function (opacity) { return markCall(this, 'setOpacity', [opacity]); };
  Mark.prototype.SetSoft = function (on) { return markCall(this, 'setSoft', [on]); };
  Mark.prototype.SetAdditive = function (on) { return markCall(this, 'setAdditive', [on]); };
  Mark.prototype.SetVisible = function (on) { return markCall(this, 'setVisible', [on]); };
  Mark.prototype.SetEntity = function (entity) { return markCall(this, 'setEntity', [entityArg(entity)]); };
  Mark.prototype.Remove = function () { return markCall(this, 'remove', []); };
  var Marks = {
    CreateLine: function (options) { return makeMark('line', options); },
    CreatePoints: function (options) { return makeMark('points', options); },
    CreateLabel: function (options) { return makeMark('label', options); }
  };

  // ==================== File, and a camera's picture (host-bridged) ====================
  // Every call answers a promise that is never rejected: the host answers
  // later, through a one-shot callback, once the visitor has closed the
  // dialog. A call the host refuses outright (no files in this shell, the
  // group missing) settles at once to its refusal.
  function answered(refused, start, map) {
    return new Promise(function (resolve) {
      var cbId = G.__cb.store(function (value) {
        var out = refused;
        try { out = map(value); } catch (e) { out = refused; }
        resolve(out);
      });
      var started = false;
      try { started = start(cbId) === true; } catch (e) { started = false; }
      if (!started) { G.__cb.release(cbId); resolve(refused); }
    });
  }
  // A picture a camera took. It holds an id and its size; its contents stay
  // with the host, and nothing here reads them.
  function Picture(info) {
    this._id = String(info.id);
    this.width = info.width; this.height = info.height; this.type = info.type;
  }
  Picture.prototype.Release = function () { return G.__pictureRelease(this._id) === true; };
  // ---- TakeNextPress / LeaveNextPress: the visitor's next press over an html entity's page ----
  // Answers { x, y }, fractions of the page from its top-left corner, or null
  // when the ask ended with no press taken. Null at once for any other entity.
  BaseEntity.prototype.TakeNextPress = function () {
    var id = this._id;
    return answered(null, function (cbId) { return G.__htmlTakePress(id, cbId); }, function (at) {
      return at && typeof at === 'object' && typeof at.x === 'number' && typeof at.y === 'number' ? { x: at.x, y: at.y } : null;
    });
  };
  BaseEntity.prototype.LeaveNextPress = function () {
    return G.__htmlLeavePress(this._id) === true;
  };
  WorldCamera.prototype.Capture = function (options) {
    var id = this._id; var o = {};
    if (options && typeof options === 'object') {
      if (typeof options.width === 'number') o.width = options.width;
      if (typeof options.height === 'number') o.height = options.height;
      if (typeof options.type === 'string') o.type = options.type;
    }
    return answered(null, function (cbId) { return G.__worldCameraCapture(id, o, cbId); }, function (info) {
      return info && typeof info === 'object' ? new Picture(info) : null;
    });
  };
  var File = {
    // data: a string (saved as UTF-8), an ArrayBuffer or typed array (saved
    // byte for byte), or a Picture. Anything else is refused by the host.
    Save: function (name, data, type) {
      var t = type === undefined ? null : type;
      return answered(false, function (cbId) {
        if (data instanceof Picture) return G.__fileSavePicture(name, data._id, cbId);
        if (data instanceof ArrayBuffer) return G.__fileSaveBytes(name, data, t, cbId);
        if (ArrayBuffer.isView(data)) {
          return G.__fileSaveBytes(name, data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength), t, cbId);
        }
        return G.__fileSaveText(name, typeof data === 'string' ? data : null, t, cbId);
      }, function (saved) { return saved === true; });
    },
    Open: function (types, as) {
      return answered(null, function (cbId) {
        return G.__fileOpen(types === undefined ? null : types, as === undefined ? null : as, cbId);
      }, function (file) {
        if (!file || typeof file !== 'object') return null;
        var contents = G.__fileTake(file.token);
        if (contents === null || contents === undefined) return null;
        var out = { name: file.name, type: file.type, size: file.size };
        if (file.text) out.text = contents; else out.bytes = contents;
        return out;
      });
    },
    GetLimits: function () { var l = G.__fileLimits(); return l && typeof l === 'object' ? l : null; }
  };

  // ==================== Environment (host-bridged, WORLD-level) ====================
  // Drives the EXISTING v4 sky subsystem at runtime (the SAME
  // applyEnvironment/dispatchBackground a VEML <background> uses). WORLD-LEVEL
  // (no entity id — keyed to the active world's environment). SetSkyTexture →
  // panorama PhotoDome (fire-and-forget, like the legacy void SetSkyTexture);
  // SetSolidColorSky → clear-color + neutral IBL. SetSky is the sky profile's
  // procedural sky, SetEnvironmentMap the environment profile's image-based
  // light: the two looks VEML 4.0 defines, with the profiles' own attribute
  // names. The legacy class's other members (lite day/night sky, fog, world
  // offset) have no 4.0 definition and are not here.
  var Environment = {
    SetSkyTexture: function (url) { return G.__environmentSetSkyTexture(String(url)); },
    SetSolidColorSky: function (color) { return G.__environmentSetSolidColorSky(color); },
    SetSky: function (options) { return G.__environmentSetSky(options !== null && typeof options === 'object' ? options : {}); },
    SetEnvironmentMap: function (src, options) {
      return G.__environmentSetEnvironmentMap(String(src), options !== null && typeof options === 'object' ? options : {});
    },
    // SetSun(direction) — toward the world's sun, in the world's coordinates, of any length; SetSun(null) gives the
    // sun back (script interface §2.2). The world's planets are lit from it.
    SetSun: function (direction) {
      if (direction === null) return G.__environmentSetSun(null) === true;
      if (typeof direction !== 'object') return false;
      var x = direction.x, y = direction.y, z = direction.z;
      if (typeof x !== 'number' || typeof y !== 'number' || typeof z !== 'number' || !isFinite(x) || !isFinite(y) || !isFinite(z)) return false;
      return G.__environmentSetSun({ x: x, y: y, z: z }) === true;
    },
    // GetSun() -> the direction in force, a Vector3 of length 1, or null where the world has set none.
    GetSun: function () {
      var s = G.__environmentGetSun();
      return s ? new Vector3(s.x, s.y, s.z) : null;
    }
  };

  // ==================== Input (host-bridged, POLLING) ====================
  // The continuous-input POLLING surface (the continuous move/look
  // INPUTEVENTS ride the scriptInputDispatcher host-pump, NOT here). Each member
  // crosses the boundary as PLAIN DATA and is re-wrapped SANDBOX-SIDE as a WorldTypes
  // Vector2/Vector3 (the value types stay sandbox-side). Handle-as-id: GetPointerRaycast's
  // hit entity crosses as an ID string, re-wrapped as a BaseEntity handle here.
  var Input = {
    // GetMoveValue()->Vector2 (moveValue: x=strafe, y=forward).
    GetMoveValue: function () {
      var v = G.__inputGetMoveValue();
      return v ? new Vector2(v.x, v.y) : new Vector2(0, 0);
    },
    // GetLookValue()->Vector2 (lookValue delta: x=yaw px, y=pitch px).
    GetLookValue: function () {
      var v = G.__inputGetLookValue();
      return v ? new Vector2(v.x, v.y) : new Vector2(0, 0);
    },
    // GetKeyValue(key)->bool (pressedKeys.has — key is a KeyboardEvent.key string).
    GetKeyValue: function (key) {
      return G.__inputGetKeyValue(key == null ? '' : String(key)) === true;
    },
    // GetGamepad(index) -> { buttons, axes } in the standard layout, or null (script interface §2.1). Fresh lists
    // each call, so nothing a script does to one changes the next.
    GetGamepad: function (index) {
      if (typeof index !== 'number') return null;
      var g = G.__inputGetGamepad(index);
      if (!g || !g.buttons || !g.axes) return null;
      return { buttons: g.buttons.slice(), axes: g.axes.slice() };
    },
    // GetPointerRaycast(direction?, pointerIndex?)->{entity,hitPoint,hitPointNormal,origin}|null.
    // v4 has ONE pointer (the crosshair) — the args are accepted-but-IGNORED.
    // Handle-as-id: entity is re-wrapped as a BaseEntity handle here.
    GetPointerRaycast: function () {
      var h = G.__inputGetPointerRaycast();
      if (!h || h.entity == null) return null;
      return {
        entity: wrapEntity(h.entity),
        // hitPoint and origin are null while the visitor has not allowed position-reporting.
        hitPoint: h.hitPoint == null ? null : new Vector3(h.hitPoint.x, h.hitPoint.y, h.hitPoint.z),
        hitPointNormal: new Vector3(h.hitPointNormal.x, h.hitPointNormal.y, h.hitPointNormal.z),
        origin: h.origin == null ? null : new Vector3(h.origin.x, h.origin.y, h.origin.z)
      };
    },
    // The RIG FOLLOWER seam: the ENTITY follows the rig origin (the
    // controller feet + yaw) each frame. Handle-as-
    // id (only the entity's id crosses). RemoveRigFollower returns control.
    AddRigFollower: function (entity) {
      return entity == null ? false : G.__inputAddRigFollower(String(entity._id));
    },
    RemoveRigFollower: function (entity) {
      return entity == null ? false : G.__inputRemoveRigFollower(String(entity._id));
    }
  };
  // IsVR is a PROPERTY (no parens — scripts read \`Input.IsVR\`/\`!Input.IsVR\`).
  defGetter(Input, 'IsVR', function () { return G.__inputIsVR() === true; });

  // ==================== LightType enum ====================
  // Legacy API: enum LightType { Directional, Spot, Point } (ordinals 0,1,2). v4
  // exposes STRING values (the host resolves them own-property-safe). Frozen +
  // non-writable so a world cannot mutate the shared enum.
  var LightType = Object.freeze({ Directional: 'directional', Spot: 'spot', Point: 'point' });

  // ==================== InteractionState enum ====================
  // Legacy API: enum InteractionState { Hidden, Static, Physical, Placing }. v4
  // exposes STRING values; the host maps them (Hidden↔visibility, Static real,
  // Physical a dynamic body, Placing a kinematic one — the engine loads on the first ask).
  var InteractionState = Object.freeze({ Hidden: 'hidden', Static: 'static', Physical: 'physical', Placing: 'placing' });

  // ---- Sound: a sound from a file the world could load, at an entity or everywhere ----
  var Sound = {
    PlayFile: function (url, options) {
      var o = options || {};
      var at = o.at && typeof o.at._id === 'string' ? o.at._id : null;
      var h = G.__soundPlayFile(String(url), at, o.loop === true, typeof o.volume === 'number' ? o.volume : 1);
      if (h === null || h === undefined) return null;
      return Object.freeze({
        Stop: function () { return G.__soundStop(h); },
        SetVolume: function (volume) { return G.__soundSetVolume(h, Number(volume)); },
      });
    },
  };

  // ---- Publish the API globals ----
  G.Vector3 = Vector3; G.Vector2 = Vector2; G.Vector4 = Vector4;
  G.Quaternion = Quaternion; G.Color = Color; G.UUID = UUID;
  G.EntityPhysicalProperties = EntityPhysicalProperties;
  G.Sound = Sound;
  G.Logging = Logging; G.Time = Time; G.Context = Context;
  G.WorldStorage = WorldStorage; G.LocalStorage = LocalStorage;
  G.console = consoleObj; // v4-native console → the one runtime log surface
  G.BaseEntity = BaseEntity; G.MeshEntity = MeshEntity;
  G.ContainerEntity = ContainerEntity; G.LightEntity = LightEntity;
  // The remaining entity factories (character + world-space UI).
  G.CharacterEntity = CharacterEntity; G.CanvasEntity = CanvasEntity;
  G.ButtonEntity = ButtonEntity; G.TextEntity = TextEntity;
  G.ImageEntity = ImageEntity; G.InputEntity = InputEntity;
  G.Entity = Entity; G.World = World; G.Camera = Camera; G.Marks = Marks; G.Mark = Mark;
  G.HTMLEntity = HTMLEntity; G.WorldCamera = WorldCamera; G.File = File; G.Picture = Picture;
  // The client-hints profile's script surface (profiles/client-hints.md).
  var ClientHints = {
    // null for a name the shell does not implement (the host's null crosses as undefined).
    Get: function (name) { var v = G.__hintsGet(String(name)); return v == null ? null : String(v); },
    Set: function (name, value) { return G.__hintsSet(String(name), String(value)) === true; }
  };
  var Chat = {
    Post: function (text) { return G.__chatPost(text == null ? '' : String(text)) === true; },
    // OnMessage(callback) — a function or a function's NAME (the __cb registry).
    OnMessage: function (callback) {
      var cbId = (callback === undefined || callback === null) ? 0 : G.__cb.store(callback);
      if (cbId === 0) return false;
      return G.__chatOnMessage(cbId) === true;
    }
  };
  // Dock: a tool in the shell's bar and Build menu. AddTool(name, picture, callback) answers the
  // tool's id, or null where the shell refuses; the callback is a function or a function's NAME.
  var Dock = {
    AddTool: function (name, picture, callback) {
      var cbId = (callback === undefined || callback === null) ? 0 : G.__cb.store(callback);
      if (cbId === 0) return null;
      var id = G.__dockAdd(name == null ? '' : String(name), picture == null ? null : String(picture), cbId);
      if (id == null) { G.__cb.release(cbId); return null; }
      return String(id);
    },
    RemoveTool: function (id) { return G.__dockRemove(id == null ? '' : String(id)) === true; },
    ClearTools: function () { G.__dockClear(); }
  };
  G.ClientHints = ClientHints; G.Chat = Chat; G.Dock = Dock;

  // WorldServer: the programs the world's own store runs (script interface §11). A script gives names and plain
  // data; the shell builds every address. Request answers null at once where nothing can be sent, and
  // otherwise something to await, which settles to { status, body } or null and never rejects.
  // A name is a string or it is no name: nothing is turned into one.
  function worldosName(v) { return typeof v === 'string' ? v : ''; }
  var WorldServer = {
    Request: function (plugin, verb, body) {
      var settle;
      var answer = new Promise(function (resolve) { settle = resolve; });
      var cbId = G.__cb.store(function (a) { settle(a === undefined ? null : a); });
      if (G.__worldosRequest(worldosName(plugin), worldosName(verb), body === undefined ? null : body, cbId) !== true) {
        G.__cb.release(cbId);
        return null;
      }
      return answer;
    },
    // Subscribe(plugin, topic, fn): fn(body, n) for each thing the plugin tells visitors on the topic.
    // options.rate asks for up to that many tellings a second, 1 to 30; without it the shell's usual pace.
    Subscribe: function (plugin, topic, fn, options) {
      var rate = null;
      if (options !== undefined && options !== null) {
        if (typeof options !== 'object') return null;
        if (options.rate !== undefined) {
          if (typeof options.rate !== 'number' || !isFinite(options.rate)) return null;
          rate = options.rate;
        }
      }
      var cbId = (fn === undefined || fn === null) ? 0 : G.__cb.store(fn);
      if (cbId === 0) return null;
      var id = rate === null ? G.__worldosSubscribe(worldosName(plugin), worldosName(topic), cbId) : G.__worldosSubscribe(worldosName(plugin), worldosName(topic), cbId, rate);
      if (typeof id !== 'number') { G.__cb.release(cbId); return null; }
      return id;
    },
    Unsubscribe: function (id) { return G.__worldosUnsubscribe(id) === true; },
    // Send(plugin, verb, body): a request with no answer, for steering. True when the shell took it to send.
    Send: function (plugin, verb, body) {
      return G.__worldosSend(worldosName(plugin), worldosName(verb), body === undefined ? null : body) === true;
    },
    // { sent, dropped } since the world opened, or null where there is no store to send to.
    GetSendCounts: function () {
      var c = G.__worldosSendCounts();
      return c && typeof c === 'object' ? { sent: c.sent, dropped: c.dropped } : null;
    }
  };
  G.WorldServer = WorldServer;

  // ==================== world.actions (VEML 4.0 §8.1/§8.3) ====================
  // The action bus's script surface: world.actions.on(name, handler) and
  // world.actions.fire(name, data). Handlers stay here, keyed by name, behind
  // ONE persistent registry callback the host resumes with [name, data] on the
  // next tick — so a fire (from an input binding, an on-load, an embedded page,
  // or this script) is delivered the same way whoever fired it. The veml.*
  // names are the client's: a script may fire them, and the host ignores it.
  var actionHandlers = Object.create(null);
  var actions = {
    on: function (name, handler) {
      name = String(name);
      if (typeof handler !== 'function') return function () {};
      var list = actionHandlers[name];
      if (!list) { list = actionHandlers[name] = []; G.__actionsOn(name); }
      list.push(handler);
      return function () {
        var current = actionHandlers[name];
        if (!current) return;
        var i = current.indexOf(handler);
        if (i !== -1) current.splice(i, 1);
        if (current.length === 0) { delete actionHandlers[name]; G.__actionsOff(name); }
      };
    },
    fire: function (name, data) {
      return G.__actionsFire(String(name), data === undefined ? null : data) === true;
    }
  };
  var deliverActionCbId = G.__cb.store(function (name, data) {
    var list = actionHandlers[name];
    if (!list) return;
    var snapshot = list.slice();
    for (var i = 0; i < snapshot.length; i++) {
      try { snapshot[i](data); } catch (e) { consoleObj.error('action handler for ' + name + ' threw:', e && e.message ? e.message : String(e)); }
    }
  });
  G.__actionsInit(deliverActionCbId);
  var world = { actions: actions };
  // What the client supports (a capability group, a capability it can ask for, or a profile), and four coarse
  // facts about the system, read fresh on each look and the world's own copy to keep.
  world.supports = function (name) { return typeof name === 'string' && G.__supports(name) === true; };
  Object.defineProperty(world, 'system', {
    enumerable: true,
    get: function () {
      var f = G.__system();
      return f && typeof f === 'object' ? Object.freeze(f) : null;
    },
  });
  G.world = world;

  G.Environment = Environment; G.LightType = LightType; G.InteractionState = InteractionState;
  // The Input polling global.
  G.Input = Input;
})();
`,ee={__entitySetInteractionState:{group:`physics`,answer:!1,when:e=>e[1]===`physical`||e[1]===`placing`},__characterSetPhysicalProperties:{group:`physics`,answer:!1},__characterGetPhysicalProperties:{group:`physics`,answer:null},__entityGetSoundNames:{group:`sound`,answer:null},__entityPlaySound:{group:`sound`,answer:!1},__entityStopSound:{group:`sound`,answer:!1},__entitySetSoundVolume:{group:`sound`,answer:!1},__soundPlayFile:{group:`sound`,answer:null},__soundStop:{group:`sound`,answer:!1},__soundSetVolume:{group:`sound`,answer:!1},__cameraSetPosition:{group:`view-control`,answer:!1},__cameraSetRotation:{group:`view-control`,answer:!1},__cameraAttachToEntity:{group:`view-control`,answer:!1},__entityPlaceCameraOn:{group:`view-control`,answer:!1},__worldCameraCreate:{group:`view-control`,answer:null},__worldCameraAll:{group:`view-control`,answer:null},__worldCameraCall:{group:`view-control`,answer:!1},__dockAdd:{group:`shell-tools`,answer:null},__dockRemove:{group:`shell-tools`,answer:!1},__dockClear:{group:`shell-tools`,answer:null},__chatPost:{group:`shell-tools`,answer:!1},__chatOnMessage:{group:`shell-tools`,answer:!1},__worldosRequest:{group:`world-server`,answer:!1},__worldosSubscribe:{group:`world-server`,answer:null},__worldosUnsubscribe:{group:`world-server`,answer:!1},__worldosSend:{group:`world-server`,answer:!1},__worldosSendCounts:{group:`world-server`,answer:null},__gridFillFrom:{group:`world-server`,answer:!1},__fileLimits:{group:`files`,answer:null},__fileSaveText:{group:`files`,answer:!1},__fileSaveBytes:{group:`files`,answer:!1},__fileSavePicture:{group:`files`,answer:!1},__fileOpen:{group:`files`,answer:null},__fileTake:{group:`files`,answer:null},__worldCameraCapture:{group:`files`,answer:null},__pictureRelease:{group:`files`,answer:!1}};function T(e,t){let n=ee[e];return!n||n.when&&!n.when(t)?null:{group:n.group,answer:n.answer}}function te(e){for(let t of e.listed)e.supported.has(t)||e.warn(`[webverse] veml:9:unsupported-capability: this world lists '${t}', which this client does not have; its calls answer nothing`);let t=new Set;return(n,r)=>{let i=T(n,r);return i?e.supported.has(i.group)?(!e.listed.has(i.group)&&!t.has(i.group)&&(t.add(i.group),e.warn(`[webverse] capability: this world's script uses '${i.group}' without listing it; it works for now. Add <capability>${i.group}</capability> to the world's metadata (§9)`)),null):{answer:i.answer}:null}}function E(e=()=>performance.now()){let t=null,n=null;return{setSun(e){if(e===null)return t=null,!0;let n=typeof e==`object`?Math.hypot(e.x,e.y,e.z):NaN;return!(n>0)||!Number.isFinite(n)?!1:(t=[e.x/n,e.y/n,e.z/n],!0)},sun:()=>t,setClock(t,r=1){return t===null?(n=null,!0):!Number.isFinite(t)||!Number.isFinite(r)?!1:(n={timeS:t,rate:r,atMs:e()},!0)},clock:()=>n?{timeS:n.timeS+n.rate*(e()-n.atMs)/1e3,rate:n.rate}:null}}var D={nodes:1024,reach:1e6,glow:1e3},O=`__root__`,ne=250,k=e=>typeof e==`number`&&Number.isFinite(e),re=e=>!!e&&typeof e==`object`&&`position`in e&&`rotationQuaternion`in e&&`getChildren`in e;function ie(e){let t=new Set(e.entityRoots()),n=new Map,r=e=>{for(let i of e.getChildren()){if(n.size>=D.nodes)return;t.has(i)||!i||typeof i!=`object`||!(`getChildren`in i)||(re(i)&&i.name!==``&&i.name!==O&&!n.has(i.name)&&n.set(i.name,i),r(i))}};return re(e.root)&&r(e.root),n}function ae(e,t=()=>Date.now()){let n=new WeakMap,r=new WeakMap,i=e=>{let r=ie(e);return e.root&&typeof e.root==`object`&&n.set(e.root,{nodes:r,at:t()}),r},a=(r,a)=>{let o=e(r);if(!o||typeof a!=`string`||!o.root||typeof o.root!=`object`)return;let s=n.get(o.root),c=s?.nodes.get(a);return(c?.isDisposed()||!c&&(!s||t()-s.at>=ne))&&(c=i(o).get(a)),c&&!c.isDisposed()?c:void 0};return{names(t){let n=e(t);return n?[...i(n).keys()]:[]},get(e,t){let n=a(e,t);if(!n)return null;let r=n.rotationQuaternion??n.rotation.toQuaternion();return{position:{x:n.position.x,y:n.position.y,z:n.position.z},rotation:{x:r.x,y:r.y,z:r.z,w:r.w}}},set(e,t,n,r){let i=n??null,o=r??null;if(!i&&!o||i&&!(typeof i==`object`&&[i.x,i.y,i.z].every(e=>k(e)&&Math.abs(e)<=D.reach)))return!1;let s=0;if(o&&(!(typeof o==`object`&&k(o.x)&&k(o.y)&&k(o.z)&&k(o.w))||(s=Math.hypot(o.x,o.y,o.z,o.w),!(s>1e-9)||!Number.isFinite(s))))return!1;let c=a(e,t);return c?(i&&c.position.set(i.x,i.y,i.z),o&&(c.rotationQuaternion??=c.rotation.toQuaternion()).set(o.x/s,o.y/s,o.z/s,o.w/s),!0):!1},visible(e,t){let n=a(e,t);return n?n.isEnabled(!1):null},show(e,t,n){let r=typeof n==`boolean`?a(e,t):void 0;return r?(r.setEnabled(n),!0):!1},emissive(e,t){let n=o(e,t)[0]?.material;if(!n)return null;let{r,g:i,b:a}=n.emissiveColor;return{color:{r,g:i,b:a},strength:n.emissiveIntensity??1}},setEmissive(e,t,n,r){let i=n??null,a=r??null;if(!i&&a===null||i&&!(typeof i==`object`&&[i.r,i.g,i.b].every(e=>k(e)&&e>=0&&e<=1))||a!==null&&!(k(a)&&a>=0&&a<=D.glow))return!1;let c=o(e,t);for(let e of c){let t=s(e);if(t.emissiveIntensity!==void 0)i&&t.emissiveColor.set(i.r,i.g,i.b),a!==null&&(t.emissiveIntensity=a);else{let e=i??t.emissiveColor,n=a??1;t.emissiveColor.set(e.r*n,e.g*n,e.b*n)}}return c.length>0}};function o(t,n){let r=a(t,n);if(!r)return[];let i=new Set(e(t)?.entityRoots()??[]),o=`${r.name}_primitive`;return[r,...r.getChildren().filter(e=>!i.has(e)&&String(e?.name).startsWith(o))].filter(e=>{let t=e?.material;return!!t&&typeof t==`object`&&`emissiveColor`in t&&typeof t.clone==`function`})}function s(e){if(r.get(e)===e.material)return e.material;let t=e.material.clone(`${e.material.name}:${e.name}`);return t?(r.set(e,t),e.material=t,e.onDisposeObservable.add(()=>t.dispose(!1,!0)),t):e.material}}var oe={entities:64},se=250,ce=e=>!!e&&typeof e==`object`&&`includedOnlyMeshes`in e&&`setEnabled`in e,le=e=>!!e&&typeof e==`object`&&`getChildren`in e,ue=e=>!!e&&typeof e==`object`&&`getBoundingInfo`in e;function de(e,t=()=>Date.now()){let n=new Map,r=-1/0,i=t=>{let n=e(t)?.root;return le(n)?n.getChildren().find(ce):void 0},a=(t,n)=>{let r=e=>{if(ue(e)&&n.add(e),le(e))for(let t of e.getChildren())r(t)};r(e(t)?.root)},o=(e,t)=>{let n=i(e);if(!n)return!1;let r=new Set;for(let e of t)a(e,r);let o=n.includedOnlyMeshes;return(o.length!==r.size||o.some(e=>!r.has(e)))&&(n.includedOnlyMeshes=[...r]),n.setEnabled(r.size>0),!0};return{set(e,a){let s=i(e);if(!s)return!1;if(a===null)return n.delete(e)&&(s.includedOnlyMeshes=[],s.setEnabled(!0)),!0;if(!Array.isArray(a)||a.length>oe.entities||!a.every(e=>typeof e==`string`&&e.length>0&&e.length<=256))return!1;let c=[...new Set(a)];return n.set(e,c),r=t(),o(e,c)},get(e){let t=n.get(e);return t&&i(e)?[...t]:null},refresh(e=!1){if(!(n.size===0||!e&&t()-r<se)){r=t();for(let[e,t]of n)o(e,t)||n.delete(e)}}}}var A={side:1025,worldPoints:2097152,grids:64,mapSide:2048,worldMapPixels:8388608,rampStops:8,address:2048},j=`gridValue`,fe=`position`,pe=`color`,me=e=>!!e&&typeof e==`object`&&`getScene`in e&&`getChildren`in e;function M(e,t){return!e||e.byteLength!==t.byteLength?!1:(new Uint8Array(t.buffer,t.byteOffset,t.byteLength).set(e),!0)}function he(e,t){let n=0,r=1/0,i=1/0,a=1/0,o=-1/0,s=-1/0,c=-1/0;for(let t=0;t<e.length;t+=3){let l=e[t],u=e[t+1],d=e[t+2];n+=(l+u+d)*0,l<r&&(r=l),l>o&&(o=l),u<i&&(i=u),u>s&&(s=u),d<a&&(a=d),d>c&&(c=d)}return t[0]=r,t[1]=i,t[2]=a,t[3]=o,t[4]=s,t[5]=c,n===0}function ge(e,t){let n=e.getBoundingInfo(),r=n.boundingBox;r.minimum.copyFromFloats(t[0],t[1],t[2]),r.maximum.copyFromFloats(t[3],t[4],t[5]),n.reConstruct(r.minimum,r.maximum,e.getWorldMatrix())}function _e(e,t){for(let n=0,r=0;n<e.length;n++,r+=4){let i=e[n],a=i>0?i<1?i:1:0;t[r]=a,t[r+1]=a,t[r+2]=a}}function ve(e,t){let n=new Uint32Array((e-1)*(t-1)*6),r=0;for(let i=0;i<t-1;i++)for(let t=0;t<e-1;t++){let a=i*e+t,o=a+1,s=a+e,c=s+1;n[r++]=a,n[r++]=s,n[r++]=o,n[r++]=o,n[r++]=s,n[r++]=c}return n}var ye=e=>typeof e==`number`&&Number.isInteger(e)&&e>=2&&e<=A.side,N=e=>typeof e==`number`&&Number.isFinite(e)?Math.min(1,Math.max(0,e)):1,P=e=>typeof e==`number`&&Number.isFinite(e),F=e=>Math.min(1,Math.max(0,e));function be(e,r=()=>{},i=()=>n(()=>import(`./gridLookChunk-DJkDmkVB.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77]),import.meta.url),a=()=>null){let o,s,c=e=>{if(o)return e(o);s??=i().then(e=>void(o=e),e=>r(`[webverse] grid: the code for ramps and shade maps did not load, so none is drawn (${e instanceof Error?e.message:String(e)})`)),s=s.then(()=>{o&&e(o)})},l=0,u=new Map,d=0,f=e=>{if(!o||e.mesh.isDisposed())return;let t=e.map;if(t&&e.drawn&&e.drawn.width===t.width&&e.drawn.height===t.height)return e.drawn.update(t.rgba);e.drawn?.dispose(),e.drawn=t?o.makeShadeMap(e.mesh.getScene(),e.mesh.material,t.width,t.height,t.rgba):void 0},p=e=>u.get(e),m=(e,t,n)=>(e.said||r(`[webverse] grid: '${t}' was not changed: ${n}. Further refusals for this grid are not shown`),e.said=!0,!1);return{create(n,i,a,o){let s=e=>(r(`[webverse] grid: no grid was made: ${e}`),null);if(!n||typeof n!=`object`)return s(`it was not described`);let{columns:c,rows:f,color:p}=n;if(!ye(c)||!ye(f))return s(`columns and rows are each a whole number from 2 to ${A.side}`);let m=c*f;if(u.size>=A.grids)return s(`this world already has ${A.grids} grids`);if(d+m>A.worldPoints)return s(`its ${m} points would take this world's grids past ${A.worldPoints} points in all`);let h=new Float32Array(m*3);if(!M(i,h))return s(`positions must be a Float32Array of ${m*3} numbers, three for each of ${c} by ${f} points`);let g=[0,0,0,0,0,0];if(!he(h,g))return s(`a position is not a finite number`);let _=new Float32Array(m).fill(1);if(a!==void 0&&!M(a,_))return s(`shade must be a Float32Array of ${m} numbers, one for each point`);let v=new Float32Array(m*4).fill(1);_e(_,v);let y=t(`BABYLON.Mesh`);if(!y)return s(`this client cannot draw one`);let b=o(),x=b===null?null:e(b)?.root;if(b===null||!me(x))return null;let S=x.getScene(),C=new y(``,S);C.parent=x,C.setVerticesData(fe,h,!0),C.setVerticesData(pe,v,!0,4),C.setIndices(ve(c,f),m),ge(C,g),C.isPickable=!1,Object.defineProperty(C,"checkCollisions",{configurable:!0,get:()=>!1,set:()=>{}});let w=new S.defaultMaterial.constructor(``,S);w.disableLighting=!0;let{r:ee,g:T,b:te}=p&&typeof p==`object`?p:{};w.emissiveColor.set(N(ee),N(T),N(te)),w.backFaceCulling=!1,C.material=w;let E={mesh:C,points:m,places:h,spare:new Float32Array(m*3),colors:v,shades:_,box:g,columns:c,rows:f,color:[N(ee),N(T),N(te)],said:!1};return u.set(b,E),d+=m,C.onDisposeObservable.add(()=>{E.drawn?.dispose(),E.detail?.texture.dispose(),E.map&&(l-=E.map.width*E.map.height),w.dispose(),d-=m,u.get(b)===E&&u.delete(b)}),b},setPositions(e,t){let n=p(e);if(!n)return!1;let r=n.spare;return M(t,r)?he(r,n.box)?(n.spare=n.places,n.places=r,n.mesh.updateVerticesData(fe,r,!1),ge(n.mesh,n.box),!0):m(n,e,`a position is not a finite number`):m(n,e,`positions must be a Float32Array of ${n.points*3} numbers`)},setShade(e,t){let n=p(e);return n?M(t,n.shades)?(_e(n.shades,n.colors),n.mesh.updateVerticesData(pe,n.colors),!0):m(n,e,`shade must be a Float32Array of ${n.points} numbers`):!1},setValues(e,t){let n=p(e);if(!n)return!1;let r=new Float32Array(n.points);if(!M(t,r))return m(n,e,`values must be a Float32Array of ${n.points} numbers`);let i=0;for(let e=0;e<r.length;e++)i+=r[e]*0;return i===0?(n.values?(n.values.set(r),n.mesh.updateVerticesData(j,n.values)):(n.values=r,n.mesh.setVerticesData(j,r,!0,1)),!0):m(n,e,`a value is not a finite number`)},setRamp(e,t){let n=p(e);if(!n)return!1;if(t===null)return n.ramp&&(n.ramp.opacity=0),!0;if(!t||typeof t!=`object`||Array.isArray(t))return m(n,e,`a ramp is { low, high, colors, center, radius }`);let{low:r,high:i,colors:a,center:o,radius:s,opacity:l,outside:u,shaded:d,edge:f}=t,h=o&&typeof o==`object`?o:{};if(!P(r)||!P(i)||!(i>r))return m(n,e,`a ramp’s low and high are finite numbers, high the greater`);if(!P(h.x)||!P(h.y)||!P(h.z)||!P(s)||s<0)return m(n,e,`a ramp’s center is a Vector3 and its radius 0 or more`);if(l!=null&&!P(l))return m(n,e,`a ramp’s opacity is a number from 0 to 1`);let g=e=>e!=null;if(g(u)&&u!==`clamp`&&u!==`none`)return m(n,e,`a ramp’s outside is "clamp" or "none"`);if(g(d)&&typeof d!=`boolean`)return m(n,e,`a ramp’s shaded is true or false`);if(g(f)&&(!P(f)||f<0))return m(n,e,`a ramp’s edge is a width, 0 or more`);if(!Array.isArray(a)||a.length<2||a.length>A.rampStops)return m(n,e,`a ramp has from 2 to ${A.rampStops} colors`);let _=[];for(let t of a){let{r,g:i,b:a}=t&&typeof t==`object`?t:{};if(!P(r)||!P(i)||!P(a))return m(n,e,`each of a ramp’s colors is a Color`);_.push(F(r),F(i),F(a))}let v={base:n.color,center:[h.x,h.y,h.z],radius:s,low:r,high:i,opacity:P(l)?F(l):1,stops:_,edge:P(f)?f:0,outside:u===`none`?`none`:`clamp`,shaded:d!==!1},y=n.ramp??=v;return Object.assign(y,v),n.ramped||(n.ramped=!0,n.values||(n.values=new Float32Array(n.points),n.mesh.setVerticesData(j,n.values,!0,1)),c(e=>{n.mesh.isDisposed()||e.attachRamp(n.mesh.material,y)})),!0},rampOf:e=>p(e)?.ramp??null,setShadeMap(e,t,n){let r=p(e);if(!r)return!1;let i=r.map?r.map.width*r.map.height:0;if(t===null)return r.map&&(l-=i,r.map=void 0,c(()=>f(r))),!0;let{width:a,height:o}=t&&typeof t==`object`?t:{},s=e=>typeof e==`number`&&Number.isInteger(e)&&e>=1&&e<=A.mapSide;if(!s(a)||!s(o))return m(r,e,`a shade map’s width and height are each a whole number from 1 to ${A.mapSide}`);let u=a*o;if(!(n instanceof Uint8Array)||n.byteLength!==u&&n.byteLength!==u*4)return m(r,e,`a shade map’s pixels are a Uint8Array of ${u} numbers, or ${u*4}`);if(l-i+u>A.worldMapPixels)return m(r,e,`its ${u} pixels would take this world’s shade maps past ${A.worldMapPixels} pixels in all`);let d=r.map&&i===u?r.map.rgba:new Uint8Array(u*4);if(n.byteLength===u)for(let e=0,t=0;e<u;e++,t+=4){let r=n[e];d[t]=r,d[t+1]=r,d[t+2]=r,d[t+3]=255}else d.set(n);if(l+=u-i,r.map={width:a,height:o,rgba:d},!r.mesh.isVerticesDataPresent(`uv`)){let e=new Float32Array(r.points*2);for(let t=0,n=0;t<r.rows;t++)for(let i=0;i<r.columns;i++)e[n++]=i/(r.columns-1),e[n++]=t/(r.rows-1);r.mesh.setVerticesData(`uv`,e,!1,2)}return c(()=>f(r)),!0},shadeMapOf:e=>p(e)?.map??null,setDetail(e,t){let n=p(e);if(!n)return!1;if(t===null)return n.detail?.texture.dispose(),n.detail=void 0,n.redetail?.(),!0;if(!t||typeof t!=`object`||Array.isArray(t))return m(n,e,`a detail is { image, tile }`);let{image:r,tile:i,strength:o,offset:s}=t;if(typeof r!=`string`||r.length===0||r.length>A.address)return m(n,e,`a detail’s image is the address of a picture`);if(!P(i)||!(i>0))return m(n,e,`a detail’s tile is a size, more than 0`);let l=e=>e!=null;if(l(o)&&!P(o))return m(n,e,`a detail’s strength is a number from 0 to 1`);let u=s&&typeof s==`object`?s:{};if(l(s)&&(!P(u.x)||!P(u.y)||!P(u.z)))return m(n,e,`a detail’s offset is a Vector3`);let d=n.detail?.image===r?n.detail.texture:null,f=!d;return d??=a(r),d?(f&&n.detail?.texture.dispose(),n.detail={image:r,tile:i,strength:P(o)?F(o):1,offset:l(s)?[u.x,u.y,u.z]:[0,0,0],texture:d},f&&(d.onLoadObservable.addOnce(()=>n.redetail?.()),n.redetail?.()),n.detailed||(n.detailed=!0,c(e=>{n.mesh.isDisposed()||(n.redetail=e.attachDetail(n.mesh.material,()=>n.detail??null))})),!0):m(n,e,`this client cannot load a picture for it`)},detailOf:e=>p(e)?.detail??null,bytesOf(e,t){let n=p(e);return n?t===`positions`?n.places.byteLength:n.points*4:null},settled:()=>(s??Promise.resolve()).then(()=>void 0)}}var xe={entity:32768,world:131072},I=e=>!!e&&typeof e==`object`&&`getChildren`in e,L=e=>!!e&&typeof e==`object`&&`getTotalVertices`in e&&e.getTotalVertices()>0;function Se(e,t,n,r){for(let i=0;i<4;i++){let a=e[i*4],o=e[i*4+1],s=e[i*4+2],c=e[i*4+3];for(let e=0;e<4;e++)n[r+i*4+e]=a*t[e]+o*t[4+e]+s*t[8+e]+c*t[12+e]}}function Ce(e,t,n,r){let i=e[t+3],a=e[t+4],o=e[t+5],s=e[t+6],c=Math.hypot(i,a,o,s);i/=c,a/=c,o/=c,s/=c;let l=e[t+7],u=r?e[t+8]:l,d=r?e[t+9]:l;n[0]=(1-2*(a*a+o*o))*l,n[1]=2*(i*a+o*s)*l,n[2]=2*(i*o-a*s)*l,n[3]=0,n[4]=2*(i*a-o*s)*u,n[5]=(1-2*(i*i+o*o))*u,n[6]=2*(a*o+i*s)*u,n[7]=0,n[8]=2*(i*o+a*s)*d,n[9]=2*(a*o-i*s)*d,n[10]=(1-2*(i*i+a*a))*d,n[11]=0,n[12]=e[t],n[13]=e[t+1],n[14]=e[t+2],n[15]=1}function we(e,t=()=>{},r=()=>n(()=>import(`./gridLookChunk-DJkDmkVB.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77]),import.meta.url)){let i=new Map,a=0,o=new Set,s=(e,n)=>(o.has(e)||t(`[webverse] copies: '${e}' was not changed: ${n}. Further refusals for this entity are not shown`),o.add(e),!1),c=!1,l,u=e=>{if(c)return e();l??=r().then(()=>void(c=!0),e=>t(`[webverse] copies: the code that draws them did not load, so none are drawn (${e instanceof Error?e.message:String(e)})`)),l=l.then(()=>{c&&e()})},d=t=>{let n=e(t);if(!n)return[];let r=new Set(n.entityRoots()),i=[],a=e=>{if(L(e)&&i.push(e),I(e))for(let t of e.getChildren())r.has(t)||a(t)};return a(n.root),i},f=(t,n,r)=>{let i=e(t)?.root;if(!i||r.isDisposed())return;r.computeWorldMatrix(!0);let a=r===i?null:r.getWorldMatrix().multiply(i.computeWorldMatrix(!0).clone().invert()),o=a?.clone().invert(),s=n.meshes.get(r),c=!s||s.length!==n.count*16;c&&(s=new Float32Array(n.count*16));let l=new Float32Array(16),u=new Float32Array(16),d=n.floats===13;for(let e=0;e<n.count;e++){if(!a||!o){Ce(n.given,e*n.floats,s.subarray(e*16,e*16+16),d);continue}Ce(n.given,e*n.floats,l,d),Se(a.m,l,u,0),Se(u,o.m,s,e*16)}c?(n.meshes.set(r,s),r.thinInstanceSetBuffer(`matrix`,s,16,!1),r.thinInstanceSetBuffer(`color`,n.tints,4,!1),r.alwaysSelectAsActiveMesh=!0):(r.thinInstanceBufferUpdated(`matrix`),r.thinInstanceBufferUpdated(`color`))},p=e=>{let t=i.get(e);if(t){i.delete(e),a-=t.count;for(let e of t.meshes.keys())e.isDisposed()||(e.thinInstanceSetBuffer(`matrix`,null,16,!1),e.thinInstanceSetBuffer(`color`,null,4,!1),e.alwaysSelectAsActiveMesh=!1)}},m=t=>{let n=i.get(t);if(n&&!e(t)){i.delete(t),a-=n.count;return}return n},h=()=>{for(let e of[...i.keys()])m(e)};return{set(t,n,r=11){if(!e(t))return m(t),!1;if(n===null)return u(()=>p(t)),c||p(t),!0;let o=m(t);if(r!==11&&r!==13)return s(t,`a copy is 11 numbers, or 13 with a size for each axis`);if(!(n instanceof Uint8Array)||n.byteLength===0||n.byteLength%(r*4)!=0)return s(t,`copies are a Float32Array of ${r} numbers each: a place, a turn, ${r===11?`a size`:`three sizes`} and a tint`);let l=n.byteLength/(r*4);if(l>xe.entity)return s(t,`an entity is drawn as at most ${xe.entity} copies, not ${l}`);if(h(),a-(o?.count??0)+l>xe.world)return s(t,`its ${l} copies would take this world past ${xe.world} copies in all`);if(d(t).length===0)return s(t,`this entity draws nothing to copy`);let g=new Float32Array(l*r);new Uint8Array(g.buffer).set(n);let _=0;for(let e=0;e<g.length;e++)_+=g[e]*0;if(_!==0)return s(t,`a number is not finite`);let v=r-10;for(let e=3;e<g.length;e+=r){if(g[e]===0&&g[e+1]===0&&g[e+2]===0&&g[e+3]===0)return s(t,`a turn has no length`);for(let n=0;n<v;n++)if(!(g[e+4+n]>0))return s(t,`a size is not more than 0`)}let y=o&&o.count===l?o:{count:l,given:g,floats:r,tints:new Float32Array(l*4).fill(1),meshes:new Map};y!==o&&(o&&(a-=o.count),a+=l,i.set(t,y)),y.given=g,y.floats=r;for(let e=0;e<l;e++){let t=e*r+r-3;y.tints[e*4]=Math.min(1,Math.max(0,g[t])),y.tints[e*4+1]=Math.min(1,Math.max(0,g[t+1])),y.tints[e*4+2]=Math.min(1,Math.max(0,g[t+2]))}return u(()=>{if(i.get(t)===y&&y.given===g)for(let e of d(t))f(t,y,e)}),!0},count:e=>m(e)?.count??0,tintsOf:e=>m(e)?.tints??null,settled:()=>(l??Promise.resolve()).then(()=>void 0)}}var Te={half:1e8,reach:1e9},Ee=250,R=e=>typeof e==`number`&&Number.isFinite(e),De=e=>!!e&&typeof e==`object`&&`getChildren`in e,Oe=e=>!!e&&typeof e==`object`&&`getBoundingInfo`in e&&`material`in e;function ke(e,t=()=>{},r=()=>n(()=>import(`./gridLookChunk-DJkDmkVB.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77]),import.meta.url),i=()=>Date.now(),a=()=>!1){let o=new Map,s=new Map,c=new Map,l=new WeakSet,u=new Set,d,f,p=-1/0,m=new Set,h=e=>{for(let t=e;t;t=t.parent){let e=s.get(t);if(e)return e;if(u.has(t))return null}return null},g=t=>{let n=e(t);if(!n||!d)return;u=new Set(n.entityRoots());let r=e=>{if(Oe(e)&&e.material&&!l.has(e.material)&&(l.add(e.material),d.attachHole(e.material,h)),De(e))for(let t of e.getChildren())u.has(t)||r(t)};r(n.root)},_=e=>{if(d)return e();f??=r().then(e=>void(d=e),e=>t(`[webverse] hole: the code that draws one did not load, so none is drawn (${e instanceof Error?e.message:String(e)})`)),f=f.then(()=>{d&&e()})},v=()=>{for(let[t,n]of[...o]){let r=e(t);!r&&a(t)||(o.delete(t),r&&(s.set(r.root,{root:r.root,...n}),c.set(t,r.root),_(()=>g(t))))}},y=()=>{for(let[t,n]of[...c])e(t)?.root!==n&&(c.delete(t),s.delete(n))};return{set(n,r,l,u,d,f,h){let v=e(n);if(!v&&!a(n))return!1;let b=e=>(m.has(n)||t(`[webverse] hole: '${n}' was not changed: ${e}. Further refusals for this entity are not shown`),m.add(n),!1),x=r&&typeof r==`object`?r:{};if(!R(x.x)||!R(x.y)||!R(x.z)||Math.max(Math.abs(x.x),Math.abs(x.y),Math.abs(x.z))>Te.reach)return b(`its center is a Vector3 of finite numbers`);let S=[0,0,0,1];if(l!=null){let e=typeof l==`object`?l:{};if(!R(e.x)||!R(e.y)||!R(e.z)||!R(e.w))return b(`its rotation is a Quaternion`);let t=Math.hypot(e.x,e.y,e.z,e.w);if(!(t>0))return b(`its rotation has no length`);S=[e.x/t,e.y/t,e.z/t,e.w/t]}let C=e=>R(e)&&e>0&&e<=Te.half;if(!C(u)||!C(d))return b(`its half width and half height are each more than 0 and at most ${Te.half}`);let w=f??Math.max(u,d);if(!C(w))return b(`its depth is more than 0 and at most ${Te.half}`);if(h!=null&&h!==`box`&&h!==`round`)return b(`its shape is 'box' or 'round'`);y();let ee={center:[x.x,x.y,x.z],rotation:S,half:[u,d,w],round:h===`round`};if(!v)return o.set(n,ee),!0;let T=v.root;return s.set(T,{root:T,...ee}),c.set(n,T),p=i(),_(()=>g(n)),!0},clear(t){let n=e(t);return y(),n?(o.delete(t),s.delete(n.root),c.delete(t),!0):o.delete(t)||a(t)},holeFor:h,refresh(e=!1){if(!(c.size===0&&o.size===0||!e&&i()-p<Ee)&&(p=i(),v(),d)){y();for(let e of c.keys())g(e)}},settled:()=>(f??Promise.resolve()).then(()=>void 0)}}var z=/^[a-z0-9-]{1,32}$/,Ae=15e3,je=16,Me=16,Ne=65536,Pe=1024,Fe=30,Ie=`webverse:ls:`;function Le(e,t){switch(typeof e){case`number`:case`string`:case`boolean`:return e;case`bigint`:return e>=BigInt(-(2**53-1))&&e<=BigInt(2**53-1)?Number(e):String(e);case`symbol`:case`function`:case`undefined`:return;case`object`:{if(e===null||t.has(e))return null;if(t.add(e),Array.isArray(e)){let n=[];for(let r of e){let e=Le(r,t);n.push(e===void 0?null:e)}return n}let n={};for(let r of Object.keys(e)){if(r===`__proto__`)continue;let i=Le(e[r],t);i!==void 0&&(n[r]=i)}return n}default:return}}var Re=1e3,ze=100,Be=67108864,Ve=1048576,He=1e3,Ue=1e3,We=4096,Ge={errors:10,windowMs:1e4,stopped:32},Ke=5,qe=1;function Je(e,t={}){let a=t.scriptBudgetMs??Re,o=t.tickCallbackBudgetMs??ze,s=t.now??Date.now,c=t.memoryLimitBytes??Be,l=t.maxStackSizeBytes??Ve,u=new Map,d=t.localStorage,f=t.uuid??(()=>{let e=typeof globalThis<`u`?globalThis.crypto:void 0;return typeof e?.randomUUID==`function`?e.randomUUID():`00000000-0000-0000-0000-000000000000`}),p=e.newRuntime();c>0&&p.setMemoryLimit(c),l>0&&p.setMaxStackSize(l);let m=p.newContext(),h=!1,g=new Map,_=new Map,v=1,y,b=[],x=!1,S=[],ee=1,T=[],D=0,O=e=>{let t=s()+e;D=t,p.setInterruptHandler(()=>s()>t)};{p.setInterruptHandler(()=>!1);let e=m.evalCode(C,`callback-registry.js`);if(e.error){let t=m.dump(e.error);throw e.error.dispose(),p.setInterruptHandler(()=>!1),m.dispose(),p.dispose(),Error(`[sandbox] callback-registry bootstrap failed: ${String(t)}`)}e.value.dispose()}function ne(e){if(typeof e!=`string`)return;let t=m.evalCode(`(${e})`,`release-for-tests.js`);if(t.error){t.error.dispose();return}return t.value}let k=m.getProp(m.global,`JSON`),re=m.getProp(k,`parse`),ie=m.getProp(m.global,`__cb`),oe=m.getProp(ie,`resume`),se=ne(t.releaseForTests)??m.getProp(ie,`release`);T.push(k,re,ie,oe,se);let ce=e=>{if(e==null)return m.undefined;switch(typeof e){case`number`:return m.newNumber(e);case`string`:return m.newString(e);case`boolean`:return e?m.true:m.false;default:{let t;try{t=JSON.stringify(e)}catch{return m.undefined}if(t===void 0)return m.undefined;let n=m.newString(t),r=m.callFunction(re,k,n);return n.dispose(),r.error?(r.error.dispose(),m.undefined):r.value}}},le=e=>e===m.undefined||e===m.null||e===m.true||e===m.false,ue=(e,t,n=o)=>{if(h)return null;O(n);let r=m.newNumber(e),i=m.newString(t),a=m.callFunction(oe,ie,r,i);if(r.dispose(),i.dispose(),a.error){let t=Ye(m,a.error,`callback#${e}`);return a.error.dispose(),t}return a.value.dispose(),null},j=e=>{if(h)return;let t=D;s()>=t&&O(Ke);let n=m.newNumber(e),r=m.callFunction(se,ie,n);n.dispose(),r.error?r.error.dispose():r.value.dispose(),D!==t&&(D=t,p.setInterruptHandler(()=>s()>t))},fe=0,pe=-1/0,me=0,M=(e,n=!1)=>{if(!e||(t.onLog?.(`[error] ${e.source}: ${e.message}`),n||!t.warn))return;let r=s();r-pe>=Ge.windowMs&&(pe=r,fe=0),fe+=1,fe<=Ge.errors?t.warn(`[webverse] a world script's callback failed: ${e.source}: ${e.message}`):fe===Ge.errors+1&&t.warn(`[webverse] more errors from this world's scripts are not shown for ${Ge.windowMs/1e3} seconds`)},he=()=>{},ge=()=>{},_e=()=>{},ve=()=>{},ye=()=>{},N=t.capabilities?te({...t.capabilities,warn:t.capabilityWarn??(e=>t.onLog?.(e))}):null,P=(e,t)=>{if(h)return;let n=m.newFunction(e,(...n)=>{let r=n.map(e=>{try{let t=Le(m.dump(e),new WeakSet);return t===void 0?null:t}catch{return null}}),i=N?.(e,r);if(i)return ce(i.answer);let a;try{a=t(...r)}catch(e){let t=e instanceof Error?e.message:String(e);return{error:m.newError(t)}}let o=Le(a,new WeakSet);return ce(o===void 0?null:o)});m.setProp(m.global,e,n),n.dispose()};P(`__log`,(e,n)=>{let r=String(n??``),i=e===`debug`||e===`warning`||e===`error`?e:`default`;t.logSink?.(i,r),t.onLog?.(r)}),P(`__uuid`,()=>f()),P(`__worldStorageSet`,(e,t)=>{u.set(String(e),t==null?null:String(t))}),P(`__worldStorageGet`,e=>{let t=String(e);return u.has(t)?u.get(t)??null:null}),P(`__localStorageSet`,(e,t)=>{d?.setItem(Ie+String(e),t==null?``:String(t))}),P(`__localStorageGet`,e=>d?.getItem(Ie+String(e))??null),P(`__localStorageRemove`,e=>{d?.removeItem(Ie+String(e))});let F=t.entityApi,I=e=>e===!0,L=e=>{let t=e&&typeof e==`object`?e:{};return{x:typeof t.x==`number`?t.x:0,y:typeof t.y==`number`?t.y:0,z:typeof t.z==`number`?t.z:0}},Se=e=>{let t=e&&typeof e==`object`?e:{};return{x:typeof t.x==`number`?t.x:0,y:typeof t.y==`number`?t.y:0,z:typeof t.z==`number`?t.z:0,w:typeof t.w==`number`?t.w:1}},Ce=e=>{let t=e&&typeof e==`object`?e:{};return{r:typeof t.r==`number`?t.r:.5,g:typeof t.g==`number`?t.g:.5,b:typeof t.b==`number`?t.b:.5,a:typeof t.a==`number`?t.a:1}},Te=e=>{let t=e&&typeof e==`object`?e:{},n={};return t.color&&typeof t.color==`object`&&(n.color=Ce(t.color)),typeof t.intensity==`number`&&(n.intensity=t.intensity),typeof t.range==`number`&&(n.range=t.range),typeof t.innerSpotAngle==`number`&&(n.innerSpotAngle=t.innerSpotAngle),typeof t.outerSpotAngle==`number`&&(n.outerSpotAngle=t.outerSpotAngle),typeof t.temperature==`number`&&(n.temperature=t.temperature),n},Ee=e=>{let t=e&&typeof e==`object`?e:{},n={};for(let e of[`zenith`,`horizon`,`groundColor`,`sunColor`])t[e]&&typeof t[e]==`object`&&(n[e]=Ce(t[e]));for(let e of[`blend`,`groundHeight`,`groundFade`,`sunDiameter`,`sunElevation`,`sunAzimuth`])typeof t[e]==`number`&&(n[e]=t[e]);for(let e of[`groundEnabled`,`sunEnabled`])typeof t[e]==`boolean`&&(n[e]=t[e]);return n},R=e=>{let t=e&&typeof e==`object`?e:{},n={};for(let e of[`intensity`,`diffuse`,`specular`,`glazingBoost`,`glazingF0`])typeof t[e]==`number`&&(n[e]=t[e]);return(t.punctualLights===`keep`||t.punctualLights===`exclude`)&&(n.punctualLights=t.punctualLights),n},De=e=>{let t=e&&typeof e==`object`?e:{},n={};return typeof t.angularDrag==`number`&&(n.angularDrag=t.angularDrag),typeof t.drag==`number`&&(n.drag=t.drag),typeof t.mass==`number`&&(n.mass=t.mass),typeof t.gravitational==`boolean`&&(n.gravitational=t.gravitational),t.centerOfMass&&typeof t.centerOfMass==`object`&&(n.centerOfMass=L(t.centerOfMass)),n},Oe=new Set;P(`__entityCreate`,(e,t,n)=>{if(!F||!e||typeof e!=`object`)return null;let r,i=!1,a=()=>{i=!0,r!==void 0&&Oe.delete(r)&&ye(!0)},o=()=>{a(),typeof t==`number`&&t>0&&$(t,[],!0)},s=typeof n==`number`&&n>0?e=>{a(),$(n,[String(e??`entity load failed`)],!0)}:void 0;return r=F.createEntity(e,o,s)??void 0,r!==void 0&&!i&&!F.entityModel?.(r)&&Oe.size<Pe&&Oe.add(r),r??null}),P(`__entityGet`,e=>F?.get(String(e))??null),P(`__entityGetByTag`,e=>F?.getByTag(String(e))??null),P(`__entityGetAll`,()=>F?.getAll()??[]),P(`__entityGetTag`,e=>F?.getTag(String(e))??null),P(`__entityGetPosition`,(e,t)=>F?.getPosition(String(e),I(t))??null),P(`__entitySetPosition`,(e,t,n)=>F?.setPosition(String(e),L(t),I(n))??!1),P(`__entityGetRotation`,(e,t)=>F?.getRotation(String(e),I(t))??null),P(`__entitySetRotation`,(e,t,n)=>F?.setRotation(String(e),Se(t),I(n))??!1),P(`__entityGetScale`,e=>F?.getScale(String(e))??null),P(`__entitySetScale`,(e,t)=>F?.setScale(String(e),L(t))??!1),P(`__entityGetTransform`,e=>F?.getTransform(String(e))??null),P(`__entityGetSize`,e=>F?.getSize(String(e))??null),P(`__entitySetSize`,(e,t)=>F?.setSize(String(e),L(t))??!1),P(`__entityGetEulerRotation`,(e,t)=>F?.getEulerRotation(String(e),I(t))??null),P(`__entitySetEulerRotation`,(e,t,n)=>F?.setEulerRotation(String(e),L(t),I(n))??!1),P(`__entityGetParent`,e=>F?.getParent(String(e))??null),P(`__entitySetParent`,(e,t)=>F?.setParent(String(e),t==null?null:String(t))??!1),P(`__entityGetChildren`,e=>F?.getChildren(String(e))??[]),P(`__entityGetVisibility`,e=>F?.getVisibility(String(e))??!1),P(`__entitySetVisibility`,(e,t)=>F?.setVisibility(String(e),I(t))??!1),P(`__entityGetHighlight`,e=>F?.getHighlight(String(e))??!1),P(`__entitySetHighlight`,(e,t)=>F?.setHighlight(String(e),I(t))??!1),P(`__entityDelete`,e=>F?.delete(String(e))??!1),P(`__entityCompare`,(e,t)=>F?.compare(String(e),String(t))??!1),P(`__worldGetQueryParam`,e=>F?.worldGetQueryParam(String(e))??null),P(`__worldLoadWorld`,e=>{F?.worldLoadWorld(String(e))}),P(`__worldLoadWebPage`,e=>{F?.worldLoadWebPage(String(e))}),P(`__worldGetLoadState`,()=>F?.worldGetLoadState()??`unloaded`),P(`__cameraGetPosition`,e=>F?.cameraGetPosition(I(e))??null),P(`__cameraSetPosition`,(e,t)=>F?.cameraSetPosition(L(e),I(t))??!1),P(`__cameraGetRotation`,e=>F?.cameraGetRotation(I(e))??null),P(`__cameraSetRotation`,(e,t)=>F?.cameraSetRotation(Se(e),I(t))??!1),P(`__cameraGetFieldOfView`,()=>F?.cameraGetFieldOfView?.()??null),P(`__worldCameraCreate`,e=>F?.worldCameraCreate?.(e??null)??null);let Je=!1;P(`__markCreate`,(e,n)=>{let r=typeof e==`string`?F?.markCreate?.(e,n??null):null;return r===void 0&&!Je&&(Je=!0,t.onLog?.(`[webverse] marks: this document does not declare <profile>marks</profile>, so Marks.Create* answers null`)),r??null}),P(`__markCall`,(e,t,n)=>typeof e==`string`&&typeof t==`string`?F?.markCall?.(e,t,Array.isArray(n)?n:[])??!1:!1),P(`__worldCameraAll`,()=>F?.worldCameraAll?.()??[]),P(`__worldCameraCall`,(e,t,n)=>typeof e==`string`&&typeof t==`string`?F?.worldCameraCall?.(e,t,Array.isArray(n)?n:[])??(t.startsWith(`get`)?null:!1):!1),P(`__htmlPostMessage`,(e,t)=>typeof e==`string`?F?.htmlPostMessage?.(e,t??null)??!1:!1),P(`__htmlCreate`,e=>F?.htmlCreate?.(e??null)??null),P(`__htmlSetScreen`,(e,t)=>typeof e==`string`?F?.htmlSetScreen?.(e,t??null)??!1:!1),P(`__htmlGetScreen`,e=>typeof e==`string`?F?.htmlGetScreen?.(e)??null:null),P(`__htmlTakePress`,(e,t)=>typeof e!=`string`||typeof t!=`number`||t<=0?!1:F?.htmlTakeNextPress?.(e,e=>$(t,[e],!0))??!1),P(`__htmlLeavePress`,e=>typeof e==`string`?F?.htmlLeaveNextPress?.(e)??!1:!1),P(`__environmentSetSkyTexture`,e=>F?.environmentSetSkyTexture(String(e))??!1),P(`__environmentSetSolidColorSky`,e=>F?.environmentSetSolidColorSky(Ce(e))??!1),P(`__environmentSetSky`,e=>F?.environmentSetSky(Ee(e))??!1),P(`__environmentSetEnvironmentMap`,(e,t)=>F?.environmentSetEnvironmentMap(String(e),R(t))??!1);let Xe=0,Ze=de(e=>F?.entityModel?.(e)??null,()=>Xe),Qe=ke(e=>F?.entityModel?.(e)??null,e=>t.warn?.(e),void 0,void 0,e=>Oe.has(e));ye=e=>Qe.refresh(e),P(`__entitySetHole`,(e,t,n,r,i,a,o)=>typeof e==`string`&&Qe.set(e,t,n,r,i,a,o)),P(`__entityClearHole`,e=>typeof e==`string`&&Qe.clear(e)),P(`__lightSetLit`,(e,t)=>Ze.set(String(e),t)),P(`__lightGetLit`,e=>Ze.get(String(e))),P(`__lightSetType`,(e,t)=>{let n=F?.lightSetType(String(e),String(t))??!1;return Ze.refresh(!0),n}),P(`__lightSetProperties`,(e,t)=>F?.lightSetProperties(String(e),Te(t))??!1),P(`__entitySetInteractionState`,(e,t)=>F?.entitySetInteractionState(String(e),String(t))??!1),P(`__entityGetInteractionState`,e=>F?.entityGetInteractionState(String(e))??null),P(`__entityGetSolid`,e=>F?.entityGetSolid(String(e))??null),P(`__entitySetSolid`,(e,t)=>typeof t==`boolean`?F?.entitySetSolid(String(e),t)??!1:!1);let B=e=>typeof e==`number`&&Number.isFinite(e),V=E();t.onWorldSky?.(V),P(`__environmentSetSun`,e=>{if(e===null)return V.setSun(null);let{x:t=null,y:n=null,z:r=null}=typeof e==`object`?e:{};return B(t)&&B(n)&&B(r)?V.setSun({x:t,y:n,z:r}):!1}),P(`__environmentGetSun`,()=>{let e=V.sun();return e?{x:e[0],y:e[1],z:e[2]}:null}),P(`__timeSetWorldClock`,(e,t)=>e===null?V.setClock(null):B(e)&&B(t)?V.setClock(e,t):!1),P(`__timeGetWorldClock`,()=>{let e=V.clock();return e?{time:e.timeS,rate:e.rate}:null}),P(`__entitySetSunlight`,(e,t)=>B(t)?F?.entitySetSunlight?.(String(e),Math.min(1,Math.max(0,t)))??!1:!1),P(`__entityGetSunlight`,e=>F?.entityGetSunlight?.(String(e))??null);let $e=e=>typeof e==`string`?e:null,et=e=>typeof e==`number`&&Number.isFinite(e)?e:1,H=ae(e=>F?.entityModel?.(e)??null);P(`__entityGetNodeNames`,e=>H.names(String(e))),P(`__entityGetNodeTransform`,(e,t)=>H.get(String(e),t)),P(`__entitySetNodeTransform`,(e,t,n,r)=>H.set(String(e),t,n,r)),P(`__entityGetNodeVisible`,(e,t)=>H.visible(String(e),t)),P(`__entitySetNodeVisible`,(e,t,n)=>H.show(String(e),t,n)),P(`__entityGetNodeEmissive`,(e,t)=>H.emissive(String(e),t)),P(`__entitySetNodeEmissive`,(e,t,n,r)=>H.setEmissive(String(e),t,n,r)),P(`__entityGetSoundNames`,e=>F?.entityGetSoundNames(String(e))??[]),P(`__entityPlaySound`,(e,t)=>F?.entityPlaySound(String(e),$e(t))??!1),P(`__entityStopSound`,(e,t)=>F?.entityStopSound(String(e),$e(t))??!1),P(`__entitySetSoundVolume`,(e,t,n)=>F?.entitySetSoundVolume(String(e),et(t),$e(n))??!1),P(`__soundPlayFile`,(e,t,n,r)=>typeof e==`string`?F?.soundPlayFile(e,typeof t==`string`?t:null,n===!0,et(r))??null:null),P(`__soundStop`,e=>typeof e==`string`?F?.soundStop(e)??!1:!1),P(`__soundSetVolume`,(e,t)=>typeof e==`string`?F?.soundSetVolume(e,et(t))??!1:!1),P(`__entitySetText`,(e,t)=>F?.entitySetText(String(e),String(t??``))??!1),P(`__entityGetText`,e=>F?.entityGetText(String(e))??null),P(`__canvasMakeScreen`,e=>F?.canvasMakeScreenCanvas(String(e))??!1),P(`__canvasMakeWorld`,e=>F?.canvasMakeWorldCanvas(String(e))??!1),P(`__canvasIsScreen`,e=>F?.canvasIsScreenCanvas(String(e))??!1),P(`__inputGetMoveValue`,()=>F?.inputGetMoveValue()??{x:0,y:0}),P(`__inputGetLookValue`,()=>F?.inputGetLookValue()??{x:0,y:0}),P(`__inputGetKeyValue`,e=>F?.inputGetKeyValue(String(e))??!1),P(`__inputGetPointerRaycast`,()=>F?.inputGetPointerRaycast()??null),P(`__inputIsVR`,()=>F?.inputIsVR()??!1),P(`__inputGetGamepad`,e=>typeof e==`number`?F?.inputGetGamepad?.(e)??null:null),P(`__cameraAttachToEntity`,(e,t)=>F?.cameraAttachToEntity(e==null?null:String(e),t==null?void 0:L(t))??!1),P(`__cameraAddFollower`,e=>F?.cameraAddFollower(String(e))??!1),P(`__cameraRemoveFollower`,e=>F?.cameraRemoveFollower(String(e))??!1),P(`__entityPlaceCameraOn`,e=>F?.entityPlaceCameraOn(String(e))??!1),P(`__inputAddRigFollower`,e=>F?.inputAddRigFollower(String(e))??!1),P(`__inputRemoveRigFollower`,e=>F?.inputRemoveRigFollower(String(e))??!1),P(`__characterMove`,(e,t)=>F?.characterMove(String(e),L(t))??!1),P(`__characterJump`,(e,t,n)=>F?.characterJump(String(e),typeof t==`number`?t:NaN,n===void 0||n===!0)??!1),P(`__characterSetPhysicalProperties`,(e,t)=>F?.characterSetPhysicalProperties(String(e),De(t))??!1),P(`__characterGetPhysicalProperties`,e=>F?.characterGetPhysicalProperties(String(e))??null);let U=t.files,tt,nt=0,rt=null,it=0,at=()=>{if(!(!U||h))return tt??=(U.load??(()=>n(()=>import(`./worldFilesChunk-DbjMUNgW.js`),[],import.meta.url)))().then(e=>e.createWorldFiles({press:()=>{let e=U.press();return rt&&(!e||rt.at>e.at)?rt:e},...U.noPress?{noPress:U.noPress}:{},root:U.root,presenting:U.presenting,warn:U.warn,...U.refused?{refused:U.refused}:{},...U.unsaved?{unsaved:U.unsaved}:{},...U.host?{host:U.host}:{},now:s})).catch(e=>{U.warn(`[webverse] files: the file code failed to load, so this world's file calls answer nothing (${e instanceof Error?e.message:String(e)})`)}),tt},ot=(e,t,n)=>{if(typeof e!=`number`||e<=0)return!1;if(nt>=4){let e=`4 of this world’s file calls are still waiting`;return U?.warn(`[webverse] veml:9:file-refused: a file call was refused: ${e}`),U?.refused?.(`a file call`,e),!1}let r=at();return r?(nt+=1,r.then(e=>e?n(e):t).catch(e=>(U?.warn(`[webverse] files: a file call failed on the way: ${e instanceof Error?e.message:String(e)}`),t)).then(t=>{--nt,$(e,[t],!0)}),!0):!1},W=(e,t)=>{let n=m.newFunction(e,(...n)=>{let r=N?.(e,[]);if(r)return ce(r.answer);try{return t(n)}catch(e){return{error:m.newError(e instanceof Error?e.message:String(e))}}});m.setProp(m.global,e,n),n.dispose()},G=e=>{if(!e)return null;try{return Le(m.dump(e),new WeakSet)??null}catch{return null}};P(`__fileLimits`,()=>U?{saveBytes:r,openBytes:i,nameLength:100}:null),P(`__fileSaveText`,(e,t,n,r)=>ot(r,!1,r=>r.save(e,typeof t==`string`?t:null,n))),P(`__fileSavePicture`,(e,t,n)=>ot(n,!1,n=>n.save(e,typeof t==`string`?{picture:t}:null,null))),W(`__fileSaveBytes`,([e,t,n,i])=>{if(!U||nt>=4||!t)return m.false;let a=null;try{let e=m.getArrayBuffer(t);a=e.value.slice(0,r+1),e.dispose()}catch{a=null}let o=G(e),s=G(n);return ot(G(i),!1,e=>e.save(o,a,s))?m.true:m.false});let st=new Map,ct=1;P(`__fileOpen`,(e,t,n)=>ot(n,null,async n=>{let r=await n.open(e,t);if(!r||h)return null;let i=ct++;return st.set(i,r.text??r.bytes??``),{name:r.name,type:r.type,size:r.size,text:r.text!==void 0,token:i}})),W(`__fileTake`,([e])=>{let t=G(e),n=typeof t==`number`?st.get(t):void 0;return typeof t==`number`&&st.delete(t),n===void 0?m.null:typeof n==`string`?m.newString(n):m.newArrayBuffer(n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength))});let K=be(e=>F?.entityModel?.(e)??null,e=>t.warn?.(e),void 0,e=>F?.imageTexture?.(e)??null),q=(e,t,n,r,i=4)=>{let a=G(t),o=G(n),s=e=>typeof e==`number`&&Number.isInteger(e)&&e>=0,c;try{e&&s(a)&&s(o)&&(c=m.getArrayBuffer(e))}catch{c=void 0}try{let e=c?.value;return r(e&&s(a)&&s(o)&&a+o*i<=e.byteLength?e.subarray(a,a+o*i):null)}finally{c?.dispose()}};W(`__gridCreate`,([e,t,n,r,i,a,o,s,c])=>{let l=F;if(!l)return m.null;let u=G(e),d=G(t),f=typeof d==`number`&&d>0?()=>$(d,[],!0):void 0,p=q(n,r,i,e=>q(o,s,c,t=>K.create(u,e,G(a)===!0?t:void 0,()=>l.createEntity({...u,kind:`container`},f))));return p===null?m.null:m.newString(p)});let J=new Map,lt=0,ut=new Set([`positions`,`shade`,`values`,`shademap`,`copies`]),dt=we(e=>F?.entityModel?.(e)??null,e=>t.warn?.(e)),ft=e=>K.bytesOf(e,`positions`)!==null,pt=(e,t)=>typeof e==`number`&&Number.isInteger(e)&&e>=1&&e<=t,mt=e=>e===null?11:e===11||e===13?e:null,ht=(e,t,n,r,i)=>{if(t===`copies`){let t=mt(r);return t!==null&&!ft(e)&&F?.entityModel?.(e)&&pt(n,xe.entity)?n*t*4:null}if(t===`shademap`){let t=i===null?1:i;return ft(e)&&pt(n,A.mapSide)&&pt(r,A.mapSide)&&(t===1||t===4)?n*r*t:null}return K.bytesOf(e,t)},gt=(e,t,n,r,i)=>t===`positions`?K.setPositions(e,n):t===`shade`?K.setShade(e,n):t===`values`?K.setValues(e,n):t===`shademap`?K.setShadeMap(e,{width:r,height:i},n):dt.set(e,n,mt(i)??11),_t=(e,t)=>{let n=`${t}/${e}`;J.get(n)?.abort(),J.delete(n)};ve=()=>{for(let e of J.values())e.abort();J.clear()},W(`__gridSetPositions`,([e,t,n,r])=>{let i=G(e);return typeof i!=`string`||!q(t,n,r,e=>K.setPositions(i,e))?m.false:(_t(i,`positions`),m.true)}),W(`__gridSetShade`,([e,t,n,r])=>{let i=G(e);return typeof i!=`string`||!q(t,n,r,e=>K.setShade(i,e))?m.false:(_t(i,`shade`),m.true)}),W(`__gridSetValues`,([e,t,n,r])=>{let i=G(e);return typeof i!=`string`||!q(t,n,r,e=>K.setValues(i,e))?m.false:(_t(i,`values`),m.true)}),P(`__gridSetDetail`,(e,t)=>typeof e==`string`&&K.setDetail(e,t)),P(`__gridSetRamp`,(e,t)=>typeof e==`string`&&K.setRamp(e,t)),W(`__gridSetShadeMap`,([e,t,n,r,i])=>{let a=G(e),o=G(t);return typeof a!=`string`||!q(n,r,i,e=>K.setShadeMap(a,o,e),1)?m.false:(_t(a,`shademap`),m.true)}),W(`__copiesSet`,([e,t,n,r,i,a])=>{let o=G(e),s=mt(G(a));return typeof o!=`string`||ft(o)||s===null||!(G(t)===!0?dt.set(o,null):q(n,r,i,e=>e!==null&&dt.set(o,e,s)))?m.false:(_t(o,`copies`),m.true)}),P(`__gridFillFrom`,(e,t,n,r,i,a,o,s)=>{if(typeof i!=`number`||i<=0||typeof e!=`string`||typeof t!=`string`||!ut.has(t))return!1;let c=ht(e,t,a??null,o??null,s??null);if(c===null||typeof n!=`string`||typeof r!=`string`||!z.test(n)||!z.test(r)||!bt()||lt>=je)return!1;_t(e,t);let l=new AbortController,u=`${t}/${e}`;J.set(u,l),lt+=1;let d=e=>{--lt,J.get(u)===l&&J.delete(u),$(i,[e],!0)};return St(i=>{if(!i?.data||l.signal.aborted)return d(!1);let s;try{s=Promise.resolve(i.data(n,r,c,l.signal))}catch{return d(!1)}s.then(n=>d(!l.signal.aborted&&n instanceof Uint8Array&&gt(e,t,n,a??null,o??null)),()=>d(!1))}),!0}),P(`__worldCameraCapture`,(e,t,n)=>{let r=F?.worldCameraCapture;return typeof e!=`string`||!r?(U?.warn(`[webverse] camera: a picture was not taken: this world has no cameras to take one with`),!1):ot(n,null,async n=>{let r=n.beginCapture();if(!r)return null;try{let r=await F.worldCameraCapture(e,t??null);return r&&!h?n.keepPicture(r.picture,r.width,r.height):null}catch(e){return U?.warn(`[webverse] camera: a picture was not taken: ${e instanceof Error?e.message:String(e)}`),null}finally{r()}})}),P(`__pictureRelease`,e=>typeof e!=`string`||!tt?!1:(tt.then(t=>t?.releasePicture(e)),!0));let Y=t.peopleHost;P(`__hintsGet`,e=>Y?.hintsGet(String(e))??null),P(`__hintsSet`,(e,t)=>Y?.hintsSet(String(e),String(t))??!1),P(`__chatPost`,e=>Y?.chatPost(String(e??``))??!1);let vt;P(`__chatOnMessage`,e=>{if(!Y||typeof e!=`number`||e<=0)return!1;let t=Y.onChat((t,n)=>$(e,[String(t??``),String(n??``)],!1));return vt&&(vt.off(),vt.id!==e&&j(vt.id)),vt={id:e,off:t},!0});let X=()=>Y?.worldos?.(),yt=!1,bt=()=>Y?.worldos?Y.hintsGet(`placements.src`)?!0:(yt||(yt=!0,t.warn?.(`[webverse] WorldServer: this world's script asked its own server, and the world names none, so the call answered nothing. A world names its server in its document: declare <profile>client-hints</profile> and give hints:placements a src. Further such calls are not shown`)),!1):!1,Z=[],xt=0,St=e=>{let t=X();if(t){e(t);return}let n={since:s(),run:e};return Z.push(n),n};he=()=>{if(Z.length===0)return;let e=X(),t=e?Z.splice(0,Z.length):[];for(;!e&&Z.length>0&&s()-Z[0].since>Ae;)t.push(Z.shift());for(let n of t)n.run(e)},ge=()=>{for(let[e,t]of[...Q]){if(h)return;let n=t.told;n!==void 0&&Q.get(e)===t&&(t.told=void 0,M(ue(t.cbId,n)))}};let Ct=0;P(`__worldosSend`,(e,t,n)=>{if(!bt())return!1;let r=X();return!(typeof e==`string`&&typeof t==`string`&&z.test(e)&&z.test(t))||!r?.send||JSON.stringify(n??null).length>Ne?(Ct+=1,!1):r.send(e,t,n)===!0}),P(`__worldosSendCounts`,()=>{if(!bt())return null;let e=X()?.sendCounts?.();return{sent:e?.sent??0,dropped:(e?.dropped??0)+Ct}}),P(`__worldosRequest`,(e,t,n,r)=>{if(!bt()||typeof r!=`number`||r<=0||typeof e!=`string`||typeof t!=`string`||!z.test(e)||!z.test(t)||JSON.stringify(n??null).length>Ne||!X()&&xt>=je)return!1;let i=!X();return i&&(xt+=1),St(a=>{if(i&&--xt,!a)return $(r,[null]);a.request(e,t,n).then(e=>$(r,[e===null?null:{status:e.status,body:e.body}]),()=>$(r,[null]))}),!0});let Q=new Map,wt=1;P(`__worldosSubscribe`,(e,t,n,r)=>{if(!bt()||typeof n!=`number`||n<=0||typeof e!=`string`||typeof t!=`string`||!z.test(e)||!z.test(t)||r!=null&&!B(r))return null;let i=B(r)?Math.min(Fe,Math.max(1,r)):void 0;if(Q.size>=Me)return null;let a=wt++,o={cbId:n};return Q.set(a,o),o.waiting=St(n=>{o.waiting=void 0,!(!n||Q.get(a)!==o)&&(o.host=n,o.hostId=n.subscribe(e,t,(e,t)=>{Q.get(a)===o&&(o.told=JSON.stringify([e??null,t]))},i))}),a});let Tt=e=>{let t=Q.get(e);if(!t)return!1;if(Q.delete(e),t.waiting){let e=Z.indexOf(t.waiting);e>=0&&Z.splice(e,1),t.waiting=void 0}return t.host&&typeof t.hostId==`number`&&t.host.unsubscribe(t.hostId),!0};P(`__worldosUnsubscribe`,e=>{if(typeof e!=`number`)return!1;let t=Q.get(e)?.cbId;return Tt(e)?(t!==void 0&&j(t),!0):!1}),_e=()=>{for(let e of[...Q.keys()])Tt(e);Z.length=0};let Et=new Map,Dt=()=>Y?.dock?.();P(`__dockAdd`,(e,t,n)=>{let r=Dt();if(!r||typeof n!=`number`||n<=0)return null;let i=r.addTool(String(e??``),t==null?null:String(t),()=>{rt={id:`tool-${++it}`,at:s()},$(n,[],!1)});return i===null?null:(Et.set(i,n),i)}),P(`__dockRemove`,e=>{let t=String(e??``),n=Dt()?.removeTool(t)??!1,r=Et.get(t);return r!==void 0&&(Et.delete(t),j(r)),n}),P(`__dockClear`,()=>{Dt()?.clearTools();for(let e of Et.values())j(e);return Et.clear(),!0});let Ot=t.systemHost;P(`__supports`,e=>typeof e==`string`&&Ot?Ot.supports(e)===!0:!1),P(`__system`,()=>Ot?{...Ot.system()}:null);let kt=t.actionsHost;P(`__actionsInit`,e=>!kt||typeof e!=`number`||e<=0?!1:(kt.init(e),!0)),P(`__actionsOn`,e=>kt?.on(String(e))??!1),P(`__actionsOff`,e=>{kt?.off(String(e))}),P(`__actionsFire`,(e,t)=>kt?.fire(String(e),t??null)??!1),P(`__scheduleTimer`,(e,t,n)=>{if(typeof t!=`number`||t===0)return 0;let r=e===`interval`?`interval`:`timeout`,i=typeof n==`number`&&n>0?n:0,a=ee++;return g.set(a,{cbId:t,kind:r,remainingMs:i,intervalMs:r===`interval`?i:null}),a}),P(`__clearTimer`,e=>{if(typeof e!=`number`)return null;let t=g.get(e);return t&&(g.delete(e),j(t.cbId)),null}),P(`__onFrame`,e=>{if(typeof e!=`number`||e===0||_.size>=64)return 0;let t=v++;return _.set(t,{cbId:e,owedMs:0}),t}),P(`__stopOnFrame`,e=>{if(typeof e!=`number`)return!1;let t=_.get(e);return t!==void 0&&(_.delete(e),j(t.cbId),!0)});{p.setInterruptHandler(()=>!1);let e=m.evalCode(w,`world-api-prelude.js`);if(e.error){let t=m.dump(e.error);throw e.error.dispose(),m.dispose(),p.dispose(),Error(`[sandbox] world-api prelude failed: ${String(t)}`)}e.value.dispose()}let At=m.getProp(m.global,`__guardAsync`);T.push(At);let jt=(e,t)=>{if(h)return null;O(a);let n=m.evalCode(e,t);if(n.error){let e=Ye(m,n.error,t);return n.error.dispose(),e}return n.value.dispose(),null},Mt=e=>{if(h)return{ok:!1,error:{source:`(disposed)`,message:`sandbox disposed`}};O(a);let t=m.evalCode(e,`(evaluate)`);if(t.error){let e=Ye(m,t.error,`(evaluate)`);return t.error.dispose(),{ok:!1,error:e}}let n=m.dump(t.value);return t.value.dispose(),{ok:!0,value:n}},Nt=(e,t)=>{if(h)return null;O(o);let n=m.evalCode(e,t);if(n.error){let e=Ye(m,n.error,t);return n.error.dispose(),e}if(At.alive){let e=m.callFunction(At,m.undefined,n.value);e.error?e.error.dispose():e.value.dispose()}return n.value.dispose(),null},$=(e,n,r=!0)=>{if(!h){if(b.length>=4096){x||(x=!0,t.onLog?.(`[sandbox] deferred-callback queue at cap (${We}) — dropping excess.`));return}b.push({cbId:e,argsJson:JSON.stringify(n??[]),release:r})}};return{runScript:jt,evaluate:Mt,dispatch:Nt,expose:P,deferResume:$,tick:(e,n=!0)=>{if(h)return;let r=typeof e==`number`&&e>0?e:0;Xe+=r,Ze.refresh(),ye();let i=s();if(b.length>0){let e=b.splice(0,b.length);for(let t of e)M(ue(t.cbId,t.argsJson)),t.release&&j(t.cbId)}if(S.length>0){let e=S.splice(0,S.length);for(let t of e){if(h)return;M(Nt(t.code,t.label))}}if(he(),ge(),g.size>0)for(let[e,t]of[...g]){if(h)return;if(t.remainingMs-=r,t.remainingMs>0)continue;let n=ue(t.cbId,`[]`);M(n),t.kind===`timeout`||n?.interrupted?(g.delete(e),j(t.cbId)):(t.remainingMs+=t.intervalMs??0,(t.intervalMs??0)<=0&&(t.remainingMs=1e-4))}if(_.size>0)for(let e of _.values())e.owedMs+=r;if(_.size>0&&n){let e=[..._.keys()],n=y===void 0?0:Math.max(0,e.indexOf(y));y=void 0;let r=i+o,a=Math.max(4,o/4);for(let i=0;i<e.length;i++){if(h)return;let o=e[(n+i)%e.length],c=_.get(o);if(!c)continue;let l=r-s();if(i>0&&l<=0){y=o;break}let u=i===0?Math.max(a,l):l,d=s(),f=ue(c.cbId,`[${Math.min(qe,c.owedMs/1e3)}]`,u);if(f?.interrupted&&i>0){y=o;break}c.owedMs=0,M(f,f?.interrupted),f?.interrupted&&(_.delete(o),j(c.cbId),t.warn&&me<Ge.stopped&&(me+=1,t.warn(`[webverse] a world script's frame callback (Time.OnFrame) was stopped for running past its time and will not run again: it had ${Math.round(u)} ms and ran for ${Math.round(s()-d)} ms`)))}}if(!h&&p.hasPendingJob()){let e=Math.max(i+o,s()+4),t=He;for(;!h&&t>0&&p.hasPendingJob()&&s()<e;){O(Math.max(4,e-s()));let n=p.executePendingJobs(1);if(n.error){M(Ye(m,n.error,`(pending-jobs)`)),n.dispose();break}let r=typeof n.value==`number`&&n.value>0?n.value:0;if(n.dispose(),--t,r===0)break}}},dispose:()=>{if(!h){h=!0,_e(),ve(),g.clear(),_.clear(),b.length=0,st.clear(),tt?.then(e=>e?.dispose());try{p.setInterruptHandler(()=>!0);let e=s()+8,t=Ue;for(;t-->0&&p.alive&&p.hasPendingJob()&&s()<e;)p.executePendingJobs(1).dispose()}catch{}p.alive&&p.setInterruptHandler(()=>!1);for(let e of T)!le(e)&&e.alive&&e.dispose();T.length=0;try{m.alive&&m.dispose()}catch(e){t.onLog?.(`[sandbox] context dispose failed: ${String(e)}`)}try{p.alive&&p.dispose()}catch(e){t.onLog?.(`[sandbox] runtime dispose failed: ${String(e)}`)}}}}}function Ye(e,t,n){let r=e.dump(t),i=``,a;if(r&&typeof r==`object`){let e=r,t=typeof e.name==`string`?e.name:``;i=typeof e.message==`string`?e.message:String(r),t&&!i.startsWith(t)&&(i=`${t}: ${i}`),a=typeof e.stack==`string`?e.stack:void 0}else i=String(r);let o=/interrupt/i.test(i),s={source:n,message:i||`script error`};return a&&(s.stack=a),o&&(s.interrupted=!0,s.message=`execution interrupted (deadline exceeded)`),s}var Xe=e({createSandbox:()=>B}),Ze;function Qe(){return Ze||=b(S),Ze}async function B(e){return Je(await Qe(),e)}export{f as a,v as c,B as createSandbox,l as d,r as i,d as l,s as n,y as o,i as r,u as s,Xe as t,_ as u};
//# sourceMappingURL=sandboxChunk-D0IP9Bnh.js.map