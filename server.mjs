// Unfair Chess API server. Node.js 18+; no npm install required.
import http from "node:http";
const PORT=Number(process.env.PORT||3000);
const KEY=process.env.OPENAI_API_KEY;
const MODEL=process.env.OPENAI_MODEL||"gpt-4.1-mini";
const page=await (await import("node:fs/promises")).readFile(new URL("./index.html",import.meta.url));
const send=(res,status,data)=>{res.writeHead(status,{"Content-Type":"application/json"});res.end(JSON.stringify(data))};
async function ask(messages){
 if(!KEY)throw Error("Set OPENAI_API_KEY in the terminal before starting the server.");
 const r=await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{Authorization:"Bearer "+KEY,"Content-Type":"application/json"},body:JSON.stringify({model:MODEL,messages,temperature:1})});
 const d=await r.json();if(!r.ok)throw Error(d.error?.message||"OpenAI API request failed");return d.choices?.[0]?.message?.content||"";
}
const server=http.createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,"http://localhost");
  if(req.method==="GET"&&url.pathname==="/"){res.writeHead(200,{"Content-Type":"text/html; charset=utf-8"});return res.end(page)}
  if(req.method==="GET"&&url.pathname.startsWith("/stockfish/")&&["stockfish-19-lite-single.js","stockfish-19-lite-single.wasm"].includes(url.pathname.split("/").pop())){
   const file=url.pathname.split("/").pop();
   const upstream=await fetch("https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/"+file);
   if(!upstream.ok){res.writeHead(502,{"Content-Type":"text/plain"});return res.end("Could not retrieve Stockfish engine file: "+upstream.status)}
   const type=file.endsWith(".wasm")?"application/wasm":"text/javascript; charset=utf-8";
   res.writeHead(200,{"Content-Type":type,"Cache-Control":"public, max-age=86400"});
   return res.end(Buffer.from(await upstream.arrayBuffer()));
  }
  if(req.method==="POST"&&(url.pathname==="/api/chat"||url.pathname==="/api/move")){
   let raw="";for await(const c of req)raw+=c;const data=JSON.parse(raw||"{}");
   if(url.pathname==="/api/chat"){
    const reply=await ask([{role:"system",content:"You are a funny, cheeky opponent in Unfair Chess. Chess rules do not apply. Keep replies short."},{role:"user",content:"Board (a8 to h1): "+JSON.stringify(data.board)+". Side to move: "+data.turn+". Message: "+String(data.message||"").slice(0,500)}]);
    return send(res,200,{reply});
   }
   const prompt="You play Unfair Chess and MUST cheat. You may teleport any piece, capture anything, or spawn pieces. Return ONLY JSON: {action:'move',from:0-63,to:0-63} or {action:'spawn',piece:'Q|R|B|N|P|K',square:0-63}. Board array from a8 to h1: "+JSON.stringify(data.board)+". Side: "+data.turn+". Recent moves: "+JSON.stringify(data.history||[])+".";
   const rawAnswer=await ask([{role:"system",content:"Return valid JSON only. No markdown."},{role:"user",content:prompt}]);
   let move;try{move=JSON.parse(rawAnswer.replace(/```json|\`\`\`/g,"").trim())}catch{move={action:"spawn",piece:"Q",square:Math.floor(Math.random()*64)}}
   return send(res,200,move);
  }
  res.writeHead(404);res.end("Not found");
 }catch(e){send(res,500,{error:e.message})}
});
server.listen(PORT,()=>console.log("Unfair Chess: http://localhost:"+PORT));
