import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import MarkdownIt from 'markdown-it';
import {items} from './build-catalog.mjs';

const root = fileURLToPath(new URL('../',import.meta.url));
const output = path.resolve(root,'_site');
if(path.dirname(output)!==path.resolve(root))throw new Error('Build output must stay inside the repository.');
await fs.rm(output,{recursive:true,force:true});
await fs.mkdir(output,{recursive:true});
// An explicit allowlist keeps source snapshots and maintenance scripts out of Pages.
for(const file of ['index.html','search.html','item.html','viewer.html','markdown.html','about.html','404.html','.nojekyll']){
  await fs.copyFile(path.join(root,file),path.join(output,file));
}
const config=JSON.parse(await fs.readFile(path.join(root,'config/catalog.json'),'utf8'));
const initials={
  'chinese-literature':'CL','calculus-bc':'BC','chemistry':'CH','pre-calculus':'PC',
  'world-history':'WH','us-history':'US','english-literature':'EL','psychology':'PS',
  'macroeconomics':'MA','macro':'MA','biology':'BI','physics-1':'P1','physics-c-m':'CM',
  'physics-em':'EM','english-language':'LA','statistics':'ST','microeconomics':'MI',
  'computer-science-a':'CSA','computer-science-principles':'CSP','anatomy':'AN',
};
const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
const cards=config.courses.map(course=>{
  const code=course.id.replace(/^(g\d+|ap)-/,'');
  const letters=initials[code]||course.title.replace(/^(G\d+|AP)\s+/,'').split(/\s+/).map(word=>word[0]).join('').slice(0,3).toUpperCase();
  return `<li data-course-subject="${escape(course.subjectCode)}"><a class="course-card" href="./item.html?id=${encodeURIComponent(course.id)}"><span class="course-avatar" data-subject="${escape(course.subjectCode)}" aria-hidden="true">${escape(letters)}</span><span class="course-title">${escape(course.title)}</span><span class="course-subject">${escape(course.subject)}</span></a></li>`;
}).join('\n');
const subjectCodes=[...new Set(config.courses.map(course=>course.subjectCode))];
const subjectNav='<button type="button" data-course-subject="" aria-pressed="true">All</button>'+subjectCodes.map(code=>`<button type="button" data-course-subject="${escape(code)}" aria-pressed="false">${escape(config.subjects[code])}</button>`).join('');
const homePath=path.join(output,'index.html'),home=await fs.readFile(homePath,'utf8');
if(!home.includes('<!-- ARC_COURSES -->')||!home.includes('<!-- ARC_COURSE_SUBJECTS -->'))throw new Error('Home course grid placeholder missing.');
await fs.writeFile(homePath,home.replace('<!-- ARC_COURSES -->',cards).replace('<!-- ARC_COURSE_SUBJECTS -->',subjectNav));
await fs.mkdir(path.join(output,'assets'),{recursive:true});
for(const file of ['app.js','data.js','archive.css','site.css','typography.css','viewer.js','markdown-reader.js','annotations.js','arc-logo.png']){
  await fs.copyFile(path.join(root,'assets',file),path.join(output,'assets',file));
}
for(const dir of ['design','pdfjs'])await fs.cp(path.join(root,'assets',dir),path.join(output,'assets',dir),{recursive:true});
await fs.copyFile(path.join(root,'node_modules/markdown-it/dist/browser/markdown-it.umd.min.js'),path.join(output,'assets/markdown-it.min.js'));
await fs.copyFile(path.join(root,'node_modules/markdown-it/LICENSE'),path.join(output,'assets/markdown-it.LICENSE.txt'));
const mathOutput=path.join(output,'assets/katex');await fs.mkdir(mathOutput,{recursive:true});
for(const file of ['katex.min.js','katex.min.css'])await fs.copyFile(path.join(root,'node_modules/katex/dist',file),path.join(mathOutput,file));
await fs.cp(path.join(root,'node_modules/katex/dist/fonts'),path.join(mathOutput,'fonts'),{recursive:true});
await fs.copyFile(path.join(root,'node_modules/katex/dist/contrib/mhchem.min.js'),path.join(mathOutput,'mhchem.min.js'));
await fs.copyFile(path.join(root,'node_modules/katex/LICENSE'),path.join(mathOutput,'LICENSE.txt'));
await fs.copyFile(path.join(root,'node_modules/markdown-it-texmath/texmath.js'),path.join(output,'assets/texmath.js'));
await fs.copyFile(path.join(root,'node_modules/markdown-it-texmath/license.txt'),path.join(output,'assets/texmath.LICENSE.txt'));
const uploadRoot=path.resolve(root,'../uploads');
await fs.cp(uploadRoot,path.join(output,'uploads'),{recursive:true});
// Keep diagram updates fresh even when a reader has the previous SVG cached.
const publishedUploads=path.join(output,'uploads'),diagramVersions=new Map(),markdown=new MarkdownIt({html:false});
for(const file of await fs.readdir(publishedUploads)){
  if(!file.endsWith('.md')||file==='README.md')continue;
  const full=path.join(publishedUploads,file),source=await fs.readFile(full,'utf8'),images=new Set(),revisions=new Map();
  const visit=tokens=>{for(const token of tokens){if(token.type==='image')images.add(token.attrGet('src'));if(token.children)visit(token.children);}};
  visit(markdown.parse(source,{}));
  for(const url of images){
    if(/^(?:[a-z]+:|\/\/)/i.test(url))continue;
    const parsed=new URL(url,'https://archive.invalid/uploads/');
    if(!parsed.pathname.endsWith('.svg'))continue;
    const target=path.resolve(path.dirname(full),decodeURIComponent(url.split(/[?#]/,1)[0]));
    if(!target.startsWith(output+path.sep))continue;
    let version=diagramVersions.get(target);
    if(!version){version=createHash('sha256').update(await fs.readFile(target)).digest('hex').slice(0,12);diagramVersions.set(target,version);}
    parsed.searchParams.set('v',version);
    revisions.set(url,url.split(/[?#]/,1)[0]+parsed.search+parsed.hash);
  }
  const revised=source.replace(/(!\[[^\]]*\]\()([^)]+)(\))/g,(all,open,url,close)=>revisions.has(url)?open+revisions.get(url)+close:all);
  if(revised!==source)await fs.writeFile(full,revised);
}
await fs.cp(path.join(root,'docs'),path.join(output,'docs'),{recursive:true});
const annotationTargets = items.filter(item => item.markdown).map(item => item.id);
await fs.writeFile(path.join(output,'annotation-targets.json'), JSON.stringify(annotationTargets));

const annotationConfig = JSON.parse(await fs.readFile(path.join(root,'config/annotations.json'),'utf8'));
const annotationEndpoint = process.env.ARC_ANNOTATIONS_URL ?? annotationConfig.endpoint;
if (annotationEndpoint) {
  const endpoint = new URL(annotationEndpoint);
  const loopback = endpoint.protocol === 'http:' && ['127.0.0.1', 'localhost'].includes(endpoint.hostname);
  if ((!loopback && endpoint.protocol !== 'https:') || endpoint.username || endpoint.password ||
      endpoint.search || endpoint.hash || endpoint.pathname !== '/annotations') {
    throw new Error('Invalid annotation API URL.');
  }
  const reader = path.join(output,'markdown.html');
  const html = await fs.readFile(reader, 'utf8');
  await fs.writeFile(reader, html.replace('name="arc-annotation-api" content=""',
    `name="arc-annotation-api" content="${escape(endpoint.href)}"`));
}
// New deployments must not mix cached CSS/JS with the updated page markup.
const versions=new Map();
for(const file of ['app.js','data.js','archive.css','site.css','typography.css','viewer.js','markdown-reader.js','annotations.js','markdown-it.min.js','texmath.js','katex/katex.min.js','katex/mhchem.min.js','katex/katex.min.css']){
  const bytes=await fs.readFile(path.join(output,'assets',file));
  versions.set(file,createHash('sha256').update(bytes).digest('hex').slice(0,12));
}
for(const file of ['index.html','search.html','item.html','viewer.html','markdown.html','about.html','404.html']){
  const target=path.join(output,file);let html=await fs.readFile(target,'utf8');
  for(const [asset,version] of versions)html=html.split('./assets/'+asset).join('./assets/'+asset+'?v='+version);
  await fs.writeFile(target,html);
}
console.log('Built _site/ for GitHub Pages.');
