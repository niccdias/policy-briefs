// Verify that the committed production guided-review build matches its release record byte for byte.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile,readdir} from 'node:fs/promises';
import {join,relative} from 'node:path';

const root=new URL('.',import.meta.url).pathname,site=join(root,'site');
const release=JSON.parse(await readFile(join(root,'release.json'),'utf8'));
async function files(dir){
 const out=[];
 for(const entry of await readdir(dir,{withFileTypes:true})){
  const path=join(dir,entry.name);
  if(entry.isDirectory())out.push(...await files(path));else out.push(relative(site,path));
 }
 return out.sort();
}
const found=await files(site);
assert.deepEqual(found,Object.keys(release.files).sort(),'The committed site files differ from release.json.');
for(const name of found){
 const sha=createHash('sha256').update(await readFile(join(site,name))).digest('hex');
 assert.equal(sha,release.files[name],'Changed file: '+name);
}
console.log(JSON.stringify({release:release.release,source_commit:release.source_commit,files:found.length}));
