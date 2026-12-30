import assert from 'node:assert/strict';
import { blackScholes, normCdf, normals, equityCurve, fortyDays } from './quant.ts';
import { splitPack } from './frames.ts';
const close = (a: number, b: number, tol: number) => assert.ok(Math.abs(a - b) < tol, `${a} vs ${b}`);
close(normCdf(0), 0.5, 1e-7); close(normCdf(1.96), 0.975, 1e-4); close(normCdf(-1), 0.158655, 1e-5);
const o = blackScholes(100, 100, 1, 0.05, 0.2);
close(o.call, 10.4506, 1e-3); close(o.put, 5.5735, 1e-3); close(o.callDelta, 0.6368, 1e-3); close(o.gamma, 0.01876, 1e-4);
close(o.call - o.put, 100 - 100 * Math.exp(-0.05), 1e-6); // put-call parity
const z = normals(5000, 7); const mean = z.reduce((a, b) => a + b) / z.length; const sd = Math.sqrt(z.reduce((a, b) => a + (b - mean) ** 2, 0) / z.length);
close(mean, 0, 0.05); close(sd, 1, 0.05);
assert.deepEqual(normals(3, 7), normals(3, 7));
const flat = equityCurve([0, 0, 0], 0, 0.01, 1); assert.equal(flat.maxDd, 0);
const dd = equityCurve([-10, 0], 0, 0.01, 1); close(dd.maxDd, 0.1, 1e-9);
const f = fortyDays(0.28); close(f.typical, 0.01764, 1e-4); close(f.worst, -0.03625, 1e-4); close(f.insure, 0.0394, 1e-3);
assert.equal(fortyDays(0).insure, 0);

// two tiny stand-in WebPs (12 and 10 bytes) at positions 13 and 0.5
const pack = new Uint8Array(6 + 12 + 10); const v = new DataView(pack.buffer);
v.setUint16(0, 2, true); v.setUint16(2, 52, true); v.setUint16(4, 2, true); v.setUint32(6 + 4, 4, true); v.setUint32(18 + 4, 2, true);
assert.deepEqual(splitPack(pack.buffer).map(([k, b]) => [k, b.size]), [[13, 12], [0.5, 10]]);
assert.throws(() => splitPack(pack.buffer.slice(0, 20)), RangeError);
console.log('ok');
