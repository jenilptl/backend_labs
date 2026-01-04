const fs = require('fs');

fs.appendFile('output.txt', '\nThis is appended text', (err) => {
    if (err) {
        console.log("Error:", err.message);
    } else {
        console.log("Text appended successfully");
    }
});
