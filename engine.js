export const seed=[
{id:"A-101",period:"2026-11",sourceValue:1250000,reportValue:1250000,sourceReturn:1.24,reportReturn:1.24,benchmark:1.02,sourceRef:"S-101"},
{id:"A-102",period:"2026-11",sourceValue:920000,reportValue:905000,sourceReturn:0.81,reportReturn:0.81,benchmark:0.66,sourceRef:"S-102"},
{id:"A-103",period:"2026-11",sourceValue:800000,reportValue:800000,sourceReturn:-0.65,reportReturn:0.65,benchmark:-0.40,sourceRef:"S-103"},
{id:"A-104",period:"2026-11",sourceValue:550000,reportValue:550000,sourceReturn:0.95,reportReturn:0.95,benchmark:null,sourceRef:""},
{id:"A-105",period:"2026-11",sourceValue:1125000,reportValue:1125000,sourceReturn:0.32,reportReturn:0.32,benchmark:0.21,sourceRef:"S-105"},
{id:"A-105",period:"2026-11",sourceValue:1125000,reportValue:1125000,sourceReturn:0.32,reportReturn:0.32,benchmark:0.21,sourceRef:"S-105"}
];
const examples=[["valuation","market value balance mismatch difference source value"],["valuation","assets net asset variance reconciliation amount"],["performance","return benchmark performance percentage sign mismatch"],["performance","monthly return basis point benchmark discrepancy"],["completeness","missing source reference blank required data completeness"],["completeness","duplicate id period keys missing field"]];const tokens=s=>String(s).toLowerCase().match(/[a-z]+/g)||[];
export function classify(text){const vocab=new Set(examples.flatMap(x=>tokens(x[1])));const labels=[...new Set(examples.map(x=>x[0]))];const scores=labels.map(label=>{const words=examples.filter(x=>x[0]===label).flatMap(x=>tokens(x[1]));return[label,tokens(text).reduce((n,w)=>n+Math.log((words.filter(a=>a===w).length+1)/(words.length+vocab.size)),0)]}).sort((a,b)=>b[1]-a[1]);return scores[0][0]}
export function analyze({records,period="2026-11",valueTolerance=10,returnTolerance=0.01}={}){
 if(!Array.isArray(records)||!records.length||records.length>500)throw Error("Provide 1–500 record objects");if(!/^\d{4}-\d{2}$/.test(period)||!Number.isFinite(valueTolerance)||valueTolerance<0||!Number.isFinite(returnTolerance)||returnTolerance<0)throw Error("Invalid period or tolerances");
 const issues=[];const seen=new Set();const rows=records.map((r,i)=>{if(!r||typeof r!=="object"||Array.isArray(r))throw Error("Record "+(i+1)+" must be an object");const id=typeof r.id==="string"?r.id.trim().slice(0,80):"";const label=id||"Row "+(i+1);function issue(code,severity,message){issues.push({key:i+"-"+code,row:i+1,id:label,code,severity,message,route:classify(message)})};
 if(!id||!r.period||!r.sourceRef||typeof r.sourceRef!=="string")issue("MISSING","Blocker","Missing source reference or required identity data");if(r.period!==period)issue("PERIOD","Blocker","Reporting period mismatch on source data");const k=id+"|"+r.period;if(seen.has(k))issue("DUPLICATE","Blocker","Duplicate id period keys");seen.add(k);
 for(const f of ["sourceValue","reportValue","sourceReturn","reportReturn","benchmark"])if(typeof r[f]!=="number"||!Number.isFinite(r[f]))issue("FIELD-"+f,"Blocker","Missing or invalid required "+f+" data");
 if(Number.isFinite(r.sourceValue)&&Number.isFinite(r.reportValue)&&Math.abs(r.sourceValue-r.reportValue)>valueTolerance)issue("VALUE","Blocker","Market value balance mismatch: "+Math.abs(r.reportValue-r.sourceValue).toFixed(2)+" difference");
 if(Number.isFinite(r.sourceReturn)&&Number.isFinite(r.reportReturn)&&Math.abs(r.sourceReturn-r.reportReturn)>returnTolerance+1e-9)issue("RETURN","Blocker","Portfolio return performance mismatch of "+Math.abs(r.reportReturn-r.sourceReturn).toFixed(2)+" percentage points");
 if(Number.isFinite(r.reportReturn)&&Math.abs(r.reportReturn)>10)issue("OUTLIER","Review","Unusual return benchmark performance outlier: "+r.reportReturn+"%");
 return{id:label,period:r.period,sourceValue:r.sourceValue,reportValue:r.reportValue,sourceReturn:r.sourceReturn,reportReturn:r.reportReturn,benchmark:r.benchmark,sourceRef:r.sourceRef}
 });
 return{rows,issues,metrics:{records:rows.length,blockers:issues.filter(x=>x.severity==="Blocker").length,review:issues.filter(x=>x.severity==="Review").length,clean:rows.length-new Set(issues.map(x=>x.row)).size},ready:issues.every(x=>x.severity!=="Blocker")}
}
