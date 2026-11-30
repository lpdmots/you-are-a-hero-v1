import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module"; import { pathToFileURL } from "node:url";
const require = createRequire(path.join(process.env.HOME, "Projets/you-are-a-hero/V1/app/package.json"));
const { chromium } = require("playwright");
const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1920,height:1080}});
p.on("pageerror",e=>console.log("ERREUR",e.message));
await p.goto(pathToFileURL(path.resolve(process.argv[2],"index.html")).href);
await p.waitForFunction(()=>!!window.__timelines?.main,null,{timeout:20000});
const r=await p.evaluate(()=>{
 const tl=window.__timelines.main; const out=[];
 for(const c of tl.getChildren(true,true,false)){ let s=c.startTime(), q=c.parent; while(q&&q!==tl){s+=q.startTime();q=q.parent;}
  const ids=(c.targets?.()||[]).map(e=>e.id||e.className).join(","); out.push({s,d:c.duration(),ids,v:Object.keys(c.vars).filter(k=>!["duration","ease","immediateRender","startAt","overwrite","delay"].includes(k)).map(k=>k+"="+(typeof c.vars[k]==="object"?"":c.vars[k])).join(" ")}); }
 return {out,voix:window.VOIX};
});
await b.close();
const seul=process.argv[3]?.split(",");
for(const [id,v] of Object.entries(r.voix.passages)){ if(seul&&!seul.includes(id)) continue;
 console.log("=====",id,"fin",v.duree.toFixed(2));
 const ev=r.out.filter(e=>e.s>=v.debut-0.02&&e.s<v.debut+v.duree-0.001&&/^p\d/.test(e.ids)).map(e=>({t:e.s-v.debut,txt:`${e.ids} d=${e.d.toFixed(2)} ${/camera/.test(e.ids)||/feuille$/.test(e.ids)?"CAM "+e.v.replace(/(-?\d+)\.\d+/g,"$1"):/curseur$/.test(e.ids)?"cur "+e.v.replace(/(-?\d+)\.\d+/g,"$1"):/clic$/.test(e.ids)?"** CLIC":/-c\d+$/.test(e.ids)?"cadre "+e.v:/-m\d+$/.test(e.ids)?"frappe":""}`,fin:e.s-v.debut+e.d,ids:e.ids}));
 for(const w of v.mots) ev.push({t:w.t,txt:"                         « "+w.m+" »"});
 ev.sort((a,b)=>a.t-b.t);
 for(const e of ev) console.log(e.t.toFixed(2).padStart(6),e.txt, e.fin>v.duree+0.02?"   !!! dépasse":"");
 // chevauchements de caméra
 const cam=ev.filter(e=>/camera/.test(e.ids||"")&&e.fin-e.t>0.05); for(let i=1;i<cam.length;i++) if(cam[i].t<cam[i-1].fin-0.03&&cam[i].ids===cam[i-1].ids) console.log("   ! caméra chevauche à",cam[i].t.toFixed(2),"avant fin",cam[i-1].fin.toFixed(2));
}
