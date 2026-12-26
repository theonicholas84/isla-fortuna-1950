import test from 'node:test';import assert from 'node:assert/strict';import {fresh} from './simulation.js';import {treasury,settle,collect} from './treasury.js';import {worldFactor} from './world-prices.js';
test('monthly manual collection and no duplicate',()=>{const s=fresh();treasury(s).auto=false;const cash=s.cash;for(let d=1;d<=31;d++){s.day=d;settle(s,10,0,{})}assert.equal(s.cash,cash);assert.equal(treasury(s).due,310);assert.equal(collect(s),310);assert.equal(collect(s),0)});
test('weekly export only on departure',()=>{const s=fresh();const cash=s.cash;for(let d=1;d<=7;d++){s.day=d;settle(s,0,20,{coffee:2});assert.equal(s.cash,cash+(d===7?140:0))}});
test('historical index',()=>{assert.equal(worldFactor('sugar',1975),9);assert.equal(worldFactor('coffee',1950),1)});
