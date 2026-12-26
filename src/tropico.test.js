import test from 'node:test';import assert from 'node:assert';
import {isle,tick,toggle,aid,swiss,claim} from './tropico.js';
test('fitur tropico',()=>{const s={day:0,cash:2000,pop:30};isle(s);toggle(s,'makan');s.day=1;tick(s,55);assert.equal(s.cash,1994);assert(aid(s,'as'));assert(!aid(s,'us'));assert(swiss(s));assert(claim(s,'desa'));assert(!claim(s,'desa'));s.day=120;tick(s,90);assert.equal(isle(s).vote,240)});
