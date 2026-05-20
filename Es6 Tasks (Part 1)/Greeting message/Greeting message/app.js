function greet(name) {
    return "Hello, " + (name || "guest") + "!";
}

console.log(greet("Ali"));
console.log(greet());
console.log(greet(""));