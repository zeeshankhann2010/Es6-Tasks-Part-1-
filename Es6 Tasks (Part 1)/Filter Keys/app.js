let inventory = {
    apples: 5,
    bananas: 15,
    oranges: 20,
    grapes: 8
};

let result = Object.keys(inventory).filter(key => inventory[key] > 10);

console.log(result);