// Secure proxy: Travelpayouts token stays ONLY in worker secret TRAVELPAYOUTS_TOKEN.
// Deploy: Cloudflare Workers (free) -> Settings -> Variables -> add secret TRAVELPAYOUTS_TOKEN
// Then set PRICE_PROXY_URL in index.html to the worker URL. Never put token in GitHub code.
export default{async fetch(req,env){
 const u=new URL(req.url);
 const cors={"Access-Control-Allow-Origin":"https://sidihabib568-boop.github.io","Content-Type":"application/json"};
 if(req.method==="OPTIONS")return new Response(null,{headers:{...cors,"Access-Control-Allow-Methods":"GET"}});
 const q=new URLSearchParams({origin:u.searchParams.get("origin")||"",destination:u.searchParams.get("destination")||"",
  departure_at:u.searchParams.get("departure_at")||"",return_at:u.searchParams.get("return_at")||"",
  one_way:u.searchParams.get("one_way")||"false",sorting:"price",direct:"false",cy:"usd",limit:"30",page:"1"});
 const r=await fetch("https://api.travelpayouts.com/aviasales/v3/prices_for_dates?"+q,
  {headers:{"X-Access-Token":env.TRAVELPAYOUTS_TOKEN}});
 const d=await r.json().catch(()=>({}));
 const offers=(d.data||[]).map(o=>({price:o.price,airline:o.airline,origin:o.origin,destination:o.destination,
  departure_at:o.departure_at,return_at:o.return_at,transfers:o.transfers,return_transfers:o.return_transfers,duration:o.duration,duration_to:o.duration_to,duration_back:o.duration_back,flight_number:o.flight_number,
  link:o.link?("https://www.aviasales.com"+o.link+(o.link.includes("?")?"&":"?")+"marker=831124"):""}));
 return new Response(JSON.stringify({offers}),{headers:cors});
}};
