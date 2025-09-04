// Task 1: Create the Order System
let orders = [
  ["Latte", "Tea", "Espresso"],
  ["Croissant", "Muffin", "Bagel"]
];

// Task 2: Log the number of drinks and pastries
console.log("Number of drinks:", orders[0].length);
console.log("Number of pastries:", orders[1].length);

// Task 3: Access Orders (3 combinations)
console.log(orders[0][0], orders[1][2]); // First drink, last pastry
console.log(orders[0][1], orders[1][0]); // Second drink, first pastry
console.log(orders[0][2], orders[1][1]); // Last drink, second pastry

// Task 4: Access Orders Dynamically
let category = 0;
let itemIndex = 2;
console.log("Selected order:", orders[category][itemIndex]);

// Task 5: Loop through drinks
for (let i = 0; i < orders[0].length; i++) {
  console.log("Drink:", orders[0][i]);
}

// Task 6: Add new order and track length
orders[0].push("Flat White");
console.log("Updated number of drinks:", orders[0].length);
console.log("All drinks:", orders[0]);