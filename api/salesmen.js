const { BASE_ID, SALESMAN_TABLE, apiKey } = require("./_airtable");

const FIELDS = ['Name', 'Notes', 'Order', 'show hide'];

module.exports = async (req, res) => {
  try {
    const key = apiKey();
    let url = `https://api.airtable.com/v0/${BASE_ID}/${encodeURIComponent(SALESMAN_TABLE)}?pageSize=100`;
    FIELDS.forEach(f => url += `&fields%5B%5D=${encodeURIComponent(f)}`);
    const resp = await fetch(url, { headers: { Authorization: `Bearer ${key}` } });
    if (!resp.ok) throw new Error(`Salesman fetch error: ${resp.status} ${resp.statusText}`);
    const data = await resp.json();
    res.status(200).json({ records: data.records });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
