function createDiscount(discountRate) {
    return function(price) {
        return price - price * discountRate;
    };
}

let seniorCitizenDiscount = createDiscount(0.2);
let veteranDiscount = createDiscount(0.15);

console.log("Senior Citizen Discount:");
console.log(seniorCitizenDiscount(100));
console.log(seniorCitizenDiscount(50));

console.log("Veteran Discount:");
console.log(veteranDiscount(100));
console.log(veteranDiscount(50));