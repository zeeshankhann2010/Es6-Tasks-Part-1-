function filterEven(...numbers) {
    return numbers.filter(num => num % 2 === 0)
}

console.log(filterEven(1, 2, 3, 4, 5))
console.log(filterEven(10, 11, 12, 13))