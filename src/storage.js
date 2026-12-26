import {encode,decode} from './simulation.js';export const save=s=>localStorage.setItem('isla-fortuna-v1',encode(s));export const load=()=>decode(localStorage.getItem('isla-fortuna-v1'));
