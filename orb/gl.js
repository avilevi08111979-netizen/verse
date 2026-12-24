/* עולם המראות · hall12 · gl.js · v2
   WebGL2 helpers: programs, textures, matrices. No dependencies. */
'use strict';
const GLX = (() => {
  function prog(gl, vs, fs, name) {
    const mk = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, '#version 300 es\nprecision highp float;\n' + src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost())
        throw new Error('shader ' + name + ': ' + gl.getShaderInfoLog(s));
      return s;
    };
    const p = gl.createProgram();
    gl.attachShader(p, mk(gl.VERTEX_SHADER, vs));
    gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fs));
    gl.bindAttribLocation(p, 0, 'aP');
    gl.bindAttribLocation(p, 1, 'aT');
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost())
      throw new Error('link ' + name + ': ' + gl.getProgramInfoLog(p));
    const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0;
    for (let i = 0; i < n; i++) {
      const nm = gl.getActiveUniform(p, i).name;
      u[nm.replace('[0]', '')] = gl.getUniformLocation(p, nm);
    }
    return { p, u };
  }

  /* a heavy program is prepared on the side, so the page never freezes while it waits */
  function later(gl, vs, fs, name) {
    const x = gl.getExtension('KHR_parallel_shader_compile'), H = '#version 300 es\nprecision highp float;\n', mk = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, H + s); gl.compileShader(o); return o; };
    const p = gl.createProgram(), v = mk(gl.VERTEX_SHADER, vs), f = mk(gl.FRAGMENT_SHADER, fs), o = { p, u: null, bad: false };
    gl.attachShader(p, v); gl.attachShader(p, f); gl.bindAttribLocation(p, 0, 'aP'); gl.bindAttribLocation(p, 1, 'aT'); gl.linkProgram(p);
    o.ready = () => {
      if (o.u) return true; if (o.bad || gl.isContextLost() || (x && !gl.getProgramParameter(p, x.COMPLETION_STATUS_KHR))) return false;
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { o.bad = true; throw new Error('shader ' + name + ': ' + (gl.getShaderInfoLog(f) || gl.getShaderInfoLog(v) || gl.getProgramInfoLog(p))); }
      const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0; for (let i = 0; i < n; i++) { const nm = gl.getActiveUniform(p, i).name; u[nm.replace('[0]', '')] = gl.getUniformLocation(p, nm); } o.u = u; return true;
    };
    return o;
  }

  /* interleaved position(3) + texture(2) */
  function mesh(gl, data, idx) {
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vb);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 20, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 20, 12);
    let n = data.length / 5, ib = null;
    if (idx) {
      ib = gl.createBuffer();
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
      n = idx.length;
    }
    gl.bindVertexArray(null);
    return {
      draw(mode) {
        gl.bindVertexArray(vao);
        if (ib) gl.drawElements(mode === undefined ? gl.TRIANGLES : mode, n, gl.UNSIGNED_SHORT, 0);
        else gl.drawArrays(mode === undefined ? gl.TRIANGLES : mode, 0, n);
      }
    };
  }

  function tex(gl, o) {
    o = o || {};
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE,
      new Uint8Array(o.px || [228, 222, 210, 255]));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    const w = o.repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, o.repeatY ? gl.REPEAT : gl.CLAMP_TO_EDGE);
    return t;
  }

  let aniso;
  function upload(gl, t, src, o) {
    o = o || {};
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !!o.alpha && !o.straight);
    gl.texImage2D(gl.TEXTURE_2D, 0, o.alpha ? gl.RGBA : gl.RGB8, o.alpha ? gl.RGBA : gl.RGB, gl.UNSIGNED_BYTE, src);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    if (o.mip) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); }
    if (!o.live) {
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      if (aniso === undefined) aniso = gl.getExtension('EXT_texture_filter_anisotropic') || null;
      if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    }
  }

  /* column-major 4x4 */
  const M = {
    persp(fy, a, n, f) {
      const t = 1 / Math.tan(fy / 2);
      return new Float32Array([t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]);
    },
    mul(a, b) {
      const o = new Float32Array(16);
      for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++)
        o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
      return o;
    },
    /* yaw 0 looks at -z and grows to the right; pitch grows upwards; roll in radians */
    view(p, yaw, pitch, roll) {
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const f = [sy * cp, sp, -cy * cp];
      let r = [cy, 0, sy];
      let u = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]];
      if (roll) {
        const cr = Math.cos(roll), sr = Math.sin(roll);
        const r2 = [0, 1, 2].map(i => r[i] * cr + u[i] * sr), u2 = [0, 1, 2].map(i => u[i] * cr - r[i] * sr);
        r = r2; u = u2;
      }
      const d = (v) => -(v[0] * p[0] + v[1] * p[1] + v[2] * p[2]);
      return new Float32Array([r[0], u[0], -f[0], 0, r[1], u[1], -f[1], 0, r[2], u[2], -f[2], 0, d(r), d(u), -d(f), 1]);
    },
    project(m, x, y, z) {
      const w = m[3] * x + m[7] * y + m[11] * z + m[15];
      return [(m[0] * x + m[4] * y + m[8] * z + m[12]) / w, (m[1] * x + m[5] * y + m[9] * z + m[13]) / w, w];
    }
  };
  return { prog, later, mesh, tex, upload, M };
})();
