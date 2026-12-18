// Each download gets a dedicated worker so cancellation also stops in-flight requests.
importScripts('vendor/fflate-0.8.2.js');

async function readFile(url) {
  for (let attempt=0; attempt<2; attempt++) {
    try {
      const response = await fetch(url, {cache:attempt ? 'reload' : 'default', signal:AbortSignal.timeout?.(120000)});
      if (!response.ok) throw new Error('HTTP '+response.status);
      const bytes = new Uint8Array(await response.arrayBuffer());
      const signature = url.endsWith('.pdf') ? [37,80,68,70] :
        url.endsWith('.ppt') ? [208,207,17,224] : [80,75,3,4];
      if (!signature.every((v,i)=>bytes[i]===v)) throw new Error('Invalid file');
      return bytes;
    } catch (error) {
      if (attempt) throw new Error('Could not load '+url.split('/').pop());
    }
  }
}

async function build(files) {
  const parts = [];
  const names = new Set();
  // PDFs and presentations are already compressed. Store each as it arrives.
  const archive = new fflate.Zip((error,bytes)=>{
    if (error) throw error;
    parts.push(new Blob([bytes]));
  });
  function add(name, bytes) {
    if (!bytes.length || names.has(name) || name.split('/').some(p=>!p || p==='..' || p==='.')) {
      throw new Error('Check archive entry '+name);
    }
    names.add(name);
    const entry = new fflate.ZipPassThrough(name);
    archive.add(entry);
    entry.push(bytes,true);
  }
  let completed = 0;
  function pack(file,bytes) {
    if (file.text) {
      add(file.name,fflate.strToU8(file.text));
    } else {
      if (file.extract) {
        for (const [path, data] of Object.entries(fflate.unzipSync(bytes))) {
          if (!path.endsWith('/')) add(file.name+'/'+path,data);
        }
      } else {
        add(file.name,bytes);
      }
    }
    postMessage({completed:++completed,total:files.length});
  }
  // Bound the number of large buffers in memory, especially on phones.
  for (let i=0;i<files.length;i+=3) {
    const batch = files.slice(i,i+3);
    const buffers = await Promise.all(batch.map(f=>f.text ? null : readFile(f.url)));
    batch.forEach((file,j)=>pack(file,buffers[j]));
  }
  archive.end();
  return new Blob(parts,{type:'application/zip'});
}

onmessage = async ({data})=>{
  try {
    postMessage({blob:await build(data)});
  } catch (error) {
    postMessage({error:error.message});
  }
};
