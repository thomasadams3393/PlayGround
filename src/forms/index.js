import { buildMicrobe, buildSwarm } from './micro.js';
import { buildDragon, buildTheropod, buildWolf, buildGorilla } from './creatures.js';
import { buildObject } from './objects.js';
import { buildElemental, buildCloud, buildSlime, buildWisp, buildGriffin, buildKraken } from './special.js';
import { disposeTree } from './util.js';

export function buildForm(form) {
  const sub = form.subtype || '';
  const pal = form.palette || ['#7c5cff', '#40e0ff', '#ffcf5a'];
  let handle;
  switch (form.builder) {
    case 'microbe': handle = buildMicrobe(sub, pal); break;
    case 'swarm': handle = buildSwarm(sub, pal); break;
    case 'dragon': handle = buildDragon(pal); break;
    case 'rex': handle = buildTheropod('rex', pal); break;
    case 'raptor': handle = buildTheropod('raptor', pal); break;
    case 'wolf': handle = buildWolf(pal); break;
    case 'gorilla': handle = buildGorilla(pal); break;
    case 'griffin': handle = buildGriffin(pal); break;
    case 'kraken': handle = buildKraken(pal); break;
    case 'object': handle = buildObject(sub, pal); break;
    case 'elemental': handle = buildElemental(sub, pal); break;
    case 'cloud': handle = buildCloud(pal); break;
    case 'slime': handle = buildSlime(pal); break;
    case 'wisp': handle = buildWisp(pal); break;
    default: handle = null;
  }
  if (handle) {
    handle.def = form;
    handle.formId = form.id;
    const baseDispose = handle.dispose || (() => disposeTree(handle.group));
    handle.dispose = () => { baseDispose(); if (handle.group.parent) handle.group.parent.remove(handle.group); };
  }
  return handle;
}

export { disposeTree };
