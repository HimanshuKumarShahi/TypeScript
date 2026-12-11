// interface is designed for object shapes and class contracts

interface Product {
  readonly id: number;
  name: string;
  price: number;
  discount?: number; // <-- Optional Property
}

const laptop: Product = {
  id: 101,
  name: "ThinkPad",
  price: 63999,
  discount: 2,
};

// Inherit Properties from a base interface.

interface User {
  id: string;
  email: string;
}

interface AdminUser extends User {
  permissions: string[];
  canDeleteUsers: boolean;
}

const admin: AdminUser = {
  id: "2096",
  email: "Interface@Type.com",
  permissions: ["Read", "Write", "Edit"],
  canDeleteUsers: true,
};

// Unique to interface
interface WindowConfig {
  apiUrl: string;
}

interface WindowConfig {
  timeout: number;
}

interface WindowConfig {
  User?: string;
}

const config: WindowConfig = {
  apiUrl: "https://kumar-himanshu.vercel.app",
  timeout: 2000,
  User: "Admin",
};

// implements Guarantees that a class contains specific properties and methods.

interface PaymentGateway {
  pay(amount: number): boolean;
}

class UpiPayment implements PaymentGateway {
  pay(amount: number): boolean {
    console.log(`Paid ₹${amount} via UPI`);
    return true;
  }
}

// type can alias anything—unions, primitives, tuples, functions, and objects.

type RequestStatus = "Online" | "Loading" | "Success" | "Error";

let currentStatus: RequestStatus = "Success";
console.log(currentStatus);

// Intersections (&) to Combine Types

type Timestamps = {
  createdAt: string;
  updatedAt: string;
};

type Order = {
  orderId: string;
  total: number;
};

type SavedOrder = Order & Timestamps;

const UserOrder: SavedOrder = {
  orderId: "#58Ord_@3",
  total: 4599,
  createdAt: "2026-12-11T10:03:00Z",
  updatedAt: "2026-12-11T10:07:00Z",
};

// Primitives and Tuples
type UserID = string | number;
type Coordinates = [latitude: number, longitude: number];

const userId: UserID = 4201;
const location: Coordinates = [26.1, 85.3];

// Pick, Omit, Partial

type SearchHandler = (query: string, limit?: number) => Promise<string[]>;

type ProductPreview = Pick<Product, "id" | "name">;

const preview: ProductPreview = {
  id: 101,
  name: "ThinkPad",
};

console.log(preview);
