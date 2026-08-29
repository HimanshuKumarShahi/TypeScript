const chaiFlavours: string[] = ["Masala", "Cardamom", "Adrak"];
const chaiPrice: number[] = [10, 15, 20, 30, 50, 120];

const rating: Array<number> = [4.1, 4.5, 5.0];

type Chai = {
  name: string;
  price: number;
};

const Menu: Chai[] = [
  { name: "Masala chai", price: 20 },
  { name: "Lemon tea", price: 15 },
];

const cities: readonly string[] = ["Delhi", "Mumbai ", "Jaipur"];
// cities.push("pune")

const table: number[][] = [
  [1, 2, 3],
  [4, 5, 6],
];

// Tuples in TS

let ChaiTuple: [string, number];
ChaiTuple = ["Masala", 20];
// ChaiTuple=[20,"Masala"]  Error in Tuple

let userInfo: [string, number, boolean?];
userInfo = ["Himanshu", 300];
userInfo = ["Himanshu", 500, true];

const location: readonly [number, number] = [28.56, 99.99];

const item: [name: string, price: number] = ["Masala", 30];

// Enums in TS

enum CupSize {
  SMALL,
  MEDIUM,
  LARGE,
}

const size = CupSize.LARGE;

enum Status {
  PENDING = 100,
  SERVED, // 101
  CANCELLED, // 102
}

enum ChaiType {
  MASALA = "Masala",
  GINGER = "ginger",
}

function MakeChai(type: ChaiType) {
  console.log(`Making :${type}`);
}

MakeChai(ChaiType.GINGER);
MakeChai(ChaiType.MASALA);

enum RandomEnum {
  ID = 1,
  NAME = "Chai",
}

const enum Sugars {
  LOW = 1,
  MEDIUM = 3,
  LARGE = 5,
}

const sugarNeed = Sugars.LARGE;
// const sugarNeed = Sugars.MEDIUM
// const sugarNeed = Sugars.LOW

const test1: [string, number] = ["chai", 101];
test1.push("Masti");
