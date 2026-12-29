import fs from 'fs';import {read} from './csvread.mjs';import {P} from './plan.mjs';
const paths=new Set(P.map(p=>p.path));let bad=0;const err=m=>{bad++;console.log('FEHLER',m)};
const files={ 'competitor-analysis.csv':['domain',20],'keyword-research.csv':['keyword',500],'keyword-gap-analysis.csv':['gap_keyword',20],'content-gap-analysis.csv':[null,20],'serp-analysis.csv':['query',30],'backlink-opportunities.csv':['website',20]};
for(const [f,[key,min]] of Object.entries(files)){const {rows,bad:b,cols}=read(f);if(b)err(f+' kaputte Zeilen '+b);if(rows.length<min)err(f+' zu wenig');if(key){const s=new Set(rows.map(r=>r[key].toLowerCase().trim()));if(s.size!==rows.length)err(f+' Dubletten')}
 const empty={};rows.forEach(r=>cols.forEach(c=>{if(!r[c])empty[c]=(empty[c]||0)+1;if(/undefined|\[object|NaN|TODO/.test(r[c]))err(f+' '+c+': '+r[c].slice(0,60))}));
 for(const c of ['target_page','recommended_page','page_to_offer'])if(cols.includes(c))rows.forEach(r=>{if(r[c]&&!paths.has(r[c])&&r[c]!=='none')err(f+' Seite '+r[c])});
 const ev=cols.find(c=>/evidence_url|evidence_source_url|source_url|^evidence$|relevant_url/.test(c));rows.forEach(r=>{if(!/^https?:/.test(r[ev]))err(f+' Quelle fehlt '+JSON.stringify(r).slice(0,80))});
 console.log(f,rows.length,'rows',cols.length,'cols','empty',JSON.stringify(empty),'date',cols.includes('research_date')||cols.includes('captured_at_utc'))}
// near duplicates in keywords
const k=read('keyword-research.csv').rows;const n={};k.forEach(r=>{const x=r.keyword.toLowerCase().replace(/[^a-z0-9äöüß+]/g,'');(n[x]??=[]).push(r.keyword)});const d=Object.values(n).filter(x=>x.length>1);console.log('near duplicates',d.length,d.slice(0,10));
const km=new Map(k.map(r=>[r.keyword,r]));for(const p of P){const r=km.get(p.kw);if(!r)err('Primärkeyword fehlt '+p.kw);else if(r.search_intent.split(' ')[0]!==p.intent.split(' ')[0])console.log('Intent ungleich:',p.kw,'|',r.search_intent,'|',p.intent)}
if(k.some(r=>r.search_volume!=='Not verified'||r.cpc!=='Not verified'))err('volume');
for(const f of ['germany-market-overview.md','website-architecture.md','germany-seo-strategy.md','research-sources.md']){const t=fs.readFileSync(f,'utf8');if(/undefined|NaN|\$\{|\[object/.test(t))err(f+' Platzhalter');const cp=[...t.matchAll(/`(\/[a-z0-9\/-]+\/)`/g)].map(x=>x[1]);const unk=[...new Set(cp)].filter(x=>!paths.has(x));console.log(f,(t.length/1024).toFixed(0)+'KB','H1',(t.match(/^# /gm)||[]).length,'other paths:',unk.join(' '))}
console.log(bad?bad+' Fehler':'OK');
