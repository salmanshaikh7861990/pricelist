const BASE_ID = "app9JSXlaLb0bINyI";
const TABLE = "car";
const SALESMAN_TABLE = "salesman contact";

function apiKey() {
  const key = process.env.AIRTABLE_API_KEY;
  if (!key) throw new Error("AIRTABLE_API_KEY not set on server");
  return key;
}

module.exports = { BASE_ID, TABLE, SALESMAN_TABLE, apiKey };
