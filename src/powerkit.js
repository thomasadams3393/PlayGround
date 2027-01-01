import { POWER_BY_ID, CUSTOM_KINDS, CUSTOM_STYLES, CUSTOM_FOCUS, CUSTOM_MODS } from './data/index.js';

export const CUSTOM_KIND_BY_ID = Object.fromEntries(CUSTOM_KINDS.map(k => [k.id, k]));
export const CUSTOM_STYLE_BY_ID = Object.fromEntries(CUSTOM_STYLES.map(([id, name, icon]) => [id, { id, name, icon }]));
export const CUSTOM_FOCUS_BY_ID = Object.fromEntries(CUSTOM_FOCUS.map(f => [f.id, f]));
export const CUSTOM_MOD_BY_ID = Object.fromEntries(CUSTOM_MODS.map(m => [m.id, m]));

export function makeCustomPower(c) {
  const base = CUSTOM_KIND_BY_ID[c.kind] || CUSTOM_KINDS[0];
  const style = CUSTOM_STYLE_BY_ID[c.fx] || CUSTOM_STYLE_BY_ID.energy;
  const focus = CUSTOM_FOCUS_BY_ID[c.focus] || CUSTOM_FOCUS[0];
  const params = { ...base.bases };
  const mods = c.mods || [];
  const name = (c.name || '').trim() || `${style.name} ${base.name}`;
  return {
    id: c.id || `custom_${(c.kind || 'x')}_${(c.fx || 'x')}_${Math.random().toString(36).slice(2, 6)}`,
    name, icon: c.icon || base.icon, fx: c.fx || 'energy', kind: c.kind, cat: 'Custom', custom: true,
    desc: c.desc || `${focus.name} ${style.name} ${base.name}${mods.length ? ' · ' + mods.map(m => CUSTOM_MOD_BY_ID[m]?.name || m).join(', ') : ''}`,
    cd: base.bases.cd || 3, params, mods: [...mods], focus: focus.id, stats: [4, 2, 2, 2, 2], baseKind: base, styleName: style.name,
  };
}

export function resolveSlot(entry, passive = {}) {
  let def;
  if (entry.custom) def = makeCustomPower(entry.custom);
  else def = POWER_BY_ID[entry.powerId];
  if (!def) return null;
  const base = def.custom ? CUSTOM_KIND_BY_ID[def.kind] : null;
  const stacks = Math.max(1, entry.stacks || 1), potency = Math.max(1, entry.potency || 5);
  const params = { ...(def.params || {}) };
  const mods = new Set(def.mods || []);
  let powerMult = 1 + (stacks - 1) * 0.3 + (potency - 5) * 0.06;
  let areaMult = 1 + (stacks - 1) * 0.11 + (potency - 5) * 0.032;
  let durMult = 1 + (stacks - 1) * 0.08 + (potency - 5) * 0.025;
  let cd = def.cd || 3;
  cd /= (1 + (stacks - 1) * 0.07 + (potency - 5) * 0.02);
  if (def.custom) {
    const focus = CUSTOM_FOCUS_BY_ID[def.focus];
    if (focus) {
      if (focus.id === 'offense') powerMult *= 1.25;
      if (focus.id === 'defense') { if (params.shield) params.shield *= 1.35; if (params.healPct) params.healPct *= 1.3; }
      if (focus.id === 'mobility') cd *= 0.75;
      if (focus.id === 'utility') { areaMult *= 1.2; cd *= 0.86; }
      if (focus.id === 'control') { areaMult *= 1.18; durMult *= 1.3; }
    }
    if (mods.has('giant')) { powerMult *= 1.35; areaMult *= 1.4; }
  }
  // modifiers
  if (mods.has('explosive')) params.explodeRadius = Math.max(params.explodeRadius || 0, (params.radius || 1.8) * 2.1);
  if (mods.has('homing')) params.homing = Math.max(params.homing || 0, 0.88);
  if (mods.has('piercing')) params.pierce = (params.pierce || 0) + 4;
  if (mods.has('chain')) params.chain = (params.chain || 0) + 3;
  if (mods.has('burn')) params.burn = (params.burn || 0) + 4;
  if (mods.has('freeze')) params.slow = (params.slow || 0) + 2.6;
  if (mods.has('lifesteal')) params.lifesteal = (params.lifesteal || 0) + 0.24;
  if (mods.has('crushing')) { params.knockback = (params.knockback || 0) + 10; params.launch = (params.launch || 0) + 6; }
  if (mods.has('multi')) {
    if (params.count) params.count = Math.ceil(params.count * 1.75);
    if (params.strikes) params.strikes = Math.ceil(params.strikes * 1.7);
  }
  if (mods.has('stunning')) params.stun = (params.stun || 0) + 1.8;
  if (mods.has('aegis')) params.aegis = (params.aegis || 0) + 35;
  // scaling
  if (params.dmg) params.dmg *= powerMult * (1 + (passive.power || 0));
  if (params.alongDamage) params.alongDamage *= powerMult * (1 + (passive.power || 0));
  if (params.alongDmg) params.alongDmg *= powerMult * (1 + (passive.power || 0));
  if (params.landSlam) params.landSlam *= powerMult;
  if (params.radius) params.radius *= areaMult;
  if (params.explodeRadius) params.explodeRadius *= areaMult;
  if (params.width) params.width *= (0.7 + 0.3 * areaMult);
  if (params.shield) params.shield *= (1 + (passive.shield || 0));
  if (params.healPct) params.healPct = Math.min(1.2, params.healPct * (1 + (passive.heal || 0)));
  if (params.duration) params.duration *= durMult;
  if (params.pull) params.pull *= (1 + (powerMult - 1) * 0.4);
  if (params.launch) params.launch *= (1 + (powerMult - 1) * 0.3);
  if (params.knockback) params.knockback *= (1 + (powerMult - 1) * 0.3);
  if (params.healPct) params.healPct = Math.min(1.2, params.healPct);
  const cost = Math.round(Math.min(60, 8 + cd * 3.4 + (def.custom ? 2 : 0)));
  return { def, params, cd, cost, powerMult, areaMult, durMult, stacks, potency, fx: def.fx || 'energy', mods, kind: def.kind };
}

export function computePassives(loadout) {
  const p = { power: 0, armor: 0, hp: 0, regen: 0, speed: 0, jump: 0, flight: false, shield: 0, heal: 0 };
  for (const e of loadout || []) {
    const def = e.custom ? makeCustomPower(e.custom) : POWER_BY_ID[e.powerId];
    if (!def || !def.passive) continue;
    const k = Math.max(1, e.stacks || 1);
    const ps = def.passive;
    if (ps.power) p.power += ps.power * (1 + (k - 1) * 0.25);
    if (ps.armor) p.armor += ps.armor * (1 + (k - 1) * 0.2);
    if (ps.hp) p.hp += ps.hp * (1 + (k - 1) * 0.25);
    if (ps.regen) p.regen += ps.regen * (1 + (k - 1) * 0.25);
    if (ps.speed) p.speed += ps.speed * (1 + (k - 1) * 0.2);
    if (ps.jump) p.jump += ps.jump;
    if (ps.flight) p.flight = true;
  }
  return p;
}
