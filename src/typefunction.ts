let username: string = "Himanshu";
let age: number = 23;

// 2. Union Types
let userId: string | number = 101; // can be string or number

type ProductID = string | number;

// 3. Interface for structured objects
interface Product {
  id: ProductID;
  name: string;
  price: number;
  inStock: boolean;
}

function calculateDiscount(price: number, discountPercent: number): number {
  if (discountPercent < 0 || discountPercent > 100) {
    throw new Error("Discount percent must be between 0 and 100");
  }
  return price - (price * discountPercent) / 100;
}

function printUserId(id: string | number) {
  if (typeof id === "string") {
    console.log(`User ID (string): ${id.toUpperCase()}`);
  } else {
    console.log(`User ID (number): ${id.toFixed(0)}`);
  }
}

const product: Product = {
  id: 1,
  name: "Laptop",
  price: 75000,
  inStock: true,
};

console.log(`Product: ${product.name}`);
console.log(
  `Price after 10% discount: ₹${calculateDiscount(product.price, 10)}`,
);

console.log("Name:", username);

printUserId(userId);
printUserId("#yr093");

try {
  console.log(calculateDiscount(1000, 150));
} catch (error) {
  console.error("Error:", (error as Error).message);
}
