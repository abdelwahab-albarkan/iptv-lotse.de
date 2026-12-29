// Link-prospect evidence: which external domains does a page already link to, and does it offer a contact/submission route?
import fs from 'fs';
const urls=fs.readFileSync(process.argv[2],'utf8').split(/\s+/).filter(Boolean); const out=[]; let i=0;
await Promise.all(Array.from({length:7},async()=>{while(i<urls.length){const u=urls[i++]; try{const r=await fetch(u,{signal:AbortSignal.timeout(13000),headers:{'accept-language':'de-DE,de;q=0.9','user-agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/140 Safari/537.36'}}); const h=await r.text(); const base=new URL(r.url);
 const L=[...h.matchAll(/<a\b([^>]*)href=["']([^"'#]+)["']([^>]*)>([\s\S]*?)<\/a>/gi)].map(m=>{try{return {u:new URL(m[2],base),a:m[1]+m[3],t:m[4].replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()}}catch{return null}}).filter(Boolean);
 const root=x=>x.hostname.split('.').slice(-2).join('.'); const ext=L.filter(l=>/^http/.test(l.u.href)&&root(l.u)!==root(base)&&!/facebook|instagram|twitter|x\.com|linkedin|youtube|whatsapp|pinterest|google|apple\.com|tiktok|cookie|consent|xing|threads|bsky/.test(l.u.hostname));
 const ways=[...new Set(L.filter(l=>/gastbeitrag|gastartikel|autor werden|mitmachen|mitwirken|presse|redaktion|kontakt|contributing|tipp (senden|geben)|linktipp|blogroll/i.test(l.t+l.u.pathname)).map(l=>(l.t||'').slice(0,28)+'→'+l.u.pathname.slice(0,45)))].slice(0,5);
 const tit=(h.match(/<title[^>]*>([\s\S]*?)<\/title>/i)||[])[1]||'';
 out.push(`${r.status} ${r.url}\n  T:${tit.replace(/\s+/g,' ').trim().slice(0,90)}\n  ext(${new Set(ext.map(l=>root(l.u))).size}): ${[...new Set(ext.map(l=>root(l.u)+(/nofollow|sponsored|ugc/.test(l.a)?'*':'')))].slice(0,16).join(' ')}\n  route: ${ways.join(' | ')}`);
 }catch(e){out.push('ERR '+u+' '+(e.cause?.code||e.name))}}})); console.log(out.join('\n'));
