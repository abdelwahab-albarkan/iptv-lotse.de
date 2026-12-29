// Fetch public pages politely: parallel across hosts, sequential per host, 9s per request, hard stop ~55s.
import fs from 'fs';
const list=process.argv[2], OUT=process.argv[3]||'research/pages.json';
const urls=fs.readFileSync(list,'utf8').split(/\s+/).filter(Boolean);
const db=fs.existsSync(OUT)?JSON.parse(fs.readFileSync(OUT,'utf8')):{};
const strip=s=>s.replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;/g,' ').replace(/&amp;|&#0?38;/g,'&').replace(/&quot;|&#8220;|&#8222;/g,'"').replace(/&#0?39;|&#8217;/g,"'").replace(/&uuml;/g,'ü').replace(/&auml;/g,'ä').replace(/&ouml;/g,'ö').replace(/&szlig;/g,'ß').replace(/&#8211;|&ndash;/g,'–').replace(/\s+/g,' ').trim();
const grab=(h,re)=>[...h.matchAll(re)].map(m=>strip(m[1])).filter(Boolean);
function parse(u,res,h,ms){
  const base=new URL(res.url); const links=[...h.matchAll(/<a\b[^>]*href=["']([^"'#]+)["'][^>]*>/gi)].map(m=>{try{return new URL(m[1],base).href}catch{return null}}).filter(Boolean);
  const root=x=>new URL(x).hostname.replace(/^www\./,''); const int=[...new Set(links.filter(l=>/^http/.test(l)&&root(l)===root(res.url)).map(l=>l.split('?')[0]))];
  const types=[...new Set([...h.matchAll(/"@type"\s*:\s*(\[[^\]]+\]|"[^"]+")/g)].flatMap(m=>[...m[1].matchAll(/"([^"]+)"/g)].map(x=>x[1])))];
  const main=(h.match(/<main[\s\S]*<\/main>/i)||h.match(/<article[\s\S]*<\/article>/i)||[h])[0].replace(/<(script|style|noscript|svg)[\s\S]*?<\/\1>/gi,' ');
  return {status:res.status,final:res.url,ms,kb:Math.round(h.length/1024),title:grab(h,/<title[^>]*>([\s\S]*?)<\/title>/gi)[0]||'',
   desc:strip((h.match(/<meta[^>]+name=["']description["'][^>]*content=(["'])([\s\S]*?)\1/i)||[])[2]||(h.match(/<meta[^>]+content=(["'])([\s\S]*?)\1[^>]*name=["']description["']/i)||[])[2]||''),
   canonical:(h.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)/i)||[])[1]||'', robots:(h.match(/<meta[^>]+name=["']robots["'][^>]*content=["']([^"']+)/i)||[])[1]||'',
   lang:(h.match(/<html[^>]+lang=["']([^"']+)/i)||[])[1]||'', viewport:/name=["']viewport["']/i.test(h), hreflang:/hreflang=/i.test(h),
   h1:grab(h,/<h1[^>]*>([\s\S]*?)<\/h1>/gi).slice(0,3), h2:grab(h,/<h2[^>]*>([\s\S]*?)<\/h2>/gi).slice(0,25), h3n:(h.match(/<h3/gi)||[]).length,
   schema:types.slice(0,20), words:strip(main).split(' ').length, tables:(main.match(/<table/gi)||[]).length, imgs:(h.match(/<img/gi)||[]).length, scripts:(h.match(/<script[^>]+src/gi)||[]).length,
   nInt:int.length, int:int.slice(0,120), nExt:new Set(links.filter(l=>/^http/.test(l)&&root(l)!==root(res.url)).map(root)).size,
   dates:[...new Set([...h.matchAll(/"date(?:Published|Modified)"\s*:\s*"([^"]{10})/g)].map(m=>m[1]))].slice(0,3), text:strip(main).slice(0,6000)};
}
const t0=Date.now(), by={}; for(const u of urls) if(!db[u]||db[u].error) (by[new URL(u).hostname]??=[]).push(u);
const hosts=Object.values(by); let i=0;
await Promise.all(Array.from({length:7},async()=>{while(i<hosts.length){const q=hosts[i++]; for(const u of q){ if(Date.now()-t0>46000) return; const s=Date.now();
  try{const r=await fetch(u,{signal:AbortSignal.timeout(14000),headers:{'accept-language':'de-DE,de;q=0.9','user-agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/140 Safari/537.36','accept':'text/html,*/*'}}); const h=await r.text(); db[u]=parse(u,r,h,Date.now()-s);}
  catch(e){db[u]={error:e.name+': '+(e.cause?.code||e.message)}} db[u].at=new Date().toISOString(); await new Promise(r=>setTimeout(r,400)); }}}));
fs.writeFileSync(OUT,JSON.stringify(db));
for(const u of urls){const p=db[u]; if(!p){console.log('PENDING',u);continue} if(p.error){console.log('ERR',u,p.error);continue}
 console.log(`${p.status} ${u}${p.final!==u?' -> '+p.final:''}\n  T:${p.title.slice(0,110)}\n  H1:${(p.h1[0]||'-').slice(0,90)} | w${p.words} tbl${p.tables} int${p.nInt} ext${p.nExt} ${p.ms}ms ${p.kb}KB | ${p.dates.join(',')} | ${p.schema.slice(0,8).join(',')}`);}
console.log(`${((Date.now()-t0)/1000).toFixed(1)}s`);
