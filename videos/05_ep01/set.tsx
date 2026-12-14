// EP01 "In This Town" (2026-12-14): street (day) + the kitchen of the full house. Narrator Leo = `kid` (12, purple hoodie), Mr. Dan = `dad`, Mrs. Park = `mrsgreen`, Grandpa Ollie = `ollie`.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Suburb} from '../../engine/kits/suburb/suburb';
import {House, HOUSE} from '../../engine/kits/suburb/house';
import {Roblox, sitHeight, type RWho, type RExpr, type RobloxP} from '../../engine/chars/roblox';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
import {ROOM_P} from './solids';
import {MOUTH} from './mouth';

/** lip sync: mouth follows the voice loudness, only while this character's own words are spoken ([start, end] seconds) */
const talkAt = (t: number, ranges: [number, number][]) => {
  if (!ranges.some(([a, b]) => t >= a - 0.03 && t <= b + 0.03)) return 0;
  const v = MOUTH[Math.round(t * 30)] ?? 0; return v * (0.75 + 0.25 * Math.sin(t * 31));
};
const DAN_WORDS: [number, number][] = [[8.49, 10.5]];           // "I could sleep for a hundred years."
const PARK_WORDS: [number, number][] = [[13.37, 15.33]];        // "This soup is to die for."
const OLLIE_WORDS: [number, number][] = [[34.11, 38.29]];       // "Words are like keys, Leo. Say half a key, and it opens nothing."
const LEO_WORDS: [number, number][] = [[22.97, 24.23], [25.01, 26.23]];   // "Me? I'm Leo." / "I stutter."

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'ep01/voice.mp3', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const sm = (x: number) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };

const STREET = ['rule', 'noback', 'dan', 'asleep', 'rule2', 'leo', 'stutter', 'never', 'here'];
const BENCH_X = 3.6, BENCH_Z = 5.2, BENCH_TOP = 0.5;

/** a plain wooden park bench; the back is on the -z side (the sitter faces +z, toward the road) */
const Bench: React.FC<{x: number; z: number}> = ({x, z}) => (
  <group position={[x, 0, z]}>
    <mesh position={[0, BENCH_TOP - 0.04, 0]} castShadow receiveShadow><boxGeometry args={[1.7, 0.08, 0.5]} /><meshStandardMaterial color="#b9824f" roughness={0.8} /></mesh>
    <mesh position={[0, BENCH_TOP + 0.38, -0.25]} castShadow receiveShadow><boxGeometry args={[1.7, 0.4, 0.06]} /><meshStandardMaterial color="#a7733f" roughness={0.8} /></mesh>
    {[-0.75, 0.75].map((dx) => <mesh key={dx} position={[dx, (BENCH_TOP - 0.08) / 2, 0]} castShadow><boxGeometry args={[0.08, BENCH_TOP - 0.08, 0.46]} /><meshStandardMaterial color="#3d4350" roughness={0.6} /></mesh>)}
  </group>);

/** soup bowl */
const Bowl: React.FC<{p: [number, number, number]}> = ({p}) => (
  <group position={p}>
    <mesh position={[0, 0.04, 0]} castShadow><cylinderGeometry args={[0.13, 0.07, 0.08, 24]} /><meshStandardMaterial color="#f4efe6" roughness={0.5} /></mesh>
    <mesh position={[0, 0.075, 0]}><cylinderGeometry args={[0.115, 0.115, 0.01, 24]} /><meshStandardMaterial color="#e8892c" roughness={0.4} /></mesh>
  </group>);

