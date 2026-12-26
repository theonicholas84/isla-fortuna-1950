import test from 'node:test';import assert from 'node:assert';
import {choose} from './events.js';
test('pilihan tamu istana',()=>{const s={cash:100,day:0};assert(!choose(s,1,'a'));assert(choose(s,0,'a'));assert.equal(s.cash,600);assert.equal(s.isle.mood.ulama,40)});
