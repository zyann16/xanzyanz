// Vercel serverless (CommonJS). Set env KYZZ_KEY di Vercel bila API butuh key.
module.exports = async (req, res) => {
  const { path, ...q } = req.query;
  if (!/^(premium|tools|music|download)\/[\w\-\/]+$/.test(path || '')) return res.status(400).json({ error: 'bad path' });
  const url = `https://api.kyzzz.xyz/api/${path}?` + new URLSearchParams(q);
  try {
    const r = await fetch(url, { headers: process.env.KYZZ_KEY ? { 'x-api-key': process.env.KYZZ_KEY } : {} });
    const t = await r.text();
    let body; try { body = JSON.parse(t); } catch { body = { raw: t.slice(0, 2000) }; }
    res.status(r.status).json(body);
  } catch (e) { res.status(502).json({ error: 'upstream', detail: String(e) }); }
};
