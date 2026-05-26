const fs = require('fs');
const path = require('path');

const dirs = [
  'src/data',
  'src/components'
];

dirs.forEach(dir => {
  const dirPath = path.join(__dirname, dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`Created: ${dirPath}`);
  }
});

console.log('Setup complete');