/** plate with a sandwich: two bread slices, a lettuce + cheese filling */
const Sandwich: React.FC<{p: [number, number, number]; ry?: number}> = ({p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh position={[0, 0.01, 0]} receiveShadow><cylinderGeometry args={[0.15, 0.15, 0.02, 24]} /><meshStandardMaterial color="#ffffff" roughness={0.4} /></mesh>
    <mesh position={[0, 0.045, 0]} castShadow><boxGeometry args={[0.2, 0.035, 0.2]} /><meshStandardMaterial color="#e2b66d" roughness={0.8} /></mesh>
    <mesh position={[0, 0.075, 0]}><boxGeometry args={[0.21, 0.02, 0.21]} /><meshStandardMaterial color="#79b84a" roughness={0.7} /></mesh>
    <mesh position={[0, 0.095, 0]}><boxGeometry args={[0.2, 0.02, 0.2]} /><meshStandardMaterial color="#f2c230" roughness={0.6} /></mesh>
    <mesh position={[0, 0.125, 0]} castShadow><boxGeometry args={[0.2, 0.035, 0.2]} /><meshStandardMaterial color="#e2b66d" roughness={0.8} /></mesh>
  </group>);

/** round wall clock stopped at 2:59 (hour hand just before 3, minute hand on 59); `shake` = a tiny tick-less tremble */
const WallClock: React.FC<{p: [number, number, number]; t: number}> = ({p, t}) => {
  const hourA = -((2 + 59 / 60) / 12) * Math.PI * 2, minA = -(59 / 60) * Math.PI * 2, tre = Math.sin(t * 40) * 0.004;
  return (
    <group position={p} rotation={[0, -Math.PI / 2, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.3, 0.3, 0.05, 40]} /><meshStandardMaterial color="#5a3b24" roughness={0.6} /></mesh>
      <mesh position={[0, 0, 0.028]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.26, 0.26, 0.01, 40]} /><meshStandardMaterial color="#fbf6ea" roughness={0.5} /></mesh>
      {Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2; return <mesh key={i} position={[Math.sin(a) * 0.225, Math.cos(a) * 0.225, 0.036]} rotation={[0, 0, -a]}><boxGeometry args={[0.02, i % 3 === 0 ? 0.06 : 0.035, 0.006]} /><meshStandardMaterial color="#222" /></mesh>; })}
      <group position={[0, 0, 0.042]} rotation={[0, 0, hourA]}><mesh position={[0, 0.06, 0]}><boxGeometry args={[0.026, 0.13, 0.008]} /><meshStandardMaterial color="#222" /></mesh></group>
      <group position={[0, 0, 0.05]} rotation={[0, 0, minA + tre]}><mesh position={[0, 0.095, 0]}><boxGeometry args={[0.018, 0.19, 0.008]} /><meshStandardMaterial color="#222" /></mesh></group>
      <mesh position={[0, 0, 0.056]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.018, 0.018, 0.012, 16]} /><meshStandardMaterial color="#c33" /></mesh>
    </group>);
};

