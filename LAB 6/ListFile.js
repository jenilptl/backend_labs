const fs = require('fs');

fs.readdir('documents', (err, files) => {
    if (err) {
        console.log("Error:", err.message);
    } else {
        console.log("Files in documents folder:");
        files.forEach(file => {
            console.log(file);
        });
    }
});
