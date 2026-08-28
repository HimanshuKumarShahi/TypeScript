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

