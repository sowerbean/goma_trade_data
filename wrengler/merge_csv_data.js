const fs = require('fs');
const path = require('path');

// === Log file setup === //
const logFileName = `merge_data_logs_${new Date().toISOString().split('T')[0]}.txt`;
const logFilePath = path.join(__dirname, '..', logFileName);
const logStream = fs.createWriteStream(logFilePath, { flags: 'a' });

const originalLog = console.log;
const originalWarn = console.warn;

console.log = (...args) => {
  const message = args.join(' ') + '\n';
  logStream.write(message);
  originalLog(...args);
};

console.warn = (...args) => {
  const message = args.join(' ') + '\n';
  logStream.write(message);
  originalWarn(...args);
};

// === setup section === //
const folderPath = path.join(__dirname, '..', 'data');
const outputCsvFile = path.join(__dirname, '..', 'goma_china_trade_data.csv');

const start = 632;
const end = 1159;
// === setup section END === //

// Helper to fix commas in the "GOODS" field (assumed to be at index 13)
function fixGoodsCommas(line, headerLine) {
  const columns = line.split(',');

  if (columns.length !== headerLine.length) {
    const fixed = [...columns];
    while (fixed.length > headerLine.length) {
      fixed[13] += ' ' + fixed.splice(14, 1)[0]; // Merge extra columns into GOODS
    }
    return fixed;
  }

  return columns;
}

// Deduplicate headers like "TEL NO."
function parseAndFixHeader(rawHeader) {
  const parts = rawHeader.split(',');
  const seen = {};
  return parts.map(col => {
    if (!seen[col]) {
      seen[col] = 1;
      return col;
    } else {
      seen[col]++;
      return `${col} ${seen[col]}`;
    }
  });
}

// === Read and process header === //
const rawHeader = fs
  .readFileSync(path.join(folderPath, `${start}.csv`), 'utf-8')
  .split(/\r?\n/)
  .find(line => line.includes('GOODS'));

const parsedHeader = parseAndFixHeader(rawHeader);
parsedHeader.unshift('customer_code'); // Add customer_code to front

fs.writeFileSync(outputCsvFile, parsedHeader.join(',') + '\n');

// === Process files === //
for (let i = start; i <= end; i++) {
  const filePath = path.join(folderPath, `${i}.csv`);
  if (!fs.existsSync(filePath)) {
    console.warn(`⚠️ Skipping missing file: ${i}.csv`);
    continue;
  }

  const lines = fs.readFileSync(filePath, 'utf-8').split(/\r?\n/);

  for (let j = 0; j < lines.length; j++) {
    const line = lines[j].trim();
    if (!line) continue;

    if (j === 0) continue; // Skip file header row

    const fixedCols = fixGoodsCommas(line, parsedHeader.slice(1)); // exclude 'customer_code' from check
    const lineWithCustomerCode = [i, ...fixedCols].join(',');
    fs.appendFileSync(outputCsvFile, lineWithCustomerCode + '\n');
  }

  console.log(`✅ Appended: ${i}.csv`);
}

console.log(`🎉 Combined CSV written to: ${outputCsvFile}`);
console.log(`📝 Log file written to: ${logFilePath}`);

// Close log stream
logStream.end();
