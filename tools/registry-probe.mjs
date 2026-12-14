import assert from 'node:assert/strict';
const [name,slug]=process.argv.slice(2);
const registered=new Map();
globalThis.HTMLElement=class {};
globalThis.customElements={get:k=>registered.get(k),define:(k,v)=>registered.set(k,v)};
await import(name);
const all=['warp-tension','shuttle-pass','reed-beat','braid-routing','frame-lock','strand-bundle','edge-turn','lacquer-cure'];
assert.deepEqual([...registered.keys()].sort(),(slug?[slug.slice(1)]:all).map(k=>'bamboo-weave-'+k).sort());
