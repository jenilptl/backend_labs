const fs = require('fs');

console.log("start...");

try {
    const data = fs.readFileSync('info.txt', 'utf8');
    console.log("File Content:", data);
} catch (err) {
    console.log("Error:", err.message);
}

console.log("end");
