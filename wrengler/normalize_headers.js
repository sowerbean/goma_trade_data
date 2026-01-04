const fs = require('fs');
const path = require('path');

// File paths
const inputFilePath = path.join(__dirname, '..', 'goma_china_trade_data.csv');
const outputFilePath = path.join(__dirname, '..', 'normalized_goma_china_trade_data.csv');

// Define your normalized headers here:
const newHeaders = [
  'client_id', 'ready_to_load', 'loading_date', 'container_number', 
  'invoice_number', 'date_in', 'origin_warehouse', 'sales_person', 'LCL_FCL', 
  'marks', 'client_name', 'client_phone_number', 'tin_number', 
  'destination', 'goods_type', 'packages', 'CBM', 'weight', 'supplier_name', 
  'supplier_phone_number', 'brand', 'off_loading_fee', 'mark'
];

// Read and split all lines
const lines = fs.readFileSync(inputFilePath, 'utf-8').split(/\r?\n/);

// Replace original headers with normalized headers
lines[0] = newHeaders.join(',');

// Identify the index of "goods_type"
const goodsTypeIndex = newHeaders.indexOf('goods_type');

// Clean goods_type field in every row
for (let i = 1; i < lines.length; i++) {
  const line = lines[i].trim();
  if (!line) continue;

  const columns = line.split(',');

  if (columns.length > goodsTypeIndex) {
    columns[goodsTypeIndex] = columns[goodsTypeIndex]
      .replace(/[，,]/g, ' ')  // Replace both U+FF0C and U+002C with space
      .trim();
    lines[i] = columns.join(',');
  }
}

// Write cleaned output to new file
fs.writeFileSync(outputFilePath, lines.join('\n'), 'utf-8');

console.log(`✅ Normalized and cleaned CSV written to: ${outputFilePath}`);
