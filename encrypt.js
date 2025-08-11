const fs = require('fs');
const path = require('path');
const crypto = require('crypto-js');

const privateCasesDir = path.join(__dirname, 'private_cases');
const encryptedCasesDir = path.join(__dirname, 'encrypted_cases');

const password = process.argv[2];

if (!password) {
  console.error('Please provide a password as an argument.');
  process.exit(1);
}

if (!fs.existsSync(encryptedCasesDir)) {
  fs.mkdirSync(encryptedCasesDir);
}

fs.readdir(privateCasesDir, (err, files) => {
  if (err) {
    console.error('Error reading private_cases directory:', err);
    return;
  }

  files.forEach(file => {
    if (path.extname(file) === '.html') {
      const filePath = path.join(privateCasesDir, file);
      const content = fs.readFileSync(filePath, 'utf8');
      const encrypted = crypto.AES.encrypt(content, password).toString();
      const encryptedFilePath = path.join(encryptedCasesDir, file + '.enc');
      fs.writeFileSync(encryptedFilePath, encrypted);
      console.log(`Encrypted ${file} to ${file}.enc`);
    }
  });
});