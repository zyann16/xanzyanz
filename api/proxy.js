// Vercel serverless: menyembunyikan API key. Set env KYZZ_KEY di Vercel.
export default async function handler(req,res){
  const {path,...q}=req.query;
  if(!/^(premium|tools|music|download)\/[\w\-\/]+$/.test(path||''))return res.status(400).json({error:'bad path'});
  const url=`https://api.kyzzz.xyz/api/${path}?`+new URLSearchParams(q);
  try{const r=await fetch(url,{headers:process.env.KYZZ_KEY?{'x-api-key':process.env.KYZZ_KEY}:{}});
    const t=await r.text();res.status(r.status).setHeader('content-type','application/json').send(t)}
  catch(e){res.status(502).json({error:'upstream'})}}