export const SetBefore: React.FC<P> = ({f}) => {
  const sh = shotAt(f), t = f / 30, n = sh.name;
  const [rx, , rz] = ROOM_P;

  if (STREET.includes(n)) {
    const people: RobloxP[] = [];
    const stand = (who: RWho, x: number, expr: RExpr, extra: Partial<RobloxP> = {}) => people.push({who, p: [x, 0, 6.4], ry: 0, expr, t, blink: true, ...extra});
    if (n === 'rule') {                                         // kids stand silent; Mom walks by; Mr. Dan asleep on the bench far right
      stand('maya', -2.4, 'worried', {look: 0.1}); stand('sam', 0.3, 'worried'); stand('nina', 2.4, 'worried', {look: -0.1}); stand('leo', -0.9, 'worried');
      const d = 0.8 * (t - 0), x = -6.5 + d; people.push({who: 'mom', p: [x, 0, 7.6], ry: Math.PI / 2, walk: d / 0.5, stepLen: 0.5, expr: 'neutral', t});
    }
    if (n === 'noback') { stand('sam', 0.3, t < 5.6 ? 'wow' : 'scared', {nod: 0.04}); stand('maya', -0.5, 'scared', {look: 0.3}); }
    if (n === 'dan' || n === 'asleep') {
      const awake = n === 'dan' && t < 10.6, sleepK = n === 'dan' ? sm((t - 10.5) / 0.5) : 1;
      people.push({who: 'dad', p: [BENCH_X, BENCH_TOP + 0.07 - sitHeight('dad'), BENCH_Z + 0.02], ry: 0, sit: 1, sitFix: true, t, blink: awake,
        expr: awake ? 'smile' : 'sleep', talk: n === 'dan' ? talkAt(t, DAN_WORDS) : 0, nod: 0.05 + 0.35 * sleepK, tilt: 0.14 * sleepK, idle: 1});
    }
    if (n === 'rule2') {
      const k = sm((t - 21.6) / 0.3);                            // "keep your mouth shut": worry turns to fear
      stand('maya', -2.6, k > 0.5 ? 'scared' : 'worried'); stand('sam', -1.0, k > 0.5 ? 'scared' : 'worried'); stand('nina', 0.6, k > 0.5 ? 'scared' : 'worried'); stand('leo', 1.9, k > 0.5 ? 'scared' : 'worried'); stand('kid', 3.2, k > 0.5 ? 'scared' : 'worried');
    }
    if (n === 'leo' || n === 'stutter' || n === 'never' || n === 'here') {
      const w = n === 'leo' ? sm((t - 23.6) / 0.3) * (1 - sm((t - 24.6) / 0.3)) : 0;   // waves on "I'm Leo"
      const expr: RExpr = n === 'leo' ? (t < 23.6 ? 'wow' : 'smile') : n === 'stutter' ? 'sad' : n === 'never' ? 'worried' : 'smile';
      const look = n === 'never' ? 0.5 * Math.sin((t - 26.5) * 1.4) : 0;
      stand('kid', -1.0, expr, {talk: talkAt(t, LEO_WORDS), wave: w * 0.9, waveT: t, look, nod: n === 'stutter' ? 0.12 : 0.03});
    }
    return (<>
      <Suburb lampsOff shops />
      {(n === 'dan' || n === 'asleep' || n === 'rule') && <Bench x={BENCH_X} z={BENCH_Z} />}
      {n === 'rule' && <Roblox c={{who: 'dad', p: [BENCH_X, BENCH_TOP + 0.07 - sitHeight('dad'), BENCH_Z + 0.02], ry: 0, sit: 1, sitFix: true, t, expr: 'sleep', nod: 0.4, tilt: 0.14}} />}
      {people.map((c, i) => <Roblox key={'pp' + i + c.who} c={c} />)}
    </>);
  }

  // ---- the kitchen: dining table with 4 chairs; seats [x, z, ry]
  const seatP = (key: string, who: RWho, expr: RExpr, extra: Partial<RobloxP> = {}) => {
    const [sx, sz, sry] = HOUSE.seats[key], lift = who === 'kid' || who === 'sam' || who === 'nina' || who === 'maya' ? 0.26 : 0.18, back = 0.18, fx = Math.sin(sry), fz = Math.cos(sry);
    const px = rx + sx - fx * back, pz = rz + sz - fz * back;
    return (<React.Fragment key={key + who}>
      <mesh position={[px, HOUSE.seat + 0.04 + lift / 2, pz]} rotation={[0, sry, 0]} castShadow receiveShadow><boxGeometry args={[0.42, lift, 0.4]} /><meshStandardMaterial color="#d94f6a" roughness={0.8} /></mesh>
      <Roblox c={{who, p: [px - fx * 0.05, HOUSE.seat + 0.04 + lift + 0.07 - sitHeight(who), pz - fz * 0.05], ry: sry, sit: 1, sitFix: true, t, blink: true, expr, ...extra}} />
    </React.Fragment>);
  };
  const T = HOUSE.table, tx = rx + T.x, tz = rz + T.z, top = T.top;
  return (<>
    <House h={{p: ROOM_P, night: false}} />
    {n === 'soup' && <>{seatP('north', 'mrsgreen', t < 13.37 ? 'smile' : 'laugh', {talk: talkAt(t, PARK_WORDS), nod: 0.05 + 0.05 * talkAt(t, PARK_WORDS)})}<Bowl p={[tx, top, tz - 0.38]} /></>}
    {n === 'sandwich' && <>
      {seatP('south', 'sam', 'sad')}{seatP('west', 'nina', 'sad')}{seatP('east', 'maya', 'sad')}
      <Sandwich p={[tx, top + 0.01, tz + 0.3]} ry={0.2} /><Sandwich p={[tx - 0.55, top + 0.01, tz]} ry={1.4} /><Sandwich p={[tx + 0.55, top + 0.01, tz]} ry={-1.4} /><Sandwich p={[tx, top + 0.01, tz - 0.3]} ry={3.0} />
    </>}
    {n === 'ollie' && <>{seatP('north', 'ollie', 'smile', {talk: talkAt(t, OLLIE_WORDS), nod: 0.04 + 0.06 * talkAt(t, OLLIE_WORDS)})}{seatP('east', 'kid', 'worried', {look: 0.4, nod: 0.03})}</>}
    {n === 'old' && seatP('east', 'kid', t < 39.6 ? 'neutral' : 'smile', {nod: 0.06, tilt: 0.1})}
    {n === 'clock' && <>{seatP('east', 'kid', 'worried', {look: 0.0})}<WallClock p={[rx + 5.92, 1.85, tz]} t={t} /></>}
    {n === 'whisper' && <>{seatP('east', 'kid', t < 45.6 ? 'worried' : 'scared', {look: -0.5 * sm((t - 45.4) / 0.5), nod: 0.04})}<WallClock p={[rx + 5.92, 1.85, tz]} t={t} /></>}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
