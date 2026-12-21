export const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const $=s=>document.querySelector(s);
export const money=v=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(v);
export const pct=v=>Number(v).toFixed(2)+"%";
export const uid=()=>crypto.randomUUID();
export const now=()=>new Date().toISOString();
export function load(key,seed){try{const x=localStorage.getItem(key);return x?JSON.parse(x):structuredClone(seed)}catch{return structuredClone(seed)}}
export function save(key,state){try{localStorage.setItem(key,JSON.stringify(state));return true}catch{return false}}
export function toast(msg,error=false){const t=$("#toast");t.textContent=msg;t.className=error?"toast error":"toast";clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.className="toast hidden",4000)}
export function download(name,data,type="application/json"){const blob=new Blob([typeof data==="string"?data:JSON.stringify(data,null,2)],{type});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),500)}
export async function api(data){const r=await fetch("/api/analyze",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});const v=await r.json();if(!r.ok)throw Error(v.error||"Processing failed");return v}
export function csv(rows){return rows.map(row=>row.map(v=>'"'+String(v??"").replaceAll('"','""').replace(/^[=+@-](?=[A-Za-z(])/, "'$&")+'"').join(",")).join("\n")}
export const metric=(name,value,detail="")=>'<article class="metric"><span>'+esc(name)+'</span><strong>'+esc(value)+'</strong><small>'+esc(detail)+'</small></article>';
export const pill=(v,kind="")=>'<span class="pill '+esc(kind)+'">'+esc(v)+'</span>';
export function table(headers,rows){return '<div class="table-wrap"><table><thead><tr>'+headers.map(v=>'<th>'+esc(v)+'</th>').join("")+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>'}
export function setBusy(el,active,label="Working…"){if(active){el.dataset.label=el.textContent;el.textContent=label;el.disabled=true}else{el.textContent=el.dataset.label||el.textContent;el.disabled=false}}
