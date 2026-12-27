export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("Access-Control-Allow-Origin", "*");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }
  try {
    const upstream = await fetch("https://api.ppv.st/api/streams", {
      headers: { Accept: "application/json", "User-Agent": "StreamCorner/1.0" },
      signal: AbortSignal.timeout(15000)
    });
    const body = await upstream.text();
    let data;
    try { data = JSON.parse(body); }
    catch {
      return res.status(502).json({
        error: "The upstream stream provider did not return JSON",
        upstreamStatus: upstream.status,
        contentType: upstream.headers.get("content-type") || "unknown",
        preview: body.slice(0, 300)
      });
    }
    if (!upstream.ok) {
      return res.status(upstream.status).json({
        error: "The upstream stream provider returned an error",
        upstreamStatus: upstream.status,
        data
      });
    }
    return res.status(200).json(data);
  } catch (error) {
    return res.status(502).json({
      error: "Could not reach the upstream stream provider",
      detail: error && error.message ? error.message : "Unknown network error"
    });
  }
}
