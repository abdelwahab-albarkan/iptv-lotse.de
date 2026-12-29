// Google autocomplete (hl=de, gl=de). Limited concurrency, short timeouts, resumable, hard stop at 50s.
import fs from 'fs';
const OUT='research/autocomplete.json';
const db=fs.existsSync(OUT)?JSON.parse(fs.readFileSync(OUT,'utf8')):{};
const az='abcdefghijklmnopqrstuvwxyz'.split('');
const seeds=[...az.map(c=>'iptv '+c),
'iptv','iptv anbieter','iptv anbieter vergleich','iptv legal','iptv legal deutschland','iptv illegal','iptv strafe','iptv player','iptv app','iptv kostenlos','iptv test','iptv box','iptv stick','iptv receiver','iptv m3u','iptv fire tv','iptv samsung tv','iptv lg tv','iptv android tv','iptv apple tv','iptv ruckelt','iptv funktioniert nicht','iptv vpn','iptv fritzbox','iptv router','iptv bandbreite','iptv aufnehmen','iptv epg','iptv kodi','iptv vlc','iptv smarters','tivimate','was ist iptv','wie funktioniert iptv','ist iptv','iptv oder kabel','iptv vs','iptv alternative',
'waipu tv','waipu tv oder','waipu tv vs','waipu tv kosten','waipu tv funktioniert nicht','zattoo','zattoo oder','zattoo kostenlos','zattoo kosten','zattoo funktioniert nicht','magentatv','magentatv ohne','magentatv stick','magentatv oder','joyn','joyn kostenlos','joyn funktioniert nicht','hd+ ip','hd+ streaming','rtl+ kosten','o2 tv','1&1 tv','vodafone gigatv','pyur tv',
'tv streaming anbieter vergleich','tv streaming kostenlos','fernsehen über internet','fernsehen ohne kabelanschluss','fernsehen ohne kabel','kabelanschluss alternative','nebenkostenprivileg','live tv app','live tv kostenlos','internet fernsehen','fernsehen über wlan','fernsehen ohne antenne','bundesliga streamen','fussball live stream legal','fire tv stick live tv','fire tv stick fernsehen','samsung tv ohne','smart tv ohne','deutsches fernsehen im ausland','tv stick','multicast router','iptv switch igmp','m3u playlist','öffentlich rechtliche m3u','xtream codes','dvb-t2 oder','satellit oder','sat ip'];
const todo=seeds.filter(s=>!db[s]); const t0=Date.now(); let fail=0;
async function one(q){
  const u='https://suggestqueries.google.com/complete/search?client=firefox&hl=de&gl=de&q='+encodeURIComponent(q);
  try{const r=await fetch(u,{signal:AbortSignal.timeout(6000)}); if(!r.ok) throw new Error('HTTP '+r.status);
    const j=JSON.parse(new TextDecoder(/iso-8859-1/i.test(r.headers.get('content-type')||'')?'latin1':'utf-8').decode(await r.arrayBuffer()));
    db[q]=j[1];}catch(e){fail++; if(fail<4) console.log('fail',q,e.message);}
}
let i=0; await Promise.all(Array.from({length:4},async()=>{while(i<todo.length&&Date.now()-t0<50000&&fail<12){await one(todo[i++]); await new Promise(r=>setTimeout(r,250));}}));
fs.writeFileSync(OUT,JSON.stringify(db,null,1));
const all=new Set(Object.values(db).flat());
console.log(`seeds done ${Object.keys(db).length}/${seeds.length}, fails ${fail}, unique suggestions ${all.size}, ${(Date.now()-t0)/1000}s`);
