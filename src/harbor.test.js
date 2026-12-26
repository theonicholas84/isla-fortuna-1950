import {treasury} from './treasury.js';
import test from 'node:test';import assert from 'node:assert/strict';import {fresh} from './simulation.js';import {harborStatus,cardPosition} from './harbor.js';
test('harbor manifest reflects pending national cargo',()=>{const s=fresh();s.day=5;treasury(s);s.treasury.cargo={coffee:3};s.treasury.cargoValue=36;const h=harborStatus(s);assert.equal(h.remaining,2);assert.equal(h.value,36);assert.equal(h.rows.find(r=>r.name==='Kopi').cargo,3);assert.equal(h.rows.length,10)});
test('floating card stays within viewport',()=>{const p=cardPosition(390,100,280,200,400,700);assert.equal(p.left,110);assert.equal(p.top,118)});
