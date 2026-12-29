import fs from 'fs';
export function read(f){const t=fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'');const R=[];let r=[],c='',q=false;for(let i=0;i<t.length;i++){const x=t[i];if(q){if(x==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=x}else if(x==='"')q=true;else if(x===','){r.push(c);c=''}else if(x==='\n'){r.push(c.replace(/\r$/,''));R.push(r);r=[];c=''}else c+=x}
const h=R[0];return {cols:h,bad:R.filter(x=>x.length!==h.length).length,rows:R.slice(1).map(x=>Object.fromEntries(h.map((k,i)=>[k,x[i]])))}}
