// Run with Node 22+ from the repository root. No network or credentials needed.
import assert from 'node:assert/strict';
import {progressStore} from '../progress-store.js';
const values=new Map();
const set=(key,data)=>values.set(key,JSON.stringify(data));
Object.defineProperty(globalThis,'localStorage',{value:{
  getItem:key=>values.get(key)??null,
  setItem:(key,value)=>values.set(key,value),
  removeItem:key=>values.delete(key)
}});
globalThis.window={dispatchEvent:()=>{}};
globalThis.StorageEvent=class {};
const keys={done:'done',saved:'saved',remarks:'remarks'};
let remote, writes=0;
const device=prefix=>progressStore(keys,prefix,async()=>remote,async update=>{
  writes++;
  const committed=update(remote);
  remote=committed;
  return remote;
});
const a=device('a.'), b=device('b.');
const pull=store=>store.sync(()=>true,true);
set('done',['guest']);
await pull(a);
assert.equal(writes,0);
set('a.done',['first']);
set('a.remarks',{first:'Draft'});
await pull(a);
await pull(b);
assert.equal(values.get('b.done'),'["first"]');
set('a.done',[]);
set('b.done',['first','second']);
set('b.remarks',{first:'Draft',second:'Note'});
await pull(b);
await pull(a);
assert.deepEqual(JSON.parse(remote).done,['second']);
assert.equal(JSON.parse(remote).remarks.second,'Note');
set('remarks',{first:'Old guest note'});
values.set('a.import','1');
await pull(a);
assert.deepEqual(JSON.parse(remote).done,['guest','second']);
assert.equal(JSON.parse(remote).remarks.first,'Draft');
assert.equal(a.pending(),false);
set('a.saved',['offline']);
const interrupted=progressStore(keys,'a.',async()=>remote,async()=>{throw Error('offline')});
await assert.rejects(pull(interrupted),/offline/);
assert.equal(a.pending(),true);
await pull(a);
await pull(b);
assert.equal(values.get('b.saved'),'["offline"]');
assert.equal(values.get('done'),'["guest"]');
const pending=progressStore(keys,'a.',async()=>remote,async update=>{
  remote=update(remote);
  set('a.saved',['latest']);
  return remote;
});
set('a.saved',['prior']);
await pull(pending);
assert.equal(pending.pending(),true);
await pull(a);
assert.deepEqual(JSON.parse(remote).saved,['latest']);
console.log('Sync tests passed');
