import {encode,decode} from './simulation.js';export const save=s=>localStorage.setItem('isla-fortuna-v2',encode(s));export const load=()=>decode(localStorage.getItem('isla-fortuna-v2'));
