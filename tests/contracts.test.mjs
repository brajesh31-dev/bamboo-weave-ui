import assert from 'node:assert/strict';
import {existsSync,readFileSync,readdirSync} from 'node:fs';
import {test} from 'node:test';
const read=p=>readFileSync(p,'utf8');
const slugs=['warp-tension','shuttle-pass','reed-beat','braid-routing','frame-lock','strand-bundle','edge-turn','lacquer-cure'];
const pkg=JSON.parse(read('package.json'));
test('repository has only top-level component sources',()=>{
  assert(!existsSync('src'));assert.equal(read('llms.txt'),read('llm.txt'));
  for(const slug of slugs){
    const data=JSON.parse(read(slug+'/package.json'));
    assert.equal(data.name,pkg.name+'-'+slug);
    assert.equal(data.version,pkg.version);
    assert.equal(data.repository.directory,slug);
    assert.equal(data.exports['.'],'./'+slug+'.js');
    assert(!data.dependencies);
    assert.match(read(slug+'/index.html'),new RegExp('<bamboo-weave-'+slug+'>'));
    assert.equal(read(slug+'/LICENSE'),read('LICENSE'));
    assert.equal(readdirSync(slug).filter(p=>p.endsWith('.js')).length,1);
  }
});
test('gallery imports and links every standalone control',()=>{
  for(const slug of slugs){
    assert(read('index.html').includes('./'+slug+'/'));
    assert(read('bamboo-weave-ui.js').includes('./'+slug+'/'+slug+'.js'));
    assert.equal(pkg.exports['./'+slug],'./'+slug+'/'+slug+'.js');
  }
});

test('public custom-element metadata follows all standalone definitions',()=>{
  const manifest=JSON.parse(read('custom-elements.json'));
  assert.equal(manifest.modules.length,slugs.length);
  for(const [i,slug] of slugs.entries()){
    const m=manifest.modules[i], target=slug+'/'+slug+'.js', tag='bamboo-weave-'+slug;
    assert.equal(m.path,target);
    assert.equal(m.declarations[0].tagName,tag);
    assert.equal(m.exports[0].declaration.module,target);
    assert(read(target).includes(tag));
    assert(read(target).includes('bamboo-weave-change'));
  }
});
