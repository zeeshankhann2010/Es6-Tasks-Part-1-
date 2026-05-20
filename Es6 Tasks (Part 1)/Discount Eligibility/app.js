var isMember = true;
var purchaseAmount = 150;

var discount = (isMember && purchaseAmount > 100)
    ? purchaseAmount * 0.10
    : 0;

console.log(discount);