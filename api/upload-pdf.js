const { BASE_ID, apiKey } = require("./_airtable");

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  try {
    const key = apiKey();
    const { recordId, filename, pdfBase64 } = req.body || {};
    if (!recordId || !filename || !pdfBase64) {
      return res.status(400).json({ error: "recordId, filename, pdfBase64 required" });
    }
    const resp = await fetch(
      `https://content.airtable.com/v0/${BASE_ID}/${recordId}/car_pdf/uploadAttachment`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ contentType: "application/pdf", filename, file: pdfBase64 }),
      }
    );
    const data = await resp.json();
    res.status(resp.status).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
