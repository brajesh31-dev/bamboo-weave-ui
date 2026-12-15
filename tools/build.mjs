import { copyFile, readFile, mkdir, rm, writeFile } from 'node:fs/promises';
const dirs=['warp-tension','shuttle-pass','reed-beat','braid-routing','frame-lock','strand-bundle','edge-turn','lacquer-cure'];
await rm('dist',{recursive:true,force:true});
await mkdir('dist');
for(const file of ['index.html','studio.css','bamboo-weave-ui.js','LICENSE','llm.txt','llms.txt','ACCESSIBILITY.md','README.md','RELEASE.md','SECURITY.md','CHANGELOG.md'])await copyFile(file,'dist/'+file);
const guides=['AUTHORS.md', 'CODE_OF_CONDUCT.md', 'COMPATIBILITY.md', 'CREDITS.md', 'CITATION.cff', 'CONTRIBUTING.md', 'CONTRIBUTORS.md', 'DISCLAIMER.md', 'GOVERNANCE.md', 'INSTALL.md', 'MAINTAINERS.md', 'PRIVACY.md', 'QUICKSTART.md', 'ROADMAP.md', 'SUPPORT.md', 'custom-elements.json', 'robots.txt', 'sitemap.xml', 'docs/README.md', 'docs/API.md', 'docs/MATERIALS.md', 'docs/DEPLOYMENT.md', 'docs/SECURITY-BOUNDARIES.md', 'docs/DESIGN_SYSTEM.md', 'docs/PERFORMANCE.md', 'docs/VERIFICATION.md', 'docs/PROJECT-CHECKLIST.md', 'docs/visuals/weave-mark.svg', 'docs/visuals/hero.svg', 'docs/visuals/contact-study.png', 'examples/README.md', 'examples/vanilla-js/index.html'];
for(const file of guides){
 const dir=file.includes('/')?file.slice(0,file.lastIndexOf('/')):'';
 if(dir) await mkdir('dist/'+dir,{recursive:true});
 await copyFile(file,'dist/'+file);
}
await writeFile('dist/.nojekyll','');
const sha=process.env.GITHUB_SHA??null;
if(sha!==null && !/^[0-9a-f]{40}$/.test(sha))throw new Error('Invalid GITHUB_SHA');
const {version}=JSON.parse(await readFile('package.json','utf8'));
await writeFile('dist/version.json',JSON.stringify({version,sha})+'\n');
for(const slug of dirs){
  await mkdir('dist/'+slug);
  for(const file of ['index.html','README.md',slug+'.js'])await copyFile(slug+'/'+file,'dist/'+slug+'/'+file);
}
