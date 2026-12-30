// Shared by the reader's modules: angles, the reading pitch, and scratch vectors (one frame's use).
import * as THREE from 'three';

export const DEG = Math.PI / 180;
// How far an open book leans back while you read, in degrees (0: seen from right above). It can be changed in Settings;
// the room's own daylight (roomlight.js) goes by the angle Folio comes with.
export const READ_ANGLE = { min: 0, max: 45, own: 22 };
export const READ_PITCH = -READ_ANGLE.own * DEG;

/** An angle kept from another time, or the one Folio comes with. */
export function readAngleOf(value)
{
  const deg = Number.parseFloat(value);
  if (!Number.isFinite(deg))
  {
    return READ_ANGLE.own;
  }
  return Math.min(READ_ANGLE.max, Math.max(READ_ANGLE.min, Math.round(deg)));
}

export const _v = new THREE.Vector3();
export const _q = new THREE.Quaternion();
export const _e = new THREE.Euler();
export const _m = new THREE.Matrix4();
export const _P = new THREE.Vector3();
export const _T = new THREE.Vector3();
export const _U = new THREE.Vector3();
export const _N = new THREE.Vector3();
export const _w = new THREE.Vector3();
