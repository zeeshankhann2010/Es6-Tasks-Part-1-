let originalObject = {
    name: "Zeeshan",
    age: 16
};

let copiedObject = {...originalObject}

console.log(originalObject);
console.log(copiedObject);

console.log(originalObject === copiedObject);