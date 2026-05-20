let product = {
  name: "Laptop",
  price: 75000,
  category: "Electronics"
};

for (let key in product) {
  console.log(key, product[key]);
}