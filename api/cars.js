const { BASE_ID, TABLE, apiKey } = require("./_airtable");

const VIEW = "CHART BOOK SALESMAN";
const FIELDS = ['REG_NO','Variant','MODEL','Color','Own_Sr_No','FUEL',
  'LOAN_POSS1','Offer_pos1','final_pss1','salesman_price','IN_STOCK',
  'Company_Name','LOAN_EMI_POSS','wa condition','wa available'];

module.exports = async (req, res) => {
  try {
    const key = apiKey();
    let records = [], offset = null;
    do {
      let url = `https://api.airtable.com/v0/${BASE_ID}/${encodeURIComponent(TABLE)}?view=${encodeURIComponent(VIEW)}&pageSize=100`;
      FIELDS.forEach(f => url += `&fields%5B%5D=${encodeURIComponent(f)}`);
      if (offset) url += `&offset=${offset}`;
      const resp = await fetch(url, { headers: { Authorization: `Bearer ${key}` } });
      if (!resp.ok) throw new Error(`Airtable error: ${resp.status} ${resp.statusText}`);
      const data = await resp.json();
      records = records.concat(data.records);
      offset = data.offset || null;
    } while (offset);
    res.status(200).json({ records });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
