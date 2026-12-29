import {read} from './csvread.mjs';import fs from 'fs';
const ua={'user-agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36','accept-language':'de-DE,de;q=0.9'};
const U=new Set();for(const r of read('backlink-opportunities.csv').rows){U.add(r.relevant_url);U.add(r.public_contact_page)}for(const r of read('content-gap-analysis.csv').rows)U.add(r.evidence_url);for(const r of read('keyword-gap-analysis.csv').rows)r.evidence_urls.split(' ; ').forEach(u=>U.add(u));
const ok=new Set(Object.entries(JSON.parse(fs.readFileSync('research/pages.json','utf8'))).filter(([,x])=>x.status===200).map(x=>x[0]));
const L=[...U].filter(u=>!/google\.(de|com)/.test(u)&&!ok.has(u));console.log('to check',L.length,'already ok',[...U].filter(u=>ok.has(u)).length);
let i=0;const out=[];const t0=Date.now();await Promise.all(Array.from({length:8},async()=>{while(i<L.length&&Date.now()-t0<42000){const u=L[i++];try{const r=await fetch(u,{headers:ua,signal:AbortSignal.timeout(12000)});out.push([r.status,u,r.url!==u?r.url:'']);r.body?.cancel()}catch(e){out.push(['ERR',u,e.name])}}}));
out.sort((a,b)=>String(b[0]).localeCompare(String(a[0]))).forEach(x=>console.log(x.join(' ')));if(i<L.length)console.log('not checked',L.slice(i));
