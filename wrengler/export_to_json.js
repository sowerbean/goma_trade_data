// === TAKE CSV DATA => MAKE A JSON ===
const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');

// Input/output files
const inputFile = path.join(__dirname, '..', 'normalized_goma_china_trade_data.csv'); // CSV input
const jsonFile = path.join(__dirname, '..', 'json_goma_trade_data.json'); // JSON output

const rows = [];

// Read the input CSV data
fs.createReadStream(inputFile)
  .pipe(csv())
  .on('data', row => {
    // ✅ Clean the keys: trim whitespace from headers
    const cleanRow = {};
    for (const [key, value] of Object.entries(row)) {
      cleanRow[key.trim()] = value;
    }
    rows.push(cleanRow);
  })
  .on('end', () => {
    // Write to JSON
    fs.writeFileSync(jsonFile, JSON.stringify(rows, null, 2), 'utf-8');
    console.log('✅ JSON written:', jsonFile);
  })
  .on('error', err => {
    console.error('❌ Error reading input file:', err);
  });
