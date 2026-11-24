const { BASE_ID, TABLE, apiKey } = require("./_airtable");

const FIELDS = ['REG_NO','Variant','MODEL','Company_Name','FUEL','Color',
  'Own_Sr_No','salesman_price','LOAN_POSS1','LOAN_EMI_POSS',
  'whatsapp_description','product_caraousel','single car image'];

module.exports = async (req, res) => {
  try {
    const key = apiKey();
    let records = [], offset = null;
    do {
      let url = `https://api.airtable.com/v0/${BASE_ID}/${encodeURIComponent(TABLE)}?pageSize=100`;
      url += `&filterByFormula=${encodeURIComponent("AND({IN_STOCK}='YES',{car_pdf}='')")}`;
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
