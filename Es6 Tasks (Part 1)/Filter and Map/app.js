let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

let result = [];

for (let n of numbers) {
  if (n % 2 !== 0) {
    result.push(n * n);
  }
}

console.log(result);