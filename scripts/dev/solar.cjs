#!/usr/bin/env node
/**
 * solar.cjs — look up Solar icon names offline (uses @iconify-json/solar).
 *
 *   node scripts/dev/solar.cjs check  solar:bell-bing-line-duotone cart-3-line-duotone
 *   node scripts/dev/solar.cjs find   bell            # every name containing "bell"
 *   node scripts/dev/solar.cjs find   cart line-duotone   # all terms must match
 *
 * Use it before writing <SolarIcon icon="solar:…"/> so only valid names land
 * in the code (invalid names render nothing).
 */
const set = require('../../node_modules/@iconify-json/solar/icons.json');
const names = [...Object.keys(set.icons), ...Object.keys(set.aliases || {})].sort();
const [cmd, ...args] = process.argv.slice(2);
const strip = (n) => n.replace(/^solar:/, '');
if (cmd === 'check') {
  for (const a of args) console.log(`${names.includes(strip(a)) ? 'OK     ' : 'MISSING'} solar:${strip(a)}`);
} else if (cmd === 'find') {
  const hits = names.filter((n) => args.every((t) => n.includes(t)));
  console.log(hits.map((n) => `solar:${n}`).join('\n') || '(no match)');
  console.error(`${hits.length} match(es)`);
} else {
  console.log('usage: node scripts/dev/solar.cjs check <names…> | find <terms…>');
}
