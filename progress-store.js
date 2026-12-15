// Read one private document. Rebase only edits since the last confirmed version.
export function progressStore(keys, prefix, load, transact) {
  const fields = Object.keys(keys);
  const maps = new Set(['remarks','ermAnswers']);
  const baseKey = prefix+'baseline';
  const importKey = prefix+'import';
  const lastKey = prefix+'checked';
  const json = JSON.stringify;
  const equal = (a,b)=>json(a)===json(b);
  const parse = text=>JSON.parse(text);
  function normalize(data) {
    if (data?.version !== 1) throw Error('format');
    const clean = {version:1};
    for (const field of fields) {
      const map = maps.has(field);
      const value = data[field] ?? (map ? {} : []);
      if (typeof value !== 'object' || Array.isArray(value) === map ||
          Object.values(value).some(v=>typeof v !== 'string')) throw Error('format');
      clean[field] = map ? value : [...new Set(value)].sort();
    }
    if (data.quiz) clean.quiz = data.quiz;
    return clean;
  }
  function local(source=prefix) {
    const values = {version:1};
    for (const [field,key] of Object.entries(keys)) values[field]=parse(localStorage.getItem(source+key));
    values.quiz=parse(localStorage.getItem(source+'exam-desk:c2c-formula-quiz:v2'));
    return normalize(values);
  }
  function baseline() {
    return normalize(parse(localStorage.getItem(baseKey)) || {version:1});
  }
  function merge(before,edited,remote) {
    const result = {...remote};
    for (const field of fields) {
      if (maps.has(field)) {
        const entries = new Map(Object.entries(remote[field]));
        for (const id of new Set([...Object.keys(before[field]),...Object.keys(edited[field])])) {
          if (before[field][id]===edited[field][id]) continue;
          if (Object.hasOwn(edited[field],id)) entries.set(id,edited[field][id]);
          else entries.delete(id);
        }
        result[field] = Object.fromEntries(entries);
      } else {
        const old = new Set(before[field]), next = new Set(edited[field]), flags = new Set(remote[field]);
        for (const id of next) if (!old.has(id)) flags.add(id);
        for (const id of old) if (!next.has(id)) flags.delete(id);
        result[field]=[...flags].sort();
      }
    }
    if (!equal(before.quiz,edited.quiz)) result.quiz=edited.quiz;
    return result;
  }
  function includeGuest(result) {
    const guest=local('');
    for (const field of fields) {
      result[field]=maps.has(field) ? {...guest[field],...result[field]} : [...new Set([...guest[field],...result[field]])].sort();
    }
    if (!result.quiz && guest.quiz) result.quiz=guest.quiz;
    return result;
  }
  function pending() {return !!localStorage.getItem(importKey) || !equal(baseline(),local());}
  async function sync(isCurrent,force) {
    if (!isCurrent()) return;
    const before=baseline(), edited=local(), importing=localStorage.getItem(importKey);
    const write=importing || !equal(before,edited);
    if (!write && !force && Date.now()-Number(localStorage.getItem(lastKey))<45000) return;
    const decode=text=>normalize(text===undefined ? {version:1} : parse(text));
    let confirmed;
    if (write) {
      const update = text=>{
        const remote=decode(text);
        const merged=merge(before,edited,remote);
        if (importing) includeGuest(merged);
        const payload=json(merged);
        if (new TextEncoder().encode(payload).length>500000) throw Error('size');
        if (!isCurrent()) throw Error('account');
        return payload;
      };
      confirmed=decode(await transact(update));
    } else confirmed=decode(await load());
    if (!isCurrent()) return;
    // A user may keep typing during a network request.
    const now=local(), next=merge(edited,now,confirmed);
    const changed=[];
    for (const field of [...fields,'quiz']) {
      if (equal(now[field],next[field])) continue;
      const key=prefix+(keys[field] || 'exam-desk:c2c-formula-quiz:v2');
      if (next[field]===undefined) localStorage.removeItem(key);
      else localStorage.setItem(key,json(next[field]));
      changed.push(key);
    }
    localStorage.setItem(baseKey,json(confirmed));
    localStorage.setItem(lastKey,String(Date.now()));
    if (importing) localStorage.removeItem(importKey);
    for (const key of changed) window.dispatchEvent(new StorageEvent('storage',{key,storageArea:localStorage,newValue:localStorage.getItem(key)}));
  }
  return {sync,pending,last:()=>Number(localStorage.getItem(lastKey))};
}
