const { exec, spawn } = require("child_process");
const path = require("path");
const url = require("url");
const EventEmitter = require("events");


// 1) Write a Node.js program using child_process.exec() to run the shell command to check the
// current version of node. (A)

exec("node -v", (error, stdout, stderr) => {
    if (error) {
        console.log("Error:", error.message);
        return;
    }
    if (stderr) {
        console.log("Stderr:", stderr);
        return;
    }
    console.log("Node Version:", stdout.trim());
});


// 2) Write a program that uses child_process.spawn() to run the command to print files and
// folders of current directory. (B)

const listFiles = spawn("cmd", ["/c", "dir"]);

listFiles.stdout.on("data", (data) => {
    console.log("Directory Listing:\n" + data.toString());
});

listFiles.stderr.on("data", (data) => {
    console.log("Error:", data.toString());
});


// 3) Write a program to print current working directory using nodejs. (B)

console.log("Current Working Directory:", process.cwd());


// 4) Write a program that parses the given URL, Print protocol, hostname, pathname, and query
// parameters separately. (A)

const sampleUrl = "https://example.com:8080/path/page?name=arjun&age=21";
const parsedUrl = url.parse(sampleUrl, true);

console.log("Protocol:", parsedUrl.protocol);
console.log("Hostname:", parsedUrl.hostname);
console.log("Pathname:", parsedUrl.pathname);
console.log("Query Parameters:", parsedUrl.query);


// 5) Create a new URL object with base, then append pathname and query, also print the final
// URL. (B)

const baseUrl = new URL("https://example.com");
baseUrl.pathname = "/users/profile";
baseUrl.searchParams.append("id", "101");
baseUrl.searchParams.append("role", "student");

console.log("Final URL:", baseUrl.toString());


// 6) Create an EventEmitter instance, Register an event "greet" and print a message when
// triggered. Fire that event manually using .emit().

const emitter = new EventEmitter();

emitter.on("greet", () => {
    console.log("Hello! Greet event triggered successfully.");
});

emitter.emit("greet");
