const POSTORIA_SHARE_URL = "https://postoria-auto.vercel.app/api/share-image";

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  try {
    const secret = process.env.POSTORIA_SHARE_SECRET;
    if (!secret) throw new Error("POSTORIA_SHARE_SECRET not set on server");
    const { images, caption } = req.body || {};
    if (!Array.isArray(images) || !images.length) {
      return res.status(400).json({ error: "images[] required" });
    }
    const resp = await fetch(POSTORIA_SHARE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-share-secret": secret },
      body: JSON.stringify({ images, caption }),
    });
    const data = await resp.json();
    res.status(resp.status).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
