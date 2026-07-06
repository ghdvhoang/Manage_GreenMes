import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const mdPath = path.join(__dirname, '../testcase.md');
const outputPath = path.join(__dirname, '../src/data/initialData.json');

if (!fs.existsSync(mdPath)) {
  console.error('Error: testcase.md not found at', mdPath);
  process.exit(1);
}

const content = fs.readFileSync(mdPath, 'utf-8');
const lines = content.split('\n');

const modules = [];
const testcases = [];

let currentModule = null;
let currentSubFeature = '';
let tcIdCounter = 1;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i].trim();

  // Detect Module (e.g. ## F01 - Xác thực người dùng)
  if (line.startsWith('## ')) {
    const header = line.substring(3).trim();
    const parts = header.split('-');
    const code = parts[0].trim(); // e.g. F01
    const title = parts.slice(1).join('-').trim(); // e.g. Xác thực người dùng

    currentModule = {
      id: code,
      code: code,
      title: title,
      description: `Kiểm thử các kịch bản của module ${title}`
    };
    modules.push(currentModule);
    currentSubFeature = '';
    continue;
  }

  // Detect Sub-Feature (e.g. ### 1. Đăng nhập (login_page.dart))
  if (line.startsWith('### ')) {
    currentSubFeature = line.substring(4).trim();
    continue;
  }

  // Detect Table Row (e.g. | **Luồng đúng** | Nhập Email + MK ... | [ ] |)
  if (line.startsWith('|') && line.endsWith('|')) {
    const cols = line
      .split('|')
      .map(c => c.trim())
      .filter((_, idx, arr) => idx > 0 && idx < arr.length - 1);

    if (cols.length < 3) continue;

    const col0Lower = cols[0].toLowerCase();
    // Skip table headers and dividers
    if (col0Lower.includes('kịch bản') || col0Lower.includes(':---') || cols[0].startsWith('---')) {
      continue;
    }

    // Clean up title (remove bold markdown **)
    const title = cols[0].replace(/\*\*/g, '').trim();
    const description = cols[1].trim();
    const statusText = cols[2].trim();

    // Determine status
    let status = 'PENDING';
    if (statusText.toLowerCase() === '[x]') {
      status = 'PASS';
    }

    // Determine severity based on Module code
    let severity = 'MEDIUM';
    if (currentModule) {
      const code = currentModule.code;
      if (['F01', 'F14', 'F15'].includes(code)) {
        severity = 'CRITICAL';
      } else if (['F03', 'F04', 'F08', 'F10'].includes(code)) {
        severity = 'HIGH';
      } else if (['F02', 'F05', 'F07', 'F11', 'F13'].includes(code)) {
        severity = 'MEDIUM';
      } else {
        severity = 'LOW';
      }
    }

    const testcase = {
      id: `tc-${currentModule ? currentModule.code : 'unknown'}-${tcIdCounter++}`,
      moduleId: currentModule ? currentModule.id : 'unknown',
      subFeature: currentSubFeature || 'General',
      title: title,
      description: description,
      status: status,
      severity: severity,
      note: '',
      tester: '',
      testedAt: null
    };

    testcases.push(testcase);
  }
}

// Make sure directory exists
const outputDir = path.dirname(outputPath);
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

fs.writeFileSync(outputPath, JSON.stringify({ modules, testcases }, null, 2), 'utf-8');
console.log(`Successfully parsed ${modules.length} modules and ${testcases.length} testcases into initialData.json`);
