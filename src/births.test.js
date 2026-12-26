import test from 'node:test';import assert from 'node:assert';
import {birthTick} from './births.js';
test('kelahiran dibatasi rumah',()=>{const s={pop:50};assert.equal(birthTick(s,60),1);assert.equal(birthTick(s,51),0);assert.equal(s.births,1)});
