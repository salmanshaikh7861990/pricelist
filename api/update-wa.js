const { BASE_ID, TABLE, apiKey } = require("./_airtable");

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  try {
    const key = apiKey();
    const { records } = req.body || {};
    if (!Array.isArray(records) || !records.length) {
      return res.status(400).json({ error: "records[] required" });
    }
    const resp = await fetch(`https://api.airtable.com/v0/${BASE_ID}/${encodeURIComponent(TABLE)}`, {
      method: "PATCH",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ records }),
    });
    const data = await resp.json();
    res.status(resp.status).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
