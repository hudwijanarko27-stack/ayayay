// EP01 "In This Town": one take per phrase group (hard cuts). Street: road side camera (az 0 = camera on +z). Kitchen: room centre (0,0,9), dining table (1.0,*,8.6).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'rule', why: 'HOOK: the whole street at once, every kid silent; slow push on the rule', keys: [K(R.rule, ['pos:0,1.1,6.4,2.6'], 'WS', 62, 7, 40, {push: 1.08})]},
  {name: 'noback', why: 'you cannot take it back: Sam realises (close-up)', keys: [K(R.noback, ['pos:0.3,0.95,6.3,0.5'], 'CU', 4, 3, 40, {push: 1.1})]},
  {name: 'dan', why: 'Mr. Dan on his bench says his wish', keys: [K(R.dan, ['pos:3.6,0.95,5.2,0.7'], 'MS', 8, 4, 42, {push: 1.06})]},
  {name: 'asleep', why: 'he is still asleep (closer, held)', keys: [K(R.asleep, ['pos:3.6,1.0,5.2,0.5'], 'CU', 12, 3, 40, {push: 1.05})]},
  {name: 'soup', why: 'Mrs. Park and her soup', keys: [K(R.soup, ['pos:1.0,1.08,7.64,0.6'], 'MS', 28, 7, 50, {push: 1.04})]},
  {name: 'sandwich', why: 'now everybody eats sandwiches (the table, sad faces)', keys: [K(R.sandwich, ['pos:1.0,0.95,8.6,1.3'], 'MS', 30, 22, 45, {push: 1.05})]},
  {name: 'rule2', why: 'every kid keeps their mouth shut at 3 PM', keys: [K(R.rule2, ['pos:0,1.0,6.4,2.4'], 'FS', -8, 5, 40, {push: 1.06})]},
  {name: 'leo', why: 'Me? I am Leo (the narrator waves)', keys: [K(R.leo, ['pos:-1.0,0.95,6.4,0.65'], 'MS', 6, 4, 42, {push: 1.05})]},
  {name: 'stutter', why: 'I stutter (close-up, key word)', keys: [K(R.stutter, ['pos:-1.0,1.0,6.4,0.35'], 'CU', 4, 2, 40, {push: 1.12})]},
  {name: 'never', why: 'never finished a sentence: he looks around, worried', keys: [K(R.never, ['pos:-1.0,0.95,6.4,0.7'], 'MS', 14, 4, 42, {push: 1.07})]},
  {name: 'here', why: 'still here: relieved smile', keys: [K(R.here, ['pos:-1.0,0.98,6.4,0.5'], 'MS', 2, 3, 42, {push: 1.06})]},
  {name: 'ollie', why: 'Grandpa Ollie gives the key line', keys: [K(R.ollie, ['pos:1.0,1.08,7.64,0.6'], 'MS', 28, 7, 50, {push: 1.05})]},
  {name: 'old', why: 'Leo thinks Grandpa is just being old', keys: [K(R.old, ['pos:2.2,1.0,8.6,0.6'], 'MS', -90, 11, 50, {push: 1.04})]},
  {name: 'clock', why: 'the kitchen clock stops at 2:59 (insert)', keys: [K(R.clock, ['pos:5.9,1.85,8.6,0.45'], 'CU', -90, 0, 40, {push: 1.1})]},
  {name: 'whisper', why: 'someone whispered my name: Leo freezes (close-up)', keys: [K(R.whisper, ['pos:2.2,1.12,8.6,0.32'], 'CU', -90, 6, 45, {push: 1.12})]},
];
export const KICKS: Kick[] = []; export const WHIPS: Whip[] = []; export const FLASHES: Flash[] = [];
