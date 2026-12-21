import {analyze} from "../engine.js";
export default function handler(req,res){
 if(req.method!=="POST"){res.setHeader("Allow","POST");return res.status(405).json({error:"POST required"})}
 try{let x=typeof req.body==="string"?JSON.parse(req.body):req.body;if(!x||typeof x!=="object"||Array.isArray(x)||JSON.stringify(x).length>180000)throw Error("Invalid or oversized payload");return res.status(200).json(analyze(x))}
 catch(e){return res.status(400).json({error:e.message||"Invalid request"})}
}
