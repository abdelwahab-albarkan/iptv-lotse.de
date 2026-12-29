// Misst frei zugängliche Livestreams öffentlich-rechtlicher Sender: deklarierte Datenraten,
// tatsächliche Größe der letzten Segmente und Abstand zur Echtzeit (EXT-X-PROGRAM-DATE-TIME).
// Aufruf: node tools/measure-streams.mjs  →  research/measurements/public-streams.json
import fs from 'node:fs';
const streams={
 'Das Erste':'https://daserste-live.ard-mcdn.de/daserste/live/hls/de/master.m3u8',
 'tagesschau24':'https://tagesschau.akamaized.net/hls/live/2020115/tagesschau/tagesschau_1/master.m3u8',
 'KiKA':'https://kikageohls.akamaized.net/hls/live/2022693/livetvkika_de/master.m3u8',
 'WDR':'https://wdr-live.ard-mcdn.de/wdr/live/hls/de/master.m3u8',
 'NDR':'https://mcdn.ndr.de/ndr/hls/ndr_fs/ndr_hh/master.m3u8',
 'BR Fernsehen':'https://mcdn.br.de/br/fs/bfs_sued/hls/de/master.m3u8',
 'ARD-alpha':'https://mcdn.br.de/br/fs/ard_alpha/hls/de/master.m3u8',
 'hr-fernsehen':'https://hrhlsde.akamaized.net/hls/live/2024526/hrhlsde/master.m3u8'};
const get=(u,o={})=>fetch(u,{signal:AbortSignal.timeout(12000),...o});
const attr=(l,k)=>(l.match(new RegExp('(?:[:,])'+k+'=("[^"]*"|[^,]*)'))||[])[1]?.replace(/"/g,'');
const measure=async([name,url])=>{try{
 const r=await get(url);if(!r.ok)return{name,url,error:'HTTP '+r.status};const t=await r.text();const L=t.split(/\r?\n/);
 const variants=[];L.forEach((l,i)=>{if(l.startsWith('#EXT-X-STREAM-INF')){variants.push({peak:+attr(l,'BANDWIDTH'),avg:+attr(l,'AVERAGE-BANDWIDTH')||null,res:attr(l,'RESOLUTION')||null,fps:attr(l,'FRAME-RATE')||null,codecs:attr(l,'CODECS')||null,uri:new URL(L.slice(i+1).find(x=>x&&!x.startsWith('#')),r.url).href})}});
 variants.sort((a,b)=>b.peak-a.peak);const top=variants.find(v=>v.res)||variants[0];
 const mr=await get(top.uri);const now=Date.now();const m=await mr.text();const M=m.split(/\r?\n/);
 let dur=0,segs=[],pdt=null,t0=null;for(const l of M){if(l.startsWith('#EXT-X-PROGRAM-DATE-TIME:')){t0=Date.parse(l.slice(25))}else if(l.startsWith('#EXTINF:'))dur=parseFloat(l.slice(8));else if(l&&!l.startsWith('#')){segs.push({u:new URL(l,mr.url).href,dur});if(t0!=null){t0+=dur*1000;pdt=t0}}}
 const target=+(m.match(/#EXT-X-TARGETDURATION:(\d+)/)||[])[1];const last=segs.slice(-6);let bytes=0,secs=0;
 for(const s of last){const b=await(await get(s.u)).arrayBuffer();bytes+=b.byteLength;secs+=s.dur}
 return{name,url,variants:variants.map(({uri,...v})=>v),top:{res:top.res,fps:top.fps,peakMbit:+(top.peak/1e6).toFixed(2),avgMbit:top.avg?+(top.avg/1e6).toFixed(2):null},segmentSeconds:last[0]?.dur,targetDuration:target,playlistSeconds:Math.round(segs.reduce((a,s)=>a+s.dur,0)),measuredMbit:+(bytes*8/secs/1e6).toFixed(2),measuredSeconds:+secs.toFixed(1),liveEdgeDelaySeconds:pdt?+((now-pdt)/1000).toFixed(1):null}
}catch(e){return{name,url,error:String(e.cause?.code||e.name)}}};
const list=Object.entries(streams),results=[];let i=0;
await Promise.all([0,1,2].map(async()=>{while(i<list.length){const x=list[i++];let r=await measure(x);if(r.error&&!r.error.startsWith('HTTP'))r=await measure(x);results.push(r)}}));
const out={measuredAt:new Date().toISOString(),method:'Je Sender ein Abruf der HLS-Masterliste, danach die letzten sechs Segmente der höchsten Qualitätsstufe. Zeitabstand aus EXT-X-PROGRAM-DATE-TIME, soweit vorhanden.',results};
const f='research/measurements/public-streams.json';const old=fs.existsSync(f)?JSON.parse(fs.readFileSync(f)):[];old.push(out);fs.writeFileSync(f,JSON.stringify(old,null,1));
for(const r of results)console.log(r.name.padEnd(13),r.error||`${r.top.res} ${r.top.fps||''}fps deklariert max ${r.top.peakMbit} avg ${r.top.avgMbit} | gemessen ${r.measuredMbit} Mbit/s über ${r.measuredSeconds}s | Segment ${r.segmentSeconds}s | Rückstand ${r.liveEdgeDelaySeconds}s | Stufen ${r.variants.map(v=>(v.res||'audio')+'@'+(v.peak/1e6).toFixed(1)).join(', ')}`);
