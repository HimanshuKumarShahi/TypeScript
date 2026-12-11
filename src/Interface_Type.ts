// interface is designed for object shapes and class contracts

interface Product {
  readonly id: number;
  name: string;
  price: number;
  discount?: number; // <-- Optional Property
}

const laptop:Product={
    id:101,
    name:"ThinkPad",
    price:63999,
    discount:2
}

// type can alias anything—unions, primitives, tuples, functions, and objects.
